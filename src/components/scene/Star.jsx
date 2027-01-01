import { forwardRef, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  starSurfaceVertexShader,
  starSurfaceFragmentShader,
} from '../../shaders/starSurface';
import {
  starChromosphereVertexShader,
  starChromosphereFragmentShader,
  starCoronaVertexShader,
  starCoronaFragmentShader,
} from '../../shaders/starCorona';

/**
 * Single astrophysical star entity (Warm G2 or Cool B8).
 * Combines a boiling procedural photosphere, a 3D Fresnel chromosphere shell,
 * a screen-aligned volumetric corona + subtle anamorphic optical bloom,
 * a delicate selection reticle ring, a dynamic pointLight, and a tap-vs-drag hitbox.
 */
const Star = forwardRef(function Star(
  { data, quality, seed = 1.0, isSelected = false, isDimmed = false, onSelect },
  ref
) {
  const surfaceMatRef = useRef(null);
  const chromoMatRef = useRef(null);
  const coronaMatRef = useRef(null);
  const coronaMeshRef = useRef(null);
  const reticleRef = useRef(null);
  const reticleMatRef = useRef(null);
  const hoveredRef = useRef(false);
  const hoverSmoothRef = useRef(0);
  const reticleOpacityRef = useRef(0);
  const pointerDownPosRef = useRef({ x: 0, y: 0 });

  // Reusable quaternion for zero-allocation camera-aligned billboard orientation inside tilted parent
  const parentQuat = useMemo(() => new THREE.Quaternion(), []);

  const { visual } = data;
  const radius = visual.radius;
  const segments = quality.sphereSegments;
  const chromoSegments = Math.max(28, Math.floor(segments * 0.72));

  const surfaceUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: seed },
      uPulseAmp: { value: radius * 0.018 },
      uTurbulenceSpeed: { value: data.id === 'cool' ? 1.18 : 0.92 },
      uHoverBoost: { value: 0 },
      uColorCore: { value: new THREE.Color(visual.coreColor) },
      uColorSurface: { value: new THREE.Color(visual.surfaceColor) },
      uColorRim: { value: new THREE.Color(visual.rimColor) },
      uColorCorona: { value: new THREE.Color(visual.coronaColor) },
    }),
    [data.id, radius, seed, visual]
  );

  const chromoUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: seed },
      uHoverBoost: { value: 0 },
      uColorCore: { value: new THREE.Color(visual.coreColor) },
      uColorCorona: { value: new THREE.Color(visual.coronaColor) },
      uColorRim: { value: new THREE.Color(visual.rimColor) },
    }),
    [seed, visual]
  );

  const coronaUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: seed },
      uHoverBoost: { value: 0 },
      uColorCore: { value: new THREE.Color(visual.coreColor) },
      uColorCorona: { value: new THREE.Color(visual.coronaColor) },
      uColorRim: { value: new THREE.Color(visual.rimColor) },
    }),
    [seed, visual]
  );

  // Reset pointer cursor if component unmounts while hovered
  useEffect(() => {
    return () => {
      if (hoveredRef.current && typeof document !== 'undefined') {
        document.body.style.cursor = '';
      }
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Smooth hover/selection energy swell (and gentle dimming of companion star while focused)
    const targetHover = isSelected ? 0.72 : hoveredRef.current ? 0.92 : isDimmed ? -0.28 : 0;
    hoverSmoothRef.current += (targetHover - hoverSmoothRef.current) * Math.min(1, dt * 6.0);
    const hoverVal = hoverSmoothRef.current;

    if (surfaceMatRef.current) {
      surfaceMatRef.current.uniforms.uTime.value += dt;
      surfaceMatRef.current.uniforms.uHoverBoost.value = hoverVal;
    }
    if (chromoMatRef.current) {
      chromoMatRef.current.uniforms.uTime.value += dt;
      chromoMatRef.current.uniforms.uHoverBoost.value = hoverVal;
    }
    if (coronaMatRef.current) {
      coronaMatRef.current.uniforms.uTime.value += dt;
      coronaMatRef.current.uniforms.uHoverBoost.value = hoverVal;
    }

    // Keep corona & reticle strictly aligned to camera screen plane despite parent orbital tilt
    const coronaMesh = coronaMeshRef.current;
    if (coronaMesh && coronaMesh.parent) {
      coronaMesh.parent.getWorldQuaternion(parentQuat);
      coronaMesh.quaternion.copy(parentQuat).invert().multiply(state.camera.quaternion);
    }

    const reticle = reticleRef.current;
    const reticleMat = reticleMatRef.current;
    if (reticle && reticleMat && reticle.parent) {
      const targetOpacity = hoveredRef.current && !isSelected ? 0.42 : isSelected ? 0.24 : 0;
      reticleOpacityRef.current +=
        (targetOpacity - reticleOpacityRef.current) * Math.min(1, dt * 7.5);
      reticleMat.opacity = reticleOpacityRef.current;
      reticle.visible = reticleOpacityRef.current > 0.01;
      if (reticle.visible) {
        reticle.quaternion.copy(parentQuat).invert().multiply(state.camera.quaternion);
        const pulse = 1.0 + Math.sin(state.clock.elapsedTime * 2.2) * 0.025;
        reticle.scale.setScalar(pulse);
      }
    }
  });

  const handlePointerOver = (e) => {
    e.stopPropagation();
    hoveredRef.current = true;
    if (typeof document !== 'undefined') {
      document.body.style.cursor = 'pointer';
    }
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    hoveredRef.current = false;
    if (typeof document !== 'undefined') {
      document.body.style.cursor = '';
    }
  };

  const handlePointerDown = (e) => {
    pointerDownPosRef.current.x = e.clientX;
    pointerDownPosRef.current.y = e.clientY;
  };

  const handleClick = (e) => {
    e.stopPropagation();
    // Ignore drag-releases so orbiting the camera never triggers accidental selection
    const dx = e.clientX - pointerDownPosRef.current.x;
    const dy = e.clientY - pointerDownPosRef.current.y;
    if (Math.hypot(dx, dy) > 6) return;
    if (onSelect) onSelect(data.id);
  };

  const coronaSize = radius * 9.2;

  return (
    <group ref={ref} name={`star-${data.id}`}>
      {/* Dynamic stellar light illuminating nearby space & dust */}
      <pointLight
        color={visual.lightColor}
        intensity={visual.lightIntensity}
        distance={36}
        decay={1.85}
      />

      {/* Core procedural boiling photosphere */}
      <mesh renderOrder={10}>
        <sphereGeometry args={[radius, segments, segments]} />
        <shaderMaterial
          ref={surfaceMatRef}
          vertexShader={starSurfaceVertexShader}
          fragmentShader={starSurfaceFragmentShader}
          uniforms={surfaceUniforms}
          toneMapped
        />
      </mesh>

      {/* Tight gaseous chromosphere & solar prominence atmosphere */}
      <mesh renderOrder={12}>
        <sphereGeometry args={[radius * 1.15, chromoSegments, chromoSegments]} />
        <shaderMaterial
          ref={chromoMatRef}
          vertexShader={starChromosphereVertexShader}
          fragmentShader={starChromosphereFragmentShader}
          uniforms={chromoUniforms}
          transparent
          depthWrite={false}
          side={THREE.FrontSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Screen-aligned volumetric corona & soft optical bloom */}
      <mesh ref={coronaMeshRef} renderOrder={14} frustumCulled={false}>
        <planeGeometry args={[coronaSize, coronaSize]} />
        <shaderMaterial
          ref={coronaMatRef}
          vertexShader={starCoronaVertexShader}
          fragmentShader={starCoronaFragmentShader}
          uniforms={coronaUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Delicate astronomical reticle halo on hover or selection */}
      <mesh ref={reticleRef} renderOrder={15} visible={false}>
        <ringGeometry args={[radius * 1.48, radius * 1.535, 64]} />
        <meshBasicMaterial
          ref={reticleMatRef}
          color={visual.coronaColor}
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Enlarged transparent interaction hitbox for effortless desktop & touch tapping */}
      <mesh
        name={`star-hitbox-${data.id}`}
        userData={{ starId: data.id }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
      >
        <sphereGeometry args={[radius * 2.05, 16, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
});

export default Star;

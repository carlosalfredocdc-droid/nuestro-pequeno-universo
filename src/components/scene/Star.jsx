import { forwardRef, useMemo, useRef } from 'react';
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
 * a dynamic pointLight, and an enlarged transparent interaction hitbox.
 */
const Star = forwardRef(function Star({ data, quality, seed = 1.0, onSelect }, ref) {
  const surfaceMatRef = useRef(null);
  const chromoMatRef = useRef(null);
  const coronaMatRef = useRef(null);
  const coronaMeshRef = useRef(null);
  const hoveredRef = useRef(false);
  const hoverSmoothRef = useRef(0);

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

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Smooth hover energy swell
    const targetHover = hoveredRef.current ? 1 : 0;
    hoverSmoothRef.current += (targetHover - hoverSmoothRef.current) * Math.min(1, dt * 6.5);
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

    // Keep corona & anamorphic streak strictly aligned to camera screen plane despite parent orbital tilt
    const coronaMesh = coronaMeshRef.current;
    if (coronaMesh && coronaMesh.parent) {
      coronaMesh.parent.getWorldQuaternion(parentQuat);
      coronaMesh.quaternion.copy(parentQuat).invert().multiply(state.camera.quaternion);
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

  const handleClick = (e) => {
    e.stopPropagation();
    if (onSelect) onSelect(data.id);
  };

  const coronaSize = radius * 9.2;

  return (
    <group ref={ref} name={`star-${data.id}`}>
      {/* Dynamic stellar light illuminating nearby space & future Stage 3 dust */}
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

      {/* Enlarged transparent interaction hitbox (ready for Stage 4 tap/click selection) */}
      <mesh
        name={`star-hitbox-${data.id}`}
        userData={{ starId: data.id }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <sphereGeometry args={[radius * 1.85, 16, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
});

export default Star;

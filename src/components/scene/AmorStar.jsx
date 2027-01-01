import { forwardRef, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { AMOR_STAR_DATA, STARS_DATA } from '../../config/starsData';
import {
  amorSurfaceVertexShader,
  amorSurfaceFragmentShader,
} from '../../shaders/amorSurface';
import {
  starChromosphereVertexShader,
  starChromosphereFragmentShader,
  starCoronaVertexShader,
  starCoronaFragmentShader,
} from '../../shaders/starCorona';

/**
 * The radiant star "AMOR", born at the barycenter when Alesita & Carlitos coalesce.
 * Unites warm crimson-amber and cool sapphire-blue plasma into an incandescent pearlescent star
 * encircled by a delicate precessing fusion halo.
 */
const AmorStar = forwardRef(function AmorStar(
  { quality, visible = false, celebration = false, onSelect },
  ref
) {
  const surfaceMatRef = useRef(null);
  const chromoMatRef = useRef(null);
  const coronaMatRef = useRef(null);
  const coronaMeshRef = useRef(null);
  const haloRingARef = useRef(null);
  const haloRingBRef = useRef(null);
  const celebSmoothRef = useRef(0);
  const pointerDownRef = useRef({ x: 0, y: 0 });

  const parentQuat = useMemo(() => new THREE.Quaternion(), []);

  const { visual } = AMOR_STAR_DATA;
  const radius = visual.radius;
  const segments = quality.sphereSegments;
  const chromoSegments = Math.max(28, Math.floor(segments * 0.72));

  const surfaceUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPulseAmp: { value: radius * 0.022 },
      uCelebration: { value: 0 },
      uColorWarm: { value: new THREE.Color(STARS_DATA.warm.visual.surfaceColor) },
      uColorCool: { value: new THREE.Color(STARS_DATA.cool.visual.surfaceColor) },
      uColorRose: { value: new THREE.Color(visual.surfaceColor) },
      uColorCore: { value: new THREE.Color(visual.coreColor) },
    }),
    [radius, visual.coreColor, visual.surfaceColor]
  );

  const chromoUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: 9.14 },
      uHoverBoost: { value: 0.35 },
      uColorCore: { value: new THREE.Color(visual.coreColor) },
      uColorCorona: { value: new THREE.Color(visual.coronaColor) },
      uColorRim: { value: new THREE.Color(visual.rimColor) },
    }),
    [visual.coreColor, visual.coronaColor, visual.rimColor]
  );

  const coronaUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: 7.21 },
      uHoverBoost: { value: 0.42 },
      uColorCore: { value: new THREE.Color(visual.coreColor) },
      uColorCorona: { value: new THREE.Color(visual.coronaColor) },
      uColorRim: { value: new THREE.Color(visual.surfaceColor) },
    }),
    [visual.coreColor, visual.coronaColor, visual.surfaceColor]
  );

  useFrame((state, delta) => {
    if (!visible) return;
    const dt = Math.min(delta, 0.05);
    const targetCeleb = celebration ? 1.0 : 0.0;
    celebSmoothRef.current += (targetCeleb - celebSmoothRef.current) * Math.min(1, dt * 2.2);

    if (surfaceMatRef.current) {
      surfaceMatRef.current.uniforms.uTime.value += dt;
      surfaceMatRef.current.uniforms.uCelebration.value = celebSmoothRef.current;
    }
    if (chromoMatRef.current) {
      chromoMatRef.current.uniforms.uTime.value += dt;
      chromoMatRef.current.uniforms.uHoverBoost.value = 0.35 + celebSmoothRef.current * 0.45;
    }
    if (coronaMatRef.current) {
      coronaMatRef.current.uniforms.uTime.value += dt;
      coronaMatRef.current.uniforms.uHoverBoost.value = 0.42 + celebSmoothRef.current * 0.55;
    }

    const coronaMesh = coronaMeshRef.current;
    if (coronaMesh && coronaMesh.parent) {
      coronaMesh.parent.getWorldQuaternion(parentQuat);
      coronaMesh.quaternion.copy(parentQuat).invert().multiply(state.camera.quaternion);
    }

    if (haloRingARef.current) {
      haloRingARef.current.rotation.z += dt * 0.22;
      haloRingARef.current.rotation.x = Math.PI * 0.38 + Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
    }
    if (haloRingBRef.current) {
      haloRingBRef.current.rotation.z -= dt * 0.16;
      haloRingBRef.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.32) * 0.14;
    }
  });

  const handlePointerDown = (e) => {
    pointerDownRef.current.x = e.clientX;
    pointerDownRef.current.y = e.clientY;
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (!visible) return;
    const dx = e.clientX - pointerDownRef.current.x;
    const dy = e.clientY - pointerDownRef.current.y;
    if (Math.hypot(dx, dy) > 6) return;
    if (onSelect) onSelect('amor');
  };

  const coronaSize = radius * 10.6;

  return (
    <group ref={ref} name="star-amor" visible={visible} scale={visible ? 1 : 0.001}>
      <pointLight
        color={visual.lightColor}
        intensity={visible ? visual.lightIntensity : 0}
        distance={48}
        decay={1.7}
      />

      {/* Core dual-plasma photosphere */}
      <mesh renderOrder={11}>
        <sphereGeometry args={[radius, segments, segments]} />
        <shaderMaterial
          ref={surfaceMatRef}
          vertexShader={amorSurfaceVertexShader}
          fragmentShader={amorSurfaceFragmentShader}
          uniforms={surfaceUniforms}
          toneMapped
        />
      </mesh>

      {/* Luminous gaseous chromosphere */}
      <mesh renderOrder={13}>
        <sphereGeometry args={[radius * 1.18, chromoSegments, chromoSegments]} />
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

      {/* Intertwined delicate orbital fusion halos */}
      <mesh ref={haloRingARef} renderOrder={13}>
        <torusGeometry args={[radius * 1.65, 0.014, 12, 96]} />
        <meshBasicMaterial
          color="#ffd6a8"
          transparent
          opacity={0.34}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={haloRingBRef} rotation={[Math.PI * 0.56, 0.3, 0]} renderOrder={13}>
        <torusGeometry args={[radius * 1.92, 0.011, 12, 96]} />
        <meshBasicMaterial
          color="#a3cfff"
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Screen-aligned grand volumetric corona */}
      <mesh ref={coronaMeshRef} renderOrder={15} frustumCulled={false}>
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

      {/* Transparent click hitbox */}
      <mesh
        name="star-hitbox-amor"
        onPointerDown={handlePointerDown}
        onClick={handleClick}
      >
        <sphereGeometry args={[radius * 1.9, 16, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
});

export default AmorStar;

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BLACK_HOLE_CONFIG, UNIVERSE_COLORS } from '../../config/universeConfig';
import {
  blackHoleGeodesicVertexShader,
  blackHoleGeodesicFragmentShader,
} from '../../shaders/blackHoleGeodesic';

/**
 * Real-time 3D Schwarzschild Geodesic Black Hole 2.0 (Gargantua / Interstellar).
 * Rendered on a BackSide bounding sphere with exact premultiplied-alpha compositing
 * (ONE, ONE_MINUS_SRC_ALPHA) so the Event Horizon & strongly lensed inner photon sphere
 * occlude un-bent background elements cleanly while volumetric plasma, blackbody Doppler
 * filaments, and Einstein-ring lensed starlight blend seamlessly into deep space.
 */
export default function BlackHole({ quality }) {
  const meshRef = useRef(null);
  const matRef = useRef(null);

  const invMatrix = useMemo(() => new THREE.Matrix4(), []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScale: { value: BLACK_HOLE_CONFIG.scale },
      uDiskInner: { value: BLACK_HOLE_CONFIG.diskInnerRs },
      uDiskOuter: { value: BLACK_HOLE_CONFIG.diskOuterRs },
      uDiskHeight: { value: BLACK_HOLE_CONFIG.diskHeightRs },
      uSpinSpeed: { value: BLACK_HOLE_CONFIG.spinSpeed },
      uMaxSteps: { value: quality.blackHoleSteps },
      uDetailTier: { value: quality.tier === 'high' ? 1.0 : 0.0 },
      uModelMatrix: { value: new THREE.Matrix4() },
      uInvModelMatrix: { value: new THREE.Matrix4() },
      uColorCore: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleCore) },
      uColorGold: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleGold) },
      uColorAmber: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleAmber) },
      uColorBronze: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleBronze) },
      uColorViolet: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleVioletEdge) },
      uSpaceVoid: { value: new THREE.Color(UNIVERSE_COLORS.spaceVoid) },
      uSpaceGalactic: { value: new THREE.Color(UNIVERSE_COLORS.spaceGalacticBand) },
      uSpaceViolet: { value: new THREE.Color(UNIVERSE_COLORS.spaceVioletTint) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const mesh = meshRef.current;
    const mat = matRef.current;
    if (!mesh || !mat) return;

    mat.uniforms.uTime.value += dt;
    mat.uniforms.uMaxSteps.value = quality.blackHoleSteps;
    mat.uniforms.uDetailTier.value = quality.tier === 'high' ? 1.0 : 0.0;

    // Barely perceptible cinematic precession so the relativistic horizon feels alive
    const t = state.clock.elapsedTime;
    mesh.rotation.x = BLACK_HOLE_CONFIG.rotation[0] + Math.sin(t * 0.11) * 0.015;
    mesh.rotation.z = BLACK_HOLE_CONFIG.rotation[2] + Math.cos(t * 0.08) * 0.012;

    mesh.updateMatrixWorld();
    mat.uniforms.uModelMatrix.value.copy(mesh.matrixWorld);
    invMatrix.copy(mesh.matrixWorld).invert();
    mat.uniforms.uInvModelMatrix.value.copy(invMatrix);
  });

  // Bounding sphere covers the entire outer disk + atmospheric bloom & Einstein lensing envelope
  const boundingRadius = BLACK_HOLE_CONFIG.diskOuterRs * BLACK_HOLE_CONFIG.scale * 1.22;

  return (
    <mesh
      ref={meshRef}
      name="gargantua-black-hole"
      position={BLACK_HOLE_CONFIG.position}
      rotation={BLACK_HOLE_CONFIG.rotation}
      renderOrder={0}
      frustumCulled={false}
    >
      <sphereGeometry args={[boundingRadius, 40, 32]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={blackHoleGeodesicVertexShader}
        fragmentShader={blackHoleGeodesicFragmentShader}
        uniforms={uniforms}
        side={THREE.BackSide}
        transparent
        depthWrite={false}
        depthTest
        blending={THREE.CustomBlending}
        blendEquation={THREE.AddEquation}
        blendSrc={THREE.OneFactor}
        blendDst={THREE.OneMinusSrcAlphaFactor}
      />
    </mesh>
  );
}

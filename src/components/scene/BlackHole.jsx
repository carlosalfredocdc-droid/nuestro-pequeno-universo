import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BLACK_HOLE_CONFIG, UNIVERSE_COLORS } from '../../config/universeConfig';
import {
  blackHoleGeodesicVertexShader,
  blackHoleGeodesicFragmentShader,
} from '../../shaders/blackHoleGeodesic';

/**
 * Real-time 3D Schwarzschild Geodesic Black Hole (Gargantua / Interstellar).
 * Rendered on a single BackSide bounding sphere with exact premultiplied-alpha compositing
 * (ONE, ONE_MINUS_SRC_ALPHA) so the Event Horizon occludes deep-space stars & nebulae behind it
 * while outer glowing plasma and optical bloom blend seamlessly into the cosmos.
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
      uSpinSpeed: { value: BLACK_HOLE_CONFIG.spinSpeed },
      uMaxSteps: { value: quality.blackHoleSteps },
      uInvModelMatrix: { value: new THREE.Matrix4() },
      uColorCore: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleCore) },
      uColorGold: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleGold) },
      uColorAmber: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleAmber) },
      uColorBronze: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleBronze) },
      uColorViolet: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleVioletEdge) },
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

    // Barely perceptible cinematic precession so the relativistic horizon feels alive
    const t = state.clock.elapsedTime;
    mesh.rotation.x = BLACK_HOLE_CONFIG.rotation[0] + Math.sin(t * 0.11) * 0.015;
    mesh.rotation.z = BLACK_HOLE_CONFIG.rotation[2] + Math.cos(t * 0.08) * 0.012;

    mesh.updateMatrixWorld();
    invMatrix.copy(mesh.matrixWorld).invert();
    mat.uniforms.uInvModelMatrix.value.copy(invMatrix);
  });

  // Bounding sphere covers the entire outer disk + atmospheric bloom envelope
  const boundingRadius = BLACK_HOLE_CONFIG.diskOuterRs * BLACK_HOLE_CONFIG.scale * 1.2;

  return (
    <mesh
      ref={meshRef}
      name="gargantua-black-hole"
      position={BLACK_HOLE_CONFIG.position}
      rotation={BLACK_HOLE_CONFIG.rotation}
      renderOrder={0}
      frustumCulled={false}
    >
      <sphereGeometry args={[boundingRadius, 32, 24]} />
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

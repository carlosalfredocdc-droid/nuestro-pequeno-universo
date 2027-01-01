import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BINARY_SYSTEM_CONFIG } from '../../config/universeConfig';
import { STARS_DATA } from '../../config/starsData';
import { computeBinaryPositions } from '../../utils/keplerOrbit';
import {
  tidalStreamVertexShader,
  tidalStreamFragmentShader,
  circumbinaryDustVertexShader,
  circumbinaryDustFragmentShader,
  bridgeRibbonVertexShader,
  bridgeRibbonFragmentShader,
} from '../../shaders/dustStream';

function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Stage 3: Gravitational Plasma & Luminous Dust System.
 * Renders:
 * 1. A curved, bidirectional tidal stream (L1 Lagrangian mass-exchange bridge) connecting Solis & Caelum.
 * 2. A feather-soft glowing plasma filament core along the bridge spine (camera-facing ribbon).
 * 3. A circumbinary halo of cosmic dust motes illuminated in real time by both orbiting stars.
 *
 * All particle motion and dynamic lighting execute on the GPU for locked smoothness.
 */
export default function DustStream({ phaseRef, timeScaleRef, orbitScaleRef, storyPhase, quality }) {
  const streamMatRef = useRef(null);
  const dustMatRef = useRef(null);
  const ribbonMatRef = useRef(null);
  const ribbonGeoRef = useRef(null);
  const ribbonMeshRef = useRef(null);
  const streamPointsRef = useRef(null);
  const ribbonTimeRef = useRef(0);
  const simTimeRef = useRef(0);

  // Reusable math objects (zero allocations per frame)
  const posWarm = useMemo(() => new THREE.Vector3(), []);
  const posCool = useMemo(() => new THREE.Vector3(), []);
  const axisVec = useMemo(() => new THREE.Vector3(), []);
  const sideVec = useMemo(() => new THREE.Vector3(), []);
  const upVec = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const pointVec = useMemo(() => new THREE.Vector3(), []);
  const viewNormal = useMemo(() => new THREE.Vector3(), []);
  const parentQuat = useMemo(() => new THREE.Quaternion(), []);
  const invParentQuat = useMemo(() => new THREE.Quaternion(), []);
  const camLocalDir = useMemo(() => new THREE.Vector3(), []);
  const ribbonGroupRef = useRef(null);

  const ribbonSegments = 36;

  // 1. Tidal L1 plasma stream geometry & attributes
  const streamGeo = useMemo(() => {
    const count = quality.dustStreamCount;
    const rand = seededRandom(88421);

    const positions = new Float32Array(count * 3); // placeholder for bounding sphere
    const seeds = new Float32Array(count);
    const speeds = new Float32Array(count);
    const directions = new Float32Array(count);
    const radialOffsets = new Float32Array(count);
    const sizes = new Float32Array(count);
    const angleOffsets = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      seeds[i] = rand();
      speeds[i] = 0.07 + rand() * 0.13;
      directions[i] = rand() < 0.56 ? 1.0 : -1.0; // slight net flow warm -> cool
      radialOffsets[i] = 0.10 + Math.pow(rand(), 1.5) * 0.88;
      sizes[i] = 0.65 + Math.pow(rand(), 2.8) * 1.7;
      angleOffsets[i] = rand() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute('aDirection', new THREE.BufferAttribute(directions, 1));
    geo.setAttribute('aRadialOffset', new THREE.BufferAttribute(radialOffsets, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aAngleOffset', new THREE.BufferAttribute(angleOffsets, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 16);
    return geo;
  }, [quality.dustStreamCount]);

  // 2. Circumbinary luminous dust halo geometry
  const dustGeo = useMemo(() => {
    const count = quality.ambientDustCount;
    const rand = seededRandom(51937);

    const positions = new Float32Array(count * 3);
    const radii = new Float32Array(count);
    const angles = new Float32Array(count);
    const heights = new Float32Array(count);
    const speeds = new Float32Array(count);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Concentrated delicately around the binary orbital plane (clear of Gargantua's shadow)
      const r = 1.4 + Math.pow(rand(), 0.78) * 8.6;
      radii[i] = r;
      angles[i] = rand() * Math.PI * 2;
      heights[i] = (rand() - 0.5) * (0.9 + r * 0.2);
      // Differential Kepler-ish drift: inner dust orbits faster than outer dust
      speeds[i] = 0.042 / Math.pow(r * 0.16 + 0.35, 1.05) + 0.011;
      sizes[i] = 0.45 + Math.pow(rand(), 3.2) * 1.45;
      phases[i] = rand();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aRadius', new THREE.BufferAttribute(radii, 1));
    geo.setAttribute('aAngle', new THREE.BufferAttribute(angles, 1));
    geo.setAttribute('aHeight', new THREE.BufferAttribute(heights, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 14);
    return geo;
  }, [quality.ambientDustCount]);

  // 3. Soft translucent ribbon mesh hugging the curved L1 bridge spine
  const ribbonGeo = useMemo(() => {
    const vertCount = (ribbonSegments + 1) * 2;
    const positions = new Float32Array(vertCount * 3);
    const uvs = new Float32Array(vertCount * 2);
    const indices = [];

    for (let i = 0; i <= ribbonSegments; i++) {
      const t = i / ribbonSegments;
      uvs[i * 4] = t;
      uvs[i * 4 + 1] = 0;
      uvs[i * 4 + 2] = t;
      uvs[i * 4 + 3] = 1;

      if (i < ribbonSegments) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, c, b, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }, []);

  useEffect(() => {
    ribbonGeoRef.current = ribbonGeo;
    return () => {
      streamGeo.dispose();
      dustGeo.dispose();
      ribbonGeo.dispose();
    };
  }, [streamGeo, dustGeo, ribbonGeo]);

  const pixelRatio = useMemo(
    () => (typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 1.8) : 1),
    []
  );

  const streamUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uPosA: { value: new THREE.Vector3() },
      uPosB: { value: new THREE.Vector3() },
      uColorWarm: { value: new THREE.Color(STARS_DATA.warm.visual.surfaceColor) },
      uColorCool: { value: new THREE.Color(STARS_DATA.cool.visual.surfaceColor) },
      uColorBridgeMid: { value: new THREE.Color('#c8b6ff') },
    }),
    [pixelRatio]
  );

  const dustUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uPosA: { value: new THREE.Vector3() },
      uPosB: { value: new THREE.Vector3() },
      uColorWarm: { value: new THREE.Color(STARS_DATA.warm.visual.coronaColor) },
      uColorCool: { value: new THREE.Color(STARS_DATA.cool.visual.coronaColor) },
      uColorAmbient: { value: new THREE.Color('#5a6db3') },
    }),
    [pixelRatio]
  );

  const ribbonUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorWarm: { value: new THREE.Color(STARS_DATA.warm.visual.surfaceColor) },
      uColorCool: { value: new THREE.Color(STARS_DATA.cool.visual.surfaceColor) },
      uColorMid: { value: new THREE.Color('#a78bfa') },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const scale = timeScaleRef ? timeScaleRef.current : 1.0;

    // Gentle synchronized slowdown when selecting a star or pausing
    simTimeRef.current += dt * (0.28 + 0.72 * scale);
    ribbonTimeRef.current += dt * (0.35 + 0.65 * scale);

    computeBinaryPositions(phaseRef.current, BINARY_SYSTEM_CONFIG, posWarm, posCool);
    const orbitScale = orbitScaleRef ? orbitScaleRef.current : 1.0;
    posWarm.multiplyScalar(orbitScale);
    posCool.multiplyScalar(orbitScale);

    const showBridge =
      (storyPhase === 'exploring' || storyPhase === 'merging') && orbitScale > 0.08;
    if (ribbonMeshRef.current) ribbonMeshRef.current.visible = showBridge;
    if (streamPointsRef.current) streamPointsRef.current.visible = showBridge;

    if (streamMatRef.current) {
      streamMatRef.current.uniforms.uTime.value = simTimeRef.current;
      streamMatRef.current.uniforms.uPosA.value.copy(posWarm);
      streamMatRef.current.uniforms.uPosB.value.copy(posCool);
    }

    if (dustMatRef.current) {
      dustMatRef.current.uniforms.uTime.value = simTimeRef.current;
      dustMatRef.current.uniforms.uPosA.value.copy(posWarm);
      dustMatRef.current.uniforms.uPosB.value.copy(posCool);
    }

    if (ribbonMatRef.current) {
      ribbonMatRef.current.uniforms.uTime.value = ribbonTimeRef.current;
    }

    // Update thin camera-aligned glowing gas ribbon connecting both stars
    const rGeo = ribbonGeoRef.current;
    const rGroup = ribbonGroupRef.current;
    if (showBridge && rGeo && rGroup && rGroup.parent) {
      rGroup.parent.getWorldQuaternion(parentQuat);
      invParentQuat.copy(parentQuat).invert();
      camLocalDir
        .subVectors(state.camera.position, rGroup.parent.position)
        .applyQuaternion(invParentQuat)
        .normalize();

      axisVec.subVectors(posCool, posWarm);
      const len = Math.max(axisVec.length(), 0.001);
      axisVec.divideScalar(len);

      sideVec.crossVectors(axisVec, upVec).normalize();
      viewNormal.crossVectors(axisVec, camLocalDir).normalize();

      const posAttr = rGeo.getAttribute('position');
      const arr = posAttr.array;

      for (let i = 0; i <= ribbonSegments; i++) {
        const t = i / ribbonSegments;
        const u = 0.14 + t * 0.72;

        const sCurve = (Math.sin(t * Math.PI * 2) * 0.62 + Math.sin(t * Math.PI) * 0.22) * orbitScale;
        const width = (0.16 + 0.42 * Math.sin(t * Math.PI)) * 0.66 * Math.max(0.45, orbitScale);

        pointVec.lerpVectors(posWarm, posCool, u);
        pointVec.addScaledVector(sideVec, sCurve);

        const idx = i * 6;
        arr[idx] = pointVec.x - viewNormal.x * width;
        arr[idx + 1] = pointVec.y - viewNormal.y * width;
        arr[idx + 2] = pointVec.z - viewNormal.z * width;

        arr[idx + 3] = pointVec.x + viewNormal.x * width;
        arr[idx + 4] = pointVec.y + viewNormal.y * width;
        arr[idx + 5] = pointVec.z + viewNormal.z * width;
      }

      posAttr.needsUpdate = true;
    }
  });

  return (
    <group name="gravitational-dust-system" ref={ribbonGroupRef}>
      {/* Whisper-soft luminous tidal plasma filament core */}
      <mesh ref={ribbonMeshRef} geometry={ribbonGeo} renderOrder={7} frustumCulled={false}>
        <shaderMaterial
          ref={ribbonMatRef}
          vertexShader={bridgeRibbonVertexShader}
          fragmentShader={bridgeRibbonFragmentShader}
          uniforms={ribbonUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Curved bidirectional L1 gravitational particle stream */}
      <points ref={streamPointsRef} geometry={streamGeo} renderOrder={9} frustumCulled={false}>
        <shaderMaterial
          ref={streamMatRef}
          vertexShader={tidalStreamVertexShader}
          fragmentShader={tidalStreamFragmentShader}
          uniforms={streamUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Circumbinary luminous dust motes catching warm & cool starlight */}
      <points geometry={dustGeo} renderOrder={6} frustumCulled={false}>
        <shaderMaterial
          ref={dustMatRef}
          vertexShader={circumbinaryDustVertexShader}
          fragmentShader={circumbinaryDustFragmentShader}
          uniforms={dustUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

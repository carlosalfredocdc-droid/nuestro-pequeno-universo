import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const shockwaveVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const shockwaveFragmentShader = /* glsl */ `
  precision mediump float;

  uniform float uProgress; // 0..1 expansion wave
  uniform float uOpacity;
  uniform vec3 uColorInner;
  uniform vec3 uColorOuter;

  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ringRadius = mix(0.06, 0.92, uProgress);
    float ringWidth = mix(0.14, 0.045, uProgress);
    float ring = exp(-pow((r - ringRadius) / ringWidth, 2.0));
    float trailing = exp(-max(0.0, ringRadius - r) * 5.2) * step(r, ringRadius) * 0.32;

    vec3 col = mix(uColorInner, uColorOuter, smoothstep(ringRadius - 0.16, ringRadius + 0.08, r));
    col = mix(col, vec3(1.0, 0.98, 0.95), ring * 0.58);

    float fade = (1.0 - uProgress) * smoothstep(0.0, 0.08, uProgress) * uOpacity;
    float alpha = clamp((ring + trailing) * fade, 0.0, 1.0);
    if (alpha < 0.002) discard;

    gl_FragColor = vec4(col * 1.45, alpha);
  }
`;

const novaFlashFragmentShader = /* glsl */ `
  precision mediump float;

  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float core = exp(-r * r * 14.0);
    float halo = exp(-r * 3.6) * 0.58;
    float streak = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 2.2) * 0.45;
    float edge = smoothstep(1.0, 0.35, r);

    vec3 col = mix(vec3(1.0, 0.78, 0.68), vec3(1.0, 0.98, 0.94), core);
    float alpha = clamp((core + halo + streak) * edge * uIntensity, 0.0, 1.0);
    if (alpha < 0.002) discard;

    gl_FragColor = vec4(col * 1.65, alpha);
  }
`;

const burstVertexShader = /* glsl */ `
  attribute vec3 aDir;
  attribute float aSpeed;
  attribute float aSize;
  attribute float aMix;
  attribute float aPhase;

  uniform float uBurstTime;
  uniform float uPixelRatio;
  uniform float uFade;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float t = max(uBurstTime, 0.0);
    // Smooth outward deceleration + gentle orbital swirl
    float dist = aSpeed * (1.0 - exp(-t * 0.95)) * 13.5 + t * aSpeed * 0.55;
    float swirl = t * 0.24 * (0.4 + aMix);
    float cs = cos(swirl);
    float sn = sin(swirl);
    vec3 dir = vec3(
      aDir.x * cs - aDir.z * sn,
      aDir.y,
      aDir.x * sn + aDir.z * cs
    );
    vec3 pos = dir * dist;

    vec3 warm = vec3(1.0, 0.56, 0.36);
    vec3 cool = vec3(0.46, 0.76, 1.0);
    vec3 pearl = vec3(1.0, 0.94, 0.88);
    vec3 baseCol = mix(warm, cool, aMix);
    vColor = mix(baseCol, pearl, exp(-t * 0.8) * 0.55);

    float twinkle = 0.65 + 0.35 * sin(t * 4.2 + aPhase * 28.0);
    float rise = smoothstep(0.0, 0.18, t);
    vAlpha = rise * twinkle * uFade;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp(aSize * uPixelRatio * (140.0 / max(-mvPos.z, 1.0)), 1.2, 12.0);
  }
`;

const burstFragmentShader = /* glsl */ `
  precision mediump float;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float core = exp(-d * d * 28.0);
    float soft = exp(-d * d * 7.5) * 0.42;
    float alpha = clamp((core + soft) * vAlpha, 0.0, 0.92);

    gl_FragColor = vec4(vColor * (0.95 + core * 0.65), alpha);
  }
`;

function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Real-time 3D volumetric shockwave, coalescence flash, and celebration stardust burst
 * triggered when Alesita & Carlitos fuse into AMOR and again when "Sí" is clicked for 2027.
 */
export default function MergerEffects({ storyPhase, mergerProgressRef, quality }) {
  const shockMatRef = useRef(null);
  const flashMatRef = useRef(null);
  const flashMeshRef = useRef(null);
  const burstMatRef = useRef(null);

  const shockClockRef = useRef(-1);
  const burstClockRef = useRef(-1);
  const prevPhaseRef = useRef(storyPhase);
  const mergerBurstFiredRef = useRef(false);
  const parentQuat = useMemo(() => new THREE.Quaternion(), []);

  const burstCount = quality.tier === 'high' ? 460 : 220;

  const burstGeo = useMemo(() => {
    const rand = seededRandom(202701);
    const positions = new Float32Array(burstCount * 3);
    const dirs = new Float32Array(burstCount * 3);
    const speeds = new Float32Array(burstCount);
    const sizes = new Float32Array(burstCount);
    const mixes = new Float32Array(burstCount);
    const phases = new Float32Array(burstCount);

    for (let i = 0; i < burstCount; i++) {
      const u = rand();
      const v = rand();
      const theta = 2 * Math.PI * u;
      // Slightly concentrated toward the orbital plane with graceful 3D spherical scatter
      const cosPhi = (2 * v - 1) * (rand() < 0.55 ? 0.45 : 1.0);
      const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));

      dirs[i * 3] = sinPhi * Math.cos(theta);
      dirs[i * 3 + 1] = cosPhi;
      dirs[i * 3 + 2] = sinPhi * Math.sin(theta);

      speeds[i] = 0.25 + Math.pow(rand(), 0.8) * 1.15;
      sizes[i] = 0.7 + Math.pow(rand(), 2.4) * 2.2;
      mixes[i] = rand();
      phases[i] = rand();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aDir', new THREE.BufferAttribute(dirs, 3));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aMix', new THREE.BufferAttribute(mixes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 26);
    return geo;
  }, [burstCount]);

  useEffect(() => {
    return () => burstGeo.dispose();
  }, [burstGeo]);

  const pixelRatio = useMemo(
    () => (typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 1.8) : 1),
    []
  );

  const shockUniforms = useMemo(
    () => ({
      uProgress: { value: 1 },
      uOpacity: { value: 0 },
      uColorInner: { value: new THREE.Color('#78b9ff') },
      uColorOuter: { value: new THREE.Color('#ff8e66') },
    }),
    []
  );

  const flashUniforms = useMemo(
    () => ({
      uIntensity: { value: 0 },
    }),
    []
  );

  const burstUniforms = useMemo(
    () => ({
      uBurstTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uFade: { value: 0 },
    }),
    [pixelRatio]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const prevPhase = prevPhaseRef.current;

    if (storyPhase === 'exploring') {
      mergerBurstFiredRef.current = false;
      shockClockRef.current = -1;
      burstClockRef.current = -1;
    }

    // Trigger coalescence shockwave & stardust burst right as stars collide (p >= 0.87)
    if (
      storyPhase === 'merging' &&
      !mergerBurstFiredRef.current &&
      mergerProgressRef.current >= 0.87
    ) {
      mergerBurstFiredRef.current = true;
      shockClockRef.current = 0;
      burstClockRef.current = 0;
    }

    // Trigger a second celebratory golden-sapphire wave when "Sí" is clicked!
    if (prevPhase !== 'finale' && storyPhase === 'finale') {
      shockClockRef.current = 0;
      burstClockRef.current = 0;
    }
    prevPhaseRef.current = storyPhase;

    // 1. Update volumetric shockwave ring
    if (shockMatRef.current) {
      if (shockClockRef.current >= 0) {
        shockClockRef.current += dt * 0.44;
        if (shockClockRef.current >= 1.0) {
          shockClockRef.current = -1;
          shockMatRef.current.uniforms.uOpacity.value = 0;
        } else {
          shockMatRef.current.uniforms.uProgress.value = shockClockRef.current;
          shockMatRef.current.uniforms.uOpacity.value = 0.88;
        }
      } else {
        shockMatRef.current.uniforms.uOpacity.value = 0;
      }
    }

    // 2. Update coalescence nova flash billboard
    if (flashMatRef.current) {
      let flashVal = 0;
      if (storyPhase === 'merging') {
        const p = mergerProgressRef.current;
        if (p > 0.78) {
          // Peaks at p = 0.92 right when the two stars fuse into AMOR
          flashVal = Math.exp(-Math.pow((p - 0.92) / 0.068, 2.0)) * 1.18;
        }
      } else if (shockClockRef.current >= 0 && shockClockRef.current < 0.35) {
        flashVal = Math.sin((shockClockRef.current / 0.35) * Math.PI) * 0.52;
      }
      flashMatRef.current.uniforms.uIntensity.value = flashVal;
    }

    const flashMesh = flashMeshRef.current;
    if (flashMesh && flashMesh.parent) {
      flashMesh.parent.getWorldQuaternion(parentQuat);
      flashMesh.quaternion.copy(parentQuat).invert().multiply(state.camera.quaternion);
    }

    // 3. Update 3D expanding stardust burst
    if (burstMatRef.current) {
      if (burstClockRef.current >= 0) {
        burstClockRef.current += dt;
        const t = burstClockRef.current;
        // In finale, keep shimmering stardust drifting gently across the whole universe
        const fade =
          storyPhase === 'finale'
            ? Math.max(0.28, Math.exp(-t * 0.12))
            : Math.exp(-t * 0.28);
        burstMatRef.current.uniforms.uBurstTime.value = t;
        burstMatRef.current.uniforms.uFade.value = fade;
      } else {
        burstMatRef.current.uniforms.uFade.value = 0;
      }
    }
  });

  return (
    <group name="merger-vfx">
      {/* Expanding 3D orbital shockwave ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={16} frustumCulled={false}>
        <planeGeometry args={[28, 28]} />
        <shaderMaterial
          ref={shockMatRef}
          vertexShader={shockwaveVertexShader}
          fragmentShader={shockwaveFragmentShader}
          uniforms={shockUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Volumetric coalescence nova flash */}
      <mesh ref={flashMeshRef} renderOrder={18} frustumCulled={false}>
        <planeGeometry args={[22, 22]} />
        <shaderMaterial
          ref={flashMatRef}
          vertexShader={shockwaveVertexShader}
          fragmentShader={novaFlashFragmentShader}
          uniforms={flashUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 3D outward shimmering stardust burst */}
      <points geometry={burstGeo} renderOrder={17} frustumCulled={false}>
        <shaderMaterial
          ref={burstMatRef}
          vertexShader={burstVertexShader}
          fragmentShader={burstFragmentShader}
          uniforms={burstUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

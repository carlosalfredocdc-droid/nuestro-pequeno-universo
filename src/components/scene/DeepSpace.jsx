import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { UNIVERSE_COLORS } from '../../config/universeConfig';
import {
  spaceBackdropVertexShader,
  spaceBackdropFragmentShader,
} from '../../shaders/spaceBackdrop';

const starfieldVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = aColor;

    // Subtle astronomical scintillation
    vTwinkle = 0.78 + 0.22 * sin(uTime * (0.8 + fract(aPhase) * 1.4) + aPhase * 6.2831);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * uPixelRatio * (220.0 / max(-mvPosition.z, 1.0));
  }
`;

const starfieldFragmentShader = /* glsl */ `
  precision mediump float;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    // Bright pinpoint core + soft optical falloff
    float core = exp(-d * d * 26.0);
    float halo = exp(-d * d * 7.2) * 0.48;
    float alpha = clamp((core + halo) * vTwinkle, 0.0, 1.0);

    gl_FragColor = vec4(vColor, alpha);
  }
`;

// Deterministic PRNG so the starfield stays consistent across mounts
function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function DeepSpace({ quality }) {
  const backdropMatRef = useRef(null);
  const starsMatRef = useRef(null);
  const starsPointsRef = useRef(null);

  const backdropUniforms = useMemo(
    () => ({
      uColorVoid: { value: new THREE.Color(UNIVERSE_COLORS.spaceVoid) },
      uColorDeepBlue: { value: new THREE.Color(UNIVERSE_COLORS.spaceDeepBlue) },
      uColorGalactic: { value: new THREE.Color(UNIVERSE_COLORS.spaceGalacticBand) },
      uColorViolet: { value: new THREE.Color(UNIVERSE_COLORS.spaceVioletTint) },
      uTime: { value: 0 },
    }),
    []
  );

  const { geometry: starGeometry, uniforms: starUniforms } = useMemo(() => {
    const count = quality.starCount;
    const rand = seededRandom(42071);

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    // Subtle astronomical spectral colors (low saturation, natural telescope palette)
    const palette = [
      new THREE.Color('#cadcff'), // O/B blue-white
      new THREE.Color('#e8f0ff'), // A white-blue
      new THREE.Color('#f7f8fc'), // F pure white
      new THREE.Color('#fff2dc'), // G warm white
      new THREE.Color('#ffdcb0'), // K pale amber
      new THREE.Color('#d6ccff'), // faint violet-white
    ];

    for (let i = 0; i < count; i++) {
      // Uniform spherical shell distribution far behind the black hole & binary system
      const u = rand();
      const v = rand();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const radius = 92 + rand() * 145;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      // Weighted color selection (mostly crisp white & cool blue-white)
      const pick = rand();
      const col =
        pick < 0.32
          ? palette[1]
          : pick < 0.58
          ? palette[2]
          : pick < 0.76
          ? palette[0]
          : pick < 0.88
          ? palette[3]
          : pick < 0.95
          ? palette[4]
          : palette[5];

      const brightness = 0.55 + Math.pow(rand(), 2.2) * 0.65;
      colors[i * 3] = col.r * brightness;
      colors[i * 3 + 1] = col.g * brightness;
      colors[i * 3 + 2] = col.b * brightness;

      // Power-law star magnitude distribution: mostly pinpoint stars, few prominent stars
      const magnitude = Math.pow(rand(), 3.6);
      sizes[i] = 0.9 + magnitude * 3.1;
      phases[i] = rand();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const uniforms = {
      uTime: { value: 0 },
      uPixelRatio: {
        value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1,
      },
    };

    return { geometry: geo, uniforms };
  }, [quality.starCount]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (backdropMatRef.current) {
      backdropMatRef.current.uniforms.uTime.value += dt;
    }
    if (starsMatRef.current) {
      starsMatRef.current.uniforms.uTime.value += dt;
    }
    if (starsPointsRef.current) {
      // Imperceptible cosmic drift for living depth
      starsPointsRef.current.rotation.y += dt * 0.0022;
    }
  });

  return (
    <group name="deep-space">
      {/* Procedural 3D blue-black cosmic dome */}
      <mesh renderOrder={-20} frustumCulled={false}>
        <sphereGeometry args={[260, 48, 32]} />
        <shaderMaterial
          ref={backdropMatRef}
          vertexShader={spaceBackdropVertexShader}
          fragmentShader={spaceBackdropFragmentShader}
          uniforms={backdropUniforms}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Distant 3D astronomical starfield */}
      <points ref={starsPointsRef} geometry={starGeometry} renderOrder={-10} frustumCulled={false}>
        <shaderMaterial
          ref={starsMatRef}
          vertexShader={starfieldVertexShader}
          fragmentShader={starfieldFragmentShader}
          uniforms={starUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

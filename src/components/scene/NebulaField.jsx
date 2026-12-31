import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { UNIVERSE_COLORS } from '../../config/universeConfig';
import {
  nebulaVolumeVertexShader,
  nebulaVolumeFragmentShader,
} from '../../shaders/nebulaVolume';

const NEBULA_LAYERS = [
  // Wide deep backdrop framing giant Gargantua (royal violet & midnight indigo)
  {
    position: [-54, 18, -124],
    rotation: [0.06, 0.24, -0.22],
    scale: [195, 130, 1],
    seed: 1.3,
    opacity: 0.36,
    primary: UNIVERSE_COLORS.nebulaVioletDeep,
    secondary: UNIVERSE_COLORS.nebulaIndigo,
    highlight: UNIVERSE_COLORS.nebulaVioletSoft,
  },
  {
    position: [58, -22, -128],
    rotation: [-0.08, -0.22, 0.30],
    scale: [205, 135, 1],
    seed: 4.7,
    opacity: 0.34,
    primary: UNIVERSE_COLORS.nebulaIndigo,
    secondary: UNIVERSE_COLORS.nebulaVioletDeep,
    highlight: UNIVERSE_COLORS.nebulaCyanWhisper,
  },
  {
    position: [-46, -28, -108],
    rotation: [0.10, 0.14, -0.15],
    scale: [170, 115, 1],
    seed: 8.2,
    opacity: 0.28,
    primary: UNIVERSE_COLORS.nebulaVioletDeep,
    secondary: UNIVERSE_COLORS.nebulaVioletSoft,
    highlight: UNIVERSE_COLORS.nebulaCyanWhisper,
  },
  {
    position: [52, 24, -112],
    rotation: [0.14, -0.24, 0.14],
    scale: [175, 118, 1],
    seed: 12.6,
    opacity: 0.28,
    primary: UNIVERSE_COLORS.nebulaVioletDeep,
    secondary: UNIVERSE_COLORS.nebulaIndigo,
    highlight: UNIVERSE_COLORS.nebulaVioletSoft,
  },
  // Peripheral 3D clouds so orbiting 360° stays deeply atmospheric
  {
    position: [-102, -8, -18],
    rotation: [0.05, Math.PI * 0.44, 0.2],
    scale: [155, 105, 1],
    seed: 16.9,
    opacity: 0.24,
    primary: UNIVERSE_COLORS.nebulaIndigo,
    secondary: UNIVERSE_COLORS.nebulaVioletDeep,
    highlight: UNIVERSE_COLORS.nebulaVioletSoft,
  },
  {
    position: [104, 12, -20],
    rotation: [-0.08, -Math.PI * 0.46, -0.18],
    scale: [155, 105, 1],
    seed: 21.4,
    opacity: 0.24,
    primary: UNIVERSE_COLORS.nebulaVioletDeep,
    secondary: UNIVERSE_COLORS.nebulaIndigo,
    highlight: UNIVERSE_COLORS.nebulaCyanWhisper,
  },
  {
    position: [0, -14, 112],
    rotation: [0.12, Math.PI, 0.24],
    scale: [185, 115, 1],
    seed: 27.1,
    opacity: 0.26,
    primary: UNIVERSE_COLORS.nebulaIndigo,
    secondary: UNIVERSE_COLORS.nebulaVioletDeep,
    highlight: UNIVERSE_COLORS.nebulaVioletSoft,
  },
];

function NebulaLayer({ config, octaves }) {
  const matRef = useRef(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: config.seed },
      uOpacity: { value: config.opacity },
      uOctaves: { value: octaves },
      uColorPrimary: { value: new THREE.Color(config.primary) },
      uColorSecondary: { value: new THREE.Color(config.secondary) },
      uColorHighlight: { value: new THREE.Color(config.highlight) },
    }),
    [config, octaves]
  );

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
      matRef.current.uniforms.uOctaves.value = octaves;
    }
  });

  return (
    <mesh
      position={config.position}
      rotation={config.rotation}
      scale={config.scale}
      renderOrder={-5}
    >
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={nebulaVolumeVertexShader}
        fragmentShader={nebulaVolumeFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

export default function NebulaField({ quality }) {
  const activeLayers = useMemo(
    () => NEBULA_LAYERS.slice(0, quality.nebulaCount),
    [quality.nebulaCount]
  );

  return (
    <group name="nebula-field">
      {activeLayers.map((layer) => (
        <NebulaLayer key={layer.seed} config={layer} octaves={quality.nebulaOctaves} />
      ))}
    </group>
  );
}

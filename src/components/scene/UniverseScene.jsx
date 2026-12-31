import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA_CONFIG } from '../../config/universeConfig';
import { useDeviceQuality } from '../../hooks/useDeviceQuality';
import DeepSpace from './DeepSpace';
import NebulaField from './NebulaField';
import BlackHole from './BlackHole';
import CameraRig from './CameraRig';

export default function UniverseScene() {
  const quality = useDeviceQuality();
  const initialCam =
    quality.isPortrait || quality.isMobileViewport
      ? CAMERA_CONFIG.mobile
      : CAMERA_CONFIG.desktop;

  return (
    <div className="universe-canvas-wrapper">
      <Canvas
        dpr={quality.dpr}
        camera={{
          position: initialCam.introPosition,
          fov: initialCam.fov,
          near: 0.1,
          far: 600,
        }}
        gl={{
          antialias: quality.tier === 'high',
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <color attach="background" args={['#02040a']} />

        {/* Minimal cosmic ambient fill (star lights will illuminate foreground in Stage 2/3) */}
        <ambientLight intensity={0.08} color="#9ab3e8" />

        <Suspense fallback={null}>
          <DeepSpace quality={quality} />
          <NebulaField quality={quality} />
          <BlackHole quality={quality} />
          {/* Stage 2 will mount <BinarySystem /> and <OrbitalPaths /> at the barycenter (0, 0, 0) */}
          <CameraRig quality={quality} />
        </Suspense>
      </Canvas>
    </div>
  );
}

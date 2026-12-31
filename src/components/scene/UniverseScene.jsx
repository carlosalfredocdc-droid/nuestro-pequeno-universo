import { Suspense, useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import { CAMERA_CONFIG } from '../../config/universeConfig';
import { useDeviceQuality } from '../../hooks/useDeviceQuality';
import DeepSpace from './DeepSpace';
import NebulaField from './NebulaField';
import BlackHole from './BlackHole';
import BinarySystem from './BinarySystem';
import CameraRig from './CameraRig';

export default function UniverseScene() {
  const quality = useDeviceQuality();
  const [dpr, setDpr] = useState(quality.maxDpr);

  useEffect(() => {
    setDpr(quality.maxDpr);
  }, [quality.maxDpr]);

  // Adaptive DPR ensures silky fluidity across both flagship desktops and mobile phones
  const handleIncline = useCallback(() => {
    setDpr((curr) => Math.min(quality.maxDpr, +(curr + 0.15).toFixed(2)));
  }, [quality.maxDpr]);

  const handleDecline = useCallback(() => {
    setDpr((curr) => Math.max(quality.minDpr, +(curr - 0.15).toFixed(2)));
  }, [quality.minDpr]);

  const initialCam =
    quality.isPortrait || quality.isMobileViewport
      ? CAMERA_CONFIG.mobile
      : CAMERA_CONFIG.desktop;

  return (
    <div className="universe-canvas-wrapper">
      <Canvas
        dpr={dpr}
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
          toneMappingExposure: 1.06,
        }}
      >
        <color attach="background" args={['#02040a']} />

        {/* Subtle adaptive performance monitor for locked smoothness */}
        <PerformanceMonitor
          ms={350}
          iterations={8}
          threshold={0.75}
          onIncline={handleIncline}
          onDecline={handleDecline}
        />

        {/* Minimal cosmic ambient fill; the two binary stars provide real dynamic foreground illumination */}
        <ambientLight intensity={0.07} color="#9ab3e8" />

        <Suspense fallback={null}>
          <DeepSpace quality={quality} />
          <NebulaField quality={quality} />
          <BlackHole quality={quality} />
          <BinarySystem quality={quality} />
          <CameraRig quality={quality} />
        </Suspense>
      </Canvas>
    </div>
  );
}

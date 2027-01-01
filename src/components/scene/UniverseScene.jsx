import { Suspense, useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import { CAMERA_CONFIG } from '../../config/universeConfig';
import { useDeviceQuality } from '../../hooks/useDeviceQuality';
import { useUniverseState } from '../../state/useUniverseState';
import DeepSpace from './DeepSpace';
import NebulaField from './NebulaField';
import BlackHole from './BlackHole';
import BinarySystem from './BinarySystem';
import CameraRig from './CameraRig';
import PostProcessing from './PostProcessing';

export default function UniverseScene() {
  const quality = useDeviceQuality();
  const { selectedStarId, clearSelection } = useUniverseState();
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

  const handlePointerMissed = useCallback(() => {
    if (selectedStarId) {
      clearSelection();
    }
  }, [selectedStarId, clearSelection]);

  const initialCam =
    quality.isPortrait || quality.isMobileViewport
      ? CAMERA_CONFIG.mobile
      : CAMERA_CONFIG.desktop;

  return (
    <div className="universe-canvas-wrapper">
      <Canvas
        dpr={dpr}
        onPointerMissed={handlePointerMissed}
        camera={{
          position: initialCam.introPosition,
          fov: initialCam.fov,
          near: 0.1,
          far: 600,
        }}
        gl={{
          antialias: !quality.enablePostProcessing && quality.tier === 'high',
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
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

        {/* Minimal cool cosmic ambient fill; the two binary stars provide real dynamic foreground illumination */}
        <ambientLight intensity={0.09} color="#8ba8e6" />

        <Suspense fallback={null}>
          <DeepSpace quality={quality} />
          <NebulaField quality={quality} />
          <BlackHole quality={quality} />
          <BinarySystem quality={quality} />
          <CameraRig quality={quality} />
          <PostProcessing enabled={quality.enablePostProcessing} />
        </Suspense>
      </Canvas>
    </div>
  );
}

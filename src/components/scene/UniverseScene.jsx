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
  const { selectedStarId, storyPhase, clearSelection } = useUniverseState();
  const [dpr, setDpr] = useState(quality.maxDpr);
  const [contextLost, setContextLost] = useState(false);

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
    if (selectedStarId && storyPhase === 'exploring') {
      clearSelection();
    }
  }, [selectedStarId, storyPhase, clearSelection]);

  const handleCreated = useCallback(({ gl }) => {
    const canvas = gl.domElement;
    const onLost = (e) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => {
      setContextLost(false);
    };
    canvas.addEventListener('webglcontextlost', onLost, false);
    canvas.addEventListener('webglcontextrestored', onRestored, false);
  }, []);

  const initialCam =
    quality.isPortrait || quality.isMobileViewport
      ? CAMERA_CONFIG.mobile
      : CAMERA_CONFIG.desktop;

  return (
    <div className="universe-canvas-wrapper">
      <Canvas
        dpr={dpr}
        onPointerMissed={handlePointerMissed}
        onCreated={handleCreated}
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

      {contextLost && (
        <div className="webgl-fallback" role="alert">
          <div className="webgl-fallback-card">
            <span className="hud-eyebrow">Contexto gráfico pausado</span>
            <h2 className="webgl-fallback-title">Restaurando el universo…</h2>
            <p className="webgl-fallback-text">
              El dispositivo suspendió temporalmente WebGL para ahorrar energía.
            </p>
            <button
              type="button"
              className="star-action-primary"
              onClick={() => window.location.reload()}
            >
              Recargar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

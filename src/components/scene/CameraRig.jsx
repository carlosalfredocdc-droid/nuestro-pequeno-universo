import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import gsap from 'gsap';
import { CAMERA_CONFIG } from '../../config/universeConfig';
import { useUniverseState } from '../../state/useUniverseState';

/**
 * Cinematic camera controller with smooth OrbitControls damping,
 * responsive desktop/mobile framing, and a GSAP arrival glide on load.
 */
export default function CameraRig({ quality }) {
  const controlsRef = useRef(null);
  const introTweenRef = useRef(null);
  const userHasInteractedRef = useRef(false);

  const { camera } = useThree();
  const { setIntroComplete } = useUniverseState();

  const preset =
    quality.isPortrait || quality.isMobileViewport
      ? CAMERA_CONFIG.mobile
      : CAMERA_CONFIG.desktop;

  // Cinematic GSAP intro glide on initial mount
  useEffect(() => {
    const startPos = preset.introPosition;
    const endPos = preset.defaultPosition;
    const target = preset.target;

    camera.position.set(startPos[0], startPos[1], startPos[2]);
    if (controlsRef.current) {
      controlsRef.current.target.set(target[0], target[1], target[2]);
      controlsRef.current.update();
    } else {
      camera.lookAt(target[0], target[1], target[2]);
    }

    const tween = gsap.to(camera.position, {
      x: endPos[0],
      y: endPos[1],
      z: endPos[2],
      duration: CAMERA_CONFIG.introDuration,
      ease: 'power3.out',
      onUpdate: () => {
        if (controlsRef.current) {
          controlsRef.current.update();
        }
      },
      onComplete: () => {
        setIntroComplete(true);
      },
    });

    introTweenRef.current = tween;
    return () => {
      tween.kill();
    };
    // Run intro glide once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Adapt FOV and framing smoothly on orientation/viewport changes if user hasn't taken manual control
  useEffect(() => {
    camera.fov = preset.fov;
    camera.updateProjectionMatrix();

    if (!userHasInteractedRef.current && introTweenRef.current && !introTweenRef.current.isActive()) {
      gsap.to(camera.position, {
        x: preset.defaultPosition[0],
        y: preset.defaultPosition[1],
        z: preset.defaultPosition[2],
        duration: 0.9,
        ease: 'power2.out',
        onUpdate: () => {
          if (controlsRef.current) controlsRef.current.update();
        },
      });
    }
  }, [camera, preset]);

  const handleControlStart = () => {
    userHasInteractedRef.current = true;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = false;
    }
    if (introTweenRef.current && introTweenRef.current.isActive()) {
      introTweenRef.current.kill();
      setIntroComplete(true);
    }
  };

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.045}
      enablePan={false}
      rotateSpeed={0.55}
      zoomSpeed={0.75}
      minDistance={preset.minDistance}
      maxDistance={preset.maxDistance}
      minPolarAngle={Math.PI * 0.14}
      maxPolarAngle={Math.PI * 0.86}
      autoRotate
      autoRotateSpeed={0.14}
      onStart={handleControlStart}
    />
  );
}

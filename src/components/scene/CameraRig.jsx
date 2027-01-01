import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import gsap from 'gsap';
import * as THREE from 'three';
import { BLACK_HOLE_CONFIG, CAMERA_CONFIG } from '../../config/universeConfig';
import { useUniverseState } from '../../state/useUniverseState';

/**
 * Cinematic camera controller handling:
 * 1. GSAP arrival glide on initial mount
 * 2. Smooth GSAP focus transition onto either orbiting star (framing Gargantua behind it)
 * 3. Live delta tracking so focused stars stay locked in view during slow-motion orbits
 * 4. Seamless reset back to the panoramic binary system overview
 * 5. Full manual OrbitControls freedom at any moment + Escape key exit
 */
export default function CameraRig({ quality }) {
  const controlsRef = useRef(null);
  const introTweenRef = useRef(null);
  const transitionTweenRef = useRef(null);
  const userHasInteractedRef = useRef(false);
  const introDoneRef = useRef(false);
  const prevSelectedRef = useRef(null);
  const trackingStarRef = useRef(null);
  const isTransitioningRef = useRef(false);
  const transitionProgressRef = useRef({ value: 0 });
  const modeRef = useRef('intro'); // 'intro' | 'overview' | 'focus' | 'reset'

  // Reusable zero-allocation vectors for per-frame camera tracking
  const bhPos = useMemo(
    () => new THREE.Vector3(...BLACK_HOLE_CONFIG.position),
    []
  );
  const startCamPos = useMemo(() => new THREE.Vector3(), []);
  const startTarget = useMemo(() => new THREE.Vector3(), []);
  const focusCamOffset = useMemo(() => new THREE.Vector3(), []);
  const focusTargetOffset = useMemo(() => new THREE.Vector3(), []);
  const prevStarPos = useMemo(() => new THREE.Vector3(), []);
  const currStarPos = useMemo(() => new THREE.Vector3(), []);
  const deltaStarPos = useMemo(() => new THREE.Vector3(), []);
  const goalCamPos = useMemo(() => new THREE.Vector3(), []);
  const goalTarget = useMemo(() => new THREE.Vector3(), []);
  const lookDir = useMemo(() => new THREE.Vector3(), []);
  const rightVec = useMemo(() => new THREE.Vector3(), []);
  const upWorld = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  const { camera } = useThree();
  const {
    selectedStarId,
    storyPhase,
    setIntroComplete,
    clearSelection,
    starWorldPositionsRef,
  } = useUniverseState();

  const preset =
    quality.isPortrait || quality.isMobileViewport
      ? CAMERA_CONFIG.mobile
      : CAMERA_CONFIG.desktop;

  // Escape key returns smoothly to panoramic system overview when exploring
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedStarId && storyPhase === 'exploring') {
        clearSelection();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStarId, storyPhase, clearSelection]);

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
        if (controlsRef.current) controlsRef.current.update();
      },
      onComplete: () => {
        introDoneRef.current = true;
        if (modeRef.current === 'intro') {
          modeRef.current = 'overview';
        }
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

  // Choreograph dramatic camera framing for merger, 2027 question, finale, and story replay
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (storyPhase === 'merging' || storyPhase === 'question' || storyPhase === 'finale') {
      if (introTweenRef.current && introTweenRef.current.isActive()) {
        introTweenRef.current.kill();
        introDoneRef.current = true;
        setIntroComplete(true);
      }
      if (transitionTweenRef.current) {
        transitionTweenRef.current.kill();
        transitionTweenRef.current = null;
      }

      trackingStarRef.current = null;
      modeRef.current = 'reset';
      isTransitioningRef.current = true;
      startCamPos.copy(camera.position);
      startTarget.copy(controls.target);

      const amorPos = starWorldPositionsRef.current.amor;
      const isMobile = quality.isPortrait || quality.isMobileViewport;

      if (storyPhase === 'merging') {
        controls.autoRotate = false;
        controls.minDistance = preset.minDistance;
        controls.maxDistance = preset.maxDistance;
        goalTarget.copy(amorPos);
        goalCamPos.set(
          isMobile ? -1.4 : -1.2,
          isMobile ? 5.8 : 4.8,
          isMobile ? 26.0 : 20.5
        );
      } else if (storyPhase === 'question') {
        controls.autoRotate = false;
        controls.minDistance = 6;
        controls.maxDistance = 36;
        goalTarget.set(amorPos.x, amorPos.y - (isMobile ? 0.5 : 0.15), amorPos.z);
        goalCamPos.set(
          amorPos.x + (isMobile ? 0.6 : 1.1),
          amorPos.y + (isMobile ? 2.4 : 2.1),
          amorPos.z + (isMobile ? 15.8 : 12.6)
        );
      } else if (storyPhase === 'finale') {
        controls.minDistance = 6;
        controls.maxDistance = 38;
        goalTarget.copy(amorPos);
        goalCamPos.set(
          amorPos.x + (isMobile ? 1.8 : 2.4),
          amorPos.y + (isMobile ? 3.2 : 2.8),
          amorPos.z + (isMobile ? 18.0 : 14.8)
        );
      }

      transitionProgressRef.current.value = 0;
      transitionTweenRef.current = gsap.to(transitionProgressRef.current, {
        value: 1,
        duration: storyPhase === 'merging' ? 1.8 : 1.65,
        ease: 'power3.inOut',
        onComplete: () => {
          isTransitioningRef.current = false;
          transitionTweenRef.current = null;
          modeRef.current = 'overview';
          if (storyPhase === 'finale' && !quality.prefersReducedMotion) {
            controls.autoRotate = true;
          }
        },
      });
    } else if (storyPhase === 'exploring' && prevSelectedRef.current === null && introDoneRef.current) {
      // Replay reset back to panoramic binary overview
      if (transitionTweenRef.current) {
        transitionTweenRef.current.kill();
      }
      trackingStarRef.current = null;
      modeRef.current = 'reset';
      isTransitioningRef.current = true;
      startCamPos.copy(camera.position);
      startTarget.copy(controls.target);
      goalCamPos.set(...preset.defaultPosition);
      goalTarget.set(...preset.target);
      controls.minDistance = preset.minDistance;
      controls.maxDistance = preset.maxDistance;

      transitionProgressRef.current.value = 0;
      transitionTweenRef.current = gsap.to(transitionProgressRef.current, {
        value: 1,
        duration: 1.35,
        ease: 'power3.inOut',
        onComplete: () => {
          isTransitioningRef.current = false;
          transitionTweenRef.current = null;
          modeRef.current = 'overview';
        },
      });
    }
  }, [
    storyPhase,
    camera,
    preset,
    quality.isPortrait,
    quality.isMobileViewport,
    quality.prefersReducedMotion,
    setIntroComplete,
    starWorldPositionsRef,
    startCamPos,
    startTarget,
    goalCamPos,
    goalTarget,
  ]);

  // Trigger smooth focus or return transition whenever selectedStarId changes
  useEffect(() => {
    const controls = controlsRef.current;
    const prevSelected = prevSelectedRef.current;
    prevSelectedRef.current = selectedStarId;

    if (prevSelected === selectedStarId) return;

    // Kill any in-flight intro or transition tween
    if (introTweenRef.current && introTweenRef.current.isActive()) {
      introTweenRef.current.kill();
      introDoneRef.current = true;
      setIntroComplete(true);
    }
    if (transitionTweenRef.current) {
      transitionTweenRef.current.kill();
      transitionTweenRef.current = null;
    }

    if (!controls) return;

    startCamPos.copy(camera.position);
    startTarget.copy(controls.target);

    if (selectedStarId) {
      const liveStarPos = starWorldPositionsRef.current[selectedStarId];
      currStarPos.copy(liveStarPos);
      prevStarPos.copy(liveStarPos);
      trackingStarRef.current = selectedStarId;
      modeRef.current = 'focus';
      controls.autoRotate = false;

      // Position camera along the Gargantua -> Star axis so the black hole glows majestically behind the star
      lookDir.subVectors(currStarPos, bhPos);
      lookDir.y = 10.5;
      lookDir.normalize();

      const focusDist =
        selectedStarId === 'amor' ? preset.focusDistance * 1.24 : preset.focusDistance;

      // Slight lateral angle keeps the binary dust bridge visible in depth
      rightVec.crossVectors(upWorld, lookDir).normalize();
      focusCamOffset
        .copy(lookDir)
        .multiplyScalar(focusDist)
        .addScaledVector(
          rightVec,
          selectedStarId === 'warm' ? 0.55 : selectedStarId === 'cool' ? -0.55 : 0.25
        );

      // Offset controls.target slightly right (desktop) or down (mobile) to leave clean space for the editorial panel
      focusTargetOffset
        .copy(rightVec)
        .multiplyScalar(preset.focusTargetShiftX)
        .addScaledVector(upWorld, preset.focusTargetShiftY);

      controls.minDistance = preset.focusMinDistance;
      controls.maxDistance = preset.focusMaxDistance;

      transitionProgressRef.current.value = 0;
      isTransitioningRef.current = true;

      transitionTweenRef.current = gsap.to(transitionProgressRef.current, {
        value: 1,
        duration: CAMERA_CONFIG.focusDuration,
        ease: 'power3.inOut',
        onComplete: () => {
          isTransitioningRef.current = false;
          transitionTweenRef.current = null;
        },
      });
    } else if (prevSelected && storyPhase === 'exploring') {
      // Smooth glide back to panoramic overview
      trackingStarRef.current = null;
      modeRef.current = 'reset';
      isTransitioningRef.current = true;
      controls.minDistance = preset.minDistance;
      controls.maxDistance = preset.maxDistance;

      goalCamPos.set(...preset.defaultPosition);
      goalTarget.set(...preset.target);

      transitionProgressRef.current.value = 0;
      transitionTweenRef.current = gsap.to(transitionProgressRef.current, {
        value: 1,
        duration: CAMERA_CONFIG.resetDuration,
        ease: 'power3.inOut',
        onComplete: () => {
          isTransitioningRef.current = false;
          transitionTweenRef.current = null;
          modeRef.current = 'overview';
          if (!userHasInteractedRef.current && !quality.prefersReducedMotion) {
            controls.autoRotate = true;
          }
        },
      });
    }
  }, [
    selectedStarId,
    storyPhase,
    camera,
    preset,
    quality.prefersReducedMotion,
    setIntroComplete,
    starWorldPositionsRef,
    bhPos,
    startCamPos,
    startTarget,
    focusCamOffset,
    focusTargetOffset,
    currStarPos,
    prevStarPos,
    goalCamPos,
    goalTarget,
    lookDir,
    rightVec,
    upWorld,
  ]);

  // Adapt FOV and idle framing smoothly on orientation/viewport changes
  useEffect(() => {
    camera.fov = preset.fov;
    camera.updateProjectionMatrix();

    if (
      modeRef.current === 'overview' &&
      !userHasInteractedRef.current &&
      !isTransitioningRef.current
    ) {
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

  useFrame((state, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const dt = Math.min(delta, 0.05);

    const activeStarId = trackingStarRef.current;

    if (activeStarId) {
      currStarPos.copy(starWorldPositionsRef.current[activeStarId]);

      if (isTransitioningRef.current) {
        const p = transitionProgressRef.current.value;
        goalTarget.copy(currStarPos).add(focusTargetOffset);
        goalCamPos.copy(currStarPos).add(focusCamOffset);

        camera.position.lerpVectors(startCamPos, goalCamPos, p);
        controls.target.lerpVectors(startTarget, goalTarget, p);
        controls.update();
      } else {
        // Carry both camera and target seamlessly along with the orbiting star in slow motion
        deltaStarPos.subVectors(currStarPos, prevStarPos);
        camera.position.add(deltaStarPos);
        controls.target.add(deltaStarPos);
      }

      prevStarPos.copy(currStarPos);
      return;
    }

    if (modeRef.current === 'reset' && isTransitioningRef.current) {
      const p = transitionProgressRef.current.value;
      camera.position.lerpVectors(startCamPos, goalCamPos, p);
      controls.target.lerpVectors(startTarget, goalTarget, p);
      controls.update();
      return;
    }

    // Subtle zero-gravity vertical breathing drift while resting on panoramic overview
    if (
      !quality.prefersReducedMotion &&
      modeRef.current === 'overview' &&
      introDoneRef.current &&
      !userHasInteractedRef.current
    ) {
      const t = state.clock.elapsedTime;
      const targetY = preset.defaultPosition[1] + Math.sin(t * 0.24) * 0.42;
      camera.position.y += (targetY - camera.position.y) * Math.min(1, dt * 1.4);
    }
  });

  const handleControlStart = () => {
    userHasInteractedRef.current = true;
    introDoneRef.current = true;

    if (controlsRef.current) {
      controlsRef.current.autoRotate = false;
    }
    if (introTweenRef.current && introTweenRef.current.isActive()) {
      introTweenRef.current.kill();
      modeRef.current = 'overview';
      setIntroComplete(true);
    }
    // If user grabs the scene mid-focus/reset tween, immediately hand over manual orbit control
    if (transitionTweenRef.current) {
      transitionTweenRef.current.kill();
      transitionTweenRef.current = null;
      isTransitioningRef.current = false;
      if (!trackingStarRef.current) {
        modeRef.current = 'overview';
      }
    }
  };

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.044}
      enablePan={false}
      rotateSpeed={0.55}
      zoomSpeed={0.78}
      minDistance={preset.minDistance}
      maxDistance={preset.maxDistance}
      minPolarAngle={Math.PI * 0.14}
      maxPolarAngle={Math.PI * 0.86}
      autoRotate={!quality.prefersReducedMotion}
      autoRotateSpeed={0.12}
      onStart={handleControlStart}
    />
  );
}

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BINARY_SYSTEM_CONFIG } from '../../config/universeConfig';
import { STARS_DATA } from '../../config/starsData';
import { useUniverseState } from '../../state/useUniverseState';
import { computeBinaryPositions } from '../../utils/keplerOrbit';
import Star from './Star';
import AmorStar from './AmorStar';
import OrbitalPaths from './OrbitalPaths';
import DustStream from './DustStream';
import MergerEffects from './MergerEffects';

const MERGER_DURATION_SECONDS = 5.8;

/**
 * Physically coherent binary star system (Alesita & Carlitos) orbiting around a common
 * gravitational barycenter, with real-time Keplerian inspiral coalescence into the new
 * star "AMOR" and volumetric shockwave VFX.
 */
export default function BinarySystem({ quality }) {
  const groupRef = useRef(null);
  const starWarmRef = useRef(null);
  const starCoolRef = useRef(null);
  const amorRef = useRef(null);

  const phaseRef = useRef(BINARY_SYSTEM_CONFIG.initialPhase ?? 0.52);
  const timeScaleRef = useRef(1.0);
  const orbitScaleRef = useRef(1.0);
  const mergerCompletedRef = useRef(false);

  // Reusable vectors to avoid per-frame garbage collection
  const posWarm = useMemo(() => new THREE.Vector3(), []);
  const posCool = useMemo(() => new THREE.Vector3(), []);
  const zeroLocal = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  const {
    selectedStarId,
    isPaused,
    storyPhase,
    selectStar,
    completeMerger,
    starWorldPositionsRef,
    mergerProgressRef,
  } = useUniverseState();

  // Reset merger flags cleanly when replaying the story
  useEffect(() => {
    if (storyPhase === 'exploring') {
      mergerCompletedRef.current = false;
      orbitScaleRef.current = 1.0;
      mergerProgressRef.current = 0;
      if (starWarmRef.current) {
        starWarmRef.current.visible = true;
        starWarmRef.current.scale.setScalar(1);
      }
      if (starCoolRef.current) {
        starCoolRef.current.visible = true;
        starCoolRef.current.scale.setScalar(1);
      }
      if (amorRef.current) {
        amorRef.current.visible = false;
        amorRef.current.scale.setScalar(0.001);
      }
    }
  }, [storyPhase, mergerProgressRef]);

  // Set exact initial orbital & world coordinates immediately on mount (before first frame paints)
  useEffect(() => {
    computeBinaryPositions(phaseRef.current, BINARY_SYSTEM_CONFIG, posWarm, posCool);
    if (starWarmRef.current) starWarmRef.current.position.copy(posWarm);
    if (starCoolRef.current) starCoolRef.current.position.copy(posCool);
    if (groupRef.current) {
      groupRef.current.updateMatrixWorld(true);
      starWorldPositionsRef.current.warm.copy(posWarm).applyMatrix4(groupRef.current.matrixWorld);
      starWorldPositionsRef.current.cool.copy(posCool).applyMatrix4(groupRef.current.matrixWorld);
      starWorldPositionsRef.current.amor.copy(zeroLocal).applyMatrix4(groupRef.current.matrixWorld);
    }
  }, [posWarm, posCool, zeroLocal, starWorldPositionsRef]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const baseAngularSpeed = (Math.PI * 2) / BINARY_SYSTEM_CONFIG.orbitalPeriodSeconds;

    if (storyPhase === 'exploring') {
      orbitScaleRef.current = 1.0;
      const targetTimeScale = isPaused
        ? 0
        : selectedStarId
        ? BINARY_SYSTEM_CONFIG.slowMotionScale
        : 1.0;
      timeScaleRef.current += (targetTimeScale - timeScaleRef.current) * Math.min(1, dt * 4.0);
      phaseRef.current =
        (phaseRef.current + dt * baseAngularSpeed * timeScaleRef.current) % (Math.PI * 2);

      computeBinaryPositions(phaseRef.current, BINARY_SYSTEM_CONFIG, posWarm, posCool);

      if (starWarmRef.current) {
        starWarmRef.current.visible = true;
        starWarmRef.current.scale.setScalar(1);
        starWarmRef.current.position.copy(posWarm);
      }
      if (starCoolRef.current) {
        starCoolRef.current.visible = true;
        starCoolRef.current.scale.setScalar(1);
        starCoolRef.current.position.copy(posCool);
      }
      if (amorRef.current) {
        amorRef.current.visible = false;
      }
    } else if (storyPhase === 'merging') {
      // Real-time gravitational-wave inspiral: orbits tighten & whip exponentially faster!
      const p = Math.min(1, mergerProgressRef.current + dt / MERGER_DURATION_SECONDS);
      mergerProgressRef.current = p;

      // Keplerian chirp acceleration: gentle start -> thrilling luminous spin-up -> fusion
      const chirpSpeed = 1.0 + Math.pow(p, 2.55) * 24.0;
      timeScaleRef.current = chirpSpeed;
      phaseRef.current = (phaseRef.current + dt * baseAngularSpeed * chirpSpeed) % (Math.PI * 2);

      // Orbit radius contracts smoothly to zero at coalescence (p = 0.90)
      const inspiralT = Math.min(1, p / 0.90);
      const orbitScale = Math.pow(1.0 - inspiralT * inspiralT, 1.15);
      orbitScaleRef.current = orbitScale;

      computeBinaryPositions(phaseRef.current, BINARY_SYSTEM_CONFIG, posWarm, posCool);
      posWarm.multiplyScalar(orbitScale);
      posCool.multiplyScalar(orbitScale);

      // Stars swell slightly with tidal energy, then dissolve into the nova flash at p = 0.88..0.94
      const binaryVisible = p < 0.94;
      const starScale =
        p < 0.82
          ? 1.0 + p * 0.14
          : Math.max(0.001, (1.0 - (p - 0.82) / 0.12) * 1.12);

      if (starWarmRef.current) {
        starWarmRef.current.visible = binaryVisible;
        starWarmRef.current.position.copy(posWarm);
        starWarmRef.current.scale.setScalar(starScale);
      }
      if (starCoolRef.current) {
        starCoolRef.current.visible = binaryVisible;
        starCoolRef.current.position.copy(posCool);
        starCoolRef.current.scale.setScalar(starScale);
      }

      // AMOR emerges radiantly from the heart of the coalescence flash (p = 0.88..1.0)
      if (amorRef.current) {
        const showAmor = p >= 0.87;
        amorRef.current.visible = showAmor;
        if (showAmor) {
          const birthT = Math.min(1, (p - 0.87) / 0.13);
          const easeOutBack = 1 - Math.pow(1 - birthT, 3);
          amorRef.current.scale.setScalar(Math.max(0.01, easeOutBack));
        }
      }

      if (p >= 1.0 && !mergerCompletedRef.current) {
        mergerCompletedRef.current = true;
        completeMerger();
      }
    } else {
      // 'amor' | 'question' | 'finale': AMOR shines at the barycenter
      orbitScaleRef.current = 0;
      timeScaleRef.current = 0.35;
      if (starWarmRef.current) starWarmRef.current.visible = false;
      if (starCoolRef.current) starCoolRef.current.visible = false;
      if (amorRef.current) {
        amorRef.current.visible = true;
        amorRef.current.scale.setScalar(1);
      }
    }

    if (groupRef.current) {
      starWorldPositionsRef.current.warm.copy(posWarm).applyMatrix4(groupRef.current.matrixWorld);
      starWorldPositionsRef.current.cool.copy(posCool).applyMatrix4(groupRef.current.matrixWorld);
      starWorldPositionsRef.current.amor.copy(zeroLocal).applyMatrix4(groupRef.current.matrixWorld);
    }
  });

  const isMergedState =
    storyPhase === 'amor' || storyPhase === 'question' || storyPhase === 'finale';

  return (
    <group
      ref={groupRef}
      name="binary-system"
      position={BINARY_SYSTEM_CONFIG.barycenter}
      rotation={BINARY_SYSTEM_CONFIG.orbitalRotation}
    >
      <OrbitalPaths
        phaseRef={phaseRef}
        orbitScaleRef={orbitScaleRef}
        storyPhase={storyPhase}
      />

      <DustStream
        phaseRef={phaseRef}
        timeScaleRef={timeScaleRef}
        orbitScaleRef={orbitScaleRef}
        storyPhase={storyPhase}
        quality={quality}
      />

      <Star
        ref={starWarmRef}
        data={STARS_DATA.warm}
        quality={quality}
        seed={1.37}
        isSelected={selectedStarId === 'warm'}
        isDimmed={Boolean(selectedStarId && selectedStarId !== 'warm')}
        onSelect={storyPhase === 'exploring' ? selectStar : undefined}
      />

      <Star
        ref={starCoolRef}
        data={STARS_DATA.cool}
        quality={quality}
        seed={5.83}
        isSelected={selectedStarId === 'cool'}
        isDimmed={Boolean(selectedStarId && selectedStarId !== 'cool')}
        onSelect={storyPhase === 'exploring' ? selectStar : undefined}
      />

      <AmorStar
        ref={amorRef}
        quality={quality}
        visible={isMergedState || storyPhase === 'merging'}
        celebration={storyPhase === 'finale'}
        onSelect={storyPhase === 'amor' ? selectStar : undefined}
      />

      <MergerEffects
        storyPhase={storyPhase}
        mergerProgressRef={mergerProgressRef}
        quality={quality}
      />
    </group>
  );
}

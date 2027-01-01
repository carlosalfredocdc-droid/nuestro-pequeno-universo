import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BINARY_SYSTEM_CONFIG } from '../../config/universeConfig';
import { STARS_DATA } from '../../config/starsData';
import { useUniverseState } from '../../state/useUniverseState';
import { computeBinaryPositions } from '../../utils/keplerOrbit';
import Star from './Star';
import OrbitalPaths from './OrbitalPaths';
import DustStream from './DustStream';

/**
 * Physically coherent binary star system orbiting around a common gravitational barycenter.
 * Uses Kepler's equation with mass-weighted orbits and zero-allocation per-frame updates.
 * Writes live world coordinates into starWorldPositionsRef for smooth camera tracking.
 */
export default function BinarySystem({ quality }) {
  const groupRef = useRef(null);
  const starWarmRef = useRef(null);
  const starCoolRef = useRef(null);

  const phaseRef = useRef(BINARY_SYSTEM_CONFIG.initialPhase ?? 0.52);
  const timeScaleRef = useRef(1.0);

  // Reusable vectors to avoid per-frame garbage collection
  const posWarm = useMemo(() => new THREE.Vector3(), []);
  const posCool = useMemo(() => new THREE.Vector3(), []);

  const { selectedStarId, isPaused, selectStar, starWorldPositionsRef } = useUniverseState();

  // Set exact initial orbital & world coordinates immediately on mount (before first frame paints)
  useEffect(() => {
    computeBinaryPositions(phaseRef.current, BINARY_SYSTEM_CONFIG, posWarm, posCool);
    if (starWarmRef.current) starWarmRef.current.position.copy(posWarm);
    if (starCoolRef.current) starCoolRef.current.position.copy(posCool);
    if (groupRef.current) {
      groupRef.current.updateMatrixWorld(true);
      starWorldPositionsRef.current.warm.copy(posWarm).applyMatrix4(groupRef.current.matrixWorld);
      starWorldPositionsRef.current.cool.copy(posCool).applyMatrix4(groupRef.current.matrixWorld);
    }
  }, [posWarm, posCool, starWorldPositionsRef]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    const targetTimeScale = isPaused
      ? 0
      : selectedStarId
      ? BINARY_SYSTEM_CONFIG.slowMotionScale
      : 1.0;

    // Smooth cinematic easing when entering/leaving slow-motion or pause
    timeScaleRef.current += (targetTimeScale - timeScaleRef.current) * Math.min(1, dt * 4.0);

    const angularSpeed = (Math.PI * 2) / BINARY_SYSTEM_CONFIG.orbitalPeriodSeconds;
    phaseRef.current = (phaseRef.current + dt * angularSpeed * timeScaleRef.current) % (Math.PI * 2);

    computeBinaryPositions(phaseRef.current, BINARY_SYSTEM_CONFIG, posWarm, posCool);

    if (starWarmRef.current) {
      starWarmRef.current.position.copy(posWarm);
    }
    if (starCoolRef.current) {
      starCoolRef.current.position.copy(posCool);
    }

    if (groupRef.current) {
      starWorldPositionsRef.current.warm.copy(posWarm).applyMatrix4(groupRef.current.matrixWorld);
      starWorldPositionsRef.current.cool.copy(posCool).applyMatrix4(groupRef.current.matrixWorld);
    }
  });

  return (
    <group
      ref={groupRef}
      name="binary-system"
      position={BINARY_SYSTEM_CONFIG.barycenter}
      rotation={BINARY_SYSTEM_CONFIG.orbitalRotation}
    >
      <OrbitalPaths phaseRef={phaseRef} />

      <DustStream
        phaseRef={phaseRef}
        timeScaleRef={timeScaleRef}
        quality={quality}
      />

      <Star
        ref={starWarmRef}
        data={STARS_DATA.warm}
        quality={quality}
        seed={1.37}
        isSelected={selectedStarId === 'warm'}
        isDimmed={Boolean(selectedStarId && selectedStarId !== 'warm')}
        onSelect={selectStar}
      />

      <Star
        ref={starCoolRef}
        data={STARS_DATA.cool}
        quality={quality}
        seed={5.83}
        isSelected={selectedStarId === 'cool'}
        isDimmed={Boolean(selectedStarId && selectedStarId !== 'cool')}
        onSelect={selectStar}
      />
    </group>
  );
}

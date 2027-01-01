import { createContext, useContext, useState, useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';

const UniverseStateContext = createContext(null);

/**
 * Global narrative & interaction state for "Nuestro pequeño universo".
 * storyPhase lifecycle:
 *   'exploring' -> 'merging' -> 'amor' -> 'question' -> 'finale'
 */
export function UniverseProvider({ children }) {
  const [selectedStarId, setSelectedStarId] = useState(null);
  const [introComplete, setIntroComplete] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [storyPhase, setStoryPhase] = useState('exploring');
  const [visitedStars, setVisitedStars] = useState({ warm: false, cool: false });

  // Shared mutable world-space coordinates for zero-allocation camera tracking in useFrame
  const starWorldPositionsRef = useRef({
    warm: new THREE.Vector3(),
    cool: new THREE.Vector3(),
    amor: new THREE.Vector3(),
  });

  // Live 0..1 merger progress for synchronized 3D shaders & camera choreography
  const mergerProgressRef = useRef(0);

  const selectStar = useCallback((starId) => {
    setSelectedStarId(starId);
    if (starId === 'warm' || starId === 'cool') {
      setVisitedStars((prev) => (prev[starId] ? prev : { ...prev, [starId]: true }));
    }
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedStarId(null);
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const startMerger = useCallback(() => {
    setIsPaused(false);
    setSelectedStarId(null);
    mergerProgressRef.current = 0;
    setStoryPhase('merging');
  }, []);

  const completeMerger = useCallback(() => {
    mergerProgressRef.current = 1;
    setStoryPhase('amor');
    setSelectedStarId('amor');
  }, []);

  const openQuestion = useCallback(() => {
    setSelectedStarId(null);
    setStoryPhase('question');
  }, []);

  const accept2027 = useCallback(() => {
    setSelectedStarId(null);
    setStoryPhase('finale');
  }, []);

  const resetStory = useCallback(() => {
    mergerProgressRef.current = 0;
    setIsPaused(false);
    setSelectedStarId(null);
    setVisitedStars({ warm: false, cool: false });
    setStoryPhase('exploring');
  }, []);

  const hasVisitedBoth = visitedStars.warm && visitedStars.cool;

  const value = useMemo(
    () => ({
      selectedStarId,
      introComplete,
      isPaused,
      storyPhase,
      visitedStars,
      hasVisitedBoth,
      starWorldPositionsRef,
      mergerProgressRef,
      selectStar,
      clearSelection,
      setIntroComplete,
      togglePause,
      startMerger,
      completeMerger,
      openQuestion,
      accept2027,
      resetStory,
    }),
    [
      selectedStarId,
      introComplete,
      isPaused,
      storyPhase,
      visitedStars,
      hasVisitedBoth,
      selectStar,
      clearSelection,
      togglePause,
      startMerger,
      completeMerger,
      openQuestion,
      accept2027,
      resetStory,
    ]
  );

  return (
    <UniverseStateContext.Provider value={value}>
      {children}
    </UniverseStateContext.Provider>
  );
}

export function useUniverseState() {
  const ctx = useContext(UniverseStateContext);
  if (!ctx) {
    throw new Error('useUniverseState must be used within a UniverseProvider');
  }
  return ctx;
}

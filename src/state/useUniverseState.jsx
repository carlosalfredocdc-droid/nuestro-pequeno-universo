import { createContext, useContext, useState, useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';

const UniverseStateContext = createContext(null);

export function UniverseProvider({ children }) {
  const [selectedStarId, setSelectedStarId] = useState(null);
  const [introComplete, setIntroComplete] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Shared mutable world-space coordinates for zero-allocation camera tracking in useFrame
  const starWorldPositionsRef = useRef({
    warm: new THREE.Vector3(),
    cool: new THREE.Vector3(),
  });

  const selectStar = useCallback((starId) => {
    setSelectedStarId(starId);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedStarId(null);
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const value = useMemo(
    () => ({
      selectedStarId,
      introComplete,
      isPaused,
      starWorldPositionsRef,
      selectStar,
      clearSelection,
      setIntroComplete,
      togglePause,
    }),
    [selectedStarId, introComplete, isPaused, selectStar, clearSelection, togglePause]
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

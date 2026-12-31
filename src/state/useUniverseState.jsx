import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const UniverseStateContext = createContext(null);

export function UniverseProvider({ children }) {
  const [selectedStarId, setSelectedStarId] = useState(null);
  const [introComplete, setIntroComplete] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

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

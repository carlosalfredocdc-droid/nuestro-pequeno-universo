import { useState, useEffect } from 'react';
import { QUALITY_PROFILES } from '../config/universeConfig';

function detectDeviceProfile() {
  if (typeof window === 'undefined') {
    return { ...QUALITY_PROFILES.high, isPortrait: false, isMobileViewport: false };
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const isPortrait = height > width;
  const isMobileViewport = width < 768 || (isPortrait && width < 900);
  const isCoarsePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;
  const lowHardware =
    typeof navigator !== 'undefined' &&
    ((navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
      (navigator.deviceMemory && navigator.deviceMemory <= 4));

  const useMobileProfile = isMobileViewport || (isCoarsePointer && lowHardware);
  const base = useMobileProfile ? QUALITY_PROFILES.mobile : QUALITY_PROFILES.high;

  return {
    ...base,
    isPortrait,
    isMobileViewport,
  };
}

export function useDeviceQuality() {
  const [profile, setProfile] = useState(detectDeviceProfile);

  useEffect(() => {
    let rafId = null;
    const handleResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setProfile(detectDeviceProfile());
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  return profile;
}

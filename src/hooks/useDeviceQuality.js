import { useState, useEffect } from 'react';
import { QUALITY_PROFILES } from '../config/universeConfig';

function detectDeviceProfile() {
  if (typeof window === 'undefined') {
    return {
      ...QUALITY_PROFILES.high,
      isPortrait: false,
      isMobileViewport: false,
      prefersReducedMotion: false,
    };
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const isPortrait = height > width;
  const isMobileViewport = width < 768 || (isPortrait && width < 900);
  const isCoarsePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    prefersReducedMotion,
  };
}

export function useDeviceQuality() {
  const [profile, setProfile] = useState(detectDeviceProfile);

  useEffect(() => {
    let rafId = null;
    const handleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setProfile(detectDeviceProfile());
      });
    };

    const motionQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    window.addEventListener('resize', handleUpdate);
    window.addEventListener('orientationchange', handleUpdate);
    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener('change', handleUpdate);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('orientationchange', handleUpdate);
      if (motionQuery && motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', handleUpdate);
      }
    };
  }, []);

  return profile;
}

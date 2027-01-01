/**
 * Central astrophysical, visual, and camera configuration for "Nuestro pequeño universo".
 * Keeping all constants here makes visual tuning and mobile scaling predictable and modular.
 */

export const UNIVERSE_COLORS = {
  // Deep space blue-black palette (calibrated for ACESFilmic linear workflow)
  spaceVoid: '#020510',
  spaceDeepBlue: '#0c1836',
  spaceGalacticBand: '#1b2b59',
  spaceVioletTint: '#3b2170',

  // Volumetric nebula palette (restrained astronomical violet, indigo & subtle teal)
  nebulaVioletDeep: '#522999',
  nebulaVioletSoft: '#915ce0',
  nebulaIndigo: '#253982',
  nebulaCyanWhisper: '#2e6e9e',

  // Gargantua (Interstellar 70mm film) palette: warm ivory -> champagne-peach -> honey amber -> smoky bronze -> faint violet
  blackHoleCore: '#fffbf4',
  blackHoleGold: '#f7d1a3',
  blackHoleAmber: '#df9452',
  blackHoleBronze: '#7d3f22',
  blackHoleVioletEdge: '#3e2466',
};

export const BLACK_HOLE_CONFIG = {
  // Monumental off-center right framing like Interstellar's Miller's Planet shot:
  // Huge shadow & towering arches dominate right-center while the glowing disk sweeps diagonally down to bottom-left!
  position: [22.0, -5.8, -52],
  // Edge-on ~3.5° effective inclination so the blazing beam slices straight across the middle + iconic +21° diagonal roll
  rotation: [-0.135, 0.08, 0.36],
  // World units per Schwarzschild radius (R_s)
  scale: 6.8,
  diskInnerRs: 2.55, // Crisp dark ISCO gap separating the white photon ring from the blazing creamy-white arch
  diskOuterRs: 12.6, // Sweeping diagonal accretion river extending all the way into the bottom-left corner
  diskHeightRs: 0.36, // Vertical volumetric plasma corona half-thickness scale
  spinSpeed: 0.40,
};

export const BINARY_SYSTEM_CONFIG = {
  // Physically coherent two-body Keplerian parameters around the common barycenter
  barycenter: [-2.7, 0.05, 0.8],
  orbitalRotation: [0.30, 0.14, -0.16],
  semiMajorAxis: 8.2,
  eccentricity: 0.16,
  inclination: 0.30,
  orbitalPeriodSeconds: 28,
  initialPhase: 0.38,
  massA: 1.15, // Warm star (slightly heavier -> tighter orbit)
  massB: 0.92, // Cool star (slightly lighter -> wider orbit)
  slowMotionScale: 0.22,
};

export const CAMERA_CONFIG = {
  desktop: {
    fov: 42,
    introPosition: [7.5, 11.5, 39],
    defaultPosition: [0, 5.2, 23],
    target: [0, 0.4, 0],
    minDistance: 8,
    maxDistance: 46,
    focusDistance: 6.4,
    focusMinDistance: 3.4,
    focusMaxDistance: 18,
    focusTargetShiftX: 1.25,
    focusTargetShiftY: 0.05,
  },
  mobile: {
    fov: 48,
    introPosition: [6.0, 12.5, 46],
    defaultPosition: [0, 6.2, 29.5],
    target: [0, 0.8, 0],
    minDistance: 10,
    maxDistance: 54,
    focusDistance: 7.4,
    focusMinDistance: 4.0,
    focusMaxDistance: 20,
    focusTargetShiftX: 0,
    focusTargetShiftY: -1.1,
  },
  introDuration: 3.1,
  focusDuration: 1.55,
  resetDuration: 1.4,
};

export const POSTPROCESSING_CONFIG = {
  bloomThreshold: 1.08,
  bloomSmoothing: 0.22,
  bloomIntensity: 0.34,
  bloomRadius: 0.58,
  vignetteOffset: 0.30,
  vignetteDarkness: 0.42,
};

export const QUALITY_PROFILES = {
  high: {
    tier: 'high',
    dpr: [1, 1.5],
    minDpr: 0.9,
    maxDpr: 1.5,
    starCount: 2800,
    nebulaCount: 7,
    nebulaOctaves: 5,
    dustStreamCount: 420,
    ambientDustCount: 340,
    blackHoleSteps: 50,
    sphereSegments: 64,
    enablePostProcessing: true,
  },
  mobile: {
    tier: 'mobile',
    dpr: [0.85, 1.2],
    minDpr: 0.75,
    maxDpr: 1.2,
    starCount: 1300,
    nebulaCount: 4,
    nebulaOctaves: 3,
    dustStreamCount: 200,
    ambientDustCount: 160,
    blackHoleSteps: 36,
    sphereSegments: 40,
    enablePostProcessing: false,
  },
};

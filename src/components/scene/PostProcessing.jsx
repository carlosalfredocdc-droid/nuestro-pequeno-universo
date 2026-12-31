import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import {
  EffectComposer,
  Bloom,
  Vignette,
} from '@react-three/postprocessing';
import { Effect } from 'postprocessing';
import { POSTPROCESSING_CONFIG } from '../../config/universeConfig';

const cinemaOutputFragment = /* glsl */ `
  // Exact soft ACES-like highlight roll-off + gamma compensation matching Stage 2's
  // calibrated raw shader colors so EffectPass's final colorspace_fragment never lifts
  // obsidian blacks or desaturates Solis/Caelum into pastel tones.
  vec3 acesSoft(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    vec3 mapped = acesSoft(max(inputColor.rgb, vec3(0.0)) * 1.12);
    // Cancel EffectPass's automatic linear->sRGB lift so shadows stay velvety obsidian
    // and desktop HDR Bloom matches mobile's calibrated color palette.
    vec3 gammaMatched = pow(mapped, vec3(2.2));
    outputColor = vec4(gammaMatched, inputColor.a);
  }
`;

class CinemaOutputEffectImpl extends Effect {
  constructor() {
    super('CinemaOutputEffect', cinemaOutputFragment, {});
  }
}

/**
 * Selective 70mm IMAX-style post-processing stack (high tier only).
 * - Half-float HDR mipmap Bloom catches only incandescent photon ring, ISCO arch & boiling star ridges.
 * - Subtle optical vignette frames the binary system & Gargantua.
 * - CinemaOutputEffect rolls off HDR peaks cleanly while keeping pure obsidian blacks & rich hues.
 */
export default function PostProcessing({ enabled }) {
  const cinemaEffect = useMemo(() => new CinemaOutputEffectImpl(), []);

  useEffect(() => {
    return () => {
      cinemaEffect.dispose();
    };
  }, [cinemaEffect]);

  if (!enabled) return null;

  return (
    <EffectComposer
      multisampling={0}
      frameBufferType={THREE.HalfFloatType}
    >
      <Bloom
        mipmapBlur
        luminanceThreshold={POSTPROCESSING_CONFIG.bloomThreshold}
        luminanceSmoothing={POSTPROCESSING_CONFIG.bloomSmoothing}
        intensity={POSTPROCESSING_CONFIG.bloomIntensity}
        radius={POSTPROCESSING_CONFIG.bloomRadius}
      />
      <Vignette
        eskil={false}
        offset={POSTPROCESSING_CONFIG.vignetteOffset}
        darkness={POSTPROCESSING_CONFIG.vignetteDarkness}
      />
      <primitive object={cinemaEffect} />
    </EffectComposer>
  );
}

/**
 * Volumetric-style 3D nebula cloud shader using domain-warped FBM noise.
 * Designed for AdditiveBlending with invisible edges and grazing-angle attenuation.
 */

export const nebulaVolumeVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying float vFacing;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vec3 viewDir = normalize(-mvPos.xyz);
    vec3 viewNormal = normalize(normalMatrix * normal);
    vFacing = abs(dot(viewNormal, viewDir));
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const nebulaVolumeFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uSeed;
  uniform float uOpacity;
  uniform int uOctaves;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorHighlight;

  varying vec2 vUv;
  varying float vFacing;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      if (i >= uOctaves) break;
      value += amp * noise2D(p);
      p = rot * p * 2.04 + vec2(7.3, 11.1);
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float dist = length(centered);
    if (dist > 1.0) discard;

    // Very soft edge falloff so no quad boundary is ever visible
    float radialMask = pow(smoothstep(1.0, 0.08, dist), 1.85);

    vec2 p = centered * 2.25 + vec2(uSeed * 13.7, uSeed * 7.9);
    float drift = uTime * 0.018;

    // Domain warping for wispy, astronomical filament shapes
    vec2 q = vec2(
      fbm(p + vec2(drift, -drift * 0.6)),
      fbm(p + vec2(5.2, 1.3) + vec2(-drift * 0.5, drift * 0.7))
    );
    float density = fbm(p + 1.85 * q + vec2(drift * 0.4, 0.0));
    float wisps = smoothstep(0.28, 0.86, density);

    // Secondary ridge structure for faint illuminated gas pockets
    float filament = pow(clamp(fbm(p * 1.65 - 1.3 * q), 0.0, 1.0), 2.3);

    vec3 col = mix(uColorPrimary, uColorSecondary, smoothstep(0.25, 0.78, q.x));
    col = mix(col, uColorHighlight, filament * 0.55);

    // Fade gently when viewed nearly edge-on
    float angleFade = smoothstep(0.06, 0.42, vFacing);
    float alpha = radialMask * wisps * angleFade * uOpacity;

    // AdditiveBlending already multiplies rgb by alpha (SRC_ALPHA, ONE)
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Volumetric Stellar Chromosphere & Corona Shaders.
 * Layer 1 (3D Shell): Swirling incandescent prominences hugging the star's 3D limb.
 * Layer 2 (Optical Billboard): Soft multi-scale radial corona, wispy solar streamers,
 * and delicate astronomical optical diffraction bloom.
 */

export const starChromosphereVertexShader = /* glsl */ `
  varying vec3 vNormalDir;
  varying vec3 vViewDir;
  varying vec3 vLocalDir;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vLocalDir = normalize(position);
    vNormalDir = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const starChromosphereFragmentShader = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform float uSeed;
  uniform float uHoverBoost;
  uniform vec3 uColorCore;
  uniform vec3 uColorCorona;
  uniform vec3 uColorRim;

  varying vec3 vNormalDir;
  varying vec3 vViewDir;
  varying vec3 vLocalDir;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3D(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(
        mix(hash31(i + vec3(0.0, 0.0, 0.0)), hash31(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), f.x),
        f.y
      ),
      mix(
        mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), f.x),
        f.y
      ),
      f.z
    );
  }

  void main() {
    vec3 N = normalize(vNormalDir);
    vec3 V = normalize(vViewDir);
    float ndotv = abs(dot(N, V));

    // Feathers cleanly to 0 at the outer sphere silhouette (ndotv -> 0) so there is never a hard bubble ring
    float outerSoftness = pow(smoothstep(0.0, 0.78, ndotv), 2.2);
    float limbRing = pow(clamp(1.0 - ndotv, 0.0, 1.0), 1.45);
    float shellGlow = outerSoftness * limbRing * 1.9;

    // Swirling magnetic prominences
    vec3 p = vLocalDir * 4.6 + vec3(uTime * 0.24, -uTime * 0.18, uSeed * 4.0);
    float n1 = noise3D(p);
    float n2 = noise3D(p * 2.15 + vec3(-uTime * 0.35, n1 * 1.4, uTime * 0.2));
    float wisps = smoothstep(0.26, 0.88, n1 * 0.55 + n2 * 0.45);

    vec3 col = mix(uColorRim, uColorCorona, 0.62);
    col = mix(col, uColorCore, wisps * 0.35);

    float alpha = clamp(shellGlow * (0.35 + 0.85 * wisps) * (1.0 + uHoverBoost * 0.28), 0.0, 0.85);
    gl_FragColor = vec4(col * 1.05, alpha);
  }
`;

export const starCoronaVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const starCoronaFragmentShader = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform float uSeed;
  uniform float uHoverBoost;
  uniform vec3 uColorCore;
  uniform vec3 uColorCorona;
  uniform vec3 uColorRim;

  varying vec2 vUv;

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

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r >= 1.0) discard;

    // Seamless polar direction for rotating coronal streamers
    vec2 dir = p / max(r, 0.0001);
    float angleA = uTime * 0.09 + uSeed;
    float angleB = -uTime * 0.06 + uSeed * 1.7;
    mat2 rotA = mat2(cos(angleA), -sin(angleA), sin(angleA), cos(angleA));
    mat2 rotB = mat2(cos(angleB), -sin(angleB), sin(angleB), cos(angleB));

    float rayA = noise2D(rotA * dir * 3.8 + vec2(r * 1.6, uSeed));
    float rayB = noise2D(rotB * dir * 7.2 + vec2(r * 2.4 - uTime * 0.14, uSeed * 2.1));
    float streamers = smoothstep(0.24, 0.92, rayA * 0.58 + rayB * 0.42);

    // Multi-tier physical optical falloff (tight blazing inner bloom + wide atmospheric scatter)
    float innerHalo = exp(-r * 6.8) * 0.85;
    float midCorona = exp(-r * 3.2) * (0.36 + 0.34 * streamers);
    float outerScatter = exp(-r * 1.85) * 0.14;

    // Subtle 70mm cinematic anamorphic optical streak (extremely restrained & elegant)
    float anamorphicH = exp(-abs(p.y) * 28.0) * exp(-abs(p.x) * 2.6) * 0.22;
    float softCross = exp(-abs(p.x) * 34.0) * exp(-abs(p.y) * 5.6) * 0.065;

    // Smooth boundary fade so the billboard quad edges are never visible
    float edgeFade = smoothstep(1.0, 0.35, r);

    vec3 col = mix(uColorRim, uColorCorona, smoothstep(0.85, 0.16, r));
    col = mix(col, uColorCore, clamp(innerHalo * 0.55 + anamorphicH * 0.48, 0.0, 0.88));

    float intensity = (innerHalo + midCorona + outerScatter + anamorphicH + softCross) * edgeFade;
    intensity *= (1.0 + uHoverBoost * 0.26);

    // Output un-premultiplied vec4(col, alpha) for THREE.AdditiveBlending
    float alpha = clamp(intensity, 0.0, 0.92);
    gl_FragColor = vec4(col * 1.05, alpha);
  }
`;

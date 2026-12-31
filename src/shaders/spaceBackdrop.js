/**
 * Procedural 3D deep-space backdrop dome shader.
 * Renders a blue-black cosmic gradient with a subtle tilted galactic dust band
 * and fine dithering to avoid banding on dark displays.
 */

export const spaceBackdropVertexShader = /* glsl */ `
  varying vec3 vWorldDir;

  void main() {
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const spaceBackdropFragmentShader = /* glsl */ `
  precision highp float;

  uniform vec3 uColorVoid;
  uniform vec3 uColorDeepBlue;
  uniform vec3 uColorGalactic;
  uniform vec3 uColorViolet;
  uniform float uTime;

  varying vec3 vWorldDir;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3D(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);

    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);

    return mix(nxy0, nxy1, f.z);
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * noise3D(p);
      p = p * 2.03 + vec3(13.1, 7.7, 5.3);
      amp *= 0.5;
    }
    return value;
  }

  float ditherHash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec3 dir = normalize(vWorldDir);

    // Subtle deep blue-black elevation gradient
    float horizon = 1.0 - abs(dir.y);
    vec3 col = mix(uColorVoid, uColorDeepBlue, pow(horizon, 1.8) * 0.85);

    // Tilted galactic plane axis
    vec3 galacticNormal = normalize(vec3(0.32, 0.84, 0.43));
    float bandDist = abs(dot(dir, galacticNormal));
    float bandMask = exp(-bandDist * bandDist * 7.2);

    // Multi-scale cosmic dust clouds along the galactic band
    vec3 samplePos = dir * 3.2 + vec3(0.0, uTime * 0.002, 0.0);
    float cloudA = fbm(samplePos);
    float cloudB = fbm(dir * 6.4 + vec3(cloudA * 1.4));
    float dustLane = smoothstep(0.38, 0.74, cloudB);

    // Galactic glow with dark absorbing dust veins
    float galacticGlow = bandMask * smoothstep(0.24, 0.82, cloudA) * (1.0 - dustLane * 0.52);
    col += uColorGalactic * galacticGlow * 1.25;

    // Subtle violet deep-space pockets woven into the dark blue backdrop
    float violetPatch = smoothstep(0.40, 0.82, fbm(dir * 2.3 + vec3(4.2, -2.1, 1.8)));
    col += uColorViolet * violetPatch * (0.38 + bandMask * 0.72);

    // Subtle fine dithering to eliminate 8-bit gradient banding
    float dither = (ditherHash(gl_FragCoord.xy) - 0.5) / 255.0;
    col += vec3(dither);

    gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  }
`;

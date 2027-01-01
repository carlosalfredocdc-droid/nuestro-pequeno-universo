/**
 * Procedural 3D Dual-Plasma Photosphere Shader for "AMOR" —
 * the star born from the gravitational coalescence of Alesita (warm crimson-gold)
 * and Carlitos (cool sapphire-blue). Swirls both plasmas into intertwined convective
 * currents crowned by an incandescent pearl-ivory heart and rose-gold corona.
 */

export const amorSurfaceVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPulseAmp;

  varying vec3 vNormalDir;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vDisplacement;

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
    vec3 unitPos = normalize(position);
    float boil = noise3D(unitPos * 4.2 + vec3(uTime * 0.30, -uTime * 0.22, 2.7)) - 0.5;
    float pulse = sin(uTime * 1.45) * 0.008;
    float disp = boil * uPulseAmp + pulse;
    vDisplacement = boil;

    vec3 displaced = position + normal * disp;
    vec4 worldPos = modelMatrix * vec4(displaced, 1.0);

    vLocalPos = unitPos;
    vNormalDir = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const amorSurfaceFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uCelebration; // 0..1 gentle radiance pulse when "Sí" is clicked
  uniform vec3 uColorWarm;    // Alesita crimson-amber
  uniform vec3 uColorCool;    // Carlitos sapphire-blue
  uniform vec3 uColorRose;    // Harmonized rose-violet blend
  uniform vec3 uColorCore;    // Incandescent pearl-ivory heart

  varying vec3 vNormalDir;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vDisplacement;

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

    return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
  }

  float fbm3D(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3D(p);
      p = p * 2.05 + vec3(11.3, 6.9, 17.1);
      a *= 0.5;
    }
    return v;
  }

  vec3 rotateY(vec3 p, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  }

  void main() {
    vec3 N = normalize(vNormalDir);
    vec3 V = normalize(vViewDir);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);

    // Helical braided rotation uniting warm & cool currents
    float lat = abs(vLocalPos.y);
    vec3 p = rotateY(normalize(vLocalPos), uTime * (0.28 - 0.09 * lat * lat));
    float t = uTime * 0.24;

    vec3 warp = vec3(
      fbm3D(p * 2.5 + vec3(t, -t * 0.6, 1.4)),
      fbm3D(p * 2.5 + vec3(-t * 0.7, t * 0.8, 5.2)),
      fbm3D(p * 2.5 + vec3(t * 0.5, t * 0.7, 9.6))
    );

    // Braided binary plasma field: smoothly intertwines crimson-amber and sapphire-blue streams
    float braid = fbm3D(p * 2.8 + (warp - 0.5) * 1.85);
    float fine = fbm3D(p * 8.2 + (warp - 0.5) * 2.1 + vec3(0.0, t * 1.2, 0.0));
    float ribbon = smoothstep(0.28, 0.74, braid + 0.16 * sin(p.y * 5.0 + warp.x * 4.2));

    // Blend Alesita (warm) & Carlitos (cool) through a luminous rose-lavender harmony band
    vec3 duoCol = mix(uColorWarm, uColorCool, ribbon);
    float harmonyBand = exp(-pow((ribbon - 0.5) / 0.24, 2.0));
    duoCol = mix(duoCol, uColorRose, harmonyBand * 0.55);

    // Incandescent pearlescent core & convective ridges
    float limb = pow(ndotv, 0.66);
    float coreHotspot = pow(ndotv, 2.0);
    float brightRidges = pow(smoothstep(0.50, 0.88, fine * 0.62 + braid * 0.38), 1.9);

    vec3 col = mix(duoCol * 0.68, duoCol * 1.12, smoothstep(0.05, 0.78, limb));
    col = mix(col, uColorCore, clamp(coreHotspot * 0.44 + brightRidges * 0.52 + uCelebration * 0.18, 0.0, 0.94));
    col *= (0.72 + 0.48 * fine + vDisplacement * 0.32);

    // Radiant golden-pearl Fresnel chromospheric rim
    float fresnel = pow(1.0 - ndotv, 2.8);
    vec3 rimGlow = mix(uColorRose, uColorCore, 0.55);
    col += rimGlow * fresnel * (0.72 + 0.45 * fine);

    float radiance = 1.14 + coreHotspot * 0.28 + brightRidges * 0.44 + uCelebration * 0.24;
    gl_FragColor = vec4(col * radiance, 1.0);
  }
`;

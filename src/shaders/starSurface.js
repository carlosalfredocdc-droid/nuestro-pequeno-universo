/**
 * Procedural 3D Stellar Photosphere Shader.
 * Simulates animated boiling plasma granulation, magnetic active regions,
 * differential rotation, physical Eddington limb darkening, and chromospheric rim fire.
 */

export const starSurfaceVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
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
    // Subtle chromospheric boiling micro-displacement so the silhouette breathes organically
    float boil = noise3D(unitPos * 4.5 + vec3(uTime * 0.28, -uTime * 0.19, uSeed)) - 0.5;
    float disp = boil * uPulseAmp;
    vDisplacement = boil;

    vec3 displaced = position + normal * disp;
    vec4 worldPos = modelMatrix * vec4(displaced, 1.0);

    vLocalPos = unitPos;
    vNormalDir = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const starSurfaceFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uSeed;
  uniform float uTurbulenceSpeed;
  uniform float uHoverBoost;
  uniform vec3 uColorCore;
  uniform vec3 uColorSurface;
  uniform vec3 uColorRim;
  uniform vec3 uColorCorona;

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
      p = p * 2.06 + vec3(13.1, 7.7, 19.3);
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

    // Differential stellar rotation (equator spins slightly faster than poles)
    float lat = abs(vLocalPos.y);
    float rotAngle = uTime * uTurbulenceSpeed * (0.28 - 0.10 * lat * lat);
    vec3 p = rotateY(normalize(vLocalPos), rotAngle) + vec3(uSeed * 3.1, uSeed * 1.7, -uSeed * 2.3);

    // Domain-warped convective plasma turbulence (supergranulation + bright filaments)
    float flowT = uTime * uTurbulenceSpeed * 0.22;
    vec3 warp = vec3(
      fbm3D(p * 2.6 + vec3(flowT, -flowT * 0.7, 1.2)),
      fbm3D(p * 2.6 + vec3(-flowT * 0.8, flowT * 0.6, 5.4)),
      fbm3D(p * 2.6 + vec3(flowT * 0.5, flowT * 0.9, 9.8))
    );

    float superGranules = fbm3D(p * 3.4 + (warp - 0.5) * 1.55);
    float fineGranules = fbm3D(p * 9.5 + (warp - 0.5) * 1.9 + vec3(0.0, flowT * 1.4, 0.0));

    // Cellular bright convective ridges & cooler magnetic lanes
    float convection = clamp(superGranules * 0.58 + fineGranules * 0.42, 0.0, 1.0);
    float magneticSpots = smoothstep(0.36, 0.16, superGranules);
    float brightFaculae = pow(smoothstep(0.54, 0.88, fineGranules * 0.65 + superGranules * 0.35), 2.0);

    // Physical Eddington limb darkening: hot textured center -> rich spectral midtone -> deep fiery limb
    float limb = pow(ndotv, 0.72);
    float coreHotspot = pow(ndotv, 2.2);

    vec3 col = mix(uColorRim, uColorSurface, smoothstep(0.05, 0.76, limb));
    col = mix(col, uColorCore, clamp(coreHotspot * 0.46 + brightFaculae * 0.58, 0.0, 0.92));

    // Crisp convection grain: deeper magnetic pores & incandescent granules
    col *= (0.64 + 0.58 * convection + vDisplacement * 0.36);
    col = mix(col, uColorRim * 0.36, magneticSpots * 0.62);

    // Chromospheric Fresnel edge glow hugging the true limb
    float fresnel = pow(1.0 - ndotv, 3.2);
    float rimTurbulence = 0.65 + 0.55 * fineGranules;
    col += uColorCorona * fresnel * rimTurbulence * 0.72;

    // Balanced HDR radiance for ACESFilmic tone mapping (keeps granulation legible & luminous)
    float radiance = (1.06 + coreHotspot * 0.24 + brightFaculae * 0.42) * (1.0 + uHoverBoost * 0.16);
    gl_FragColor = vec4(col * radiance, 1.0);
  }
`;

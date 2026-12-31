/**
 * GPU-driven shaders for Stage 3:
 * 1. Gravitational Tidal Stream (delicate L1 plasma & dust bridge arcing between the two binary stars).
 * 2. Circumbinary Luminous Dust Field (fine pinpoint cosmic dust motes dynamically illuminated
 *    by inverse-square proximity to the warm amber and cool sapphire stars).
 */

export const tidalStreamVertexShader = /* glsl */ `
  attribute float aSeed;
  attribute float aSpeed;
  attribute float aDirection; // +1.0 = Warm -> Cool, -1.0 = Cool -> Warm
  attribute float aRadialOffset;
  attribute float aSize;
  attribute float aAngleOffset;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uPosA; // Warm star (Solis) local position
  uniform vec3 uPosB; // Cool star (Caelum) local position

  varying vec3 vColor;
  varying float vAlpha;

  uniform vec3 uColorWarm;
  uniform vec3 uColorCool;
  uniform vec3 uColorBridgeMid;

  void main() {
    // Parametric life along bridge t in [0, 1]
    float tRaw = fract(aSeed + uTime * aSpeed);
    float t = (aDirection > 0.0) ? tRaw : (1.0 - tRaw);

    vec3 axis = uPosB - uPosA;
    float dist = max(length(axis), 0.001);
    vec3 dir = axis / dist;

    vec3 up = vec3(0.0, 1.0, 0.0);
    vec3 side = normalize(cross(dir, up));
    // Graceful Coriolis S-curve mimics real Roche-lobe / L1 tidal mass transfer in a rotating binary
    float sCurve = sin(t * 6.2831853) * 0.72 * aDirection + sin(t * 3.1415926) * 0.28 * aDirection;
    float archY = sin(t * 3.1415926) * 0.36 * sin(aAngleOffset * 2.0 + uTime * 0.22);

    // Tighter near both stellar atmospheres, gently fanned out around the L1 midpoint
    float midSpread = sin(t * 3.1415926);
    float radiusEnvelope = mix(0.18, 0.86, pow(midSpread, 0.85)) * aRadialOffset;

    // Helical slow swirl around the tidal spine
    float swirlAngle = aAngleOffset + t * 5.6 * aDirection + uTime * (0.42 + aSpeed * 1.4);
    vec3 radialVec = side * cos(swirlAngle) + up * sin(swirlAngle);

    // Start cleanly outside the star's photosphere limb so plasma never clips over the face
    float u = mix(0.14, 0.86, t);

    vec3 spine = mix(uPosA, uPosB, u) + side * sCurve + up * archY;
    vec3 pos = spine + radialVec * radiusEnvelope;

    // Spectral thermal gradient: warm amber -> soft lavender-ivory spark -> crisp sapphire
    float coolMix = smoothstep(0.08, 0.92, u);
    vec3 baseCol = mix(uColorWarm, uColorCool, coolMix);
    float midSpark = exp(-pow((u - 0.50) / 0.22, 2.0));
    vColor = mix(baseCol, uColorBridgeMid, midSpark * 0.38);

    // Delicate, translucent alpha prevents additive pile-up from ever blowing out to solid white
    float endFade = smoothstep(0.0, 0.18, tRaw) * smoothstep(1.0, 0.80, tRaw);
    float twinkle = 0.62 + 0.38 * sin(uTime * (1.8 + aSpeed * 7.5) + aSeed * 41.0);
    vAlpha = endFade * twinkle * (0.14 + 0.22 * (1.0 - aRadialOffset * 0.5));

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp(aSize * uPixelRatio * (102.0 / max(-mvPos.z, 1.0)), 1.0, 8.5);
  }
`;

export const tidalStreamFragmentShader = /* glsl */ `
  precision mediump float;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp pinpoint ember with feather-soft halo (never puffy cotton balls)
    float core = exp(-d * d * 34.0);
    float halo = exp(-d * d * 9.0) * 0.34;
    float alpha = clamp((core + halo) * vAlpha, 0.0, 0.72);

    // Restrained HDR brightness keeps individual warm/cool hues legible under Bloom
    gl_FragColor = vec4(vColor * (0.62 + core * 0.48), alpha);
  }
`;

export const circumbinaryDustVertexShader = /* glsl */ `
  attribute float aRadius;
  attribute float aAngle;
  attribute float aHeight;
  attribute float aSpeed;
  attribute float aSize;
  attribute float aPhase;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uPosA; // Warm star (Solis) local position
  uniform vec3 uPosB; // Cool star (Caelum) local position

  uniform vec3 uColorWarm;
  uniform vec3 uColorCool;
  uniform vec3 uColorAmbient;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float angle = aAngle + uTime * aSpeed;
    float wobbleY = aHeight + sin(uTime * 0.25 + aPhase * 6.2831) * 0.16;
    vec3 pos = vec3(cos(angle) * aRadius, wobbleY, sin(angle) * aRadius);

    // Real-time inverse-distance dynamic starlight illumination from BOTH orbiting stars
    float distA = length(pos - uPosA);
    float distB = length(pos - uPosB);
    float lightA = 1.0 / (1.0 + distA * distA * 0.18);
    float lightB = 1.0 / (1.0 + distB * distB * 0.18);

    float totalLight = lightA + lightB;
    vec3 starTint = (uColorWarm * lightA + uColorCool * lightB) / max(totalLight, 0.001);
    vColor = mix(uColorAmbient, starTint, clamp(totalLight * 1.35, 0.0, 0.94));

    // Ultra-subtle ambient stardust, brightening softly only as a star sweeps nearby
    float twinkle = 0.62 + 0.38 * sin(uTime * (0.85 + fract(aPhase) * 1.4) + aPhase * 18.0);
    float radialFade = smoothstep(0.9, 2.2, aRadius) * smoothstep(10.6, 6.8, aRadius);
    vAlpha = (0.09 + clamp(totalLight * 0.44, 0.0, 0.38)) * twinkle * radialFade;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp(aSize * uPixelRatio * (92.0 / max(-mvPos.z, 1.0)), 1.0, 6.5);
  }
`;

export const circumbinaryDustFragmentShader = /* glsl */ `
  precision mediump float;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float core = exp(-d * d * 32.0);
    float soft = exp(-d * d * 8.5) * 0.30;
    float alpha = clamp((core + soft) * vAlpha, 0.0, 0.68);

    gl_FragColor = vec4(vColor * (0.68 + core * 0.42), alpha);
  }
`;

export const bridgeRibbonVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const bridgeRibbonFragmentShader = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform vec3 uColorWarm;
  uniform vec3 uColorCool;
  uniform vec3 uColorMid;

  varying vec2 vUv;

  void main() {
    float across = abs(vUv.y - 0.5) * 2.0;
    float radialFade = exp(-across * across * 7.8);
    float endFade = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.x);

    float waveA = 0.5 + 0.5 * sin(vUv.x * 16.0 - uTime * 0.85 + across * 3.0);
    float waveB = 0.5 + 0.5 * sin(vUv.x * 26.0 + uTime * 1.15 - across * 4.5);
    float energy = 0.50 + 0.50 * (waveA * 0.6 + waveB * 0.4);

    vec3 col = mix(uColorWarm, uColorCool, smoothstep(0.08, 0.92, vUv.x));
    float midGlow = exp(-pow((vUv.x - 0.5) / 0.22, 2.0));
    col = mix(col, uColorMid, midGlow * 0.35);

    float alpha = radialFade * endFade * energy * 0.075;
    gl_FragColor = vec4(col, alpha);
  }
`;

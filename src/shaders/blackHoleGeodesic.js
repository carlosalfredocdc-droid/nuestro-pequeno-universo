/**
 * Real-time General Relativity Schwarzschild Geodesic Black Hole Shader (Gargantua / Interstellar).
 *
 * Integrates exact null geodesics:
 *   d²p / dλ² = -(3/2) * R_s * h² * p / |p|⁵
 * in the Black Hole's local 3D coordinate frame from the real Three.js camera ray.
 *
 * Naturally reproduces from ANY 3D camera angle:
 * - The sweeping hyperbolic gravitational-lensing funnel where the diagonal disk peels over the top & bottom
 * - The distinct dark ISCO gap between the blazing creamy-white arch and the needle-thin white photon ring
 * - The blazing edge-on front equatorial beam slicing across the shadow and interrupting the photon ring
 * - Silky, turbulent Keplerian plasma filaments with relativistic Doppler beaming and 70mm film lens bloom
 * - Premultiplied alpha compositing so the shadow occludes background stars/nebulae cleanly while glow adds softly
 */

export const blackHoleGeodesicVertexShader = /* glsl */ `
  varying vec3 vWorldPos;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const blackHoleGeodesicFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uScale;         // World units per Schwarzschild radius (R_s = 1.0 in local units)
  uniform float uDiskInner;     // ISCO inner radius in R_s units (~2.45)
  uniform float uDiskOuter;     // Outer disk radius in R_s units (~12.2)
  uniform float uSpinSpeed;
  uniform int uMaxSteps;
  uniform mat4 uInvModelMatrix; // Transforms world space -> BlackHole local space

  uniform vec3 uColorCore;      // Incandescent creamy ivory-white
  uniform vec3 uColorGold;      // Pale champagne peach-gold
  uniform vec3 uColorAmber;     // Warm honey-amber
  uniform vec3 uColorBronze;    // Deep smoky bronze-rust
  uniform vec3 uColorViolet;    // Subtle cosmic violet outer whisper

  varying vec3 vWorldPos;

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

  float fbm3D(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 3; i++) {
      v += a * noise3D(p);
      p = p * 2.07 + vec3(7.3, 11.1, 5.9);
      a *= 0.48;
    }
    return v;
  }

  vec2 rotate2D(vec2 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c) * p;
  }

  // Evaluates Gargantua's turbulent, filamentary accretion disk at equatorial crossing (x, z)
  // Returns vec4(emissiveRGB, opticalOpacity)
  vec4 sampleAccretionDisk(vec2 xz, float r, vec3 rayDirLocal, int crossingIdx) {
    float rNorm = clamp((r - uDiskInner) / (uDiskOuter - uDiskInner), 0.0, 1.0);

    // Crisp luminous ISCO inner edge, sweeping long wispy outer tail
    float innerEdge = smoothstep(uDiskInner, uDiskInner + 0.28, r);
    float outerEdge = pow(smoothstep(1.0, 0.02, rNorm), 1.55);
    float radialEnv = innerEdge * outerEdge;

    // Differential Keplerian rotation (seamless 360 deg via 3D noise on rotated unit direction)
    vec2 unitXZ = xz / max(r, 0.0001);
    float omegaFast = uSpinSpeed / pow(rNorm + 0.14, 1.25);
    float omegaSlow = uSpinSpeed * 0.62 / pow(rNorm + 0.28, 1.02);

    float twistA = -(uTime * omegaFast + 4.8 * pow(1.0 - rNorm, 1.45));
    float twistB = -(uTime * omegaSlow + 2.6 * pow(1.0 - rNorm, 1.15));

    vec2 rotA = rotate2D(unitXZ, twistA);
    vec2 rotB = rotate2D(unitXZ, twistB);

    // Anisotropic plasma streams: silky azimuthal filaments + fine radial lanes + billowy outer tail
    float broadLanes = fbm3D(vec3(rotA * 2.3, rNorm * 16.5));
    float fineStreaks = fbm3D(vec3(rotB * 4.6 + vec2(broadLanes * 0.45), rNorm * 30.0));

    float streamMix = mix(
      broadLanes * 0.50 + fineStreaks * 0.50,
      fineStreaks * 0.60 + broadLanes * 0.40,
      smoothstep(0.30, 0.88, rNorm)
    );
    float lanes = smoothstep(0.18, 0.86, streamMix);
    float brightFilaments = pow(clamp(fineStreaks * 0.62 + broadLanes * 0.38, 0.0, 1.0), 2.0);
    float innerRingDetail = 0.80 + 0.20 * sin(rNorm * 46.0 + broadLanes * 5.2);

    // Relativistic Doppler beaming (left side approaches observer -> hotter creamy-white blaze)
    vec3 velTangent = normalize(vec3(-unitXZ.y, 0.0, unitXZ.x));
    float doppler = dot(velTangent, -normalize(rayDirLocal));
    float beaming = clamp(1.0 + doppler * 0.44, 0.56, 1.54);

    // Gargantua 70mm film palette: blinding warm ivory -> champagne peach -> honey amber -> bronze -> faint violet
    vec3 col = mix(uColorCore, uColorGold, smoothstep(0.0, 0.24, rNorm));
    col = mix(col, uColorAmber, smoothstep(0.22, 0.54, rNorm));
    col = mix(col, uColorBronze, smoothstep(0.50, 0.86, rNorm));
    col = mix(col, uColorViolet, smoothstep(0.80, 1.0, rNorm) * 0.42);

    float innerBlaze = exp(-rNorm * 7.6);
    float heat = clamp(
      innerBlaze * 0.94 +
      brightFilaments * (1.0 - rNorm * 0.55) * 0.66 +
      max(0.0, doppler) * 0.30 * (1.0 - rNorm * 0.5),
      0.0,
      0.96
    );
    col = mix(col, uColorCore, heat);

    float orderAtten = (crossingIdx == 0) ? 1.0 : (crossingIdx == 1 ? 0.94 : 0.72);
    float density = radialEnv * (0.30 + 1.05 * lanes) * innerRingDetail;
    float radiance = density * beaming * orderAtten * (1.18 + innerBlaze * 2.25);

    // High core opacity so the blazing front equatorial beam smoothly masks the photon ring behind it
    float opacity = clamp(density * (0.78 + innerBlaze * 0.75) * orderAtten, 0.0, 0.99);

    return vec4(col * radiance, opacity);
  }

  void main() {
    // Transform camera & ray direction into Black Hole local space, normalized by uScale (R_s = 1.0)
    vec3 ro = (uInvModelMatrix * vec4(cameraPosition, 1.0)).xyz / uScale;
    vec3 wp = (uInvModelMatrix * vec4(vWorldPos, 1.0)).xyz / uScale;
    vec3 rd = normalize(wp - ro);

    float maxTraceR = uDiskOuter * 1.15;

    // Early-out if ray misses the entire outer sphere + atmospheric bloom envelope
    float bSq = dot(cross(ro, rd), cross(ro, rd));
    float b = sqrt(bSq);
    if (b > maxTraceR) discard;

    // Analytically advance straight to the geodesic integration sphere entry if starting outside
    float roDotRd = dot(ro, rd);
    float roSq = dot(ro, ro);
    float disc = roDotRd * roDotRd - (roSq - maxTraceR * maxTraceR);
    if (disc < 0.0) discard;
    float tStart = max(0.0, -roDotRd - sqrt(disc));

    vec3 pos = ro + rd * tStart;
    vec3 vel = rd;

    // Conserved specific angular momentum h^2 = |p x v|^2
    vec3 hVec = cross(pos, vel);
    float h2 = dot(hVec, hVec);

    vec3 accumColor = vec3(0.0);
    float transmittance = 1.0;
    bool hitHorizon = false;
    int crossings = 0;
    float closestY = 1e6;

    // Optimized Adaptive Symplectic Geodesic Integration
    for (int i = 0; i < 64; i++) {
      if (i >= uMaxSteps) break;

      float r2 = dot(pos, pos);
      float r = sqrt(r2);
      closestY = min(closestY, abs(pos.y));

      // Absorbed by Event Horizon (R_s = 1.0)
      if (r <= 1.03) {
        hitHorizon = true;
        break;
      }

      // Escaped outer sphere after passing periapsis
      if (r > maxTraceR * 1.03 && dot(pos, vel) > 0.0) {
        break;
      }

      // Fast adaptive step: fine near photon sphere, brisk across the outer sweeping tail
      float dt = clamp((r - 0.65) * 0.21, 0.08, 1.05);
      if (r < uDiskOuter * 1.03 && abs(pos.y) < dt * 1.5 && abs(vel.y) > 0.001) {
        dt = min(dt, max(0.06, abs(pos.y) / abs(vel.y) + 0.02));
      }

      vec3 prevPos = pos;

      // Exact Schwarzschild null geodesic acceleration: a = -1.5 * h^2 * p / r^5
      vec3 acc = -1.5 * h2 * pos / (r2 * r2 * r);
      vel += acc * dt;
      pos += vel * dt;

      // Detect exact crossing of the equatorial accretion disk plane (y = 0)
      if (prevPos.y * pos.y <= 0.0 && (abs(prevPos.y) + abs(pos.y)) > 0.0) {
        float frac = abs(prevPos.y) / (abs(prevPos.y) + abs(pos.y) + 1e-6);
        vec3 hitP = mix(prevPos, pos, frac);
        float hitR = length(hitP.xz);

        if (hitR >= uDiskInner && hitR <= uDiskOuter) {
          vec4 diskSample = sampleAccretionDisk(hitP.xz, hitR, vel, crossings);
          accumColor += transmittance * diskSample.rgb;
          transmittance *= (1.0 - diskSample.a);
          crossings++;
          if (transmittance < 0.018) break;
        }
      }
    }

    // 1. Silky razor-thin white circular Photon Ring hugging the exact critical impact curve (b_crit = 2.598 R_s)
    // Attenuated by pow(transmittance, 2.5) so the blazing front equatorial beam cuts cleanly IN FRONT of it
    float bCrit = 2.598;
    float photonDist = abs(b - bCrit);
    float razorRing = exp(-pow(photonDist / 0.052, 2.0)) * 1.45;
    float softPhotonRim = exp(-pow((b - (bCrit + 0.04)) / 0.16, 2.0)) * 0.24 * smoothstep(bCrit - 0.06, bCrit + 0.02, b);

    vec3 screenRight = normalize(cross(vec3(0.0, 1.0, 0.0), -rd));
    float sideDoppler = clamp(1.0 - dot(normalize(pos), screenRight) * 0.24, 0.78, 1.28);
    vec3 photonCol = mix(uColorGold, uColorCore, 0.90) * (razorRing + softPhotonRim) * sideDoppler;
    accumColor += pow(transmittance, 2.5) * photonCol;

    // 2. Subtle 70mm IMAX optical glare / cool obsidian cinematic scattering veil (matches reference film stock)
    float coreProximity = exp(-max(0.0, b - bCrit * 0.85) * 0.24);
    float shadowVeil = hitHorizon
      ? (0.018 + 0.036 * exp(-pow((bCrit - b) / 0.95, 2.0)))
      : (0.058 * exp(-max(0.0, b - bCrit) * 0.42));
    vec3 veilTint = mix(vec3(0.11, 0.16, 0.28), uColorGold, 0.26);
    accumColor += veilTint * shadowVeil * (0.45 + 0.55 * transmittance);

    // Gentle warm anamorphic atmospheric haze along the equatorial sweep
    float equatorHaze = exp(-closestY * 0.72) * coreProximity * 0.12;
    accumColor += mix(uColorAmber, uColorGold, 0.58) * equatorHaze * (0.35 + 0.65 * transmittance);

    // 3. Premultiplied alpha compositing
    float outerFade = smoothstep(maxTraceR, maxTraceR * 0.82, b);
    accumColor *= outerFade;

    float outAlpha = hitHorizon
      ? 1.0
      : clamp((1.0 - transmittance) * outerFade, 0.0, 0.98);

    if (!hitHorizon && outAlpha < 0.002 && max(accumColor.r, max(accumColor.g, accumColor.b)) < 0.002) {
      discard;
    }

    gl_FragColor = vec4(accumColor, outAlpha);
  }
`;

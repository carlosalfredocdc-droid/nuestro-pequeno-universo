/**
 * Real-time General Relativity Schwarzschild Geodesic Black Hole Shader (Gargantua / Interstellar).
 *
 * Integrates exact null geodesics:
 *   d²p / dλ² = -(3/2) * R_s * h² * p / |p|⁵
 * in the Black Hole's local 3D coordinate frame from the real Three.js camera ray.
 *
 * Visual realism & performance features:
 * - Interleaved Gradient Noise (IGN) ray-start dithering eliminates step banding at lower step counts
 * - Sub-pixel anti-aliased Event Horizon silhouette (zero jagged rim pixels)
 * - Gravitational lensing of distant micro-stars along the deflected ray near the Einstein ring
 * - Relativistic Doppler beaming, gravitational redshift near ISCO, and silky sheared plasma streams
 * - Soft 70mm IMAX optical glare and premultiplied alpha compositing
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
  uniform float uDiskInner;     // ISCO inner radius in R_s units (~2.55)
  uniform float uDiskOuter;     // Outer disk radius in R_s units (~12.6)
  uniform float uSpinSpeed;
  uniform int uMaxSteps;
  uniform mat4 uInvModelMatrix; // Transforms world space -> BlackHole local space

  uniform vec3 uColorCore;      // Incandescent creamy ivory-white
  uniform vec3 uColorGold;      // Pale champagne peach-gold
  uniform vec3 uColorAmber;     // Warm honey-amber
  uniform vec3 uColorBronze;    // Deep smoky bronze-rust
  uniform vec3 uColorViolet;    // Subtle cosmic violet outer whisper

  varying vec3 vWorldPos;

  // Interleaved Gradient Noise for ultra-clean raymarch dithering (eliminates step rings)
  float ign(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
  }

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

  // Lightweight gravitationally lensed micro-stars evaluated along deflected ray near Einstein ring
  vec3 sampleLensedStars(vec3 dir) {
    vec3 p = dir * 135.0;
    vec3 cell = floor(p);
    vec3 local = fract(p) - 0.5;
    float rnd = hash31(cell);
    if (rnd < 0.986) return vec3(0.0);

    vec3 offset = (vec3(hash31(cell + 1.7), hash31(cell + 3.1), hash31(cell + 5.9)) - 0.5) * 0.58;
    float d = length(local - offset);
    float star = exp(-d * d * 42.0) * smoothstep(0.986, 1.0, rnd);

    vec3 tint = mix(vec3(0.76, 0.86, 1.0), vec3(1.0, 0.90, 0.74), hash31(cell + 9.2));
    return tint * star * 1.15;
  }

  // Evaluates Gargantua's turbulent, filamentary accretion disk at equatorial crossing (x, z)
  // Returns vec4(emissiveRGB, opticalOpacity)
  vec4 sampleAccretionDisk(vec2 xz, float r, vec3 rayDirLocal, int crossingIdx) {
    float rNorm = clamp((r - uDiskInner) / (uDiskOuter - uDiskInner), 0.0, 1.0);

    // Crisp luminous ISCO inner edge with realistic gravitational redshift drop-off
    float innerEdge = smoothstep(uDiskInner, uDiskInner + 0.24, r);
    float outerEdge = pow(smoothstep(1.0, 0.02, rNorm), 1.52);
    float radialEnv = innerEdge * outerEdge;

    // Differential Keplerian rotation (seamless 360 deg via 3D noise on rotated unit direction)
    vec2 unitXZ = xz / max(r, 0.0001);
    float omegaFast = uSpinSpeed / pow(rNorm + 0.14, 1.25);
    float omegaSlow = uSpinSpeed * 0.58 / pow(rNorm + 0.28, 1.02);

    float twistA = -(uTime * omegaFast + 5.1 * pow(1.0 - rNorm, 1.45));
    float twistB = -(uTime * omegaSlow + 2.8 * pow(1.0 - rNorm, 1.15));

    vec2 rotA = rotate2D(unitXZ, twistA);
    vec2 rotB = rotate2D(unitXZ, twistB);

    // Silky sheared plasma streams + curling secondary vortices
    float broadLanes = fbm3D(vec3(rotA * 2.4, rNorm * 17.5));
    float fineStreaks = fbm3D(vec3(rotB * 4.9 + vec2(broadLanes * 0.52, -broadLanes * 0.28), rNorm * 32.0));

    float streamMix = mix(
      broadLanes * 0.48 + fineStreaks * 0.52,
      fineStreaks * 0.62 + broadLanes * 0.38,
      smoothstep(0.28, 0.88, rNorm)
    );
    float lanes = smoothstep(0.16, 0.86, streamMix);
    float brightFilaments = pow(clamp(fineStreaks * 0.64 + broadLanes * 0.36, 0.0, 1.0), 2.1);
    float innerRingDetail = 0.82 + 0.18 * sin(rNorm * 44.0 + broadLanes * 5.4);

    // Relativistic Doppler beaming (approaching left limb -> brighter, hotter ivory-white)
    vec3 velTangent = normalize(vec3(-unitXZ.y, 0.0, unitXZ.x));
    float doppler = dot(velTangent, -normalize(rayDirLocal));
    float beaming = clamp(1.0 + doppler * 0.48, 0.52, 1.60);

    // Relativistic gravitational redshift: sqrt(1 - R_s / r) subtly cools extreme inner edge
    float gravFactor = sqrt(clamp(1.0 - 1.0 / max(r, 1.05), 0.1, 1.0));

    // Gargantua 70mm film palette: blinding warm ivory -> champagne peach -> honey amber -> bronze -> faint violet
    vec3 col = mix(uColorCore, uColorGold, smoothstep(0.0, 0.24, rNorm));
    col = mix(col, uColorAmber, smoothstep(0.20, 0.54, rNorm));
    col = mix(col, uColorBronze, smoothstep(0.48, 0.86, rNorm));
    col = mix(col, uColorViolet, smoothstep(0.80, 1.0, rNorm) * 0.42);

    // Slight warm-amber shift on receding side & crisp ivory lift on approaching side
    col = mix(col, uColorBronze, clamp(-doppler, 0.0, 1.0) * 0.22 * (1.0 - rNorm * 0.4));

    float innerBlaze = exp(-rNorm * 7.8);
    float heat = clamp(
      innerBlaze * 0.94 +
      brightFilaments * (1.0 - rNorm * 0.52) * 0.68 +
      max(0.0, doppler) * 0.34 * (1.0 - rNorm * 0.48),
      0.0,
      0.97
    );
    col = mix(col, uColorCore, heat);

    float orderAtten = (crossingIdx == 0) ? 1.0 : (crossingIdx == 1 ? 0.92 : 0.70);
    float density = radialEnv * (0.28 + 1.08 * lanes) * innerRingDetail;
    float radiance = density * beaming * gravFactor * orderAtten * (1.08 + innerBlaze * 1.95);

    // High core opacity so the blazing front equatorial beam cleanly masks the photon ring behind it
    float opacity = clamp(density * (0.80 + innerBlaze * 0.75) * orderAtten, 0.0, 0.99);

    return vec4(col * radiance, opacity);
  }

  void main() {
    // Transform camera & ray direction into Black Hole local space, normalized by uScale (R_s = 1.0)
    vec3 ro = (uInvModelMatrix * vec4(cameraPosition, 1.0)).xyz / uScale;
    vec3 wp = (uInvModelMatrix * vec4(vWorldPos, 1.0)).xyz / uScale;
    vec3 rd = normalize(wp - ro);

    float maxTraceR = uDiskOuter * 1.15;

    // Early-out if ray misses the entire outer sphere + atmospheric bloom envelope
    vec3 roCrossRd = cross(ro, rd);
    float bSq = dot(roCrossRd, roCrossRd);
    float b = sqrt(bSq);
    if (b > maxTraceR) discard;

    // Analytically advance straight to the geodesic integration sphere entry if starting outside
    float roDotRd = dot(ro, rd);
    float roSq = dot(ro, ro);
    float disc = roDotRd * roDotRd - (roSq - maxTraceR * maxTraceR);
    if (disc < 0.0) discard;
    float tStart = max(0.0, -roDotRd - sqrt(disc));

    // Sub-step IGN jitter eliminates curved step-ring banding and improves perceived smoothness
    float jitter = (ign(gl_FragCoord.xy) - 0.5) * 0.34;
    vec3 pos = ro + rd * max(0.0, tStart + jitter);
    vec3 vel = rd;

    // Conserved specific angular momentum h^2 = |p x v|^2
    vec3 hVec = cross(pos, vel);
    float h2 = dot(hVec, hVec);

    vec3 accumColor = vec3(0.0);
    float transmittance = 1.0;
    bool hitHorizon = false;
    int crossings = 0;
    float closestY = 1e6;
    float minR = 1e6;

    // Optimized Adaptive Symplectic Geodesic Integration
    for (int i = 0; i < 64; i++) {
      if (i >= uMaxSteps) break;

      float r2 = dot(pos, pos);
      float r = sqrt(r2);
      minR = min(minR, r);
      closestY = min(closestY, abs(pos.y));

      // Absorbed by Event Horizon (R_s = 1.0)
      if (r <= 1.015) {
        hitHorizon = true;
        break;
      }

      // Escaped outer sphere after passing periapsis
      if (r > maxTraceR * 1.03 && dot(pos, vel) > 0.0) {
        break;
      }

      // Adaptive step: fine near photon sphere, swift across the outer sweeping tail
      float dt = clamp((r - 0.62) * 0.22, 0.075, 1.12);
      if (r < uDiskOuter * 1.03 && abs(pos.y) < dt * 1.55 && abs(vel.y) > 0.001) {
        dt = min(dt, max(0.055, abs(pos.y) / abs(vel.y) + 0.018));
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

    // Sub-pixel anti-aliased Event Horizon silhouette (eliminates jagged black rim pixels)
    float bCrit = 2.598;
    float horizonMask = hitHorizon
      ? 1.0
      : smoothstep(1.075, 1.015, minR) * smoothstep(bCrit + 0.06, bCrit - 0.02, b);

    // 1. Silky razor-thin white circular Photon Ring hugging b_crit = 2.598 R_s
    float photonDist = abs(b - bCrit);
    float razorRing = exp(-pow(photonDist / 0.044, 2.0)) * 1.32;
    float softPhotonRim = exp(-pow((b - (bCrit + 0.045)) / 0.16, 2.0)) * 0.20 * smoothstep(bCrit - 0.06, bCrit + 0.02, b);

    vec3 screenRight = normalize(cross(vec3(0.0, 1.0, 0.0), -rd));
    float sideDoppler = clamp(1.0 - dot(normalize(pos), screenRight) * 0.26, 0.76, 1.28);
    vec3 photonCol = mix(uColorGold, uColorCore, 0.92) * (razorRing + softPhotonRim) * sideDoppler;
    accumColor += pow(transmittance, 2.5) * photonCol;

    // 2. Relativistically lensed micro-stars near the Einstein ring (escaped rays only)
    if (horizonMask < 0.5 && b < 6.8) {
      float lensingWeight = smoothstep(6.8, 3.0, b) * smoothstep(bCrit - 0.05, bCrit + 0.22, b);
      vec3 lensedStars = sampleLensedStars(normalize(vel));
      accumColor += lensedStars * lensingWeight * transmittance * (1.0 - horizonMask);
    }

    // 3. Subtle 70mm IMAX optical glare / pure obsidian event horizon interior
    float coreProximity = exp(-max(0.0, b - bCrit * 0.85) * 0.24);
    float shadowVeil = mix(
      0.036 * exp(-max(0.0, b - bCrit) * 0.48),
      0.004 + 0.012 * exp(-pow((bCrit - b) / 0.88, 2.0)),
      horizonMask
    );
    vec3 veilTint = mix(vec3(0.08, 0.13, 0.24), uColorGold, 0.22);
    accumColor += veilTint * shadowVeil * (0.45 + 0.55 * transmittance);

    // Gentle warm anamorphic atmospheric haze along the equatorial sweep
    float equatorHaze = exp(-closestY * 0.76) * coreProximity * 0.095;
    accumColor += mix(uColorAmber, uColorGold, 0.58) * equatorHaze * (0.35 + 0.65 * transmittance);

    // 4. Premultiplied alpha compositing
    float outerFade = smoothstep(maxTraceR, maxTraceR * 0.82, b);
    accumColor *= outerFade;

    float diskAlpha = clamp((1.0 - transmittance) * outerFade, 0.0, 0.985);
    float outAlpha = max(horizonMask, diskAlpha);

    if (outAlpha < 0.002 && max(accumColor.r, max(accumColor.g, accumColor.b)) < 0.002) {
      discard;
    }

    gl_FragColor = vec4(accumColor, outAlpha);
  }
`;

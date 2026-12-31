import * as THREE from 'three';

/**
 * Pure two-body Keplerian orbital mechanics around a common barycenter (0, 0, 0).
 * Designed for zero per-frame allocations inside React Three Fiber's useFrame loop.
 */

/**
 * Solves Kepler's equation M = E - e * sin(E) for eccentric anomaly E
 * using 4 Newton-Raphson iterations (accurate to < 1e-8 for e < 0.7).
 */
export function solveEccentricAnomaly(meanAnomaly, eccentricity) {
  let E = meanAnomaly + eccentricity * Math.sin(meanAnomaly);
  for (let i = 0; i < 4; i++) {
    const f = E - eccentricity * Math.sin(E) - meanAnomaly;
    const fPrime = 1 - eccentricity * Math.cos(E);
    E -= f / fPrime;
  }
  return E;
}

/**
 * Computes mass-weighted orbital radius fractions relative to the barycenter.
 * Heavier body orbits closer to the barycenter: r_A = d * m_B / (m_A + m_B).
 */
export function computeBarycenterFactors(massA, massB) {
  const totalMass = massA + massB;
  return {
    factorA: massB / totalMass,
    factorB: massA / totalMass,
  };
}

/**
 * Writes the exact instantaneous positions of Star A and Star B into target Vector3s
 * in the local orbital plane (XZ plane, Y = 0).
 */
export function computeBinaryPositions(meanAnomaly, config, outPosA, outPosB) {
  const { semiMajorAxis: a, eccentricity: e, massA, massB } = config;
  const { factorA, factorB } = computeBarycenterFactors(massA, massB);

  const E = solveEccentricAnomaly(meanAnomaly, e);
  const cosE = Math.cos(E);
  const sinE = Math.sin(E);
  const sqrtOneMinusESq = Math.sqrt(1 - e * e);

  // Relative separation vector from barycenter-aligned focus in XZ orbital plane
  const relX = a * (cosE - e);
  const relZ = a * sqrtOneMinusESq * sinE;

  // Star A and Star B always lie strictly opposite across the barycenter (0, 0, 0)
  outPosA.set(relX * factorA, 0, relZ * factorA);
  outPosB.set(-relX * factorB, 0, -relZ * factorB);

  return E;
}

/**
 * Samples closed elliptical orbit coordinates and normalized phase [0, 1]
 * for rendering exact luminous orbital paths.
 */
export function sampleOrbitalEllipse(config, isBodyA, segments = 160) {
  const { semiMajorAxis: a, eccentricity: e, massA, massB } = config;
  const { factorA, factorB } = computeBarycenterFactors(massA, massB);
  const factor = isBodyA ? factorA : -factorB;
  const sqrtOneMinusESq = Math.sqrt(1 - e * e);

  const positions = new Float32Array((segments + 1) * 3);
  const phases = new Float32Array(segments + 1);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const M = t * Math.PI * 2;
    const E = solveEccentricAnomaly(M, e);

    const relX = a * (Math.cos(E) - e);
    const relZ = a * sqrtOneMinusESq * Math.sin(E);

    positions[i * 3] = relX * factor;
    positions[i * 3 + 1] = 0;
    positions[i * 3 + 2] = relZ * factor;
    phases[i] = t;
  }

  return { positions, phases };
}

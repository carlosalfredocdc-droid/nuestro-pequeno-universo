import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BINARY_SYSTEM_CONFIG } from '../../config/universeConfig';
import { STARS_DATA } from '../../config/starsData';
import { sampleOrbitalEllipse } from '../../utils/keplerOrbit';

const orbitLineVertexShader = /* glsl */ `
  attribute float aPhase;
  varying float vPhase;

  void main() {
    vPhase = aPhase;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const orbitLineFragmentShader = /* glsl */ `
  precision mediump float;

  uniform float uStarPhase;
  uniform vec3 uColor;
  uniform float uBaseOpacity;

  varying float vPhase;

  void main() {
    // Distance behind the orbiting star along [0, 1) wrapped circle
    float behind = fract(uStarPhase - vPhase);
    // Luminous comet-like orbital wake trailing gracefully behind the star
    float wake = exp(-behind * 5.2) * 0.42;
    // Faint leading whisper immediately ahead of the star
    float ahead = fract(vPhase - uStarPhase);
    float lead = exp(-ahead * 18.0) * 0.14;

    float alpha = clamp(uBaseOpacity + wake + lead, 0.0, 0.65);
    gl_FragColor = vec4(uColor * (1.0 + wake * 1.4), alpha);
  }
`;

/**
 * Renders the two physically exact Keplerian elliptical orbital paths around the barycenter,
 * complete with a subtle luminous wake trailing each star and a delicate barycenter marker.
 */
export default function OrbitalPaths({ phaseRef, orbitScaleRef, storyPhase }) {
  const groupRef = useRef(null);
  const barycenterRef = useRef(null);

  const { lineWarm, lineCool, matWarm, matCool, geoWarm, geoCool } = useMemo(() => {
    const warmSamples = sampleOrbitalEllipse(BINARY_SYSTEM_CONFIG, true, 180);
    const coolSamples = sampleOrbitalEllipse(BINARY_SYSTEM_CONFIG, false, 180);

    const gWarm = new THREE.BufferGeometry();
    gWarm.setAttribute('position', new THREE.BufferAttribute(warmSamples.positions, 3));
    gWarm.setAttribute('aPhase', new THREE.BufferAttribute(warmSamples.phases, 1));

    const gCool = new THREE.BufferGeometry();
    gCool.setAttribute('position', new THREE.BufferAttribute(coolSamples.positions, 3));
    gCool.setAttribute('aPhase', new THREE.BufferAttribute(coolSamples.phases, 1));

    const mWarm = new THREE.ShaderMaterial({
      vertexShader: orbitLineVertexShader,
      fragmentShader: orbitLineFragmentShader,
      uniforms: {
        uStarPhase: { value: 0 },
        uColor: { value: new THREE.Color(STARS_DATA.warm.visual.coronaColor) },
        uBaseOpacity: { value: 0.085 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const mCool = new THREE.ShaderMaterial({
      vertexShader: orbitLineVertexShader,
      fragmentShader: orbitLineFragmentShader,
      uniforms: {
        uStarPhase: { value: 0 },
        uColor: { value: new THREE.Color(STARS_DATA.cool.visual.coronaColor) },
        uBaseOpacity: { value: 0.085 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return {
      lineWarm: new THREE.Line(gWarm, mWarm),
      lineCool: new THREE.Line(gCool, mCool),
      matWarm: mWarm,
      matCool: mCool,
      geoWarm: gWarm,
      geoCool: gCool,
    };
  }, []);

  useEffect(() => {
    return () => {
      geoWarm.dispose();
      geoCool.dispose();
      matWarm.dispose();
      matCool.dispose();
    };
  }, [geoWarm, geoCool, matWarm, matCool]);

  const isMerged = storyPhase !== 'exploring' && storyPhase !== 'merging';

  useFrame((state) => {
    if (groupRef.current) {
      const s = orbitScaleRef ? orbitScaleRef.current : 1.0;
      const show = !isMerged && s > 0.04;
      groupRef.current.visible = show;
      if (show) {
        groupRef.current.scale.setScalar(s);
      }
    }
    if (isMerged) return;

    const normalizedPhase = ((phaseRef.current / (Math.PI * 2)) % 1 + 1) % 1;
    const s = orbitScaleRef ? orbitScaleRef.current : 1.0;
    matWarm.uniforms.uStarPhase.value = normalizedPhase;
    matCool.uniforms.uStarPhase.value = normalizedPhase;
    matWarm.uniforms.uBaseOpacity.value = 0.085 * s;
    matCool.uniforms.uBaseOpacity.value = 0.085 * s;

    if (barycenterRef.current) {
      barycenterRef.current.rotation.z = state.clock.elapsedTime * 0.12;
    }
  });

  return (
    <group ref={groupRef} name="orbital-paths">
      <primitive object={lineWarm} renderOrder={4} />
      <primitive object={lineCool} renderOrder={4} />

      {/* Whisper-subtle gravitational barycenter reticle at (0, 0, 0) */}
      <mesh ref={barycenterRef} rotation={[-Math.PI / 2, 0, 0]} renderOrder={3}>
        <ringGeometry args={[0.24, 0.275, 48]} />
        <meshBasicMaterial
          color="#c7d8ff"
          transparent
          opacity={0.14}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

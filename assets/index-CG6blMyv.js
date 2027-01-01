import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as d,c as a,d as t,i,l as n,n as o,o as s,r as c,s as l,t as u}from"./r3f-drei-BTxp2eAy.js";import{t as r}from"./react-vendor-K7SIjqnN.js";import{t as f}from"./gsap-B-kaMygS.js";import{C as p,D as m,N as h,P as g,b as _,g as v,i as y,m as b,p as x,v as S,z as C}from"./postprocessing-D3UWakMc.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var w=e(r(),1),T=e(t(),1),E=n(),D=T.createContext(null);function O({children:e}){let[t,n]=T.useState(null),[r,i]=T.useState(!1),[a,o]=T.useState(!1),[s,c]=T.useState(`exploring`),[l,u]=T.useState({warm:!1,cool:!1}),d=T.useRef({warm:new C,cool:new C,amor:new C}),f=T.useRef(0),p=T.useCallback(e=>{n(e),(e===`warm`||e===`cool`)&&u(t=>t[e]?t:{...t,[e]:!0})},[]),m=T.useCallback(()=>{n(null)},[]),h=T.useCallback(()=>{o(e=>!e)},[]),g=T.useCallback(()=>{o(!1),n(null),f.current=0,c(`merging`)},[]),_=T.useCallback(()=>{f.current=1,c(`amor`),n(`amor`)},[]),v=T.useCallback(()=>{n(null),c(`question`)},[]),y=T.useCallback(()=>{n(null),c(`finale`)},[]),b=T.useCallback(()=>{f.current=0,o(!1),n(null),u({warm:!1,cool:!1}),c(`exploring`)},[]),x=l.warm&&l.cool,S=T.useMemo(()=>({selectedStarId:t,introComplete:r,isPaused:a,storyPhase:s,visitedStars:l,hasVisitedBoth:x,starWorldPositionsRef:d,mergerProgressRef:f,selectStar:p,clearSelection:m,setIntroComplete:i,togglePause:h,startMerger:g,completeMerger:_,openQuestion:v,accept2027:y,resetStory:b}),[t,r,a,s,l,x,p,m,h,g,_,v,y,b]);return E.jsx(D.Provider,{value:S,children:e})}function k(){let e=T.useContext(D);if(!e)throw Error(`useUniverseState must be used within a UniverseProvider`);return e}var A={spaceVoid:`#020510`,spaceDeepBlue:`#0c1836`,spaceGalacticBand:`#1b2b59`,spaceVioletTint:`#3b2170`,nebulaVioletDeep:`#522999`,nebulaVioletSoft:`#915ce0`,nebulaIndigo:`#253982`,nebulaCyanWhisper:`#2e6e9e`,blackHoleCore:`#fffbf4`,blackHoleGold:`#f7d1a3`,blackHoleAmber:`#df9452`,blackHoleBronze:`#7d3f22`,blackHoleVioletEdge:`#3e2466`},j={position:[22,-5.8,-52],rotation:[-.135,.08,.36],scale:6.8,diskInnerRs:2.55,diskOuterRs:12.6,diskHeightRs:.36,spinSpeed:.4},M={barycenter:[-2.7,.05,.8],orbitalRotation:[.3,.14,-.16],semiMajorAxis:8.2,eccentricity:.16,inclination:.3,orbitalPeriodSeconds:28,initialPhase:.38,massA:1.15,massB:.92,slowMotionScale:.22},N={desktop:{fov:42,introPosition:[7.5,11.5,39],defaultPosition:[0,5.2,23],target:[0,.4,0],minDistance:8,maxDistance:46,focusDistance:6.4,focusMinDistance:3.4,focusMaxDistance:18,focusTargetShiftX:1.25,focusTargetShiftY:.05},mobile:{fov:48,introPosition:[6,12.5,46],defaultPosition:[0,6.2,29.5],target:[0,.8,0],minDistance:10,maxDistance:54,focusDistance:7.4,focusMinDistance:4,focusMaxDistance:20,focusTargetShiftX:0,focusTargetShiftY:-1.1},introDuration:3.1,focusDuration:1.55,resetDuration:1.4},P={bloomThreshold:1.08,bloomSmoothing:.22,bloomIntensity:.34,bloomRadius:.58,vignetteOffset:.3,vignetteDarkness:.42},F={high:{tier:`high`,dpr:[1,1.5],minDpr:.9,maxDpr:1.5,starCount:2800,nebulaCount:7,nebulaOctaves:5,dustStreamCount:420,ambientDustCount:340,blackHoleSteps:50,sphereSegments:64,enablePostProcessing:!0},mobile:{tier:`mobile`,dpr:[.85,1.2],minDpr:.75,maxDpr:1.2,starCount:1300,nebulaCount:4,nebulaOctaves:3,dustStreamCount:200,ambientDustCount:160,blackHoleSteps:36,sphereSegments:40,enablePostProcessing:!1}};function I(){if(typeof window>`u`)return{...F.high,isPortrait:!1,isMobileViewport:!1,prefersReducedMotion:!1};let e=window.innerWidth,t=window.innerHeight>e,n=e<768||t&&e<900,r=typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches,i=typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=typeof navigator<`u`&&(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4||navigator.deviceMemory&&navigator.deviceMemory<=4);return{...n||r&&a?F.mobile:F.high,isPortrait:t,isMobileViewport:n,prefersReducedMotion:i}}function L({quality:e}){let t=T.useRef(null),n=T.useRef(null),r=T.useRef(null),i=T.useMemo(()=>({uColorVoid:{value:new v(A.spaceVoid)},uColorDeepBlue:{value:new v(A.spaceDeepBlue)},uColorGalactic:{value:new v(A.spaceGalacticBand)},uColorViolet:{value:new v(A.spaceVioletTint)},uTime:{value:0}}),[]),{geometry:a,uniforms:o}=T.useMemo(()=>{let t=e.starCount,n=function(e){let t=e%0x7fffffff;return t<=0&&(t+=0x7ffffffe),()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}(42071),r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t),o=new Float32Array(t),s=[new v(`#cadcff`),new v(`#e8f0ff`),new v(`#f7f8fc`),new v(`#fff2dc`),new v(`#ffdcb0`),new v(`#d6ccff`)];for(let e=0;e<t;e++){let t=n(),c=n(),l=2*Math.PI*t,u=Math.acos(2*c-1),d=92+n()*145;r[e*3]=d*Math.sin(u)*Math.cos(l),r[e*3+1]=d*Math.cos(u),r[e*3+2]=d*Math.sin(u)*Math.sin(l);let f=n(),p=f<.32?s[1]:f<.58?s[2]:f<.76?s[0]:f<.88?s[3]:f<.95?s[4]:s[5],m=.55+n()**2.2*.65;i[e*3]=p.r*m,i[e*3+1]=p.g*m,i[e*3+2]=p.b*m;let h=n()**3.6;a[e]=.9+h*3.1,o[e]=n()}let c=new b;return c.setAttribute(`position`,new x(r,3)),c.setAttribute(`aColor`,new x(i,3)),c.setAttribute(`aSize`,new x(a,1)),c.setAttribute(`aPhase`,new x(o,1)),{geometry:c,uniforms:{uTime:{value:0},uPixelRatio:{value:typeof window<`u`?Math.min(window.devicePixelRatio||1,2):1}}}},[e.starCount]);return l((e,i)=>{let a=Math.min(i,.05);t.current&&(t.current.uniforms.uTime.value+=a),n.current&&(n.current.uniforms.uTime.value+=a),r.current&&(r.current.rotation.y+=a*.0022)}),E.jsxs(`group`,{name:`deep-space`,children:[E.jsxs(`mesh`,{renderOrder:-20,frustumCulled:!1,children:[E.jsx(`sphereGeometry`,{args:[260,48,32]}),E.jsx(`shaderMaterial`,{ref:t,vertexShader:`
  varying vec3 vWorldDir;

  void main() {
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,fragmentShader:`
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
`,uniforms:i,side:1,depthWrite:!1})]}),E.jsx(`points`,{ref:r,geometry:a,renderOrder:-10,frustumCulled:!1,children:E.jsx(`shaderMaterial`,{ref:n,vertexShader:`
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = aColor;

    // Subtle astronomical scintillation
    vTwinkle = 0.78 + 0.22 * sin(uTime * (0.8 + fract(aPhase) * 1.4) + aPhase * 6.2831);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * uPixelRatio * (220.0 / max(-mvPosition.z, 1.0));
  }
`,fragmentShader:`
  precision mediump float;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    // Bright pinpoint core + soft optical falloff
    float core = exp(-d * d * 26.0);
    float halo = exp(-d * d * 7.2) * 0.48;
    float alpha = clamp((core + halo) * vTwinkle, 0.0, 1.0);

    gl_FragColor = vec4(vColor, alpha);
  }
`,uniforms:o,transparent:!0,depthWrite:!1,blending:2})})]})}var R=[{position:[-54,18,-124],rotation:[.06,.24,-.22],scale:[195,130,1],seed:1.3,opacity:.36,primary:A.nebulaVioletDeep,secondary:A.nebulaIndigo,highlight:A.nebulaVioletSoft},{position:[58,-22,-128],rotation:[-.08,-.22,.3],scale:[205,135,1],seed:4.7,opacity:.34,primary:A.nebulaIndigo,secondary:A.nebulaVioletDeep,highlight:A.nebulaCyanWhisper},{position:[-46,-28,-108],rotation:[.1,.14,-.15],scale:[170,115,1],seed:8.2,opacity:.28,primary:A.nebulaVioletDeep,secondary:A.nebulaVioletSoft,highlight:A.nebulaCyanWhisper},{position:[52,24,-112],rotation:[.14,-.24,.14],scale:[175,118,1],seed:12.6,opacity:.28,primary:A.nebulaVioletDeep,secondary:A.nebulaIndigo,highlight:A.nebulaVioletSoft},{position:[-102,-8,-18],rotation:[.05,Math.PI*.44,.2],scale:[155,105,1],seed:16.9,opacity:.24,primary:A.nebulaIndigo,secondary:A.nebulaVioletDeep,highlight:A.nebulaVioletSoft},{position:[104,12,-20],rotation:[-.08,-Math.PI*.46,-.18],scale:[155,105,1],seed:21.4,opacity:.24,primary:A.nebulaVioletDeep,secondary:A.nebulaIndigo,highlight:A.nebulaCyanWhisper},{position:[0,-14,112],rotation:[.12,Math.PI,.24],scale:[185,115,1],seed:27.1,opacity:.26,primary:A.nebulaIndigo,secondary:A.nebulaVioletDeep,highlight:A.nebulaVioletSoft}];function z({config:e,octaves:t}){let n=T.useRef(null),r=T.useMemo(()=>({uTime:{value:0},uSeed:{value:e.seed},uOpacity:{value:e.opacity},uOctaves:{value:t},uColorPrimary:{value:new v(e.primary)},uColorSecondary:{value:new v(e.secondary)},uColorHighlight:{value:new v(e.highlight)}}),[e,t]);return l((e,r)=>{n.current&&(n.current.uniforms.uTime.value+=Math.min(r,.05),n.current.uniforms.uOctaves.value=t)}),E.jsxs(`mesh`,{position:e.position,rotation:e.rotation,scale:e.scale,renderOrder:-5,children:[E.jsx(`planeGeometry`,{args:[1,1,1,1]}),E.jsx(`shaderMaterial`,{ref:n,vertexShader:`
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
`,fragmentShader:`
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
`,uniforms:r,transparent:!0,depthWrite:!1,side:2,blending:2})]})}function B({quality:e}){let t=T.useMemo(()=>R.slice(0,e.nebulaCount),[e.nebulaCount]);return E.jsx(`group`,{name:`nebula-field`,children:t.map(t=>E.jsx(z,{config:t,octaves:e.nebulaOctaves},t.seed))})}function ee({quality:e}){let t=T.useRef(null),n=T.useRef(null),r=T.useMemo(()=>new p,[]),i=T.useMemo(()=>({uTime:{value:0},uScale:{value:j.scale},uDiskInner:{value:j.diskInnerRs},uDiskOuter:{value:j.diskOuterRs},uDiskHeight:{value:j.diskHeightRs},uSpinSpeed:{value:j.spinSpeed},uMaxSteps:{value:e.blackHoleSteps},uDetailTier:{value:+(e.tier===`high`)},uModelMatrix:{value:new p},uInvModelMatrix:{value:new p},uColorCore:{value:new v(A.blackHoleCore)},uColorGold:{value:new v(A.blackHoleGold)},uColorAmber:{value:new v(A.blackHoleAmber)},uColorBronze:{value:new v(A.blackHoleBronze)},uColorViolet:{value:new v(A.blackHoleVioletEdge)},uSpaceVoid:{value:new v(A.spaceVoid)},uSpaceGalactic:{value:new v(A.spaceGalacticBand)},uSpaceViolet:{value:new v(A.spaceVioletTint)}}),[]);l((i,a)=>{let o=Math.min(a,.05),s=t.current,c=n.current;if(!s||!c)return;c.uniforms.uTime.value+=o,c.uniforms.uMaxSteps.value=e.blackHoleSteps,c.uniforms.uDetailTier.value=+(e.tier===`high`);let l=i.clock.elapsedTime;s.rotation.x=j.rotation[0]+Math.sin(l*.11)*.015,s.rotation.z=j.rotation[2]+Math.cos(l*.08)*.012,s.updateMatrixWorld(),c.uniforms.uModelMatrix.value.copy(s.matrixWorld),r.copy(s.matrixWorld).invert(),c.uniforms.uInvModelMatrix.value.copy(r)});let a=j.diskOuterRs*j.scale*1.22;return E.jsxs(`mesh`,{ref:t,name:`gargantua-black-hole`,position:j.position,rotation:j.rotation,renderOrder:0,frustumCulled:!1,children:[E.jsx(`sphereGeometry`,{args:[a,40,32]}),E.jsx(`shaderMaterial`,{ref:n,vertexShader:`
  varying vec3 vWorldPos;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,fragmentShader:`
  precision highp float;

  uniform float uTime;
  uniform float uScale;         // World units per Schwarzschild radius (R_s = 1.0 in local units)
  uniform float uDiskInner;     // ISCO inner radius in R_s units (~2.55)
  uniform float uDiskOuter;     // Outer disk radius in R_s units (~12.6)
  uniform float uDiskHeight;    // Volumetric vertical corona scale height in R_s units
  uniform float uSpinSpeed;
  uniform int uMaxSteps;
  uniform float uDetailTier;    // 1.0 = desktop high tier, 0.0 = mobile optimized tier
  uniform mat4 uModelMatrix;    // Transforms BlackHole local space -> world space
  uniform mat4 uInvModelMatrix; // Transforms world space -> BlackHole local space

  uniform vec3 uColorCore;      // Incandescent creamy ivory-white
  uniform vec3 uColorGold;      // Pale champagne peach-gold
  uniform vec3 uColorAmber;     // Warm honey-amber
  uniform vec3 uColorBronze;    // Deep smoky bronze-rust
  uniform vec3 uColorViolet;    // Subtle cosmic violet outer whisper

  uniform vec3 uSpaceVoid;      // Deep blue-black cosmic void
  uniform vec3 uSpaceGalactic;  // Galactic dust band tint
  uniform vec3 uSpaceViolet;    // Deep violet pocket tint

  varying vec3 vWorldPos;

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

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 3; i++) {
      v += a * noise3D(p);
      p = p * 2.05 + vec3(7.3, 11.1, 5.9);
      a *= 0.49;
    }
    return v;
  }

  vec2 rotate2D(vec2 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c) * p;
  }

  // Calibrated 70mm IMAX Blackbody Color Curve mapped to observed temperature T in [0, 1.4]
  vec3 blackbodyColor(float T) {
    vec3 deepEmber = uColorBronze * 0.46 + uColorViolet * 0.22;
    vec3 col = mix(deepEmber, uColorBronze, smoothstep(0.02, 0.22, T));
    col = mix(col, uColorAmber, smoothstep(0.18, 0.48, T));
    col = mix(col, uColorGold, smoothstep(0.42, 0.76, T));
    col = mix(col, uColorCore, smoothstep(0.68, 1.08, T));
    return col;
  }

  // Fast gravitationally lensed stars & ISCO-gap bent galactic glow along escaped world ray
  vec3 sampleLensedCosmos(vec3 worldDir, float b, float bCrit, float lensSkyAlpha, bool highDetail, out float starSpark) {
    vec3 sky = uSpaceVoid;
    // Only evaluate galactic dust noise inside the narrow dark ISCO gap (< 3% of screen pixels)
    if (lensSkyAlpha > 0.01) {
      vec3 galacticNormal = normalize(vec3(0.32, 0.84, 0.43));
      float bandDist = abs(dot(worldDir, galacticNormal));
      float bandMask = exp(-bandDist * bandDist * 6.8);
      float dust = noise3D(worldDir * 3.4 + vec3(1.7, -0.9, 2.3));
      sky += uSpaceGalactic * (bandMask * smoothstep(0.28, 0.82, dust) * 0.95);
      sky += uSpaceViolet * ( dust * 0.24 );
    }

    starSpark = 0.0;
    vec3 stars = vec3(0.0);

    vec3 p1 = worldDir * 118.0;
    vec3 c1 = floor(p1);
    float r1 = hash31(c1);
    if (r1 > 0.985) {
      vec3 o1 = (vec3(hash31(c1 + 1.7), hash31(c1 + 3.1), hash31(c1 + 5.9)) - 0.5) * 0.56;
      float d1 = length(fract(p1) - 0.5 - o1);
      float s1 = exp(-d1 * d1 * 38.0) * smoothstep(0.985, 1.0, r1);
      vec3 t1 = mix(vec3(0.74, 0.86, 1.0), vec3(1.0, 0.90, 0.74), hash31(c1 + 9.2));
      float mag = 1.0 + 1.35 * exp(-max(0.0, b - bCrit) * 0.65);
      stars += t1 * s1 * 1.45 * mag;
      starSpark += s1;
    }

    if (highDetail) {
      vec3 p2 = worldDir * 208.0 + vec3(17.3, 9.1, 31.7);
      vec3 c2 = floor(p2);
      float r2 = hash31(c2);
      if (r2 > 0.989) {
        vec3 o2 = (vec3(hash31(c2 + 2.3), hash31(c2 + 4.7), hash31(c2 + 8.1)) - 0.5) * 0.54;
        float d2 = length(fract(p2) - 0.5 - o2);
        float s2 = exp(-d2 * d2 * 44.0) * smoothstep(0.989, 1.0, r2);
        vec3 t2 = mix(vec3(0.80, 0.88, 1.0), vec3(0.96, 0.84, 1.0), hash31(c2 + 6.4));
        stars += t2 * s2 * 1.05;
        starSpark += s2 * 0.7;
      }
    }

    return sky + stars;
  }

  // Analytic 3D Volumetric Slab Accretion Disk (SIMD-friendly: zero fwidth inside loop!)
  // Returns vec4(premultipliedStepRGB, stepOpacity)
  vec4 sampleAccretionDisk3D(vec3 hitP, float r, vec3 rdInit, vec3 rayDirLocal, int crossingIdx, bool highDetail) {
    float rNorm = clamp((r - uDiskInner) / (uDiskOuter - uDiskInner), 0.0, 1.0);
    vec3 rdNorm = normalize(rayDirLocal);

    // Smooth analytical lensing-compression filter: 1.0 on foreground sweep, 0.0 on compressed bent arches
    float rayBend = clamp(1.0 - dot(rdInit, rdNorm), 0.0, 1.0);
    float fineDetailWeight = (crossingIdx == 0)
      ? (1.0 - smoothstep(0.035, 0.19, rayBend))
      : 0.0;

    // Crisp luminous ISCO inner rim + long fibrous outer taper
    float innerEdge = smoothstep(uDiskInner, uDiskInner + 0.28, r);
    float outerEdge = pow(smoothstep(1.0, 0.015, rNorm), 1.54);
    float radialEnv = innerEdge * outerEdge;

    vec2 unitXZ = hitP.xz / max(r, 0.0001);

    // Differential Keplerian orbital shear (plasma orbits toward +Z camera on LEFT side x < 0)
    float omegaFast = uSpinSpeed / pow(rNorm + 0.14, 1.26);
    float omegaSlow = uSpinSpeed * 0.56 / pow(rNorm + 0.28, 1.03);

    float twistA = -(uTime * omegaFast + 5.2 * pow(1.0 - rNorm, 1.45));
    float twistB = -(uTime * omegaSlow + 2.9 * pow(1.0 - rNorm, 1.15));

    vec2 rotA = rotate2D(unitXZ, twistA);
    vec2 rotB = rotate2D(unitXZ, twistB);

    // 1. Core 6-noise sheared plasma turbulence (matches Stage 4's high FPS budget!)
    float macroStreams = fbm3(vec3(rotA * 2.2, rNorm * 11.5));
    vec2 warpedRot = rotB * 4.2 + vec2(macroStreams * 0.52, -macroStreams * 0.30);
    float midStreams = fbm3(vec3(warpedRot, rNorm * 20.5));

    // 2. Foreground-only ridged MHD shock filaments + 3D upper-slab vertical parallax (skipped on compressed arches!)
    float fineShocks = 0.0;
    float upperParallax = midStreams;
    if (fineDetailWeight > 0.02 && highDetail) {
      float ridgeRaw = 1.0 - abs(noise3D(vec3(warpedRot * 1.85, rNorm * 32.0)) * 2.0 - 1.0);
      fineShocks = ridgeRaw * ridgeRaw * fineDetailWeight;

      float slabH = uDiskHeight * (0.24 + 0.85 * rNorm);
      float raySlope = clamp(1.0 / max(abs(rdNorm.y), 0.20), 1.0, 3.8);
      vec3 upperP = hitP - rdNorm * (slabH * raySlope * 0.52);
      float upperRNorm = clamp((length(upperP.xz) - uDiskInner) / (uDiskOuter - uDiskInner), 0.0, 1.0);
      vec2 upperRot = rotate2D(normalize(upperP.xz + 1e-5), -(uTime * omegaSlow + 2.9 * pow(1.0 - upperRNorm, 1.15)));
      upperParallax = noise3D(vec3(upperRot * 3.5, upperRNorm * 14.5 + 2.3));
    }

    float streamMix = macroStreams * 0.46 + midStreams * 0.38 + upperParallax * 0.16;
    streamMix = mix(streamMix, streamMix * 0.82 + fineShocks * 0.24, fineDetailWeight);
    float plasmaLanes = smoothstep(0.15, 0.86, streamMix);
    float hotFilaments = pow(clamp(midStreams * 0.66 + fineShocks * 0.44, 0.0, 1.0), 2.0) * (1.0 - rNorm * 0.45);

    // 3. Physically coupled dark self-occluding dust veins sitting in the cooler magnetic troughs
    float troughField = 1.0 - (midStreams * 0.62 + macroStreams * 0.38);
    float darkVeins = smoothstep(0.54, 0.82, troughField)
      * smoothstep(0.14, 0.44, rNorm)
      * (0.42 + 0.58 * fineDetailWeight);

    // 4. Exact Relativistic Doppler & Gravitational Redshift g-factor
    vec3 velTangent = normalize(vec3(unitXZ.y, 0.0, -unitXZ.x));
    float cosTheta = dot(velTangent, -rdNorm);

    float beta = clamp(1.0 / sqrt(max(2.0 * r - 1.0, 1.18)), 0.0, 0.68);
    float gamma = inversesqrt(1.0 - beta * beta);
    float gravLapse = sqrt(clamp(1.0 - 1.0 / max(r, 1.05), 0.14, 1.0));
    float gFactor = clamp(gravLapse / (gamma * (1.0 - beta * cosTheta * 0.54)), 0.62, 1.46);

    // 5. Novikov–Thorne radial temperature + blazing creamy-ivory inner arch core
    float innerBlaze = exp(-rNorm * 6.4);
    float baseTemp = pow(1.0 - rNorm, 0.76) * (0.72 + 0.38 * plasmaLanes) + innerBlaze * 0.52;
    baseTemp += hotFilaments * 0.28 - darkVeins * 0.24;
    float observedTemp = clamp(baseTemp * pow(gFactor, 0.82), 0.04, 1.35);

    vec3 col = blackbodyColor(observedTemp);
    col = mix(col, uColorViolet, smoothstep(0.80, 1.0, rNorm) * 0.36);

    // 6. Beer–Lambert volumetric slant optical depth & dust self-occlusion
    float slant = clamp(1.0 / (abs(rdNorm.y) + 0.28), 0.90, 2.05);
    float orderAtten = (crossingIdx == 0) ? 1.0 : (crossingIdx == 1 ? 0.93 : 0.66);

    float opticalTau = radialEnv * (0.36 + 1.25 * plasmaLanes + darkVeins * 0.62 + innerBlaze * 0.95) * slant;
    float opacity = clamp((1.0 - exp(-opticalTau * 1.18)) * orderAtten, 0.0, 0.992);

    float dustOcclusion = 1.0 - darkVeins * 0.56;
    float bolometricBoost = pow(gFactor, 1.95);
    float radiance = (0.98 + innerBlaze * 1.78 + hotFilaments * 0.72) * bolometricBoost * dustOcclusion;

    return vec4(col * radiance * opacity, opacity);
  }

  void main() {
    vec3 ro = (uInvModelMatrix * vec4(cameraPosition, 1.0)).xyz / uScale;
    vec3 wp = (uInvModelMatrix * vec4(vWorldPos, 1.0)).xyz / uScale;
    vec3 rd = normalize(wp - ro);

    float maxTraceR = uDiskOuter * 1.16;

    vec3 roCrossRd = cross(ro, rd);
    float bSq = dot(roCrossRd, roCrossRd);
    float b = sqrt(bSq);
    if (b > maxTraceR) discard;

    // Uniform-control-flow screen-space derivative for crisp anti-aliasing
    float aaB = clamp(fwidth(b), 0.012, 0.095);
    float bCrit = 2.598076;
    bool highDetail = uDetailTier > 0.5;

    float roDotRd = dot(ro, rd);
    float roSq = dot(ro, ro);
    float disc = roDotRd * roDotRd - (roSq - maxTraceR * maxTraceR);
    if (disc < 0.0) discard;
    float tStart = max(0.0, -roDotRd - sqrt(disc));

    float jitterScale = 0.28 * smoothstep(0.05, 0.32, abs(b - bCrit));
    float jitter = (ign(gl_FragCoord.xy) - 0.5) * jitterScale;
    vec3 pos = ro + rd * max(0.0, tStart + jitter);
    vec3 vel = rd;

    vec3 hVec = cross(pos, vel);
    float h2 = dot(hVec, hVec);

    vec3 accumColor = vec3(0.0);
    float transmittance = 1.0;
    bool hitHorizon = false;
    int crossings = 0;
    int planeCrossings = 0;
    float minR = 1e6;
    float closestAnyY = 1e6;
    float minFrontEqY = 1e6;

    // Pure-ALU Adaptive Symplectic Null-Geodesic Integration
    for (int i = 0; i < 64; i++) {
      if (i >= uMaxSteps) break;

      float r2 = dot(pos, pos);
      float r = sqrt(r2);
      minR = min(minR, r);

      float absY = abs(pos.y);
      closestAnyY = min(closestAnyY, absY);
      if (pos.z > 0.25) {
        minFrontEqY = min(minFrontEqY, absY);
      }

      if (r <= 1.015) {
        hitHorizon = true;
        break;
      }

      if (r > maxTraceR * 1.03 && dot(pos, vel) > 0.0) {
        break;
      }

      // Curvature-adaptive step: fine near photon sphere, swift across outer space (no equatorial baby-step stall!)
      float dt = clamp((r - 0.64) * 0.225, 0.08, 1.16);

      vec3 prevPos = pos;

      vec3 acc = -1.5 * h2 * pos / (r2 * r2 * r);
      vel += acc * dt;
      pos += vel * dt;

      // Exact equatorial plane crossing (y = 0)
      if (prevPos.y * pos.y <= 0.0 && (abs(prevPos.y) + abs(pos.y)) > 0.0) {
        float frac = abs(prevPos.y) / (abs(prevPos.y) + abs(pos.y) + 1e-6);
        vec3 hitP = mix(prevPos, pos, frac);
        float hitR = length(hitP.xz);

        if (hitR >= uDiskInner && hitR <= uDiskOuter) {
          // Rays that already plunged through the empty ISCO hole (planeCrossings >= 1, minR < 2.35)
          // near bCrit belong to the analytical anti-aliased n>=1 Photon Ring, preventing finite-step ISCO spikes!
          float subRingStability = (planeCrossings >= 1 && minR < 2.38)
            ? smoothstep(bCrit + 0.06, bCrit + 0.36, b)
            : 1.0;

          if (subRingStability > 0.01) {
            vec4 diskSample = sampleAccretionDisk3D(hitP, hitR, rd, vel, crossings, highDetail);
            accumColor += transmittance * diskSample.rgb * subRingStability;
            transmittance *= (1.0 - diskSample.a * subRingStability);
          }
          crossings++;
          if (transmittance < 0.018) break;
        }
        planeCrossings++;
      }
    }

    // Analytical anti-aliased Event Horizon silhouette
    float analyticalHorizon = smoothstep(bCrit + aaB * 1.2, bCrit - aaB * 1.2, b);
    float horizonMask = hitHorizon ? 1.0 : analyticalHorizon;

    // Screen-Space Anti-Aliased Dual Photon Ring (n = ∞ critical curve + n = 1 Doppler-asymmetric sub-ring)
    vec3 diskSpinAxis = vec3(0.0, 1.0, 0.0);
    vec3 approachAxis = normalize(cross(-rd, diskSpinAxis)); // points toward -X (left approaching side)
    vec3 radialScreen = normalize(length(roCrossRd) < 1e-5 ? vec3(1.0, 0.0, 0.0) : cross(rd, roCrossRd));
    float leftSide = clamp(dot(radialScreen, approachAxis), -1.0, 1.0);
    float ringDoppler = clamp(1.0 + leftSide * 0.44, 0.50, 1.46);

    float ringSigma = max(0.034, aaB * 1.18);
    float photonDist = abs(b - bCrit);
    float primaryPhotonRing = exp(-pow(photonDist / ringSigma, 2.0)) * (1.30 * clamp(0.042 / ringSigma, 0.68, 1.08));

    float subRingSigma = max(0.085, aaB * 1.6);
    float secondarySubRing = exp(-pow((b - (bCrit + 0.105)) / subRingSigma, 2.0))
      * 0.28
      * smoothstep(bCrit - aaB, bCrit + aaB * 1.5, b)
      * clamp(0.76 + leftSide * 0.52, 0.30, 1.34);

    // Smoothly taper the photon ring right as it dives behind the front equatorial disk plane
    float frontEquatorialMask = smoothstep(0.03, 0.26, minFrontEqY);
    vec3 photonCol = mix(uColorGold, uColorCore, clamp(0.80 + leftSide * 0.18, 0.58, 0.98))
      * (primaryPhotonRing + secondarySubRing)
      * ringDoppler
      * frontEquatorialMask;

    accumColor += pow(transmittance, 2.4) * photonCol;

    // Continuous World-Space Gravitational Lensing of Background Sky & Einstein-Ring Stars
    float lensSkyAlpha = 0.0;
    if (horizonMask < 0.99 && transmittance > 0.02 && b < 8.4) {
      mat3 localToWorld = mat3(uModelMatrix);
      vec3 escapedWorldDir = normalize(localToWorld * normalize(vel));
      vec3 straightWorldDir = normalize(vWorldPos - cameraPosition);
      float deflection = clamp(1.0 - dot(straightWorldDir, escapedWorldDir), 0.0, 2.0);

      lensSkyAlpha = (1.0 - horizonMask)
        * smoothstep(4.10, bCrit + 0.18, b)
        * smoothstep(bCrit - aaB, bCrit + aaB * 1.4, b)
        * 0.88;

      float starSpark = 0.0;
      vec3 lensedCosmos = sampleLensedCosmos(escapedWorldDir, b, bCrit, lensSkyAlpha, highDetail, starSpark);

      float einsteinStarWeight = (1.0 - horizonMask)
        * smoothstep(8.4, 3.1, b)
        * smoothstep(0.005, 0.11, deflection);

      vec3 lensedContrib = mix(lensedCosmos - uSpaceVoid, lensedCosmos, lensSkyAlpha);
      accumColor += transmittance * lensedContrib * max(lensSkyAlpha, einsteinStarWeight * clamp(starSpark * 2.2, 0.0, 1.0));
    }

    // Restrained 70mm IMAX Optical Glare & Pure Obsidian Event Horizon Interior
    float coreProximity = exp(-max(0.0, b - bCrit * 0.85) * 0.25);
    float shadowVeil = mix(
      0.030 * exp(-max(0.0, b - bCrit) * 0.50),
      0.002 + 0.008 * exp(-pow((bCrit - b) / 0.82, 2.0)),
      horizonMask
    );
    vec3 veilTint = mix(vec3(0.07, 0.12, 0.23), uColorGold, 0.22);
    accumColor += veilTint * shadowVeil * (0.40 + 0.60 * transmittance);

    float equatorHaze = exp(-closestAnyY * 0.85) * coreProximity * 0.078;
    accumColor += mix(uColorAmber, uColorGold, 0.58) * equatorHaze * (0.32 + 0.68 * transmittance);

    // Premultiplied Alpha Compositing
    float outerFade = smoothstep(maxTraceR, maxTraceR * 0.82, b);
    accumColor *= outerFade;

    float diskAndLensAlpha = clamp((1.0 - transmittance * (1.0 - lensSkyAlpha)) * outerFade, 0.0, 0.99);
    float outAlpha = max(horizonMask, diskAndLensAlpha);

    if (outAlpha < 0.002 && max(accumColor.r, max(accumColor.g, accumColor.b)) < 0.002) {
      discard;
    }

    gl_FragColor = vec4(accumColor, outAlpha);
  }
`,uniforms:i,side:1,transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205})]})}var V={title:`Nuestro pequeño universo`,subtitle:`Sistema binario · Coordenadas de espacio profundo`,hint:`Toca una estrella · Arrastra para explorar el cosmos`,focusHint:`Arrastra para orbitar · Esc o espacio vacío para volver`,mergingHint:`Sus órbitas se acercan cada vez más…`,amorHint:`De dos estrellas nació una nueva luz`},H={warm:{id:`warm`,shortName:`Alesita`,focusLabel:`Estrella roja`,name:`Alesita`,classification:`Estrella cálida · Corazón carmesí`,tagline:`La belleza está en la imperfección`,description:`Alesita es una chica callada, cálida, cariñosa, con un corazón enorme, tiene unos ojos preciosos y unos cachetitos que vuelven loco a Carlos, también tiene puntos débiles, no sabe muy bien cómo expresar sus sentimientos, y tal vez no es la persona que mejor sepa consolar, pero la belleza está en la imperfección, y ella, es bella tal y como es.`,visual:{radius:1.18,coreColor:`#fff0dc`,surfaceColor:`#e85234`,rimColor:`#8c1414`,coronaColor:`#ff7a52`,lightColor:`#ffa380`,lightIntensity:16},metrics:[{label:`Esencia`,value:`Cálida`},{label:`Brillo`,value:`Inmenso`},{label:`Órbita`,value:`Eterna`}]},cool:{id:`cool`,shortName:`Carlitos`,focusLabel:`Estrella azul`,name:`Carlitos`,classification:`Estrella azul · Tipo espectral B8`,tagline:`En la imperfección está la belleza`,description:`Carlos es un chico muy alegre, divertido, cariñoso, y muy comprensivo, ama con toda su alma a Alesita y está decidido a lo que quiere con ella, también tiene defectos, suele ser distraído, actúa sin pensar y también es un poco inseguro, pero en la imperfección está la belleza y bello es lo que estamos por ver.`,visual:{radius:1.04,coreColor:`#e6f5ff`,surfaceColor:`#4c9eff`,rimColor:`#1b45b8`,coronaColor:`#7bc0ff`,lightColor:`#9ecbff`,lightIntensity:14},metrics:[{label:`Esencia`,value:`Alegre`},{label:`Decisión`,value:`Total`},{label:`Órbita`,value:`Contigo`}]}},U={id:`amor`,shortName:`AMOR`,focusLabel:`Fusión estelar`,name:`AMOR`,classification:`Fusión estelar · Alesita & Carlitos`,tagline:`Amor, Amor, Amor`,description:`El amor todo lo puede, el amor todo lo pasa, el amor todo lo perdona, el amor todo lo comprende, el amor todo lo romantiza, el amor es el sentimiento más bonito que puede existir, Amor, Amor, Amor. Amor es lo que siente Carlos por Ale y Ale por Carlos.`,visual:{radius:1.62,coreColor:`#fff9f2`,surfaceColor:`#f6a3b8`,rimColor:`#6d5ce6`,coronaColor:`#ffd4a3`,lightColor:`#ffe0c7`,lightIntensity:24},metrics:[{label:`Origen`,value:`Dos almas`},{label:`Fuerza`,value:`Infinita`},{label:`Destino`,value:`2027`}]},W={mergeButtonLabel:`Unir sus órbitas`,mergeReadyLabel:`Fusionar a Alesita y Carlitos`,amorContinueLabel:`Continuar`,questionEyebrow:`2027 · Nuestro pequeño universo`,questionTitle:`¿Por un 2027 juntos?`,yesLabel:`Sí`,noLabel:`No`,noNudges:[`La gravedad siempre nos vuelve a juntar…`,`Nuestras órbitas ya están escritas juntas…`,`El universo entero vota por que digas que sí`],poeticLines:[`365 renglones por completar`,`12 nuevos capítulos por escribir`,`1 libro nuevo por crear junto a ti`],finalMessage:`TE AMO ALESITA, SIEMPRE SERÁS MI PRINCESITA`,replayLabel:`Repetir historia`,exploreAmorLabel:`Contemplar AMOR`},G=Object.keys(H);function K(e,t){let n=e+t*Math.sin(e);for(let r=0;r<4;r++){let r=n-t*Math.sin(n)-e,i=1-t*Math.cos(n);n-=r/i}return n}function q(e,t){let n=e+t;return{factorA:t/n,factorB:e/n}}function J(e,t,n,r){let{semiMajorAxis:i,eccentricity:a,massA:o,massB:s}=t,{factorA:c,factorB:l}=q(o,s),u=K(e,a),d=Math.cos(u),f=Math.sin(u),p=Math.sqrt(1-a*a),m=i*(d-a),h=i*p*f;return n.set(m*c,0,h*c),r.set(-m*l,0,-h*l),u}function Y(e,t,n=160){let{semiMajorAxis:r,eccentricity:i,massA:a,massB:o}=e,{factorA:s,factorB:c}=q(a,o),l=t?s:-c,u=Math.sqrt(1-i*i),d=new Float32Array((n+1)*3),f=new Float32Array(n+1);for(let e=0;e<=n;e++){let t=e/n,a=K(t*Math.PI*2,i),o=r*(Math.cos(a)-i),s=r*u*Math.sin(a);d[e*3]=o*l,d[e*3+1]=0,d[e*3+2]=s*l,f[e]=t}return{positions:d,phases:f}}var te=`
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
`,ne=`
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
`,X=`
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
`,Z=`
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
`,Q=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,$=`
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
`,re=T.forwardRef(function({data:e,quality:t,seed:n=1,isSelected:r=!1,isDimmed:i=!1,onSelect:a},o){let s=T.useRef(null),c=T.useRef(null),u=T.useRef(null),d=T.useRef(null),f=T.useRef(null),p=T.useRef(null),h=T.useRef(!1),g=T.useRef(0),_=T.useRef(0),y=T.useRef({x:0,y:0}),b=T.useMemo(()=>new m,[]),{visual:x}=e,S=x.radius,C=t.sphereSegments,w=Math.max(28,Math.floor(C*.72)),D=T.useMemo(()=>({uTime:{value:0},uSeed:{value:n},uPulseAmp:{value:S*.018},uTurbulenceSpeed:{value:e.id===`cool`?1.18:.92},uHoverBoost:{value:0},uColorCore:{value:new v(x.coreColor)},uColorSurface:{value:new v(x.surfaceColor)},uColorRim:{value:new v(x.rimColor)},uColorCorona:{value:new v(x.coronaColor)}}),[e.id,S,n,x]),O=T.useMemo(()=>({uTime:{value:0},uSeed:{value:n},uHoverBoost:{value:0},uColorCore:{value:new v(x.coreColor)},uColorCorona:{value:new v(x.coronaColor)},uColorRim:{value:new v(x.rimColor)}}),[n,x]),k=T.useMemo(()=>({uTime:{value:0},uSeed:{value:n},uHoverBoost:{value:0},uColorCore:{value:new v(x.coreColor)},uColorCorona:{value:new v(x.coronaColor)},uColorRim:{value:new v(x.rimColor)}}),[n,x]);T.useEffect(()=>()=>{h.current&&typeof document<`u`&&(document.body.style.cursor=``)},[]),l((e,t)=>{let n=Math.min(t,.05),a=r?.72:h.current?.92:i?-.28:0;g.current+=(a-g.current)*Math.min(1,n*6);let o=g.current;s.current&&(s.current.uniforms.uTime.value+=n,s.current.uniforms.uHoverBoost.value=o),c.current&&(c.current.uniforms.uTime.value+=n,c.current.uniforms.uHoverBoost.value=o),u.current&&(u.current.uniforms.uTime.value+=n,u.current.uniforms.uHoverBoost.value=o);let l=d.current;l&&l.parent&&(l.parent.getWorldQuaternion(b),l.quaternion.copy(b).invert().multiply(e.camera.quaternion));let m=f.current,v=p.current;if(m&&v&&m.parent){let t=h.current&&!r?.42:r?.24:0;if(_.current+=(t-_.current)*Math.min(1,n*7.5),v.opacity=_.current,m.visible=_.current>.01,m.visible){m.quaternion.copy(b).invert().multiply(e.camera.quaternion);let t=1+Math.sin(e.clock.elapsedTime*2.2)*.025;m.scale.setScalar(t)}}});let A=e=>{e.stopPropagation(),h.current=!0,typeof document<`u`&&(document.body.style.cursor=`pointer`)},j=e=>{e.stopPropagation(),h.current=!1,typeof document<`u`&&(document.body.style.cursor=``)},M=e=>{y.current.x=e.clientX,y.current.y=e.clientY},N=t=>{t.stopPropagation();let n=t.clientX-y.current.x,r=t.clientY-y.current.y;Math.hypot(n,r)>6||a&&a(e.id)},P=S*9.2;return E.jsxs(`group`,{ref:o,name:`star-${e.id}`,children:[E.jsx(`pointLight`,{color:x.lightColor,intensity:x.lightIntensity,distance:36,decay:1.85}),E.jsxs(`mesh`,{renderOrder:10,children:[E.jsx(`sphereGeometry`,{args:[S,C,C]}),E.jsx(`shaderMaterial`,{ref:s,vertexShader:te,fragmentShader:ne,uniforms:D,toneMapped:!0})]}),E.jsxs(`mesh`,{renderOrder:12,children:[E.jsx(`sphereGeometry`,{args:[S*1.15,w,w]}),E.jsx(`shaderMaterial`,{ref:c,vertexShader:X,fragmentShader:Z,uniforms:O,transparent:!0,depthWrite:!1,side:0,blending:2})]}),E.jsxs(`mesh`,{ref:d,renderOrder:14,frustumCulled:!1,children:[E.jsx(`planeGeometry`,{args:[P,P]}),E.jsx(`shaderMaterial`,{ref:u,vertexShader:Q,fragmentShader:$,uniforms:k,transparent:!0,depthWrite:!1,blending:2})]}),E.jsxs(`mesh`,{ref:f,renderOrder:15,visible:!1,children:[E.jsx(`ringGeometry`,{args:[S*1.48,S*1.535,64]}),E.jsx(`meshBasicMaterial`,{ref:p,color:x.coronaColor,transparent:!0,opacity:0,depthWrite:!1,blending:2})]}),E.jsxs(`mesh`,{name:`star-hitbox-${e.id}`,userData:{starId:e.id},onPointerOver:A,onPointerOut:j,onPointerDown:M,onClick:N,children:[E.jsx(`sphereGeometry`,{args:[S*2.05,16,12]}),E.jsx(`meshBasicMaterial`,{transparent:!0,opacity:0,depthWrite:!1})]})]})}),ie=`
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
`,ae=`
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
`,oe=T.forwardRef(function({quality:e,visible:t=!1,celebration:n=!1,onSelect:r},i){let a=T.useRef(null),o=T.useRef(null),s=T.useRef(null),c=T.useRef(null),u=T.useRef(null),d=T.useRef(null),f=T.useRef(0),p=T.useRef({x:0,y:0}),h=T.useMemo(()=>new m,[]),{visual:g}=U,_=g.radius,y=e.sphereSegments,b=Math.max(28,Math.floor(y*.72)),x=T.useMemo(()=>({uTime:{value:0},uPulseAmp:{value:_*.022},uCelebration:{value:0},uColorWarm:{value:new v(H.warm.visual.surfaceColor)},uColorCool:{value:new v(H.cool.visual.surfaceColor)},uColorRose:{value:new v(g.surfaceColor)},uColorCore:{value:new v(g.coreColor)}}),[_,g.coreColor,g.surfaceColor]),S=T.useMemo(()=>({uTime:{value:0},uSeed:{value:9.14},uHoverBoost:{value:.35},uColorCore:{value:new v(g.coreColor)},uColorCorona:{value:new v(g.coronaColor)},uColorRim:{value:new v(g.rimColor)}}),[g.coreColor,g.coronaColor,g.rimColor]),C=T.useMemo(()=>({uTime:{value:0},uSeed:{value:7.21},uHoverBoost:{value:.42},uColorCore:{value:new v(g.coreColor)},uColorCorona:{value:new v(g.coronaColor)},uColorRim:{value:new v(g.surfaceColor)}}),[g.coreColor,g.coronaColor,g.surfaceColor]);l((e,r)=>{if(!t)return;let i=Math.min(r,.05);f.current+=(+!!n-f.current)*Math.min(1,i*2.2),a.current&&(a.current.uniforms.uTime.value+=i,a.current.uniforms.uCelebration.value=f.current),o.current&&(o.current.uniforms.uTime.value+=i,o.current.uniforms.uHoverBoost.value=.35+f.current*.45),s.current&&(s.current.uniforms.uTime.value+=i,s.current.uniforms.uHoverBoost.value=.42+f.current*.55);let l=c.current;l&&l.parent&&(l.parent.getWorldQuaternion(h),l.quaternion.copy(h).invert().multiply(e.camera.quaternion)),u.current&&(u.current.rotation.z+=i*.22,u.current.rotation.x=Math.PI*.38+Math.sin(e.clock.elapsedTime*.4)*.08),d.current&&(d.current.rotation.z-=i*.16,d.current.rotation.y=Math.cos(e.clock.elapsedTime*.32)*.14)});let w=e=>{p.current.x=e.clientX,p.current.y=e.clientY},D=e=>{if(e.stopPropagation(),!t)return;let n=e.clientX-p.current.x,i=e.clientY-p.current.y;Math.hypot(n,i)>6||r&&r(`amor`)},O=_*10.6;return E.jsxs(`group`,{ref:i,name:`star-amor`,visible:t,scale:t?1:.001,children:[E.jsx(`pointLight`,{color:g.lightColor,intensity:t?g.lightIntensity:0,distance:48,decay:1.7}),E.jsxs(`mesh`,{renderOrder:11,children:[E.jsx(`sphereGeometry`,{args:[_,y,y]}),E.jsx(`shaderMaterial`,{ref:a,vertexShader:ie,fragmentShader:ae,uniforms:x,toneMapped:!0})]}),E.jsxs(`mesh`,{renderOrder:13,children:[E.jsx(`sphereGeometry`,{args:[_*1.18,b,b]}),E.jsx(`shaderMaterial`,{ref:o,vertexShader:X,fragmentShader:Z,uniforms:S,transparent:!0,depthWrite:!1,side:0,blending:2})]}),E.jsxs(`mesh`,{ref:u,renderOrder:13,children:[E.jsx(`torusGeometry`,{args:[_*1.65,.014,12,96]}),E.jsx(`meshBasicMaterial`,{color:`#ffd6a8`,transparent:!0,opacity:.34,depthWrite:!1,blending:2})]}),E.jsxs(`mesh`,{ref:d,rotation:[Math.PI*.56,.3,0],renderOrder:13,children:[E.jsx(`torusGeometry`,{args:[_*1.92,.011,12,96]}),E.jsx(`meshBasicMaterial`,{color:`#a3cfff`,transparent:!0,opacity:.28,depthWrite:!1,blending:2})]}),E.jsxs(`mesh`,{ref:c,renderOrder:15,frustumCulled:!1,children:[E.jsx(`planeGeometry`,{args:[O,O]}),E.jsx(`shaderMaterial`,{ref:s,vertexShader:Q,fragmentShader:$,uniforms:C,transparent:!0,depthWrite:!1,blending:2})]}),E.jsxs(`mesh`,{name:`star-hitbox-amor`,onPointerDown:w,onClick:D,children:[E.jsx(`sphereGeometry`,{args:[_*1.9,16,12]}),E.jsx(`meshBasicMaterial`,{transparent:!0,opacity:0,depthWrite:!1})]})]})}),se=`
  attribute float aPhase;
  varying float vPhase;

  void main() {
    vPhase = aPhase;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ce=`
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
`;function le({phaseRef:e,orbitScaleRef:t,storyPhase:n}){let r=T.useRef(null),i=T.useRef(null),{lineWarm:a,lineCool:o,matWarm:s,matCool:c,geoWarm:u,geoCool:d}=T.useMemo(()=>{let e=Y(M,!0,180),t=Y(M,!1,180),n=new b;n.setAttribute(`position`,new x(e.positions,3)),n.setAttribute(`aPhase`,new x(e.phases,1));let r=new b;r.setAttribute(`position`,new x(t.positions,3)),r.setAttribute(`aPhase`,new x(t.phases,1));let i=new h({vertexShader:se,fragmentShader:ce,uniforms:{uStarPhase:{value:0},uColor:{value:new v(H.warm.visual.coronaColor)},uBaseOpacity:{value:.085}},transparent:!0,depthWrite:!1,blending:2}),a=new h({vertexShader:se,fragmentShader:ce,uniforms:{uStarPhase:{value:0},uColor:{value:new v(H.cool.visual.coronaColor)},uBaseOpacity:{value:.085}},transparent:!0,depthWrite:!1,blending:2});return{lineWarm:new _(n,i),lineCool:new _(r,a),matWarm:i,matCool:a,geoWarm:n,geoCool:r}},[]);T.useEffect(()=>()=>{u.dispose(),d.dispose(),s.dispose(),c.dispose()},[u,d,s,c]);let f=n!==`exploring`&&n!==`merging`;return l(n=>{if(r.current){let e=t?t.current:1,n=!f&&e>.04;r.current.visible=n,n&&r.current.scale.setScalar(e)}if(f)return;let a=(e.current/(Math.PI*2)%1+1)%1,o=t?t.current:1;s.uniforms.uStarPhase.value=a,c.uniforms.uStarPhase.value=a,s.uniforms.uBaseOpacity.value=.085*o,c.uniforms.uBaseOpacity.value=.085*o,i.current&&(i.current.rotation.z=n.clock.elapsedTime*.12)}),E.jsxs(`group`,{ref:r,name:`orbital-paths`,children:[E.jsx(`primitive`,{object:a,renderOrder:4}),E.jsx(`primitive`,{object:o,renderOrder:4}),E.jsxs(`mesh`,{ref:i,rotation:[-Math.PI/2,0,0],renderOrder:3,children:[E.jsx(`ringGeometry`,{args:[.24,.275,48]}),E.jsx(`meshBasicMaterial`,{color:`#c7d8ff`,transparent:!0,opacity:.14,depthWrite:!1,side:2,blending:2})]})]})}function ue(e){let t=e%0x7fffffff;return t<=0&&(t+=0x7ffffffe),()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function de({phaseRef:e,timeScaleRef:t,orbitScaleRef:n,storyPhase:r,quality:i}){let a=T.useRef(null),o=T.useRef(null),s=T.useRef(null),c=T.useRef(null),u=T.useRef(null),d=T.useRef(null),f=T.useRef(0),p=T.useRef(0),h=T.useMemo(()=>new C,[]),_=T.useMemo(()=>new C,[]),y=T.useMemo(()=>new C,[]),S=T.useMemo(()=>new C,[]),w=T.useMemo(()=>new C(0,1,0),[]),D=T.useMemo(()=>new C,[]),O=T.useMemo(()=>new C,[]),k=T.useMemo(()=>new m,[]),A=T.useMemo(()=>new m,[]),j=T.useMemo(()=>new C,[]),N=T.useRef(null),P=T.useMemo(()=>{let e=i.dustStreamCount,t=ue(88421),n=new Float32Array(e*3),r=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),s=new Float32Array(e),c=new Float32Array(e),l=new Float32Array(e);for(let n=0;n<e;n++)r[n]=t(),a[n]=.07+t()*.13,o[n]=t()<.56?1:-1,s[n]=.1+t()**1.5*.88,c[n]=.65+t()**2.8*1.7,l[n]=t()*Math.PI*2;let u=new b;return u.setAttribute(`position`,new x(n,3)),u.setAttribute(`aSeed`,new x(r,1)),u.setAttribute(`aSpeed`,new x(a,1)),u.setAttribute(`aDirection`,new x(o,1)),u.setAttribute(`aRadialOffset`,new x(s,1)),u.setAttribute(`aSize`,new x(c,1)),u.setAttribute(`aAngleOffset`,new x(l,1)),u.boundingSphere=new g(new C(0,0,0),16),u},[i.dustStreamCount]),F=T.useMemo(()=>{let e=i.ambientDustCount,t=ue(51937),n=new Float32Array(e*3),r=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),s=new Float32Array(e),c=new Float32Array(e),l=new Float32Array(e);for(let n=0;n<e;n++){let e=1.4+t()**.78*8.6;r[n]=e,a[n]=t()*Math.PI*2,o[n]=(t()-.5)*(.9+e*.2),s[n]=.042/(e*.16+.35)**1.05+.011,c[n]=.45+t()**3.2*1.45,l[n]=t()}let u=new b;return u.setAttribute(`position`,new x(n,3)),u.setAttribute(`aRadius`,new x(r,1)),u.setAttribute(`aAngle`,new x(a,1)),u.setAttribute(`aHeight`,new x(o,1)),u.setAttribute(`aSpeed`,new x(s,1)),u.setAttribute(`aSize`,new x(c,1)),u.setAttribute(`aPhase`,new x(l,1)),u.boundingSphere=new g(new C(0,0,0),14),u},[i.ambientDustCount]),I=T.useMemo(()=>{let e=new Float32Array(222),t=new Float32Array(148),n=[];for(let e=0;e<=36;e++){let r=e/36;if(t[e*4]=r,t[e*4+1]=0,t[e*4+2]=r,t[e*4+3]=1,e<36){let t=e*2,r=t+1,i=t+2,a=t+3;n.push(t,i,r,r,i,a)}}let r=new b;return r.setAttribute(`position`,new x(e,3)),r.setAttribute(`uv`,new x(t,2)),r.setIndex(n),r},[]);T.useEffect(()=>(c.current=I,()=>{P.dispose(),F.dispose(),I.dispose()}),[P,F,I]);let L=T.useMemo(()=>typeof window<`u`?Math.min(window.devicePixelRatio||1,1.8):1,[]),R=T.useMemo(()=>({uTime:{value:0},uPixelRatio:{value:L},uPosA:{value:new C},uPosB:{value:new C},uColorWarm:{value:new v(H.warm.visual.surfaceColor)},uColorCool:{value:new v(H.cool.visual.surfaceColor)},uColorBridgeMid:{value:new v(`#c8b6ff`)}}),[L]),z=T.useMemo(()=>({uTime:{value:0},uPixelRatio:{value:L},uPosA:{value:new C},uPosB:{value:new C},uColorWarm:{value:new v(H.warm.visual.coronaColor)},uColorCool:{value:new v(H.cool.visual.coronaColor)},uColorAmbient:{value:new v(`#5a6db3`)}}),[L]),B=T.useMemo(()=>({uTime:{value:0},uColorWarm:{value:new v(H.warm.visual.surfaceColor)},uColorCool:{value:new v(H.cool.visual.surfaceColor)},uColorMid:{value:new v(`#a78bfa`)}}),[]);return l((i,l)=>{let m=Math.min(l,.05),g=t?t.current:1;p.current+=m*(.28+.72*g),f.current+=m*(.35+.65*g),J(e.current,M,h,_);let v=n?n.current:1;h.multiplyScalar(v),_.multiplyScalar(v);let b=(r===`exploring`||r===`merging`)&&v>.08;u.current&&(u.current.visible=b),d.current&&(d.current.visible=b),a.current&&(a.current.uniforms.uTime.value=p.current,a.current.uniforms.uPosA.value.copy(h),a.current.uniforms.uPosB.value.copy(_)),o.current&&(o.current.uniforms.uTime.value=p.current,o.current.uniforms.uPosA.value.copy(h),o.current.uniforms.uPosB.value.copy(_)),s.current&&(s.current.uniforms.uTime.value=f.current);let x=c.current,C=N.current;if(b&&x&&C&&C.parent){C.parent.getWorldQuaternion(k),A.copy(k).invert(),j.subVectors(i.camera.position,C.parent.position).applyQuaternion(A).normalize(),y.subVectors(_,h);let e=Math.max(y.length(),.001);y.divideScalar(e),S.crossVectors(y,w).normalize(),O.crossVectors(y,j).normalize();let t=x.getAttribute(`position`),n=t.array;for(let e=0;e<=36;e++){let t=e/36,r=.14+t*.72,i=(Math.sin(t*Math.PI*2)*.62+Math.sin(t*Math.PI)*.22)*v,a=(.16+.42*Math.sin(t*Math.PI))*.66*Math.max(.45,v);D.lerpVectors(h,_,r),D.addScaledVector(S,i);let o=e*6;n[o]=D.x-O.x*a,n[o+1]=D.y-O.y*a,n[o+2]=D.z-O.z*a,n[o+3]=D.x+O.x*a,n[o+4]=D.y+O.y*a,n[o+5]=D.z+O.z*a}t.needsUpdate=!0}}),E.jsxs(`group`,{name:`gravitational-dust-system`,ref:N,children:[E.jsx(`mesh`,{ref:u,geometry:I,renderOrder:7,frustumCulled:!1,children:E.jsx(`shaderMaterial`,{ref:s,vertexShader:`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,fragmentShader:`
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
`,uniforms:B,transparent:!0,depthWrite:!1,side:2,blending:2})}),E.jsx(`points`,{ref:d,geometry:P,renderOrder:9,frustumCulled:!1,children:E.jsx(`shaderMaterial`,{ref:a,vertexShader:`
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
`,fragmentShader:`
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
`,uniforms:R,transparent:!0,depthWrite:!1,blending:2})}),E.jsx(`points`,{geometry:F,renderOrder:6,frustumCulled:!1,children:E.jsx(`shaderMaterial`,{ref:o,vertexShader:`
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
`,fragmentShader:`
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
`,uniforms:z,transparent:!0,depthWrite:!1,blending:2})})]})}var et=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function tt({storyPhase:e,mergerProgressRef:t,quality:n}){let r=T.useRef(null),i=T.useRef(null),a=T.useRef(null),o=T.useRef(null),s=T.useRef(-1),c=T.useRef(-1),u=T.useRef(e),d=T.useRef(!1),f=T.useMemo(()=>new m,[]),p=n.tier===`high`?460:220,h=T.useMemo(()=>{let e=function(e){let t=e%0x7fffffff;return t<=0&&(t+=0x7ffffffe),()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}(202701),t=new Float32Array(p*3),n=new Float32Array(p*3),r=new Float32Array(p),i=new Float32Array(p),a=new Float32Array(p),o=new Float32Array(p);for(let t=0;t<p;t++){let s=e(),c=e(),l=2*Math.PI*s,u=(2*c-1)*(e()<.55?.45:1),d=Math.sqrt(Math.max(0,1-u*u));n[t*3]=d*Math.cos(l),n[t*3+1]=u,n[t*3+2]=d*Math.sin(l),r[t]=.25+e()**.8*1.15,i[t]=.7+e()**2.4*2.2,a[t]=e(),o[t]=e()}let s=new b;return s.setAttribute(`position`,new x(t,3)),s.setAttribute(`aDir`,new x(n,3)),s.setAttribute(`aSpeed`,new x(r,1)),s.setAttribute(`aSize`,new x(i,1)),s.setAttribute(`aMix`,new x(a,1)),s.setAttribute(`aPhase`,new x(o,1)),s.boundingSphere=new g(new C(0,0,0),26),s},[p]);T.useEffect(()=>()=>h.dispose(),[h]);let _=T.useMemo(()=>typeof window<`u`?Math.min(window.devicePixelRatio||1,1.8):1,[]),y=T.useMemo(()=>({uProgress:{value:1},uOpacity:{value:0},uColorInner:{value:new v(`#78b9ff`)},uColorOuter:{value:new v(`#ff8e66`)}}),[]),S=T.useMemo(()=>({uIntensity:{value:0}}),[]),w=T.useMemo(()=>({uBurstTime:{value:0},uPixelRatio:{value:_},uFade:{value:0}}),[_]);return l((n,l)=>{let p=Math.min(l,.05),m=u.current;if(e===`exploring`&&(d.current=!1,s.current=-1,c.current=-1),e===`merging`&&!d.current&&t.current>=.87&&(d.current=!0,s.current=0,c.current=0),m!==`finale`&&e===`finale`&&(s.current=0,c.current=0),u.current=e,r.current&&(s.current>=0?(s.current+=p*.44,s.current>=1?(s.current=-1,r.current.uniforms.uOpacity.value=0):(r.current.uniforms.uProgress.value=s.current,r.current.uniforms.uOpacity.value=.88)):r.current.uniforms.uOpacity.value=0),i.current){let n=0;if(e===`merging`){let e=t.current;e>.78&&(n=Math.exp(-(((e-.92)/.068)**2))*1.18)}else s.current>=0&&s.current<.35&&(n=Math.sin(s.current/.35*Math.PI)*.52);i.current.uniforms.uIntensity.value=n}let h=a.current;if(h&&h.parent&&(h.parent.getWorldQuaternion(f),h.quaternion.copy(f).invert().multiply(n.camera.quaternion)),o.current){if(c.current>=0){c.current+=p;let t=c.current,n=e===`finale`?Math.max(.28,Math.exp(-t*.12)):Math.exp(-t*.28);o.current.uniforms.uBurstTime.value=t,o.current.uniforms.uFade.value=n}else o.current.uniforms.uFade.value=0}}),E.jsxs(`group`,{name:`merger-vfx`,children:[E.jsxs(`mesh`,{rotation:[-Math.PI/2,0,0],renderOrder:16,frustumCulled:!1,children:[E.jsx(`planeGeometry`,{args:[28,28]}),E.jsx(`shaderMaterial`,{ref:r,vertexShader:et,fragmentShader:`
  precision mediump float;

  uniform float uProgress; // 0..1 expansion wave
  uniform float uOpacity;
  uniform vec3 uColorInner;
  uniform vec3 uColorOuter;

  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ringRadius = mix(0.06, 0.92, uProgress);
    float ringWidth = mix(0.14, 0.045, uProgress);
    float ring = exp(-pow((r - ringRadius) / ringWidth, 2.0));
    float trailing = exp(-max(0.0, ringRadius - r) * 5.2) * step(r, ringRadius) * 0.32;

    vec3 col = mix(uColorInner, uColorOuter, smoothstep(ringRadius - 0.16, ringRadius + 0.08, r));
    col = mix(col, vec3(1.0, 0.98, 0.95), ring * 0.58);

    float fade = (1.0 - uProgress) * smoothstep(0.0, 0.08, uProgress) * uOpacity;
    float alpha = clamp((ring + trailing) * fade, 0.0, 1.0);
    if (alpha < 0.002) discard;

    gl_FragColor = vec4(col * 1.45, alpha);
  }
`,uniforms:y,transparent:!0,depthWrite:!1,side:2,blending:2})]}),E.jsxs(`mesh`,{ref:a,renderOrder:18,frustumCulled:!1,children:[E.jsx(`planeGeometry`,{args:[22,22]}),E.jsx(`shaderMaterial`,{ref:i,vertexShader:et,fragmentShader:`
  precision mediump float;

  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float core = exp(-r * r * 14.0);
    float halo = exp(-r * 3.6) * 0.58;
    float streak = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 2.2) * 0.45;
    float edge = smoothstep(1.0, 0.35, r);

    vec3 col = mix(vec3(1.0, 0.78, 0.68), vec3(1.0, 0.98, 0.94), core);
    float alpha = clamp((core + halo + streak) * edge * uIntensity, 0.0, 1.0);
    if (alpha < 0.002) discard;

    gl_FragColor = vec4(col * 1.65, alpha);
  }
`,uniforms:S,transparent:!0,depthWrite:!1,blending:2})]}),E.jsx(`points`,{geometry:h,renderOrder:17,frustumCulled:!1,children:E.jsx(`shaderMaterial`,{ref:o,vertexShader:`
  attribute vec3 aDir;
  attribute float aSpeed;
  attribute float aSize;
  attribute float aMix;
  attribute float aPhase;

  uniform float uBurstTime;
  uniform float uPixelRatio;
  uniform float uFade;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float t = max(uBurstTime, 0.0);
    // Smooth outward deceleration + gentle orbital swirl
    float dist = aSpeed * (1.0 - exp(-t * 0.95)) * 13.5 + t * aSpeed * 0.55;
    float swirl = t * 0.24 * (0.4 + aMix);
    float cs = cos(swirl);
    float sn = sin(swirl);
    vec3 dir = vec3(
      aDir.x * cs - aDir.z * sn,
      aDir.y,
      aDir.x * sn + aDir.z * cs
    );
    vec3 pos = dir * dist;

    vec3 warm = vec3(1.0, 0.56, 0.36);
    vec3 cool = vec3(0.46, 0.76, 1.0);
    vec3 pearl = vec3(1.0, 0.94, 0.88);
    vec3 baseCol = mix(warm, cool, aMix);
    vColor = mix(baseCol, pearl, exp(-t * 0.8) * 0.55);

    float twinkle = 0.65 + 0.35 * sin(t * 4.2 + aPhase * 28.0);
    float rise = smoothstep(0.0, 0.18, t);
    vAlpha = rise * twinkle * uFade;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp(aSize * uPixelRatio * (140.0 / max(-mvPos.z, 1.0)), 1.2, 12.0);
  }
`,fragmentShader:`
  precision mediump float;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float core = exp(-d * d * 28.0);
    float soft = exp(-d * d * 7.5) * 0.42;
    float alpha = clamp((core + soft) * vAlpha, 0.0, 0.92);

    gl_FragColor = vec4(vColor * (0.95 + core * 0.65), alpha);
  }
`,uniforms:w,transparent:!0,depthWrite:!1,blending:2})})]})}function nt({quality:e}){let t=T.useRef(null),n=T.useRef(null),r=T.useRef(null),i=T.useRef(null),a=T.useRef(M.initialPhase??.52),o=T.useRef(1),s=T.useRef(1),c=T.useRef(!1),u=T.useMemo(()=>new C,[]),d=T.useMemo(()=>new C,[]),f=T.useMemo(()=>new C(0,0,0),[]),{selectedStarId:p,isPaused:m,storyPhase:h,selectStar:g,completeMerger:_,starWorldPositionsRef:v,mergerProgressRef:y}=k();T.useEffect(()=>{h===`exploring`&&(c.current=!1,s.current=1,y.current=0,n.current&&(n.current.visible=!0,n.current.scale.setScalar(1)),r.current&&(r.current.visible=!0,r.current.scale.setScalar(1)),i.current&&(i.current.visible=!1,i.current.scale.setScalar(.001)))},[h,y]),T.useEffect(()=>{J(a.current,M,u,d),n.current&&n.current.position.copy(u),r.current&&r.current.position.copy(d),t.current&&(t.current.updateMatrixWorld(!0),v.current.warm.copy(u).applyMatrix4(t.current.matrixWorld),v.current.cool.copy(d).applyMatrix4(t.current.matrixWorld),v.current.amor.copy(f).applyMatrix4(t.current.matrixWorld))},[u,d,f,v]),l((e,l)=>{let g=Math.min(l,.05),b=Math.PI*2/M.orbitalPeriodSeconds;if(h===`exploring`){s.current=1;let e=m?0:p?M.slowMotionScale:1;o.current+=(e-o.current)*Math.min(1,g*4),a.current=(a.current+g*b*o.current)%(Math.PI*2),J(a.current,M,u,d),n.current&&(n.current.visible=!0,n.current.scale.setScalar(1),n.current.position.copy(u)),r.current&&(r.current.visible=!0,r.current.scale.setScalar(1),r.current.position.copy(d)),i.current&&(i.current.visible=!1)}else if(h===`merging`){let e=Math.min(1,y.current+g/5.8);y.current=e;let t=1+e**2.55*24;o.current=t,a.current=(a.current+g*b*t)%(Math.PI*2);let l=Math.min(1,e/.9),f=(1-l*l)**1.15;s.current=f,J(a.current,M,u,d),u.multiplyScalar(f),d.multiplyScalar(f);let p=e<.94,m=e<.82?1+e*.14:Math.max(.001,(1-(e-.82)/.12)*1.12);if(n.current&&(n.current.visible=p,n.current.position.copy(u),n.current.scale.setScalar(m)),r.current&&(r.current.visible=p,r.current.position.copy(d),r.current.scale.setScalar(m)),i.current){let t=e>=.87;if(i.current.visible=t,t){let t=1-(1-Math.min(1,(e-.87)/.13))**3;i.current.scale.setScalar(Math.max(.01,t))}}e>=1&&!c.current&&(c.current=!0,_())}else s.current=0,o.current=.35,n.current&&(n.current.visible=!1),r.current&&(r.current.visible=!1),i.current&&(i.current.visible=!0,i.current.scale.setScalar(1));t.current&&(v.current.warm.copy(u).applyMatrix4(t.current.matrixWorld),v.current.cool.copy(d).applyMatrix4(t.current.matrixWorld),v.current.amor.copy(f).applyMatrix4(t.current.matrixWorld))});let b=h===`amor`||h===`question`||h===`finale`;return E.jsxs(`group`,{ref:t,name:`binary-system`,position:M.barycenter,rotation:M.orbitalRotation,children:[E.jsx(le,{phaseRef:a,orbitScaleRef:s,storyPhase:h}),E.jsx(de,{phaseRef:a,timeScaleRef:o,orbitScaleRef:s,storyPhase:h,quality:e}),E.jsx(re,{ref:n,data:H.warm,quality:e,seed:1.37,isSelected:p===`warm`,isDimmed:!!(p&&p!==`warm`),onSelect:h===`exploring`?g:void 0}),E.jsx(re,{ref:r,data:H.cool,quality:e,seed:5.83,isSelected:p===`cool`,isDimmed:!!(p&&p!==`cool`),onSelect:h===`exploring`?g:void 0}),E.jsx(oe,{ref:i,quality:e,visible:b||h===`merging`,celebration:h===`finale`,onSelect:h===`amor`?g:void 0}),E.jsx(tt,{storyPhase:h,mergerProgressRef:y,quality:e})]})}function rt({quality:e}){let t=T.useRef(null),n=T.useRef(null),r=T.useRef(null),i=T.useRef(!1),o=T.useRef(!1),s=T.useRef(null),c=T.useRef(null),u=T.useRef(!1),p=T.useRef({value:0}),m=T.useRef(`intro`),h=T.useMemo(()=>new C(...j.position),[]),g=T.useMemo(()=>new C,[]),_=T.useMemo(()=>new C,[]),v=T.useMemo(()=>new C,[]),y=T.useMemo(()=>new C,[]),b=T.useMemo(()=>new C,[]),x=T.useMemo(()=>new C,[]),S=T.useMemo(()=>new C,[]),w=T.useMemo(()=>new C,[]),D=T.useMemo(()=>new C,[]),O=T.useMemo(()=>new C,[]),A=T.useMemo(()=>new C,[]),M=T.useMemo(()=>new C(0,1,0),[]),{camera:P}=a(),{selectedStarId:F,storyPhase:I,setIntroComplete:L,clearSelection:R,starWorldPositionsRef:z}=k(),B=e.isPortrait||e.isMobileViewport?N.mobile:N.desktop;return T.useEffect(()=>{let e=e=>{e.key===`Escape`&&F&&I===`exploring`&&R()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[F,I,R]),T.useEffect(()=>{let e=B.introPosition,r=B.defaultPosition,i=B.target;P.position.set(e[0],e[1],e[2]),t.current?(t.current.target.set(i[0],i[1],i[2]),t.current.update()):P.lookAt(i[0],i[1],i[2]);let a=f.to(P.position,{x:r[0],y:r[1],z:r[2],duration:N.introDuration,ease:`power3.out`,onUpdate:()=>{t.current&&t.current.update()},onComplete:()=>{o.current=!0,m.current===`intro`&&(m.current=`overview`),L(!0)}});return n.current=a,()=>{a.kill()}},[]),T.useEffect(()=>{let i=t.current;if(i){if(I===`merging`||I===`question`||I===`finale`){n.current&&n.current.isActive()&&(n.current.kill(),o.current=!0,L(!0)),r.current&&=(r.current.kill(),null),c.current=null,m.current=`reset`,u.current=!0,g.copy(P.position),_.copy(i.target);let t=z.current.amor,a=e.isPortrait||e.isMobileViewport;I===`merging`?(i.autoRotate=!1,i.minDistance=B.minDistance,i.maxDistance=B.maxDistance,D.copy(t),w.set(a?-1.4:-1.2,a?5.8:4.8,a?26:20.5)):I===`question`?(i.autoRotate=!1,i.minDistance=6,i.maxDistance=36,D.set(t.x,t.y-(a?.5:.15),t.z),w.set(t.x+(a?.6:1.1),t.y+(a?2.4:2.1),t.z+(a?15.8:12.6))):I===`finale`&&(i.minDistance=6,i.maxDistance=38,D.copy(t),w.set(t.x+(a?1.8:2.4),t.y+(a?3.2:2.8),t.z+(a?18:14.8))),p.current.value=0,r.current=f.to(p.current,{value:1,duration:I===`merging`?1.8:1.65,ease:`power3.inOut`,onComplete:()=>{u.current=!1,r.current=null,m.current=`overview`,I===`finale`&&!e.prefersReducedMotion&&(i.autoRotate=!0)}})}else I===`exploring`&&s.current===null&&o.current&&(r.current&&r.current.kill(),c.current=null,m.current=`reset`,u.current=!0,g.copy(P.position),_.copy(i.target),w.set(...B.defaultPosition),D.set(...B.target),i.minDistance=B.minDistance,i.maxDistance=B.maxDistance,p.current.value=0,r.current=f.to(p.current,{value:1,duration:1.35,ease:`power3.inOut`,onComplete:()=>{u.current=!1,r.current=null,m.current=`overview`}}))}},[I,P,B,e.isPortrait,e.isMobileViewport,e.prefersReducedMotion,L,z,g,_,w,D]),T.useEffect(()=>{let a=t.current,l=s.current;if(s.current=F,l!==F&&(n.current&&n.current.isActive()&&(n.current.kill(),o.current=!0,L(!0)),r.current&&=(r.current.kill(),null),a)){if(g.copy(P.position),_.copy(a.target),F){let e=z.current[F];x.copy(e),b.copy(e),c.current=F,m.current=`focus`,a.autoRotate=!1,O.subVectors(x,h),O.y=10.5,O.normalize();let t=F===`amor`?B.focusDistance*1.24:B.focusDistance;A.crossVectors(M,O).normalize(),v.copy(O).multiplyScalar(t).addScaledVector(A,F===`warm`?.55:F===`cool`?-.55:.25),y.copy(A).multiplyScalar(B.focusTargetShiftX).addScaledVector(M,B.focusTargetShiftY),a.minDistance=B.focusMinDistance,a.maxDistance=B.focusMaxDistance,p.current.value=0,u.current=!0,r.current=f.to(p.current,{value:1,duration:N.focusDuration,ease:`power3.inOut`,onComplete:()=>{u.current=!1,r.current=null}})}else l&&I===`exploring`&&(c.current=null,m.current=`reset`,u.current=!0,a.minDistance=B.minDistance,a.maxDistance=B.maxDistance,w.set(...B.defaultPosition),D.set(...B.target),p.current.value=0,r.current=f.to(p.current,{value:1,duration:N.resetDuration,ease:`power3.inOut`,onComplete:()=>{u.current=!1,r.current=null,m.current=`overview`,!i.current&&!e.prefersReducedMotion&&(a.autoRotate=!0)}}))}},[F,I,P,B,e.prefersReducedMotion,L,z,h,g,_,v,y,x,b,w,D,O,A,M]),T.useEffect(()=>{P.fov=B.fov,P.updateProjectionMatrix(),m.current===`overview`&&!i.current&&!u.current&&f.to(P.position,{x:B.defaultPosition[0],y:B.defaultPosition[1],z:B.defaultPosition[2],duration:.9,ease:`power2.out`,onUpdate:()=>{t.current&&t.current.update()}})},[P,B]),l((n,r)=>{let a=t.current;if(!a)return;let s=Math.min(r,.05),l=c.current;if(l){if(x.copy(z.current[l]),u.current){let e=p.current.value;D.copy(x).add(y),w.copy(x).add(v),P.position.lerpVectors(g,w,e),a.target.lerpVectors(_,D,e),a.update()}else S.subVectors(x,b),P.position.add(S),a.target.add(S);b.copy(x)}else if(m.current===`reset`&&u.current){let e=p.current.value;P.position.lerpVectors(g,w,e),a.target.lerpVectors(_,D,e),a.update()}else if(!e.prefersReducedMotion&&m.current===`overview`&&o.current&&!i.current){let e=n.clock.elapsedTime,t=B.defaultPosition[1]+Math.sin(e*.24)*.42;P.position.y+=(t-P.position.y)*Math.min(1,s*1.4)}}),E.jsx(d,{ref:t,makeDefault:!0,enableDamping:!0,dampingFactor:.044,enablePan:!1,rotateSpeed:.55,zoomSpeed:.78,minDistance:B.minDistance,maxDistance:B.maxDistance,minPolarAngle:Math.PI*.14,maxPolarAngle:Math.PI*.86,autoRotate:!e.prefersReducedMotion,autoRotateSpeed:.12,onStart:()=>{i.current=!0,o.current=!0,t.current&&(t.current.autoRotate=!1),n.current&&n.current.isActive()&&(n.current.kill(),m.current=`overview`,L(!0)),r.current&&(r.current.kill(),r.current=null,u.current=!1,c.current||(m.current=`overview`))}})}var it=`
  // Exact soft ACES-like highlight roll-off + gamma compensation matching Stage 2's
  // calibrated raw shader colors so EffectPass's final colorspace_fragment never lifts
  // obsidian blacks or desaturates Solis/Caelum into pastel tones.
  vec3 acesSoft(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    vec3 mapped = acesSoft(max(inputColor.rgb, vec3(0.0)) * 1.12);
    // Cancel EffectPass's automatic linear->sRGB lift so shadows stay velvety obsidian
    // and desktop HDR Bloom matches mobile's calibrated color palette.
    vec3 gammaMatched = pow(mapped, vec3(2.2));
    outputColor = vec4(gammaMatched, inputColor.a);
  }
`,at=class extends y{constructor(){super(`CinemaOutputEffect`,it,{})}};function ot({enabled:e}){let t=T.useMemo(()=>new at,[]);return T.useEffect(()=>()=>{t.dispose()},[t]),e?E.jsxs(o,{multisampling:0,frameBufferType:S,children:[E.jsx(u,{mipmapBlur:!0,luminanceThreshold:P.bloomThreshold,luminanceSmoothing:P.bloomSmoothing,intensity:P.bloomIntensity,radius:P.bloomRadius}),E.jsx(c,{eskil:!1,offset:P.vignetteOffset,darkness:P.vignetteDarkness}),E.jsx(`primitive`,{object:t})]}):null}function st(){let e=function(){let[e,t]=T.useState(I);return T.useEffect(()=>{let e=null,n=()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>{t(I())})},r=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(prefers-reduced-motion: reduce)`):null;return window.addEventListener(`resize`,n),window.addEventListener(`orientationchange`,n),r&&r.addEventListener&&r.addEventListener(`change`,n),()=>{e&&cancelAnimationFrame(e),window.removeEventListener(`resize`,n),window.removeEventListener(`orientationchange`,n),r&&r.removeEventListener&&r.removeEventListener(`change`,n)}},[]),e}(),{selectedStarId:t,storyPhase:n,clearSelection:r}=k(),[a,o]=T.useState(e.maxDpr),[c,l]=T.useState(!1);T.useEffect(()=>{o(e.maxDpr)},[e.maxDpr]);let u=T.useCallback(()=>{o(t=>Math.min(e.maxDpr,+(t+.15).toFixed(2)))},[e.maxDpr]),d=T.useCallback(()=>{o(t=>Math.max(e.minDpr,+(t-.15).toFixed(2)))},[e.minDpr]),f=T.useCallback(()=>{t&&n===`exploring`&&r()},[t,n,r]),p=T.useCallback(({gl:e})=>{let t=e.domElement;t.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),l(!0)},!1),t.addEventListener(`webglcontextrestored`,()=>{l(!1)},!1)},[]),m=e.isPortrait||e.isMobileViewport?N.mobile:N.desktop;return E.jsxs(`div`,{className:`universe-canvas-wrapper`,children:[E.jsxs(s,{dpr:a,onPointerMissed:f,onCreated:p,camera:{position:m.introPosition,fov:m.fov,near:.1,far:600},gl:{antialias:!e.enablePostProcessing&&e.tier===`high`,powerPreference:`high-performance`,toneMapping:4,toneMappingExposure:1.04},children:[E.jsx(`color`,{attach:`background`,args:[`#02040a`]}),E.jsx(i,{ms:350,iterations:8,threshold:.75,onIncline:u,onDecline:d}),E.jsx(`ambientLight`,{intensity:.09,color:`#8ba8e6`}),E.jsxs(T.Suspense,{fallback:null,children:[E.jsx(L,{quality:e}),E.jsx(B,{quality:e}),E.jsx(ee,{quality:e}),E.jsx(nt,{quality:e}),E.jsx(rt,{quality:e}),E.jsx(ot,{enabled:e.enablePostProcessing})]})]}),c&&E.jsx(`div`,{className:`webgl-fallback`,role:`alert`,children:E.jsxs(`div`,{className:`webgl-fallback-card`,children:[E.jsx(`span`,{className:`hud-eyebrow`,children:`Contexto gráfico pausado`}),E.jsx(`h2`,{className:`webgl-fallback-title`,children:`Restaurando el universo…`}),E.jsx(`p`,{className:`webgl-fallback-text`,children:`El dispositivo suspendió temporalmente WebGL para ahorrar energía.`}),E.jsx(`button`,{type:`button`,className:`star-action-primary`,onClick:()=>window.location.reload(),children:`Recargar`})]})})]})}function ct(){let{selectedStarId:e,storyPhase:t,hasVisitedBoth:n,selectStar:r,clearSelection:i,startMerger:a,openQuestion:o}=k(),[s,c]=T.useState(e),l=T.useRef(null),u=T.useRef(null),d=T.useRef(null),p=T.useRef(null),m=T.useRef(!0);T.useEffect(()=>{d.current&&=(d.current.kill(),null),e?s?s!==e&&(m.current=!1,u.current?d.current=f.to(u.current,{opacity:0,y:5,duration:.18,ease:`power2.in`,onComplete:()=>{d.current=null,c(e)}}):c(e)):(m.current=!0,c(e)):(m.current=!0,l.current?d.current=f.to(l.current,{opacity:0,y:14,duration:.28,ease:`power2.in`,onComplete:()=>{d.current=null,c(null)}}):c(null))},[e,s]);let h=!!s;if(T.useEffect(()=>{if(!h||!l.current||!m.current)return;let e=f.fromTo(l.current,{opacity:0,y:16},{opacity:1,y:0,duration:.65,delay:.12,ease:`power3.out`});return()=>e.kill()},[h]),T.useEffect(()=>{if(s&&u.current)return p.current&&p.current.kill(),p.current=f.fromTo(u.current,{opacity:0,y:7},{opacity:1,y:0,duration:.38,ease:`power2.out`,clearProps:`transform`}),()=>{p.current&&=(p.current.kill(),null)}},[s]),T.useEffect(()=>()=>{d.current&&d.current.kill(),p.current&&p.current.kill()},[]),!s)return null;let g=s===`amor`,_=g?U:H[s];if(!_)return null;let v=g?null:G.find(e=>e!==s),y=v?H[v]:null;return E.jsxs(`aside`,{ref:l,className:`star-panel${g?` is-amor`:``}`,role:`dialog`,"aria-label":`Detalles de ${_.name}`,style:{"--accent-color":_.visual.coronaColor,"--accent-soft":_.visual.surfaceColor},children:[E.jsx(`div`,{className:`star-panel-handle`,"aria-hidden":`true`}),E.jsxs(`div`,{ref:u,className:`star-panel-content`,children:[E.jsxs(`div`,{className:`star-panel-top`,children:[E.jsxs(`div`,{className:`star-panel-badge`,children:[E.jsx(`span`,{className:`star-panel-dot`,"aria-hidden":`true`}),E.jsx(`span`,{className:`star-panel-eyebrow`,children:_.classification})]}),E.jsx(`button`,{type:`button`,className:`star-panel-close`,onClick:()=>{g&&t===`amor`?o():i()},"aria-label":g?`Continuar`:`Cerrar panel y volver al sistema`,children:E.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:E.jsx(`path`,{d:`M4 4l8 8M12 4l-8 8`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinecap:`round`})})})]}),E.jsx(`h2`,{className:`star-panel-title`,children:_.name}),E.jsx(`p`,{className:`star-panel-tagline`,children:_.tagline}),E.jsx(`div`,{className:`star-panel-divider`,"aria-hidden":`true`}),E.jsx(`p`,{className:`star-panel-description`,children:_.description}),E.jsx(`dl`,{className:`star-panel-metrics`,children:_.metrics.map(e=>E.jsxs(`div`,{className:`star-metric-item`,children:[E.jsx(`dt`,{className:`star-metric-label`,children:e.label}),E.jsx(`dd`,{className:`star-metric-value`,children:e.value})]},e.label))}),E.jsx(`div`,{className:`star-panel-actions`,children:g?E.jsxs(`button`,{type:`button`,className:`star-action-merge star-action-full`,onClick:o,children:[W.amorContinueLabel,` →`]}):n?E.jsxs(E.Fragment,{children:[E.jsx(`button`,{type:`button`,className:`star-action-primary`,onClick:i,children:`Volver`}),E.jsxs(`button`,{type:`button`,className:`star-action-merge`,onClick:a,children:[`✦ `,W.mergeButtonLabel,` →`]})]}):E.jsxs(E.Fragment,{children:[E.jsx(`button`,{type:`button`,className:`star-action-primary`,onClick:i,children:`Volver al sistema`}),y&&E.jsxs(`button`,{type:`button`,className:`star-action-secondary`,onClick:()=>r(y.id),style:{"--companion-dot":y.visual.coronaColor},children:[E.jsx(`span`,{className:`star-action-dot`,"aria-hidden":`true`}),y.shortName,` →`]})]})})]})]})}function lt(){let{storyPhase:e,accept2027:t,resetStory:n}=k(),[r,i]=T.useState(0),[a,o]=T.useState(!1),s=T.useRef(null),c=T.useRef(null),l=T.useRef(null),u=T.useRef(null),d=T.useRef(null),p=T.useRef(null),m=T.useRef(null);if(T.useEffect(()=>{e!==`question`&&i(0),e!==`finale`&&o(!1)},[e]),T.useEffect(()=>{if(e!==`question`||!s.current)return;let t=f.fromTo(s.current,{opacity:0,y:20,scale:.97},{opacity:1,y:0,scale:1,duration:.85,delay:.3,ease:`power3.out`});return()=>t.kill()},[e]),T.useEffect(()=>{if(e!==`finale`||a)return;let t=f.timeline({delay:.45});return t.fromTo(c.current,{opacity:0,y:16},{opacity:1,y:0,duration:1.05,ease:`power2.out`}).fromTo(l.current,{opacity:0,y:16},{opacity:1,y:0,duration:1.05,ease:`power2.out`},`+=0.45`).fromTo(u.current,{opacity:0,y:16},{opacity:1,y:0,duration:1.1,ease:`power2.out`},`+=0.45`).fromTo(d.current,{scaleX:0,opacity:0},{scaleX:1,opacity:1,duration:.95,ease:`power2.inOut`},`+=0.65`).fromTo(p.current,{opacity:0,y:18,scale:.96},{opacity:1,y:0,scale:1,duration:1.45,ease:`power3.out`},`-=0.35`).fromTo(m.current,{opacity:0,y:10},{opacity:1,y:0,duration:.85,ease:`power2.out`},`+=0.4`),()=>t.kill()},[e,a]),e===`merging`)return E.jsx(`div`,{className:`story-merging-caption`,"aria-live":`polite`,children:E.jsx(`span`,{children:V.mergingHint})});if(e===`question`){let e=r>0?W.noNudges[(r-1)%W.noNudges.length]:null,n=Math.max(.76,1-r*.08),a=Math.max(.38,1-r*.2);return E.jsx(`div`,{className:`story-stage-overlay`,children:E.jsxs(`section`,{ref:s,className:`story-question-card`,role:`dialog`,"aria-label":W.questionTitle,children:[E.jsx(`span`,{className:`story-eyebrow`,children:W.questionEyebrow}),E.jsx(`h2`,{className:`story-question-title`,children:W.questionTitle}),e&&E.jsx(`p`,{className:`story-nudge`,children:e}),E.jsxs(`div`,{className:`story-question-actions`,children:[E.jsx(`button`,{type:`button`,className:`story-btn-yes`,onClick:t,children:W.yesLabel}),E.jsx(`button`,{type:`button`,className:`story-btn-no`,onClick:()=>i(e=>e+1),style:{transform:`scale(${n})`,opacity:a},children:W.noLabel})]})]})})}return e===`finale`?a?E.jsxs(`div`,{className:`story-contemplate-bar`,children:[E.jsx(`button`,{type:`button`,className:`star-action-primary`,onClick:()=>o(!1),children:`Mostrar mensaje`}),E.jsx(`button`,{type:`button`,className:`star-action-secondary`,onClick:n,children:W.replayLabel})]}):E.jsx(`div`,{className:`story-stage-overlay is-finale`,children:E.jsxs(`section`,{className:`story-finale-card`,"aria-live":`polite`,children:[E.jsxs(`div`,{className:`story-poetic-lines`,children:[E.jsx(`p`,{ref:c,className:`story-poetic-line`,children:W.poeticLines[0]}),E.jsx(`p`,{ref:l,className:`story-poetic-line`,children:W.poeticLines[1]}),E.jsx(`p`,{ref:u,className:`story-poetic-line`,children:W.poeticLines[2]})]}),E.jsx(`div`,{ref:d,className:`story-finale-divider`,"aria-hidden":`true`}),E.jsx(`h2`,{ref:p,className:`story-final-message`,children:W.finalMessage}),E.jsxs(`div`,{ref:m,className:`story-finale-actions`,children:[E.jsx(`button`,{type:`button`,className:`star-action-primary`,onClick:()=>o(!0),children:W.exploreAmorLabel}),E.jsx(`button`,{type:`button`,className:`star-action-secondary`,onClick:n,children:W.replayLabel})]})]})}):null}function ut(){let e=T.useRef(null),t=T.useRef(null),{selectedStarId:n,isPaused:r,storyPhase:i,hasVisitedBoth:a,selectStar:o,clearSelection:s,togglePause:c,startMerger:l}=k();T.useEffect(()=>{let n=f.timeline({delay:.45});return n.fromTo(e.current,{opacity:0,y:-10},{opacity:1,y:0,duration:1.5,ease:`power2.out`,clearProps:`opacity,transform`}).fromTo(t.current,{opacity:0,y:8},{opacity:1,y:0,duration:1.2,ease:`power2.out`,clearProps:`opacity,transform`},`-=0.8`),()=>n.kill()},[]);let u=e=>{n===e?s():o(e)},d=i===`exploring`;return E.jsxs(`div`,{className:`hud-overlay${n?` is-focused`:``}${i===`exploring`?``:` phase-${i}`}`,"aria-label":`Interfaz astronómica`,children:[E.jsxs(`header`,{ref:e,className:`hud-header`,children:[E.jsx(`span`,{className:`hud-eyebrow`,children:V.subtitle}),E.jsx(`h1`,{className:`hud-title`,children:V.title})]}),E.jsx(ct,{}),E.jsx(lt,{}),E.jsxs(`footer`,{ref:t,className:`hud-footer${d?``:` is-hidden`}`,children:[E.jsxs(`nav`,{className:`hud-dock`,"aria-label":`Selector de estrellas`,children:[G.map(e=>{let t=H[e],r=n===e;return E.jsxs(`button`,{type:`button`,className:`star-pill${r?` is-active`:``}`,style:{"--pill-color":t.visual.coronaColor},"aria-pressed":r,onClick:()=>u(e),children:[E.jsx(`span`,{className:`star-pill-dot`,"aria-hidden":`true`}),E.jsx(`span`,{children:t.shortName})]},e)}),E.jsx(`span`,{className:`hud-dock-sep`,"aria-hidden":`true`}),E.jsxs(`button`,{type:`button`,className:`star-pill star-pill-merge${a?` is-ready`:``}`,onClick:l,title:W.mergeReadyLabel,children:[E.jsx(`span`,{className:`star-pill-spark`,"aria-hidden":`true`,children:`✦`}),E.jsx(`span`,{children:`Unir`})]}),E.jsx(`button`,{type:`button`,className:`hud-icon-btn`,onClick:c,"aria-label":r?`Reanudar órbita`:`Pausar órbita`,title:r?`Reanudar órbita`:`Pausar órbita`,children:r?E.jsx(`svg`,{width:`11`,height:`12`,viewBox:`0 0 11 12`,fill:`currentColor`,"aria-hidden":`true`,children:E.jsx(`path`,{d:`M1.5 1.2L9.8 6L1.5 10.8V1.2Z`})}):E.jsxs(`svg`,{width:`10`,height:`12`,viewBox:`0 0 10 12`,fill:`currentColor`,"aria-hidden":`true`,children:[E.jsx(`rect`,{x:`1.2`,y:`1.5`,width:`2.4`,height:`9`,rx:`0.6`}),E.jsx(`rect`,{x:`6.4`,y:`1.5`,width:`2.4`,height:`9`,rx:`0.6`})]})})]}),E.jsx(`span`,{className:`hud-hint`,children:n?V.focusHint:V.hint})]})]})}var dt=class extends T.Component{constructor(e){super(e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}handleReload=()=>{typeof window<`u`&&window.location.reload()};render(){return this.state.hasError?E.jsx(`div`,{className:`webgl-fallback`,role:`alert`,children:E.jsxs(`div`,{className:`webgl-fallback-card`,children:[E.jsx(`span`,{className:`hud-eyebrow`,children:`Renderizado 3D interrumpido`}),E.jsx(`h2`,{className:`webgl-fallback-title`,children:`Nuestro pequeño universo`}),E.jsx(`p`,{className:`webgl-fallback-text`,children:`Tu navegador no pudo iniciar o mantener la escena WebGL en este momento. Intenta recargar la página o abrirla en un navegador con aceleración gráfica activa.`}),E.jsx(`button`,{type:`button`,className:`star-action-primary`,onClick:this.handleReload,children:`Recargar experiencia`})]})}):this.props.children}};w.createRoot(document.getElementById(`root`)).render(E.jsx(T.StrictMode,{children:E.jsx(function(){return E.jsx(O,{children:E.jsxs(`main`,{className:`universe-shell`,children:[E.jsx(dt,{children:E.jsx(st,{})}),E.jsx(ut,{})]})})},{})}));
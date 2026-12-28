// Driftwave Synth — live Three.js r170 reactive sound sculpture.
//
// The stage is a faceted harmonic torus knot with GLSL audio displacement and
// emissive bands, an inner faceted core, a rotating crown of 64 frequency bars,
// two tilted halo rings, additive dust and a planar Reflector floor with a
// translucent dark overlay. It reads a 64-band spectrum + 4 energy values from
// api.sample() every frame (simulated clock when muted, AnalyserNode FFT when
// the engine is playing), and responds to pointer drag, BPM and scene presets.

import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { SCENES, SCENE_MAP } from '../data/content.js';

const BAR_COUNT = 64;
const BAR_RING = 2.52;
const FLOOR_Y = -1.08;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function hexColor(hex) {
  return new THREE.Color(hex);
}

export function createGLStage(host, api) {
  const canvas = document.createElement('canvas');
  canvas.className = 'dw-canvas dw-gl';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
  } catch (err) {
    canvas.remove();
    throw err;
  }

  renderer.setClearColor(0x101219, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const BG = 0x101219;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.FogExp2(BG, 0.028);
  const baseFog = new THREE.Color(BG);

  // Unlit backdrop that matches the far floor exactly, so no horizon seam shows.
  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 40),
    new THREE.MeshBasicMaterial({ color: BG, fog: false, toneMapped: false, depthWrite: false })
  );
  backdrop.position.set(0, 6, -13);
  scene.add(backdrop);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  const camBase = new THREE.Vector3(0, 1.55, 7.8);
  const camLook = new THREE.Vector3(0, 0.55, 0);

  // ---- Procedural studio environment (PMREM) -------------------------------
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x07090d);
  const addPanel = (hex, k, w, h, x, y, z, rx, ry) => {
    const mat = new THREE.MeshBasicMaterial({ color: hexColor(hex), side: THREE.DoubleSide });
    mat.color.multiplyScalar(k);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, 0);
    envScene.add(m);
    return m;
  };
  addPanel('#f2f6ff', 5.2, 9, 4, 0, 7, 0, Math.PI / 2, 0);
  addPanel('#20e3b2', 3.4, 6, 2.4, -7, 2, 1, 0, Math.PI / 2);
  addPanel('#8b5cf6', 3.4, 6, 2.4, 7, 2.4, -1, 0, -Math.PI / 2);
  addPanel('#ff6b35', 1.8, 4, 1.4, 3.5, 1.5, 7, 0, Math.PI);
  addPanel('#c9d8ff', 2.4, 8, 1.6, 0, 3.6, -7, 0, 0);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(envScene, 0.035);
  scene.environment = envRT.texture;
  if ('environmentIntensity' in scene) scene.environmentIntensity = 0.95;
  pmrem.dispose();

  // ---- Lights ---------------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0x9fb3d9, 0x0a0c11, 0.55);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xf2f7ff, 1.55);
  key.position.set(2.6, 5.4, 4.4);
  scene.add(key);
  const rimA = new THREE.PointLight(0x20e3b2, 30, 16, 2);
  rimA.position.set(-3.4, 1.4, 1.6);
  scene.add(rimA);
  const rimB = new THREE.PointLight(0x8b5cf6, 28, 16, 2);
  rimB.position.set(3.4, 2.2, -1.2);
  scene.add(rimB);
  const rimC = new THREE.PointLight(0xff6b35, 16, 14, 2);
  rimC.position.set(0.5, -0.4, 3.6);
  scene.add(rimC);

  // ---- Colors (lerped between scene presets) --------------------------------
  const startScene = SCENE_MAP[api.getState().sceneId] || SCENES[0];
  const colA = hexColor(startScene.accent[0]);
  const colB = hexColor(startScene.accent[1]);
  const colC = hexColor(startScene.accent[2]);
  const tgtA = colA.clone();
  const tgtB = colB.clone();
  const tgtC = colC.clone();
  let lastSceneId = startScene.id;
  let colorBlend = 1;

  function setSceneColors(sc) {
    tgtA.set(sc.accent[0]);
    tgtB.set(sc.accent[1]);
    tgtC.set(sc.accent[2]);
    colorBlend = 0;
  }

  // ---- Shared uniforms for GLSL materials -----------------------------------
  const U = {
    uTime: { value: 0 },
    uBass: { value: 0 },
    uMid: { value: 0 },
    uHigh: { value: 0 },
    uBeat: { value: 0 },
    uColA: { value: colA },
    uColB: { value: colB },
    uColC: { value: colC },
    uPixelRatio: { value: 1 },
  };

  // ---- Central sculpture group ---------------------------------------------
  const group = new THREE.Group();
  group.position.y = 0.62;
  scene.add(group);

  // Faceted harmonic torus knot
  const knotGeo = new THREE.TorusKnotGeometry(1.06, 0.36, 84, 8, 2, 3).toNonIndexed();
  knotGeo.computeVertexNormals();
  const knotMat = new THREE.MeshPhysicalMaterial({
    color: 0x1a222e,
    metalness: 0.82,
    roughness: 0.24,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    iridescence: 1.0,
    iridescenceIOR: 1.55,
    iridescenceThicknessRange: [120, 560],
    flatShading: true,
    envMapIntensity: 1.35,
  });
  knotMat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, U);
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying float vDwWave;
         uniform float uTime;
         uniform float uBass;
         uniform float uMid;
         uniform float uHigh;
         uniform float uBeat;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float dwW = sin(position.y * 2.5 + position.x * 2.2 + uTime * 1.35) * 0.62
                   + sin(position.z * 3.2 - uTime * 0.95 + position.y * 1.8) * 0.38;
         vDwWave = dwW;
         vec3 dwDisp = normal * (dwW * (0.1 + uBass * 0.38 + uMid * 0.12)
                       + uBeat * 0.14 * sin(position.z * 2.6 + uTime * 2.2));
         transformed += dwDisp;`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         varying float vDwWave;
         uniform float uTime;
         uniform float uMid;
         uniform float uHigh;
         uniform float uBeat;
         uniform vec3 uColA;
         uniform vec3 uColB;
         uniform vec3 uColC;`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         float dwMix = 0.5 + 0.5 * sin(uTime * 0.55 + vDwWave * 1.9);
         vec3 dwGlow = mix(uColA, uColB, dwMix);
         float dwBand = 0.5 + 0.5 * vDwWave;
         totalEmissiveRadiance += dwGlow * (0.09 + uBeat * 0.52 + uMid * 0.34 + uHigh * 0.3) * (0.35 + 0.65 * dwBand);
         totalEmissiveRadiance += uColC * uBeat * 0.2 * pow(dwBand, 3.0);`
      );
  };
  const knot = new THREE.Mesh(knotGeo, knotMat);
  knot.rotation.x = 0.34;
  group.add(knot);

  // Inner faceted core
  const coreGeo = new THREE.IcosahedronGeometry(0.42, 1);
  coreGeo.computeVertexNormals();
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0x11161f,
    metalness: 0.55,
    roughness: 0.22,
    flatShading: true,
    emissive: colC.clone(),
    emissiveIntensity: 0.7,
    envMapIntensity: 1.2,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  group.add(core);

  // Tilted halo rings
  const haloGeoA = new THREE.TorusGeometry(1.95, 0.013, 6, 150);
  const haloMatA = new THREE.MeshBasicMaterial({
    color: colA.clone(),
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const haloA = new THREE.Mesh(haloGeoA, haloMatA);
  haloA.rotation.set(1.16, 0.25, 0);
  group.add(haloA);

  const haloGeoB = new THREE.TorusGeometry(2.42, 0.011, 6, 170);
  const haloMatB = new THREE.MeshBasicMaterial({
    color: colB.clone(),
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const haloB = new THREE.Mesh(haloGeoB, haloMatB);
  haloB.rotation.set(1.9, -0.4, 0.5);
  group.add(haloB);

  // ---- Frequency bar crown --------------------------------------------------
  const barGroup = new THREE.Group();
  scene.add(barGroup);
  const barGeo = new THREE.BoxGeometry(0.085, 1, 0.085);
  barGeo.translate(0, 0.5, 0);
  const barMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.3,
    metalness: 0.32,
    envMapIntensity: 1.1,
  });
  const bars = new THREE.InstancedMesh(barGeo, barMat, BAR_COUNT);
  bars.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bars.frustumCulled = false;
  barGroup.add(bars);

  const barPos = new Float32Array(BAR_COUNT * 3);
  const barQuat = [];
  const barHeights = new Float32Array(BAR_COUNT);
  const dummy = new THREE.Object3D();
  const tmpColor = new THREE.Color();
  for (let i = 0; i < BAR_COUNT; i++) {
    const ang = (i / BAR_COUNT) * Math.PI * 2;
    barPos[i * 3] = Math.cos(ang) * BAR_RING;
    barPos[i * 3 + 1] = FLOOR_Y + 0.015;
    barPos[i * 3 + 2] = Math.sin(ang) * BAR_RING;
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -ang, 0));
    barQuat.push(q);
    barHeights[i] = 0.15;
    bars.setColorAt(i, tmpColor.set(0x20e3b2));
  }
  if (bars.instanceColor) bars.instanceColor.setUsage(THREE.DynamicDrawUsage);

  // ---- Reflective stage -----------------------------------------------------
  const mirror = new Reflector(new THREE.PlaneGeometry(26, 26), {
    clipBias: 0.004,
    textureWidth: 768,
    textureHeight: 768,
    color: 0x707a88,
    multisample: 0,
  });
  mirror.rotation.x = -Math.PI / 2;
  mirror.position.y = FLOOR_Y;
  scene.add(mirror);

  // Translucent dark gloss over the mirror so reflections fade with distance
  const glossCanvas = document.createElement('canvas');
  glossCanvas.width = 512;
  glossCanvas.height = 512;
  {
    const g = glossCanvas.getContext('2d');
    const grd = g.createRadialGradient(256, 256, 20, 256, 256, 256);
    grd.addColorStop(0, 'rgba(16,18,25,0.24)');
    grd.addColorStop(0.4, 'rgba(16,18,25,0.6)');
    grd.addColorStop(0.7, 'rgba(16,18,25,0.92)');
    grd.addColorStop(0.86, 'rgba(16,18,25,1)');
    grd.addColorStop(1, 'rgba(16,18,25,1)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 512);
  }
  const glossTex = new THREE.CanvasTexture(glossCanvas);
  glossTex.colorSpace = THREE.SRGBColorSpace;
  const gloss = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 26),
    new THREE.MeshBasicMaterial({
      map: glossTex,
      transparent: true,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    })
  );
  gloss.rotation.x = -Math.PI / 2;
  gloss.position.y = FLOOR_Y + 0.004;
  scene.add(gloss);

  // Glowing stage rings on the floor (grouped so they scale with the bar crown per device)
  const floorRings = new THREE.Group();
  scene.add(floorRings);
  const stageRingMat = new THREE.MeshBasicMaterial({
    color: colA.clone(),
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const stageRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.012, 6, 140), stageRingMat);
  stageRing.rotation.x = Math.PI / 2;
  stageRing.position.y = FLOOR_Y + 0.012;
  floorRings.add(stageRing);
  const stageRingMat2 = new THREE.MeshBasicMaterial({
    color: colB.clone(),
    transparent: true,
    opacity: 0.34,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const stageRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.78, 0.01, 6, 160), stageRingMat2);
  stageRing2.rotation.x = Math.PI / 2;
  stageRing2.position.y = FLOOR_Y + 0.012;
  floorRings.add(stageRing2);

  // Backdrop glow sprite
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 256;
  glowCanvas.height = 256;
  {
    const g = glowCanvas.getContext('2d');
    const grd = g.createRadialGradient(128, 128, 4, 128, 128, 128);
    grd.addColorStop(0, 'rgba(255,255,255,0.85)');
    grd.addColorStop(0.35, 'rgba(255,255,255,0.32)');
    grd.addColorStop(0.7, 'rgba(255,255,255,0.07)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  }
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  const glowMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: colA.clone(),
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    fog: false,
  });
  const glowSprite = new THREE.Sprite(glowMat);
  glowSprite.position.set(0, 2.5, -4.6);
  glowSprite.scale.set(12.5, 6.6, 1);
  glowSprite.renderOrder = 8;
  scene.add(glowSprite);

  // ---- Additive dust --------------------------------------------------------
  const DUST = 360;
  const dustPos = new Float32Array(DUST * 3);
  const dustSize = new Float32Array(DUST);
  const dustSeed = new Float32Array(DUST);
  let seed = 918273;
  const rnd = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 4294967296;
  };
  for (let i = 0; i < DUST; i++) {
    dustPos[i * 3] = (rnd() - 0.5) * 10;
    dustPos[i * 3 + 1] = -0.6 + rnd() * 4.6;
    dustPos[i * 3 + 2] = (rnd() - 0.5) * 8 - 0.5;
    dustSize[i] = 1.2 + rnd() * 2.6;
    dustSeed[i] = rnd();
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('aSize', new THREE.BufferAttribute(dustSize, 1));
  dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(dustSeed, 1));
  const dustMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: U.uTime,
      uBeat: U.uBeat,
      uColA: U.uColA,
      uColB: U.uColB,
      uPixelRatio: U.uPixelRatio,
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aSize;
      attribute float aSeed;
      uniform float uTime;
      uniform float uBeat;
      uniform float uPixelRatio;
      varying float vTw;
      varying float vSeed;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.24 + aSeed * 6.28) * 0.28;
        p.y += sin(uTime * 0.19 + aSeed * 9.0) * 0.24 + uBeat * 0.1;
        p.z += cos(uTime * 0.21 + aSeed * 4.0) * 0.28;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * uPixelRatio * (16.0 / max(0.5, -mv.z));
        vSeed = aSeed;
        vTw = 0.4 + 0.6 * sin(uTime * 1.5 + aSeed * 30.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColA;
      uniform vec3 uColB;
      uniform float uBeat;
      varying float vTw;
      varying float vSeed;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float a = smoothstep(0.5, 0.04, d);
        vec3 col = mix(uColA, uColB, step(0.5, vSeed));
        gl_FragColor = vec4(col * (0.75 + uBeat * 0.7), a * max(0.0, vTw) * 0.5);
      }
    `,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  dust.frustumCulled = false;
  scene.add(dust);

  // ---- Energy + interaction state -------------------------------------------
  const bands = new Float32Array(BAR_COUNT);
  const rawE = { bass: 0, mid: 0, high: 0, beat: 0, level: 0 };
  const eSm = { bass: 0, mid: 0, high: 0, beat: 0, level: 0 };

  let userRotY = 0.0;
  let userRotX = 0.0;
  let spin = 0;
  let pointerNX = 0;
  let pointerNY = 0;
  let dragging = false;
  let lastPX = 0;
  let lastPY = 0;
  let simTime = 0;

  const onPointerDown = (ev) => {
    if (ev.button !== undefined && ev.button !== 0) return;
    dragging = true;
    lastPX = ev.clientX;
    lastPY = ev.clientY;
    canvas.classList.add('is-grabbing');
    try {
      canvas.setPointerCapture(ev.pointerId);
    } catch (e) {
      /* noop */
    }
  };
  const onPointerMove = (ev) => {
    if (dragging) {
      const dx = ev.clientX - lastPX;
      const dy = ev.clientY - lastPY;
      lastPX = ev.clientX;
      lastPY = ev.clientY;
      userRotY += dx * 0.0075;
      userRotX = clamp(userRotX + dy * 0.0042, -0.38, 0.46);
      wake();
      return;
    }
    if (ev.pointerType === 'mouse') {
      const rect = canvas.getBoundingClientRect();
      pointerNX = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerNY = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
    }
  };
  const endDrag = (ev) => {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove('is-grabbing');
    try {
      if (ev && ev.pointerId !== undefined) canvas.releasePointerCapture(ev.pointerId);
    } catch (e) {
      /* noop */
    }
  };
  const onPointerLeave = () => {
    pointerNX = 0;
    pointerNY = 0;
  };
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', onPointerLeave);

  const onContextLost = (ev) => {
    ev.preventDefault();
    stopLoop();
    api.onLost();
  };
  canvas.addEventListener('webglcontextlost', onContextLost, false);

  // ---- Sizing ---------------------------------------------------------------
  function resize() {
    const w = Math.max(1, host.clientWidth);
    const h = Math.max(1, host.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    U.uPixelRatio.value = dpr;
    const aspect = w / h;
    camera.aspect = aspect;
    if (aspect < 0.72) {
      // portrait phone — sculpture sits above the headline block
      camera.fov = 54;
      camBase.set(0, 2.2, 11.0);
      camLook.set(0, -0.3, 0);
      group.scale.setScalar(0.72);
      barGroup.scale.setScalar(0.68);
    } else if (aspect < 1.08) {
      camera.fov = 48;
      camBase.set(0, 1.9, 8.8);
      camLook.set(0, 0.05, 0);
      group.scale.setScalar(0.86);
      barGroup.scale.setScalar(0.88);
    } else if (aspect > 1.85 && h < 560) {
      // short landscape phone
      camera.fov = 42;
      camBase.set(0, 1.72, 10.6);
      camLook.set(0, -0.35, 0);
      group.scale.setScalar(0.9);
      barGroup.scale.setScalar(0.94);
    } else {
      camera.fov = 42;
      camBase.set(0, 1.7, 8.0);
      camLook.set(0, -0.24, 0);
      group.scale.setScalar(0.85);
      barGroup.scale.setScalar(0.88);
    }
    floorRings.scale.set(barGroup.scale.x, 1, barGroup.scale.x);
    camera.updateProjectionMatrix();
  }

  // ---- Frame step -----------------------------------------------------------
  function step(dt) {
    api.sample(bands, rawE);
    const st = api.getState();
    const sc = SCENE_MAP[st.sceneId] || SCENES[0];
    if (sc.id !== lastSceneId) {
      lastSceneId = sc.id;
      setSceneColors(sc);
    }

    const kUp = (cur, tgt, up) => cur + (tgt - cur) * (tgt > cur ? up : 0.1);
    eSm.bass = kUp(eSm.bass, rawE.bass, 0.38);
    eSm.mid = kUp(eSm.mid, rawE.mid, 0.34);
    eSm.high = kUp(eSm.high, rawE.high, 0.36);
    eSm.beat = rawE.beat;
    eSm.level = kUp(eSm.level, rawE.level, 0.32);

    // Scene color cross-fade
    if (colorBlend < 1) {
      colorBlend = Math.min(1, colorBlend + dt * 1.6 + 0.012);
      colA.lerp(tgtA, 0.08);
      colB.lerp(tgtB, 0.08);
      colC.lerp(tgtC, 0.08);
    }

    simTime += dt;
    const bpmNorm = (st.bpm - 96) / 32;
    U.uTime.value += dt * (0.62 + eSm.level * 0.5 + bpmNorm * 0.25);
    U.uBass.value = eSm.bass;
    U.uMid.value = eSm.mid;
    U.uHigh.value = eSm.high;
    U.uBeat.value = eSm.beat;

    // Sculpture orbit + drag inertia
    spin += dt * (0.14 + bpmNorm * 0.16 + eSm.mid * 0.55 + eSm.level * 0.2);
    group.rotation.y = spin + userRotY + pointerNX * 0.22;
    group.rotation.x = 0.04 + userRotX + pointerNY * 0.1 + Math.sin(simTime * 0.4) * 0.03;
    group.position.y = 0.62 + eSm.bass * 0.06 + Math.sin(simTime * 0.7) * 0.02;

    // Core pulse
    const coreScale = 1 + eSm.beat * 0.3 + eSm.bass * 0.24 + eSm.mid * 0.06;
    core.scale.setScalar(coreScale);
    core.rotation.x -= dt * 0.42;
    core.rotation.y += dt * (0.34 + eSm.high * 0.9);
    coreMat.emissive.copy(colC);
    coreMat.emissiveIntensity = 0.55 + eSm.beat * 1.5 + eSm.bass * 0.55;

    // Halo rings
    haloA.rotation.z += dt * (0.22 + eSm.high * 0.6);
    haloB.rotation.z -= dt * (0.16 + eSm.mid * 0.5);
    haloMatA.color.copy(colA);
    haloMatB.color.copy(colB);
    haloMatA.opacity = 0.36 + eSm.high * 0.4;
    haloMatB.opacity = 0.26 + eSm.mid * 0.34;
    haloA.scale.setScalar(1 + eSm.beat * 0.035);
    haloB.scale.setScalar(1 + eSm.bass * 0.04);

    // Frequency bar crown
    const gainH = 1.02 + eSm.level * 0.62;
    for (let i = 0; i < BAR_COUNT; i++) {
      const target = 0.12 + bands[i] * gainH;
      const cur = barHeights[i];
      barHeights[i] = cur + (target - cur) * (target > cur ? 0.5 : 0.16);
      dummy.position.set(barPos[i * 3], barPos[i * 3 + 1], barPos[i * 3 + 2]);
      dummy.quaternion.copy(barQuat[i]);
      dummy.scale.set(1, barHeights[i], 1);
      dummy.updateMatrix();
      bars.setMatrixAt(i, dummy.matrix);
      // gradient bar colour: A → B → C across the ring
      const x = i / (BAR_COUNT - 1);
      if (x < 0.5) tmpColor.copy(colA).lerp(colB, x * 2);
      else tmpColor.copy(colB).lerp(colC, (x - 0.5) * 2);
      tmpColor.multiplyScalar(0.82 + eSm.beat * 0.45 + eSm.high * 0.25);
      bars.setColorAt(i, tmpColor);
    }
    bars.instanceMatrix.needsUpdate = true;
    if (bars.instanceColor) bars.instanceColor.needsUpdate = true;
    barGroup.rotation.y += dt * (0.06 + eSm.mid * 0.2 + eSm.beat * 0.05);

    // Floor rings + glow
    stageRingMat.color.copy(colA);
    stageRingMat.opacity = 0.42 + eSm.beat * 0.4;
    stageRingMat2.color.copy(colB);
    stageRing2.rotation.z += dt * 0.12;
    stageRing.scale.setScalar(1 + eSm.bass * 0.04);
    glowMat.color.copy(colA).lerp(colB, 0.35);
    glowMat.opacity = 0.3 + eSm.beat * 0.16 + eSm.mid * 0.12;

    // Dust & fog tint
    dust.rotation.y += dt * 0.018;
    scene.fog.color.copy(baseFog).lerp(colA, 0.05 * eSm.level);

    // Lights breathe with the mix
    rimA.color.copy(colA);
    rimB.color.copy(colB);
    rimC.color.copy(colC);
    rimA.intensity = 24 + eSm.beat * 30 + eSm.bass * 12;
    rimB.intensity = 17 + eSm.mid * 22 + eSm.beat * 8;
    rimC.intensity = 10 + eSm.high * 18 + eSm.beat * 10;
    key.intensity = 1.35 + eSm.beat * 0.35;

    // Camera breath + pointer parallax
    camera.position.x = camBase.x + Math.sin(simTime * 0.21) * 0.12 + pointerNX * 0.45;
    camera.position.y = camBase.y + Math.sin(simTime * 0.33) * 0.05 + eSm.bass * 0.12 - pointerNY * 0.2;
    camera.position.z = camBase.z;
    camera.lookAt(camLook.x, camLook.y + eSm.bass * 0.05, camLook.z);
  }

  // ---- Loop control ---------------------------------------------------------
  let raf = 0;
  let disposed = false;
  let visible = true;
  let lastNow = performance.now();
  let frames = 0;

  function renderOnce() {
    if (disposed) return;
    step(0.016);
    renderer.render(scene, camera);
    frames += 1;
  }

  function loop() {
    raf = 0;
    if (disposed) return;
    if (!visible) {
      raf = requestAnimationFrame(loop);
      return;
    }
    const now = performance.now();
    const dt = clamp((now - lastNow) / 1000, 0.001, 0.05);
    lastNow = now;
    step(dt);
    renderer.render(scene, camera);
    frames += 1;
    if (!api.isReduced()) raf = requestAnimationFrame(loop);
  }

  function wake() {
    if (disposed) return;
    if (api.isReduced()) {
      renderOnce();
      return;
    }
    if (!raf) {
      lastNow = performance.now();
      raf = requestAnimationFrame(loop);
    }
  }

  function stopLoop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  // ---- Observers ------------------------------------------------------------
  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => {
      resize();
      if (api.isReduced()) renderOnce();
    });
    ro.observe(host);
  }
  const onWinResize = () => {
    resize();
    if (api.isReduced()) renderOnce();
  };
  window.addEventListener('resize', onWinResize);

  let io = null;
  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) wake();
      },
      { threshold: 0.01 }
    );
    io.observe(host);
  }

  resize();
  renderOnce();
  if (!api.isReduced()) wake();

  return {
    mode: 'webgl',
    wake,
    renderOnce,
    resize,
    getInfo() {
      return { frames, energy: { ...eSm }, visible, reduced: api.isReduced(), interaction: { rotY: userRotY, rotX: userRotX } };
    },
    destroy() {
      disposed = true;
      stopLoop();
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      window.removeEventListener('resize', onWinResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', endDrag);
      canvas.removeEventListener('pointercancel', endDrag);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost, false);
      try {
        envRT.dispose();
        pmrem.dispose();
        knotGeo.dispose();
        knotMat.dispose();
        coreGeo.dispose();
        coreMat.dispose();
        haloGeoA.dispose();
        haloGeoB.dispose();
        haloMatA.dispose();
        haloMatB.dispose();
        barGeo.dispose();
        barMat.dispose();
        bars.dispose();
        mirror.dispose();
        glossTex.dispose();
        gloss.geometry.dispose();
        gloss.material.dispose();
        stageRing.geometry.dispose();
        stageRingMat.dispose();
        stageRing2.geometry.dispose();
        stageRingMat2.dispose();
        glowTex.dispose();
        glowMat.dispose();
        dustGeo.dispose();
        dustMat.dispose();
        renderer.dispose();
      } catch (e) {
        /* noop */
      }
      canvas.remove();
    },
  };
}

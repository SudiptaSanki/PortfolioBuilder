/* ==========================================================================
   NORDEN POLAR — hero stage
   Three.js r160 · procedural polar icebreaker, pack ice, aurora borealis
   ========================================================================== */

import * as THREE from '../vendor/three.module.min.js';

const stage = document.querySelector('[data-hero-stage]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

if (stage) init(stage);

function init(root) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    if (!renderer.getContext()) throw new Error('no context');
  } catch (err) {
    root.dataset.gl = 'off';
    console.warn('[norden] WebGL unavailable', err);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  root.appendChild(renderer.domElement);
  root.dataset.gl = 'on';

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050d1a, 0.0062);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 600);
  const camBase = new THREE.Vector3(27.0, 13.0, 44.0);
  const camTarget = new THREE.Vector3(2.0, 2.6, -3.0);
  camera.position.copy(camBase);
  camera.lookAt(camTarget);

  /* ---------------------------------------------------------------- lights */
  const hemi = new THREE.HemisphereLight(0x9fd3ee, 0x081422, 1.15);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xd8ecf9, 2.1);
  key.position.set(26, 26, 18);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x9bd7e8, 0.42);
  rim.position.set(-22, 12, -24);
  scene.add(rim);

  const arcticFill = new THREE.DirectionalLight(0x6d8fd8, 0.3);
  arcticFill.position.set(-10, 7, 18);
  scene.add(arcticFill);

  /* ---------------------------------------------------------------- textures */
  function glowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.45, 'rgba(255,255,255,0.45)');
    grad.addColorStop(1, outer);
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  const glowTex = glowTexture();

  function radialTexture(hex, alpha = 0.55) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(128, 128, 4, 128, 128, 128);
    grad.addColorStop(0, hex);
    grad.addColorStop(0.4, hex);
    grad.addColorStop(1, 'rgba(5,13,26,0)');
    g.globalAlpha = alpha;
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /* ---------------------------------------------------------------- sky */
  function makeStars() {
    const count = 720;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 160 + Math.random() * 200;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 0.8 + 0.12); // upper dome
      pos[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      pos[i * 3 + 1] = Math.max(18, Math.cos(phi) * r * 0.9 + 6);
      pos[i * 3 + 2] = -Math.abs(Math.sin(phi) * Math.sin(theta) * r * 0.75) - 55;
      const warm = Math.random();
      const c = new THREE.Color().setHSL(0.5 - warm * 0.14, 0.35, 0.68 + Math.random() * 0.28);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size: 1.15, map: glowTex, vertexColors: true, transparent: true,
      depthWrite: false, opacity: 0.85, sizeAttenuation: true, blending: THREE.AdditiveBlending,
    });
    return new THREE.Points(geo, mat);
  }
  const stars = makeStars();
  stars.frustumCulled = false;
  scene.add(stars);

  /* ---------------------------------------------------------------- aurora */
  const auroraVert = /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`;

  const auroraFrag = /* glsl */`
    precision highp float;
    varying vec2 vUv;
    uniform float uTime;
    uniform vec3 uGreen;
    uniform vec3 uViolet;
    uniform float uSeed;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
    }
    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 5; i++) {
        v += a * noise(p);
        p = p * 2.03 + 4.7;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = vUv;
      float t = uTime * 0.05 + uSeed;
      float curtain = fbm(vec2(uv.x * 3.1 - t * 0.9 + uSeed, uv.y * 1.05 + t * 0.35));
      float rays = fbm(vec2(uv.x * 9.0 + t * 1.6, uv.y * 1.4 - t * 0.4));
      float band = smoothstep(0.0, 0.42, uv.y) * smoothstep(1.0, 0.55, uv.y);
      float streak = pow(max(0.0, sin(uv.x * 44.0 + rays * 7.0 + uTime * 0.22 + uSeed * 9.0)), 5.0);
      float gaps = smoothstep(0.18, 0.72, fbm(vec2(uv.x * 20.0 - t * 0.5, uv.y * 0.7 + uSeed)));
      float a = band * (0.26 + 0.74 * smoothstep(0.30, 0.86, curtain * 0.65 + rays * 0.55));
      a += band * streak * 0.34;
      a *= 0.34 + 0.66 * gaps;
      float edge = smoothstep(0.0, 0.16, uv.x) * smoothstep(1.0, 0.84, uv.x);
      vec3 col = mix(uGreen, uViolet, smoothstep(0.18, 0.95, uv.y * 0.85 + curtain * 0.45));
      col = mix(col, vec3(0.78, 1.0, 0.92), smoothstep(0.55, 1.0, rays) * 0.55);
      float glow = pow(1.0 - abs(uv.y - 0.42), 3.0);
      col += uGreen * glow * 0.25;
      gl_FragColor = vec4(col, a * edge * 1.15);
    }`;

  function makeAurora(width, height, pos, seed, opacityScale = 1) {
    const mat = new THREE.ShaderMaterial({
      vertexShader: auroraVert,
      fragmentShader: auroraFrag,
      uniforms: {
        uTime: { value: 0 },
        uSeed: { value: seed },
        uGreen: { value: new THREE.Color(0x10b981) },
        uViolet: { value: new THREE.Color(0x8b5cf6) },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      opacity: opacityScale,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
    mesh.position.copy(pos);
    mesh.frustumCulled = false;
    return mesh;
  }

  const aurora = makeAurora(420, 140, new THREE.Vector3(-16, 44, -140), 0.0, 1);
  scene.add(aurora);
  const aurora2 = makeAurora(300, 100, new THREE.Vector3(80, 38, -190), 3.7, 0.7);
  aurora2.rotation.y = -0.12;
  scene.add(aurora2);

  /* distant ridge */
  const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x2e546d, roughness: 1, metalness: 0, fog: true });
  const ridge = new THREE.Group();
  for (let i = 0; i < 9; i++) {
    const h = 4 + Math.random() * 7;
    const geo = new THREE.ConeGeometry(16 + Math.random() * 20, h, 6, 1);
    const m = new THREE.Mesh(geo, ridgeMat);
    m.position.set(-160 + i * 42 + Math.random() * 10, h / 2 - 2.2, -165 - Math.random() * 55);
    m.rotation.y = Math.random() * Math.PI;
    m.scale.z = 0.55;
    ridge.add(m);
  }
  scene.add(ridge);

  /* ---------------------------------------------------------------- water */
  const waterGeo = new THREE.PlaneGeometry(700, 700, 1, 1);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x0a2331, roughness: 0.62, metalness: 0.12,
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.position.y = -0.02;
  scene.add(water);


  /* ---------------------------------------------------------------- hull */
  const HULL_L = 27;
  const HULL_B = 5.4;
  const DECK_BASE = 1.75;
  const KEEL_BASE = -1.5;

  const deckAt = (t) => DECK_BASE
    + 0.9 * Math.pow(clamp((t - 0.70) / 0.30, 0, 1), 2.2)
    + 0.3 * Math.pow(clamp((0.15 - t) / 0.15, 0, 1), 2);
  const keelAt = (t) => KEEL_BASE
    + 2.5 * Math.pow(clamp((t - 0.80) / 0.20, 0, 1), 2)
    + 0.35 * Math.pow(clamp((0.10 - t) / 0.10, 0, 1), 2);

  function halfWidthAt(t) {
    let wf = 0.30 + 0.70 * Math.pow(Math.sin(Math.PI * clamp(0.10 + t * 0.96, 0, 1)), 0.55);
    if (t > 0.64) {
      const k = (t - 0.64) / 0.36;
      wf *= Math.max(0.09, 1 - Math.pow(k, 1.3) * 1.01);
    }
    if (t < 0.13) {
      const k = (0.13 - t) / 0.13;
      wf *= 1 - 0.26 * k * k;
    }
    return (HULL_B / 2) * wf;
  }

  function buildHullGeometry() {
    const stations = 58;
    const ring = 22;
    const R = ring * 2 + 1;
    const pos = [];
    const colors = [];
    const idx = [];
    const cDeep = new THREE.Color(0x2a0d18);
    const cBoot = new THREE.Color(0x0a1524);
    const cHull = new THREE.Color(0xc2384f);
    const cSheer = new THREE.Color(0x1b3a52);
    const cBand = new THREE.Color(0xa92b40);
    const cDeck = new THREE.Color(0x102438);
    const col = new THREE.Color();

    for (let i = 0; i <= stations; i++) {
      const t = i / stations;
      const z = -HULL_L / 2 + t * HULL_L;
      const w = halfWidthAt(t);
      const deck = deckAt(t);
      const keel = keelAt(t);
      for (let k = 0; k < R; k++) {
        const port = k <= ring;
        const a = (port ? k : ring * 2 - k) / ring * (Math.PI / 2);
        const x = (port ? -1 : 1) * w * Math.cos(a) * (1 + 0.13 * Math.sin(a));
        const y = deck - (deck - keel) * Math.sin(a);
        pos.push(x, y, z);

        if (y < -0.1) col.copy(cDeep);
        else if (y < 0.16) col.copy(cBoot);
        else col.copy(cHull);
        colors.push(col.r, col.g, col.b);
      }
    }
    for (let i = 0; i < stations; i++) {
      for (let k = 0; k < R - 1; k++) {
        const a = i * R + k;
        const b = a + 1;
        const c = a + R;
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  function buildDeckGeometry() {
    const stations = 58;
    const pos = [];
    const idx = [];
    for (let i = 0; i <= stations; i++) {
      const t = i / stations;
      const z = -HULL_L / 2 + t * HULL_L;
      const w = halfWidthAt(t);
      const y = deckAt(t);
      pos.push(-w, y, z, w, y, z);
    }
    for (let i = 0; i < stations; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      idx.push(a, c, b, b, c, d);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  const hullGeo = buildHullGeometry();
  const hullMat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.52, metalness: 0.28, side: THREE.DoubleSide,
  });
  const hull = new THREE.Mesh(hullGeo, hullMat);

  const deckGeo = buildDeckGeometry();
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x4a5b6a, roughness: 0.9, metalness: 0.08, side: THREE.DoubleSide });
  const deckMesh = new THREE.Mesh(deckGeo, deckMat);

  const ship = new THREE.Group();
  ship.add(hull, deckMesh);

  /* sheer strake: a ribbon that follows the deck edge on both sides */
  function sheerRibbon(height, drop, mat) {
    const stations = 58;
    const pos = [];
    const idx = [];
    let base = 0;
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i <= stations; i++) {
        const t = i / stations;
        const z = -HULL_L / 2 + t * HULL_L;
        const w = halfWidthAt(t) * 1.006;
        const deck = deckAt(t) - 0.01;
        pos.push(side * w, deck - drop, z, side * w, deck - drop - height, z);
      }
      for (let i = 0; i < stations; i++) {
        const a = base + i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        idx.push(a, c, b, b, c, d);
      }
      base += (stations + 1) * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return new THREE.Mesh(geo, mat);
  }
  const sheerWhite = new THREE.MeshStandardMaterial({ color: 0xe7eef5, roughness: 0.55, metalness: 0.15, side: THREE.DoubleSide });
  const sheerMint = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide });
  ship.add(sheerRibbon(0.26, 0.02, sheerWhite));
  ship.add(sheerRibbon(0.06, 0.28, sheerMint));

  /* waterline stripe — a thin skirt at y = 0, makes the boot top read */
  const skirtMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.22, side: THREE.DoubleSide });
  const skirt = new THREE.Mesh(new THREE.PlaneGeometry(HULL_L * 0.98, 0.06), skirtMat);
  skirt.rotation.x = -Math.PI / 2;
  skirt.position.y = 0.03;
  ship.add(skirt);

  /* ---------------------------------------------------------------- superstructure */
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xdbe4ed, roughness: 0.55, metalness: 0.12 });
  const whiteMat2 = new THREE.MeshStandardMaterial({ color: 0xc6d2de, roughness: 0.6, metalness: 0.1 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1c3044, roughness: 0.62, metalness: 0.28 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x081521, emissive: 0x7dd3fc, emissiveIntensity: 0.55, roughness: 0.25, metalness: 0.5,
  });
  const mintMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4, metalness: 0.3 });
  const coralMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.5, metalness: 0.2 });

  const deckMidY = DECK_BASE;
  const winMat = new THREE.MeshStandardMaterial({
    color: 0x081722, emissive: 0x8fd8f5, emissiveIntensity: 0.85, roughness: 0.3, metalness: 0.4,
  });

  function box(w, h, d, x, y, z, mat) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    ship.add(m);
    return m;
  }

  /* main deckhouse: one clean volume, dark window strip wrapping it */
  box(3.6, 1.5, 8.2, 0, deckMidY + 0.75, 2.6, whiteMat);
  box(3.66, 0.36, 8.26, 0, deckMidY + 1.12, 2.6, winMat);
  box(3.66, 0.3, 3.2, 0, deckMidY + 0.55, 5.0, winMat);

  /* bridge: wider, with a wraparound glass band and a dark lip */
  box(4.3, 1.05, 3.4, 0, deckMidY + 2.0, 3.9, whiteMat);
  box(4.36, 0.38, 3.46, 0, deckMidY + 2.08, 3.9, winMat);
  box(4.5, 0.14, 3.6, 0, deckMidY + 2.57, 3.9, darkMat);
  /* bridge wings */
  box(0.7, 0.55, 1.4, -2.6, deckMidY + 1.92, 3.4, whiteMat);
  box(0.7, 0.55, 1.4, 2.6, deckMidY + 1.92, 3.4, whiteMat);

  /* lit windows along the accommodation sides */
  const winGeo = new THREE.PlaneGeometry(0.34, 0.26);
  const winLit = new THREE.MeshStandardMaterial({ color: 0x0a1a28, emissive: 0xa9e6ff, emissiveIntensity: 0.7, roughness: 0.3 });
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 6; i++) {
      const win = new THREE.Mesh(winGeo, winLit);
      win.position.set(side * 1.81, deckMidY + 1.12, 0.0 + i * 1.05);
      win.rotation.y = side * Math.PI / 2;
      ship.add(win);
    }
    for (let i = 0; i < 3; i++) {
      const win = new THREE.Mesh(winGeo, winLit);
      win.position.set(side * 2.16, deckMidY + 2.08, 3.05 + i * 0.95);
      win.rotation.y = side * Math.PI / 2;
      ship.add(win);
    }
  }

  /* monkey island + radar mast */
  box(2.4, 0.4, 1.7, 0, deckMidY + 2.8, 3.4, whiteMat2);
  const radar = new THREE.Group();
  const radarArm = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 0.18), darkMat);
  const radarPost = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 6), darkMat);
  radar.add(radarArm, radarPost);
  radar.position.set(0, deckMidY + 3.2, 3.3);
  ship.add(radar);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 2.6, 8), whiteMat2);
  mast.position.set(0, deckMidY + 4.0, 2.2);
  ship.add(mast);
  const yard = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.05, 0.05), whiteMat2);
  yard.position.set(0, deckMidY + 4.7, 2.2);
  ship.add(yard);
  const mastLight = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff5b73 }));
  mastLight.position.set(0, deckMidY + 5.34, 2.2);
  ship.add(mastLight);

  /* funnel, set aft of the bridge */
  const funnel = new THREE.Group();
  const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 1.7, 18), darkMat);
  stack.position.y = 0.85;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.47, 0.34, 18), coralMat);
  band.position.y = 1.38;
  const lip = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.43, 0.13, 18), darkMat);
  lip.position.y = 1.72;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.07, 18), new THREE.MeshStandardMaterial({ color: 0x050d1a, roughness: 1 }));
  cap.position.y = 1.8;
  funnel.add(stack, band, lip, cap);
  funnel.position.set(0, deckMidY + 1.45, -0.9);
  ship.add(funnel);

  /* aft cargo: two containers and a winch drum */
  box(1.2, 0.7, 1.4, -0.9, deckMidY + 0.35, -6.1, mintMat);
  box(1.2, 0.7, 1.4, 0.9, deckMidY + 0.35, -6.4, coralMat);
  box(1.1, 0.6, 1.1, 0, deckMidY + 0.3, -8.2, whiteMat2);

  /* helideck aft */
  const heli = new THREE.Group();
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.15, 0.1, 40), darkMat);
  heli.add(pad);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.04, 6, 48), mintMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.062;
  heli.add(ring);
  const hBar1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 0.95), mintMat);
  hBar1.position.set(-0.34, 0.062, 0);
  const hBar2 = hBar1.clone();
  hBar2.position.x = 0.34;
  const hBar3 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.02, 0.1), mintMat);
  hBar3.position.set(0, 0.062, 0);
  heli.add(hBar1, hBar2, hBar3);
  heli.position.set(0, deckAt(0.13) + 0.1, -10.2);
  ship.add(heli);

  /* bow winch, bollards and a small foremast */
  const winch = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.7, 14), whiteMat2);
  winch.rotation.z = Math.PI / 2;
  winch.position.set(0, deckAt(0.8) + 0.26, 7.4);
  ship.add(winch);
  [-1, 1].forEach((side) => {
    const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.34, 8), darkMat);
    bollard.position.set(side * 0.7, deckAt(0.9) + 0.17, 10.4);
    ship.add(bollard);
  });
  const foreMast = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.5, 6), whiteMat2);
  foreMast.position.set(0, deckAt(0.78) + 0.9, 7.6);
  ship.add(foreMast);

  /* deck rails */
  const railMat = new THREE.MeshStandardMaterial({ color: 0x93a8ba, roughness: 0.5, metalness: 0.6 });
  [-1, 1].forEach((side) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 13.0), railMat);
    rail.position.set(side * 2.4, deckMidY + 0.62, 2.6);
    ship.add(rail);
    for (let i = 0; i < 6; i++) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.05), railMat);
      post.position.set(side * 2.4, deckMidY + 0.45, -2.6 + i * 2.1);
      ship.add(post);
    }
  });

  /* lifeboats, tucked against the house */
  const boatGeo = new THREE.CapsuleGeometry(0.24, 0.9, 4, 8);
  boatGeo.rotateZ(Math.PI / 2);
  [-1, 1].forEach((side) => {
    const boat = new THREE.Mesh(boatGeo, coralMat);
    boat.position.set(side * 1.95, deckMidY + 1.62, 0.9);
    ship.add(boat);
  });

  /* bridge searchlight lamps (no volumetric cones — they read as haze on the ice) */
  [1, -1].forEach((side) => {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), new THREE.MeshBasicMaterial({ color: 0xe8fff8 }));
    lamp.position.set(side * 2.5, deckMidY + 2.0, 4.6);
    ship.add(lamp);
  });

  ship.position.y = 0.06;
  ship.rotation.y = 0.09;
  scene.add(ship);

  /* ---------------------------------------------------------------- fast ice sheet */
  function iceTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#d5e4ef';
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 260; i++) {
      const x = Math.random() * 512, y = Math.random() * 512, r = 6 + Math.random() * 54;
      const grad = g.createRadialGradient(x, y, 0, x, y, r);
      const light = Math.random() > 0.5;
      grad.addColorStop(0, light ? 'rgba(245,251,255,0.30)' : 'rgba(163,192,212,0.22)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    g.strokeStyle = 'rgba(120,156,180,0.35)';
    for (let i = 0; i < 60; i++) {
      g.lineWidth = 0.6 + Math.random() * 1.2;
      const x = Math.random() * 512, y = Math.random() * 512;
      g.beginPath(); g.moveTo(x, y);
      g.lineTo(x + (Math.random() - 0.5) * 130, y + (Math.random() - 0.5) * 130);
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(0.055, 0.055);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  function buildIceSheet() {
    const shape = new THREE.Shape();
    shape.moveTo(-200, -200);
    shape.lineTo(200, -200);
    shape.lineTo(200, 200);
    shape.lineTo(-200, 200);
    shape.closePath();

    /* navigable channel cut into the sheet, in shape space (y = -z) */
    const channel = new THREE.Path();
    const raw = [
      [0, -22], [5.5, -18], [8.4, -13], [11.0, -7], [12.6, -1], [13.4, 5],
      [12.2, 13], [14.0, 20], [12.4, 28], [13.6, 38], [10.6, 50], [7.6, 64], [4.4, 82],
      [-4.4, 82], [-7.6, 64], [-10.6, 50], [-13.6, 38], [-12.4, 28], [-14.0, 20],
      [-12.2, 13], [-13.4, 5], [-12.6, -1], [-11.0, -7], [-8.4, -13], [-5.5, -18],
    ];
    const pts = raw.map(([x, y], i) => [x * (0.92 + ((i * 37) % 13) / 90), y]);
    channel.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i];
      const prev = pts[i - 1];
      channel.quadraticCurveTo((prev[0] + p[0]) / 2 + 1.2, (prev[1] + p[1]) / 2, p[0], p[1]);
    }
    channel.closePath();
    shape.holes.push(channel);

    const geo = new THREE.ShapeGeometry(shape, 10);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xb6cddc, map: iceTexture(), roughness: 0.95, metalness: 0.02, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = 0.06;
    scene.add(mesh);

    /* cracks across the sheet */
    const crackMat = new THREE.MeshBasicMaterial({
      color: 0x6f95ad, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide,
    });
    for (let i = 0; i < 46; i++) {
      const len = 4 + Math.random() * 26;
      const crack = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.05 + Math.random() * 0.1), crackMat);
      crack.rotation.x = -Math.PI / 2;
      crack.rotation.z = Math.random() * Math.PI;
      const a = Math.random() * Math.PI * 2;
      const r = 16 + Math.random() * 70;
      crack.position.set(Math.cos(a) * r * 1.2, 0.04, Math.sin(a) * r - 10);
      if (Math.abs(crack.position.x) < 11 && crack.position.z > -22) continue;
      scene.add(crack);
    }
    return mesh;
  }
  buildIceSheet();

  /* ---------------------------------------------------------------- pack ice */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function floeGeo(seed) {
    const rnd = mulberry32(seed);
    const n = 6 + Math.floor(rnd() * 4);
    const shape = new THREE.Shape();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rnd() * 0.14;
      const r = 0.68 + rnd() * 0.52;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
    }
    shape.closePath();
    const depth = 0.1 + rnd() * 0.16;
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.06, bevelSegments: 1, curveSegments: 1,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }

  const floeGeos = Array.from({ length: 8 }, (_, i) => floeGeo(100 + i * 17));
  const floeMats = [
    new THREE.MeshStandardMaterial({ color: 0xeaf4fb, roughness: 0.72, metalness: 0.03, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0xd6e7f3, roughness: 0.76, metalness: 0.03, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0xf1f7fb, roughness: 0.7, metalness: 0.02, flatShading: true }),
  ];

  const floes = [];
  const rnd = mulberry32(7781);
  const addFloe = (x, z, s, thin = 1) => {
    const geo = floeGeos[Math.floor(rnd() * floeGeos.length)];
    const mat = floeMats[Math.floor(rnd() * floeMats.length)];
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, 0.07, z);
    m.rotation.y = rnd() * Math.PI * 2;
    m.scale.set(s, thin * 2.2 * (0.8 + rnd() * 0.5), s * (0.75 + rnd() * 0.5));
    m.userData = {
      baseY: 0.07,
      phase: rnd() * Math.PI * 2,
      drift: 0.1 + rnd() * 0.22,
      spin: (rnd() - 0.5) * 0.02,
      amp: 0.02 + rnd() * 0.035,
    };
    scene.add(m);
    floes.push(m);
  };

  /* shattered plates along the cut */
  const shardMats = [
    new THREE.MeshStandardMaterial({ color: 0xe9f3fa, roughness: 0.6, metalness: 0.02, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0xbcd6e6, roughness: 0.65, metalness: 0.02, flatShading: true }),
  ];
  for (let i = 0; i < 46; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const t = (i / 46) * 1.0;
    const z = 13 - t * 34 + (rnd() - 0.5) * 2;
    const x = side * (6.2 + rnd() * 2.8);
    const g = new THREE.ConeGeometry(0.4 + rnd() * 0.9, 0.28 + rnd() * 0.5, 4 + Math.floor(rnd() * 3));
    const m = new THREE.Mesh(g, shardMats[i % 2]);
    m.position.set(x, 0.14, z);
    m.rotation.set((rnd() - 0.5) * 0.5, rnd() * Math.PI, (rnd() - 0.5) * 0.5);
    m.scale.z = 0.7 + rnd() * 0.6;
    scene.add(m);
  }

  /* far field */
  for (let i = 0; i < 96; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 26 + Math.pow(rnd(), 0.7) * 110;
    const x = Math.cos(a) * r * 1.25;
    const z = Math.sin(a) * r - 12;
    addFloe(x, z, 0.9 + rnd() * 3.4, 1.4);
  }
  /* near field, broken channel around the hull */
  for (let i = 0; i < 40; i++) {
    let x = (rnd() - 0.5) * 46;
    let z = (rnd() - 0.5) * 62 - 4;
    if (Math.abs(x) < 5.4 && Math.abs(z) < 17) {
      x += Math.sign(x || 1) * (6.5 + rnd() * 6);
    }
    addFloe(x, z, 0.5 + rnd() * 1.35, 1);
  }
  /* pulverised ice in the ship's wake */
  for (let i = 0; i < 34; i++) {
    addFloe((rnd() - 0.5) * 4.6, -13 - rnd() * 46, 0.28 + rnd() * 0.55, 0.7);
  }

  /* ---------------------------------------------------------------- snow + spray */
  function particleField(count, spread, height, size, color, opacity) {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = Math.random() * height;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size, color, map: glowTex, transparent: true, opacity,
      depthWrite: false, sizeAttenuation: true, blending: THREE.AdditiveBlending,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    scene.add(pts);
    return { pts, geo, count, spread, height };
  }

  const snow = particleField(620, 110, 46, 0.34, 0xdfeffa, 0.55);
  const snowPos = snow.geo.attributes.position.array;

  /* ---------------------------------------------------------------- resize */
  let aspect = 1;
  function resize() {
    const w = root.clientWidth || 1;
    const h = root.clientHeight || 1;
    renderer.setSize(w, h, false);
    aspect = w / h;
    camera.aspect = aspect;
    /* three framings: portrait bow-on, tablet, wide establishing */
    if (aspect < 0.85) {
      camBase.set(5.0, 11.5, 41.0);
      camTarget.set(0, 4.2, -3.0);
      camera.fov = 44;
    } else if (aspect < 1.25) {
      camBase.set(24.0, 12.0, 39.0);
      camTarget.set(1.2, 2.6, -3.0);
      camera.fov = 34;
    } else {
      camBase.set(27.0, 13.0, 44.0);
      camTarget.set(2.0, 2.6, -3.0);
      camera.fov = 30;
    }
    camera.position.copy(camBase);
    camera.lookAt(camTarget);
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(root);

  /* ---------------------------------------------------------------- pointer parallax */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', (e) => {
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  /* ---------------------------------------------------------------- loop */
  const clock = new THREE.Clock();
  let t = 0;
  let frames = 0;
  let running = true;
  let visible = true;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { visible = e.isIntersecting; if (visible && !reduceMotion) clock.start(); });
  }, { threshold: 0.02 });
  io.observe(root);

  function tick() {
    if (!running) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!reduceMotion) t += dt;

    const time = reduceMotion ? 8.0 : t;

    aurora.material.uniforms.uTime.value = time;
    aurora2.material.uniforms.uTime.value = time;

    /* ship motion */
    const heave = Math.sin(time * 0.55) * 0.055 + Math.sin(time * 1.31 + 1.2) * 0.018;
    ship.position.y = 0.06 + heave;
    ship.rotation.z = Math.sin(time * 0.42) * 0.014;
    ship.rotation.x = Math.sin(time * 0.63 + 0.6) * 0.009;
    ship.position.z = Math.sin(time * 0.21) * 0.25;

    if (reduceMotion) {
      ship.rotation.z = 0.006;
      ship.rotation.x = -0.004;
    }

    /* radar sweep */
    radar.rotation.y = time * 1.4;
    mastLight.material.color.setHex(Math.sin(time * 2.2) > 0.55 ? 0xff5b73 : 0x4a1520);

    /* floes */
    if (!reduceMotion) {
      for (let i = 0; i < floes.length; i++) {
        const f = floes[i];
        const u = f.userData;
        f.position.y = u.baseY + Math.sin(time * 0.7 + u.phase) * u.amp;
        f.rotation.y += u.spin * dt;
        f.position.x += u.drift * dt * 0.4;
        if (f.position.x > 60) f.position.x = -60;
      }
    }

    /* snow */
    if (!reduceMotion) {
      const drop = 1.5 * dt;
      for (let i = 0; i < snow.count; i++) {
        const i3 = i * 3;
        snowPos[i3 + 1] -= drop * (0.5 + (i % 7) * 0.08);
        snowPos[i3] += Math.sin(time * 0.6 + i) * 0.004;
        if (snowPos[i3 + 1] < 0) {
          snowPos[i3 + 1] = snow.height;
          snowPos[i3] = (Math.random() - 0.5) * snow.spread;
          snowPos[i3 + 2] = (Math.random() - 0.5) * snow.spread;
        }
      }
      snow.geo.attributes.position.needsUpdate = true;

    }

    /* pointer parallax */
    pointer.x = lerp(pointer.x, pointer.tx, 0.035);
    pointer.y = lerp(pointer.y, pointer.ty, 0.035);
    camera.position.x = 27.0 + pointer.x * 1.6;
    camera.position.y = 13.0 - pointer.y * 0.8;
    camera.lookAt(camTarget);

    renderer.render(scene, camera);
    frames++;
    if (frames === 3) window.dispatchEvent(new CustomEvent('norden:hero-ready'));

    if (reduceMotion && frames > 6) { running = false; return; }
    if (!visible) { requestAnimationFrame(tick); return; }
    requestAnimationFrame(tick);
  }

  tick();

  /* expose for verification */
  window.__norden = {
    get frames() { return frames; },
    get gl() { return root.dataset.gl; },
    ship,
    renderer,
    scene,
    camera,
    project(x, y, z) {
      const v = new THREE.Vector3(x, y, z).project(camera);
      return [Math.round((v.x * 0.5 + 0.5) * root.clientWidth), Math.round((-v.y * 0.5 + 0.5) * root.clientHeight)];
    },
  };

  /* pause when the hero scrolls away */
  window.addEventListener('scroll', () => {
    const r = root.getBoundingClientRect();
    visible = r.bottom > 0 && r.top < window.innerHeight;
  }, { passive: true });

  window.addEventListener('pagehide', () => { running = false; });
}

/* Kurogane Forge — the scroll-through 3D forge world.
   three.js r160 (vendored). Camera flies a spline through a dark hall:
   suspended Damascus blades, an anvil on its block, a quench trough of oil,
   a live coal hearth with rising embers, and a final mounted blade. */

import * as THREE from '../vendor/three.module.min.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

/* deterministic rng so the hall is the same on every load */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ---------- procedural textures ---------- */

function makeEnv() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#33486b');
  sky.addColorStop(0.34, '#1b2a44');
  sky.addColorStop(0.62, '#111c2e');
  sky.addColorStop(1, '#070c14');
  g.fillStyle = sky;
  g.fillRect(0, 0, 1024, 512);

  const glow = (x, y, r, col, a) => {
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, col);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalAlpha = a;
    g.fillStyle = rg;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    g.globalAlpha = 1;
  };

  // overhead strip light, the main reflection in polished steel
  g.save();
  g.translate(512, 92);
  g.rotate(-0.03);
  const strip = g.createLinearGradient(0, -18, 0, 26);
  strip.addColorStop(0, 'rgba(226,232,240,0.0)');
  strip.addColorStop(0.5, 'rgba(248,251,255,1)');
  strip.addColorStop(1, 'rgba(226,232,240,0.0)');
  g.fillStyle = strip;
  g.fillRect(-360, -20, 720, 52);
  g.restore();

  glow(210, 250, 240, 'rgba(34,211,238,0.7)', 0.5);   // arc cyan, left bench
  glow(820, 320, 280, 'rgba(239,68,68,0.8)', 0.55);    // forge heat, right
  glow(512, 150, 210, 'rgba(255,255,255,0.6)', 0.55);
  glow(120, 120, 160, 'rgba(140,180,235,0.55)', 0.55);
  glow(950, 120, 160, 'rgba(190,205,230,0.5)', 0.45);

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLamination(seed, layers) {
  const w = 256;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  const rand = rng(seed);
  g.fillStyle = '#b9c2cf';
  g.fillRect(0, 0, w, h);

  // the folded billet reads as horizontal laminations with a slow wave
  for (let i = 0; i < layers; i++) {
    const baseY = (i + 0.5) * (h / layers);
    const dark = i % 2 === 0;
    g.beginPath();
    const amp = 1.4 + rand() * 2.6;
    const phase = rand() * Math.PI * 2;
    const freq = 1 + Math.floor(rand() * 2);
    for (let x = 0; x <= w; x += 4) {
      const y = baseY + Math.sin((x / w) * Math.PI * 2 * freq + phase) * amp;
      if (x === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.lineWidth = dark ? 2.4 + rand() * 1.6 : 0.8;
    const v = dark ? 24 + rand() * 34 : 168 + rand() * 60;
    g.strokeStyle = `rgba(${v},${v + 6},${v + 16},${dark ? 0.72 : 0.4})`;
    g.stroke();
  }

  // lamination clouding, subtle
  for (let i = 0; i < 260; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 0.6 + rand() * 2.6;
    g.fillStyle = `rgba(255,255,255,${rand() * 0.12})`;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeFloor() {
  const s = 512;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const g = c.getContext('2d');
  g.fillStyle = '#0c111b';
  g.fillRect(0, 0, s, s);
  const rand = rng(77);
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(${18 + rand() * 22},${24 + rand() * 26},${36 + rand() * 30},${rand() * 0.5})`;
    g.beginPath();
    g.arc(rand() * s, rand() * s, rand() * 3.2, 0, Math.PI * 2);
    g.fill();
  }
  // cast plates
  g.strokeStyle = 'rgba(140,160,190,0.11)';
  g.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    g.beginPath();
    g.moveTo(0, i * (s / 4));
    g.lineTo(s, i * (s / 4));
    g.stroke();
    g.beginPath();
    g.moveTo(i * (s / 4), 0);
    g.lineTo(i * (s / 4), s);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 26);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCoals() {
  const s = 256;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const g = c.getContext('2d');
  g.fillStyle = '#0a0608';
  g.fillRect(0, 0, s, s);
  const rand = rng(19);
  for (let i = 0; i < 180; i++) {
    const x = 18 + rand() * (s - 36);
    const y = 18 + rand() * (s - 36);
    const r = 2 + rand() * 12;
    const heat = rand();
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    if (heat > 0.72) {
      rg.addColorStop(0, 'rgba(255,226,190,0.95)');
      rg.addColorStop(0.4, 'rgba(255,132,84,0.75)');
      rg.addColorStop(1, 'rgba(160,30,20,0)');
    } else if (heat > 0.4) {
      rg.addColorStop(0, 'rgba(255,110,70,0.75)');
      rg.addColorStop(0.55, 'rgba(200,50,30,0.4)');
      rg.addColorStop(1, 'rgba(60,10,8,0)');
    } else {
      rg.addColorStop(0, 'rgba(120,34,22,0.4)');
      rg.addColorStop(1, 'rgba(20,6,6,0)');
    }
    g.fillStyle = rg;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowSprite(color, size = 256) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  rg.addColorStop(0, color);
  rg.addColorStop(0.45, color.replace('1)', '0.34)'));
  rg.addColorStop(1, color.replace('1)', '0)'));
  g.fillStyle = rg;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ---------- blade geometry ---------- */

function bladeGeometry({ length = 1.15, width = 0.062, thick = 0.007, curve = 0.02, segs = 22, tipBias = 1.6 }) {
  const pos = [];
  const uv = [];
  const idx = [];
  const ring = 4;

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const y = 0.5 * length - t * length;
    const taper = Math.pow(1 - t, 0.72);
    const w = width * (0.34 + 0.66 * (0.15 + 0.85 * Math.pow(1 - t, 0.55)));
    const th = thick * (0.5 + 0.5 * Math.pow(1 - t, 0.6));
    const bend = -curve * Math.pow(t, tipBias);
    const tipPinch = t > 0.93 ? (1 - t) / 0.07 : 1;
    const ww = w * (0.14 + 0.86 * Math.min(1, tipPinch * 1.15));
    const tt = th * (0.2 + 0.8 * Math.min(1, tipPinch * 1.1));
    const spine = ww * 0.5;
    const edge = -ww * 0.5;
    const mid = ww * 0.16;
    pos.push(bend + spine, y, 0);
    pos.push(bend + mid, y, tt * 0.5);
    pos.push(bend + edge, y, 0);
    pos.push(bend + mid, y, -tt * 0.5);
    uv.push(t, 0, t, 0.25, t, 0.5, t, 0.75);
    void taper;
  }

  for (let i = 0; i < segs; i++) {
    for (let k = 0; k < ring; k++) {
      const a = i * ring + k;
      const b = i * ring + ((k + 1) % ring);
      const c = (i + 1) * ring + k;
      const d = (i + 1) * ring + ((k + 1) % ring);
      idx.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/* ---------- particle shader ---------- */

function makeParticles({ count, box, colorA, colorB, size = 1, speed = 1, opacity = 0.8, pixel = 1, seed = 3 }) {
  const rand = rng(seed);
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = box.x[0] + rand() * (box.x[1] - box.x[0]);
    pos[i * 3 + 1] = box.y[0] + rand() * (box.y[1] - box.y[0]);
    pos[i * 3 + 2] = box.z[0] + rand() * (box.z[1] - box.z[0]);
    seeds[i] = rand();
    sizes[i] = (0.4 + rand() * 1.6) * size;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPixel: { value: pixel },
      uC1: { value: new THREE.Color(colorA) },
      uC2: { value: new THREE.Color(colorB) },
      uOpacity: { value: opacity },
      uSpeed: { value: speed },
      uRise: { value: box.y[1] - box.y[0] }
    },
    vertexShader: /* glsl */ `
      attribute float aSeed;
      attribute float aSize;
      uniform float uTime;
      uniform float uPixel;
      uniform float uSpeed;
      uniform float uRise;
      varying float vLife;
      void main() {
        vec3 p = position;
        float sp = (0.35 + aSeed * 1.15) * uSpeed;
        float y = mod(position.y + uTime * sp, uRise);
        p.y = y;
        vLife = y / uRise;
        p.x += sin(uTime * (0.25 + aSeed * 0.7) + aSeed * 33.0) * (0.06 + aSeed * 0.22) * (0.4 + vLife);
        p.z += cos(uTime * (0.2 + aSeed * 0.55) + aSeed * 21.0) * (0.05 + aSeed * 0.18) * (0.4 + vLife);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = aSize * uPixel * (150.0 / max(0.4, -mv.z));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uC1;
      uniform vec3 uC2;
      uniform float uOpacity;
      varying float vLife;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        if (d > 0.5) discard;
        float core = smoothstep(0.5, 0.02, d);
        float a = pow(core, 2.0) * (1.0 - vLife * 0.85) * uOpacity;
        vec3 col = mix(uC1, uC2, smoothstep(0.05, 0.8, vLife));
        gl_FragColor = vec4(col, a);
      }`
  });

  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  return pts;
}

/* ---------- the world ---------- */

export function initForge(canvas, opts = {}) {
  const { reduced = matchMedia('(prefers-reduced-motion: reduce)').matches } = opts;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (err) {
    canvas.classList.add('is-dead');
    return { ready: false, setProgress() {}, dispose() {} };
  }

  const dpr = () => Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.26;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0f1a);
  scene.fog = new THREE.FogExp2(0x0b0f1a, 0.019);
  scene.environment = makeEnv();

  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 260);
  camera.position.set(0, 1.55, 7);

  /* lights */
  scene.add(new THREE.HemisphereLight(0x3d5378, 0x06090f, 0.85));

  const key = new THREE.DirectionalLight(0xdae7f7, 0.85);
  key.position.set(4, 8, 6);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0x8ba4c8, 0.55);
  fill.position.set(-6, 3, -14);
  scene.add(fill);

  // three pools of work light down the hall, so steel has something to catch
  const poolZ = [-2, -12, -22, -32, -44, -56, -68, -80];
  [-8, -30, -62].forEach((z, i) => {
    const p = new THREE.PointLight(i === 1 ? 0xffb08a : 0xa8c8ff, 13, 22, 2);
    p.position.set(i % 2 ? 1.9 : -1.9, 3.8, z);
    scene.add(p);
  });

  const hearthLight = new THREE.PointLight(0xff5a36, 26, 16, 2);
  hearthLight.position.set(-2.8, 1.0, -48);
  scene.add(hearthLight);

  const troughLight = new THREE.PointLight(0x22d3ee, 9, 12, 2);
  troughLight.position.set(0.4, 1.1, -35.5);
  scene.add(troughLight);

  const anvilLight = new THREE.PointLight(0x9dbbff, 7, 10, 2);
  anvilLight.position.set(2.4, 2.2, -20);
  scene.add(anvilLight);

  const endLight = new THREE.PointLight(0xd7e2f2, 16, 16, 2);
  endLight.position.set(0.6, 2.6, -87);
  scene.add(endLight);

  /* materials */
  const laminationA = makeLamination(11, 46);
  const laminationB = makeLamination(29, 62);
  const laminationC = makeLamination(53, 34);

  const steelMat = (tex) => new THREE.MeshStandardMaterial({
    color: 0xaeb9c8,
    metalness: 0.32,
    roughness: 0.52,
    roughnessMap: tex,
    map: tex,
    emissive: 0x0d1520,
    emissiveIntensity: 0.5,
    envMapIntensity: 0.85
  });
  const bladeMats = [steelMat(laminationA), steelMat(laminationB), steelMat(laminationC)];
  void 1;
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x3b475b, metalness: 0.8, roughness: 0.42, envMapIntensity: 1.5 });
  const ironDark = new THREE.MeshStandardMaterial({ color: 0x1d2634, metalness: 0.7, roughness: 0.55, envMapIntensity: 1.1 });
  const oilMat = new THREE.MeshStandardMaterial({ color: 0x14303e, metalness: 1.0, roughness: 0.08, envMapIntensity: 2.8 });
  const coalTex = makeCoals();

  /* floor + hall */
  const floorTex = makeFloor();
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 140, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0x05080d, metalness: 0.1, roughness: 0.96, envMapIntensity: 0.08 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -0.02, -40);
  scene.add(ground);

  // the aisle: cast steel plates, lightly reflective, edged with a worn line
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(7.6, 132, 1, 1),
    new THREE.MeshStandardMaterial({
      color: 0x141c2a,
      map: floorTex,
      metalness: 0.42,
      roughness: 0.62,
      envMapIntensity: 0.5
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -40);
  scene.add(floor);

  [-3.78, 3.78].forEach((x) => {
    const edge = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.03, 132),
      new THREE.MeshStandardMaterial({ color: 0x38465c, metalness: 0.8, roughness: 0.35, envMapIntensity: 1.2 })
    );
    edge.position.set(x, 0.015, -40);
    scene.add(edge);
  });

  // work lamps hanging over the aisle
  poolZ.forEach((z, i) => {
    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.2, 14, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x1b2433, metalness: 0.7, roughness: 0.4, side: THREE.DoubleSide })
    );
    shade.position.set(i % 2 ? 1.9 : -1.9, 4.35, z);
    scene.add(shade);
    const bulb = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeGlowSprite('rgba(190,215,255,1)'), transparent: true, opacity: 0.5,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    bulb.scale.set(1.1, 1.1, 1);
    bulb.position.set(i % 2 ? 1.9 : -1.9, 4.22, z);
    scene.add(bulb);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 2.4, 4), ironDark);
    cord.position.set(i % 2 ? 1.9 : -1.9, 5.6, z);
    scene.add(cord);
  });

  const wallMat = new THREE.MeshStandardMaterial({ color: 0x0c121d, metalness: 0.25, roughness: 0.9, envMapIntensity: 0.4 });
  [-4.6, 4.6].forEach((x) => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(130, 7), wallMat);
    wall.rotation.y = x > 0 ? -Math.PI / 2 : Math.PI / 2;
    wall.position.set(x, 3.5, -40);
    scene.add(wall);
  });
  // roof beams every 9 m
  for (let z = 6; z > -100; z -= 9) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.26, 0.3), new THREE.MeshStandardMaterial({
      color: 0x18202c, metalness: 0.55, roughness: 0.65, envMapIntensity: 0.6
    }));
    beam.position.set(0, 6.72, z);
    scene.add(beam);
  }
  // wall ribs give the side walls a scale to read against
  for (let z = 4; z > -100; z -= 6) {
    [-4.52, 4.52].forEach((x) => {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.12, 6.9, 0.22), new THREE.MeshStandardMaterial({
        color: 0x141c28, metalness: 0.6, roughness: 0.6, envMapIntensity: 0.55
      }));
      rib.position.set(x, 3.45, z);
      scene.add(rib);
    });
  }

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(10, 130), wallMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 7, -40);
  scene.add(ceiling);

  /* overhead strip lights: long thin emissive bars */
  const barMat = new THREE.MeshBasicMaterial({ color: 0xbcd2ea, toneMapped: false });
  for (let z = 2; z > -96; z -= 11) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 2.2), barMat);
    bar.position.set(0, 6.9, z);
    scene.add(bar);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeGlowSprite('rgba(150,190,255,1)'), transparent: true, opacity: 0.16,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    glow.scale.set(4.5, 1.6, 1);
    glow.position.set(0, 6.8, z);
    scene.add(glow);
  }

  /* suspended blades */
  const rand = rng(2026);
  const blades = [];
  const wirePos = [];

  function addBlade({ x, y, z, length, rotY, rotZ, mat, wireFrom = 6.9 }) {
    const group = new THREE.Group();
    const bw = 0.31 + rand() * 0.08;
    const geo = bladeGeometry({
      length,
      width: bw,
      thick: 0.016 + rand() * 0.006,
      curve: 0.012 + rand() * 0.02,
      segs: 22 + Math.floor(rand() * 6)
    });
    const mesh = new THREE.Mesh(geo, mat);
    group.add(mesh);

    // the sharpened edge catches the light first
    const edgePts = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const yy = 0.5 * length - t * length;
      const taper = Math.pow(1 - t, 0.55);
      const halfW = bw * 0.5 * (0.34 + 0.66 * (0.15 + 0.85 * Math.pow(1 - t, 0.55))) * (t > 0.9 ? (1 - t) / 0.1 : 1);
      edgePts.push(new THREE.Vector3(-halfW, yy, 0));
    }
    const edgeGeo = new THREE.BufferGeometry().setFromPoints(edgePts);
    const edgeLine = new THREE.Line(edgeGeo, new THREE.LineBasicMaterial({ color: 0xdfe9f7, transparent: true, opacity: 0.6 }));
    group.add(edgeLine);

    const spinePts = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const yy = 0.5 * length - t * length;
      const taper = Math.pow(1 - t, 0.55);
      const halfW = bw * 0.5 * (0.34 + 0.66 * (0.15 + 0.85 * taper)) * (t > 0.9 ? (1 - t) / 0.1 : 1);
      spinePts.push(new THREE.Vector3(halfW, yy, 0));
    }
    const spineLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(spinePts), new THREE.LineBasicMaterial({ color: 0x8fa6c4, transparent: true, opacity: 0.28 }));
    group.add(spineLine);

    // octagonal handle and a steel collar, so the hanging shapes read as knives
    const handleMat = new THREE.MeshStandardMaterial({ color: 0x1b2331, metalness: 0.15, roughness: 0.72 });
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.023, 0.17, 8), handleMat);
    handle.position.y = length * 0.5 + 0.085;
    group.add(handle);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.022, 12), ironMat);
    collar.position.y = length * 0.5 + 0.006;
    group.add(collar);
    const butt = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.012, 8), ironMat);
    butt.position.y = length * 0.5 + 0.178;
    group.add(butt);

    group.position.set(x, y, z);
    group.rotation.y = rotY;
    group.rotation.z = rotZ;
    scene.add(group);

    const top = y + length * 0.5 + 0.19;
    wirePos.push(x, wireFrom, z, x, top, z);
    blades.push({ group, phase: rand() * Math.PI * 2, baseRotZ: rotZ, baseX: x });
    return group;
  }

  const gallery = [
    { z: 4.2, x: -1.3, len: 1.24 }, { z: 2.2, x: 1.62, len: 1.34 },
    { z: -1.4, x: -2.45, len: 1.2 },
    { z: -4.2, x: -1.85, len: 1.3 }, { z: -7.0, x: 1.95, len: 1.42 },
    { z: -9.8, x: -2.55, len: 1.22 }, { z: -12.4, x: 1.45, len: 1.16 },
    { z: -15.2, x: 2.6, len: 1.46 }, { z: -17.8, x: -1.5, len: 1.28 }
  ];
  gallery.forEach((b, i) => {
    addBlade({
      x: b.x, y: 1.62 + rand() * 0.3, z: b.z, length: b.len,
      rotY: i % 3 === 2 ? (rand() - 0.5) * 1.0 : (rand() - 0.5) * 0.22,
      rotZ: (rand() - 0.5) * 0.12,
      mat: bladeMats[i % 3]
    });
  });

  /* deeper galleries */
  const deep = [
    [-2.4, -26.4, 1.3], [2.2, -28.6, 1.2], [-2.9, -30.4, 1.38], [2.6, -32.4, 1.24],
    [1.9, -38, 1.28], [-2.2, -40.2, 1.36], [-2.8, -43, 1.18],
    [2.5, -55, 1.4], [-2.4, -57.5, 1.22], [2.1, -60.5, 1.32],
    [-2.7, -63.5, 1.2], [2.6, -67, 1.44], [-1.9, -70.5, 1.26], [2.4, -74, 1.36],
    [-2.5, -77.5, 1.22]
  ];
  deep.forEach(([x, z, len], i) => {
    addBlade({
      x, y: 1.5 + rand() * 0.5, z, length: len,
      rotY: i % 4 === 1 ? (rand() - 0.5) * 1.1 : (rand() - 0.5) * 0.3,
      rotZ: (rand() - 0.5) * 0.16,
      mat: bladeMats[(i + 1) % 3]
    });
  });

  // a few blades across the middle of the hall, so no stretch of the walk is empty
  [[-2.1, -34.5, 1.24], [2.3, -36.8, 1.32], [-1.7, -41.8, 1.18], [2.6, -46, 1.28], [-2.5, -49.6, 1.22], [1.8, -52.4, 1.36]]
    .forEach(([x, z, len], i) => {
      addBlade({
        x, y: 1.55 + rand() * 0.4, z, length: len,
        rotY: (rand() - 0.5) * 0.3, rotZ: (rand() - 0.5) * 0.14,
        mat: bladeMats[i % 3]
      });
    });

  /* hanging wires */
  const wireGeo = new THREE.BufferGeometry();
  wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(wirePos, 3));
  const wires = new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: 0x2b3850, transparent: true, opacity: 0.7 }));
  scene.add(wires);

  /* blade rack, left, mid-hall */
  const rack = new THREE.Group();
  rack.position.set(-3.1, 0, -29.4);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.7), ironMat);
  rail.position.set(0, 0.9, 0);
  rack.add(rail);
  for (let i = 0; i < 4; i++) {
    const g = bladeGeometry({ length: 1.1, width: 0.2, thick: 0.014, curve: 0.02, segs: 18 });
    const m = new THREE.Mesh(g, bladeMats[i % 3]);
    m.position.set(0, 1.18, -0.6 + i * 0.4);
    m.rotation.z = -0.14;
    m.rotation.x = 0.03;
    rack.add(m);
  }
  scene.add(rack);

  /* anvil on its block */
  const anvil = new THREE.Group();
  anvil.position.set(2.45, 0, -20.8);
  const block = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.62, 10), new THREE.MeshStandardMaterial({
    color: 0x1d1a19, metalness: 0.1, roughness: 0.92
  }));
  block.position.y = 0.31;
  anvil.add(block);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.3), ironMat);
  base.position.y = 0.645;
  anvil.add(base);
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.24, 8), ironMat);
  waist.position.y = 0.79;
  anvil.add(waist);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.26), ironMat);
  body.position.y = 0.965;
  anvil.add(body);
  const heel = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.2), ironMat);
  heel.position.set(-0.32, 0.96, 0);
  anvil.add(heel);
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.42, 10), ironMat);
  horn.rotation.z = -Math.PI / 2;
  horn.position.set(0.5, 0.97, 0);
  anvil.add(horn);
  // hammer resting across the face
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.5, 6), new THREE.MeshStandardMaterial({
    color: 0x2a2622, roughness: 0.9
  }));
  handle.rotation.z = 1.15;
  handle.position.set(0.16, 1.1, 0.05);
  anvil.add(handle);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.055, 0.055), ironMat);
  head.position.set(0.4, 1.14, 0.05);
  head.rotation.z = 0.2;
  anvil.add(head);
  scene.add(anvil);

  /* coal brazier beside the anvil: the first warm light in the hall */
  const brazier = new THREE.Group();
  brazier.position.set(1.35, 0, -23.4);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.24, 0.32, 14, 1, true), ironDark);
  bowl.position.y = 0.66;
  brazier.add(bowl);
  const bowlFloor = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 14), ironDark);
  bowlFloor.position.y = 0.52;
  brazier.add(bowlFloor);
  const brazierCoals = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.56),
    new THREE.MeshBasicMaterial({ map: coalTex, toneMapped: false })
  );
  brazierCoals.rotation.x = -Math.PI / 2;
  brazierCoals.position.y = 0.74;
  brazier.add(brazierCoals);
  for (let i = 0; i < 3; i++) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.62, 6), ironDark);
    const a = (i / 3) * Math.PI * 2;
    leg.position.set(Math.cos(a) * 0.24, 0.31, Math.sin(a) * 0.24);
    leg.rotation.z = Math.cos(a) * 0.12;
    leg.rotation.x = -Math.sin(a) * 0.12;
    brazier.add(leg);
  }
  const brazierGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowSprite('rgba(255,140,90,1)'), transparent: true, opacity: 0.55,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  brazierGlow.scale.set(1.9, 1.5, 1);
  brazierGlow.position.set(0, 0.95, 0);
  brazier.add(brazierGlow);
  const brazierLight = new THREE.PointLight(0xff7a44, 14, 9, 2);
  brazierLight.position.set(0, 1.05, 0);
  brazier.add(brazierLight);
  const brazierEmbers = makeParticles({
    count: 64,
    box: { x: [-0.5, 0.5], y: [0.7, 3.4], z: [-0.5, 0.5] },
    colorA: '#ffe0bc', colorB: '#ef4444', size: 1.2, speed: 0.8, opacity: 0.8, pixel: 1, seed: 31
  });
  brazier.add(brazierEmbers);
  scene.add(brazier);

  /* quench trough */
  const trough = new THREE.Group();
  trough.position.set(0.4, 0, -35.5);
  const troughMat = new THREE.MeshStandardMaterial({ color: 0x1b2431, metalness: 0.85, roughness: 0.4 });
  const shell = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.62, 1.16), troughMat);
  shell.position.y = 0.31;
  trough.add(shell);
  const oil = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 0.98, 40, 8), oilMat);
  oil.rotation.x = -Math.PI / 2;
  oil.position.y = 0.625;
  trough.add(oil);
  // steel lip around the tank, so the trough reads as a vessel and not a bar
  [-1, 1].forEach((s) => {
    const lip = new THREE.Mesh(new THREE.BoxGeometry(5.16, 0.07, 0.14), ironMat);
    lip.position.set(0, 0.66, s * 0.61);
    trough.add(lip);
  });
  [-1, 1].forEach((s) => {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 1.24), ironMat);
    cap.position.set(s * 2.53, 0.66, 0);
    trough.add(cap);
  });

  // rim strips
  [-1, 1].forEach((s) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(5.06, 0.045, 0.05), new THREE.MeshStandardMaterial({
      color: 0x0a3a47, emissive: 0x22d3ee, emissiveIntensity: 0.55, metalness: 0.5, roughness: 0.45
    }));
    strip.position.set(0, 0.645, s * 0.585);
    trough.add(strip);
  });
  const legs = [-1.7, 1.7].forEach((x) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.62, 0.16), ironDark);
    leg.position.set(x, 0.31, 0);
    trough.add(leg);
  });
  void legs;
  scene.add(trough);
  const oilBase = oil.geometry.attributes.position.array.slice();

  /* forge hearth */
  const hearth = new THREE.Group();
  hearth.position.set(-2.85, 0, -48);
  const bed = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.52, 1.0), new THREE.MeshStandardMaterial({
    color: 0x1a1614, roughness: 0.95, metalness: 0.1
  }));
  bed.position.y = 0.26;
  hearth.add(bed);
  const coals = new THREE.Mesh(
    new THREE.PlaneGeometry(2.06, 0.88),
    new THREE.MeshBasicMaterial({ map: coalTex, toneMapped: false })
  );
  coals.rotation.x = -Math.PI / 2;
  coals.position.y = 0.53;
  hearth.add(coals);
  const coalGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 1.15),
    new THREE.MeshBasicMaterial({
      map: makeGlowSprite('rgba(255,120,70,1)'), transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false
    })
  );
  coalGlow.rotation.x = -Math.PI / 2;
  coalGlow.position.y = 0.56;
  hearth.add(coalGlow);
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.9, 1.4, 12, 1, true), new THREE.MeshStandardMaterial({
    color: 0x121824, metalness: 0.8, roughness: 0.5, side: THREE.DoubleSide
  }));
  hood.position.set(-0.6, 2.2, 0);
  hearth.add(hood);
  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 2.4, 12, 1, true), ironDark);
  chimney.position.set(-0.6, 3.5, 0);
  hearth.add(chimney);
  scene.add(hearth);

  /* embers above the hearth */
  const pixel = renderer.getPixelRatio();
  const hearthEmbers = makeParticles({
    count: 170,
    box: { x: [-2.2, 1.1], y: [0.5, 5.2], z: [-0.5, 0.5] },
    colorA: '#ffd9b8', colorB: '#ef4444', size: 1.5, speed: 0.85, opacity: 0.85, pixel, seed: 5
  });
  hearthEmbers.position.set(-2.85, 0, -48);
  scene.add(hearthEmbers);

  /* embers drifting down the whole hall */
  const drift = makeParticles({
    count: 200,
    box: { x: [-4, 4], y: [0.1, 5.6], z: [-88, 4] },
    colorA: '#9fb4d6', colorB: '#22d3ee', size: 0.7, speed: 0.18, opacity: 0.35, pixel, seed: 9
  });
  scene.add(drift);

  /* steam above the oil */
  const steam = makeParticles({
    count: 64,
    box: { x: [-2.3, 2.3], y: [0.64, 2.4], z: [-0.45, 0.45] },
    colorA: '#dff6ff', colorB: '#7fb7c8', size: 2.2, speed: 0.22, opacity: 0.14, pixel, seed: 13
  });
  steam.position.set(0.4, 0, -35.5);
  scene.add(steam);

  /* final mounted blade on a plinth */
  const finale = new THREE.Group();
  finale.position.set(0, 0, -90);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 0.7), new THREE.MeshStandardMaterial({
    color: 0x131a26, metalness: 0.3, roughness: 0.82
  }));
  plinth.position.y = 0.45;
  finale.add(plinth);
  const finalBlade = new THREE.Mesh(bladeGeometry({ length: 1.5, width: 0.26, thick: 0.018, curve: 0.05, segs: 26 }), bladeMats[1]);
  finalBlade.position.set(0, 1.45, 0);
  finalBlade.rotation.z = 0.03;
  finale.add(finalBlade);
  const finalWire = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1.2, 5), ironMat);
  finalWire.position.set(0, 2.9, 0);
  finale.add(finalWire);
  const plinthGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowSprite('rgba(239,68,68,1)'), transparent: true, opacity: 0.42,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  plinthGlow.scale.set(3.2, 2.4, 1);
  plinthGlow.position.set(0, 1.4, -0.2);
  finale.add(plinthGlow);
  scene.add(finale);

  /* ---------- camera path ---------- */

  const camPoints = [
    new THREE.Vector3(0, 1.55, 7.2),
    new THREE.Vector3(-0.2, 1.5, 3.2),
    new THREE.Vector3(-1.15, 1.45, -5.5),
    new THREE.Vector3(1.45, 1.2, -15.5),
    new THREE.Vector3(0.6, 1.5, -23.5),
    new THREE.Vector3(-0.95, 1.0, -30.6),
    new THREE.Vector3(1.5, 1.35, -40.5),
    new THREE.Vector3(0.1, 1.85, -52.5),
    new THREE.Vector3(-0.2, 1.7, -66),
    new THREE.Vector3(0, 1.6, -79.5)
  ];
  const tgtPoints = [
    new THREE.Vector3(0, 1.4, -3.5),
    new THREE.Vector3(0, 1.3, -9),
    new THREE.Vector3(-0.3, 1.35, -14),
    new THREE.Vector3(2.4, 0.95, -20.6),
    new THREE.Vector3(0.2, 1.15, -32),
    new THREE.Vector3(0.8, 0.55, -35.4),
    new THREE.Vector3(-2.7, 0.9, -47.4),
    new THREE.Vector3(0, 1.45, -63),
    new THREE.Vector3(0, 1.4, -76),
    new THREE.Vector3(0, 1.35, -89)
  ];
  const camCurve = new THREE.CatmullRomCurve3(camPoints, false, 'catmullrom', 0.35);
  const tgtCurve = new THREE.CatmullRomCurve3(tgtPoints, false, 'catmullrom', 0.35);

  const state = {
    p: 0,
    target: 0,
    pointer: { x: 0, y: 0 },
    time: 0,
    running: true,
    frames: 0,
    ready: true
  };

  const lookAt = new THREE.Vector3();
  const pos = new THREE.Vector3();

  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(dpr());
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const pr = renderer.getPixelRatio();
    [hearthEmbers, drift, steam].forEach((sys) => { sys.material.uniforms.uPixel.value = pr; });
  }
  resize();
  addEventListener('resize', resize, { passive: true });
  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(canvas);
  }

  addEventListener('pointermove', (e) => {
    state.pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
    state.pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function applyCamera(p) {
    const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; // ease both ends
    const t = clamp(lerp(p, e, 0.45), 0, 1);
    camCurve.getPoint(t, pos);
    tgtCurve.getPoint(t, lookAt);

    // pointer parallax + hand-held breath
    const sway = reduced ? 0 : 1;
    pos.x += (state.pointer.x * 0.16 + Math.sin(state.time * 0.31) * 0.035) * sway;
    pos.y += (-state.pointer.y * 0.08 + Math.sin(state.time * 0.27 + 1.2) * 0.022) * sway;
    lookAt.x += state.pointer.x * 0.05 * sway;
    lookAt.y += -state.pointer.y * 0.03 * sway;

    camera.position.copy(pos);
    camera.lookAt(lookAt);
  }

  let last = performance.now();
  function frame(now) {
    if (!state.running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    state.time += dt;

    state.p += (state.target - state.p) * (1 - Math.exp(-7 * dt));
    if (Math.abs(state.target - state.p) < 0.0004) state.p = state.target;
    applyCamera(state.p);

    // suspended blades swing a little
    const t = state.time;
    blades.forEach((b) => {
      b.group.rotation.z = b.baseRotZ + Math.sin(t * 0.62 + b.phase) * 0.014;
      b.group.rotation.x = Math.sin(t * 0.48 + b.phase * 1.7) * 0.02;
    });

    // oil surface ripple
    const arr = oil.geometry.attributes.position.array;
    for (let i = 0; i < arr.length; i += 3) {
      const x = oilBase[i];
      const y = oilBase[i + 1];
      arr[i + 2] = Math.sin(x * 3.1 + t * 0.9) * 0.004 + Math.sin(y * 6.4 - t * 1.3) * 0.003;
    }
    oil.geometry.attributes.position.needsUpdate = true;

    // hearth flicker
    const flick = 0.82 + Math.sin(t * 9.3) * 0.07 + Math.sin(t * 23.7) * 0.05 + Math.sin(t * 3.1) * 0.04;
    hearthLight.intensity = 26 * flick;
    brazierLight.intensity = 14 * (0.86 + Math.sin(t * 11.2) * 0.08 + Math.sin(t * 27.3) * 0.06);
    brazierEmbers.material.uniforms.uTime.value = t;
    coalGlow.material.opacity = 0.5 + flick * 0.12;

    hearthEmbers.material.uniforms.uTime.value = t;
    drift.material.uniforms.uTime.value = t;
    steam.material.uniforms.uTime.value = t;
    steam.position.z = -35.5;

    renderer.render(scene, camera);
    state.frames++;
    requestAnimationFrame(frame);
  }

  if (reduced) {
    state.p = 0;
    applyCamera(0.06);
    renderer.render(scene, camera);
    state.frames = 1;
  } else {
    requestAnimationFrame(frame);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      state.running = false;
    } else if (!reduced) {
      state.running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    }
  });

  return {
    ready: true,
    state,
    setProgress(p) {
      state.target = clamp(p, 0, 1);
      if (reduced) {
        state.p = state.target;
        applyCamera(state.p);
        renderer.render(scene, camera);
      }
    },
    dispose() {
      state.running = false;
      renderer.dispose();
    }
  };
}

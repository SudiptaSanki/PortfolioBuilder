/* ============================================================
   Nori & Co. — the winter shelf, in 3D.
   Three.js r160. Wool is the material: every form is a felted
   lump (displaced sphere), every surface carries a fibre bump,
   and a halo of loose fibres sits over the silhouette.
   Nothing here is a naked primitive: the snowman is one felted
   body, a carved birch carrot, a knitted scarf and stitched
   buttons. Drag to orbit, scroll to lean in.
   ============================================================ */
import * as THREE from '../vendor/three.module.js';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- deterministic value noise ---------- */
function hash3(x, y, z) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
function smooth(t) { return t * t * (3 - 2 * t); }
function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const fx = smooth(x - xi), fy = smooth(y - yi), fz = smooth(z - zi);
  function lerp(a, b, t) { return a + (b - a) * t; }
  const c000 = hash3(xi, yi, zi), c100 = hash3(xi + 1, yi, zi);
  const c010 = hash3(xi, yi + 1, zi), c110 = hash3(xi + 1, yi + 1, zi);
  const c001 = hash3(xi, yi, zi + 1), c101 = hash3(xi + 1, yi, zi + 1);
  const c011 = hash3(xi, yi + 1, zi + 1), c111 = hash3(xi + 1, yi + 1, zi + 1);
  return lerp(
    lerp(lerp(c000, c100, fx), lerp(c010, c110, fx), fy),
    lerp(lerp(c001, c101, fx), lerp(c011, c111, fx), fy),
    fz
  ) * 2 - 1;
}

/* ---------- fibre bump map ---------- */
function fibreTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#8a8a8a';
  x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 700; i++) {
    const y = Math.random() * 512;
    x.strokeStyle = `rgba(${Math.random() > 0.5 ? '255,255,255' : '30,30,30'},${0.05 + Math.random() * 0.12})`;
    x.lineWidth = 0.6 + Math.random() * 1.4;
    x.beginPath();
    x.moveTo(-20, y);
    x.bezierCurveTo(150, y + (Math.random() - 0.5) * 26, 340, y + (Math.random() - 0.5) * 26, 532, y + (Math.random() - 0.5) * 14);
    x.stroke();
  }
  for (let i = 0; i < 9000; i++) {
    const g = 90 + Math.random() * 90;
    x.fillStyle = `rgba(${g},${g},${g},.22)`;
    x.beginPath();
    x.arc(Math.random() * 512, Math.random() * 512, 0.6 + Math.random() * 1.3, 0, 6.283);
    x.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  t.anisotropy = 4;
  return t;
}

/* ---------- fibre colour map: mottled wool, multiplies the material colour ---------- */
function fibreColour() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#f0f0f0';
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    const g = 205 + Math.random() * 50;
    x.fillStyle = `rgba(${g},${g},${g},${0.25 + Math.random() * 0.3})`;
    x.beginPath();
    x.arc(Math.random() * 256, Math.random() * 256, 0.6 + Math.random() * 2.2, 0, 6.283);
    x.fill();
  }
  for (let i = 0; i < 260; i++) {
    const y = Math.random() * 256;
    x.strokeStyle = `rgba(255,255,255,${0.05 + Math.random() * 0.12})`;
    x.lineWidth = 0.7 + Math.random();
    x.beginPath();
    x.moveTo(-10, y);
    x.bezierCurveTo(70, y + (Math.random() - 0.5) * 14, 170, y + (Math.random() - 0.5) * 14, 266, y + (Math.random() - 0.5) * 10);
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2.2, 2.2);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/* ---------- fuzzy dot sprite ---------- */
function fuzzSprite() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,.95)');
  g.addColorStop(0.35, 'rgba(255,255,255,.5)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function initStage() {
  const canvas = document.getElementById('stageCanvas');
  const host = document.getElementById('stage');
  if (!canvas || !host) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    host.classList.add('stage--fallback');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setClearColor('#04110D', 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#04110D', 0.055);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  const camBase = new THREE.Vector3(0.15, 2.5, 8.5);
  camera.position.copy(camBase);
  const look = new THREE.Vector3(0.55, 1.0, 0);
  camera.lookAt(look);

  const bump = fibreTexture();
  const fuzz = fuzzSprite();
  const mottle = fibreColour();

  /* ---------- materials ---------- */
  function felt(color, rough = 0.97) {
    return new THREE.MeshStandardMaterial({
      color, roughness: rough, metalness: 0,
      map: mottle, bumpMap: bump, bumpScale: 0.035
    });
  }
  const mat = {
    snow: felt(0xf2f6fa, 0.98),
    snowWarm: felt(0xe4ebf3, 0.98),
    spruce: felt(0x0e3129),
    spruceSoft: felt(0x14453a),
    crimson: felt(0xe11d48, 0.94),
    crimsonDeep: felt(0xb3123a, 0.95),
    gold: felt(0xf59e0b, 0.72),
    goldSoft: felt(0xfbbf24, 0.78),
    carrot: felt(0xf2760c, 0.86),
    bark: felt(0x5a4634, 0.95),
    coal: felt(0x12262f, 0.72),
    paper: felt(0xedf2f8, 0.95)
  };

  /* ---------- helpers ---------- */
  function lump(radius, squash, seed, detail = 64) {
    const g = new THREE.SphereGeometry(radius, detail, Math.round(detail * 0.72));
    const p = g.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).normalize();
      const n =
        noise3(v.x * 2.1 + seed, v.y * 2.1 - seed, v.z * 2.1) * 0.075 +
        noise3(v.x * 5.3 + seed * 2, v.y * 5.3, v.z * 5.3 - seed) * 0.022;
      const r = radius * (1 + n);
      p.setXYZ(i, v.x * r, v.y * r * squash, v.z * r);
    }
    g.computeVertexNormals();
    return g;
  }

  function roundedBox(w, h, d, r) {
    const s = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: Math.max(0.001, d - r * 1.1), bevelEnabled: true,
      bevelThickness: r * 0.55, bevelSize: r * 0.55, bevelSegments: 4, curveSegments: 10
    });
    g.center();
    return g;
  }

  function fibres(points, radius, color, opacity = 0.5, size = 0.028) {
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(points.length * 3);
    for (let i = 0; i < points.length; i++) {
      arr[i * 3] = points[i].x; arr[i * 3 + 1] = points[i].y; arr[i * 3 + 2] = points[i].z;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const m = new THREE.PointsMaterial({
      color, size, map: fuzz, transparent: true, opacity,
      depthWrite: false, sizeAttenuation: true, blending: THREE.NormalBlending
    });
    const p = new THREE.Points(geo, m);
    p.userData.radius = radius;
    return p;
  }

  /* ---------- the world ---------- */
  const world = new THREE.Group();
  scene.add(world);

  /* table */
  const table = new THREE.Mesh(new THREE.CylinderGeometry(3.05, 2.9, 0.16, 96, 1), mat.spruce);
  table.position.y = -0.08;
  table.receiveShadow = true;
  world.add(table);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(3.03, 0.008, 6, 140), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.6, metalness: 0.2, transparent: true, opacity: 0.55 }));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.005;
  world.add(rim);

  // frosted dust on the table, drawn as a soft radial patch
  const dustCanvas = document.createElement('canvas');
  dustCanvas.width = dustCanvas.height = 512;
  const dc = dustCanvas.getContext('2d');
  const dg = dc.createRadialGradient(256, 256, 40, 256, 256, 256);
  dg.addColorStop(0, 'rgba(243,246,250,.62)');
  dg.addColorStop(0.55, 'rgba(243,246,250,.28)');
  dg.addColorStop(1, 'rgba(243,246,250,0)');
  dc.fillStyle = dg;
  dc.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2400; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.pow(Math.random(), 0.55) * 250;
    dc.fillStyle = `rgba(255,255,255,${0.12 + Math.random() * 0.5})`;
    dc.beginPath();
    dc.arc(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, 0.7 + Math.random() * 1.7, 0, 6.283);
    dc.fill();
  }
  const dustTex = new THREE.CanvasTexture(dustCanvas);
  dustTex.colorSpace = THREE.SRGBColorSpace;
  const dust = new THREE.Mesh(
    new THREE.CircleGeometry(2.95, 64),
    new THREE.MeshStandardMaterial({ map: dustTex, transparent: true, roughness: 1, metalness: 0, depthWrite: false })
  );
  dust.rotation.x = -Math.PI / 2;
  dust.position.y = 0.006;
  world.add(dust);

  /* ---------- snowman ---------- */
  const man = new THREE.Group();
  man.position.set(0.3, 0, 0.02);
  man.scale.setScalar(0.95);
  world.add(man);

  const baseR = 0.82, midR = 0.6, headR = 0.44;
  const base = new THREE.Mesh(lump(baseR, 0.94, 1.3), mat.snow);
  base.position.y = baseR * 0.86;
  base.castShadow = true; base.receiveShadow = true;
  const mid = new THREE.Mesh(lump(midR, 0.95, 4.7), mat.snow);
  mid.position.y = base.position.y + baseR * 0.72 + midR * 0.35;
  mid.castShadow = true; mid.receiveShadow = true;
  const head = new THREE.Mesh(lump(headR, 0.96, 8.1), mat.snow);
  head.position.y = mid.position.y + midR * 0.7 + headR * 0.48;
  head.castShadow = true; head.receiveShadow = true;
  man.add(base, mid, head);

  // loose fibres around each form
  function halo(center, radius, count, yScale = 1) {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      const rr = radius * (1.015 + Math.random() * 0.075);
      pts.push(new THREE.Vector3(Math.cos(th) * r * rr, u * rr * yScale, Math.sin(th) * r * rr));
    }
      const p = fibres(pts, radius, 0xfbfdff, 0.55, 0.042);
    p.position.copy(center);
    return p;
  }
  man.add(halo(base.position, baseR, 900, 0.94));
  man.add(halo(mid.position, midR, 700, 0.95));
  man.add(halo(head.position, headR, 480, 0.96));

  // eyes
  const eyeGeo = new THREE.CylinderGeometry(0.046, 0.046, 0.02, 16);
  const eyeL = new THREE.Mesh(eyeGeo, mat.coal);
  eyeL.rotation.x = Math.PI / 2;
  eyeL.position.set(-0.15, head.position.y - 0.01, headR * 0.965);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.15;
  man.add(eyeL, eyeR);
  const glint = new THREE.MeshBasicMaterial({ color: 0xf3f6fa });
  const gL = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), glint);
  gL.position.set(-0.163, head.position.y + 0.005, headR * 0.985);
  const gR = gL.clone(); gR.position.x = 0.137;
  man.add(gL, gR);

  // carrot — turned birch, ridged, drooping a touch
  const carrotPts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const r = 0.082 * (1 - t * 0.88) * (1 + Math.sin(t * Math.PI * 4) * 0.05);
    carrotPts.push(new THREE.Vector2(Math.max(0.004, r), t * 0.34));
  }
  const carrot = new THREE.Mesh(new THREE.LatheGeometry(carrotPts, 18), mat.carrot);
  carrot.rotation.z = -Math.PI / 2 - 0.28;
  carrot.rotation.y = 0.04;
  carrot.position.set(0.02, head.position.y - 0.05, headR * 0.93);
  man.add(carrot);
  const carrotTip = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 6), mat.carrot);
  carrotTip.position.set(0.33, head.position.y - 0.115, headR * 0.95);
  man.add(carrotTip);

  // felt buttons with stitched crosses
  const btnGeo = new THREE.CylinderGeometry(0.058, 0.058, 0.022, 20);
  const threadMat = new THREE.MeshStandardMaterial({ color: 0x7c3b05, roughness: 0.9 });
  [0.98, 1.13, 1.27].forEach((by) => {
    const dy = (by - base.position.y) / (baseR * 0.94);
    const hr = Math.sqrt(Math.max(0, 1 - dy * dy)) * baseR;
    const b = new THREE.Mesh(btnGeo, mat.gold);
    b.rotation.x = Math.PI / 2;
    b.position.set(0.02, by, hr * 0.995 + 0.015);
    man.add(b);
    for (let k = 0; k < 2; k++) {
      const th = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.006, 0.006), threadMat);
      th.position.copy(b.position);
      th.position.z += 0.014;
      th.rotation.z = k ? Math.PI / 4 : -Math.PI / 4;
      man.add(th);
    }
  });

  // scarf: a knitted collar of ribs + two falling tails
  const scarf = new THREE.Group();
  const neckY = 1.74;
  const ribCount = 30;
  const ribGeo = new THREE.BoxGeometry(0.055, 0.19, 0.062);
  for (let i = 0; i < ribCount; i++) {
    const a = (i / ribCount) * Math.PI * 2;
    const r = 0.47 + Math.sin(a * 3) * 0.008;
    const rib = new THREE.Mesh(ribGeo, i % 4 === 0 ? mat.crimsonDeep : mat.crimson);
    rib.position.set(Math.cos(a) * r, neckY + Math.sin(a * 2) * 0.012, Math.sin(a) * r);
    rib.rotation.y = -a;
    rib.rotation.z = Math.sin(a) * 0.08;
    scarf.add(rib);
  }
  // a folded band over the ribs
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.468, 0.062, 12, 44), mat.crimson);
  band.rotation.x = Math.PI / 2;
  band.position.y = neckY;
  band.scale.y = 1;
  scarf.add(band);

  function tail(x0, z0, len, drift, squash) {
    const pts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      pts.push(new THREE.Vector3(x0 + drift * t * t, neckY - 0.06 - len * t, z0 + Math.sin(t * 2.2) * 0.03));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const g = new THREE.TubeGeometry(curve, 26, 0.072, 8, false);
    const m = new THREE.Mesh(g, mat.crimson);
    m.scale.z = squash;
    return m;
  }
  scarf.add(tail(0.3, 0.6, 0.5, 0.12, 0.22));
  const tail2 = tail(-0.16, 0.6, 0.26, -0.04, 0.22);
  tail2.rotation.y = 0.25;
  scarf.add(tail2);
  // fringe
  for (let i = 0; i < 5; i++) {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.006, 0.075, 5), mat.crimsonDeep);
    f.position.set(0.36 + i * 0.026, neckY - 0.585, 0.6);
    f.rotation.z = 0.18;
    scarf.add(f);
  }
  man.add(scarf);

  // twig arms
  function twig(sx, sy, sz, dx, dy, dz, sign) {
    const g = new THREE.Group();
    const pts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(sign * 0.22, dy * 0.5, dz * 0.3),
      new THREE.Vector3(sign * 0.44, dy * 0.92, dz * 0.6),
      new THREE.Vector3(sign * 0.6, dy * 1.15, dz * 0.85)
    ];
    const curve = new THREE.CatmullRomCurve3(pts);
    const main = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.026, 7, false), mat.bark);
    g.add(main);
    for (let i = 0; i < 3; i++) {
      const t = 0.42 + i * 0.18;
      const p = curve.getPoint(t);
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.006, 0.16, 5), mat.bark);
      b.position.copy(p);
      b.position.y += 0.07;
      b.rotation.z = sign * (0.7 + i * 0.12);
      b.rotation.x = (i - 1) * 0.3;
      g.add(b);
    }
    g.position.set(sx, sy, sz);
    return g;
  }
  man.add(twig(-0.62, 1.56, 0.06, 0.34, 0.3, 0.16, -1));
  man.add(twig(0.62, 1.6, 0.06, 0.32, 0.26, 0.2, 1));

  // felt beanie + pom
  const cap = new THREE.Mesh(new THREE.SphereGeometry(headR * 1.085, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.47), mat.spruceSoft);
  cap.position.y = head.position.y + 0.005;
  cap.castShadow = true;
  man.add(cap);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(headR * 1.07, headR * 1.07, 0.075, 40), mat.spruce);
  brim.position.y = head.position.y + 0.045;
  man.add(brim);
  const pom = new THREE.Mesh(lump(0.105, 0.95, 2.4, 24), mat.gold);
  pom.position.set(0, head.position.y + headR * 1.1 + 0.09, 0);
  pom.castShadow = true;
  man.add(pom);
  man.add(halo(pom.position, 0.1, 90, 0.95));

  /* ---------- wrapped parcels ---------- */
  function parcel(w, h, d, paperColor, ribbonColor, pos, rotY, scale = 1) {
    const g = new THREE.Group();
    const paper = felt(paperColor, 0.95);
    const ribbon = felt(ribbonColor, 0.9);
    const body = new THREE.Mesh(roundedBox(w, h, d, 0.045), paper);
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    const t = 0.028;
    const vWrap = new THREE.Mesh(new THREE.BoxGeometry(t, h + 0.004, d + 0.012), ribbon);
    const hWrap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.012, h * 0.5 + 0.004, t * 1.1), ribbon);
    hWrap.position.y = h * 0.16;
    const hWrap2 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.012, t, d + 0.012), ribbon);
    hWrap2.position.y = h * 0.42;
    g.add(vWrap, hWrap, hWrap2);

    // bow
    // a felt bow, cut as one silhouette and laid flat on the parcel
    const bowShape = new THREE.Shape();
    bowShape.moveTo(0, 0);
    bowShape.bezierCurveTo(-0.07, 0.13, -0.22, 0.15, -0.26, 0.05);
    bowShape.bezierCurveTo(-0.3, -0.05, -0.15, -0.09, 0, 0);
    bowShape.bezierCurveTo(0.15, -0.09, 0.3, -0.05, 0.26, 0.05);
    bowShape.bezierCurveTo(0.22, 0.15, 0.07, 0.13, 0, 0);
    const bowGeo = new THREE.ExtrudeGeometry(bowShape, {
      depth: 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008,
      bevelSegments: 2, curveSegments: 14
    });
    bowGeo.rotateX(-Math.PI / 2);
    const bow = new THREE.Group();
    const bows = new THREE.Mesh(bowGeo, ribbon);
    bow.add(bows);
    const knot = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.05, 0.075), ribbon);
    knot.position.y = 0.03;
    bow.add(knot);
    for (let i = 0; i < 2; i++) {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.24, 0.008), ribbon);
      tl.position.set((i ? 0.08 : -0.08), -0.11, 0.1);
      tl.rotation.z = i ? -0.22 : 0.22;
      tl.rotation.x = 0.08;
      bow.add(tl);
    }
    bow.scale.setScalar(Math.max(0.85, w * 1.15));
    bow.rotation.x = -0.42;
    bow.rotation.y = 0.18;
    bow.position.set(0, h / 2 + 0.045, 0.02);
    g.add(bow);

    // sprig / tag
    g.position.set(pos[0], pos[1] + h / 2, pos[2]);
    g.rotation.y = rotY;
    g.scale.setScalar(scale);
    return g;
  }

  const parcels = new THREE.Group();
  parcels.add(parcel(0.86, 0.62, 0.86, 0xedf2f8, 0xe11d48, [1.55, 0, 0.9], -0.32));
  parcels.add(parcel(0.62, 0.46, 0.62, 0xb3123a, 0xf59e0b, [2.12, 0, -0.15], 0.34));
  parcels.add(parcel(0.7, 0.4, 0.54, 0x14453a, 0xf3f6fa, [1.26, 0, 1.62], 0.52));
  parcels.add(parcel(0.44, 0.3, 0.44, 0xedf2f8, 0xf59e0b, [2.45, 0, 0.8], -0.2));
  world.add(parcels);
  // felt trimmings on the parcels (stitched ribbon tails)
  const tailMat = mat.crimsonDeep;

  /* ---------- felt pines at the back ---------- */
  function pine(x, z, s, lean) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * s, 0.07 * s, 0.4 * s, 8), mat.bark);
    trunk.position.y = 0.2 * s;
    g.add(trunk);
    const tiers = [
      { y: 0.55, r: 0.62, h: 0.62 },
      { y: 0.95, r: 0.48, h: 0.55 },
      { y: 1.32, r: 0.32, h: 0.46 }
    ];
    tiers.forEach((t, i) => {
      const geo = new THREE.ConeGeometry(t.r * s, t.h * s, 22, 3, false);
      const p = geo.attributes.position;
      const v = new THREE.Vector3();
      for (let k = 0; k < p.count; k++) {
        v.fromBufferAttribute(p, k);
        const n = noise3(v.x * 6 + i, v.y * 6, v.z * 6) * 0.05 * s;
        p.setXYZ(k, v.x + v.x * n, v.y + n * 0.4, v.z + v.z * n);
      }
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, i % 2 ? mat.spruce : mat.spruceSoft);
      m.position.y = t.y * s;
      m.castShadow = true;
      g.add(m);
    });
    g.position.set(x, 0, z);
    g.scale.setScalar(1);
    g.rotation.z = lean;
    return g;
  }
  const pines = new THREE.Group();
  pines.add(pine(-1.95, -1.5, 0.9, 0.03));
  pines.add(pine(-2.45, -0.7, 0.66, -0.04));
  pines.add(pine(1.95, -1.7, 0.78, -0.02));
  world.add(pines);

  /* ---------- fairy lights on a pine-pole string ---------- */
  const lights = new THREE.Group();
  const poleGeo = new THREE.CylinderGeometry(0.018, 0.022, 1.5, 7);
  const poleL = new THREE.Mesh(poleGeo, mat.bark);
  poleL.position.set(-2.5, 0.75, -1.05);
  const poleR = poleL.clone();
  poleR.position.set(2.55, 0.75, -1.2);
  lights.add(poleL, poleR);

  const wireCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.5, 1.44, -1.1),
    new THREE.Vector3(-1.4, 1.24, -1.05),
    new THREE.Vector3(-0.4, 1.1, -1.08),
    new THREE.Vector3(0.7, 1.22, -1.15),
    new THREE.Vector3(1.7, 1.32, -1.2),
    new THREE.Vector3(2.5, 1.44, -1.25)
  ]);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(wireCurve, 80, 0.006, 5, false), new THREE.MeshStandardMaterial({ color: 0x2a2a24, roughness: 0.8 }));
  lights.add(wire);

  const bulbGeo = new THREE.SphereGeometry(0.032, 12, 10);
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xffd48a, emissive: 0xf59e0b, emissiveIntensity: 3.2, roughness: 0.4 });
  const bulbCount = 30;
  const bulbs = new THREE.InstancedMesh(bulbGeo, bulbMat, bulbCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < bulbCount; i++) {
    const t = i / (bulbCount - 1);
    const p = wireCurve.getPoint(t);
    const sag = Math.sin(t * Math.PI) * 0.02;
    dummy.position.set(p.x, p.y - 0.028 - sag, p.z);
    dummy.scale.setScalar(0.85 + Math.sin(i * 1.7) * 0.15);
    dummy.updateMatrix();
    bulbs.setMatrixAt(i, dummy.matrix);
  }
  lights.add(bulbs);

  const warm = new THREE.PointLight(0xf59e0b, 3.6, 4.4, 2);
  warm.position.set(-0.4, 1.18, -1.0);
  const warm2 = new THREE.PointLight(0xffcf8a, 2.2, 3.4, 2);
  warm2.position.set(1.8, 1.24, -1.15);
  lights.add(warm, warm2);
  world.add(lights);

  /* ---------- snow dust in the air ---------- */
  const snowCount = 620;
  const snowGeo = new THREE.BufferGeometry();
  const snowPos = new Float32Array(snowCount * 3);
  const snowSeed = new Float32Array(snowCount);
  for (let i = 0; i < snowCount; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 10;
    snowPos[i * 3 + 1] = Math.random() * 4.6;
    snowPos[i * 3 + 2] = (Math.random() - 0.5) * 7;
    snowSeed[i] = Math.random();
  }
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMat = new THREE.PointsMaterial({
    color: 0xdbe7f2, size: 0.026, map: fuzz, transparent: true, opacity: 0.66,
    depthWrite: false, sizeAttenuation: true
  });
  const snowfall = new THREE.Points(snowGeo, snowMat);
  scene.add(snowfall);

  /* ---------- lights ---------- */
  scene.add(new THREE.AmbientLight(0x2b4a42, 0.9));
  const hemi = new THREE.HemisphereLight(0x9fc2d8, 0x06120f, 0.55);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffe3bf, 2.1);
  key.position.set(-3.4, 5.4, 4.2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -4.5; key.shadow.camera.right = 4.5;
  key.shadow.camera.top = 4.5; key.shadow.camera.bottom = -2;
  key.shadow.camera.near = 0.5; key.shadow.camera.far = 16;
  key.shadow.bias = -0.0012;
  key.shadow.radius = 3;
  scene.add(key);

  const rimL = new THREE.DirectionalLight(0x8fb8d8, 1.0);
  rimL.position.set(4.2, 2.6, -3.4);
  scene.add(rimL);

  const rimWarm = new THREE.DirectionalLight(0xff9d6b, 0.7);
  rimWarm.position.set(-4, 1.6, -3);
  scene.add(rimWarm);

  const candle = new THREE.SpotLight(0xffb066, 22, 9, 0.62, 0.85, 1.6);
  candle.position.set(2.4, 3.4, 2.6);
  candle.target.position.set(0.2, 1.0, 0);
  scene.add(candle, candle.target);

  /* ---------- orbit + scroll ---------- */
  let yaw = -0.12, pitch = -0.03;
  let yawTarget = yaw, pitchTarget = pitch;
  let camZ = camBase.z, camZTarget = camBase.z, camYT = camBase.y;
  let dragging = false, lastX = 0, lastY = 0, moved = 0;
  let visible = true;

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY;
    canvas.classList.add('is-drag');
    canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    moved += Math.abs(dx) + Math.abs(dy);
    yawTarget += dx * 0.0052;
    pitchTarget = Math.max(-0.28, Math.min(0.2, pitchTarget + dy * 0.0028));
  });
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove('is-drag');
    if (moved < 6) poke(e);
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', () => { dragging = false; canvas.classList.remove('is-drag'); });
  canvas.addEventListener('pointerleave', () => { dragging = false; canvas.classList.remove('is-drag'); });

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let poked = false;
  function poke(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects([...parcels.children, man], true);
    if (!hits.length) return;
    if (window.NoriAudio) window.NoriAudio.chime();
    if (poked || !window.noriToast) return;
    poked = true;
    window.noriToast('Wrapped in the studio', 'Cotton ribbon, unbleached tissue, a hand-numbered tag. Nothing plastic.', 'check');
  }

  document.getElementById('resetView')?.addEventListener('click', () => {
    yawTarget = -0.12; pitchTarget = -0.03; camZTarget = camBase.z;
    if (window.noriToast) window.noriToast('View reset', 'Back to the studio camera.', 'info');
  });

  function onScroll() {
    const r = host.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < 0 || r.top > vh) return;
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    camZTarget = camBase.z - 0.85 * (p - 0.5) * 2 * 0.5;
    camYT = camBase.y + 0.12 * (p - 0.5);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- fit ---------- */
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const narrow = w / h < 0.9;
    camera.fov = narrow ? 42 : 34;
    camera.updateProjectionMatrix();
    camBase.set(0.15, narrow ? 2.75 : 2.5, narrow ? 8.2 : 8.5);
    camZTarget = camBase.z;
  }
  resize();
  window.addEventListener('resize', resize);

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(host);

  /* ---------- loop ---------- */
  const clock = new THREE.Clock();
  let raf = null, t = 0;

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    if (!dragging && !reduce.matches) yawTarget += dt * 0.028;
    yaw += (yawTarget - yaw) * 0.075;
    pitch += (pitchTarget - pitch) * 0.075;
    world.rotation.y = yaw;
    world.rotation.x = pitch;

    camZ += (camZTarget - camZ) * 0.06;
    camera.position.z = camZ;
    camera.position.y += (camYT - camera.position.y) * 0.05;
    camera.lookAt(look);

    // snow
    if (!reduce.matches) {
      const p = snowGeo.attributes.position;
      for (let i = 0; i < snowCount; i++) {
        let y = p.getY(i) - dt * (0.06 + snowSeed[i] * 0.1);
        let x = p.getX(i) + Math.sin(t * 0.35 + snowSeed[i] * 8) * dt * 0.035;
        if (y < -0.1) { y = 4.6; x = (Math.random() - 0.5) * 10; }
        p.setY(i, y); p.setX(i, x);
      }
      p.needsUpdate = true;
      bulbs.material.emissiveIntensity = 2.9 + Math.sin(t * 1.6) * 0.55;
      warm.intensity = 3.4 + Math.sin(t * 1.6 + 1) * 0.5;
    }
    renderer.render(scene, camera);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        visible = en.isIntersecting;
        if (visible && !raf) frame();
      });
    }, { threshold: 0.02 }).observe(host);
  }
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });

  renderer.render(scene, camera);
  frame();
  window.__noriStage = { scene, camera, world, man, parcels, renderer };
  if (reduce.matches) {
    // one honest frame; interactions still redraw
    cancelAnimationFrame(raf); raf = null;
    renderer.render(scene, camera);
  }
}

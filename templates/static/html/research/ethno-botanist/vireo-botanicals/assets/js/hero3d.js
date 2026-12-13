/* Vireo Botanicals — the tactile model.
   A needle-felt glasshouse built from procedural geometry: wool moss, cupped
   stitched leaves, coral mushrooms, a glass cloche and drifting spores.
   No models, no images, no external assets. Three.js r160. */

import * as THREE from '../vendor/three.module.min.js';

const COL = {
  moss: 0x2f7a52,
  mossDark: 0x1a5238,
  mossLight: 0x5fae78,
  leaf: [0x2e7d4f, 0x3f9d65, 0x57b478, 0x246b46, 0x6ec185, 0x8fc85f],
  cream: 0xf1e7cf,
  coral: 0xff4d2e,
  wood: 0x8a6647,
  stone: 0x6f8577,
  lime: 0xd9ff33,
};

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function feltTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#8c8c8c';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 9000; i++) {
    const v = 115 + Math.random() * 120;
    ctx.fillStyle = `rgba(${v},${v},${v},${0.3 + Math.random() * 0.45})`;
    ctx.beginPath();
    ctx.arc(Math.random() * 256, Math.random() * 256, Math.random() * 1.6 + 0.25, 0, 6.283);
    ctx.fill();
  }
  for (let i = 0; i < 1100; i++) {
    ctx.fillStyle = `rgba(50,50,50,${0.1 + Math.random() * 0.2})`;
    ctx.beginPath();
    ctx.arc(Math.random() * 256, Math.random() * 256, Math.random() * 2.6 + 0.5, 0, 6.283);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = 4;
  return tex;
}

function softSprite(inner = 'rgba(240,255,245,.95)') {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, inner);
  g.addColorStop(0.42, 'rgba(220,248,226,.42)');
  g.addColorStop(1, 'rgba(220,248,226,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/* a cupped, rounded felt leaf with a thick bevel */
function leafGeometry(len, wid) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(-wid * 0.5, len * 0.1, -wid * 1.0, len * 0.34, -wid * 0.95, len * 0.68);
  s.bezierCurveTo(-wid * 0.9, len * 0.95, -wid * 0.32, len * 1.02, 0, len * 0.9);
  s.bezierCurveTo(wid * 0.32, len * 1.02, wid * 0.9, len * 0.95, wid * 0.95, len * 0.68);
  s.bezierCurveTo(wid * 1.0, len * 0.34, wid * 0.5, len * 0.1, 0, 0);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.05, bevelEnabled: true, bevelThickness: 0.028, bevelSize: 0.03,
    bevelSegments: 4, curveSegments: 16,
  });
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const t = Math.min(1, Math.max(0, y / len));
    /* cup the blade away from the midrib and taper the tip */
    p.setZ(i, p.getZ(i) - Math.pow(t, 1.7) * 0.08 - Math.abs(x) * 0.045);
    p.setX(i, x * (1 - 0.06 * t));
  }
  geo.computeVertexNormals();
  return geo;
}

export function createTerrarium(canvas, opts = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    const note = document.createElement('div');
    note.className = 'mesh-fallback';
    note.textContent = 'The felt model needs WebGL. The archive is still open.';
    canvas.parentElement.appendChild(note);
    return null;
  }

  const still = reduce();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;

  const felt = feltTexture();
  const feltMat = (color, extra = {}) => new THREE.MeshStandardMaterial({
    color, roughness: 0.98, metalness: 0, bumpMap: felt, bumpScale: 0.035, ...extra,
  });

  /* -------------------------------------------------------------- lights -- */
  scene.add(new THREE.HemisphereLight(0xd8f5e6, 0x05170f, 1.45));
  const key = new THREE.DirectionalLight(0xfff3e2, 1.85);
  key.position.set(2.8, 5.4, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -2.6;
  key.shadow.camera.right = 2.6;
  key.shadow.camera.top = 3.6;
  key.shadow.camera.bottom = -1.2;
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 14;
  key.shadow.bias = -0.0009;
  key.shadow.radius = 4;
  scene.add(key);

  const coralRim = new THREE.PointLight(0xff6a45, 9, 8, 2);
  coralRim.position.set(-2.2, 1.2, 2.0);
  scene.add(coralRim);
  const limeFill = new THREE.PointLight(0xd9ff33, 6, 7, 2);
  limeFill.position.set(1.9, 2.1, -1.4);
  scene.add(limeFill);
  const under = new THREE.PointLight(0x7fe3b0, 2.2, 4, 2);
  under.position.set(0, -0.4, 1.2);
  scene.add(under);

  const root = new THREE.Group();
  scene.add(root);

  /* --------------------------------------------------------------- floor -- */
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext('2d');
  const sg = sctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  sg.addColorStop(0, 'rgba(0,0,0,.62)');
  sg.addColorStop(0.55, 'rgba(0,0,0,.3)');
  sg.addColorStop(1, 'rgba(0,0,0,0)');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 128, 128);
  const contact = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 3.4),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false })
  );
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = 0.004;
  root.add(contact);

  const shadowPlane = new THREE.Mesh(new THREE.CircleGeometry(2.4, 40), new THREE.ShadowMaterial({ opacity: 0.32 }));
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.01;
  shadowPlane.receiveShadow = true;
  root.add(shadowPlane);

  /* --------------------------------------------------------------- base -- */
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.93, 0.17, 64), feltMat(COL.wood));
  base.position.y = 0.085;
  base.castShadow = true;
  base.receiveShadow = true;
  root.add(base);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.89, 0.032, 10, 72), feltMat(0x6d4f36));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.17;
  rim.castShadow = true;
  root.add(rim);

  const stitchGeo = new THREE.BoxGeometry(0.045, 0.015, 0.015);
  const stitchMat = new THREE.MeshStandardMaterial({ color: COL.coral, roughness: 0.9, emissive: 0x2a0a04 });
  const stitches = new THREE.InstancedMesh(stitchGeo, stitchMat, 48);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.915, 0.175, Math.sin(a) * 0.915);
    dummy.rotation.set(0, -a, 0);
    dummy.updateMatrix();
    stitches.setMatrixAt(i, dummy.matrix);
  }
  root.add(stitches);

  /* --------------------------------------------------------------- moss -- */
  const mossGeo = new THREE.SphereGeometry(0.84, 96, 64);
  const pos = mossGeo.attributes.position;
  const vtmp = new THREE.Vector3();
  const colors = [];
  const dark = new THREE.Color(COL.mossDark);
  const mid = new THREE.Color(COL.moss);
  const light = new THREE.Color(COL.mossLight);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    vtmp.fromBufferAttribute(pos, i);
    const n = 0.03 + 0.05 * Math.sin(vtmp.x * 9.1) * Math.cos(vtmp.z * 8.3) + 0.025 * Math.sin(vtmp.y * 13.0);
    vtmp.multiplyScalar(1 + n);
    pos.setXYZ(i, vtmp.x, vtmp.y, vtmp.z);
    const t = Math.min(1, Math.max(0, (vtmp.y + 0.6) / 1.2));
    const noise = 0.5 + 0.5 * Math.sin(vtmp.x * 21 + vtmp.z * 17);
    c.copy(dark).lerp(mid, Math.min(1, t * 1.5)).lerp(light, noise * t * 0.55);
    colors.push(c.r, c.g, c.b);
  }
  mossGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  mossGeo.computeVertexNormals();
  const moss = new THREE.Mesh(mossGeo, feltMat(0xffffff, { vertexColors: true, flatShading: false }));
  moss.scale.set(1, 0.34, 1);
  moss.position.y = 0.25;
  moss.castShadow = true;
  moss.receiveShadow = true;
  root.add(moss);

  /* moss tufts, dense and lighter toward the crown */
  const tuftGeo = new THREE.SphereGeometry(0.032, 8, 6);
  const tufts = new THREE.InstancedMesh(tuftGeo, feltMat(0x62b07c), 150);
  for (let i = 0; i < 150; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 0.76;
    const y = 0.29 + (1 - r) * 0.12 + Math.random() * 0.02;
    dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    dummy.scale.setScalar(0.55 + Math.random() * 1.15);
    dummy.rotation.set(Math.random(), Math.random(), Math.random());
    dummy.updateMatrix();
    tufts.setMatrixAt(i, dummy.matrix);
  }
  tufts.castShadow = true;
  root.add(tufts);

  /* a scatter of coral felt flowers */
  const flowerStem = new THREE.CylinderGeometry(0.007, 0.009, 0.1, 5);
  const flowerHead = new THREE.SphereGeometry(0.028, 10, 8);
  const stemMat = feltMat(0x4e9a68);
  const headMat = feltMat(COL.coral, { emissive: 0x1c0500 });
  for (let i = 0; i < 7; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 0.26 + Math.random() * 0.5;
    const g = new THREE.Group();
    const st = new THREE.Mesh(flowerStem, stemMat);
    st.position.y = 0.05;
    g.add(st);
    const hd = new THREE.Mesh(flowerHead, headMat);
    hd.position.y = 0.11;
    hd.castShadow = true;
    g.add(hd);
    g.position.set(Math.cos(a) * r, 0.33, Math.sin(a) * r);
    g.scale.setScalar(0.8 + Math.random() * 0.7);
    root.add(g);
  }

  /* -------------------------------------------------------------- plants -- */
  const leaves = [];
  const ribMat = new THREE.MeshStandardMaterial({ color: 0x86c996, roughness: 1 });
  const veinMat = new THREE.MeshStandardMaterial({ color: 0xe8f3d8, roughness: 1 });

  function plantLeaf(parent, { len, wid, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0 }) {
    const holder = new THREE.Group();
    holder.position.set(x, y, z);
    holder.rotation.set(rx, ry, rz, 'YXZ');
    const mesh = new THREE.Mesh(leafGeometry(len, wid), feltMat(color));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    holder.add(mesh);

    /* stitched midrib and two pairs of veins on the visible face */
    const ribCount = 9;
    const seg = new THREE.BoxGeometry(0.014, (len * 0.7) / ribCount * 0.62, 0.009);
    for (let k = 0; k < ribCount; k++) {
      const t = 0.06 + (k / ribCount) * 0.74;
      const m = new THREE.Mesh(seg, ribMat);
      m.position.set(0, len * t, 0.052 - Math.pow(t, 1.7) * 0.08);
      m.rotation.z = 0.03 * Math.sin(k * 2.1);
      holder.add(m);
    }
    for (let k = 1; k <= 2; k++) {
      const t = 0.26 + k * 0.18;
      const side = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.34, 0.008, 0.006), veinMat);
      side.position.set(wid * 0.17, len * t, 0.05 - Math.pow(t, 1.7) * 0.08);
      side.rotation.z = -0.5;
      holder.add(side);
      const side2 = side.clone();
      side2.position.x *= -1;
      side2.rotation.z = 0.5;
      holder.add(side2);
    }
    parent.add(holder);
    leaves.push({ leaf: holder, phase: leaves.length * 0.8, baseTilt: rx, baseRz: rz });
    return holder;
  }

  /* a hand of broad felt leaves, most of them turned toward the front */
  const leafPlan = [
    { len: 1.46, wid: 0.68, x: -0.3, z: -0.16, rx: 0.12, ry: -0.16, c: 2 },
    { len: 1.54, wid: 0.7, x: 0.16, z: -0.2, rx: 0.06, ry: 0.08, c: 1 },
    { len: 1.26, wid: 0.6, x: 0.44, z: -0.02, rx: 0.2, ry: 0.5, c: 0 },
    { len: 1.12, wid: 0.56, x: -0.44, z: 0.04, rx: 0.26, ry: -0.55, c: 3 },
    { len: 1.0, wid: 0.5, x: 0.04, z: 0.16, rx: 0.4, ry: 0.04, c: 4 },
    { len: 0.8, wid: 0.44, x: -0.2, z: 0.3, rx: 0.58, ry: -0.28, c: 5 },
  ];
  const plantGroup = new THREE.Group();
  plantGroup.position.y = 0.3;
  leafPlan.forEach((sp) => {
    plantLeaf(plantGroup, { len: sp.len, wid: sp.wid, color: COL.leaf[sp.c], x: sp.x, y: 0, z: sp.z, rx: sp.rx, ry: sp.ry });
  });

  /* two tall straps behind, nearly upright, to reach into the dome */
  [
    { len: 1.9, wid: 0.24, x: -0.56, z: -0.34, rx: 0.02, ry: -0.35, c: 1 },
    { len: 1.7, wid: 0.22, x: 0.6, z: -0.26, rx: 0.08, ry: 0.5, c: 2 },
  ].forEach((sp) => {
    plantLeaf(plantGroup, { len: sp.len, wid: sp.wid, color: COL.leaf[sp.c], x: sp.x, y: 0, z: sp.z, rx: sp.rx, ry: sp.ry });
  });
  root.add(plantGroup);

  /* one tree-fern frond on the left, arching and coiling */
  function frond(baseAngle, lean, height, tint, phase) {
    const g = new THREE.Group();
    const pts = [];
    for (let i = 0; i <= 5; i++) {
      const t = i / 5;
      pts.push(new THREE.Vector3(-Math.sin(t * 1.4) * lean * 0.22, t * height, -lean * 0.03 * t));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const rachis = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 20, 0.016, 6),
      new THREE.MeshStandardMaterial({ color: tint, roughness: 1 })
    );
    rachis.castShadow = true;
    g.add(rachis);
    const pinGeo = leafGeometry(0.26, 0.15);
    const pinMat = feltMat(tint);
    for (let i = 2; i <= 8; i++) {
      const t = i / 9;
      const p = curve.getPoint(t);
      const side = i % 2 ? 1 : -1;
      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.position.copy(p);
      pin.rotation.set(0.3, baseAngle + side * 0.6, side * 1.0 * (1 - t * 0.3), 'YXZ');
      pin.scale.setScalar(0.95 - t * 0.35);
      pin.castShadow = true;
      g.add(pin);
    }
    const tip = curve.getPoint(0.99);
    const coil = [];
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI * 2.1;
      const r = 0.1 * (1 - i / 30);
      coil.push(new THREE.Vector3(tip.x + Math.cos(a) * r, tip.y + Math.sin(a) * r - 0.01, tip.z));
    }
    g.add(new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coil), 36, 0.009, 5),
      new THREE.MeshStandardMaterial({ color: tint, roughness: 1 })
    ));
    g.position.set(-0.3, 0.3, 0.26);
    root.add(g);
    leaves.push({ leaf: g, phase, baseTilt: 0, baseRz: 0, hinge: true });
    return g;
  }
  frond(0.5, 0.55, 1.28, 0x4aa96f, 1.2);

  /* ------------------------------------------------------------ mushrooms -- */
  function mushroom(x, z, scale, capColor) {
    const g = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.24, 12), feltMat(COL.cream));
    stem.position.y = 0.12;
    stem.castShadow = true;
    g.add(stem);
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
      feltMat(capColor, { emissive: 0x1a0400 })
    );
    cap.scale.set(1, 0.82, 1);
    cap.position.y = 0.24;
    cap.castShadow = true;
    g.add(cap);
    const spotGeo = new THREE.SphereGeometry(0.016, 8, 6);
    const spotMat = feltMat(COL.cream);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.4;
      const rr = i % 2 === 0 ? 0.07 : 0.042;
      const spot = new THREE.Mesh(spotGeo, spotMat);
      spot.position.set(Math.cos(a) * rr, 0.265 + rr * 0.32, Math.sin(a) * rr);
      g.add(spot);
    }
    g.position.set(x, 0.36, z);
    g.scale.setScalar(scale);
    root.add(g);
    return g;
  }
  mushroom(-0.38, 0.46, 1.15, COL.coral);
  mushroom(-0.12, 0.56, 0.8, 0xe8674a);
  mushroom(0.46, 0.4, 0.95, 0xff6b4d);
  mushroom(0.62, 0.2, 0.62, COL.coral);

  /* -------------------------------------------------------------- pebbles -- */
  const pebbleMat = feltMat(COL.stone, { flatShading: true });
  [[0.5, -0.34, 0.13], [0.3, -0.5, 0.09], [-0.56, -0.3, 0.1]].forEach(([x, z, s], i) => {
    const p = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), pebbleMat);
    p.position.set(x, 0.33, z);
    p.scale.y = 0.62;
    p.rotation.set(i, i * 2, i * 0.6);
    p.castShadow = true;
    p.receiveShadow = true;
    root.add(p);
  });

  /* a felt ladybird on the front moss */
  const lady = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), feltMat(COL.coral, { emissive: 0x220500 }));
  body.scale.set(1, 0.72, 1.2);
  lady.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), feltMat(0x14251c));
  head.position.set(0, 0.005, 0.055);
  lady.add(head);
  const dotGeo = new THREE.SphereGeometry(0.011, 8, 6);
  const dotMat = feltMat(0x14251c);
  [[-0.022, 0.03], [0.022, 0.03], [-0.018, -0.02], [0.018, -0.02]].forEach(([x, z]) => {
    const d = new THREE.Mesh(dotGeo, dotMat);
    d.position.set(x, 0.032, z);
    lady.add(d);
  });
  lady.position.set(0.15, 0.33, 0.55);
  lady.rotation.y = 0.5;
  root.add(lady);

  /* --------------------------------------------------------------- cloche -- */
  const glass = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      varying vec3 vN; varying vec3 vV;
      void main() {
        vN = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vN; varying vec3 vV; uniform float uTime;
      void main() {
        float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.4);
        vec3 tint = mix(vec3(0.5, 0.86, 0.7), vec3(0.94, 1.0, 0.96), f);
        float band = smoothstep(0.62, 1.0, 0.5 + 0.5 * sin(vN.y * 11.0 + uTime * 0.18));
        gl_FragColor = vec4(tint, 0.03 + f * 0.46 + band * 0.012);
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.04, 64, 48, 0, Math.PI * 2, 0, Math.PI / 2), glass);
  dome.scale.set(1, 2.24, 1);
  dome.position.y = 0.18;
  root.add(dome);

  const domeRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.045, 0.013, 10, 90),
    new THREE.MeshStandardMaterial({ color: 0xe6fff1, roughness: 0.18, metalness: 0.05, transparent: true, opacity: 0.6 })
  );
  domeRim.rotation.x = Math.PI / 2;
  domeRim.position.y = 0.19;
  root.add(domeRim);

  const knob = new THREE.Mesh(
    new THREE.TorusGeometry(0.095, 0.028, 12, 32),
    new THREE.MeshStandardMaterial({ color: 0xeafff2, roughness: 0.2, transparent: true, opacity: 0.75 })
  );
  knob.position.y = 0.18 + 1.04 * 2.24 + 0.01;
  knob.rotation.x = Math.PI / 2;
  root.add(knob);

  /* --------------------------------------------------------------- spores -- */
  const sporeCount = 120;
  const sporeGeo = new THREE.BufferGeometry();
  const sporePos = new Float32Array(sporeCount * 3);
  const sporeSeed = [];
  for (let i = 0; i < sporeCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 0.3 + Math.random() * 1.5;
    sporePos[i * 3] = Math.cos(a) * r;
    sporePos[i * 3 + 1] = Math.random() * 3.0;
    sporePos[i * 3 + 2] = Math.sin(a) * r * 0.8 - 0.2;
    sporeSeed.push({ speed: 0.05 + Math.random() * 0.1, phase: Math.random() * 6.28, r, a });
  }
  sporeGeo.setAttribute('position', new THREE.BufferAttribute(sporePos, 3));
  const spores = new THREE.Points(sporeGeo, new THREE.PointsMaterial({
    color: COL.lime, size: 0.024, transparent: true, opacity: 0.55,
    depthWrite: false, sizeAttenuation: true, map: softSprite('rgba(233,255,120,.95)'), blending: THREE.AdditiveBlending,
  }));
  root.add(spores);

  /* ----------------------------------------------------------------- mist -- */
  const mistCount = 100;
  const mistGeo = new THREE.BufferGeometry();
  const mistPos = new Float32Array(mistCount * 3);
  const mistSeed = [];
  for (let i = 0; i < mistCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * 0.72;
    mistPos[i * 3] = Math.cos(a) * r;
    mistPos[i * 3 + 1] = 0.34 + Math.random() * 0.25;
    mistPos[i * 3 + 2] = Math.sin(a) * r;
    mistSeed.push({ a, r, speed: 0.3 + Math.random() * 0.7, delay: Math.random() * 0.8 });
  }
  mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPos, 3));
  const mistMat = new THREE.PointsMaterial({
    color: 0xeffff5, size: 0.11, transparent: true, opacity: 0,
    depthWrite: false, map: softSprite(), blending: THREE.AdditiveBlending,
  });
  const mist = new THREE.Points(mistGeo, mistMat);
  root.add(mist);
  let mistT = -1;

  /* ------------------------------------------------------------- framing -- */
  const targetY = 1.12;
  function fit() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    const dH = 1.42 / tan;
    const dW = 1.12 / (tan * aspect);
    const dist = Math.max(dH, dW) * 1.08;
    camera.position.set(0, targetY + dist * 0.09, dist);
    camera.lookAt(0, targetY, 0);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  }
  fit();

  /* ---------------------------------------------------------- interaction -- */
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let moved = 0;
  let rotY = 0;
  let rotX = 0;
  let targetRotY = 0;
  let targetRotX = 0;
  let pointerX = 0;
  let pointerY = 0;
  let hover = false;

  const onDown = (e) => {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
    canvas.style.cursor = 'grabbing';
  };
  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    pointerX = (e.clientX - r.left) / r.width - 0.5;
    pointerY = (e.clientY - r.top) / r.height - 0.5;
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    moved += Math.abs(dx) + Math.abs(dy);
    targetRotY += dx * 0.008;
    targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.003, -0.14, 0.14);
  };
  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    canvas.style.cursor = 'grab';
    if (moved < 6) burst();
  };
  canvas.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointerenter', () => { hover = true; });
  canvas.addEventListener('pointerleave', () => { hover = false; });

  function burst() {
    mistT = 0;
    if (opts.onMist) opts.onMist();
  }

  /* ---------------------------------------------------------------- loop -- */
  const clock = new THREE.Clock();
  let visible = true;
  new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.05 }).observe(canvas);
  const ro = new ResizeObserver(() => fit());
  ro.observe(canvas);
  /* the first layout can settle a frame later */
  setTimeout(fit, 120);
  setTimeout(fit, 600);

  let raf = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (!visible) return;
    const t = clock.getElapsedTime();

    if (!still && !dragging) targetRotY += 0.0014;
    rotY += (targetRotY + pointerX * (hover ? 0.26 : 0.1) - rotY) * 0.06;
    rotX += (targetRotX - pointerY * 0.05 - rotX) * 0.06;
    root.rotation.y = rotY;
    root.rotation.x = rotX;

    if (!still) {
      leaves.forEach(({ leaf, phase, baseTilt, baseRz, hinge }) => {
        if (hinge) {
          leaf.rotation.z = Math.sin(t * 0.45 + phase) * 0.03;
          return;
        }
        leaf.rotation.x = baseTilt + Math.sin(t * 0.7 + phase) * 0.03;
        leaf.rotation.z = baseRz + Math.sin(t * 0.45 + phase * 1.3) * 0.045;
      });
      const sp = sporeGeo.attributes.position;
      for (let i = 0; i < sporeCount; i++) {
        const s = sporeSeed[i];
        let y = sp[i * 3 + 1] + s.speed * 0.005;
        if (y > 3.1) y = 0.2;
        sp[i * 3 + 1] = y;
        sp[i * 3] = Math.cos(s.a + t * 0.06 + s.phase) * s.r;
        sp[i * 3 + 2] = Math.sin(s.a + t * 0.05 + s.phase) * s.r * 0.8 - 0.2;
      }
      sp.needsUpdate = true;
      glass.uniforms.uTime.value = t;
    }

    if (mistT >= 0) {
      mistT += 0.016;
      const life = 2.4;
      const p = Math.min(1, mistT / life);
      mistMat.opacity = Math.sin(p * Math.PI) * 0.55;
      const mp = mistGeo.attributes.position;
      for (let i = 0; i < mistCount; i++) {
        const s = mistSeed[i];
        const local = Math.max(0, p - s.delay * 0.2);
        mp[i * 3] = Math.cos(s.a) * s.r * (1 + local * 0.7);
        mp[i * 3 + 1] = 0.34 + local * s.speed * 1.9;
        mp[i * 3 + 2] = Math.sin(s.a) * s.r * (1 + local * 0.7);
      }
      mp.needsUpdate = true;
      if (mistT > life) { mistT = -1; mistMat.opacity = 0; }
    }

    renderer.render(scene, camera);
  };
  loop();

  return {
    mist: burst,
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
    },
  };
}

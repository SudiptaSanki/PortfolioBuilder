// Atelier Plume — Pavilion Study 07: a cobalt ink-wash 3D exhibition pavilion floating
// over the graph-paper drafting sheet. Dependency-free Three.js (r170) factory.
//
// createPavilionStage({ canvas, host, pinsLayer, pins, reduced, onFrame, onReady })
//   pins: [{ id: '01', pos: { x, y, z } }]  — projected to HTML buttons in pinsLayer.
// Returns { setMode, getMode, resetView, renderNow, destroy, getState }.

import * as THREE from 'three';

export const MODES = [
  { id: 'ink', label: 'Ink Wash', hint: 'Cobalt toon wash' },
  { id: 'lines', label: 'Drafting Lines', hint: 'Blueprint edges' },
  { id: 'redline', label: 'Redline Review', hint: 'Spans + circulation' }
];

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ------------------------------------------------------------------------------------------------
   Ink toon shader: three cobalt bands + paper rim + light print grain.
------------------------------------------------------------------------------------------------ */
const INK_VERT = /* glsl */ `
  varying vec3 vNw;
  varying vec3 vWorld;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vNw = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const INK_FRAG = /* glsl */ `
  uniform vec3 uLit;
  uniform vec3 uMid;
  uniform vec3 uShade;
  uniform vec3 uLight;
  uniform float uGrain;
  uniform float uOpacity;
  varying vec3 vNw;
  varying vec3 vWorld;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 34.56);
    return fract(p.x * p.y);
  }

  void main() {
    vec3 n = normalize(vNw);
    if (!gl_FrontFacing) n = -n;
    vec3 L = normalize(uLight);
    float d = dot(n, L);
    float t = clamp(d * 0.5 + 0.5, 0.0, 1.0);
    float s1 = smoothstep(0.38, 0.45, t);
    float s2 = smoothstep(0.64, 0.71, t);
    vec3 col = mix(uShade, uMid, s1);
    col = mix(col, uLit, s2);

    vec3 V = normalize(cameraPosition - vWorld);
    float rim = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 2.6);
    col = mix(col, uLit, rim * 0.32);

    float g = hash21(floor(gl_FragCoord.xy * 0.72));
    col += (g - 0.5) * uGrain;

    gl_FragColor = vec4(col, uOpacity);
    #include <colorspace_fragment>
  }
`;

function makeInkMat({ lit, mid, shade, opacity = 1, grain = 0.035, light }) {
  return new THREE.ShaderMaterial({
    vertexShader: INK_VERT,
    fragmentShader: INK_FRAG,
    uniforms: {
      uLit: { value: new THREE.Color(lit) },
      uMid: { value: new THREE.Color(mid) },
      uShade: { value: new THREE.Color(shade) },
      uLight: { value: light.clone() },
      uGrain: { value: grain },
      uOpacity: { value: opacity }
    },
    transparent: opacity < 1,
    depthWrite: opacity >= 1,
    side: THREE.FrontSide
  });
}

/* ------------------------------------------------------------------------------------------------
   Geometry helpers
------------------------------------------------------------------------------------------------ */
function extrudeWall(shapePts, depth) {
  const shape = new THREE.Shape();
  shapePts.forEach(([x, y], i) => {
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, steps: 1 });
  return geo;
}

function latheProfile(pts, segments = 20) {
  return new THREE.LatheGeometry(
    pts.map(([r, y]) => new THREE.Vector2(r, y)),
    segments
  );
}

const SHADOW_TEX = (() => {
  // Soft cobalt ink-wash pool under the floating pavilion (radial alpha).
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
  g.addColorStop(0, 'rgba(30, 78, 216, 0.42)');
  g.addColorStop(0.45, 'rgba(30, 78, 216, 0.22)');
  g.addColorStop(0.8, 'rgba(30, 78, 216, 0.06)');
  g.addColorStop(1, 'rgba(30, 78, 216, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
})();

/* ------------------------------------------------------------------------------------------------
   createPavilionStage
------------------------------------------------------------------------------------------------ */
export function createPavilionStage({ canvas, host, pinsLayer, pins = [], reduced = false, onFrame, onReady }) {
  // --- Renderer -------------------------------------------------------------------------------
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false
    });
  } catch (err) {
    host.dataset.webgl = '0';
    host.classList.add('no-webgl');
    return {
      setMode() {},
      getMode: () => 'ink',
      resetView() {},
      renderNow() {},
      destroy() {},
      getState: () => ({ webgl: false })
    };
  }
  host.dataset.webgl = '1';
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  const maxDpr = 1.5;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(27, 1, 0.1, 140);
  const LIGHT = new THREE.Vector3(-0.5, 0.82, 0.52).normalize();

  /* --- Palettes / materials ------------------------------------------------------------------ */
  const mats = {
    ink: {
      floor: makeInkMat({ lit: '#FAFCFF', mid: '#D2DFF9', shade: '#9FB8EF', light: LIGHT, grain: 0.028 }),
      shell: makeInkMat({ lit: '#F4F8FF', mid: '#B7CAF3', shade: '#5E80DB', light: LIGHT }),
      plinth: makeInkMat({ lit: '#FFFFFF', mid: '#CFDDF8', shade: '#7C99E6', light: LIGHT }),
      struct: makeInkMat({ lit: '#A9C0F4', mid: '#2C59DD', shade: '#14379D', light: LIGHT }),
      exhibit: makeInkMat({ lit: '#89A6EC', mid: '#214ED6', shade: '#0F2C86', light: LIGHT }),
      glass: makeInkMat({ lit: '#C9DBFF', mid: '#7B9CEB', shade: '#4E77E2', light: LIGHT, opacity: 0.46, grain: 0.0 })
    },
    lines: {
      ghost: new THREE.MeshBasicMaterial({ color: '#EDF3FF', transparent: true, opacity: 0.62, depthWrite: true }),
      ghostFloor: new THREE.MeshBasicMaterial({ color: '#E3EDFF', transparent: true, opacity: 0.78, depthWrite: true }),
      glass: new THREE.MeshBasicMaterial({ color: '#8FACF0', transparent: true, opacity: 0.16, depthWrite: false })
    },
    red: {
      ghost: new THREE.MeshBasicMaterial({ color: '#1E4ED8', transparent: true, opacity: 0.055, depthWrite: false }),
      solid: new THREE.MeshBasicMaterial({ color: '#DC2626', transparent: true, opacity: 0.86, depthWrite: true }),
      glass: new THREE.MeshBasicMaterial({ color: '#DC2626', transparent: true, opacity: 0.05, depthWrite: false })
    }
  };

  const edges = {
    ink: new THREE.LineBasicMaterial({ color: '#15307E', transparent: true, opacity: 0.52, depthWrite: false }),
    inkSoft: new THREE.LineBasicMaterial({ color: '#15307E', transparent: true, opacity: 0.32, depthWrite: false }),
    lines: new THREE.LineBasicMaterial({ color: '#1B46C8', transparent: true, opacity: 0.96, depthWrite: false }),
    red: new THREE.LineBasicMaterial({ color: '#B91C1C', transparent: true, opacity: 0.95, depthWrite: false }),
    redFaint: new THREE.LineBasicMaterial({ color: '#1E4ED8', transparent: true, opacity: 0.3, depthWrite: false })
  };

  /* --- Build the pavilion ------------------------------------------------------------------- */
  const pavilion = new THREE.Group();
  scene.add(pavilion);
  const items = []; // { mesh, edges, cat, kind }

  function register(geo, mat, x, y, z, { cat = 'shell', kind = 'solid', rx = 0, ry = 0, rz = 0, edge = true, edgeThreshold = 26 } = {}) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    if (rx) mesh.rotation.x = rx;
    if (ry) mesh.rotation.y = ry;
    if (rz) mesh.rotation.z = rz;
    mesh.frustumCulled = true;
    pavilion.add(mesh);
    let eg = null;
    if (edge) {
      eg = new THREE.LineSegments(new THREE.EdgesGeometry(geo, edgeThreshold), edges.ink);
      eg.position.copy(mesh.position);
      eg.rotation.copy(mesh.rotation);
      eg.renderOrder = 3;
      pavilion.add(eg);
    }
    const it = { mesh, edges: eg, cat, kind };
    items.push(it);
    return it;
  }

  // box helper — y is the BOTTOM of the box
  function box(w, h, d, x, yBottom, z, opts = {}) {
    const geo = new THREE.BoxGeometry(w, h, d);
    return register(geo, mats.ink.shell, x, yBottom + h / 2, z, opts);
  }

  /* --- Slab + sub-base ------------------------------------------------------------------------ */
  box(10.4, 0.28, 7.2, 0, -0.28, 0, { cat: 'floor' });
  box(9.7, 0.16, 6.5, 0, -0.44, 0, { cat: 'floor', edge: false });

  /* --- Terrace deck (structure) --------------------------------------------------------------- */
  box(2.6, 0.72, 3.4, 3.9, 0, -1.9, { cat: 'struct' });
  // slim fascia under the deck edge to catch light
  box(2.64, 0.08, 3.44, 3.9, 0.64, -1.9, { cat: 'struct', edge: false });

  /* --- Roof plate: diagonal cutaway over the hall --------------------------------------------- */
  {
    const pts = [
      [-5.62, -3.94],
      [1.92, -3.94],
      [1.92, -0.7],
      [-0.5, 1.92],
      [-5.62, 1.92]
    ];
    const geo = extrudeWall(pts, 0.18);
    geo.rotateX(Math.PI / 2);
    register(geo, mats.ink.shell, 0, 2.88, 0, { cat: 'struct', edgeThreshold: 20 });
  }

  /* --- Skylights: three lantern frames + glass ------------------------------------------------- */
  function skylight(cx, cz, w, d) {
    const yB = 2.88;
    const fh = 0.26;
    const t = 0.08;
    // long bars
    box(t, fh, d, cx - w / 2 + t / 2, yB, cz, { cat: 'struct' });
    box(t, fh, d, cx + w / 2 - t / 2, yB, cz, { cat: 'struct' });
    // end bars
    box(w, fh, t, cx, yB, cz - d / 2 + t / 2, { cat: 'struct' });
    box(w, fh, t, cx, yB, cz + d / 2 - t / 2, { cat: 'struct' });
    // mullion across the short axis
    box(w - t * 2, 0.06, 0.06, cx, yB + 0.18, cz, { cat: 'struct', edge: false });
    // glass pane
    register(new THREE.BoxGeometry(w - 0.12, 0.035, d - 0.12), mats.ink.glass, cx, yB + fh - 0.03, cz, {
      cat: 'struct',
      kind: 'glass',
      edge: true
    });
  }
  skylight(-4.15, -2.55, 1.15, 1.7);
  skylight(-2.65, -2.55, 1.15, 1.7);
  skylight(-1.12, -2.7, 1.1, 1.35);

  /* --- Roof edge fascia rails (crisp eaves) --------------------------------------------------- */
  box(7.5, 0.08, 0.1, -1.85, 2.62, 1.9, { cat: 'struct' });
  box(0.1, 0.08, 2.6, 1.9, 2.62, -0.7, { cat: 'struct' });

  /* --- Walls ---------------------------------------------------------------------------------- */
  // Back wall: full-height run + low cutaway run
  box(5.6, 2.7, 0.16, -2.4, 0, -3.52, { cat: 'shell' });
  box(2.2, 1.15, 0.16, 1.5, 0, -3.52, { cat: 'shell' });
  // Terrace back parapet
  box(2.6, 1.15, 0.16, 3.9, 0.72, -3.52, { cat: 'shell' });
  // Right (terrace) wall: sloped cutaway from 2.7 down to 1.3 toward the front
  {
    const geo = extrudeWall(
      [
        [-3.6, 0],
        [-0.2, 0],
        [-0.2, 1.3],
        [-3.6, 2.7]
      ],
      0.16
    );
    geo.rotateY(-Math.PI / 2); // shape x -> world z, extrusion -> -x
    register(geo, mats.ink.shell, 5.2, 0, 0, { cat: 'shell', edgeThreshold: 20 });
  }
  // Left wall: sloped cutaway from 2.7 at the back down to 1.45 near the front
  {
    const geo = extrudeWall(
      [
        [-3.6, 0],
        [1.5, 0],
        [1.5, 1.45],
        [-3.6, 2.7]
      ],
      0.16
    );
    geo.rotateY(-Math.PI / 2);
    register(geo, mats.ink.shell, -5.04, 0, 0, { cat: 'shell', edgeThreshold: 20 });
  }
  // Bay pilasters along the inside of the left wall
  const leftTop = (z) => 2.7 - ((z + 3.6) / 5.1) * 1.25;
  [-2.3, -0.9, 0.5].forEach((z) => {
    box(0.11, leftTop(z) - 0.02, 0.14, -4.975, 0, z, { cat: 'struct' });
  });
  // Narrow glass slits between the bays
  [-1.6, -0.2].forEach((z) => {
    register(new THREE.BoxGeometry(0.05, Math.min(1.4, leftTop(z) - 0.75), 0.52), mats.ink.glass, -5.0, 0.55 + Math.min(1.4, leftTop(z) - 0.75) / 2, z, {
      cat: 'shell',
      kind: 'glass',
      edge: false
    });
  });
  // A porthole ring on the left wall (ink accent)
  {
    const geo = new THREE.TorusGeometry(0.3, 0.055, 8, 28);
    register(geo, mats.ink.exhibit, -4.95, 1.42, -3.05, { cat: 'struct', ry: Math.PI / 2, edge: false });
  }

  /* --- Columns, base plates, beams ------------------------------------------------------------ */
  const columns = [
    [-4.85, 1.72, 2.7],
    [-2.65, 1.72, 2.7],
    [-0.65, 1.72, 2.7],
    [0.3, 0.3, 2.7],
    [1.35, -0.42, 2.7]
  ];
  columns.forEach(([x, z, h]) => {
    box(0.16, h, 0.16, x, 0, z, { cat: 'struct' });
    box(0.28, 0.055, 0.28, x, 0, z, { cat: 'struct' });
  });
  // Front beam under the roof edge + diagonal beam
  box(4.6, 0.2, 0.18, -2.6, 2.48, 1.72, { cat: 'struct' });
  {
    // diagonal tie beam from the front beam to the right column
    const a = new THREE.Vector3(-0.4, 2.58, 1.72);
    const b = new THREE.Vector3(1.35, 2.58, -0.42);
    const len = a.distanceTo(b);
    const geo = new THREE.BoxGeometry(0.16, 0.16, len);
    const mesh = register(geo, mats.ink.shell, (a.x + b.x) / 2, a.y, (a.z + b.z) / 2, { cat: 'struct' });
    mesh.mesh.rotation.y = Math.atan2(b.x - a.x, b.z - a.z);
    mesh.edges.rotation.y = mesh.mesh.rotation.y;
  }

  /* --- Entrance steps + gateway (front-left) -------------------------------------------------- */
  const ground = -0.52;
  [
    [-0.13, 3.6, 3.92],
    [-0.26, 3.92, 4.24],
    [-0.39, 4.24, 4.56]
  ].forEach(([top, z0, z1]) => {
    box(2.3, top - ground, 0.32, -3.85, ground, (z0 + z1) / 2, { cat: 'struct' });
  });
  // gateway posts + lintel
  box(0.1, 2.0, 0.1, -5.0, ground, 4.56, { cat: 'struct' });
  box(0.1, 2.0, 0.1, -2.7, ground, 4.56, { cat: 'struct' });
  box(2.5, 0.12, 0.12, -3.85, 1.44, 4.56, { cat: 'struct' });
  box(2.5, 0.06, 0.06, -3.85, 1.1, 4.56, { cat: 'struct', edge: false });

  /* --- Terrace stairs (front of the deck) + rails --------------------------------------------- */
  for (let i = 1; i <= 4; i++) {
    const top = 0.72 - i * 0.144;
    const zc = -0.2 + (i - 0.5) * 0.3;
    box(1.5, top, 0.3, 3.95, 0, zc, { cat: 'struct' });
  }
  // stair rails: posts + sloped handrails
  [3.24, 4.66].forEach((x) => {
    [
      [-0.2, 0.72],
      [0.4, 0.432],
      [1.0, 0.144]
    ].forEach(([z, base]) => box(0.05, 0.92, 0.05, x, base, z, { cat: 'struct' }));
    const geo = new THREE.BoxGeometry(0.05, 0.05, 1.64);
    const ang = Math.atan2(0.65, 1.5);
    register(geo, mats.ink.shell, x, 1.29, 0.55, { cat: 'struct', rx: ang });
  });

  /* --- Plinths, vitrines, exhibits ------------------------------------------------------------ */
  const VESSEL_A = [
    [0, 0],
    [0.1, 0],
    [0.135, 0.06],
    [0.115, 0.17],
    [0.06, 0.27],
    [0.05, 0.33],
    [0.068, 0.35]
  ];
  const VESSEL_B = [
    [0, 0],
    [0.07, 0],
    [0.098, 0.05],
    [0.085, 0.17],
    [0.04, 0.3],
    [0.032, 0.42],
    [0.05, 0.45]
  ];

  function exhibit(geo, x, yBottom, z, opts = {}) {
    return register(geo, mats.ink.exhibit, x, yBottom, z, { cat: 'exhibit', edge: true, edgeThreshold: 34, ...opts });
  }

  // P1 — square plinth + glass vitrine + vessel
  box(0.95, 0.55, 0.95, 0.05, 0, 1.6, { cat: 'plinth' });
  register(new THREE.BoxGeometry(0.68, 0.62, 0.68), mats.ink.glass, 0.05, 0.55 + 0.31, 1.6, {
    cat: 'plinth',
    kind: 'glass',
    edge: true
  });
  exhibit(latheProfile(VESSEL_A), 0.05, 0.56, 1.6);
  // P2 — tall slender plinth + tall vessel
  box(0.62, 0.95, 0.62, 1.25, 0, 1.0, { cat: 'plinth' });
  exhibit(latheProfile(VESSEL_B), 1.25, 0.95, 1.0);
  // P3 — long low plinth with three small study models
  box(1.5, 0.38, 0.72, 1.55, 0, 2.55, { cat: 'plinth' });
  box(0.26, 0.26, 0.26, 1.08, 0.38, 2.55, { cat: 'exhibit' });
  box(0.14, 0.2, 0.14, 1.08, 0.64, 2.55, { cat: 'exhibit' });
  exhibit(new THREE.SphereGeometry(0.11, 14, 10), 1.55, 0.49, 2.55);
  exhibit(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 18), 2.0, 0.38, 2.55, { edge: false });
  box(0.1, 0.24, 0.1, 2.0, 0.43, 2.55, { cat: 'exhibit' });
  // P4 — small plinth + standing ring
  box(0.58, 0.78, 0.58, -0.25, 0, 2.85, { cat: 'plinth' });
  exhibit(new THREE.TorusGeometry(0.165, 0.048, 10, 26), -0.25, 0.78 + 0.215, 2.85, { ry: 0.5, edge: false });
  // P5 — hall table with two vitrines
  box(1.7, 0.52, 0.6, -3.2, 0, 0.72, { cat: 'plinth' });
  register(new THREE.BoxGeometry(0.56, 0.52, 0.5), mats.ink.glass, -3.62, 0.52 + 0.26, 0.72, {
    cat: 'plinth',
    kind: 'glass',
    edge: true
  });
  register(new THREE.BoxGeometry(0.56, 0.52, 0.5), mats.ink.glass, -2.78, 0.52 + 0.26, 0.72, {
    cat: 'plinth',
    kind: 'glass',
    edge: true
  });
  exhibit(latheProfile(VESSEL_B), -3.62, 0.53, 0.72);
  exhibit(latheProfile(VESSEL_A), -2.78, 0.53, 0.72);
  // P6 — plinth inside the hall, near the bays
  box(0.8, 0.62, 0.8, -3.3, 0, -2.1, { cat: 'plinth' });
  exhibit(latheProfile(VESSEL_A), -3.3, 0.62, -2.1);

  // Terrace bench + viewing frame
  box(1.3, 0.34, 0.44, 4.45, 0.72, -2.75, { cat: 'plinth' });
  box(0.08, 1.35, 0.08, 3.75, 0.72, -1.25, { cat: 'exhibit' });
  box(0.08, 1.35, 0.08, 4.75, 0.72, -1.25, { cat: 'exhibit' });
  box(1.16, 0.1, 0.1, 4.25, 0.72 + 1.35, -1.25, { cat: 'exhibit' });

  /* --- Ink-wash pool under the model ---------------------------------------------------------- */
  const shadowMatInk = new THREE.MeshBasicMaterial({
    map: SHADOW_TEX,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
  });
  const shadowMatLines = new THREE.MeshBasicMaterial({
    map: SHADOW_TEX,
    transparent: true,
    opacity: 0.32,
    depthWrite: false
  });
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 48), shadowMatInk);
  shadow.scale.set(8.4, 5.6, 1);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0.1, -0.62, 0.35);
  shadow.renderOrder = 0;
  scene.add(shadow);

  /* --- Redline: structural dims + visitor circulation ----------------------------------------- */
  const dimMat = new THREE.LineBasicMaterial({ color: '#DC2626', transparent: true, opacity: 0.85, depthWrite: false });
  function dimLine(a, b, tickDir) {
    const pts = [];
    const A = new THREE.Vector3(...a);
    const B = new THREE.Vector3(...b);
    const dir = B.clone().sub(A).normalize();
    const tick = new THREE.Vector3(...tickDir).normalize();
    const slash = dir.clone().multiplyScalar(0.1).add(tick.clone().multiplyScalar(0.1));
    pts.push(A, B);
    [0, 1].forEach((k) => {
      const p = k === 0 ? A : B;
      pts.push(p.clone().sub(tick.clone().multiplyScalar(0.16)), p.clone().add(tick.clone().multiplyScalar(0.16)));
      pts.push(p.clone().sub(slash), p.clone().add(slash));
    });
    [1 / 3, 2 / 3].forEach((f) => {
      const p = A.clone().lerp(B, f);
      pts.push(p.clone().sub(tick.clone().multiplyScalar(0.11)), p.clone().add(tick.clone().multiplyScalar(0.11)));
    });
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.LineSegments(geo, dimMat);
    line.renderOrder = 6;
    return line;
  }
  const dims = new THREE.Group();
  dims.add(dimLine([-5.2, 3.72, -3.95], [2.6, 3.72, -3.95], [0, 1, 0]));
  dims.add(dimLine([5.55, 0.72, -0.2], [5.55, 0.0, -0.2], [1, 0, 0]));
  dims.add(dimLine([5.55, 0.72, -3.6], [5.55, 0.72, -0.2], [1, 0, 0]));
  dims.add(dimLine([2.6, 3.72, -3.95], [2.6, 3.72, -0.86], [0, 1, 0]));
  dims.visible = false;
  pavilion.add(dims);

  // Visitor circulation path
  const flowPts = [
    [-3.85, -0.1, 5.35],
    [-3.85, 0.14, 3.5],
    [-2.9, 0.14, 2.55],
    [-1.5, 0.14, 2.2],
    [-0.9, 0.14, 3.15],
    [0.45, 0.14, 3.3],
    [1.95, 0.14, 3.25],
    [2.85, 0.14, 2.35],
    [2.95, 0.14, 1.3],
    [2.3, 0.14, 0.45],
    [0.95, 0.14, 0.05],
    [-0.7, 0.14, -0.95],
    [-1.95, 0.14, -1.75],
    [-3.3, 0.14, -1.65],
    [-3.75, 0.14, -0.55],
    [-2.2, 0.14, 0.4],
    [-0.9, 0.14, 0.25],
    [0.8, 0.14, 0.1],
    [2.75, 0.14, 0.15],
    [3.3, 0.28, 0.95],
    [3.95, 0.72, 0.45],
    [3.95, 0.86, -0.4],
    [4.25, 0.86, -1.5],
    [4.4, 0.86, -2.7]
  ].map((p) => new THREE.Vector3(...p));
  const flowCurve = new THREE.CatmullRomCurve3(flowPts, false, 'catmullrom', 0.35);
  const flow = new THREE.Group();
  {
    const lineGeo = new THREE.BufferGeometry().setFromPoints(flowCurve.getPoints(260));
    const lineMat = new THREE.LineDashedMaterial({
      color: '#DC2626',
      dashSize: 0.34,
      gapSize: 0.2,
      transparent: true,
      opacity: 0.95,
      depthWrite: false
    });
    const line = new THREE.Line(lineGeo, lineMat);
    line.computeLineDistances();
    line.renderOrder = 7;
    flow.add(line);

    // direction arrows along the route
    const arrowMat = new THREE.MeshBasicMaterial({ color: '#DC2626' });
    const up = new THREE.Vector3(0, 1, 0);
    [0.04, 0.16, 0.28, 0.4, 0.52, 0.64, 0.76, 0.88, 0.97].forEach((t) => {
      const p = flowCurve.getPointAt(t);
      const tan = flowCurve.getTangentAt(t).normalize();
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.26, 8), arrowMat);
      cone.position.copy(p).add(new THREE.Vector3(0, 0.08, 0));
      cone.quaternion.setFromUnitVectors(up, tan);
      cone.renderOrder = 7;
      flow.add(cone);
    });

    // moving visitor marker
    const marker = new THREE.Group();
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), new THREE.MeshBasicMaterial({ color: '#DC2626' }));
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.26, 0.025, 8, 28),
      new THREE.MeshBasicMaterial({ color: '#DC2626', transparent: true, opacity: 0.7 })
    );
    ring.rotation.x = Math.PI / 2;
    marker.add(dot, ring);
    marker.userData.ring = ring;
    marker.renderOrder = 8;
    flow.add(marker);
    flow.userData.marker = marker;
    flow.userData.lineMat = lineMat;
  }
  flow.visible = false;
  pavilion.add(flow);

  /* --- Pin anchors (local coordinates in the pavilion group) ---------------------------------- */
  const pinVecs = pins.map((p) => ({ id: p.id, pos: new THREE.Vector3(p.pos.x, p.pos.y, p.pos.z) }));
  const pinEls = {};
  if (pinsLayer) {
    pinVecs.forEach((p) => {
      pinEls[p.id] = pinsLayer.querySelector(`[data-pin="${p.id}"]`);
    });
  }
  const pinLast = {};

  /* --- Mode management ------------------------------------------------------------------------ */
  let mode = 'ink';
  function applyMode(next) {
    mode = next;
    for (const it of items) {
      if (mode === 'ink') {
        it.mesh.material = it.kind === 'glass' ? mats.ink.glass : mats.ink[it.cat];
        if (it.edges) it.edges.material = it.kind === 'glass' ? edges.inkSoft : edges.ink;
        it.mesh.renderOrder = it.kind === 'glass' ? 2 : 0;
        if (it.kind === 'glass') it.mesh.material.depthWrite = false;
      } else if (mode === 'lines') {
        it.mesh.material = it.kind === 'glass' ? mats.lines.glass : it.cat === 'floor' ? mats.lines.ghostFloor : mats.lines.ghost;
        if (it.mesh.material.transparent) it.mesh.material.depthWrite = it.kind !== 'glass';
        if (it.edges) it.edges.material = edges.lines;
        it.mesh.renderOrder = 0;
      } else {
        const isStruct = it.cat === 'struct' && it.kind !== 'glass';
        it.mesh.material = isStruct ? mats.red.solid : it.kind === 'glass' ? mats.red.glass : mats.red.ghost;
        if (it.mesh.material.transparent) it.mesh.material.depthWrite = isStruct;
        if (it.edges) it.edges.material = isStruct ? edges.red : edges.redFaint;
        it.mesh.renderOrder = isStruct ? 1 : 0;
      }
    }
    shadow.material = mode === 'ink' ? shadowMatInk : mode === 'lines' ? shadowMatLines : null;
    shadow.visible = mode !== 'redline';
    flow.visible = mode === 'redline';
    dims.visible = mode === 'redline';
    canvas.dataset.mode = mode;
    host.dataset.mode = mode;
  }

  /* --- Camera / orbit state ------------------------------------------------------------------- */
  const FOV = 27;
  const cam = {
    theta: 0.62,
    phi: 1.06,
    zoom: 1,
    baseRadius: 19,
    target: new THREE.Vector3(0, 1.02, 0),
    theta0: 0.62,
    phi0: 1.06
  };
  let autoResumeAt = 0;
  let dragging = false;
  let dragX = 0;
  let dragY = 0;
  let visible = true;
  let w = 1;
  let h = 1;
  let raf = 0;
  let frames = 0;
  let lastFrameTime = performance.now();
  let lastHud = 0;
  let destroyed = false;
  let elapsed = 0;
  let lastRenderedMode = '';
  const clockStart = performance.now();

  function fitRadius() {
    const aspect = Math.max(0.3, w / h);
    const wide = w >= 1024;
    // Desktop: the model sits right of the headline block. Narrow: centred, full width.
    const needH = wide ? Math.max(14.8, 21.8 / aspect) : Math.max(10.4, 14.4 / aspect);
    return needH / (2 * Math.tan((FOV * Math.PI) / 360));
  }

  function placeCamera() {
    const r = cam.baseRadius * cam.zoom;
    const sp = Math.sin(cam.phi);
    camera.position.set(
      cam.target.x + r * sp * Math.sin(cam.theta),
      cam.target.y + r * Math.cos(cam.phi),
      cam.target.z + r * sp * Math.cos(cam.theta)
    );
    camera.lookAt(cam.target);
    // drop the model into the lower right of the sheet so the headline and copy breathe
    if (w >= 1024 && h >= 560) {
      camera.setViewOffset(w, h, -w * 0.095, -h * 0.162, w, h);
    } else {
      camera.clearViewOffset();
    }
    camera.updateProjectionMatrix();
  }

  function projectPins() {
    if (!pinVecs.length) return;
    for (const p of pinVecs) {
      const el = pinEls[p.id];
      if (!el) continue;
      const v = p.pos.clone().applyMatrix4(pavilion.matrixWorld).project(camera);
      const behind = v.z > 1 || v.z < -1;
      const px = clamp((v.x * 0.5 + 0.5) * w, 22, w - 22);
      const py = clamp((-v.y * 0.5 + 0.5) * h, 22, h - 22);
      const str = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
      if (pinLast[p.id] !== str) {
        el.style.transform = str;
        pinLast[p.id] = str;
      }
      el.dataset.visible = behind ? '0' : '1';
    }
  }

  function renderScene(now, forceHud = false) {
    const t = reduced ? 0 : (now - clockStart) / 1000;
    if (!reduced) {
      pavilion.position.y = Math.sin(t * 0.62) * 0.035;
    } else {
      pavilion.position.y = 0;
    }
    // redline flow animation
    if (mode === 'redline' && flow.visible) {
      const marker = flow.userData.marker;
      const tt = reduced ? 0.36 : (elapsed * 0.042) % 1;
      const pt = flowCurve.getPointAt(tt);
      marker.position.set(pt.x, pt.y + 0.12, pt.z);
      const s = reduced ? 1 : 1 + Math.sin(t * 4) * 0.14;
      marker.scale.setScalar(s);
      marker.userData.ring.material.opacity = reduced ? 0.7 : 0.45 + Math.sin(t * 4) * 0.25;
      flow.userData.lineMat.dashOffset = reduced ? 0 : -t * 0.55;
    }
    placeCamera();
    renderer.render(scene, camera);
    pavilion.updateMatrixWorld();
    projectPins();
    frames += 1;
    canvas.dataset.frames = String(frames);
    canvas.dataset.az = String(Math.round(azDeg()));
    canvas.dataset.mode = mode;
    if (onFrame && (forceHud || now - lastHud > 110)) {
      lastHud = now;
      onFrame({ frames, az: azDeg(), mode, phi: cam.phi, zoom: cam.zoom });
    }
    lastRenderedMode = mode;
  }

  function azDeg() {
    let d = (cam.theta * 180) / Math.PI;
    d = ((d % 360) + 360) % 360;
    return d;
  }

  function loop(now) {
    if (destroyed) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.06, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    if (!visible || document.hidden) return;
    elapsed += dt;
    if (reduced) return; // on-demand only under prefers-reduced-motion
    if (!dragging && now > autoResumeAt) {
      cam.theta += dt * 0.055;
    }
    renderScene(now);
  }

  function renderNow() {
    if (destroyed) return;
    renderScene(performance.now(), true);
  }

  /* --- Sizing --------------------------------------------------------------------------------- */
  let lastW = 0;
  let lastH = 0;
  function resize() {
    const rect = host.getBoundingClientRect();
    const nw = Math.max(1, Math.round(rect.width));
    const nh = Math.max(1, Math.round(rect.height));
    if (nw === lastW && nh === lastH) return;
    lastW = nw;
    lastH = nh;
    w = nw;
    h = nh;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(nw, nh, false);
    camera.aspect = nw / nh;
    cam.baseRadius = fitRadius();
    camera.updateProjectionMatrix();
    renderNow();
  }

  /* --- Pointer orbit -------------------------------------------------------------------------- */
  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true;
    dragX = e.clientX;
    dragY = e.clientY;
    host.dataset.dragging = '1';
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {
      /* noop */
    }
  }
  function onPointerMove(e) {
    if (!dragging) return;
    const dx = e.clientX - dragX;
    const dy = e.clientY - dragY;
    dragX = e.clientX;
    dragY = e.clientY;
    cam.theta -= dx * 0.0062;
    cam.phi = clamp(cam.phi - dy * 0.0034, 0.7, 1.31);
    if (reduced) renderNow();
  }
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    host.dataset.dragging = '0';
    autoResumeAt = performance.now() + 2200;
    try {
      if (e && e.pointerId !== undefined) canvas.releasePointerCapture(e.pointerId);
    } catch (err) {
      /* noop */
    }
    if (reduced) renderNow();
  }
  function onWheel(e) {
    e.preventDefault();
    const next = clamp(cam.zoom * Math.exp(e.deltaY * 0.00075), 0.78, 1.22);
    if (next !== cam.zoom) {
      cam.zoom = next;
      if (reduced) renderNow();
    }
  }
  function onKey(e) {
    let used = true;
    if (e.key === 'ArrowLeft') cam.theta += 0.09;
    else if (e.key === 'ArrowRight') cam.theta -= 0.09;
    else if (e.key === 'ArrowUp') cam.phi = clamp(cam.phi - 0.05, 0.7, 1.31);
    else if (e.key === 'ArrowDown') cam.phi = clamp(cam.phi + 0.05, 0.7, 1.31);
    else if (e.key === '+' || e.key === '=') cam.zoom = clamp(cam.zoom * 0.94, 0.78, 1.22);
    else if (e.key === '-' || e.key === '_') cam.zoom = clamp(cam.zoom / 0.94, 0.78, 1.22);
    else if (e.key === '0' || e.key === 'r' || e.key === 'R') {
      cam.theta = cam.theta0;
      cam.phi = cam.phi0;
      cam.zoom = 1;
    } else used = false;
    if (used) {
      e.preventDefault();
      if (reduced) renderNow();
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('lostpointercapture', endDrag);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('keydown', onKey);

  const ro = new ResizeObserver(() => resize());
  ro.observe(host);
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !reduced) lastFrameTime = performance.now();
    },
    { rootMargin: '40px 0px' }
  );
  io.observe(host);

  /* --- Boot ----------------------------------------------------------------------------------- */
  applyMode('ink');
  resize();
  // first render synchronously so the preloader reveals an already-painted stage
  cam.baseRadius = fitRadius();
  renderScene(performance.now());
  host.dataset.ready = '1';
  if (onReady) onReady();
  if (onFrame) onFrame({ frames, az: azDeg(), mode, phi: cam.phi, zoom: cam.zoom });
  raf = requestAnimationFrame(loop);

  /* --- Public API ----------------------------------------------------------------------------- */
  return {
    setMode(next) {
      if (next === mode) return;
      applyMode(next);
      renderNow();
    },
    getMode: () => mode,
    resetView() {
      cam.theta = cam.theta0;
      cam.phi = cam.phi0;
      cam.zoom = 1;
      renderNow();
    },
    renderNow,
    getState: () => ({
      webgl: true,
      mode,
      frames,
      az: azDeg(),
      theta: cam.theta,
      phi: cam.phi,
      zoom: cam.zoom,
      w,
      h
    }),
    destroy() {
      destroyed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', endDrag);
      canvas.removeEventListener('pointercancel', endDrag);
      canvas.removeEventListener('lostpointercapture', endDrag);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('keydown', onKey);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
      });
      Object.values(mats).forEach((kit) =>
        Object.values(kit).forEach((m) => {
          if (m && m.dispose) m.dispose();
        })
      );
      Object.values(edges).forEach((m) => m.dispose());
      shadowMatInk.dispose();
      shadowMatLines.dispose();
      dimMat.dispose();
      renderer.dispose();
    }
  };
}

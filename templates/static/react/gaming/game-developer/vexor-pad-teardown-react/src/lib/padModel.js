import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Vexor R1 — procedural controller & PCB model.
// Local model space is a flat top-view controller: x = width, y = length
// (shoulders up, grips down), z = thickness (up out of the desk). The whole
// pad sits in `table`, rotated -90° about X so local +z becomes world +Y —
// which is why the five layers explode vertically on screen.
// ---------------------------------------------------------------------------

const TAU = Math.PI * 2;

export const LAYER_BASE_Z = [0.56, 0.44, 0.30, 0.10, -0.08];
export const LAYER_EXPLODE_Z = [3.2, 1.6, 0.0, -1.6, -3.2];

export const PAD = {
  leftStick: [-0.82, -0.02],
  rightStick: [0.82, -0.02],
  dpad: [-2.0, 0.56],
  face: [2.04, 0.58],
  faceOffset: 0.295,
  home: [0, 1.28],
  window: { cx: 0, cy: 0.8, w: 0.86, h: 0.42, r: 0.13 },
  bumperY: 1.66,
  bumperX: 1.92,
  battery: { cx: 0, cy: -0.44, w: 2.24, h: 0.3, r: 0.12 },
  usb: [0, 1.42]
};

export const PALETTE = {
  charcoal: 0x0e0f12,
  graphite: 0x1a1d23,
  graphiteLight: 0x262a31,
  ceramic: 0xf0f2f5,
  steel: 0x8a909b,
  copper: 0xe87a3e,
  copperDeep: 0xb65b28,
  gold: 0xd9a441,
  forest: 0x10241f,
  forestLit: 0x16352c,
  dark: 0x101216
};

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Shape helpers
// ---------------------------------------------------------------------------

export function silhouetteShape() {
  const s = new THREE.Shape();
  s.moveTo(0, 1.55);
  // shoulder and outer right side
  s.bezierCurveTo(0.62, 1.55, 1.12, 1.6, 1.66, 1.52);
  s.bezierCurveTo(2.24, 1.44, 2.8, 1.32, 3.02, 0.98);
  s.bezierCurveTo(3.17, 0.76, 3.2, 0.34, 3.16, -0.14);
  // right grip, outer edge down to the tip and back up the inner edge
  s.bezierCurveTo(3.13, -0.84, 3.04, -1.5, 2.78, -2.02);
  s.bezierCurveTo(2.62, -2.34, 2.26, -2.46, 2.02, -2.32);
  s.bezierCurveTo(1.72, -2.16, 1.56, -1.72, 1.42, -1.24);
  s.bezierCurveTo(1.33, -0.96, 1.18, -0.78, 0.9, -0.72);
  s.bezierCurveTo(0.58, -0.67, 0.28, -0.68, 0, -0.68);
  // left side mirrored
  s.bezierCurveTo(-0.28, -0.68, -0.58, -0.67, -0.9, -0.72);
  s.bezierCurveTo(-1.18, -0.78, -1.33, -0.96, -1.42, -1.24);
  s.bezierCurveTo(-1.56, -1.72, -1.72, -2.16, -2.02, -2.32);
  s.bezierCurveTo(-2.26, -2.46, -2.62, -2.34, -2.78, -2.02);
  s.bezierCurveTo(-3.04, -1.5, -3.13, -0.84, -3.16, -0.14);
  s.bezierCurveTo(-3.2, 0.34, -3.17, 0.76, -3.02, 0.98);
  s.bezierCurveTo(-2.8, 1.32, -2.24, 1.44, -1.66, 1.52);
  s.bezierCurveTo(-1.12, 1.6, -0.62, 1.55, 0, 1.55);
  return s;
}

/** Scaled copy of the silhouette (about cx,cy) as a closed Shape for the PCB etc. */
export function scaledSilhouetteShape(k = 0.935, cx = 0, cy = -0.35) {
  const pts = silhouetteShape().getPoints(110).map((p) => new THREE.Vector2(cx + (p.x - cx) * k, cy + (p.y - cy) * k));
  return new THREE.Shape(pts);
}

export function roundedRectShape(cx, cy, w, h, r) {
  const x = cx - w / 2;
  const y = cy - h / 2;
  const rr = Math.min(r, w / 2, h / 2);
  const s = new THREE.Shape();
  s.moveTo(x + rr, y);
  s.lineTo(x + w - rr, y);
  s.absarc(x + w - rr, y + rr, rr, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - rr);
  s.absarc(x + w - rr, y + h - rr, rr, 0, Math.PI / 2, false);
  s.lineTo(x + rr, y + h);
  s.absarc(x + rr, y + h - rr, rr, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + rr);
  s.absarc(x + rr, y + rr, rr, Math.PI, Math.PI * 1.5, false);
  return s;
}

export function roundedRectPath(cx, cy, w, h, r) {
  const p = new THREE.Path();
  const x = cx - w / 2;
  const y = cy - h / 2;
  const rr = Math.min(r, w / 2, h / 2);
  p.moveTo(x + rr, y);
  p.lineTo(x + w - rr, y);
  p.absarc(x + w - rr, y + rr, rr, -Math.PI / 2, 0, false);
  p.lineTo(x + w, y + h - rr);
  p.absarc(x + w - rr, y + h - rr, rr, 0, Math.PI / 2, false);
  p.lineTo(x + rr, y + h);
  p.absarc(x + rr, y + h - rr, rr, Math.PI / 2, Math.PI, false);
  p.lineTo(x, y + rr);
  p.absarc(x + rr, y + rr, rr, Math.PI, Math.PI * 1.5, false);
  return p;
}

function circlePath(cx, cy, r) {
  const p = new THREE.Path();
  p.absarc(cx, cy, r, 0, TAU, true);
  return p;
}

function plusShape(cx, cy, arm = 0.44, bar = 0.17) {
  const s = new THREE.Shape();
  const a = arm;
  const b = bar;
  const pts = [
    [-b, a], [b, a], [b, b], [a, b], [a, -b], [b, -b], [b, -a], [-b, -a],
    [-b, -b], [-a, -b], [-a, b], [-b, b]
  ];
  pts.forEach(([px, py], i) => (i ? s.lineTo(cx + px, cy + py) : s.moveTo(cx + px, cy + py)));
  s.closePath();
  return s;
}

/** Extrude a Shape so it spans z = 0..thickness (including bevels). */
function prism(shape, thickness, bevel = 0.012, bevelSegments = 2, curveSegments = 18) {
  const bev = Math.min(bevel, thickness * 0.45);
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.001, thickness - bev * 2),
    bevelEnabled: bev > 0,
    bevelThickness: bev,
    bevelSize: bev,
    bevelSegments,
    curveSegments
  });
  g.translate(0, 0, bev);
  return g;
}

function fitShapeUV(geometry, minX, maxX, minY, maxY) {
  const pos = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < pos.count; i += 1) {
    uv.setXY(i, (pos.getX(i) - minX) / (maxX - minX), (pos.getY(i) - minY) / (maxY - minY));
  }
  uv.needsUpdate = true;
  return geometry;
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// ---------------------------------------------------------------------------
// Canvas-generated textures
// ---------------------------------------------------------------------------

function makeStickTexture() {
  return canvasTex(256, 256, (g, W, H) => {
    const cx = W / 2;
    const cy = H / 2;
    const grad = g.createRadialGradient(cx, cy, 12, cx, cy, 124);
    grad.addColorStop(0, '#1c1f24');
    grad.addColorStop(0.55, '#17191d');
    grad.addColorStop(1, '#0e1013');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(cx, cy, 126, 0, TAU);
    g.fill();
    // concentric rubber rings
    for (let r = 26; r <= 106; r += 16) {
      g.beginPath();
      g.arc(cx, cy, r, 0, TAU);
      g.strokeStyle = r % 32 === 0 ? 'rgba(62,68,78,0.85)' : 'rgba(46,51,59,0.85)';
      g.lineWidth = 3;
      g.stroke();
    }
    // dimple dots
    for (let ring = 0; ring < 4; ring += 1) {
      const rr = 34 + ring * 24;
      const n = 18 + ring * 6;
      for (let i = 0; i < n; i += 1) {
        const a = (i / n) * TAU + ring * 0.2;
        g.beginPath();
        g.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 2.1, 0, TAU);
        g.fillStyle = 'rgba(72,78,88,0.65)';
        g.fill();
      }
    }
    // outer grip notches
    for (let i = 0; i < 36; i += 1) {
      const a = (i / 36) * TAU;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * 112, cy + Math.sin(a) * 112);
      g.lineTo(cx + Math.cos(a) * 123, cy + Math.sin(a) * 123);
      g.strokeStyle = 'rgba(8,9,11,0.7)';
      g.lineWidth = 3;
      g.stroke();
    }
    // copper trim ring
    g.beginPath();
    g.arc(cx, cy, 121, 0, TAU);
    g.strokeStyle = 'rgba(232,122,62,0.9)';
    g.lineWidth = 3.5;
    g.stroke();
  });
}

function makeButtonTexture(letter) {
  return canvasTex(256, 256, (g, W, H) => {
    const cx = W / 2;
    const cy = H / 2;
    const grad = g.createRadialGradient(cx - 24, cy - 30, 8, cx, cy, 124);
    grad.addColorStop(0, '#363c46');
    grad.addColorStop(0.6, '#23272e');
    grad.addColorStop(1, '#121418');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(cx, cy, 125, 0, TAU);
    g.fill();
    g.beginPath();
    g.arc(cx, cy, 108, 0, TAU);
    g.strokeStyle = 'rgba(232,122,62,0.75)';
    g.lineWidth = 5;
    g.stroke();
    g.font = '700 116px Archivo, "DejaVu Sans", Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#eef1f5';
    g.fillText(letter, cx, cy + 6);
  });
}

function makeChipTexture(line1, line2) {
  return canvasTex(256, 128, (g, W, H) => {
    g.fillStyle = '#131519';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(210,216,224,0.24)';
    g.lineWidth = 3;
    g.strokeRect(6, 6, W - 12, H - 12);
    g.fillStyle = 'rgba(222,228,234,0.82)';
    g.font = '700 36px "DejaVu Sans Mono", monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(line1, W / 2, H / 2 - 18);
    g.font = '500 22px "DejaVu Sans Mono", monospace';
    g.fillStyle = 'rgba(160,170,180,0.78)';
    g.fillText(line2, W / 2, H / 2 + 28);
    // pin-1 dot
    g.beginPath();
    g.arc(28, 28, 8, 0, TAU);
    g.fillStyle = 'rgba(232,122,62,0.85)';
    g.fill();
  });
}

function makeBatteryTexture() {
  return canvasTex(768, 160, (g, W, H) => {
    const grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#2a2e36');
    grad.addColorStop(0.5, '#1b1e24');
    grad.addColorStop(1, '#14161a');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
    // copper band at the left
    g.fillStyle = 'rgba(232,122,62,0.9)';
    g.fillRect(40, 24, 12, H - 48);
    g.fillStyle = 'rgba(232,122,62,0.35)';
    g.fillRect(60, 24, 4, H - 48);
    // label text
    g.fillStyle = 'rgba(236,240,244,0.9)';
    g.font = '700 42px Archivo, "DejaVu Sans", sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText('VXOR CELL', 96, H / 2 - 18);
    g.font = '500 26px "DejaVu Sans Mono", monospace';
    g.fillStyle = 'rgba(160,168,178,0.95)';
    g.fillText('3.7V  1200mAh  Li-Po  ·  VX-R1', 96, H / 2 + 30);
    g.font = '600 26px "DejaVu Sans Mono", monospace';
    g.fillStyle = 'rgba(232,122,62,0.95)';
    g.textAlign = 'right';
    g.fillText('+  −', W - 48, H / 2 - 6);
  });
}

function makeShadowTexture() {
  return canvasTex(256, 256, (g, W, H) => {
    const grad = g.createRadialGradient(W / 2, H / 2, 6, W / 2, H / 2, W / 2);
    grad.addColorStop(0, 'rgba(0,0,0,0.9)');
    grad.addColorStop(0.45, 'rgba(0,0,0,0.55)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
  });
}

function makeDotTexture() {
  return canvasTex(64, 64, (g, W, H) => {
    const grad = g.createRadialGradient(W / 2, H / 2, 2, W / 2, H / 2, W / 2);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.85)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
  });
}

// ---------------------------------------------------------------------------
// High-resolution PCB texture — dark forest solder mask, copper traces,
// ENIG pads, silk-screen labels and vias.
// ---------------------------------------------------------------------------

export function drawPcbCanvas() {
  const W = 1600;
  const H = 1000;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const B = { minX: -3.25, maxX: 3.25, minY: -2.65, maxY: 1.75 };
  const X = (x) => ((x - B.minX) / (B.maxX - B.minX)) * W;
  const Y = (y) => ((B.maxY - y) / (B.maxY - B.minY)) * H;
  const S = W / (B.maxX - B.minX);
  const rnd = mulberry32(0x51a7c0de);

  // base solder mask
  g.fillStyle = '#0f241e';
  g.fillRect(0, 0, W, H);

  // subtle mask grain
  for (let i = 0; i < 1100; i += 1) {
    const x = rnd() * W;
    const y = rnd() * H;
    const w = 2 + rnd() * 8;
    g.fillStyle = rnd() > 0.5 ? 'rgba(32,74,60,0.16)' : 'rgba(4,12,10,0.2)';
    g.fillRect(x, y, w, 2 + rnd() * 3);
  }

  // copper pours under the mask (slightly lighter ground patches)
  const pours = [
    [-1.25, 0.15, 2.5, 1.25],
    [-2.95, -1.05, 1.05, 1.9],
    [1.9, -1.05, 1.05, 1.9],
    [-1.7, -0.55, 3.4, 0.55]
  ];
  pours.forEach(([x, y, w, h]) => {
    g.fillStyle = 'rgba(34,78,64,0.35)';
    g.strokeStyle = 'rgba(58,110,90,0.45)';
    g.lineWidth = 2;
    const px = X(x);
    const py = Y(y + h);
    g.fillRect(px, py, w * S, h * S);
    g.strokeRect(px + 3, py + 3, w * S - 6, h * S - 6);
  });

  const poly = (points, width, color, alpha = 1) => {
    g.beginPath();
    points.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))));
    g.lineWidth = Math.max(1, width * S);
    g.strokeStyle = color;
    g.globalAlpha = alpha;
    g.lineJoin = 'round';
    g.lineCap = 'round';
    g.stroke();
    g.globalAlpha = 1;
  };

  const via = (x, y, r = 0.042) => {
    g.beginPath();
    g.arc(X(x), Y(y), r * S, 0, TAU);
    g.fillStyle = '#d9a441';
    g.fill();
    g.lineWidth = 1.6;
    g.strokeStyle = '#f6cf7a';
    g.globalAlpha = 0.7;
    g.stroke();
    g.globalAlpha = 1;
    g.beginPath();
    g.arc(X(x), Y(y), r * S * 0.46, 0, TAU);
    g.fillStyle = '#07110e';
    g.fill();
  };

  const trace = (points, w = 0.0135) => {
    poly(points, w + 0.008, '#07120f', 0.55); // clearance
    poly(points, w, '#b3713f', 0.96); // copper under mask
    poly(points, w * 0.34, '#e3a76c', 0.5); // sheen
  };

  const bus = (points, n, dx, dy, w = 0.0125) => {
    for (let k = 0; k < n; k += 1) {
      const pts = points.map(([x, y]) => [x + k * dx, y + k * dy]);
      trace(pts, w);
      via(pts[0][0], pts[0][1]);
      via(pts[pts.length - 1][0], pts[pts.length - 1][1]);
    }
  };

  const goldPad = (x, y, w, h, rot = 0) => {
    g.save();
    g.translate(X(x), Y(y));
    g.rotate(-rot);
    g.fillStyle = '#d9a441';
    g.fillRect((-w * S) / 2, (-h * S) / 2, w * S, h * S);
    g.strokeStyle = 'rgba(250,214,132,0.8)';
    g.lineWidth = 1.4;
    g.strokeRect((-w * S) / 2 + 1.2, (-h * S) / 2 + 1.2, w * S - 2.4, h * S - 2.4);
    g.restore();
  };

  const goldCircle = (x, y, r) => {
    const grad = g.createRadialGradient(X(x) - r * S * 0.3, Y(y) - r * S * 0.3, 1, X(x), Y(y), r * S);
    grad.addColorStop(0, '#f7d485');
    grad.addColorStop(0.65, '#d9a441');
    grad.addColorStop(1, '#9d7227');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(X(x), Y(y), r * S, 0, TAU);
    g.fill();
  };

  const silk = (text, x, y, size = 0.068, align = 'left', rot = 0, alpha = 0.72) => {
    g.save();
    g.translate(X(x), Y(y));
    g.rotate(rot);
    g.font = `600 ${Math.max(10, Math.round(size * S))}px "DejaVu Sans Mono", "Liberation Mono", monospace`;
    g.textAlign = align;
    g.textBaseline = 'middle';
    g.fillStyle = `rgba(223,230,224,${alpha})`;
    g.fillText(text, 0, 0);
    g.restore();
  };

  // ---- main copper routing buses ----
  // MCU (0, 0.80) out to every subsystem, routed in parallel groups.
  bus([[-0.44, 0.72], [-0.72, 0.72], [-0.88, 0.56], [-0.88, 0.3], [-0.7, 0.14]], 7, 0.03, -0.036);
  bus([[0.44, 0.72], [0.72, 0.72], [0.88, 0.56], [0.88, 0.3], [0.7, 0.14]], 7, -0.03, -0.036);
  bus([[-0.06, 1.04], [-0.06, 1.2], [-0.02, 1.28]], 5, -0.03, 0);
  bus([[0.46, 0.68], [0.94, 0.68], [1.18, 0.92], [1.62, 0.92], [1.78, 0.76]], 8, 0.014, -0.043);
  bus([[-0.46, 0.86], [-1.1, 0.86], [-1.34, 0.62], [-1.6, 0.62]], 8, -0.014, -0.04);
  bus([[0.0, 0.56], [0.0, 0.34], [0.0, 0.12]], 6, 0.048, 0);
  bus([[2.34, 0.9], [2.58, 1.08], [2.58, 1.32]], 4, 0.036, 0);
  bus([[-2.34, 0.9], [-2.58, 1.08], [-2.58, 1.32]], 4, -0.036, 0);
  bus([[1.12, -0.34], [1.48, -0.34], [1.8, -0.66], [1.8, -1.24], [2.08, -1.5]], 6, 0.042, -0.02, 0.017);
  bus([[-1.12, -0.34], [-1.48, -0.34], [-1.8, -0.66], [-1.8, -1.24], [-2.08, -1.5]], 6, -0.042, -0.02, 0.017);

  // rim routes that hug the silhouette
  bus([[2.9, 1.0], [2.98, 0.6], [2.96, 0.1], [2.88, -0.5], [2.8, -0.95]], 4, -0.028, -0.02, 0.011);
  bus([[-2.9, 1.0], [-2.98, 0.6], [-2.96, 0.1], [-2.88, -0.5], [-2.8, -0.95]], 4, 0.028, -0.02, 0.011);
  bus([[0.12, 1.2], [0.62, 1.2], [0.95, 1.32]], 4, 0.03, 0.026, 0.011);
  bus([[-0.12, 1.2], [-0.62, 1.2], [-0.95, 1.32]], 4, -0.03, 0.026, 0.011);
  // face-cluster links up to the right shoulder and down to stick R
  bus([[2.36, 0.36], [2.56, 0.16], [2.56, -0.24], [2.36, -0.44]], 4, 0.032, 0.02, 0.011);
  bus([[-2.36, 0.32], [-2.58, 0.12], [-2.58, -0.28], [-2.38, -0.48]], 4, -0.032, 0.02, 0.011);
  // stick clusters to MCU lower corner
  bus([[-0.46, 0.6], [-0.64, 0.42], [-0.96, 0.42]], 4, 0.0, -0.032, 0.011);
  bus([[0.46, 0.6], [0.64, 0.42], [0.96, 0.42]], 4, 0.0, -0.032, 0.011);
  // two spare decorative buses across the lower centre
  bus([[-0.62, -0.56], [0.0, -0.56], [0.62, -0.56]], 3, 0, -0.036, 0.011);

  // scattered stitching vias
  for (let i = 0; i < 46; i += 1) {
    const x = -2.75 + rnd() * 5.5;
    const y = -2.05 + rnd() * 3.15;
    via(x, y, 0.03 + rnd() * 0.012);
  }

  // ---- footprints & pads ----
  // Hall sensor rings around both sticks
  [PAD.leftStick, PAD.rightStick].forEach(([sx, sy], idx) => {
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * TAU;
      goldPad(sx + Math.cos(a) * 0.36, sy + Math.sin(a) * 0.36, 0.09, 0.046, a);
    }
    [[-0.12, 0], [0.12, 0], [0, -0.12], [0, 0.12]].forEach(([ox, oy]) => goldPad(sx + ox, sy + oy, 0.07, 0.05, 0));
    goldCircle(sx, sy, 0.055);
    silk(idx === 0 ? 'HALL_L' : 'HALL_R', sx - 0.32, sy + 0.45, 0.062, 'left');
  });

  // face-button contacts
  const faceLabels = ['Y', 'X', 'B', 'A'];
  const facePositions = [
    [PAD.face[0], PAD.face[1] + PAD.faceOffset],
    [PAD.face[0] - PAD.faceOffset, PAD.face[1]],
    [PAD.face[0] + PAD.faceOffset, PAD.face[1]],
    [PAD.face[0], PAD.face[1] - PAD.faceOffset]
  ];
  facePositions.forEach(([fx, fy], i) => {
    goldCircle(fx, fy, 0.085);
    for (let k = 0; k < 4; k += 1) {
      const a = (k / 4) * TAU + Math.PI / 4;
      goldPad(fx + Math.cos(a) * 0.17, fy + Math.sin(a) * 0.17, 0.07, 0.04, a);
    }
    silk(faceLabels[i], fx, fy - 0.17, 0.058, 'center', 0, 0.6);
  });
  silk('FACE SW', PAD.face[0] - 0.36, PAD.face[1] + 0.5, 0.06);

  // D-pad contacts
  [[0, 0.3], [0, -0.3], [0.3, 0], [-0.3, 0]].forEach(([ox, oy]) => {
    goldCircle(PAD.dpad[0] + ox, PAD.dpad[1] + oy, 0.09);
  });
  goldCircle(PAD.dpad[0], PAD.dpad[1], 0.06);
  silk('D-PAD', PAD.dpad[0] - 0.38, PAD.dpad[1] + 0.49, 0.06);

  // MCU pin rows
  for (let i = 0; i < 14; i += 1) {
    const px = -0.34 + i * 0.0523;
    goldPad(px, 0.615, 0.03, 0.085);
    goldPad(px, 0.985, 0.03, 0.085);
  }
  for (let j = 0; j < 7; j += 1) {
    const py = 0.655 + j * 0.0483;
    goldPad(-0.36, py, 0.085, 0.028);
    goldPad(0.36, py, 0.085, 0.028);
  }
  silk('U1', -0.5, 1.07, 0.055, 'left', 0, 0.62);

  // USB-C pad row
  for (let i = 0; i < 12; i += 1) goldPad(-0.11 + i * 0.02, 1.29, 0.012, 0.07);
  silk('USB-C 1M', 0.4, 1.24, 0.056, 'left');

  // battery connector
  goldPad(0.16, -0.2, 0.12, 0.14);
  goldPad(-0.16, -0.2, 0.12, 0.14);
  goldPad(0, -0.32, 0.2, 0.06);
  silk('BATT 3.7V', -0.42, -0.44, 0.06, 'left');
  silk('+', 0.25, -0.2, 0.07, 'center', 0, 0.8);
  silk('−', -0.26, -0.2, 0.07, 'center', 0, 0.8);

  // motor pads in the grips
  [[-2.08, -1.5, 'MOTOR_L'], [2.08, -1.5, 'MOTOR_R']].forEach(([mx, my, label]) => {
    goldCircle(mx, my + 0.16, 0.058);
    goldCircle(mx, my - 0.16, 0.058);
    goldPad(mx, my, 0.16, 0.08);
    silk(label, mx, my + 0.36, 0.056, 'center');
  });

  // shoulder connectors
  [[1.92, 'BUMPER_R'], [-1.92, 'BUMPER_L']].forEach(([bx, label]) => {
    for (let i = 0; i < 6; i += 1) goldPad(bx - 0.15 + i * 0.06, 1.38, 0.034, 0.085);
    silk(label, bx, 1.2, 0.052, 'center');
  });

  // test points
  const tpLeft = [-1.08, -0.98, -0.88, -0.78, -0.68, -0.58, -0.48, -0.38];
  tpLeft.forEach((tx, i) => {
    goldCircle(tx, 1.17, 0.036);
    silk(`TP${i + 1}`, tx, 1.26, 0.034, 'center', 0, 0.56);
  });
  [0.58, 0.68, 0.78, 0.88, 0.98, 1.08].forEach((tx, i) => {
    goldCircle(tx, 1.17, 0.036);
    silk(`TP${i + 9}`, tx, 1.26, 0.034, 'center', 0, 0.56);
  });

  // fiducials
  [[-2.44, 1.2], [2.44, 1.2], [0, -0.98]].forEach(([fx, fy]) => {
    g.beginPath();
    g.arc(X(fx), Y(fy), 0.085 * S, 0, TAU);
    g.strokeStyle = 'rgba(217,164,65,0.75)';
    g.lineWidth = 3;
    g.stroke();
    goldCircle(fx, fy, 0.042);
  });

  // mounting holes
  [[-2.74, 0.28], [2.74, 0.28], [-2.36, -1.96], [2.36, -1.96]].forEach(([hx, hy]) => {
    g.beginPath();
    g.arc(X(hx), Y(hy), 0.1 * S, 0, TAU);
    g.fillStyle = '#07110e';
    g.fill();
    g.lineWidth = 0.024 * S;
    g.strokeStyle = '#d9a441';
    g.stroke();
    g.beginPath();
    g.arc(X(hx), Y(hy), 0.055 * S, 0, TAU);
    g.fillStyle = '#030706';
    g.fill();
  });

  // silk branding
  silk('VEXOR INSTRUMENTS', 0.56, 1.31, 0.07, 'left', 0, 0.78);
  silk('VX-R1 MAIN REV C', 0.56, 1.2, 0.056, 'left', 0, 0.68);
  silk('U2', 0.27, 0.52, 0.05, 'left', 0, 0.6);
  silk('Y1', 0.18, 0.2, 0.045, 'left', 0, 0.55);
  silk('VX-LABS 2026', -2.72, -1.5, 0.052, 'left', 0, 0.5);

  // board e-box border
  g.lineWidth = 2;
  g.strokeStyle = 'rgba(60,110,92,0.55)';
  g.strokeRect(X(-3.0), Y(1.44), 6.0 * S, 3.72 * S);

  return c;
}

function makePcbTexture() {
  const t = new THREE.CanvasTexture(drawPcbCanvas());
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// ---------------------------------------------------------------------------
// Material bookkeeping — every material belongs to one layer so the engine can
// dim / glow layers together.
// ---------------------------------------------------------------------------

function makeLayerBooks() {
  return { mats: Array.from({ length: 5 }, () => []), tex: [], lines: Array.from({ length: 5 }, () => []) };
}

function std(book, layer, params) {
  const baseEmissive = params.emissive ?? 0x000000;
  const baseEmissiveIntensity = params.emissiveIntensity ?? 0;
  const baseOpacity = params.opacity ?? 1;
  const m = new THREE.MeshStandardMaterial(params);
  m.transparent = true; // kept in the transparent pass so opacity/glow changes never recompile shaders
  m.userData.baseEmissive = baseEmissive;
  m.userData.baseEmissiveIntensity = baseEmissiveIntensity;
  m.userData.baseOpacity = baseOpacity;
  m.userData.glowGain = params.glowGain ?? 0.5;
  book.mats[layer].push(m);
  return m;
}

function phys(book, layer, params) {
  const baseEmissive = params.emissive ?? 0x000000;
  const baseEmissiveIntensity = params.emissiveIntensity ?? 0;
  const baseOpacity = params.opacity ?? 1;
  const m = new THREE.MeshPhysicalMaterial(params);
  m.transparent = true;
  m.userData.baseEmissive = baseEmissive;
  m.userData.baseEmissiveIntensity = baseEmissiveIntensity;
  m.userData.baseOpacity = baseOpacity;
  m.userData.glowGain = params.glowGain ?? 0.5;
  book.mats[layer].push(m);
  return m;
}

function lineMat(book, layer, color, opacity = 0.8) {
  const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
  m.userData.baseOpacity = opacity;
  m.userData.isLine = true;
  book.mats[layer].push(m);
  book.lines[layer].push(m);
  return m;
}

// ---------------------------------------------------------------------------
// Build the five layers
// ---------------------------------------------------------------------------

function addMesh(parent, geometry, material, z = 0, layer = 0, pickables = null) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.z = z;
  mesh.userData.layer = layer;
  parent.add(mesh);
  if (pickables) pickables.push(mesh);
  return mesh;
}

function buildTopShell(book, pickables) {
  const L = 0;
  const g = new THREE.Group();
  g.name = 'layer-shell';

  const shape = silhouetteShape();
  // punched holes for the controls and the MCU window
  shape.holes.push(circlePath(PAD.leftStick[0], PAD.leftStick[1], 0.55));
  shape.holes.push(circlePath(PAD.rightStick[0], PAD.rightStick[1], 0.55));
  shape.holes.push(roundedRectPath(PAD.dpad[0], PAD.dpad[1], 1.04, 1.04, 0.24));
  shape.holes.push(circlePath(PAD.face[0], PAD.face[1], 0.6));
  shape.holes.push(roundedRectPath(PAD.home[0], PAD.home[1], 0.44, 0.18, 0.09));
  shape.holes.push(roundedRectPath(PAD.window.cx, PAD.window.cy, PAD.window.w, PAD.window.h, PAD.window.r));

  const shellMat = std(book, L, {
    color: 0x26292f,
    roughness: 0.56,
    metalness: 0.22
  });
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.115,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.042,
    bevelSegments: 3,
    curveSegments: 28
  });
  geo.translate(0, 0, 0.028);
  addMesh(g, geo, shellMat, 0, L, pickables);

  // copper seam loop around the shell
  const seamPts = silhouetteShape()
    .getPoints(180)
    .map((p) => new THREE.Vector3(p.x * 0.998, p.y * 0.998, 0));
  const seam = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(seamPts), lineMat(book, L, 0xe87a3e, 0.72));
  seam.position.z = 0.032;
  seam.userData.layer = L;
  g.add(seam);

  // window bezel — thin copper-rounded outline sitting on the shell top
  const bezelW = PAD.window.w + 0.09;
  const bezelH = PAD.window.h + 0.09;
  const bezelPts = roundedRectShape(PAD.window.cx, PAD.window.cy, bezelW, bezelH, PAD.window.r + 0.045)
    .getPoints(48)
    .map((p) => new THREE.Vector3(p.x, p.y, 0.142));
  const bezel = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(bezelPts), lineMat(book, L, 0xe87a3e, 0.85));
  bezel.userData.layer = L;
  g.add(bezel);

  // small home-row speaker slots near the shoulders (two hairline dashes)
  const slotMat = std(book, L, { color: 0x0d0f12, roughness: 0.8, metalness: 0.1 });
  [-0.62, 0.62].forEach((sx) => {
    for (let i = 0; i < 3; i += 1) {
      const b = new THREE.BoxGeometry(0.17, 0.018, 0.008);
      const slot = addMesh(g, b, slotMat, 0.142, L, pickables);
      slot.position.set(sx, 1.3 - i * 0.045, 0.142);
    }
  });

  return g;
}

function buildControls(book, pickables, textures) {
  const L = 1;
  const g = new THREE.Group();
  g.name = 'layer-controls';

  const darkMat = std(book, L, { color: 0x1b1e24, roughness: 0.72, metalness: 0.25 });
  const carrierMat = std(book, L, { color: 0x15181d, roughness: 0.8, metalness: 0.2 });
  const capMat = std(book, L, { color: 0x242931, roughness: 0.62, metalness: 0.2 });
  const rubberMat = std(book, L, { color: 0x17191d, roughness: 0.88, metalness: 0.05 });
  const copperMat = std(book, L, { color: 0xe87a3e, roughness: 0.32, metalness: 0.9, emissive: 0x4a1c08, emissiveIntensity: 0.2 });
  const aluMat = std(book, L, { color: 0x3b414a, roughness: 0.36, metalness: 0.85 });
  const stickMat = std(book, L, { map: textures.stick, roughness: 0.82, metalness: 0.05 });

  // --- thumbsticks ---
  [PAD.leftStick, PAD.rightStick].forEach(([sx, sy]) => {
    // carrier well
    const well = new THREE.CylinderGeometry(0.52, 0.52, 0.05, 48);
    well.rotateX(Math.PI / 2);
    addMesh(g, well, carrierMat, 0.05, L, pickables).position.set(sx, sy, 0.035);

    // dome + stem + cap
    const dome = new THREE.SphereGeometry(0.37, 32, 18, 0, TAU, 0, Math.PI / 2);
    dome.rotateX(Math.PI / 2);
    dome.scale(1, 1, 0.55);
    const dm = addMesh(g, dome, darkMat, 0.06, L, pickables);
    dm.position.set(sx, sy, 0.06);

    const stem = new THREE.CylinderGeometry(0.15, 0.17, 0.11, 24);
    stem.rotateX(Math.PI / 2);
    addMesh(g, stem, darkMat, 0.17, L, pickables).position.set(sx, sy, 0.165);

    const cap = new THREE.CylinderGeometry(0.385, 0.36, 0.12, 48);
    cap.rotateX(Math.PI / 2);
    addMesh(g, cap, rubberMat, 0.28, L, pickables).position.set(sx, sy, 0.26);

    const disc = new THREE.CircleGeometry(0.362, 48);
    addMesh(g, disc, stickMat, 0.323, L, pickables).position.set(sx, sy, 0.323);

    // copper well bezel ring — rides just inside the shell cut-out
    const bez = new THREE.TorusGeometry(0.565, 0.026, 14, 64);
    const bm = addMesh(g, bez, copperMat, 0.245, L, pickables);
    bm.position.set(sx, sy, 0.245);
  });

  // --- face buttons (Y top, X left, B right, A bottom) ---
  const cluster = addMesh(
    g,
    (() => {
      const cg = new THREE.CylinderGeometry(0.6, 0.6, 0.04, 48);
      cg.rotateX(Math.PI / 2);
      return cg;
    })(),
    carrierMat,
    0.04,
    L,
    pickables
  );
  cluster.position.set(PAD.face[0], PAD.face[1], 0.02);

  const faceDefs = [
    ['Y', PAD.face[0], PAD.face[1] + PAD.faceOffset],
    ['X', PAD.face[0] - PAD.faceOffset, PAD.face[1]],
    ['B', PAD.face[0] + PAD.faceOffset, PAD.face[1]],
    ['A', PAD.face[0], PAD.face[1] - PAD.faceOffset]
  ];
  faceDefs.forEach(([letter, fx, fy]) => {
    const stem = new THREE.CylinderGeometry(0.115, 0.13, 0.12, 20);
    stem.rotateX(Math.PI / 2);
    addMesh(g, stem, darkMat, 0.12, L, pickables).position.set(fx, fy, 0.125);

    const btn = new THREE.CylinderGeometry(0.18, 0.185, 0.1, 36);
    btn.rotateX(Math.PI / 2);
    addMesh(g, btn, capMat, 0.2, L, pickables).position.set(fx, fy, 0.145);

    const disc = new THREE.CircleGeometry(0.175, 36);
    const m = std(book, L, { map: textures.buttons[letter], roughness: 0.55, metalness: 0.12 });
    addMesh(g, disc, m, 0.246, L, pickables).position.set(fx, fy, 0.246);
  });

  // --- beveled D-pad ---
  const dpadPlate = prism(roundedRectShape(PAD.dpad[0], PAD.dpad[1], 1.0, 1.0, 0.24), 0.04, 0.008, 2, 20);
  addMesh(g, dpadPlate, carrierMat, 0.02, L, pickables);

  const dpadStem = new THREE.CylinderGeometry(0.14, 0.16, 0.09, 20);
  dpadStem.rotateX(Math.PI / 2);
  addMesh(g, dpadStem, darkMat, 0.07, L, pickables).position.set(PAD.dpad[0], PAD.dpad[1], 0.12);

  const dpadGeo = prism(plusShape(PAD.dpad[0], PAD.dpad[1], 0.44, 0.165), 0.1, 0.022, 3, 8);
  addMesh(g, dpadGeo, capMat, 0.16, L, pickables);

  const dpadCenter = new THREE.CylinderGeometry(0.12, 0.12, 0.02, 28);
  dpadCenter.rotateX(Math.PI / 2);
  addMesh(g, dpadCenter, copperMat, 0.262, L, pickables).position.set(PAD.dpad[0], PAD.dpad[1], 0.262);

  // tiny directional nubs on the D-pad arms
  [[0, 0.36], [0, -0.36], [0.36, 0], [-0.36, 0]].forEach(([ox, oy]) => {
    const nub = new THREE.CylinderGeometry(0.032, 0.032, 0.012, 14);
    nub.rotateX(Math.PI / 2);
    addMesh(g, nub, copperMat, 0.262, L, pickables).position.set(PAD.dpad[0] + ox, PAD.dpad[1] + oy, 0.262);
  });

  // --- home pill ---
  const homeStem = new THREE.CylinderGeometry(0.09, 0.1, 0.12, 18);
  homeStem.rotateX(Math.PI / 2);
  addMesh(g, homeStem, darkMat, 0.1, L, pickables).position.set(PAD.home[0], PAD.home[1], 0.165);

  const homeCap = prism(roundedRectShape(PAD.home[0], PAD.home[1], 0.39, 0.14, 0.07), 0.08, 0.022, 3, 18);
  addMesh(g, homeCap, capMat, 0.16, L, pickables);

  const homeDot = new THREE.CylinderGeometry(0.035, 0.035, 0.014, 18);
  homeDot.rotateX(Math.PI / 2);
  addMesh(g, homeDot, copperMat, 0.243, L, pickables).position.set(PAD.home[0], PAD.home[1], 0.243);

  // two tiny option buttons either side of the home pill
  [-0.36, 0.36].forEach((ox) => {
    const opt = new THREE.CylinderGeometry(0.055, 0.06, 0.06, 18);
    opt.rotateX(Math.PI / 2);
    addMesh(g, opt, capMat, 0.17, L, pickables).position.set(ox, PAD.home[1], 0.205);
  });

  // --- shoulder bumpers ---
  [-1, 1].forEach((side) => {
    const shape = roundedRectShape(side * PAD.bumperX, PAD.bumperY, 1.56, 0.4, 0.17);
    const geo = prism(shape, 0.13, 0.03, 3, 20);
    addMesh(g, geo, aluMat, 0.27, L, pickables);
    // copper inlay line across each bumper
    const inlay = prism(roundedRectShape(side * PAD.bumperX, PAD.bumperY + 0.01, 0.72, 0.035, 0.017), 0.012, 0.004, 2, 12);
    addMesh(g, inlay, copperMat, 0.4, L, pickables);
  });

  return g;
}

function buildPcb(book, pickables, textures) {
  const L = 2;
  const g = new THREE.Group();
  g.name = 'layer-pcb';

  const boardShape = scaledSilhouetteShape(0.935, 0, -0.35);
  const subMat = std(book, L, { color: 0x14342b, roughness: 0.55, metalness: 0.2 });
  const subGeo = prism(boardShape, 0.07, 0.012, 2, 12);
  addMesh(g, subGeo, subMat, 0, L, pickables);

  // textured top face
  const topGeo = new THREE.ShapeGeometry(boardShape, 18);
  fitShapeUV(topGeo, -3.25, 3.25, -2.65, 1.75);
  const topMat = std(book, L, { map: textures.pcb, roughness: 0.48, metalness: 0.22, glowGain: 0.22 });
  addMesh(g, topGeo, topMat, 0.073, L, pickables);

  const chipMat = std(book, L, { color: 0x15171b, roughness: 0.5, metalness: 0.25 });
  const legMat = std(book, L, { color: 0xb7bdc6, roughness: 0.35, metalness: 0.9 });
  const shieldMat = std(book, L, { color: 0xa6adb7, roughness: 0.3, metalness: 0.9 });
  const goldMat = std(book, L, { color: 0xd9a441, roughness: 0.3, metalness: 0.95 });
  const capMat = std(book, L, { color: 0x2a2e35, roughness: 0.5, metalness: 0.5 });

  // U1 — VX64 main controller, framed by the window
  const mcuGeo = prism(roundedRectShape(0, 0.8, 0.66, 0.34, 0.03), 0.055, 0.01, 2, 10);
  addMesh(g, mcuGeo, chipMat, 0.073, L, pickables);
  const mcuLabel = new THREE.PlaneGeometry(0.52, 0.24);
  const mcuMat = std(book, L, { map: textures.chipMcu, roughness: 0.5, metalness: 0.2 });
  addMesh(g, mcuLabel, mcuMat, 0.1295, L, pickables).position.set(0, 0.8, 0.1295);
  // pin legs around the MCU
  for (let i = 0; i < 12; i += 1) {
    const px = -0.28 + i * 0.051;
    [-0.19, 0.19].forEach((oy) => {
      const leg = new THREE.BoxGeometry(0.02, 0.035, 0.01);
      const lm = addMesh(g, leg, legMat, 0.078, L, pickables);
      lm.position.set(px, 0.8 + oy, 0.078);
    });
  }

  // U2 — USB/HID hub
  const u2 = prism(roundedRectShape(0, 0.43, 0.3, 0.17, 0.025), 0.045, 0.008, 2, 8);
  addMesh(g, u2, chipMat, 0.073, L, pickables);
  const u2Mat = std(book, L, { map: textures.chipHub, roughness: 0.5, metalness: 0.2 });
  addMesh(g, new THREE.PlaneGeometry(0.24, 0.12), u2Mat, 0.119, L, pickables).position.set(0, 0.43, 0.119);

  // crystal oscillator
  const xtal = prism(roundedRectShape(0, 0.235, 0.17, 0.095, 0.03), 0.04, 0.012, 2, 10);
  addMesh(g, xtal, shieldMat, 0.073, L, pickables);

  // USB-C receptacle at the top edge
  const usb = prism(roundedRectShape(PAD.usb[0], PAD.usb[1], 0.46, 0.28, 0.07), 0.15, 0.022, 3, 16);
  addMesh(g, usb, shieldMat, 0.073, L, pickables);
  const usbSlot = new THREE.BoxGeometry(0.32, 0.1, 0.012);
  const usbSlotMat = std(book, L, { color: 0x0b0c0e, roughness: 0.7, metalness: 0.2 });
  addMesh(g, usbSlot, usbSlotMat, 0.224, L, pickables).position.set(PAD.usb[0], PAD.usb[1], 0.224);

  // hall sensors under each stick
  [PAD.leftStick, PAD.rightStick].forEach(([sx, sy]) => {
    const h = prism(roundedRectShape(sx, sy + 0.2, 0.15, 0.15, 0.02), 0.035, 0.006, 2, 8);
    addMesh(g, h, chipMat, 0.073, L, pickables);
  });
  // motor drivers in the grips
  [-1.56, 1.56].forEach((mx) => {
    const d = prism(roundedRectShape(mx, -1.02, 0.24, 0.18, 0.02), 0.04, 0.008, 2, 8);
    addMesh(g, d, chipMat, 0.073, L, pickables);
  });

  // tactile switch domes under the face buttons
  const facePositions = [
    [PAD.face[0], PAD.face[1] + PAD.faceOffset],
    [PAD.face[0] - PAD.faceOffset, PAD.face[1]],
    [PAD.face[0] + PAD.faceOffset, PAD.face[1]],
    [PAD.face[0], PAD.face[1] - PAD.faceOffset]
  ];
  facePositions.forEach(([fx, fy]) => {
    const ring = new THREE.CylinderGeometry(0.075, 0.075, 0.026, 22);
    ring.rotateX(Math.PI / 2);
    addMesh(g, ring, goldMat, 0.1, L, pickables).position.set(fx, fy, 0.086);
    const dome = new THREE.CylinderGeometry(0.05, 0.055, 0.035, 20);
    dome.rotateX(Math.PI / 2);
    addMesh(g, dome, shieldMat, 0.12, L, pickables).position.set(fx, fy, 0.103);
  });

  // capacitors
  const capPos = [[0.55, 0.34], [-0.55, 0.34], [0.54, 0.97], [-0.54, 0.97], [1.3, -0.2]];
  capPos.forEach(([cx, cy]) => {
    const body = new THREE.CylinderGeometry(0.048, 0.048, 0.09, 20);
    body.rotateX(Math.PI / 2);
    addMesh(g, body, capMat, 0.16, L, pickables).position.set(cx, cy, 0.115);
    const top = new THREE.CylinderGeometry(0.044, 0.044, 0.012, 20);
    top.rotateX(Math.PI / 2);
    addMesh(g, top, shieldMat, 0.165, L, pickables).position.set(cx, cy, 0.16);
  });

  return g;
}

function buildMotorsCell(book, pickables, textures) {
  const L = 3;
  const g = new THREE.Group();
  g.name = 'layer-motors';

  // --- Li-Po cell ---
  const b = PAD.battery;
  const cellShape = roundedRectShape(b.cx, b.cy, b.w, b.h, b.r);
  const sleeveMat = std(book, L, { color: 0x20242b, roughness: 0.62, metalness: 0.3 });
  addMesh(g, prism(cellShape, 0.14, 0.022, 3, 16), sleeveMat, 0.0, L, pickables);

  const labelGeo = new THREE.ShapeGeometry(cellShape, 16);
  fitShapeUV(labelGeo, b.cx - b.w / 2, b.cx + b.w / 2, b.cy - b.h / 2, b.cy + b.h / 2);
  const labelMat = std(book, L, { map: textures.battery, roughness: 0.55, metalness: 0.22 });
  addMesh(g, labelGeo, labelMat, 0.1435, L, pickables);

  // copper tabs at the top edge of the cell
  const tabMat = std(book, L, { color: 0xd9a441, roughness: 0.3, metalness: 0.95 });
  [-0.14, 0.14].forEach((tx) => {
    const tab = new THREE.BoxGeometry(0.09, 0.09, 0.016);
    const m = addMesh(g, tab, tabMat, 0.143, L, pickables);
    m.position.set(tx, b.cy + b.h / 2 - 0.03, 0.145);
  });

  // --- eccentric-mass rumble motors ---
  const coilMat = std(book, L, { color: 0xc4713c, roughness: 0.34, metalness: 0.9, emissive: 0x3a1607, emissiveIntensity: 0.25 });
  const coilDark = std(book, L, { color: 0x8a4a26, roughness: 0.42, metalness: 0.85 });
  const capMat = std(book, L, { color: 0x2a2e35, roughness: 0.45, metalness: 0.7 });
  const weightMat = std(book, L, { color: 0xd9a441, roughness: 0.32, metalness: 0.95 });

  [
    [-2.24, -1.5, 0.3],
    [2.24, -1.5, -0.3]
  ].forEach(([mx, my, rot]) => {
    const motor = new THREE.Group();
    motor.position.set(mx, my, 0.085);
    motor.rotation.z = rot;

    const body = new THREE.CylinderGeometry(0.118, 0.118, 0.32, 28);
    const bm = new THREE.Mesh(body, coilMat);
    bm.userData.layer = L;
    pickables.push(bm);
    motor.add(bm);

    // coil end bands
    [-0.12, 0.12].forEach((oy) => {
      const band = new THREE.CylinderGeometry(0.122, 0.122, 0.03, 28);
      const m = new THREE.Mesh(band, coilDark);
      m.position.y = oy;
      m.userData.layer = L;
      pickables.push(m);
      motor.add(m);
    });

    // end caps
    [-0.175, 0.175].forEach((oy) => {
      const cap = new THREE.CylinderGeometry(0.095, 0.095, 0.045, 24);
      const m = new THREE.Mesh(cap, capMat);
      m.position.y = oy;
      m.userData.layer = L;
      pickables.push(m);
      motor.add(m);
    });

    // eccentric weight — a half disc on the shaft
    const weight = new THREE.CylinderGeometry(0.1, 0.1, 0.05, 20, 1, false, 0, Math.PI);
    const wm = new THREE.Mesh(weight, weightMat);
    wm.position.set(0.05, 0.225, 0);
    wm.userData.layer = L;
    pickables.push(wm);
    motor.add(wm);

    const shaft = new THREE.CylinderGeometry(0.022, 0.022, 0.1, 14);
    const sm = new THREE.Mesh(shaft, capMat);
    sm.position.y = 0.21;
    sm.userData.layer = L;
    motor.add(sm);

    g.add(motor);
  });

  // two small foam dampers beside the cell
  const foamMat = std(book, L, { color: 0x111317, roughness: 0.95, metalness: 0 });
  [-0.85, 0.85].forEach((fx) => {
    const foam = new THREE.BoxGeometry(0.16, 0.24, 0.1);
    const m = addMesh(g, foam, foamMat, 0.02, L, pickables);
    m.position.set(fx, -0.14, 0.07);
  });

  return g;
}

function buildBottomShell(book, pickables) {
  const L = 4;
  const g = new THREE.Group();
  g.name = 'layer-bottom';

  const shellMat = std(book, L, { color: 0x161a20, roughness: 0.7, metalness: 0.22 });
  const geo = new THREE.ExtrudeGeometry(silhouetteShape(), {
    depth: 0.115,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.042,
    bevelSegments: 3,
    curveSegments: 28
  });
  geo.translate(0, 0, 0.028);
  addMesh(g, geo, shellMat, 0, L, pickables);

  // copper seam on the inside lip
  const seamPts = silhouetteShape()
    .getPoints(180)
    .map((p) => new THREE.Vector3(p.x * 0.996, p.y * 0.996, 0.005));
  const seam = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(seamPts), lineMat(book, L, 0xe87a3e, 0.55));
  seam.userData.layer = L;
  g.add(seam);

  // textured grip pads
  const padMat = std(book, L, { color: 0x242932, roughness: 0.95, metalness: 0.08 });
  [-1, 1].forEach((side) => {
    const padShape = roundedRectShape(0, 0, 0.86, 1.14, 0.3);
    const padGeo = prism(padShape, 0.035, 0.012, 2, 20);
    const m = addMesh(g, padGeo, padMat, 0.125, L, pickables);
    m.position.set(side * 2.22, -1.36, 0.125);
    m.rotation.z = side * -0.3;
  });

  // four rear paddles peeking out at the inner grip edges
  const paddleMat = std(book, L, { color: 0x2e343d, roughness: 0.42, metalness: 0.55 });
  const tipMat = std(book, L, { color: 0xe87a3e, roughness: 0.35, metalness: 0.9 });
  [
    [1.5, -1.5, -1.06],
    [1.8, -2.04, -1.06],
    [-1.5, -1.5, 1.06],
    [-1.8, -2.04, 1.06]
  ].forEach(([px, py, rot]) => {
    const shape = roundedRectShape(0, 0, 0.56, 0.16, 0.075);
    const pg = prism(shape, 0.075, 0.022, 3, 16);
    const m = addMesh(g, pg, paddleMat, 0.15, L, pickables);
    m.position.set(px, py, 0.14);
    m.rotation.z = rot;
    const tip = prism(roundedRectShape(0, 0, 0.09, 0.1, 0.035), 0.02, 0.006, 2, 10);
    const tm = addMesh(g, tip, tipMat, 0.225, L, pickables);
    tm.position.set(px, py, 0.225);
    tm.rotation.z = rot;
    tm.translateX(px > 0 ? -0.2 : 0.2);
  });

  // four screw bosses
  const bossMat = std(book, L, { color: 0x0e1013, roughness: 0.55, metalness: 0.6 });
  [
    [-2.62, 0.58],
    [2.62, 0.58],
    [-1.42, -0.82],
    [1.42, -0.82]
  ].forEach(([bx, by]) => {
    const h = new THREE.CylinderGeometry(0.06, 0.06, 0.02, 18);
    h.rotateX(Math.PI / 2);
    addMesh(g, h, bossMat, 0.15, L, pickables).position.set(bx, by, 0.145);
  });

  return g;
}

// ---------------------------------------------------------------------------
// Public: build the whole pad model
// ---------------------------------------------------------------------------

export function buildPadModel(maxAnisotropy = 8) {
  const book = makeLayerBooks();

  const textures = {
    stick: makeStickTexture(),
    buttons: {
      Y: makeButtonTexture('Y'),
      X: makeButtonTexture('X'),
      B: makeButtonTexture('B'),
      A: makeButtonTexture('A')
    },
    chipMcu: makeChipTexture('VX64-A2', 'VEXOR 2641'),
    chipHub: makeChipTexture('VX-HUB', '2.4G + HID'),
    pcb: makePcbTexture(),
    battery: makeBatteryTexture(),
    shadow: makeShadowTexture(),
    dot: makeDotTexture()
  };
  Object.values(textures).forEach((t) => {
    if (t && t.isTexture) {
      t.anisotropy = Math.min(8, maxAnisotropy || 8);
      book.tex.push(t);
    }
  });
  Object.values(textures.buttons).forEach((t) => {
    t.anisotropy = Math.min(8, maxAnisotropy || 8);
    book.tex.push(t);
  });

  const pickables = [];

  const root = new THREE.Group();
  root.name = 'vexor-pad';

  const table = new THREE.Group();
  table.position.set(0, -0.35, -0.3);
  table.rotation.x = -Math.PI / 2;
  root.add(table);

  const builders = [
    () => buildTopShell(book, pickables),
    () => buildControls(book, pickables, textures),
    () => buildPcb(book, pickables, textures),
    () => buildMotorsCell(book, pickables, textures),
    () => buildBottomShell(book, pickables)
  ];

  const layerGroups = builders.map((fn, i) => {
    const g = fn();
    g.position.z = LAYER_BASE_Z[i];
    g.traverse((o) => {
      if (o.isMesh) o.userData.layer = i;
      if (o.isLine || o.isLineLoop) o.userData.layer = i;
    });
    table.add(g);
    return g;
  });

  // ensure every pickable is tagged
  pickables.forEach((m) => {
    if (m.userData.layer === undefined) m.userData.layer = 0;
  });

  // Invisible low-poly pick proxies: one silhouette card per layer rides with its layer
  // group, so hover / tap raycasts stay cheap (5 flat shapes instead of 300 detailed meshes).
  const proxyMat = new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide });
  const proxyGeo = new THREE.ShapeGeometry(silhouetteShape(), 12);
  const proxyZ = [0.14, 0.22, 0.12, 0.1, 0.05];
  const pickProxies = layerGroups.map((g, i) => {
    const m = new THREE.Mesh(proxyGeo, proxyMat);
    m.position.z = proxyZ[i];
    m.visible = false;
    m.userData.layer = i;
    g.add(m);
    return m;
  });

  // guide dots between layers (exploded-view alignment rails)
  const guideXY = [
    [-2.62, 0.3],
    [2.62, 0.3],
    [-1.86, -1.9],
    [1.86, -1.9]
  ];
  const DOTS_PER_LINE = 48;
  const guidePos = new Float32Array(guideXY.length * DOTS_PER_LINE * 3);
  const guideGeo = new THREE.BufferGeometry();
  guideGeo.setAttribute('position', new THREE.BufferAttribute(guidePos, 3));
  const guideMat = new THREE.PointsMaterial({
    color: 0xe87a3e,
    size: 0.055,
    map: textures.dot,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    sizeAttenuation: true
  });
  const guides = new THREE.Points(guideGeo, guideMat);
  guides.frustumCulled = false;
  table.add(guides);

  // soft ground shadow under the lowest layer
  const shadowMat = new THREE.MeshBasicMaterial({
    map: textures.shadow,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    color: 0x000000
  });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 6.2), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -0.52, 0.15);
  root.add(shadow);

  function updateGuides(e, f) {
    const z0 = 0.08 - 3.2 * e; // bottom shell top
    const z1 = 0.56 + 3.2 * e - 0.035; // top shell underside
    let k = 0;
    for (let gi = 0; gi < guideXY.length; gi += 1) {
      const [gx, gy] = guideXY[gi];
      for (let d = 0; d < DOTS_PER_LINE; d += 1) {
        const t = d / (DOTS_PER_LINE - 1);
        guidePos[k * 3] = gx;
        guidePos[k * 3 + 1] = gy;
        guidePos[k * 3 + 2] = z0 + (z1 - z0) * t;
        k += 1;
      }
    }
    guideGeo.attributes.position.needsUpdate = true;
    guideMat.opacity = Math.max(0, Math.min(1, e * 1.5)) * (1 - f) * 0.72;
    guideMat.visible = guideMat.opacity > 0.01;
  }

  updateGuides(0, 0);

  function setLayerZ(e) {
    for (let i = 0; i < layerGroups.length; i += 1) {
      layerGroups[i].position.z = LAYER_BASE_Z[i] + e * LAYER_EXPLODE_Z[i];
    }
  }

  return {
    root,
    table,
    layerGroups,
    pickables: pickProxies,
    guides,
    shadow,
    materialsByLayer: book.mats,
    lineMaterialsByLayer: book.lines,
    textures,
    updateGuides,
    setLayerZ
  };
}

// ---------------------------------------------------------------------------
// Camera keyframes
// ---------------------------------------------------------------------------

export const STAGE_FOV = 34;

function fitDist(halfW, halfH, aspect) {
  const t = Math.tan((STAGE_FOV * Math.PI) / 360);
  return Math.max(halfH / t, halfW / (t * aspect));
}

export function stageKeys(width, height) {
  const aspect = Math.max(0.35, width / Math.max(1, height));
  const portrait = aspect < 0.82;
  const short = height < 560 && aspect > 1.2;

  if (portrait) {
    return {
      aspect,
      portrait,
      short,
      assembled: {
        dir: new THREE.Vector3(0.02, 1.3, 1).normalize(),
        dist: fitDist(4.0, 2.6, aspect) * 1.03,
        target: new THREE.Vector3(0, 0.02, 0.74),
        yaw: -0.34
      },
      exploded: {
        dir: new THREE.Vector3(0.02, 0.98, 1).normalize(),
        dist: fitDist(4.2, 4.0, aspect) * 1.03,
        target: new THREE.Vector3(0, 0.1, 0.75),
        yaw: -0.26
      },
      pcb: {
        dir: new THREE.Vector3(0.0, 1.42, 1).normalize(),
        dist: fitDist(3.2, 1.9, aspect) * 1.03,
        target: new THREE.Vector3(-0.12, 0.22, 0.4),
        yaw: 0.1
      }
    };
  }

  if (short) {
    return {
      aspect,
      portrait,
      short,
      assembled: {
        dir: new THREE.Vector3(0.02, 0.9, 1).normalize(),
        dist: fitDist(4.3, 2.95, aspect) * 1.03,
        target: new THREE.Vector3(-0.78, 0.02, 0.02),
        yaw: -0.42
      },
      exploded: {
        dir: new THREE.Vector3(0.02, 0.86, 1).normalize(),
        dist: fitDist(4.3, 6.05, aspect) * 1.03,
        target: new THREE.Vector3(-1.0, 0.3, 0.35),
        yaw: -0.26
      },
      pcb: {
        dir: new THREE.Vector3(0.0, 1.24, 1).normalize(),
        dist: fitDist(3.2, 2.4, aspect) * 1.03,
        target: new THREE.Vector3(-0.45, 0.15, 0.25),
        yaw: 0.12
      }
    };
  }

  const wide = Math.max(1, 1.08 / aspect);
  return {
    aspect,
    portrait,
    short,
    assembled: {
      dir: new THREE.Vector3(0.02, 0.8, 1).normalize(),
      dist: fitDist(4.6, 3.1, aspect) * 1.03,
      target: new THREE.Vector3(-0.72, 0.0, 0.34),
      yaw: -0.44
    },
    exploded: {
      dir: new THREE.Vector3(0.02, 0.86, 1).normalize(),
      dist: fitDist(4.6, 5.28, aspect) * 1.03,
      target: new THREE.Vector3(-1.0, 0.04, 0.42),
      yaw: -0.26
    },
    pcb: {
      dir: new THREE.Vector3(0.0, 1.24, 1).normalize(),
      dist: fitDist(3.0, 2.25, aspect) * 1.03 * Math.min(wide, 1.1),
      target: new THREE.Vector3(-0.55, 0.14, 0.42),
      yaw: 0.1
    }
  };
}

export function lerpKey(a, b, t) {
  const dir = a.dir.clone().lerp(b.dir, t).normalize();
  return {
    dir,
    dist: a.dist + (b.dist - a.dist) * t,
    target: a.target.clone().lerp(b.target, t),
    yaw: a.yaw + (b.yaw - a.yaw) * t
  };
}

export function blendStageKey(keys, e, f) {
  const a = lerpKey(keys.assembled, keys.exploded, e);
  return f > 0.0001 ? lerpKey(a, keys.pcb, f) : a;
}

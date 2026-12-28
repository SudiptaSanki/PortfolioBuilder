// Special geometry for the glaze workbench: six thrown vessel profiles (LatheGeometry),
// rounded plates for the packing tag, wooden ribs, the wax seal and the water bowl.
import * as THREE from 'three';

const TAU = Math.PI * 2;

// Each profile runs: centre of foot → outer wall up to the lip → inner wall back down → centre of floor.
const PROFILES = [
  // 0 · Chawan — low tea bowl
  [[0, 0], [0.40, 0], [0.41, 0.05], [0.45, 0.09], [0.60, 0.10], [0.86, 0.24], [1.0, 0.52], [1.03, 0.74], [0.99, 0.97], [0.94, 1.04],
    [0.90, 1.02], [0.92, 0.80], [0.88, 0.55], [0.70, 0.28], [0.30, 0.16], [0.0, 0.15]],
  // 1 · Moon jar — two hemispheres
  [[0, 0], [0.46, 0], [0.48, 0.06], [0.52, 0.12], [0.72, 0.26], [0.90, 0.55], [0.99, 0.93], [0.96, 1.28], [0.82, 1.58], [0.58, 1.76], [0.46, 1.84], [0.44, 1.87],
    [0.41, 1.84], [0.52, 1.74], [0.76, 1.55], [0.89, 1.26], [0.91, 0.93], [0.83, 0.58], [0.66, 0.31], [0.44, 0.18], [0, 0.17]],
  // 2 · Tokkuri — sake flask
  [[0, 0], [0.36, 0], [0.38, 0.06], [0.44, 0.14], [0.60, 0.34], [0.70, 0.70], [0.64, 1.08], [0.46, 1.38], [0.30, 1.56], [0.24, 1.8], [0.24, 2.08], [0.30, 2.18], [0.34, 2.24], [0.33, 2.28],
    [0.29, 2.26], [0.26, 2.16], [0.20, 2.06], [0.20, 1.8], [0.26, 1.54], [0.42, 1.34], [0.56, 1.04], [0.62, 0.70], [0.53, 0.36], [0.40, 0.17], [0, 0.16]],
  // 3 · Yunomi — tall tea cup with a soft waist
  [[0, 0], [0.32, 0], [0.34, 0.05], [0.38, 0.10], [0.56, 0.16], [0.61, 0.42], [0.63, 0.86], [0.67, 1.08], [0.65, 1.14],
    [0.61, 1.12], [0.59, 1.02], [0.56, 0.44], [0.50, 0.22], [0.30, 0.14], [0, 0.13]],
  // 4 · Flat plate
  [[0, 0], [0.50, 0], [0.52, 0.04], [0.60, 0.08], [0.95, 0.11], [1.20, 0.26], [1.29, 0.40], [1.28, 0.46],
    [1.24, 0.45], [1.16, 0.30], [0.93, 0.17], [0.62, 0.15], [0.30, 0.13], [0, 0.12]],
  // 5 · Ikebana vase
  [[0, 0], [0.38, 0], [0.40, 0.06], [0.46, 0.14], [0.58, 0.66], [0.56, 0.98], [0.50, 1.30], [0.42, 1.58], [0.36, 1.82], [0.41, 1.94], [0.42, 2.00],
    [0.36, 1.98], [0.31, 1.80], [0.36, 1.55], [0.44, 1.28], [0.50, 0.98], [0.52, 0.66], [0.40, 0.18], [0, 0.16]],
];

export const VESSEL_HEIGHTS = PROFILES.map((p) => Math.max(...p.map(([, y]) => y)));
export const VESSEL_RADII = PROFILES.map((p) => Math.max(...p.map(([x]) => x)));

export function makeVesselGeometry(index, segs = 72) {
  const prof = PROFILES[index] || PROFILES[0];
  const pts = prof.map(([r, y]) => new THREE.Vector2(Math.max(0.0001, r), y));
  const geo = new THREE.LatheGeometry(pts, segs);
  geo.computeVertexNormals();
  return geo;
}

// Lathe profile opening downward (atomic bowl shape).
export function makeShade(rTop, rBot, h, segs = 36) {
  const pts = [];
  const n = 14;
  for (let i = 0; i <= n; i += 1) {
    const t = i / n;
    const r = rTop + (rBot - rTop) * Math.pow(t, 1.7);
    pts.push(new THREE.Vector2(r, h * (1 - t)));
  }
  pts.push(new THREE.Vector2(rBot + 0.02, h * 0.0));
  return new THREE.LatheGeometry(pts, segs);
}

// Water bowl profile (open top, thick wall).
export function makeBowlGeometry(segs = 48) {
  const pts = [
    [0, 0], [0.42, 0], [0.44, 0.05], [0.62, 0.14], [0.76, 0.36], [0.80, 0.58], [0.77, 0.60],
    [0.73, 0.38], [0.60, 0.19], [0.40, 0.09], [0, 0.08],
  ].map(([r, y]) => new THREE.Vector2(Math.max(0.0001, r), y));
  return new THREE.LatheGeometry(pts, segs);
}

// Rounded rectangular plate centred on the origin, extruded along +y, UVs mapped 0..1 across the top face.
export function makeRoundedPlate(w, d, r, thick) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -d / 2;
  const rr = Math.min(r, w / 2, d / 2);
  shape.moveTo(x + rr, y);
  shape.lineTo(x + w - rr, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + rr);
  shape.lineTo(x + w, y + d - rr);
  shape.quadraticCurveTo(x + w, y + d, x + w - rr, y + d);
  shape.lineTo(x + rr, y + d);
  shape.quadraticCurveTo(x, y + d, x, y + d - rr);
  shape.lineTo(x, y + rr);
  shape.quadraticCurveTo(x, y, x + rr, y);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thick,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, thick + 0.0, 0);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i += 1) {
    uv.setXY(i, pos.getX(i) / w + 0.5, 0.5 - pos.getZ(i) / d);
  }
  uv.needsUpdate = true;
  return geo;
}

// Wooden kidney / teardrop rib (used for shaping and as a desk prop).
export function makeRibGeometry(len = 1.5, wid = 0.72, thick = 0.08) {
  const s = new THREE.Shape();
  s.moveTo(-len / 2, 0);
  s.bezierCurveTo(-len * 0.34, wid * 0.55, -len * 0.06, wid * 0.62, len * 0.16, wid * 0.42);
  s.bezierCurveTo(len * 0.4, wid * 0.22, len * 0.52, wid * 0.02, len / 2, 0);
  s.bezierCurveTo(len * 0.42, -wid * 0.3, len * 0.12, -wid * 0.62, -len * 0.2, -wid * 0.52);
  s.bezierCurveTo(-len * 0.38, -wid * 0.44, -len * 0.46, -wid * 0.2, -len / 2, 0);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: thick,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.025,
    bevelSegments: 2,
    curveSegments: 14,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, thick, 0);
  return geo;
}

// Wax seal — an irregular pressed disc (radius wobbles around the rim).
export function makeWaxSeal(r = 0.5, thick = 0.11, seed = 3) {
  const geo = new THREE.CylinderGeometry(r, r * 1.03, thick, 40, 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const a = Math.atan2(z, x);
    const rr = Math.hypot(x, z);
    if (rr > r * 0.8) {
      const wob = 1 + 0.065 * Math.sin(a * 5 + seed) + 0.035 * Math.sin(a * 9 + seed * 2);
      const k = (r * wob) / rr;
      pos.setX(i, x * k * 0.985 - 0.03);
      pos.setZ(i, z * k * 0.985 + 0.02);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

export const TAU_ANGLE = TAU;

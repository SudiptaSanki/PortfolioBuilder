// Special geometry for the herbarium desk: the sun-lamp enamel shade (lathe), rounded
// brass plates for the herbarium tag, and a small leaf-shaped outline used by the pressed sprig.
import * as THREE from 'three';

const TAU = Math.PI * 2;

// Lathe profile opening downward (same convention as a pendant lamp shade).
export function makeShade(rTop, rBot, h, segs = 36) {
  const pts = [];
  const n = 14;
  for (let i = 0; i <= n; i += 1) {
    const t = i / n;
    const r = rTop + (rBot - rTop) * Math.pow(t, 1.7);
    pts.push(new THREE.Vector2(r, h * (1 - t)));
  }
  // rolled lip
  pts.push(new THREE.Vector2(rBot + 0.02, h * 0.0));
  return new THREE.LatheGeometry(pts, segs);
}

// Rounded rectangular plate centred on the origin, extruded along +y (so it lies flat when
// rotated by -90° about x). Returns geometry with UVs mapped 0..1 across the top face.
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
  // planar UVs from the top face (x, z)
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i += 1) {
    uv.setXY(i, pos.getX(i) / w + 0.5, 0.5 - pos.getZ(i) / d);
  }
  uv.needsUpdate = true;
  return geo;
}

// A simple flattened leaf outline (for a pressed 3D sprig lying on the desk edge).
export function makeLeafGeometry(len = 1, wid = 0.34) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(len * 0.25, wid, len * 0.72, wid * 0.86, len, 0);
  s.bezierCurveTo(len * 0.72, -wid * 0.86, len * 0.25, -wid, 0, 0);
  const geo = new THREE.ShapeGeometry(s, 10);
  geo.rotateX(-Math.PI / 2);
  return geo;
}

export const TAU_ANGLE = TAU;

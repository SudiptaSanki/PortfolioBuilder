// Special geometry for the drafting desk: the unrolling blueprint ribbon, gable and hipped
// roof prisms for the massing models, and the lamp shade lathe profile.
import * as THREE from 'three';

const TAU = Math.PI * 2;

/* ------------------------------------------------------- unrolling ribbon */
// A sheet of length L lying along +x, depth H along z, unrolled like a carpet: the first
// u·L units lie flat on the table from x=0, and the rest stays wrapped around a roll that
// travels rightwards with the tangency point. unroll = 0 → fully rolled at x=0,
// unroll = 1 → flat from x=0 to x=L with the bare core resting at the far edge.
export function createRibbon({ L, H, core, spiral, lift = 0.022, segX = 132, segZ = 1 }) {
  const cols = segX + 1;
  const rows = segZ + 1;
  const count = cols * rows;
  const pos = new Float32Array(count * 3);
  const uv = new Float32Array(count * 2);
  const idx = [];
  for (let i = 0; i < segX; i += 1) {
    for (let j = 0; j < segZ; j += 1) {
      const a = i * rows + j;
      const b = (i + 1) * rows + j;
      const c = i * rows + j + 1;
      const d = (i + 1) * rows + j + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  for (let i = 0; i < cols; i += 1) {
    for (let j = 0; j < rows; j += 1) {
      const k = i * rows + j;
      uv[k * 2] = i / segX;
      uv[k * 2 + 1] = 1 - j / segZ; // v = 1 at north (-z), 0 at south (+z)
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(L / 2, 0.5, 0), Math.hypot(L / 2, H / 2, 2) + 1.5);

  const state = { L, H, core, spiral, lift, segX, segZ };

  const sample = (s, u, out) => {
    const F = u * L; // laid-flat length
    if (s <= F + 1e-9) {
      out.x = s;
      out.y = lift;
      return;
    }
    // wrapped around the roll resting on the table at the tangency point (F, lift)
    const rem = (1 - u) * L;
    const Rout = core + spiral * (1 - u);
    const R = Rout - (spiral * (s - F)) / L;
    const th = rem > 1e-6 ? (rem / spiral) * Math.log(Rout / Math.max(R, core * 0.5)) : 0;
    out.x = F + R * Math.sin(th);
    out.y = lift + Rout - R * Math.cos(th);
  };

  const tmp = { x: 0, y: 0 };
  const update = (unroll) => {
    const u = Math.max(0, Math.min(1, unroll));
    const p = geo.attributes.position.array;
    for (let i = 0; i < cols; i += 1) {
      const s = (i / segX) * L;
      sample(s, u, tmp);
      for (let j = 0; j < rows; j += 1) {
        const k = (i * rows + j) * 3;
        p[k] = tmp.x;
        p[k + 1] = tmp.y;
        p[k + 2] = -H / 2 + (j / segZ) * H;
      }
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    rib.centerX = u * L;
    rib.centerY = lift + core + spiral * (1 - u);
    rib.outerR = core + spiral * (1 - u);
  };
  const rib = { geo, update, state, centerX: 0, centerY: lift + core + spiral, outerR: core + spiral };
  update(0);
  return rib;
}

/* -------------------------------------------------------------- roof prisms */
function pushTri(arr, a, b, c) {
  arr.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
}
function pushQuad(arr, a, b, c, d) {
  pushTri(arr, a, b, c);
  pushTri(arr, a, c, d);
}
function geoFrom(arr) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
  g.computeVertexNormals();
  return g;
}

// Gable roof: ridge along x at height h, eaves at y = 0, depth d, width w. Includes end caps.
export function makeGable(w, h, d) {
  const x = w / 2, z = d / 2;
  const a = [-x, 0, z], b = [x, 0, z], c = [x, 0, -z], e = [-x, 0, -z];
  const r1 = [-x, h, 0], r2 = [x, h, 0];
  const arr = [];
  // front slope (faces +z)
  pushQuad(arr, a, b, r2, r1);
  // back slope (faces -z)
  pushQuad(arr, c, e, r1, r2);
  // gable ends
  pushTri(arr, e, a, r1);
  pushTri(arr, b, c, r2);
  // underside (so it reads solid from below)
  pushQuad(arr, e, c, b, a);
  return geoFrom(arr);
}

// Hipped roof: bottom w×d, top ridge/rect tw×td at height h. td = 0 → ridge along x.
export function makeHip(w, d, h, tw = 0, td = 0) {
  const x = w / 2, z = d / 2;
  const bl = [-x, 0, z], br = [x, 0, z], fr = [x, 0, -z], fl = [-x, 0, -z];
  const arr = [];
  if (td < 1e-4 && tw < 1e-4) {
    const apex = [0, h, 0];
    pushTri(arr, bl, br, apex); // front
    pushTri(arr, br, fr, apex); // right
    pushTri(arr, fr, fl, apex); // back
    pushTri(arr, fl, bl, apex); // left
  } else if (td < 1e-4) {
    const rl = [-tw / 2, h, 0], rr = [tw / 2, h, 0];
    pushQuad(arr, bl, br, rr, rl);
    pushQuad(arr, fr, fl, rl, rr);
    pushTri(arr, fl, bl, rl);
    pushTri(arr, br, fr, rr);
  } else {
    const t = [tw / 2, td / 2], tfl = [-tw / 2, h, td / 2], tfr = [tw / 2, h, td / 2], tbr = [tw / 2, h, -td / 2], tbl = [-tw / 2, h, -td / 2];
    void t;
    pushQuad(arr, bl, br, tfr, tfl);
    pushQuad(arr, br, fr, tbr, tfr);
    pushQuad(arr, fr, fl, tbl, tbr);
    pushQuad(arr, fl, bl, tfl, tbl);
    pushQuad(arr, tfl, tfr, tbr, tbl);
  }
  pushQuad(arr, fl, fr, br, bl); // underside
  return geoFrom(arr);
}

// Curved barrel-vault canopy: half cylinder shell along x (open underside), radius r, length l.
export function makeVault(l, r, segs = 22) {
  const arr = [];
  const pos = (i, s) => {
    const a = (i / segs) * Math.PI; // 0..π over the top
    return [-l / 2 + s * l, Math.sin(a) * r, Math.cos(a) * r];
  };
  for (let i = 0; i < segs; i += 1) {
    const a = pos(i, 0), b = pos(i + 1, 0), c = pos(i + 1, 1), d = pos(i, 1);
    // top side faces outward (+y); tricky winding — emit both sides
    pushQuad(arr, a, d, c, b);
    pushQuad(arr, a, b, c, d);
  }
  return geoFrom(arr);
}

// Lamp shade: lathe profile (open cone with a small rolled lip)
export function makeShade(rTop, rBot, h, segs = 36) {
  const pts = [];
  const n = 10;
  for (let i = 0; i <= n; i += 1) {
    const t = i / n;
    const r = rTop + (rBot - rTop) * Math.pow(t, 1.35);
    pts.push(new THREE.Vector2(r, h * (1 - t)));
  }
  // rolled lip back inward
  pts.push(new THREE.Vector2(rBot - 0.035, -0.03));
  pts.push(new THREE.Vector2(rBot - 0.06, 0.02));
  const g = new THREE.LatheGeometry(pts, segs);
  return g;
}

// Right-angled set square (triangle with a triangular hole), lying flat.
export function makeSetSquare(a, t) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(a, 0);
  shape.lineTo(0, a * 0.82);
  shape.closePath();
  const hole = new THREE.Path();
  const s = 0.16;
  hole.moveTo(a * s + 0.16, 0.14);
  hole.lineTo(a * 0.62, 0.14);
  hole.lineTo(0.14, a * 0.82 * 0.56);
  hole.closePath();
  shape.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(shape, { depth: t, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  return g;
}

// A tiny rounded pebble / tree canopy blob
export function makeBlob(r, detail = 1) {
  return new THREE.IcosahedronGeometry(r, detail);
}

export { TAU };

// Velox Ridge — procedural point-cloud data for the VR-01 Summit trail runner.
//
// Everything here is pure math (no Three.js, no DOM) so the same data feeds the
// WebGL stage and can be unit-previewed in Node. Three states share one particle
// index space of N points:
//   A — assembled shoe (side profile: sculpted lugs, rocker, heel counter, collar, laces)
//   B — exploded layers (upper / foam / forked carbon plate / lug outsole floating apart)
//   C — terrain relief (stacked topographic contour lines of an alpine ridge)
//
// Layers: 0 = ripstop upper, 1 = dual-density foam, 2 = forked carbon plate, 3 = lug outsole.
// Weights per particle: [base, foam, accent, outsole] -> tinted by the active colorway in the shader.

const LEN = 3.4;
const HALF = LEN / 2;
const OUTSOLE = 0.078; // base sheet thickness (world units, ~6.9 mm at 1 u = 88 mm)
const LUG = 0.09; // 5 mm lugs (~8 mm)

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Cubic Hermite (Catmull-Rom tangents) over [[t, value], ...] control points.
function curve(pts) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const m = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    if (i === 0) m[i] = (ys[1] - ys[0]) / (xs[1] - xs[0]);
    else if (i === n - 1) m[i] = (ys[n - 1] - ys[n - 2]) / (xs[n - 1] - xs[n - 2]);
    else m[i] = (ys[i + 1] - ys[i - 1]) / (xs[i + 1] - xs[i - 1]);
  }
  // damp tangents slightly so flat plateaus stay flat
  for (let i = 0; i < n; i++) m[i] *= 0.8;
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[i] +
      (t3 - 2 * t2 + t) * h * m[i] +
      (-2 * t3 + 3 * t2) * ys[i + 1] +
      (t3 - t2) * h * m[i + 1]
    );
  };
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// ---------- profile curves (t = 0 heel .. 1 toe) ----------
// ground(t): bottom line of the outsole base sheet (lugs hang LUG below)
const ground = curve([
  [0.0, 0.07],
  [0.035, 0.0],
  [0.26, 0.0],
  [0.42, 0.028],
  [0.58, 0.022],
  [0.72, 0.05],
  [0.84, 0.11],
  [0.93, 0.2],
  [1.0, 0.31],
]);
// stack(t): foam thickness
const stack = curve([
  [0.0, 0.36],
  [0.16, 0.39],
  [0.34, 0.35],
  [0.52, 0.33],
  [0.72, 0.32],
  [0.86, 0.27],
  [0.95, 0.19],
  [1.0, 0.09],
]);
// upperH(t): height of the upper above the foam
const upperH = curve([
  [0.0, 0.0],
  [0.026, 0.2],
  [0.07, 0.46],
  [0.13, 0.55],
  [0.19, 0.49],
  [0.25, 0.39],
  [0.32, 0.34],
  [0.39, 0.36],
  [0.45, 0.43],
  [0.52, 0.52],
  [0.58, 0.5],
  [0.66, 0.44],
  [0.75, 0.385],
  [0.85, 0.325],
  [0.93, 0.265],
  [0.985, 0.15],
  [1.0, 0.0],
]);
// half width in plan
const wBodyRaw = curve([
  [0.0, 0.22],
  [0.04, 0.4],
  [0.1, 0.5],
  [0.2, 0.54],
  [0.34, 0.52],
  [0.48, 0.545],
  [0.62, 0.63],
  [0.74, 0.66],
  [0.84, 0.59],
  [0.92, 0.46],
  [0.975, 0.29],
  [1.0, 0.08],
]);

const gY = (t) => Math.max(0, ground(t));
const outTop = (t) => gY(t) + OUTSOLE;
const stackAt = (t) => Math.max(0.04, stack(t));
const midTop = (t) => outTop(t) + stackAt(t);
const upH = (t) => Math.max(0, upperH(t));
const crest = (t) => midTop(t) + upH(t);
const wB = (t) => Math.max(0.05, wBodyRaw(t));
const xOf = (t) => -HALF + t * LEN;

// Surface point on the upper shell for (t, a) with a in [0, PI]: a=0 -> lateral (+z) seam, a=PI/2 -> crest, a=PI -> medial seam.
function upperPoint(t, a) {
  const s = Math.max(0, Math.sin(a));
  const c = Math.cos(a);
  const y = midTop(t) + upH(t) * Math.pow(s, 0.82);
  const z = wB(t) * Math.sign(c) * Math.pow(Math.abs(c), 0.86);
  return { x: xOf(t), y, z };
}

// inverse: for a point on the lateral/medial top of the shell at given t and z, find the angle a in [0, PI]
function aForZ(t, z) {
  const w = wB(t);
  const c = clamp(Math.abs(z) / w, 0, 1);
  const a0 = Math.acos(Math.pow(c, 1 / 0.86));
  return z >= 0 ? a0 : Math.PI - a0;
}

// The collar opening: an oval cut in the top of the shell, t in [0.215, 0.40]
const HOLE_TC = 0.31;
const HOLE_HT = 0.115;
const HOLE_HZ = 0.31;
function holeHalfZ(t) {
  const u = (t - HOLE_TC) / HOLE_HT;
  if (Math.abs(u) >= 1) return 0;
  return HOLE_HZ * Math.sqrt(1 - u * u);
}

// Alpine ridge field for state C: two summits, a col, and spurs off the main line.
function terrainH(x, z) {
  const g = (cx, cz, sx, sz, a, rot = 0) => {
    const dx = x - cx;
    const dz = z - cz;
    const c = Math.cos(rot);
    const sn = Math.sin(rot);
    const rx = c * dx + sn * dz;
    const rz = -sn * dx + c * dz;
    return a * Math.exp(-((rx * rx) / (2 * sx * sx) + (rz * rz) / (2 * sz * sz)));
  };
  let h = 0;
  h += g(-1.05, 0.22, 0.92, 0.26, 1.0, 0.42); // main summit, sharp ridge running diagonal
  h += g(0.86, -0.3, 0.78, 0.24, 0.82, -0.34); // second summit
  h += g(0.06, 0.1, 0.42, 0.2, 0.34, 0.1); // col between them
  h += g(1.9, 0.72, 0.55, 0.2, 0.42, -0.5); // spur off the second summit
  h += g(-2.0, -0.66, 0.55, 0.22, 0.38, 0.62); // spur off the main summit
  h += g(-0.3, 1.12, 0.85, 0.18, 0.22, 0.16); // foreground whaleback
  h += g(0.5, -1.22, 0.9, 0.2, 0.24, -0.18); // back ridge
  h -= g(0.42, 0.96, 0.5, 0.24, 0.2, 0.2); // hollow in front of the col
  h -= g(-0.32, -1.02, 0.55, 0.22, 0.16, -0.1); // back bowl
  h += 0.028 * Math.sin(x * 3.4 + z * 2.1) + 0.014 * Math.sin(x * 7.3 - z * 4.7);
  if (h < 0) h = 0;
  return Math.pow(h, 1.22);
}

// Marching squares -> segments for each level
function contourSegments(level, grid, nx, nz, x0, dx, z0, dz) {
  const segs = [];
  const idx = (i, j) => j * (nx + 1) + i;
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const v00 = grid[idx(i, j)];
      const v10 = grid[idx(i + 1, j)];
      const v11 = grid[idx(i + 1, j + 1)];
      const v01 = grid[idx(i, j + 1)];
      const c = (v00 > level ? 8 : 0) | (v10 > level ? 4 : 0) | (v11 > level ? 2 : 0) | (v01 > level ? 1 : 0);
      if (c === 0 || c === 15) continue;
      const xa = x0 + i * dx;
      const xb = xa + dx;
      const za = z0 + j * dz;
      const zb = za + dz;
      const top = [mix(xa, xb, (level - v00) / (v10 - v00)), za];
      const right = [xb, mix(za, zb, (level - v10) / (v11 - v10))];
      const bottom = [mix(xa, xb, (level - v01) / (v11 - v01)), zb];
      const left = [xa, mix(za, zb, (level - v00) / (v01 - v00))];
      const push = (p, q) => segs.push(p[0], p[1], q[0], q[1]);
      switch (c) {
        case 1: push(left, bottom); break;
        case 2: push(bottom, right); break;
        case 3: push(left, right); break;
        case 4: push(top, right); break;
        case 5: push(left, top); push(bottom, right); break;
        case 6: push(top, bottom); break;
        case 7: push(left, top); break;
        case 8: push(top, left); break;
        case 9: push(top, bottom); break;
        case 10: push(top, right); push(left, bottom); break;
        case 11: push(top, right); break;
        case 12: push(left, right); break;
        case 13: push(bottom, right); break;
        case 14: push(left, bottom); break;
        default: break;
      }
    }
  }
  return segs;
}

export function buildTerrainPoints(N, seed = 7) {
  const rand = rng(seed);
  const x0 = -3.35;
  const x1 = 3.35;
  const z0 = -2.1;
  const z1 = 2.1;
  const nx = 180;
  const nz = 112;
  const dx = (x1 - x0) / nx;
  const dz = (z1 - z0) / nz;
  const grid = new Float32Array((nx + 1) * (nz + 1));
  let hmax = 0;
  for (let j = 0; j <= nz; j++) {
    for (let i = 0; i <= nx; i++) {
      const v = terrainH(x0 + i * dx, z0 + j * dz);
      grid[j * (nx + 1) + i] = v;
      if (v > hmax) hmax = v;
    }
  }
  const nLevels = 24;
  const levels = [];
  for (let k = 1; k <= nLevels; k++) levels.push((k / (nLevels + 0.8)) * hmax);

  // gather all segments per level
  const all = [];
  let total = 0;
  for (const lv of levels) {
    const segs = contourSegments(lv, grid, nx, nz, x0, dx, z0, dz);
    for (let s = 0; s < segs.length; s += 4) {
      const ax = segs[s], az = segs[s + 1], bx = segs[s + 2], bz = segs[s + 3];
      const len = Math.hypot(bx - ax, bz - az);
      if (len < 1e-5) continue;
      all.push({ ax, az, bx, bz, len, lv });
      total += len;
    }
  }
  // evenly spaced samples along the concatenated contour length
  const step = total / N;
  const out = new Float32Array(N * 3);
  const hgt = new Float32Array(N);
  let segIdx = 0;
  let segStart = 0;
  for (let i = 0; i < N; i++) {
    const target = (i + 0.15 + rand() * 0.5) * step;
    while (segIdx < all.length - 1 && segStart + all[segIdx].len < target) {
      segStart += all[segIdx].len;
      segIdx++;
    }
    const sg = all[Math.min(segIdx, all.length - 1)];
    const u = clamp((target - segStart) / sg.len, 0, 1);
    const x = mix(sg.ax, sg.bx, u);
    const z = mix(sg.az, sg.bz, u);
    const lv = sg.lv;
    // 3D relief: contour level lifts out of the plan, z compressed for the view
    const hn = lv / hmax;
    const y = -0.72 + Math.pow(hn, 0.92) * 1.72;
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z * 0.74;
    hgt[i] = hn;
  }
  // shuffle so morphing particles arrive from the whole shoe, not in layer bands
  const order = Array.from({ length: N }, (_, i) => i);
  for (let i = N - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const shufPos = new Float32Array(N * 3);
  const shufH = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const o = order[i];
    shufPos[i * 3] = out[o * 3];
    shufPos[i * 3 + 1] = out[o * 3 + 1];
    shufPos[i * 3 + 2] = out[o * 3 + 2];
    shufH[i] = hgt[o];
  }
  return { pos: shufPos, h: shufH };
}

// Contour polylines in 2D for the editorial vignettes (Field notes glyphs)
export function buildContourLines(seed, w = 160, h = 84, levels = 7) {
  const rand = rng(seed);
  const nx = 48;
  const nz = 26;
  const grid = new Float32Array((nx + 1) * (nz + 1));
  let hmax = 0;
  // small seeded ridge field
  const bumps = Array.from({ length: 4 }, () => ({
    cx: -1.4 + rand() * 2.8,
    cz: -0.6 + rand() * 1.2,
    sx: 0.45 + rand() * 0.5,
    sz: 0.28 + rand() * 0.3,
    a: 0.5 + rand() * 0.6,
  }));
  const H = (x, z) => {
    let v = 0.12 * Math.sin(x * 1.9 + z * 1.3) + 0.1;
    for (const b of bumps) v += b.a * Math.exp(-(((x - b.cx) ** 2) / (2 * b.sx * b.sx) + ((z - b.cz) ** 2) / (2 * b.sz * b.sz)));
    return v;
  };
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const v = H(-1.9 + (i / nx) * 3.8, -1 + (j / nz) * 2);
    grid[j * (nx + 1) + i] = v;
    if (v > hmax) hmax = v;
  }
  const paths = [];
  for (let k = 1; k <= levels; k++) {
    const lv = (k / (levels + 0.6)) * hmax;
    const segs = contourSegments(lv, grid, nx, nz, -1.9, 3.8 / nx, -1, 2 / nz);
    let d = '';
    for (let s = 0; s < segs.length; s += 4) {
      const px = (p) => ((p + 1.9) / 3.8) * w;
      const pz = (p) => ((p + 1) / 2) * h;
      d += `M${px(segs[s]).toFixed(1)} ${pz(segs[s + 1]).toFixed(1)}L${px(segs[s + 2]).toFixed(1)} ${pz(segs[s + 3]).toFixed(1)}`;
    }
    if (d) paths.push(d);
  }
  return paths;
}

// ---------- assembled shoe + exploded layers ----------
export function buildShoeCloud() {
  const rand = rng(20261225);
  const A = []; // { x, y, z, layer, w:[4], size }
  const push = (x, y, z, layer, w, size) =>
    A.push({ x, y, z, layer, w, size: size * (0.82 + rand() * 0.42) });

  const BASE = [1, 0, 0, 0];
  const FOAM = [0.18, 0.82, 0, 0];
  const FOAMTOP = [0.34, 0.66, 0, 0];
  const ACC = [0, 0, 1, 0];
  const LUGW = [0.07, 0, 0.16, 0.77];
  const SHEET = [0.05, 0, 0.06, 0.89];

  // ===== 0. Upper shell (ripstop) =====
  const N_SHELL = 2800;
  let placed = 0;
  let guard = 0;
  while (placed < N_SHELL && guard++ < 60000) {
    const t = 0.004 + rand() * 0.99;
    const a = rand() * Math.PI;
    const p = upperPoint(t, a);
    // collar opening cut-out
    if (t > HOLE_TC - HOLE_HT && t < HOLE_TC + HOLE_HT) {
      const hz = holeHalfZ(t);
      if (Math.abs(p.z) < hz && Math.sin(a) > 0.22) continue;
    }
    push(p.x, p.y, p.z, 0, BASE, 0.0135);
    placed++;
  }

  // ===== crisp silhouette & seam lines on the upper =====
  // crest line (top silhouette from the side): a = PI/2
  for (let i = 0; i < 300; i++) {
    const t = 0.02 + (i / 299) * 0.975;
    // skip the collar opening span
    if (t > HOLE_TC - HOLE_HT * 0.96 && t < HOLE_TC + HOLE_HT * 0.96) continue;
    const p = upperPoint(t, Math.PI / 2);
    push(p.x, p.y + 0.004, p.z + (rand() - 0.5) * 0.012, 0, BASE, 0.0165);
    push(p.x, p.y, -0.012 - rand() * 0.02, 0, BASE, 0.014); // mirrored back edge for volume
  }
  // seam lines where the upper meets the foam (a = 0 and a = PI)
  for (let i = 0; i < 360; i++) {
    const t = 0.012 + (i / 359) * 0.985;
    const pl = upperPoint(t, 0);
    push(pl.x, pl.y + 0.004, pl.z + 0.004, 0, BASE, 0.015);
    const pm = upperPoint(t, Math.PI);
    push(pm.x, pm.y + 0.004, pm.z - 0.004, 0, BASE, 0.0145);
  }

  // ===== collar rim (padded ring round the ankle opening) =====
  for (let i = 0; i < 400; i++) {
    const phi = (i / 400) * Math.PI * 2 + rand() * 0.02;
    const t = HOLE_TC + HOLE_HT * Math.cos(phi);
    const z = HOLE_HZ * Math.sin(phi) * 0.98;
    const a = aForZ(t, z);
    const p = upperPoint(t, a);
    const rr = 0.03 + rand() * 0.022;
    const ang = rand() * Math.PI * 2;
    push(
      p.x + Math.cos(ang) * rr * 0.9,
      p.y + 0.012 + Math.sin(ang) * rr * 0.55,
      p.z + Math.cos(ang) * rr * 0.6,
      0,
      BASE,
      0.0165
    );
  }
  // inner sock / insole hint: dim points a little below the opening
  for (let i = 0; i < 100; i++) {
    const t = HOLE_TC + (rand() - 0.5) * 2 * HOLE_HT * 0.8;
    const z = (rand() - 0.5) * 2 * holeHalfZ(t) * 0.75;
    const a = aForZ(t, z);
    const p = upperPoint(t, a);
    push(p.x, p.y - 0.07 - rand() * 0.05, p.z * 0.8, 0, [0.35, 0.1, 0, 0.55], 0.012);
  }

  // ===== tongue lock + laces crossing the instep =====
  const LACE_ROWS = 6;
  const laceT0 = 0.432;
  const laceStep = 0.043;
  const laceZ = 0.15;
  const surfAt = (t, z, lift) => {
    const a = aForZ(t, z);
    const p = upperPoint(t, a);
    p.y += lift;
    return p;
  };
  for (let r = 0; r < LACE_ROWS; r++) {
    const t = laceT0 + r * laceStep;
    // two crossing strands per row
    for (const dir of [1, -1]) {
      const n = 26;
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1);
        const tt = t + u * 0.03;
        const z = mix(-laceZ * dir, laceZ * dir, u) * 0.95;
        const p = surfAt(tt, z, 0.03 + Math.sin(u * Math.PI) * 0.012);
        push(p.x, p.y, p.z, 0, ACC, 0.0155);
      }
    }
    // eyelets
    for (const s of [-1, 1]) {
      const c = surfAt(t + 0.012, s * laceZ, 0.022);
      for (let i = 0; i < 9; i++) {
        const ang = (i / 9) * Math.PI * 2;
        push(c.x + Math.cos(ang) * 0.024, c.y + 0.004, c.z + Math.sin(ang) * 0.026, 0, ACC, 0.017);
      }
    }
  }
  // lace lock at the top of the lacing
  for (let i = 0; i < 46; i++) {
    const ang = rand() * Math.PI * 2;
    const rr = 0.02 + rand() * 0.036;
    const c = surfAt(0.7, 0, 0.036);
    push(c.x + Math.cos(ang) * rr, c.y + Math.sin(ang) * rr * 0.55, Math.sin(ang) * rr * 1.3, 0, ACC, 0.016);
  }

  // ===== heel pull loop =====
  for (let i = 0; i < 96; i++) {
    const u = i / 95;
    const ang = Math.PI * (0.12 + u * 0.78);
    const tB = 0.088;
    const bx = xOf(tB) - 0.02;
    const by = crest(tB) - 0.03;
    const rr = 0.1;
    const x = bx - Math.cos(ang) * rr * 1.15;
    const y = by + Math.sin(ang) * rr * 0.95;
    push(x, y, (rand() - 0.5) * 0.085, 0, ACC, 0.0155);
  }
  // heel counter clip: a U-shaped seam wrapping the rear quarter (lateral -> over the back -> medial)
  for (let i = 0; i < 190; i++) {
    const u = i / 189;
    // t sweeps 0.245 -> 0.03 at the lateral seam, rides over the heel at u=0.5
    const t = 0.245 - 0.2 * Math.pow(Math.abs(Math.cos(u * Math.PI)), 0.9) * (0.72 + 0.28 * Math.abs(Math.sin(u * Math.PI)));
    const a = u < 0.5 ? mix(0.06, Math.PI / 2, u * 2) : mix(Math.PI / 2, Math.PI - 0.06, (u - 0.5) * 2);
    const p = upperPoint(t, a);
    push(p.x, p.y + 0.004, p.z + Math.sign(p.z || 1) * 0.01, 0, [0.55, 0.05, 0.12, 0.28], 0.017);
  }

  // ===== rubber toe bumper wrapping the front of the upper =====
  for (let i = 0; i < 170; i++) {
    const t = 0.952 + rand() * 0.046;
    const a = rand() * Math.PI;
    const p = upperPoint(t, a);
    const lift = 0.01;
    push(p.x, p.y + lift * Math.abs(Math.sin(a)), p.z + Math.sign(p.z || 1) * lift * Math.abs(Math.cos(a)), 0, [0.2, 0.02, 0.08, 0.7], 0.0135);
  }
  // crisp edge line where the toe bumper meets the ripstop
  for (let i = 0; i < 70; i++) {
    const a = (i / 69) * Math.PI;
    const p = upperPoint(0.952, a);
    push(p.x, p.y + 0.008, p.z + Math.sign(p.z || 1) * 0.008, 0, [0.45, 0, 0.1, 0.45], 0.015);
  }

  // ===== lateral speed chevrons (brand mark, accent) =====
  const chevron = (t0, fracMid, fracEnd, n) => {
    const leg = (fa, fb, uStart) => {
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1);
        const t = mix(t0, t0 + 0.1, u);
        const frac = mix(fa, fb, u);
        const a = Math.asin(clamp(Math.pow(frac, 1 / 0.82), 0, 0.999));
        const p = upperPoint(t, a);
        push(p.x, p.y, p.z + 0.018, 0, ACC, 0.0175);
      }
    };
    leg(0.24, fracMid, 0);
    leg(fracMid, 0.24, 1);
  };
  chevron(0.338, 0.56, 0.24, 34);
  chevron(0.408, 0.56, 0.24, 34);
  chevron(0.478, 0.56, 0.24, 34);

  // ===== toe bumper seam + mudguard line =====
  for (let i = 0; i < 120; i++) {
    const u = i / 119;
    const t = 0.895 + Math.sin(u * Math.PI) * 0.012;
    const z = mix(-1, 1, u) * wB(t) * 0.98;
    const a = aForZ(t, z);
    const p = upperPoint(t, a);
    push(p.x, p.y + 0.006, p.z, 0, [0.55, 0, 0, 0.45], 0.016);
  }
  for (let i = 0; i < 90; i++) {
    const u = i / 89;
    const t = 0.66;
    const z = mix(-1, 1, u) * wB(t) * 0.995;
    const a = aForZ(t, z);
    const p = upperPoint(t, a);
    push(p.x, p.y, p.z, 0, BASE, 0.0145);
  }

  // ===== 1. Dual-density foam (side walls + edge lines + top surface) =====
  const stackH = (t) => stackAt(t);
  const wallZ = (t, f) => {
    const round = Math.pow(Math.sin(Math.PI * (0.08 + 0.84 * f)), 0.35);
    return wB(t) * 1.07 * (0.8 + 0.2 * round);
  };
  const foamY = (t, f) => outTop(t) + f * stackH(t);

  const N_FOAM = 1380;
  for (let i = 0; i < N_FOAM; i++) {
    const t = 0.006 + rand() * 0.988;
    const f = rand();
    const side = rand() < 0.5 ? 1 : -1;
    push(xOf(t), foamY(t, f), side * wallZ(t, f), 1, FOAM, 0.0128);
  }
  // top edge, bottom edge and sculpt line (crisp silhouette of the midsole)
  for (let i = 0; i < 130; i++) {
    const t = 0.012 + (i / 129) * 0.976;
    for (const side of [1, -1]) {
      push(xOf(t), foamY(t, 1) - 0.004, side * wallZ(t, 1), 1, FOAM, 0.0145);
      push(xOf(t), foamY(t, 0) + 0.004, side * wallZ(t, 0), 1, FOAM, 0.0145);
    }
  }
  for (let i = 0; i < 150; i++) {
    const t = 0.02 + (i / 149) * 0.96;
    for (const side of [1, -1]) {
      push(xOf(t), foamY(t, 0.52), side * (wallZ(t, 0.52) + 0.008), 1, FOAM, 0.0135);
    }
  }
  // foam top surface (visible when exploded)
  for (let i = 0; i < 290; i++) {
    const t = 0.02 + rand() * 0.96;
    const z = (rand() * 2 - 1) * wB(t) * 0.99;
    push(xOf(t), midTop(t) - 0.004, z, 1, FOAMTOP, 0.0125);
  }
  // heel & toe end caps
  for (let i = 0; i < 44; i++) {
    const z = (rand() * 2 - 1) * 0.2;
    push(xOf(0.002), foamY(0.002, rand()), z, 1, FOAM, 0.0125);
    const z2 = (rand() * 2 - 1) * 0.07;
    push(xOf(1.0), foamY(1.0, rand()), z2, 1, FOAM, 0.0125);
  }

  // ===== 2. Forked carbon plate =====
  // State A: a visible stripe inlaid in the foam side wall (fork splits at the forefoot).
  const plateY = (t) => outTop(t) + stackH(t) * 0.47 + Math.sin(Math.PI * clamp((t - 0.12) / 0.76, 0, 1)) * 0.035;
  const plateF = (t) => (plateY(t) - outTop(t)) / stackH(t);
  const N_PLATE = 1040;
  {
    let k = 0;
    const pushPlateA = (t, side, dy, size) => {
      const f = plateF(t);
      push(xOf(t), plateY(t) + dy, side * (wallZ(t, f) + 0.016), 2, ACC, size);
    };
    // full stripe 0.115..0.64, then two prongs 0.64..0.90
    while (k < N_PLATE) {
      const t = 0.115 + rand() * 0.79;
      const side = rand() < 0.5 ? 1 : -1;
      if (t < 0.64) {
        if (k >= N_PLATE) break;
        pushPlateA(t, side, (rand() - 0.5) * 0.04, 0.0145);
        k++;
      } else {
        const split = smooth(0.64, 0.9, t) * 0.085;
        if (k + 1 >= N_PLATE) continue;
        pushPlateA(t, side, -split - 0.012 + (rand() - 0.5) * 0.016, 0.014);
        pushPlateA(t, side, split + 0.012 + (rand() - 0.5) * 0.016, 0.014);
        k += 2;
      }
    }
  }

  // State B: the real forked sheet — outline + interior, floating out of the foam.
  const B = new Array(A.length);
  {
    for (let i = 0; i < A.length; i++) B[i] = A[i]; // default: keep
    const plateStart = A.findIndex((p) => p.layer === 2);
    const sheet = [];
    const wPlate = (t) => wB(t) * 0.8;
    const notch = (t) => (t <= 0.63 ? 0 : 0.62 * Math.pow((t - 0.63) / 0.26, 1.15));
    const TILT = 0.62; // front edge dips so the forked sheet reads from a camera above
    const platePoint = (t, zn, lift = 0) => {
      const z = zn * wPlate(t);
      return {
        x: xOf(t),
        y: plateY(t) - z * Math.sin(TILT) + lift,
        z: z * Math.cos(TILT),
      };
    };
    // outline: heel arc, both lateral edges, fork edges, tips
    const edge = (fn, n) => {
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1);
        const [t, zn] = fn(u);
        const p = platePoint(t, zn, 0);
        sheet.push({ x: p.x, y: p.y, z: p.z, layer: 2, w: ACC, size: 0.0155 * (0.85 + rand() * 0.3) });
      }
    };
    edge((u) => [0.115 + 0.02 * Math.sin(u * Math.PI) * 0.2, Math.cos(Math.PI * u)], 46); // heel end
    for (const s of [1, -1]) {
      edge((u) => [mix(0.115, 0.63, u), s], 60); // full-width edges
      // prong outer edge + inner (notch) edge + tip
      edge((u) => [mix(0.63, 0.895, u), s * (1 - 0.18 * u * u)], 54);
      edge((u) => [mix(0.63, 0.86, u), s * Math.max(notch(0.63 + u * 0.23), 0.05)], 46);
      edge((u) => [0.895 - 0.03 * (1 - Math.sin(u * Math.PI)), mix(notch(0.895) + 0.05, 0.82, u) * s], 22);
    }
    // interior fill
    let guard2 = 0;
    while (sheet.length < N_PLATE && guard2++ < 30000) {
      const t = 0.125 + rand() * 0.755;
      const zn = rand() * 2 - 1;
      if (t > 0.63 && Math.abs(zn) < Math.max(notch(t), 0.08)) continue;
      if (Math.abs(zn) > 1 - 0.14 * smooth(0.66, 0.9, t)) continue;
      const p = platePoint(t, zn);
      sheet.push({ x: p.x, y: p.y, z: p.z * 0.99, layer: 2, w: ACC, size: 0.0135 * (0.82 + rand() * 0.4) });
    }
    while (sheet.length < N_PLATE) sheet.push({ ...sheet[sheet.length % 40] });
    for (let i = 0; i < N_PLATE; i++) B[plateStart + i] = sheet[i];
  }

  // ===== 3. Lug outsole =====
  const wSole = (t) => wB(t) * 1.1;
  const LUG_ROWS = 17;
  for (let r = 0; r < LUG_ROWS; r++) {
    const t = 0.035 + (r / (LUG_ROWS - 1)) * 0.95;
    const dt = 0.019;
    const wRow = wSole(t);
    for (const zc of [-0.6, 0, 0.6]) {
      const zHalf = wRow * 0.21;
      const zMid = zc * wRow;
      const drop = Math.abs(zc) > 0.1 ? 0.012 : 0.0; // edge lugs bite deeper
      const yb = gY(t) - LUG - drop;
      // bottom face (crisp bottom edge of every lug)
      for (let i = 0; i < 8; i++) {
        push(xOf(t + (rand() - 0.5) * 2 * dt * 0.94), yb + rand() * 0.008, zMid + (rand() - 0.5) * 2 * zHalf, 3, LUGW, 0.0125);
      }
      // front & back walls
      for (let i = 0; i < 4; i++) {
        push(xOf(t - dt) + (rand() - 0.5) * 0.008, yb + rand() * (LUG + drop), zMid + (rand() - 0.5) * 2 * zHalf, 3, LUGW, 0.0115);
        push(xOf(t + dt) + (rand() - 0.5) * 0.008, yb + rand() * (LUG + drop), zMid + (rand() - 0.5) * 2 * zHalf, 3, LUGW, 0.0115);
      }
      // outer side face (faces the side camera) for the edge columns: a solid little block
      if (Math.abs(zc) > 0.1) {
        const zo = zMid + Math.sign(zc) * zHalf;
        const cols = 5;
        for (let cx = 0; cx < cols; cx++) {
          for (let cy = 0; cy < 3; cy++) {
            const u = (cx + 0.15 + rand() * 0.7) / cols;
            const v = (cy + 0.15 + rand() * 0.7) / 3;
            push(xOf(t + (u - 0.5) * 2 * dt * 0.92), yb + 0.006 + v * (LUG + drop - 0.01), zo, 3, LUGW, 0.0128);
          }
        }
        // slightly brighter face edge so each lug reads as a tooth
        for (let i = 0; i < 4; i++) {
          push(xOf(t + (rand() - 0.5) * 2 * dt * 0.9), yb + 0.004, zo + Math.sign(zc) * 0.004, 3, [0.2, 0, 0.2, 0.6], 0.013);
        }
      }
    }
  }
  // outsole base sheet side walls (both sides), top surface and end wraps
  for (let i = 0; i < 120; i++) {
    const t = 0.004 + rand() * 0.992;
    const side = rand() < 0.5 ? 1 : -1;
    push(xOf(t), gY(t) + rand() * OUTSOLE, side * wSole(t), 3, SHEET, 0.0125);
  }
  for (let i = 0; i < 130; i++) {
    const t = 0.008 + (i / 129) * 0.984;
    for (const side of [1, -1]) {
      push(xOf(t), gY(t) + OUTSOLE - 0.002, side * wSole(t), 3, SHEET, 0.0145);
      push(xOf(t), gY(t) + 0.005, side * wSole(t), 3, SHEET, 0.0135);
    }
  }
  for (let i = 0; i < 150; i++) {
    const t = 0.015 + rand() * 0.97;
    const z = (rand() * 2 - 1) * wSole(t) * 0.97;
    push(xOf(t), gY(t) + OUTSOLE - 0.004, z, 3, SHEET, 0.0125);
  }
  for (let i = 0; i < 30; i++) {
    push(xOf(0.004) + (rand() - 0.5) * 0.01, gY(0.004) - LUG * 0.5 + rand() * (OUTSOLE + LUG * 0.5), (rand() * 2 - 1) * 0.26, 3, SHEET, 0.0125);
    push(xOf(1.0) + (rand() - 0.5) * 0.01, gY(1.0) - LUG * 0.5 + rand() * (OUTSOLE + LUG * 0.5), (rand() * 2 - 1) * 0.1, 3, SHEET, 0.0125);
  }

  // ===== explode offsets per layer (state B) =====
  const OFFSET = {
    0: { dx: -0.06, dy: 0.66, dz: 0 },
    1: { dx: 0.0, dy: 0.17, dz: 0 },
    2: { dx: 0.05, dy: -0.36, dz: 0 },
    3: { dx: 0.1, dy: -0.92, dz: 0 },
  };
  for (let i = 0; i < A.length; i++) {
    if (A[i].layer === 2) continue; // plate handled above
    const o = OFFSET[A[i].layer];
    B[i] = { x: A[i].x + o.dx, y: A[i].y + o.dy, z: A[i].z + o.dz };
  }

  return { A, B };
}

// Build the full packed buffers used by the renderer.
export function buildVeloxData() {
  const { A, B } = buildShoeCloud();
  const N = A.length;
  const rand = rng(99);
  const posA = new Float32Array(N * 3);
  const posB = new Float32Array(N * 3);
  const posC = new Float32Array(N * 3);
  const weights = new Float32Array(N * 4);
  const layer = new Float32Array(N);
  const size = new Float32Array(N);
  const seed = new Float32Array(N);
  const scatter = new Float32Array(N * 3);
  const terrainH = new Float32Array(N);

  for (let i = 0; i < N; i++) {
    const a = A[i];
    const b = B[i];
    posA[i * 3] = a.x; posA[i * 3 + 1] = a.y; posA[i * 3 + 2] = a.z;
    posB[i * 3] = b.x; posB[i * 3 + 1] = b.y; posB[i * 3 + 2] = b.z;
    weights[i * 4] = a.w[0]; weights[i * 4 + 1] = a.w[1]; weights[i * 4 + 2] = a.w[2]; weights[i * 4 + 3] = a.w[3];
    layer[i] = a.layer;
    size[i] = a.size;
    seed[i] = rand();
    // scatter start for the intro: far shell around the shoe
    const th = rand() * Math.PI * 2;
    const ph = Math.acos(2 * rand() - 1);
    const rr = 2.6 + rand() * 3.4;
    scatter[i * 3] = Math.sin(ph) * Math.cos(th) * rr * 1.25;
    scatter[i * 3 + 1] = 0.5 + Math.cos(ph) * rr * 0.7;
    scatter[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * rr * 0.6;
  }
  const terr = buildTerrainPoints(N, 4242);
  posC.set(terr.pos);
  terrainH.set(terr.h);

  return { count: N, posA, posB, posC, weights, layer, size, seed, scatter, terrainH };
}

export const VELOX_CONST = { LEN, HALF };

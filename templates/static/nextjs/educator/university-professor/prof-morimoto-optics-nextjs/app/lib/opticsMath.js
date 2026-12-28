// Prof. Kenji Morimoto — Quantum Optics & Photonics Lab
// Pure 2D (x, z) optical-bench ray tracer shared by the Three.js scene, the HUD readout and the
// verification harness. Everything is computed from real textbook optics: Snell's law at both prism
// faces, total internal reflection (TIR), Sellmeier dispersion n(λ) of N-BK7 glass, planar mirror
// reflection and a circular spectrometer screen. No lookup tables, no faked angles.

export const DEG = Math.PI / 180;
export const TAU = Math.PI * 2;

/* ------------------------------------------------------------------ bench constants */

export const PRISM = {
  r: 1.35, // circumradius of the equilateral cross-section (world units)
  apex: 60, // apex angle A in degrees
  height: 1.72,
  cy: 0.96, // centre height above bench top (base sits on the rotation stage)
};

export const BEAM_Y = 0.86; // height of every horizontal beam above the bench top
export const LASER_APERTURE = { x: -5.42, z: 0 };
export const ARC = { r: 4.72, halfSpan: 52, y0: 0.18, y1: 1.74 };
export const PRISM_HALF_SPAN = [-55, 55]; // drag / slider range in degrees
export const PRISM_DEFAULT_ANGLE = 15;

// Two kinematic mirrors that fold the ±39–53° refracted beams back toward the spectrometer arc.
// Angles are measured from +x toward +z, matching the 2D (x, z) bench plane.
export const MIRRORS = [
  { id: 'M1', cx: 2.2, cz: -1.8, angle: -20, half: 1.1 },
  { id: 'M2', cx: 3.4, cz: -1.8, angle: 40, half: 0.9 },
];

/* ------------------------------------------------------------------ wavelengths & dispersion */

// Cauchy-style N-BK7 Sellmeier coefficients (λ in µm).
const BK7_B = [1.03961212, 0.231792344, 1.01046945];
const BK7_C = [0.00600069867, 0.0200179144, 103.560653];

/** Sellmeier refractive index of N-BK7 glass at wavelength `nm` (nanometres). */
export function nOf(nm) {
  const l2 = (nm / 1000) ** 2;
  let s = 1;
  for (let i = 0; i < 3; i += 1) s += (BK7_B[i] * l2) / (l2 - BK7_C[i]);
  return Math.sqrt(s);
}

/** Minimum deviation of an equilateral prism (degrees) at refractive index n. */
export function minDeviation(n, apexDeg = PRISM.apex) {
  const s = n * Math.sin((apexDeg / 2) * DEG);
  if (s >= 1) return null;
  return 2 * Math.asin(s) / DEG - apexDeg;
}

/** Approximate visible-spectrum RGB (0–255) for a wavelength in nm. */
export function wavelengthToRgb(nm) {
  let R = 0;
  let G = 0;
  let B = 0;
  if (nm >= 380 && nm < 440) {
    R = -(nm - 440) / (440 - 380);
    B = 1;
  } else if (nm >= 440 && nm < 490) {
    G = (nm - 440) / (490 - 440);
    B = 1;
  } else if (nm >= 490 && nm < 510) {
    G = 1;
    B = -(nm - 510) / (510 - 490);
  } else if (nm >= 510 && nm < 580) {
    R = (nm - 510) / (580 - 510);
    G = 1;
  } else if (nm >= 580 && nm < 645) {
    R = 1;
    G = -(nm - 645) / (645 - 580);
  } else if (nm >= 645 && nm <= 780) {
    R = 1;
  }
  // edge attenuation + gamma
  let f = 1;
  if (nm >= 380 && nm < 420) f = 0.3 + (0.7 * (nm - 380)) / 40;
  else if (nm > 680 && nm <= 780) f = 0.3 + (0.7 * (780 - nm)) / 100;
  const g = (c) => Math.round(255 * Math.min(1, Math.max(0, (c * f) ** 0.8)));
  return [g(R), g(G), g(B)];
}

export function rgbToHex([r, g, b]) {
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export const WAVELENGTHS = [
  { key: '450', nm: 450, label: '450 nm', name: 'Sapphire', ui: '#4D7BFF' },
  { key: '532', nm: 532, label: '532 nm', name: 'Emerald', ui: '#10B981' },
  { key: '633', nm: 633, label: '633 nm', name: 'Ruby', ui: '#FF5A47' },
  { key: 'white', nm: null, label: 'White', name: 'Spectrum', ui: 'spectrum' },
];

/** Wavelengths sampled for the white-spectrum dispersion fan. */
export const WHITE_SAMPLES = [405, 425, 445, 465, 485, 508, 532, 556, 582, 610, 640, 670];

export function getWavelength(key) {
  return WAVELENGTHS.find((w) => w.key === key) || WAVELENGTHS[1];
}

/* ------------------------------------------------------------------ 2D vector helpers */

const V = {
  sub: (a, b) => ({ x: a.x - b.x, z: a.z - b.z }),
  add: (a, b, s = 1) => ({ x: a.x + b.x * s, z: a.z + b.z * s }),
  mul: (a, s) => ({ x: a.x * s, z: a.z * s }),
  dot: (a, b) => a.x * b.x + a.z * b.z,
  flip: (n) => ({ x: -n.x, z: -n.z }),
  len: (a) => Math.hypot(a.x, a.z),
  norm: (a) => {
    const l = Math.hypot(a.x, a.z) || 1;
    return { x: a.x / l, z: a.z / l };
  },
};

function prismEdges(thetaDeg) {
  const a0 = Math.PI + thetaDeg * DEG;
  const v = [0, 1, 2].map((k) => {
    const a = a0 + (k * TAU) / 3;
    return { x: PRISM.r * Math.cos(a), z: PRISM.r * Math.sin(a) };
  });
  return [0, 1, 2].map((k) => {
    const p1 = v[k];
    const p2 = v[(k + 1) % 3];
    const d = V.sub(p2, p1);
    const l = V.len(d);
    const t = { x: d.x / l, z: d.z / l };
    return { p1, p2, t, n: { x: t.z, z: -t.x }, len: l };
  });
}

function raySegment(o, d, p1, p2) {
  const ex = p2.x - p1.x;
  const ez = p2.z - p1.z;
  const den = d.x * ez - d.z * ex;
  if (Math.abs(den) < 1e-9) return null;
  const px = p1.x - o.x;
  const pz = p1.z - o.z;
  const t = (px * ez - pz * ex) / den;
  const u = (px * d.z - pz * d.x) / den;
  if (t > 1e-5 && u >= -1e-5 && u <= 1 + 1e-5) return { t, u, p: V.add(o, d, t) };
  return null;
}

/** Vector Snell refraction. `n` must oppose the incident direction (dot(d, n) < 0). η = n1 / n2. */
function refract(d, n, eta) {
  const cosi = -V.dot(d, n);
  const k = 1 - eta * eta * (1 - cosi * cosi);
  if (k < 0) return null;
  const cost = Math.sqrt(k);
  return {
    x: eta * d.x + (eta * cosi - cost) * n.x,
    z: eta * d.z + (eta * cosi - cost) * n.z,
  };
}

function reflect(d, n) {
  const dn = V.dot(d, n);
  return { x: d.x - 2 * dn * n.x, z: d.z - 2 * dn * n.z };
}

function mirrorSegment(m) {
  const c = Math.cos(m.angle * DEG);
  const s = Math.sin(m.angle * DEG);
  return {
    id: m.id,
    p1: { x: m.cx - c * m.half, z: m.cz - s * m.half },
    p2: { x: m.cx + c * m.half, z: m.cz + s * m.half },
    n: { x: -s, z: c }, // perpendicular to mirror plane
  };
}

const MIRROR_SEGS = MIRRORS.map(mirrorSegment);

function rayCircle(o, d, R) {
  // |o + t d|² = R²  (o and d in the x,z plane, circle centred at origin)
  const b = 2 * (o.x * d.x + o.z * d.z);
  const c = o.x * o.x + o.z * o.z - R * R;
  const disc = b * b - 4 * c;
  if (disc < 0) return null;
  const sq = Math.sqrt(disc);
  const t1 = (-b - sq) / 2;
  const t2 = (-b + sq) / 2;
  const t = t1 > 1e-5 ? t1 : t2 > 1e-5 ? t2 : null;
  if (t == null) return null;
  const p = V.add(o, d, t);
  const ang = Math.atan2(p.z, p.x) / DEG;
  if (Math.abs(ang) > ARC.halfSpan + 0.5) return null;
  return { t, p, angle: ang };
}

/** Trace the downstream (outside-the-prism) ray against the mirror array and the arc screen. */
function traceDownstream(origin, dir) {
  const segments = [];
  let o = { ...origin };
  let d = { ...dir };
  let hit = null;
  let bounces = 0;
  for (let step = 0; step < 5; step += 1) {
    let best = null;
    let kind = null;
    let mirror = null;
    for (const m of MIRROR_SEGS) {
      const h = raySegment(o, d, m.p1, m.p2);
      if (h && (!best || h.t < best.t)) {
        best = h;
        kind = 'mirror';
        mirror = m;
      }
    }
    const arcHit = rayCircle(o, d, ARC.r);
    if (arcHit && (!best || arcHit.t < best.t)) {
      best = arcHit;
      kind = 'arc';
    }
    // bench edge (free-space exit)
    const reach = 7.6;
    if (!best || best.t > reach) {
      const end = V.add(o, d, reach);
      segments.push({ a: o, b: end, kind: step === 0 ? 'exit' : 'mirror' });
      hit = null;
      break;
    }
    if (kind === 'mirror') {
      segments.push({ a: o, b: best.p, kind: step === 0 ? 'exit' : 'mirror' });
      d = reflect(d, mirror.n);
      o = V.add(best.p, d, 1e-4);
      bounces += 1;
      if (bounces > 3) break;
    } else {
      segments.push({ a: o, b: best.p, kind: step === 0 ? 'exit' : 'mirror' });
      hit = { type: 'arc', angle: best.angle, point: best.p };
      break;
    }
  }
  return { segments, hit, bounces };
}

/**
 * Trace one wavelength through the rotating prism.
 * @param {number} nm wavelength in nanometres
 * @param {number} angleDeg prism rotation about the vertical axis (degrees)
 */
export function traceRay(nm, angleDeg) {
  const edges = prismEdges(angleDeg);
  const n = nOf(nm);
  const laser = { x: LASER_APERTURE.x, z: LASER_APERTURE.z };
  const d0 = { x: 1, z: 0 };

  // 1) laser -> prism entry face
  let entry = null;
  let entryEdge = null;
  for (const e of edges) {
    const h = raySegment(laser, d0, e.p1, e.p2);
    if (h && (!entry || h.t < entry.t)) {
      entry = h;
      entryEdge = e;
    }
  }
  if (!entry) {
    return {
      nm, n, theta1: null, theta2: null, delta: null, deltaMin: minDeviation(n),
      tir: false, tirCount: 0, entryPoint: null, exitPoint: null, exitDir: null,
      segments: [{ a: laser, b: { x: 3, z: 0 }, kind: 'entry' }],
      reflected: null, downstream: { segments: [], hit: null, bounces: 0 },
    };
  }

  // 2) refract into the glass (air -> BK7)
  const nIn = V.dot(d0, entryEdge.n) > 0 ? V.flip(entryEdge.n) : entryEdge.n;
  const cosI = Math.min(1, Math.max(-1, -V.dot(d0, nIn)));
  const theta1 = Math.acos(cosI) / DEG;
  const dIn = refract(d0, nIn, 1 / n);
  const theta2 = Math.asin(Math.min(1, (Math.sin(theta1 * DEG) / n))) / DEG;

  // weak first-surface Fresnel reflection (ghost beam)
  const reflDir = reflect(d0, nIn);
  const reflected = { a: entry.p, b: V.add(entry.p, reflDir, 2.4), dir: reflDir };

  if (!dIn) {
    // Grazing incidence can never TIR going air -> glass; kept for completeness.
    return {
      nm, n, theta1, theta2, delta: theta1, deltaMin: minDeviation(n), tir: false, tirCount: 0,
      entryPoint: entry.p, exitPoint: entry.p, exitDir: reflDir,
      segments: [{ a: laser, b: entry.p, kind: 'entry' }], reflected, downstream: { segments: [], hit: null, bounces: 0 },
    };
  }

  // 3) propagate inside the glass with TIR support
  let inside = V.add(entry.p, dIn, 1e-4);
  let di = dIn;
  let tirCount = 0;
  let exitPoint = null;
  let exitDir = null;
  const glassSegs = [];
  for (let b = 0; b < 8; b += 1) {
    let h = null;
    let he = null;
    for (const e of edges) {
      const r = raySegment(inside, di, e.p1, e.p2);
      if (r && (!h || r.t < h.t)) {
        h = r;
        he = e;
      }
    }
    if (!h) break;
    const outward = V.dot(di, he.n) > 0 ? he.n : V.flip(he.n);
    const faceNormal = V.flip(outward); // opposes the inside ray
    const dOut = refract(di, faceNormal, n);
    glassSegs.push({ a: inside, b: h.p, kind: 'inside' });
    if (!dOut) {
      tirCount += 1;
      di = reflect(di, outward);
      inside = V.add(h.p, di, 1e-4);
      continue;
    }
    exitPoint = h.p;
    exitDir = dOut;
    break;
  }

  if (!exitDir) {
    // trapped by TIR along the sampled path
    return {
      nm, n, theta1, theta2, delta: null, deltaMin: minDeviation(n), tir: true, tirCount,
      entryPoint: entry.p, exitPoint: glassSegs.at(-1)?.b || entry.p, exitDir: null,
      segments: [{ a: laser, b: entry.p, kind: 'entry' }, ...glassSegs], reflected,
      downstream: { segments: [], hit: null, bounces: 0 },
    };
  }

  // 4) deviation from the original +x laser axis
  const exitAngle = Math.atan2(exitDir.z, exitDir.x) / DEG; // signed
  const delta = Math.abs(exitAngle);
  const downstream = traceDownstream(exitPoint, exitDir);

  return {
    nm,
    n,
    theta1,
    theta2,
    exitAngle,
    delta,
    deltaMin: minDeviation(n),
    tir: tirCount > 0,
    tirCount,
    entryPoint: entry.p,
    exitPoint,
    exitDir,
    segments: [
      { a: laser, b: entry.p, kind: 'entry' },
      ...glassSegs,
      ...downstream.segments,
    ],
    reflected,
    downstream,
  };
}

/** Trace the whole scene for a UI wavelength mode ('450' | '532' | '633' | 'white'). */
export function traceScene(mode, angleDeg) {
  const wl = getWavelength(mode);
  if (mode !== 'white') {
    const ray = traceRay(wl.nm, angleDeg);
    const rgb = wavelengthToRgb(wl.nm);
    return {
      mode,
      isWhite: false,
      primary: ray,
      rays: [{ ...ray, color: rgb, hex: rgbToHex(rgb), nm: wl.nm }],
      entry: ray.segments[0],
      entryColor: rgbToHex(rgb),
    };
  }
  const rays = WHITE_SAMPLES.map((nm) => {
    const r = traceRay(nm, angleDeg);
    const rgb = wavelengthToRgb(nm);
    return { ...r, color: rgb, hex: rgbToHex(rgb), nm };
  });
  const center = rays.find((r) => r.nm === 532) || rays[Math.floor(rays.length / 2)];
  return {
    mode,
    isWhite: true,
    primary: center,
    rays,
    entry: center.segments[0],
    entryColor: '#F8FAFC',
  };
}

/** Build the compact HUD readout from the traced scene. */
export function computeReadout(mode, angleDeg) {
  const scene = traceScene(mode, angleDeg);
  const primary = scene.primary;
  const deltas = scene.rays.map((r) => r.delta).filter((v) => v != null);
  const spread = deltas.length > 1 ? Math.max(...deltas) - Math.min(...deltas) : 0;
  const hitAngles = scene.rays.map((r) => r.downstream.hit?.angle).filter((v) => v != null);
  const wl = getWavelength(mode);
  return {
    mode,
    isWhite: scene.isWhite,
    label: wl.label,
    name: wl.name,
    nm: scene.isWhite ? '400–670' : String(wl.nm),
    n: primary.n,
    theta1: primary.theta1,
    theta2: primary.theta2,
    delta: primary.delta,
    deltaMin: primary.deltaMin,
    spread,
    tir: scene.rays.some((r) => r.tir),
    exitAngle: primary.exitAngle,
    hitCount: hitAngles.length,
    hitAngles,
    angleDeg,
  };
}

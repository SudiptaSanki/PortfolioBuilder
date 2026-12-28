// Veloce GT-9 — procedural sculpted concept coupe.
// The body shell is a hand-lofted surface: 66 stations along the length, each one a
// closed Catmull-Rom cross-section (rocked underbody, wheel-arch cut-outs, sculpted
// side bulge, shoulder, crowned deck). From that one loft come the fastback silhouette,
// the wide rear haunches, the tapered nose and the Kamm tail. Everything else —
// bubble glass canopy, interior, multi-spoke wheels, LED blades, carbon aero — is built
// parametrically around it. No external models or textures.
import * as THREE from 'three'

export const CAR = {
  length: 4.72,
  axleF: 1.42,
  axleR: -1.36,
  archF: 0.424,
  archR: 0.432,
  wheelY: 0.35,
  wheelRF: 0.35,
  wheelRR: 0.355,
  wheelZF: 0.83,
  wheelZR: 0.84,
  xMin: -2.36,
  xMax: 2.36,
}

const CR_ROWS = [
  [-2.36, 0.875], [-2.18, 0.952], [-1.9, 0.962], [-1.6, 0.958], [-1.36, 0.955],
  [-1.1, 0.93], [-0.8, 0.912], [-0.2, 0.897], [0.4, 0.882], [0.86, 0.866],
  [1.15, 0.868], [1.42, 0.872], [1.65, 0.834], [1.9, 0.758], [2.12, 0.668],
  [2.28, 0.588], [2.36, 0.532],
]

/* Piecewise Catmull-Rom 1-D spline through sorted [x, value] keys (clamped ends). */
function spline(keys) {
  const n = keys.length
  const m = new Array(n)
  for (let i = 0; i < n; i += 1) {
    const a = keys[Math.max(0, i - 1)]
    const b = keys[Math.min(n - 1, i + 1)]
    m[i] = (b[1] - a[1]) / Math.max(1e-6, b[0] - a[0])
  }
  return (x) => {
    if (x <= keys[0][0]) return keys[0][1]
    if (x >= keys[n - 1][0]) return keys[n - 1][1]
    let i = 0
    while (i < n - 2 && x > keys[i + 1][0]) i += 1
    const x0 = keys[i][0], x1 = keys[i + 1][0]
    const h = x1 - x0
    const t = (x - x0) / h
    const t2 = t * t, t3 = t2 * t
    const h00 = 2 * t3 - 3 * t2 + 1
    const h10 = t3 - 2 * t2 + t
    const h01 = -2 * t3 + 3 * t2
    const h11 = t3 - t2
    return h00 * keys[i][1] + h10 * h * m[i] + h01 * keys[i + 1][1] + h11 * h * m[i + 1]
  }
}

const yFloorS = spline([
  [-2.36, 0.3], [-2.14, 0.235], [-1.75, 0.185], [-1.36, 0.16], [0, 0.15],
  [1.42, 0.155], [1.75, 0.165], [2.05, 0.21], [2.25, 0.275], [2.36, 0.315],
])
export const yTopS = spline(CR_ROWS)
const wMaxS = spline([
  [-2.36, 0.74], [-2.2, 0.9], [-1.95, 0.975], [-1.6, 1.0], [-1.36, 1.015],
  [-1.05, 1.005], [-0.6, 0.975], [-0.1, 0.955], [0.45, 0.95], [0.9, 0.95],
  [1.15, 0.962], [1.42, 0.985], [1.65, 0.965], [1.9, 0.915], [2.12, 0.825],
  [2.28, 0.715], [2.36, 0.61],
])
const wTopS = spline([
  [-2.36, 0.6], [-2.15, 0.77], [-1.85, 0.84], [-1.36, 0.84], [-0.8, 0.815],
  [-0.1, 0.8], [0.45, 0.79], [0.9, 0.775], [1.2, 0.785], [1.42, 0.81],
  [1.72, 0.775], [2.0, 0.69], [2.2, 0.565], [2.36, 0.4],
])
const CROWN = 0.024

function archProfile(x) {
  let y = null
  for (const [ax, R] of [[CAR.axleF, CAR.archF], [CAR.axleR, CAR.archR]]) {
    const dx = x - ax
    if (Math.abs(dx) < R) {
      const yy = CAR.wheelY + Math.sqrt(Math.max(0, R * R - dx * dx))
      y = y === null ? yy : Math.max(y, yy)
    }
  }
  return y
}

/* Half cross-section control points at station x. Returns { half, bottomLen } */
function sectionHalf(x) {
  const yFloor = yFloorS(x)
  const deck = yTopS(x)
  const w = wMaxS(x)
  const wt = wTopS(x)
  const zCut = Math.min(0.66, w * 0.74)
  const arch = archProfile(x)
  const inArch = arch !== null
  let bottom
  let zStart
  let yStart
  if (inArch) {
    const zLip = Math.min(w * 0.972, 0.998)
    bottom = [
      [0, yFloor], [zCut * 0.55, yFloor], [zCut, yFloor + 0.004],
      [zCut, (yFloor + arch) * 0.5], [zCut, arch - 0.008],
      [zCut + (zLip - zCut) * 0.3, arch], [zCut + (zLip - zCut) * 0.66, arch], [zLip, arch],
    ]
    zStart = zLip
    yStart = arch
  } else {
    const zLip = w * 0.865
    bottom = [
      [0, yFloor], [zCut * 0.55, yFloor], [zCut, yFloor + 0.004],
      [zCut + (zLip - zCut) * 0.2, yFloor + 0.01],
      [zCut + (zLip - zCut) * 0.45, yFloor + 0.008],
      [zCut + (zLip - zCut) * 0.72, yFloor + 0.008],
      [zCut + (zLip - zCut) * 0.9, yFloor + 0.022], [zLip, yFloor + 0.045],
    ]
    zStart = zLip
    yStart = yFloor + 0.045
  }
  const top = deck + CROWN
  const h = Math.max(0.06, top - yStart)
  const skin = [
    [zStart + (w - zStart) * 0.7, yStart + h * 0.06],
    [w * 0.995, yStart + h * 0.22],
    [w, yStart + h * 0.44],
    [w * 0.988, yStart + h * 0.64],
    [wt * 1.05, yStart + h * 0.86],
    [wt * 1.01, top - 0.035],
    [wt * 0.72, top - 0.008],
    [wt * 0.3, top],
    [0, top],
  ]
  return { half: bottom.concat(skin), bottomLen: bottom.length }
}

function sampleClosed(pts, M) {
  const n = pts.length
  const out = new Array(M)
  for (let j = 0; j < M; j += 1) {
    const f = (j / M) * n
    const i = Math.floor(f)
    const t = f - i
    const p0 = pts[(i - 1 + n) % n]
    const p1 = pts[i % n]
    const p2 = pts[(i + 1) % n]
    const p3 = pts[(i + 2) % n]
    const t2 = t * t
    const t3 = t2 * t
    out[j] = [
      0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
      0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
    ]
  }
  return out
}

function sampleOpen(pts, M) {
  const n = pts.length
  const out = new Array(M)
  for (let j = 0; j < M; j += 1) {
    const f = (j / (M - 1)) * (n - 1)
    const i = Math.min(n - 2, Math.floor(f))
    const t = f - i
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(n - 1, i + 2)]
    const t2 = t * t
    const t3 = t2 * t
    out[j] = [
      0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
      0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
    ]
  }
  return out
}

/* Outer-skin half width z at a given (x, y) — used to seat trim flush on the body. */
export function surfaceHalfWidth(x, y) {
  const { half, bottomLen } = sectionHalf(x)
  const pts = sampleOpen(half.slice(bottomLen - 1), 40)
  let best = 0
  for (let i = 0; i < pts.length - 1; i += 1) {
    const [z0, y0] = pts[i]
    const [z1, y1] = pts[i + 1]
    if ((y0 <= y && y <= y1) || (y1 <= y && y <= y0)) {
      const t = Math.abs(y1 - y0) < 1e-6 ? 0 : (y - y0) / (y1 - y0)
      best = Math.max(best, z0 + (z1 - z0) * t)
    }
  }
  return best
}

/* Profile silhouette height (highest point) at x — powers the wind-tunnel streamlines. */
export function roofProfileY(x) {
  return yTopS(x) + CROWN
}

/* ------------------------------------------------------------------ */
/* Body shell geometry                                                 */
/* ------------------------------------------------------------------ */
function buildBodyGeometry() {
  const N = 67
  const M = 48
  const stations = []
  for (let i = 0; i < N; i += 1) {
    const t = i / (N - 1)
    // slightly denser stations at both ends where curvature is highest
    const eased = t + 0.06 * Math.sin(t * Math.PI * 2) * 0.5
    stations.push(CAR.xMin + (CAR.xMax - CAR.xMin) * Math.min(1, Math.max(0, eased)))
  }
  stations[0] = CAR.xMin
  stations[N - 1] = CAR.xMax

  const pos = []
  const uv = []
  const idx = []
  for (let i = 0; i < N; i += 1) {
    const x = stations[i]
    const { half } = sectionHalf(x)
    const ctrl = half.concat(half.slice(1, -1).reverse().map(([z, y]) => [-z, y]))
    const ring = sampleClosed(ctrl, M)
    for (let j = 0; j < M; j += 1) {
      pos.push(x, ring[j][1], ring[j][0])
      uv.push(i / (N - 1), j / M)
    }
  }
  for (let i = 0; i < N - 1; i += 1) {
    for (let j = 0; j < M; j += 1) {
      const a = i * M + j
      const b = i * M + ((j + 1) % M)
      const c = (i + 1) * M + j
      const d = (i + 1) * M + ((j + 1) % M)
      idx.push(a, c, b, b, c, d)
    }
  }
  // Front cap (x = xMax, faces +X) and rear cap (x = xMin, faces −X)
  const capAt = (i, front) => {
    const x = stations[i]
    const { half } = sectionHalf(x)
    const ctrl = half.concat(half.slice(1, -1).reverse().map(([z, y]) => [-z, y]))
    const ring = sampleClosed(ctrl, M)
    const center = pos.length / 3
    const yMid = (yFloorS(x) + yTopS(x) + CROWN) * 0.5
    pos.push(x, yMid, 0)
    uv.push(front ? 0.5 : 0.5, 0.5)
    for (let j = 0; j < M; j += 1) {
      pos.push(x, ring[j][1], ring[j][0])
      uv.push(j / M, 0.5)
    }
    for (let j = 0; j < M; j += 1) {
      const a = center + 1 + j
      const b = center + 1 + ((j + 1) % M)
      if (front) idx.push(center, b, a)
      else idx.push(center, a, b)
    }
  }
  capAt(N - 1, true)
  capAt(0, false)

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return geo
}

/* ------------------------------------------------------------------ */
/* Glass canopy loft                                                   */
/* ------------------------------------------------------------------ */
const canopyWBase = spline([
  [-1.96, 0.22], [-1.8, 0.38], [-1.4, 0.53], [-0.9, 0.62], [-0.3, 0.655],
  [0.2, 0.655], [0.65, 0.625], [0.92, 0.575], [1.06, 0.5],
])
const canopyHeight = spline([
  [-1.96, 0.0], [-1.82, 0.03], [-1.6, 0.11], [-1.3, 0.21], [-0.9, 0.31],
  [-0.5, 0.375], [-0.15, 0.4], [0.22, 0.375], [0.58, 0.28], [0.82, 0.15],
  [0.98, 0.045], [1.06, 0.0],
])

function buildCanopyGeometry() {
  const N = 44
  const K = 30
  const x0 = -1.96
  const x1 = 1.06
  const pos = []
  const uv = []
  const idx = []
  for (let i = 0; i < N; i += 1) {
    const x = x0 + (x1 - x0) * (i / (N - 1))
    const yBase = yTopS(x) - 0.004
    const H = Math.max(0.0, canopyHeight(x))
    const wB = canopyWBase(x)
    for (let k = 0; k < K; k += 1) {
      const s = k / (K - 1)
      const ang = Math.PI * s
      const z = wB * Math.cos(ang)
      const prof = Math.pow(Math.max(0, Math.sin(ang)), 0.72)
      pos.push(x, yBase + H * prof, z)
      uv.push(i / (N - 1), s)
    }
  }
  for (let i = 0; i < N - 1; i += 1) {
    for (let k = 0; k < K - 1; k += 1) {
      const a = i * K + k
      const b = i * K + k + 1
      const c = (i + 1) * K + k
      const d = (i + 1) * K + k + 1
      idx.push(a, b, c, b, d, c)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  // Make sure the normals point outward (upward) — flip winding if needed
  const nrm = geo.getAttribute('normal')
  let sum = 0
  for (let i = 0; i < nrm.count; i += 1) sum += nrm.getY(i)
  if (sum < 0) {
    for (let i = 0; i < idx.length; i += 3) {
      const t = idx[i + 1]
      idx[i + 1] = idx[i + 2]
      idx[i + 2] = t
    }
    geo.setIndex(idx)
    geo.computeVertexNormals()
  }
  return geo
}

/* ------------------------------------------------------------------ */
/* Small geometry helpers                                              */
/* ------------------------------------------------------------------ */
function roundedRectShape(w, h, r) {
  const s = new THREE.Shape()
  const x = -w / 2, y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

/* Extrude a 2-D plan outline (X = length, Y → mapped to Z) lying flat in XZ, thickness along Y. */
function planExtrude(points, thickness, bevel = 0.01) {
  const shape = new THREE.Shape()
  points.forEach(([x, z], i) => {
    if (i === 0) shape.moveTo(x, z)
    else shape.lineTo(x, z)
  })
  shape.closePath()
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 10,
  })
  geo.rotateX(-Math.PI / 2) // shape Y → −Z, extrusion depth → +Y
  geo.computeVertexNormals()
  return geo
}

function smoothPlan(points, samples = 28) {
  const n = points.length
  const out = []
  for (let i = 0; i < n; i += 1) {
    const p0 = points[(i - 1 + n) % n]
    const p1 = points[i]
    const p2 = points[(i + 1) % n]
    const p3 = points[(i + 2) % n]
    for (let s = 0; s < samples; s += 1) {
      const t = s / samples
      const t2 = t * t, t3 = t2 * t
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ])
    }
  }
  return out
}

/* A surface-hugging ribbon: samples (x, y) along the body skin on side sx, offsets
   outward by `lift`, builds a vertical band of half-height `half` centred on the curve. */
function skinRibbon({ xs, ys, half, lift, sx, samples = 16 }) {
  const pos = []
  const uv = []
  const idx = []
  // resample curve with Catmull-Rom across [x, y] key pairs
  const keys = xs.map((x, i) => [x, ys[i]])
  const cv = (t) => {
    const f = t * (keys.length - 1)
    const i = Math.min(keys.length - 2, Math.floor(f))
    const u = f - i
    const p0 = keys[Math.max(0, i - 1)]
    const p1 = keys[i]
    const p2 = keys[i + 1]
    const p3 = keys[Math.min(keys.length - 1, i + 2)]
    const u2 = u * u, u3 = u2 * u
    return [
      0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3),
      0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3),
    ]
  }
  for (let i = 0; i < samples; i += 1) {
    const [x, y] = cv(i / (samples - 1))
    const yLo = y - half
    const yHi = y + half
    const zLo = surfaceHalfWidth(x, Math.max(yFloorS(x) + 0.02, yLo)) + lift
    const zHi = surfaceHalfWidth(x, yHi) + lift
    pos.push(x, yLo, sx * zLo, x, yHi, sx * zHi)
    uv.push(i / (samples - 1), 0, i / (samples - 1), 1)
  }
  for (let i = 0; i < samples - 1; i += 1) {
    const a = i * 2
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return geo
}

/* Flat ribbon across the rear face (tail blade): z from −halfZ..+halfZ at height y,
   bulging slightly outward toward the centre. */
function tailRibbon({ halfZ, y, half, lift, samples = 28, bulge = 0.012 }) {
  const pos = []
  const uv = []
  const idx = []
  for (let i = 0; i < samples; i += 1) {
    const t = i / (samples - 1)
    const z = -halfZ + 2 * halfZ * t
    const x = CAR.xMin - lift - bulge * (1 - Math.pow(Math.abs(z) / halfZ, 2))
    pos.push(x, y - half, z, x, y + half, z)
    uv.push(t, 0, t, 1)
  }
  for (let i = 0; i < samples - 1; i += 1) {
    const a = i * 2
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return geo
}

/* ------------------------------------------------------------------ */
/* Wheels: lathe tyre, rim barrel + lip flange, three spoke designs,    */
/* recessed rotor + caliper, hub with five lug bolts (or centre-lock).  */
/* ------------------------------------------------------------------ */
function ribbonShape(points, widths) {
  const left = []
  const right = []
  for (let i = 0; i < points.length; i += 1) {
    const p = points[i]
    const prev = points[Math.max(0, i - 1)]
    const next = points[Math.min(points.length - 1, i + 1)]
    let tx = next[0] - prev[0]
    let ty = next[1] - prev[1]
    const L = Math.hypot(tx, ty) || 1
    tx /= L; ty /= L
    const nx = -ty
    const ny = tx
    const w = widths[i]
    left.push([p[0] + nx * w, p[1] + ny * w])
    right.push([p[0] - nx * w, p[1] - ny * w])
  }
  const shape = new THREE.Shape()
  const all = left.concat(right.reverse())
  all.forEach(([x, y], i) => (i === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y)))
  shape.closePath()
  return shape
}

function extrudeSpoke(shape, depth, bevel, faceZ, mat) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 2, curveSegments: 6,
  })
  const mesh = new THREE.Mesh(geo, mat)
  // the front face of the extrusion sits at faceZ
  mesh.position.z = faceZ - depth - bevel
  mesh.castShadow = true
  return mesh
}

function arcPoints(r, a0, a1, steps) {
  const out = []
  for (let i = 0; i <= steps; i += 1) {
    const a = a0 + ((a1 - a0) * i) / steps
    out.push([Math.cos(a) * r, Math.sin(a) * r])
  }
  return out
}

/* Aero cover: flat disc with five curved turbine slots. */
function aeroDiscShape() {
  const R = 0.252
  const s = new THREE.Shape()
  s.absarc(0, 0, R, 0, Math.PI * 2, false)
  for (let k = 0; k < 5; k += 1) {
    const mid = (k / 5) * Math.PI * 2 + 0.26
    const half = 0.235
    const outer = arcPoints(0.207, mid - half, mid + half, 10)
    const inner = arcPoints(0.098, mid + half, mid - half, 10)
    const hole = new THREE.Path()
    outer.concat(inner).forEach(([x, y], i) => (i === 0 ? hole.moveTo(x, y) : hole.lineTo(x, y)))
    hole.closePath()
    s.holes.push(hole)
  }
  return s
}

function buildWheel({ side, rear, mats }) {
  const R = rear ? CAR.wheelRR : CAR.wheelRF
  const W = rear ? 0.305 : 0.275
  const hw = W / 2
  const rimR = 0.265
  const root = new THREE.Group()
  const spinner = new THREE.Group()
  root.add(spinner)

  /* --- tyre: lathe profile with real sidewall bulge and tread grooves --- */
  const prof = [
    [rimR - 0.006, -hw * 0.84], [rimR + 0.008, -hw * 0.93], [rimR + 0.036, -hw * 0.99],
    [R - 0.050, -hw * 1.01], [R - 0.014, -hw * 0.94], [R, -hw * 0.84],
    [R, -hw * 0.40], [R - 0.008, -hw * 0.37], [R - 0.008, -hw * 0.31], [R, -hw * 0.28],
    [R, hw * 0.28], [R - 0.008, hw * 0.31], [R - 0.008, hw * 0.37], [R, hw * 0.40],
    [R, hw * 0.84], [R - 0.014, hw * 0.94], [R - 0.050, hw * 1.01],
    [rimR + 0.036, hw * 0.99], [rimR + 0.008, hw * 0.93], [rimR - 0.006, hw * 0.84],
  ].map(([r, z]) => new THREE.Vector2(r, z))
  const tireGeo = new THREE.LatheGeometry(prof, 60)
  tireGeo.rotateX(Math.PI / 2)
  const tire = new THREE.Mesh(tireGeo, mats.rubber)
  tire.castShadow = true
  spinner.add(tire)

  /* --- rim barrel (stays inside the tyre), machined outer lip, dark inner well --- */
  const barrelGeo = new THREE.CylinderGeometry(rimR - 0.010, rimR - 0.010, hw * 1.58, 56, 1, true)
  barrelGeo.rotateX(Math.PI / 2)
  const barrel = new THREE.Mesh(barrelGeo, mats.rimInner)
  barrel.position.z = -hw * 0.05
  spinner.add(barrel)

  const lip = new THREE.Mesh(new THREE.TorusGeometry(rimR - 0.001, 0.0092, 12, 72), mats.rimLip)
  lip.position.z = hw * 0.855
  spinner.add(lip)

  const flange = new THREE.Mesh(new THREE.RingGeometry(rimR - 0.027, rimR + 0.001, 72), mats.rimLip)
  flange.position.z = hw * 0.852
  spinner.add(flange)

  const well = new THREE.Mesh(new THREE.CircleGeometry(rimR - 0.008, 48), mats.wheelWell)
  well.position.z = -hw * 0.52
  spinner.add(well)

  /* --- recessed cross-drilled rotor, hat, and a fixed colour-matched caliper --- */
  const rotorZ = hw * 0.26
  const rotorGeo = new THREE.CylinderGeometry(0.196, 0.196, 0.026, 56)
  rotorGeo.rotateX(Math.PI / 2)
  const rotor = new THREE.Mesh(rotorGeo, [mats.rotorEdge, mats.rotorFace, mats.rotorFace])
  rotor.position.z = rotorZ
  spinner.add(rotor)

  const hatGeo = new THREE.CylinderGeometry(0.074, 0.080, 0.05, 32)
  hatGeo.rotateX(Math.PI / 2)
  const hat = new THREE.Mesh(hatGeo, mats.darkMetal)
  hat.position.z = rotorZ + 0.02
  spinner.add(hat)

  const a0 = side > 0 ? 2.16 : 0.14
  const a1 = side > 0 ? 3.02 : 1.0
  const cShape = new THREE.Shape()
  cShape.absarc(0, 0, 0.228, a0, a1, false)
  cShape.absarc(0, 0, 0.140, a1, a0, true)
  cShape.closePath()
  const calDepth = 0.042
  const calGeo = new THREE.ExtrudeGeometry(cShape, {
    depth: calDepth, bevelEnabled: true, bevelThickness: 0.010, bevelSize: 0.008, bevelSegments: 3, curveSegments: 14,
  })
  const caliper = new THREE.Mesh(calGeo, mats.caliper)
  caliper.position.z = hw * 0.46 - calDepth - 0.010
  caliper.castShadow = true
  root.add(caliper)

  /* --- arch liner (dark half-cylinder tucked up inside the wheel well) --- */
  const Rl = (rear ? CAR.archR : CAR.archF) - 0.012
  const linerGeo = new THREE.CylinderGeometry(Rl, Rl, W + 0.08, 32, 1, true, 0, Math.PI)
  linerGeo.rotateX(Math.PI / 2)
  linerGeo.rotateZ(Math.PI / 2)
  const liner = new THREE.Mesh(linerGeo, mats.liner)
  liner.position.z = -hw * 0.15
  root.add(liner)

  /* --- three switchable wheel designs (Aero / Forged / Track) --- */
  const faceZ = { aero: hw * 0.68, forged: hw * 0.60, track: hw * 0.52 }

  function addHub(group, style) {
    const fz = faceZ[style]
    const hubGeo = new THREE.CylinderGeometry(0.060, 0.066, 0.06, 36)
    hubGeo.rotateX(Math.PI / 2)
    const hub = new THREE.Mesh(hubGeo, mats.rimLip)
    hub.position.z = fz - 0.025
    group.add(hub)
    if (style === 'track') {
      // centre-lock hex nut in caliper colour, with a small lock pin
      const nutGeo = new THREE.CylinderGeometry(0.036, 0.040, 0.03, 6)
      nutGeo.rotateX(Math.PI / 2)
      const nut = new THREE.Mesh(nutGeo, mats.caliper)
      nut.position.z = fz + 0.012
      nut.castShadow = true
      group.add(nut)
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.018, 12), mats.darkMetal)
      pin.rotation.x = Math.PI / 2
      pin.position.z = fz + 0.028
      group.add(pin)
    } else {
      const capGeo = new THREE.CylinderGeometry(0.026, 0.028, 0.012, 28)
      capGeo.rotateX(Math.PI / 2)
      const cap = new THREE.Mesh(capGeo, mats.darkMetal)
      cap.position.z = fz + 0.008
      group.add(cap)
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.030, 0.0042, 8, 32), mats.rimLip)
      ring.position.z = fz + 0.008
      group.add(ring)
      // five exposed lug bolts in a pentagon
      const lugGeo = new THREE.CylinderGeometry(0.0082, 0.0082, 0.02, 6)
      lugGeo.rotateX(Math.PI / 2)
      for (let k = 0; k < 5; k += 1) {
        const a = (k / 5) * Math.PI * 2 + Math.PI / 5
        const lug = new THREE.Mesh(lugGeo, mats.darkMetal)
        lug.position.set(Math.cos(a) * 0.044, Math.sin(a) * 0.044, fz + 0.004)
        group.add(lug)
      }
    }
  }

  function buildStyleGroup(style) {
    const g = new THREE.Group()
    const fz = faceZ[style]
    if (style === 'forged') {
      // five Y-spokes: a tapered stem splitting into two arms at the rim
      const stem = ribbonShape([[0, 0.052], [0, 0.10], [0, 0.142]], [0.018, 0.0155, 0.0135])
      const armL = ribbonShape([[0, 0.132], [0.034, 0.172], [0.068, 0.210], [0.092, 0.244]], [0.015, 0.0135, 0.0125, 0.0118])
      const armR = ribbonShape([[0, 0.132], [-0.034, 0.172], [-0.068, 0.210], [-0.092, 0.244]], [0.015, 0.0135, 0.0125, 0.0118])
      const unit = new THREE.Group()
      unit.add(extrudeSpoke(stem, 0.034, 0.0045, fz, mats.rimLip))
      unit.add(extrudeSpoke(armL, 0.034, 0.0045, fz, mats.rimLip))
      unit.add(extrudeSpoke(armR, 0.034, 0.0045, fz, mats.rimLip))
      for (let k = 0; k < 5; k += 1) {
        const m = k === 0 ? unit : unit.clone()
        if (k > 0) m.rotation.z = (k / 5) * Math.PI * 2
        g.add(m)
      }
    } else if (style === 'track') {
      const spoke = ribbonShape([[0, 0.050], [0, 0.15], [0, 0.25]], [0.0105, 0.012, 0.0145])
      for (let k = 0; k < 10; k += 1) {
        const m = extrudeSpoke(spoke, 0.026, 0.0035, fz, mats.rimLip)
        m.rotation.z = (k / 10) * Math.PI * 2 + Math.PI / 10
        g.add(m)
      }
    } else {
      g.add(extrudeSpoke(aeroDiscShape(), 0.022, 0.004, fz, mats.rimLip))
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.086, 0.006, 10, 48), mats.rimLip)
      ring.position.z = fz + 0.004
      g.add(ring)
    }
    addHub(g, style)
    return g
  }

  const styleGroups = {}
  for (const style of ['aero', 'forged', 'track']) {
    const g = buildStyleGroup(style)
    g.visible = style === 'forged'
    styleGroups[style] = g
    spinner.add(g)
  }

  return { root, spinner, side, rear, R, styleGroups, faceZ, rimR, hw }
}

/* ------------------------------------------------------------------ */
/* Front chin splitter — a thin carbon blade lofted along the lower    */
/* front bumper contour (x 1.895 → 2.382). Its width follows the body's */
/* lower plan edge and its height follows the rising floor line, so it */
/* tucks flush under the bumper lip instead of floating ahead of it.   */
/* ------------------------------------------------------------------ */
function chinHalfWidth(x) {
  const base = wMaxS(2.36) * 0.865 + 0.013
  if (x <= 2.36) return wMaxS(x) * 0.865 + 0.013
  const t = Math.min(1, (x - 2.36) / 0.022)
  return base * (1 - 0.52 * t * t)
}
function chinTopY(x) {
  return yFloorS(Math.min(x, 2.36)) - 0.005 - Math.max(0, x - 2.36) * 0.8
}
function buildChinSplitter() {
  const N = 24
  const x0 = 1.895
  const x1 = 2.382
  const TH = 0.024
  const xs = []
  for (let i = 0; i < N; i += 1) {
    const t = i / (N - 1)
    xs.push(x0 + (x1 - x0) * (1 - Math.pow(1 - t, 1.35)))
  }
  xs[0] = x0
  xs[N - 1] = x1
  const pos = []
  const uv = []
  const idx = []
  for (let i = 0; i < N; i += 1) {
    const x = xs[i]
    const yT = chinTopY(x)
    const yB = yT - TH
    const z = chinHalfWidth(x)
    pos.push(x, yT, -z, x, yT, z, x, yB, z, x, yB, -z)
    const u = i / (N - 1)
    uv.push(u, 0, u, 1, u, 1, u, 0)
  }
  const quad = (a, b, c, d) => idx.push(a, b, c, a, c, d)
  for (let i = 0; i < N - 1; i += 1) {
    const a = i * 4
    const b = (i + 1) * 4
    quad(a + 0, a + 1, b + 1, b + 0) // top face (+Y)
    quad(a + 2, b + 2, b + 1, a + 1) // +Z edge
    quad(a + 3, b + 3, b + 2, a + 2) // bottom face (−Y)
    quad(a + 0, b + 0, b + 3, a + 3) // −Z edge
  }
  const f = (N - 1) * 4
  quad(f + 0, f + 1, f + 2, f + 3) // front cap (+X)
  quad(0, 3, 2, 1) // rear cap (−X)
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return geo
}

/* ------------------------------------------------------------------ */
/* Interior silhouette — dash, yoke, two bucket seats, console strip    */
/* ------------------------------------------------------------------ */
function buildInterior(mats) {
  const g = new THREE.Group()

  // Cabin floor tub (hides the body cavity when peering through the glass)
  const tub = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.03, 1.36), mats.interiorDark)
  tub.position.set(-0.38, 0.842, 0)
  g.add(tub)

  // Dashboard slab + slim instrument light strip
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.085, 1.24), mats.interior)
  dash.position.set(0.62, 0.918, 0)
  dash.rotation.z = 0.14
  g.add(dash)
  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 1.08), mats.dashGlow)
  strip.position.set(0.525, 0.95, 0)
  g.add(strip)

  // Steering yoke — rounded-rect ring, tilted
  const yokeShape = roundedRectShape(0.3, 0.145, 0.05)
  const hole = roundedRectShape(0.22, 0.075, 0.028)
  yokeShape.holes.push(hole)
  const yokeGeo = new THREE.ExtrudeGeometry(yokeShape, { depth: 0.028, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.007, bevelSegments: 2, curveSegments: 8 })
  const yoke = new THREE.Mesh(yokeGeo, mats.interiorDark)
  yoke.position.set(0.285, 0.995, 0.35)
  yoke.rotation.set(0.1, Math.PI / 2, 0.22, 'YXZ')
  g.add(yoke)
  const yokeHub = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.05, 0.11), mats.darkMetal)
  yokeHub.position.set(0.29, 0.935, 0.35)
  g.add(yokeHub)

  // Bucket seats: extruded side profile with integrated headrest
  const seatShape = new THREE.Shape()
  seatShape.moveTo(0.08, 0.86)
  seatShape.quadraticCurveTo(0.14, 0.88, 0.08, 0.92) // front thigh bolster
  seatShape.lineTo(-0.3, 0.905)
  seatShape.quadraticCurveTo(-0.42, 0.9, -0.47, 0.95) // hip
  seatShape.quadraticCurveTo(-0.62, 1.02, -0.68, 1.08) // backrest
  seatShape.quadraticCurveTo(-0.72, 1.12, -0.8, 1.11) // headrest
  seatShape.lineTo(-0.86, 1.08)
  seatShape.quadraticCurveTo(-0.83, 1.04, -0.77, 1.03)
  seatShape.quadraticCurveTo(-0.7, 1.03, -0.6, 0.94)
  seatShape.lineTo(-0.5, 0.86)
  seatShape.closePath()
  const seatGeo = new THREE.ExtrudeGeometry(seatShape, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.04, bevelSegments: 3, curveSegments: 10 })
  seatGeo.translate(0, 0, -0.21)
  for (const z of [0.36, -0.36]) {
    const seat = new THREE.Mesh(seatGeo, mats.seat)
    seat.position.set(-0.12, 0, z)
    g.add(seat)
    // lighter centre insert on the squab
    const insert = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.016, 0.2), mats.seatInsert)
    insert.position.set(-0.16, 0.918, z)
    insert.rotation.z = -0.03
    g.add(insert)
  }

  // Centre console + thin illuminated spine
  const consoleBody = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.10, 0.15), mats.interior)
  consoleBody.position.set(-0.16, 0.9, 0)
  g.add(consoleBody)
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.012, 0.022), mats.dashGlow)
  spine.position.set(-0.16, 0.956, 0)
  g.add(spine)

  // Windscreen header / rear-view mirror hint
  const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.035, 0.18), mats.interiorDark)
  mirror.position.set(0.24, 1.19, 0)
  g.add(mirror)

  return g
}

/* ------------------------------------------------------------------ */
/* Main coupe builder                                                  */
/* ------------------------------------------------------------------ */
export function buildCoupe({ textures, paint, caliper, interiorTrim, wheelStyle = 'forged' }) {
  const group = new THREE.Group()

  /* ---------------- materials ---------------- */
  const paintMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(paint.hex),
    metalness: 0.86,
    roughness: 0.24,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    normalMap: textures.flakeNormal,
    normalScale: new THREE.Vector2(0.32, 0.32),
    roughnessMap: textures.flakeRough,
    envMapIntensity: 1.3,
    ior: 1.5,
    specularIntensity: 1.0,
  })
  const caliperMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(caliper || '#23C6E6'),
    metalness: 0.85,
    roughness: 0.3,
    clearcoat: 0.5,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.1,
  })
  const carbonMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, map: textures.carbon, metalness: 0.42, roughness: 0.52, clearcoat: 0.25, clearcoatRoughness: 0.4, envMapIntensity: 0.9,
  })
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x0a131c),
    metalness: 0.12,
    roughness: 0.03,
    transparent: true,
    opacity: 0.74,
    ior: 1.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.014,
    envMapIntensity: 2.6,
    specularIntensity: 1.0,
    side: THREE.FrontSide,
    depthWrite: false,
  })
  const ledWhiteMat = new THREE.MeshStandardMaterial({
    color: 0x0e1218, emissive: new THREE.Color(0xd9efff), emissiveIntensity: 4.6, roughness: 0.25, metalness: 0.2, toneMapped: true,
  })
  const ledRedMat = new THREE.MeshStandardMaterial({
    color: 0x1a0406, emissive: new THREE.Color(0xff1a2b), emissiveIntensity: 4.4, roughness: 0.3, metalness: 0.1,
  })
  const lensDarkMat = new THREE.MeshPhysicalMaterial({ color: 0x07090c, metalness: 0.4, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.4 })
  const mats = {
    rubber: new THREE.MeshStandardMaterial({ color: 0x121418, roughness: 0.88, metalness: 0.0, envMapIntensity: 0.5 }),
    rimLip: new THREE.MeshStandardMaterial({ color: 0xdde3e9, roughness: 0.22, metalness: 0.96, envMapIntensity: 1.45 }),
    rimInner: new THREE.MeshStandardMaterial({ color: 0x6f7884, roughness: 0.4, metalness: 0.9, envMapIntensity: 1.0, side: THREE.DoubleSide }),
    wheelWell: new THREE.MeshStandardMaterial({ color: 0x07080b, roughness: 1.0, metalness: 0.0, envMapIntensity: 0.12 }),
    rotorEdge: new THREE.MeshStandardMaterial({ color: 0x3c4149, roughness: 0.5, metalness: 0.9 }),
    rotorFace: new THREE.MeshStandardMaterial({ map: textures.rotor, color: 0xe6ebf1, roughness: 0.38, metalness: 0.85, envMapIntensity: 1.0 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x2c3037, roughness: 0.35, metalness: 0.9, envMapIntensity: 1.0 }),
    liner: new THREE.MeshStandardMaterial({ color: 0x0a0b0d, roughness: 0.96, metalness: 0.0, side: THREE.DoubleSide }),
    interiorDark: new THREE.MeshStandardMaterial({ color: new THREE.Color(interiorTrim ? interiorTrim.cabin : '#22262e').multiplyScalar(0.62), roughness: 0.7, metalness: 0.1 }),
    interior: new THREE.MeshStandardMaterial({ color: new THREE.Color(interiorTrim ? interiorTrim.cabin : '#22262e'), roughness: 0.58, metalness: 0.15 }),
    seat: new THREE.MeshStandardMaterial({ color: new THREE.Color(interiorTrim ? interiorTrim.seat : '#1c2027'), roughness: 0.58, metalness: 0.08 }),
    seatInsert: new THREE.MeshStandardMaterial({ color: new THREE.Color(interiorTrim ? interiorTrim.insert : '#2a303a'), roughness: 0.72, metalness: 0.05 }),
    dashGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(0x9bd8ff).multiplyScalar(1.6), toneMapped: false }),
    paint: paintMat,
    caliper: caliperMat,
    carbon: carbonMat,
    glass: glassMat,
    ledWhite: ledWhiteMat,
    ledRed: ledRedMat,
    lensDark: lensDarkMat,
  }

  /* ---------------- body shell ---------------- */
  const body = new THREE.Mesh(buildBodyGeometry(), paintMat)
  body.castShadow = true
  body.receiveShadow = true
  body.name = 'body'
  group.add(body)

  /* ---------------- glass canopy + interior ---------------- */
  const canopy = new THREE.Mesh(buildCanopyGeometry(), glassMat)
  canopy.renderOrder = 6
  canopy.name = 'canopy'
  group.add(canopy)
  const interior = buildInterior(mats)
  group.add(interior)

  /* ---------------- wheels ---------------- */
  const wheels = []
  const wheelSpecs = [
    { x: CAR.axleF, z: CAR.wheelZF, rear: false },
    { x: CAR.axleF, z: -CAR.wheelZF, rear: false },
    { x: CAR.axleR, z: CAR.wheelZR, rear: true },
    { x: CAR.axleR, z: -CAR.wheelZR, rear: true },
  ]
  for (const s of wheelSpecs) {
    const side = s.z > 0 ? 1 : -1
    const w = buildWheel({ side, rear: s.rear, mats })
    w.root.position.set(s.x, s.rear ? CAR.wheelRR : CAR.wheelRF, s.z)
    if (side < 0) w.root.rotation.y = Math.PI
    w.root.traverse((o) => { if (o.isMesh && o.material === mats.liner) o.castShadow = false })
    group.add(w.root)
    wheels.push(w)
  }

  /* ---------------- carbon aero: splitter, skirts, diffuser, ducktail ---------------- */
  // Front chin splitter: a carbon blade lofted flush along the lower bumper lip
  const splitter = new THREE.Mesh(buildChinSplitter(), carbonMat)
  splitter.castShadow = true
  splitter.name = 'chin-splitter'
  group.add(splitter)
  // Side skirts (blade under the rocker between the arches)
  for (const sx of [1, -1]) {
    const skirtPts = smoothPlan([
      [-0.82, 0.845], [-0.4, 0.87], [0.2, 0.875], [0.86, 0.855], [0.9, 0.9], [-0.86, 0.915], [-0.9, 0.88],
    ].map(([x, z]) => [x, sx * z]), 8)
    const skirt = new THREE.Mesh(planExtrude(skirtPts, 0.026, 0.008), carbonMat)
    skirt.position.y = 0.098
    group.add(skirt)
  }

  // Rear diffuser slab + 5 vertical strakes
  const diffPts = smoothPlan([[-1.95, 0.66], [-2.28, 0.70], [-2.45, 0.62], [-2.46, 0.0], [-2.45, -0.62], [-2.28, -0.70], [-1.95, -0.66]], 8)
  const diffuser = new THREE.Mesh(planExtrude(diffPts, 0.03, 0.008), carbonMat)
  diffuser.position.y = 0.2
  diffuser.rotation.x = 0.17
  group.add(diffuser)
  for (const z of [-0.52, -0.26, 0, 0.26, 0.52]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.15, 0.018), carbonMat)
    fin.position.set(-2.23, 0.235, z)
    fin.rotation.x = 0
    fin.rotation.z = -0.2
    group.add(fin)
  }

  // Ducktail spoiler blade (extruded along Z)
  const duckShape = new THREE.Shape()
  duckShape.moveTo(-1.9, 0.955)
  duckShape.quadraticCurveTo(-2.08, 0.978, -2.26, 0.988)
  duckShape.quadraticCurveTo(-2.38, 0.984, -2.43, 0.962)
  duckShape.lineTo(-2.42, 0.942)
  duckShape.quadraticCurveTo(-2.24, 0.964, -1.96, 0.93)
  duckShape.closePath()
  const duckGeo = new THREE.ExtrudeGeometry(duckShape, { depth: 1.4, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.011, bevelSegments: 3, curveSegments: 12 })
  duckGeo.translate(0, 0, -0.7)
  const duck = new THREE.Mesh(duckGeo, carbonMat)
  duck.castShadow = true
  group.add(duck)
  // Ducktail end plates
  for (const sx of [1, -1]) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.012), carbonMat)
    plate.position.set(-2.17, 0.962, sx * 0.708)
    plate.rotation.z = 0.08
    group.add(plate)
  }

  /* ---------------- front fascia: intake, emblem ---------------- */
  const grille = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.125), new THREE.MeshStandardMaterial({ map: textures.grille, color: 0xaab3bd, roughness: 0.55, metalness: 0.5, envMapIntensity: 0.7 }))
  grille.position.set(CAR.xMax + 0.004, 0.392, 0)
  grille.rotation.y = Math.PI / 2
  group.add(grille)
  // Intake frame — thin chamfer strips flush against the nose
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.01, 0.9), lensDarkMat)
  frame.position.set(CAR.xMax + 0.005, 0.458, 0)
  group.add(frame)
  const frameB = frame.clone()
  frameB.position.y = 0.326
  group.add(frameB)

  // Front emblem — anodized double chevron
  const chev = new THREE.Shape()
  chev.moveTo(0, 0.035); chev.lineTo(0.055, 0); chev.lineTo(0.072, 0.012); chev.lineTo(0.018, 0.048); chev.lineTo(0, 0.048)
  chev.closePath()
  const chevGeo = new THREE.ExtrudeGeometry(chev, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2 })
  chevGeo.translate(-0.036, -0.024, 0)
  const emblem = new THREE.Mesh(chevGeo, mats.rimLip)
  emblem.rotation.y = Math.PI / 2
  emblem.position.set(CAR.xMax + 0.004, 0.488, 0)
  group.add(emblem)

  /* ---------------- LED headlights + DRL (surface-hugging ribbons) ---------------- */
  for (const sx of [1, -1]) {
    const t = (v) => v
    // Main blade
    const xs = [2.26, 2.19, 2.1, 2.01, 1.925]
    const ys = xs.map((x) => yTopS(x) - 0.086 - (2.26 - x) * 0.035)
    const lens = new THREE.Mesh(skinRibbon({ xs, ys, half: 0.032, lift: 0.006, sx, samples: 18 }), lensDarkMat)
    group.add(lens)
    const blade = new THREE.Mesh(skinRibbon({ xs, ys, half: 0.0105, lift: 0.012, sx, samples: 18 }), ledWhiteMat)
    blade.name = sx > 0 ? 'headlight-r' : 'headlight-l'
    group.add(blade)
    // DRL signature — thin lower stroke, slightly shorter
    const xs2 = [2.25, 2.16, 2.05, 1.95]
    const ys2 = xs2.map((x) => yTopS(x) - 0.124 - (2.25 - x) * 0.03)
    const drl = new THREE.Mesh(skinRibbon({ xs: xs2, ys: ys2, half: 0.0045, lift: 0.012, sx, samples: 16 }), ledWhiteMat)
    group.add(drl)
  }

  /* ---------------- OLED crimson tail blade ---------------- */
  const tailBacking = new THREE.Mesh(tailRibbon({ halfZ: 0.66, y: 0.796, half: 0.03, lift: 0.004, bulge: 0.004 }), lensDarkMat)
  group.add(tailBacking)
  const tailBlade = new THREE.Mesh(tailRibbon({ halfZ: 0.645, y: 0.796, half: 0.0115, lift: 0.011, bulge: 0.012 }), ledRedMat)
  tailBlade.name = 'taillight'
  group.add(tailBlade)
  const tailTop = new THREE.Mesh(tailRibbon({ halfZ: 0.6, y: 0.842, half: 0.004, lift: 0.011, bulge: 0.006 }), ledRedMat)
  group.add(tailTop)
  for (const sx of [1, -1]) {
    const slash = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.085, 0.012), ledRedMat)
    slash.position.set(CAR.xMin - 0.012, 0.815, sx * 0.628)
    group.add(slash)
  }

  // Engraved GT-9 rear badge
  const badge = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.13),
    new THREE.MeshStandardMaterial({ map: textures.badge, transparent: false, alphaTest: 0.25, metalness: 0.8, roughness: 0.3, color: 0xdfe6ee, emissive: 0x2a2f36, envMapIntensity: 1.2 }),
  )
  badge.position.set(CAR.xMin - 0.008, 0.69, 0)
  badge.rotation.y = -Math.PI / 2
  group.add(badge)

  // Rear lower vent panel (dark mesh across the valance)
  const rearVent = new THREE.Mesh(
    new THREE.PlaneGeometry(1.06, 0.13),
    new THREE.MeshStandardMaterial({ map: textures.grille, color: 0x8d96a1, roughness: 0.6, metalness: 0.45, envMapIntensity: 0.6 }),
  )
  rearVent.position.set(CAR.xMin - 0.004, 0.545, 0)
  rearVent.rotation.y = -Math.PI / 2
  group.add(rearVent)

  /* ---------------- side mirrors, flush handles ---------------- */
  for (const sx of [1, -1]) {
    const zSurf = surfaceHalfWidth(0.72, 0.9)
    const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.014, 0.07), carbonMat)
    stalk.position.set(0.73, 0.896, sx * (zSurf + 0.028))
    stalk.rotation.z = 0.15
    group.add(stalk)
    const mShape = new THREE.Shape()
    mShape.moveTo(-0.11, 0)
    mShape.quadraticCurveTo(-0.02, 0.075, 0.1, 0.06)
    mShape.quadraticCurveTo(0.13, 0.02, 0.09, -0.045)
    mShape.quadraticCurveTo(0.0, -0.07, -0.11, 0)
    const mGeo = new THREE.ExtrudeGeometry(mShape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.018, bevelSegments: 4, curveSegments: 12 })
    mGeo.translate(0, 0, -0.03)
    const mirror = new THREE.Mesh(mGeo, paintMat)
    mirror.position.set(0.64, 0.912, sx * (zSurf + 0.06))
    mirror.rotation.y = sx * 0.14
    mirror.castShadow = true
    group.add(mirror)

    // flush door handle
    const hz = surfaceHalfWidth(-0.34, 0.8)
    const handle = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.13, 4, 10), mats.rimLip)
    handle.rotation.z = Math.PI / 2
    handle.rotation.x = 0.22
    handle.position.set(-0.34, 0.805, sx * (hz + 0.002))
    group.add(handle)
  }

  /* ---------------- update helpers ---------------- */
  const state = { paint, paintOn: true, wheelStyle }

  function applyPaint(p) {
    state.paint = p
    paintMat.color.set(p.hex)
    // Satin Graphite has a softer clearcoat; the other four are high-gloss two-stage
    paintMat.roughness = p.satin ? 0.38 : 0.24
    paintMat.clearcoatRoughness = p.satin ? 0.24 : 0.04
    paintMat.metalness = p.satin ? 0.78 : 0.86
    paintMat.needsUpdate = true
  }

  function applyCaliper(hex) {
    caliperMat.color.set(hex)
    caliperMat.needsUpdate = true
  }

  function applyInterior(trim) {
    mats.seat.color.set(trim.seat)
    mats.seatInsert.color.set(trim.insert)
    mats.interior.color.set(trim.cabin)
    mats.interiorDark.color.set(trim.cabin).multiplyScalar(0.62)
    for (const m of [mats.seat, mats.seatInsert, mats.interior, mats.interiorDark]) m.needsUpdate = true
  }

  function applyWheelStyle(style) {
    state.wheelStyle = style
    for (const w of wheels) {
      for (const k of Object.keys(w.styleGroups)) w.styleGroups[k].visible = k === style
    }
  }

  function setPBR(on) {
    state.paintOn = on
    if (on) {
      paintMat.metalness = 0.86
      paintMat.roughness = state.paint.satin ? 0.38 : 0.24
      paintMat.clearcoat = 1.0
      paintMat.clearcoatRoughness = state.paint.satin ? 0.24 : 0.04
      paintMat.normalScale.set(0.32, 0.32)
      paintMat.envMapIntensity = 1.3
      glassMat.roughness = 0.03
      glassMat.clearcoat = 1.0
      glassMat.transparent = true
      glassMat.opacity = 0.74
      glassMat.depthWrite = false
      glassMat.envMapIntensity = 2.6
      carbonMat.roughness = 0.52
      carbonMat.clearcoat = 0.25
      mats.rimLip.roughness = 0.24
      mats.rubber.roughness = 0.88
      caliperMat.clearcoat = 0.5
      caliperMat.roughness = 0.3
    } else {
      // Flat, unvarnished clay-like shading — clearcoat, flake and sheen stripped back
      paintMat.metalness = 0.38
      paintMat.roughness = 0.72
      paintMat.clearcoat = 0.0
      paintMat.clearcoatRoughness = 0.8
      paintMat.normalScale.set(0.0, 0.0)
      paintMat.envMapIntensity = 0.55
      glassMat.roughness = 0.5
      glassMat.clearcoat = 0.0
      glassMat.transparent = true
      glassMat.opacity = 0.36
      glassMat.depthWrite = false
      glassMat.envMapIntensity = 0.4
      carbonMat.roughness = 0.86
      carbonMat.clearcoat = 0.0
      mats.rimLip.roughness = 0.66
      mats.rubber.roughness = 0.98
      caliperMat.clearcoat = 0.0
      caliperMat.roughness = 0.74
    }
    paintMat.needsUpdate = true
    glassMat.needsUpdate = true
    carbonMat.needsUpdate = true
    caliperMat.needsUpdate = true
    for (const m of [mats.rimLip, mats.rubber]) m.needsUpdate = true
  }

  function setHeadlights(on) {
    ledWhiteMat.emissiveIntensity = on ? 4.6 : 0.0
    ledRedMat.emissiveIntensity = on ? 4.4 : 0.5
    ledWhiteMat.color.set(on ? 0x0e1218 : 0x30363e)
  }

  applyWheelStyle(wheelStyle)

  return {
    group, body, canopy, wheels, mats,
    paintMat, caliperMat, glassMat, carbonMat, ledWhiteMat, ledRedMat,
    applyPaint, applyCaliper, applyInterior, applyWheelStyle, setPBR, setHeadlights,
    state,
  }
}

export { tailRibbon, skinRibbon, yFloorS }

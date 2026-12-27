// Deterministic Voronoi tessellation for the open-licence vs exclusive-grant
// crack-seam comparator. Pure geometry, no dependencies: start from the sheet
// rectangle and clip it with the perpendicular bisector of every other seed.

export function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function clipHalfPlane(poly, si, sj) {
  // Keep the points at least as close to si as to sj.
  const dx = sj.x - si.x
  const dy = sj.y - si.y
  const mx = (si.x + sj.x) / 2
  const my = (si.y + sj.y) / 2
  const f = (p) => (p.x - mx) * dx + (p.y - my) * dy
  const out = []
  for (let k = 0; k < poly.length; k++) {
    const A = poly[k]
    const B = poly[(k + 1) % poly.length]
    const fa = f(A)
    const fb = f(B)
    if (fa <= 0) out.push(A)
    if ((fa < 0 && fb > 0) || (fa > 0 && fb < 0)) {
      const t = fa / (fa - fb)
      out.push({ x: A.x + (B.x - A.x) * t, y: A.y + (B.y - A.y) * t })
    }
  }
  return out
}

const keyOf = (p) => `${Math.round(p.x * 10)}:${Math.round(p.y * 10)}`
const edgeKey = (a, b) => {
  const ka = keyOf(a)
  const kb = keyOf(b)
  return ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`
}

export function buildVoronoi({ cols = 8, rows = 5, seed = 20261218, W = 1000, H = 620 } = {}) {
  const rnd = mulberry32(seed)
  const seeds = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const jx = (rnd() - 0.5) * 0.58
      const jy = (rnd() - 0.5) * 0.58
      seeds.push({ x: ((c + 0.5 + jx) / cols) * W, y: ((r + 0.5 + jy) / rows) * H })
    }
  }
  const cells = seeds.map((s, i) => {
    let poly = [
      { x: 0, y: 0 },
      { x: W, y: 0 },
      { x: W, y: H },
      { x: 0, y: H },
    ]
    for (let j = 0; j < seeds.length; j++) {
      if (i === j) continue
      poly = clipHalfPlane(poly, s, seeds[j])
      if (!poly.length) break
    }
    const n = poly.length || 1
    const cx = poly.reduce((sum, p) => sum + p.x, 0) / n
    const cy = poly.reduce((sum, p) => sum + p.y, 0) / n
    return {
      index: i,
      seedX: s.x,
      seedY: s.y,
      cx,
      cy,
      poly,
      points: poly.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),
    }
  })

  // Collect interior edges shared by two cells — the cracks between cells.
  const edgeMap = new Map()
  cells.forEach((cell) => {
    const n = cell.poly.length
    for (let k = 0; k < n; k++) {
      const a = cell.poly[k]
      const b = cell.poly[(k + 1) % n]
      const key = edgeKey(a, b)
      let list = edgeMap.get(key)
      if (!list) {
        list = { a, b, cells: [] }
        edgeMap.set(key, list)
      }
      if (!list.cells.includes(cell.index)) list.cells.push(cell.index)
    }
  })
  const sharedEdges = []
  for (const e of edgeMap.values()) {
    if (e.cells.length === 2) sharedEdges.push({ a: e.a, b: e.b, c1: e.cells[0], c2: e.cells[1] })
  }

  return { cells, sharedEdges, W, H }
}

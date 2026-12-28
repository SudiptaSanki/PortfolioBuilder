// Ravenswood Estate — reusable furniture & planting builders.
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { box, cyl } from './arch.js'

function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const BOOK_COLORS = ['#5b2a2e', '#2f5a52', '#6a4a2b', '#3b4a63', '#8a7a5a', '#4a3b57', '#7a3d2a', '#2f3f46', '#9a8558', '#52322a', '#31504f', '#6d6a5f', '#402b3c', '#8a4b32']

// Builds a walnut bookcase in its own group. Local frame: X across the front,
// Y up, Z depth (back panel at z = 0, books face +Z). Books are appended to the
// shared `books` array in world space and drawn with a single InstancedMesh.
export function addBookcase(parent, { x, z, y = 0, rotY = 0, width = 2.4, height = 4.7, depth = 0.42, books, M, rows = 5, seed = 1, castShadow = false }) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.rotation.y = rotY
  parent.add(g)
  const r = rng(seed * 977 + 3)
  const T = 0.075
  const bayW = (width - T * 3) / 2
  // carcass
  g.add(box(T, height, depth, M.walnut, { x: -width / 2 + T / 2, y: height / 2, z: depth / 2, tile: 1.4, cast: castShadow }))
  g.add(box(T, height, depth, M.walnut, { x: width / 2 - T / 2, y: height / 2, z: depth / 2, tile: 1.4, cast: castShadow }))
  g.add(box(T * 0.8, height - 0.24, depth - 0.04, M.walnut, { x: 0, y: height / 2, z: depth / 2, tile: 1.4, cast: false }))
  g.add(box(width, 0.03, depth, M.walnutDark, { y: height / 2, z: depth / 2, tile: 1.4, cast: false, receive: false })) // back
  g.add(box(width, 0.16, depth + 0.08, M.walnut, { y: height - 0.08, z: depth / 2, tile: 1.4, cast: castShadow })) // cornice
  g.add(box(width + 0.1, 0.1, depth + 0.12, M.walnut, { y: height + 0.03, z: depth / 2, tile: 1.4, cast: castShadow }))
  // plinth
  g.add(box(width, 0.3, depth + 0.04, M.walnut, { y: 0.15, z: depth / 2, tile: 1.4, cast: castShadow }))
  // shelf rows
  const bottom = 0.32
  const rowH = (height - 0.2 - bottom) / rows
  for (let i = 0; i < rows; i += 1) {
    const sy = bottom + i * rowH
    g.add(box(width - T * 0.6, 0.045, depth - 0.03, M.walnut, { y: sy, z: depth / 2, tile: 1.4, cast: false }))
    // fill the two bays
    for (let b = 0; b < 2; b += 1) {
      const bx0 = -width / 2 + T + b * (bayW + T) + 0.04
      const bx1 = bx0 + bayW - 0.08
      let cursor = bx0 + r() * 0.05
      const rowTop = sy + 0.03 + rowH - 0.1
      while (cursor < bx1 - 0.05) {
        const thick = 0.038 + r() * 0.045
        if (cursor + thick > bx1) break
        if (r() < 0.07) { cursor += 0.09 + r() * 0.1; continue } // gap
        const bh = Math.min(rowTop - sy - 0.04, 0.36 + r() * 0.2)
        const bd = 0.22 + r() * 0.06
        const lx = cursor + thick / 2
        const ly = sy + 0.03 + bh / 2
        const lz = depth - 0.055 - bd / 2 - r() * 0.03
        const col = BOOK_COLORS[Math.floor(r() * BOOK_COLORS.length)]
        // local → world (rotation about Y by rotY)
        const c = Math.cos(rotY)
        const s = Math.sin(rotY)
        books.push({
          x: x + lx * c + lz * s,
          y: y + ly,
          z: z - lx * s + lz * c,
          w: thick * 0.92,
          h: bh,
          d: bd,
          ry: rotY,
          color: col,
        })
        cursor += thick
      }
    }
  }
  return g
}

export function buildBooks(books) {
  const geo = new THREE.BoxGeometry(1, 1, 1)
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0.0, envMapIntensity: 0.25 })
  const mesh = new THREE.InstancedMesh(geo, mat, books.length)
  const dummy = new THREE.Object3D()
  const color = new THREE.Color()
  for (let i = 0; i < books.length; i += 1) {
    const b = books[i]
    dummy.position.set(b.x, b.y, b.z)
    dummy.rotation.set(0, b.ry, 0)
    dummy.scale.set(b.w, b.h, b.d)
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
    color.set(b.color)
    // slight per-book light variation so the shelf reads as a collection
    const f = 0.82 + ((i * 37) % 31) / 100
    color.multiplyScalar(f)
    mesh.setColorAt(i, color)
  }
  mesh.instanceMatrix.needsUpdate = true
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  mesh.castShadow = false
  mesh.receiveShadow = true
  mesh.frustumCulled = false
  return mesh
}

// Wingback armchair, front facing +Z. ~0.98 wide × 1.18 high.
export function wingChair(M, fabricMat, { x = 0, z = 0, y = 0, rotY = 0 } = {}) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.rotation.y = rotY
  g.add(box(0.78, 0.2, 0.76, fabricMat, { y: 0.42, z: 0.02, tile: 1, cast: true }))
  const cushion = box(0.7, 0.1, 0.64, fabricMat, { y: 0.55, z: 0.08, tile: 1 })
  g.add(cushion)
  const back = box(0.8, 0.86, 0.16, fabricMat, { y: 0.92, z: -0.35, tile: 1 })
  back.rotation.x = -0.1
  g.add(back)
  for (const sx of [-1, 1]) {
    g.add(box(0.15, 0.32, 0.7, fabricMat, { x: sx * 0.46, y: 0.62, z: 0.02, tile: 1 }))
    const wing = box(0.13, 0.58, 0.32, fabricMat, { x: sx * 0.42, y: 0.95, z: -0.16, tile: 1 })
    wing.rotation.y = sx * 0.28
    g.add(wing)
    // front legs
    g.add(cyl(0.032, 0.024, 0.14, M.walnutDark, { x: sx * 0.33, y: 0.07, z: 0.32, seg: 10 }))
    g.add(cyl(0.032, 0.024, 0.14, M.walnutDark, { x: sx * 0.33, y: 0.07, z: -0.28, seg: 10 }))
  }
  return g
}

// Round or square pedestal.
export function pedestal(M, { x = 0, z = 0, h = 1.0, w = 0.52, mat = null } = {}) {
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  const m = mat || M.stoneSmooth
  g.add(box(w + 0.14, 0.12, w + 0.14, m, { y: 0.06, tile: 1.2 }))
  g.add(box(w, h - 0.2, w, m, { y: 0.12 + (h - 0.2) / 2, tile: 1.2 }))
  g.add(box(w + 0.12, 0.08, w + 0.12, m, { y: h - 0.04, tile: 1.2 }))
  return g
}

// ── Planting ─────────────────────────────────────────────────────────────
function frondGeometry(len, width, droop, segs = 7) {
  const positions = []
  const uvs = []
  const indices = []
  for (let i = 0; i <= segs; i += 1) {
    const t = i / segs
    const wHalf = (width * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.94 + 0.05)), 0.75)) / 2
    const y = len * (t - droop * 0.42 * t * t)
    const z = len * droop * 0.72 * t * t
    positions.push(-wHalf, y, z, wHalf, y, z)
    uvs.push(0, t, 1, t)
  }
  for (let i = 0; i < segs; i += 1) {
    const a = i * 2
    indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

export function makePlant({ kind = 'palm', height = 3.2, seed = 1, M, x = 0, z = 0, potRadius = 0.34, potH = 0.55, cast = true }) {
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  const r = rng(seed * 7919 + 11)
  // terracotta / stone pot
  const potMat = kind === 'fern' ? M.stoneSmooth : M.terracotta
  g.add(cyl(potRadius, potRadius * 0.72, potH, potMat, { y: potH / 2, seg: 18 }))
  const rim = new THREE.Mesh(new THREE.TorusGeometry(potRadius, 0.035, 8, 20), potMat)
  rim.rotation.x = Math.PI / 2
  rim.position.y = potH
  g.add(rim)
  g.add(cyl(potRadius * 0.9, potRadius * 0.9, 0.05, M.soil, { y: potH - 0.02, seg: 16, cast: false }))

  const leafGeos = []
  let crownY = potH
  if (kind === 'palm') {
    // smooth curved trunk (tube along a Catmull-Rom spine) with a ringed look
    const trunkH = height - potH - 0.55
    const lean = 0.38 + r() * 0.2
    const spine = [
      new THREE.Vector3(0, potH - 0.05, 0),
      new THREE.Vector3(Math.sin(lean) * 0.08, potH + trunkH * 0.35, 0.02),
      new THREE.Vector3(Math.sin(lean) * 0.24, potH + trunkH * 0.72, -0.03),
      new THREE.Vector3(Math.sin(lean) * 0.42, potH + trunkH, -0.05),
    ]
    const curve = new THREE.CatmullRomCurve3(spine)
    const tubeGeo = new THREE.TubeGeometry(curve, 18, 0.085, 9, false)
    // taper toward the crown and add ring bands
    const tp = tubeGeo.attributes.position
    for (let i = 0; i < tp.count; i += 1) {
      const t = (i / tp.count)
      const k = 1.16 - 0.42 * Math.min(1, t * 3)
      tp.setXYZ(i, tp.getX(i) * k, tp.getY(i), tp.getZ(i) * k)
    }
    tubeGeo.computeVertexNormals()
    const trunk = new THREE.Mesh(tubeGeo, M.palmTrunk)
    trunk.castShadow = cast
    trunk.receiveShadow = true
    g.add(trunk)
    const top = spine[3]
    crownY = top.y
    const crownPos = new THREE.Vector3(top.x, top.y, top.z)
    const n = 11 + Math.floor(r() * 3)
    for (let i = 0; i < n; i += 1) {
      const ang = (i / n) * Math.PI * 2 + r() * 0.4
      const tilt = 0.5 + r() * 0.85 // from vertical
      const len = 1.35 + r() * 0.85
      const geo = frondGeometry(len, 0.4 + r() * 0.14, 0.6 + r() * 0.55)
      const m = new THREE.Matrix4()
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, ang, 0, 'YXZ'))
      m.compose(crownPos, q, new THREE.Vector3(1, 1, 1))
      geo.applyMatrix4(m)
      leafGeos.push(geo)
    }
  } else if (kind === 'fern') {
    const n = 13 + Math.floor(r() * 4)
    for (let i = 0; i < n; i += 1) {
      const ang = (i / n) * Math.PI * 2 + r() * 0.5
      const tilt = 0.35 + r() * 0.85
      const len = 0.65 + r() * 0.55 + height * 0.08
      const geo = frondGeometry(len, 0.2 + r() * 0.07, 0.7 + r() * 0.45, 6)
      const m = new THREE.Matrix4()
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, ang, 0, 'YXZ'))
      m.compose(new THREE.Vector3(0, potH + 0.02, 0), q, new THREE.Vector3(1, 1, 1))
      geo.applyMatrix4(m)
      leafGeos.push(geo)
    }
  } else if (kind === 'lemon') {
    const trunkH = height * 0.5
    g.add(cyl(0.05, 0.075, trunkH, M.palmTrunk, { y: potH + trunkH / 2, seg: 9, cast }))
    // branches
    for (let i = 0; i < 3; i += 1) {
      const a = (i / 3) * Math.PI * 2 + r()
      const br = cyl(0.028, 0.045, 0.55, M.palmTrunk, { x: Math.cos(a) * 0.16, y: potH + trunkH + 0.14, z: Math.sin(a) * 0.16, seg: 7, cast: false })
      br.rotation.z = Math.cos(a) * 0.6
      br.rotation.x = -Math.sin(a) * 0.6
      g.add(br)
    }
    // canopy: clusters of broad leaves
    const cy = potH + trunkH + 0.42
    for (let i = 0; i < 26; i += 1) {
      const a = r() * Math.PI * 2
      const rad = Math.pow(r(), 0.6) * 0.62
      const yy = cy + (r() - 0.45) * 0.6
      const len = 0.3 + r() * 0.16
      const geo = frondGeometry(len, 0.2 + r() * 0.08, 0.5 + r() * 0.3, 4)
      const m = new THREE.Matrix4()
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.5 + r() * 1.1, a, r() * 0.6 - 0.3, 'YXZ'))
      m.compose(new THREE.Vector3(Math.cos(a) * rad, yy, Math.sin(a) * rad), q, new THREE.Vector3(1, 1, 1))
      geo.applyMatrix4(m)
      leafGeos.push(geo)
    }
    // lemons
    for (let i = 0; i < 9; i += 1) {
      const a = r() * Math.PI * 2
      const rad = 0.2 + r() * 0.42
      const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), M.lemon)
      fruit.position.set(Math.cos(a) * rad, cy + (r() - 0.55) * 0.5, Math.sin(a) * rad)
      fruit.scale.set(1, 0.92, 1.06)
      g.add(fruit)
    }
  }
  if (leafGeos.length) {
    const merged = mergeGeometries(leafGeos, false)
    const leaves = new THREE.Mesh(merged, kind === 'palm' ? M.leafPalm : M.leafFern)
    leaves.castShadow = cast
    leaves.receiveShadow = true
    g.add(leaves)
    leafGeos.forEach((geo) => geo.dispose())
  }
  return g
}

// Globe on a turned walnut stand with a brass meridian ring. ~1.35 high.
export function makeGlobe(M, globeTex, { x = 0, z = 0, rotY = 0.6 } = {}) {
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rotY
  // tripod feet
  for (let i = 0; i < 3; i += 1) {
    const a = (i / 3) * Math.PI * 2
    const foot = box(0.07, 0.9, 0.07, M.walnutDark, { tile: 1 })
    foot.position.set(Math.cos(a) * 0.2, 0.42, Math.sin(a) * 0.2)
    foot.rotation.z = Math.cos(a) * 0.32
    foot.rotation.x = -Math.sin(a) * 0.32
    g.add(foot)
  }
  g.add(cyl(0.06, 0.08, 0.1, M.walnut, { y: 0.86, seg: 12 }))
  // horizon ring
  const horizon = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.022, 8, 32), M.walnut)
  horizon.rotation.x = Math.PI / 2
  horizon.position.y = 1.16
  g.add(horizon)
  // globe
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.37, 28, 20), new THREE.MeshStandardMaterial({ map: globeTex, roughness: 0.55, metalness: 0.05, envMapIntensity: 0.5 }))
  sphere.position.y = 1.2
  sphere.rotation.z = 0.41
  sphere.rotation.y = 1.1
  sphere.castShadow = true
  g.add(sphere)
  // brass meridian
  const meridian = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.018, 8, 36), M.brass)
  meridian.position.y = 1.2
  meridian.rotation.y = Math.PI / 2
  meridian.rotation.x = 0.41
  g.add(meridian)
  g.add(cyl(0.022, 0.022, 0.12, M.brass, { y: 0.94, seg: 10 }))
  return g
}

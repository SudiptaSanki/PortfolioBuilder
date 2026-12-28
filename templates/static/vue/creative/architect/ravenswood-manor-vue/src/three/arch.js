// Ravenswood Estate — architectural primitives: UV-tiled boxes, arched walls,
// fluted sandstone columns, leaded arched windows, brass wall sconces and
// additive moon shafts. Everything is built from Three.js primitives; no models.
import * as THREE from 'three'

// Multiply the geometry's UVs so a world-space tiled texture keeps a constant
// scale across boxes of different sizes (BoxGeometry UVs run 0..1 per face).
export function uvTile(geo, su, sv) {
  const uv = geo.attributes.uv
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv)
  uv.needsUpdate = true
  return geo
}

// Box geometry whose UVs are scaled to `tile` world units.
export function boxGeo(w, h, d, tile = 2.4) {
  const g = new THREE.BoxGeometry(w, h, d)
  const uv = g.attributes.uv
  const s = [
    [d / tile, h / tile], [d / tile, h / tile],
    [w / tile, d / tile], [w / tile, d / tile],
    [w / tile, h / tile], [w / tile, h / tile],
  ]
  for (let f = 0; f < 6; f += 1) {
    for (let i = f * 4; i < f * 4 + 4; i += 1) uv.setXY(i, uv.getX(i) * s[f][0], uv.getY(i) * s[f][1])
  }
  uv.needsUpdate = true
  return g
}

export function box(w, h, d, mat, { x = 0, y = 0, z = 0, tile = 2.4, cast = true, receive = true, ry = 0 } = {}) {
  const m = new THREE.Mesh(boxGeo(w, h, d, tile), mat)
  m.position.set(x, y, z)
  m.rotation.y = ry
  m.castShadow = cast
  m.receiveShadow = receive
  return m
}

export function cyl(rt, rb, h, mat, { seg = 20, x = 0, y = 0, z = 0, cast = true, rx = 0, rz = 0, open = false } = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), mat)
  m.position.set(x, y, z)
  m.rotation.x = rx
  m.rotation.z = rz
  m.castShadow = cast
  m.receiveShadow = true
  return m
}

// Wall panel (local X = width, Y = 0..height, Z = thickness) with an optional
// round-headed arched opening. `opening = { x, w, spring }` — the semicircle
// above `spring` has radius w/2, so the crown sits at spring + w/2.
export function archWall({ width, height, thickness = 0.36, opening = null, material, tile = 2.4, trimMaterial = null, cast = true }) {
  const g = new THREE.Group()
  if (!opening) {
    g.add(box(width, height, thickness, material, { y: height / 2, tile, cast }))
    return g
  }
  const ox = opening.x ?? 0
  const ow = opening.w ?? 2.8
  const spring = opening.spring ?? 2.6
  const r = ow / 2
  const top = spring + r
  const lw = ox - r + width / 2
  if (lw > 0.02) g.add(box(lw, height, thickness, material, { x: -width / 2 + lw / 2, y: height / 2, tile, cast }))
  const rw = width / 2 - (ox + r)
  if (rw > 0.02) g.add(box(rw, height, thickness, material, { x: width / 2 - rw / 2, y: height / 2, tile, cast }))
  if (height - top > 0.02) g.add(box(ow, height - top, thickness, material, { x: ox, y: (height + top) / 2, tile, cast }))

  // spandrels: two curvilinear corner pieces between the arch semicircle and
  // the rectangle corners (they meet only at the crown, so each is its own
  // hole-free polygon — earcut stays happy).
  const left = new THREE.Shape()
  left.moveTo(ox - r, spring)
  left.absarc(ox, spring, r, Math.PI, Math.PI / 2, true)
  left.lineTo(ox - r, top)
  left.closePath()
  const right = new THREE.Shape()
  right.moveTo(ox, top)
  right.absarc(ox, spring, r, Math.PI / 2, 0, true)
  right.lineTo(ox + r, top)
  right.closePath()
  for (const sh of [left, right]) {
    const geo = new THREE.ExtrudeGeometry(sh, { depth: thickness, bevelEnabled: false, curveSegments: 20 })
    geo.translate(0, 0, -thickness / 2)
    uvTile(geo, 1 / tile, 1 / tile)
    const piece = new THREE.Mesh(geo, material)
    piece.castShadow = cast
    piece.receiveShadow = true
    g.add(piece)
  }

  // stone archivolt + jambs on both faces
  if (trimMaterial) {
    const ringGeo = new THREE.TorusGeometry(r + 0.05, 0.065, 6, 26, Math.PI)
    const jambH = spring
    for (const side of [1, -1]) {
      const ring = new THREE.Mesh(ringGeo, trimMaterial)
      ring.position.set(ox, spring, side * (thickness / 2 + 0.015))
      g.add(ring)
      for (const sx of [-1, 1]) {
        g.add(box(0.14, jambH, 0.08, trimMaterial, {
          x: ox + sx * (r + 0.05), y: jambH / 2, z: side * (thickness / 2 + 0.015), tile: 1, cast: false,
        }))
      }
    }
    // threshold stone
    g.add(box(ow + 0.3, 0.05, thickness + 0.16, trimMaterial, { x: ox, y: 0.025, tile: 1, cast: false }))
  }
  return g
}

// Fluted sandstone column with plinth, torus base, capital and abacus.
export function flutedColumn({ height = 5.8, radius = 0.32, material, trim, flutes = 20, plinthH = 0.42, capH = 0.62 }) {
  const g = new THREE.Group()
  const baseH = plinthH + 0.16
  const shaftH = height - baseH - capH
  const shaftGeo = new THREE.CylinderGeometry(radius * 0.86, radius, shaftH, 72, 8, false)
  const pos = shaftGeo.attributes.position
  for (let i = 0; i < pos.count; i += 1) {
    const px = pos.getX(i)
    const pz = pos.getZ(i)
    const py = pos.getY(i)
    const ang = Math.atan2(pz, px)
    const fl = 1 - 0.06 * Math.pow(0.5 + 0.5 * Math.cos(flutes * ang), 1.5)
    const ent = 1 + 0.035 * Math.cos(((py + shaftH / 2) / shaftH - 0.35) * Math.PI)
    pos.setX(i, px * fl * ent)
    pos.setZ(i, pz * fl * ent)
  }
  shaftGeo.computeVertexNormals()
  // cylindrical UVs scaled for stone tile
  uvTile(shaftGeo, 2, 2)
  const shaft = new THREE.Mesh(shaftGeo, material)
  shaft.position.y = baseH + shaftH / 2
  shaft.castShadow = true
  shaft.receiveShadow = true
  g.add(shaft)
  // plinth
  g.add(box(radius * 2.5, plinthH, radius * 2.5, trim, { y: plinthH / 2, tile: 1.4 }))
  // base torus + ring
  const t1 = new THREE.Mesh(new THREE.TorusGeometry(radius * 1.18, 0.075, 8, 22), trim)
  t1.rotation.x = Math.PI / 2
  t1.position.y = plinthH + 0.09
  g.add(t1)
  g.add(cyl(radius * 1.12, radius * 1.2, 0.1, trim, { y: plinthH + 0.2, seg: 28 }))
  // necking + echinus + abacus
  const neckY = height - capH
  const n1 = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.9, 0.05, 8, 22), trim)
  n1.rotation.x = Math.PI / 2
  n1.position.y = neckY + 0.05
  g.add(n1)
  g.add(cyl(radius * 1.24, radius * 0.88, 0.24, trim, { y: neckY + 0.2, seg: 28 }))
  g.add(box(radius * 2.7, 0.16, radius * 2.7, trim, { y: height - 0.1, tile: 1.4 }))
  return g
}

// Leaded arched window: emissive glass shape, iron saddle bars, stone sill.
export function archWindow({ w = 2.5, spring = 2.0, glassMat, barMat, sillMat = null, bars = true }) {
  const g = new THREE.Group()
  const r = w / 2
  const top = spring + r
  const shape = new THREE.Shape()
  shape.moveTo(-r, 0)
  shape.lineTo(r, 0)
  shape.lineTo(r, spring)
  shape.absarc(0, spring, r, 0, Math.PI, false)
  shape.lineTo(-r, 0)
  const geo = new THREE.ShapeGeometry(shape, 24)
  // normalise UVs to 0..1 over the bounding box
  const pos = geo.attributes.position
  const uv = geo.attributes.uv
  for (let i = 0; i < pos.count; i += 1) uv.setXY(i, (pos.getX(i) + r) / w, pos.getY(i) / top)
  uv.needsUpdate = true
  const glass = new THREE.Mesh(geo, glassMat)
  g.add(glass)
  if (bars) {
    const z = 0.035
    const bar = (bw, bh, x, y) => g.add(box(bw, bh, 0.035, barMat, { x, y, z, tile: 1, cast: false, receive: false }))
    bar(0.045, spring, 0, spring / 2)
    for (const by of [0.85, 1.7, 2.55]) if (by < spring) bar(w, 0.04, 0, by)
    // radial spokes in the arch head
    for (const a of [-0.62, 0, 0.62]) {
      const spoke = box(0.04, r * 0.96, 0.035, barMat, { tile: 1, cast: false, receive: false })
      spoke.position.set(Math.sin(a) * r * 0.48, spring + Math.cos(a) * r * 0.48, z)
      spoke.rotation.z = -a
      g.add(spoke)
    }
    // arch ring bar
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r - 0.02, 0.03, 6, 26, Math.PI), barMat)
    ring.position.z = z
    g.add(ring)
    // surround frame
    for (const sx of [-1, 1]) g.add(box(0.06, spring, 0.05, barMat, { x: sx * (r - 0.01), y: spring / 2, z, tile: 1, cast: false, receive: false }))
  }
  if (sillMat) g.add(box(w + 0.36, 0.1, 0.42, sillMat, { y: -0.05, z: 0.1, tile: 1.4 }))
  return g
}

// Brass wall sconce facing +Z (mount plate at z = 0, arm reaches into +Z).
// Returns refs so the engine can flicker the flame and dim it in Moonlit mode.
export function makeSconce({ M, haloTex, scale = 1 }) {
  const g = new THREE.Group()
  // mount plate
  const plate = cyl(0.085, 0.085, 0.035, M.brass, { x: 0, y: 0, z: 0.02, rx: Math.PI / 2, seg: 18, cast: false })
  g.add(plate)
  // scrolled arm
  const arm = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.02, 8, 18, Math.PI * 0.62), M.brass)
  arm.rotation.set(0, Math.PI / 2, Math.PI * 0.68)
  arm.position.set(0, -0.02, 0.12)
  g.add(arm)
  g.add(box(0.03, 0.03, 0.2, M.brass, { x: 0, y: 0.09, z: 0.12, tile: 1, cast: false }))
  // drip pan + candle + flame
  const pan = cyl(0.085, 0.03, 0.035, M.brass, { x: 0, y: 0.14, z: 0.25, seg: 16, cast: false })
  g.add(pan)
  g.add(cyl(0.028, 0.03, 0.15, M.wax, { x: 0, y: 0.23, z: 0.25, seg: 10, cast: false }))
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), M.flame)
  flame.scale.set(0.8, 1.75, 0.8)
  flame.position.set(0, 0.345, 0.25)
  g.add(flame)
  // halo
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: haloTex, color: 0xffb066, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.85,
  }))
  halo.scale.set(0.72, 0.72, 1)
  halo.position.set(0, 0.35, 0.28)
  g.add(halo)
  g.scale.setScalar(scale)
  return { group: g, flame, halo }
}

// Small brass hand lantern carried at the corner of the view (child of camera).
export function makeHandLantern({ M, haloTex }) {
  const g = new THREE.Group()
  // carry ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.009, 6, 16), M.brass)
  ring.position.y = 0.14
  g.add(ring)
  // cap
  g.add(cyl(0.018, 0.07, 0.05, M.brass, { y: 0.095, seg: 14, cast: false }))
  // cage posts
  for (let i = 0; i < 4; i += 1) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4
    g.add(box(0.011, 0.17, 0.011, M.brass, { x: Math.cos(a) * 0.062, y: -0.01, z: Math.sin(a) * 0.062, tile: 1, cast: false, receive: false }))
  }
  // glass core
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.165, 14, 1, true), M.lanternGlass)
  core.position.y = -0.01
  g.add(core)
  // base
  g.add(cyl(0.07, 0.05, 0.03, M.brass, { y: -0.11, seg: 14, cast: false }))
  // flame
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), M.lanternFlame)
  flame.scale.set(0.8, 1.7, 0.8)
  flame.position.y = -0.02
  g.add(flame)
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: haloTex, color: 0xffc07a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55,
  }))
  halo.scale.set(0.42, 0.42, 1)
  halo.position.y = -0.01
  g.add(halo)
  return { group: g, flame, halo, core }
}

// Additive light shaft plane (length along local Y after rotation.x).
export function lightShaft({ length = 5, width = 1.6, mat, x = 0, y = 0, z = 0, rx = -0.9, ry = 0, rz = 0 }) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(width, length), mat)
  m.position.set(x, y, z)
  m.rotation.set(rx, ry, rz)
  m.renderOrder = 4
  return m
}

// Project an invisible (colour-write off) hit sphere for artifact picking.
export function hitSphere(radius, clueId, x = 0, y = 0, z = 0) {
  const mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
  const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 10, 8), mat)
  m.position.set(x, y, z)
  m.userData.clueId = clueId
  m.renderOrder = -5
  return m
}

// Additive glowing ring around an artifact.
export function haloRing(radius, tube = 0.012, color = 0xffb35c) {
  const mat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color), transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  })
  const m = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 6, 40), mat)
  m.renderOrder = 6
  return m
}

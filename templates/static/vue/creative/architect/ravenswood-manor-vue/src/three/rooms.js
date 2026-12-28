// Ravenswood Estate — the four-room enfilade, built entirely from primitives.
// Rooms sit in a row along +X: Foyer (0) → Library (14.8) → Conservatory (29.6)
// → Study (44.4), linked by round-headed archways in the partition walls.
import * as THREE from 'three'
import { box, cyl, uvTile, archWall, flutedColumn, archWindow, makeSconce, lightShaft, hitSphere, haloRing } from './arch.js'
import { addBookcase, wingChair, pedestal, makePlant, makeGlobe, buildBooks } from './props.js'

export const LAYOUT = {
  HW: 7.2, // half-width along X (interior)
  HD: 5.0, // half-depth along Z
  H: 5.8, // ceiling height (foyer, library, conservatory)
  H_STUDY: 5.4,
  SPACING: 14.8,
  CENTERS: [0, 14.8, 29.6, 44.4],
  PART_X: [7.4, 22.2, 37.0],
  DOOR: { w: 2.8, spring: 2.6 },
}

// ── Materials ────────────────────────────────────────────────────────────
export function makeMaterials(T) {
  const std = (o) => new THREE.MeshStandardMaterial(o)
  const phys = (o) => new THREE.MeshPhysicalMaterial(o)
  const M = {
    stone: std({ map: T.ashlar, roughness: 0.9, metalness: 0.02, color: 0xd8dee6 }),
    stoneSmooth: std({ color: 0x5d6a78, roughness: 0.86, metalness: 0.02 }),
    stoneTrim: std({ color: 0x74808e, roughness: 0.8, metalness: 0.03 }),
    stoneDark: std({ color: 0x2c3642, roughness: 0.92 }),
    plaster: std({ map: T.plaster, roughness: 0.96, color: 0xdfe6ee }),
    ceiling: std({ color: 0x333d49, roughness: 0.95 }),
    walnut: std({ color: 0x6f4a31, roughness: 0.52, metalness: 0.04, envMapIntensity: 0.4 }),
    walnutDark: std({ color: 0x3d2a1e, roughness: 0.6 }),
    woodPanel: std({ map: T.panels, roughness: 0.62, metalness: 0.03, envMapIntensity: 0.3, color: 0xe6d6c6 }),
    iron: std({ color: 0x121920, roughness: 0.52, metalness: 0.7, envMapIntensity: 0.8 }),
    brass: std({ color: 0xc98b3e, metalness: 0.92, roughness: 0.26, envMapIntensity: 1.35 }),
    brassArt: std({ color: 0xd49a50, metalness: 0.86, roughness: 0.24, emissive: 0xe89b4a, emissiveIntensity: 0.26, envMapIntensity: 1.3 }),
    brassDark: std({ color: 0x8a5d2c, metalness: 0.88, roughness: 0.36, envMapIntensity: 1.1 }),
    wax: std({ color: 0xd9d2c2, roughness: 0.7, emissive: 0x3a2a18, emissiveIntensity: 0.35 }),
    paper: std({ color: 0xd9d0bf, roughness: 0.9 }),
    parchmentGlow: std({ color: 0xf0e4cc, emissive: 0xf2b366, emissiveIntensity: 0.55, roughness: 0.85 }),
    leatherRed: std({ color: 0x5c2428, roughness: 0.6 }),
    leatherGreen: std({ color: 0x1f403b, roughness: 0.62 }),
    leatherBlue: std({ color: 0x24384a, roughness: 0.62 }),
    terracotta: std({ color: 0x7b3b30, roughness: 0.85 }),
    soil: std({ color: 0x1c1712, roughness: 1 }),
    palmTrunk: std({ color: 0x4a3a2a, roughness: 0.9 }),
    leafPalm: std({ color: 0x40805f, roughness: 0.72, side: THREE.DoubleSide }),
    leafFern: std({ color: 0x4a8a6c, roughness: 0.75, side: THREE.DoubleSide }),
    lemon: std({ color: 0xc9a13a, roughness: 0.55, emissive: 0x3a2c08, emissiveIntensity: 0.3 }),
    drape: std({ color: 0x8d3138, roughness: 0.94 }),
    velvet: std({ color: 0x2c5f57, roughness: 0.85 }),
    velvetRed: std({ color: 0x8c343a, roughness: 0.85 }),
    cloth: std({ color: 0x1f5d55, roughness: 0.85 }),
    // emissive / HDR materials (toneMapped false → colour > 1 feeds UnrealBloom)
    flame: new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(2.7, 1.72, 0.74), toneMapped: false }),
    hearthFlame: new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(3.0, 1.3, 0.42), toneMapped: false }),
    bulb: new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(2.25, 1.46, 0.66), toneMapped: false }),
    ember: new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(1.7, 0.55, 0.14), toneMapped: false }),
    lanternFlame: new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(2.6, 1.7, 0.8), toneMapped: false }),
    lanternGlass: phys({ color: 0xffc98a, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.35, emissive: 0xe89b4a, emissiveIntensity: 0.5, depthWrite: false }),
    sunBead: new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(2.9, 1.65, 0.6), toneMapped: false }),
    fireDark: new THREE.MeshBasicMaterial({ color: 0x04060a }),
    // floors
    floorChecker: phys({ map: T.checker, roughness: 0.3, metalness: 0.0, clearcoat: 0.55, clearcoatRoughness: 0.18, envMapIntensity: 0.65 }),
    floorParquet: phys({ map: T.parquet, roughness: 0.44, clearcoat: 0.32, clearcoatRoughness: 0.3, envMapIntensity: 0.35 }),
    floorParquetDark: phys({ map: T.parquetDark, roughness: 0.46, clearcoat: 0.28, clearcoatRoughness: 0.32, envMapIntensity: 0.3 }),
    floorFlag: phys({ map: T.flag, roughness: 0.48, clearcoat: 0.22, clearcoatRoughness: 0.35, envMapIntensity: 0.35 }),
    water: phys({ color: 0x14242e, roughness: 0.04, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.8, transparent: true, opacity: 0.92 }),
    glassClear: phys({ color: 0x9fb6cc, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.12, envMapIntensity: 1.4, depthWrite: false }),
  }
  return M
}

// ── Small builders ───────────────────────────────────────────────────────
function floorPlane(w, d, mat, x, z, tile, y = 0) {
  const geo = new THREE.PlaneGeometry(w, d)
  uvTile(geo, w / tile, d / tile)
  geo.rotateX(-Math.PI / 2)
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  m.receiveShadow = true
  return m
}

function ceilPlane(w, d, mat, x, y, z) {
  const geo = new THREE.PlaneGeometry(w, d)
  uvTile(geo, w / 3.2, d / 3.2)
  geo.rotateX(Math.PI / 2)
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  return m
}

function rugPlane(w, d, mat, x, z, ry = 0, y = 0.013) {
  const geo = new THREE.PlaneGeometry(w, d)
  geo.rotateX(-Math.PI / 2)
  geo.rotateY(ry)
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  m.receiveShadow = true
  return m
}

function makeHalo(haloTex, { color = 0xffb066, scale = 0.8, opacity = 0.8 } = {}) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({
    map: haloTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity,
  }))
  s.scale.set(scale, scale, 1)
  return s
}

// A glowing flame shaped like a small teardrop.
function flameMesh(mat, { rx = 0, ry = 0, rz = 0, s = 0.036, tall = 1.75 } = {}) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(s, 9, 9), mat)
  m.scale.set(0.8, tall, 0.8)
  m.rotation.set(rx, ry, rz)
  return m
}

// ── Estate builder ───────────────────────────────────────────────────────
export function buildEstate({ M, T, haloTex, beamTex, moteTex }) {
  const root = new THREE.Group()
  const books = []
  const artifacts = []
  const lamps = [] // flickering halos / flames: { halo, flame?, baseOp, baseScale, phase, rate, dim, ember? }
  const windowMats = []
  const glassMats = []
  const beamMats = []
  const state = { orrery: null, embers: null, skyBits: null }

  const addLamp = (l) => { lamps.push(l); return l }

  // ── Shell: floors, ceilings, outer walls & partition archways ──────────
  const { HW, HD, H, H_STUDY, CENTERS, PART_X, DOOR } = LAYOUT
  // floors
  root.add(floorPlane(HW * 2 + 0.6, HD * 2 + 0.5, M.floorChecker, CENTERS[0], 0, 3.2))
  root.add(floorPlane(HW * 2 + 0.6, HD * 2 + 0.5, M.floorParquet, CENTERS[1], 0, 2.6))
  root.add(floorPlane(HW * 2 + 0.6, HD * 2 + 0.5, M.floorFlag, CENTERS[2], 0, 3.6))
  root.add(floorPlane(HW * 2 + 0.6, HD * 2 + 0.5, M.floorParquetDark, CENTERS[3], 0, 2.4))
  // ceilings (foyer / library / study) — conservatory has its glass vault
  root.add(ceilPlane(HW * 2, HD * 2, M.ceiling, CENTERS[0], H, 0))
  root.add(ceilPlane(HW * 2, HD * 2, M.ceiling, CENTERS[1], H, 0))
  root.add(ceilPlane(HW * 2, HD * 2, M.ceiling, CENTERS[3], H_STUDY, 0))
  // front walls (behind camera) — plain
  root.add(box(HW * 2 + 0.4, H, 0.36, M.stone, { x: CENTERS[0], y: H / 2, z: HD + 0.18 }))
  root.add(box(HW * 2 + 0.4, H, 0.36, M.stone, { x: CENTERS[1], y: H / 2, z: HD + 0.18 }))
  root.add(box(HW * 2 + 0.4, H_STUDY, 0.36, M.woodPanel, { x: CENTERS[3], y: H_STUDY / 2, z: HD + 0.18, tile: 4.2 }))
  // outer left wall of the foyer, outer right wall of the study
  root.add(box(0.36, H, HD * 2 + 0.7, M.stone, { x: CENTERS[0] - HW - 0.18, y: H / 2, z: 0, tile: 2.4 }))
  root.add(box(0.36, H_STUDY, HD * 2 + 0.7, M.woodPanel, { x: CENTERS[3] + HW + 0.18, y: H_STUDY / 2, z: 0, tile: 4.2 }))
  // partition walls with round-headed archways (rotated: local X → world -Z)
  for (let k = 0; k < 3; k += 1) {
    const w = archWall({
      width: HD * 2 + 0.8, height: H, thickness: 0.36,
      opening: { x: 0, w: DOOR.w, spring: DOOR.spring },
      material: k === 2 ? M.stone : M.stone, trimMaterial: M.stoneTrim, tile: 2.4,
    })
    w.position.set(PART_X[k], 0, 0)
    w.rotation.y = Math.PI / 2
    root.add(w)
  }

  // shared sconce helper
  const addSconce = (x, y, z, rotY = 0, scale = 1.12) => {
    const s = makeSconce({ M, haloTex, scale })
    s.group.position.set(x, y, z)
    s.group.rotation.y = rotY
    root.add(s.group)
    addLamp({ halo: s.halo, flame: s.flame, baseScale: s.flame.scale.y, baseOp: 0.85, phase: lamps.length * 1.73, rate: 5.2 + (lamps.length % 4) * 0.9, dim: 0.22 })
    return s
  }

  // shared slept-artifact helper
  const addArtifact = ({ id, room, group, hitR, halo, extraHalos = [] }) => {
    group.userData.clueId = id
    root.add(group)
    const center = group.position.clone()
    artifacts.push({ id, room, group, halo, extraHalos, center, hitR, baseScale: group.scale.x, pulse: 0, hover: 0 })
  }

  // ═══════════════════════════════════════════════════════════════════════
  // I — FOYER (cx = 0)
  // ═══════════════════════════════════════════════════════════════════════
  {
    const cx = CENTERS[0]
    // back wall with tall arched niche (crown at 2.9 + 1.6 = 4.5)
    const back = archWall({
      width: HW * 2 + 0.4, height: H, thickness: 0.36,
      opening: { x: 0, w: 3.2, spring: 2.9 }, material: M.stone, trimMaterial: M.stoneTrim, tile: 2.4,
    })
    back.position.set(cx, 0, -HD - 0.18)
    root.add(back)
    // alcove behind the niche: side walls, ceiling, back wall, floor
    root.add(box(0.3, 4.9, 1.5, M.stone, { x: -1.75, y: 2.45, z: -6.05, tile: 2.4 }))
    root.add(box(0.3, 4.9, 1.5, M.stone, { x: 1.75, y: 2.45, z: -6.05, tile: 2.4 }))
    root.add(box(3.8, 0.3, 1.6, M.stone, { y: 4.72, z: -6.05, tile: 2.4 }))
    root.add(box(3.8, 4.9, 0.3, M.stone, { y: 2.45, z: -6.55, tile: 2.4 }))
    root.add(box(3.4, 0.04, 1.5, M.stoneTrim, { y: 0.02, z: -6.0, tile: 2 }))
    // altar console in the alcove
    root.add(box(1.9, 0.9, 0.6, M.stoneTrim, { y: 0.45, z: -6.1, tile: 1.8, cast: true }))
    root.add(box(2.05, 0.09, 0.72, M.stoneSmooth, { y: 0.94, z: -6.1, tile: 1.8 }))
    for (const sx of [-0.55, 0.55]) {
      root.add(cyl(0.075, 0.11, 0.045, M.brass, { x: sx, y: 1.0, z: -6.05, seg: 14 }))
      root.add(cyl(0.028, 0.034, 0.22, M.wax, { x: sx, y: 1.13, z: -6.05, seg: 10 }))
      const fl = flameMesh(M.flame, { s: 0.034, tall: 1.8 })
      fl.position.set(sx, 1.27, -6.05)
      root.add(fl)
      const h = makeHalo(haloTex, { scale: 0.62, opacity: 0.85 })
      h.position.set(sx, 1.28, -6.02)
      root.add(h)
      addLamp({ halo: h, flame: fl, baseScale: fl.scale.y, baseOp: 0.85, phase: 2.1 + sx * 3, rate: 6.4, dim: 0.2 })
    }

    // — Artifact 1: The Keeper's Seal (mounted in the alcove) —
    const seal = new THREE.Group()
    seal.position.set(0, 2.72, -6.38)
    const disc = cyl(0.62, 0.62, 0.07, M.brassArt, { rx: Math.PI / 2, seg: 40, cast: false })
    seal.add(disc)
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.055, 10, 44), M.brassArt); seal.add(r1)
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.028, 8, 36), M.brassArt); r2.position.z = 0.05; seal.add(r2)
    // raven: two swept wings + body + head
    for (const sx of [-1, 1]) {
      const wing = box(0.34, 0.075, 0.035, M.brassArt, { x: sx * 0.16, y: 0.14, z: 0.055, tile: 1, cast: false, receive: false })
      wing.rotation.z = sx * 0.55
      seal.add(wing)
      const wing2 = box(0.24, 0.06, 0.035, M.brassArt, { x: sx * 0.24, y: 0.02, z: 0.055, tile: 1, cast: false, receive: false })
      wing2.rotation.z = sx * 0.2
      seal.add(wing2)
    }
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), M.brassArt); body.scale.set(0.8, 1.45, 0.6); body.position.set(0, 0.02, 0.06); seal.add(body)
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), M.brassArt); head.position.set(0.1, 0.21, 0.06); seal.add(head)
    const beak = box(0.1, 0.028, 0.03, M.brassArt, { x: 0.19, y: 0.2, z: 0.06, tile: 1, cast: false, receive: false }); beak.rotation.z = -0.15; seal.add(beak)
    // key beneath the raven
    seal.add(box(0.05, 0.3, 0.035, M.brassArt, { y: -0.22, z: 0.055, tile: 1, cast: false, receive: false }))
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.026, 8, 20), M.brassArt); bow.position.set(0, 0.0, 0.055); bow.scale.set(1, 1, 0.6); seal.add(bow)
    seal.add(box(0.09, 0.045, 0.035, M.brassArt, { x: 0.055, y: -0.33, z: 0.055, tile: 1, cast: false, receive: false }))
    const sealHalo = haloRing(0.8, 0.012, 0xffb35c)
    sealHalo.position.z = 0.1
    seal.add(sealHalo)
    seal.add(hitSphere(0.95, 'seal', 0, 0, 0.15))
    seal.userData.room = 'foyer'
    addArtifact({ id: 'seal', room: 'foyer', group: seal, hitR: 0.95, halo: sealHalo })

    // colonnade — four fluted sandstone columns
    for (const [px, pz] of [[-3.4, -2.0], [-3.4, 1.45], [3.4, -2.0], [3.4, 1.45]]) {
      const col = flutedColumn({ height: H, radius: 0.31, material: M.stoneSmooth, trim: M.stoneTrim })
      col.position.set(cx + px, 0, pz)
      root.add(col)
    }
    // ceiling beams
    for (const bz of [-2.6, 0, 2.6]) root.add(box(HW * 2, 0.24, 0.28, M.walnutDark, { x: cx, y: H - 0.12, z: bz, tile: 1.4, cast: false }))
    // chandelier
    const chX = 0
    const chZ = -0.5
    root.add(cyl(0.016, 0.016, 1.05, M.brass, { x: chX, y: H - 0.55, z: chZ, seg: 8, cast: false }))
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.045, 10, 48), M.brass)
    ring.rotation.x = Math.PI / 2
    ring.position.set(chX, 4.68, chZ)
    root.add(ring)
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.03, 8, 36), M.brass)
    ring2.rotation.x = Math.PI / 2
    ring2.position.set(chX, 4.86, chZ)
    root.add(ring2)
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4
      const link = cyl(0.008, 0.008, 1.05, M.brass, { x: chX + Math.cos(a) * 0.56, y: 5.22, z: chZ + Math.sin(a) * 0.56, seg: 6, cast: false })
      link.rotation.z = Math.cos(a) * 0.72
      link.rotation.x = -Math.sin(a) * 0.72
      root.add(link)
    }
    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), M.brass); boss.position.set(chX, 4.56, chZ); boss.scale.set(1, 1.25, 1); root.add(boss)
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2
      const px = chX + Math.cos(a) * 1.12
      const pz = chZ + Math.sin(a) * 1.12
      root.add(cyl(0.07, 0.045, 0.03, M.brass, { x: px, y: 4.7, z: pz, seg: 10, cast: false }))
      root.add(cyl(0.028, 0.03, 0.17, M.wax, { x: px, y: 4.8, z: pz, seg: 8, cast: false }))
      const fl = flameMesh(M.flame, { s: 0.034, tall: 1.75 })
      fl.position.set(px, 4.93, pz)
      root.add(fl)
      if (i % 3 === 0) {
        const h = makeHalo(haloTex, { scale: 0.7, opacity: 0.7 })
        h.position.set(px, 4.95, pz)
        root.add(h)
        addLamp({ halo: h, flame: fl, baseScale: fl.scale.y, baseOp: 0.7, phase: i * 0.9, rate: 5.6, dim: 0.22 })
      }
    }
    const chHalo = makeHalo(haloTex, { color: 0xffb36a, scale: 1.9, opacity: 0.16 })
    chHalo.position.set(chX, 4.8, chZ)
    root.add(chHalo)
    addLamp({ halo: chHalo, baseOp: 0.16, phase: 0.4, rate: 2.2, dim: 0.5 })

    // portraits on the back wall flanking the niche
    for (const [sx, pi] of [[-1, 0], [1, 1]]) {
      const px = sx * 4.05
      const py = 2.95
      const frameMat = M.brassDark
      root.add(box(1.42, 0.09, 0.08, frameMat, { x: px, y: py + 0.86, z: -4.95, tile: 1, cast: false }))
      root.add(box(1.42, 0.09, 0.08, frameMat, { x: px, y: py - 0.86, z: -4.95, tile: 1, cast: false }))
      root.add(box(0.09, 1.82, 0.08, frameMat, { x: px - 0.66, y: py, z: -4.95, tile: 1, cast: false }))
      root.add(box(0.09, 1.82, 0.08, frameMat, { x: px + 0.66, y: py, z: -4.95, tile: 1, cast: false }))
      const canvasMat = new THREE.MeshStandardMaterial({ map: T.portraits[pi], roughness: 0.82, emissive: 0x1a1410, emissiveIntensity: 0.35 })
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 1.64), canvasMat)
      pic.position.set(px, py, -4.96)
      pic.material.emissiveMap = T.portraits[pi]
      pic.material.emissive = new THREE.Color(0x7a5a3a)
      pic.material.emissiveIntensity = 0.4
      root.add(pic)
    }
    // sconces flanking the niche
    addSconce(-2.45, 2.85, -4.98, 0, 1.22)
    addSconce(2.45, 2.85, -4.98, 0, 1.22)

    // runner rug
    root.add(rugPlane(2.15, 8.6, M.runnerRug, 0, -0.15))

    // round centre table with the Threshold Key under glass
    const kx = -0.5
    const kz = -1.55
    root.add(cyl(0.64, 0.64, 0.075, M.stoneTrim, { x: kx, y: 0.885, z: kz, seg: 36 }))
    root.add(cyl(0.1, 0.14, 0.78, M.walnutDark, { x: kx, y: 0.46, z: kz, seg: 14 }))
    root.add(cyl(0.36, 0.42, 0.07, M.walnutDark, { x: kx, y: 0.035, z: kz, seg: 24 }))
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.028, 8, 40), M.brass); rim.rotation.x = Math.PI / 2; rim.position.set(kx, 0.885, kz); root.add(rim)
    // cloche
    root.add(cyl(0.3, 0.32, 0.035, M.brass, { x: kx, y: 0.94, z: kz, seg: 28, cast: false }))
    const cloche = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.52, 22, 1, true), M.glassClear)
    cloche.position.set(kx, 1.21, kz)
    root.add(cloche)
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.25, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.glassClear)
    dome.position.set(kx, 1.47, kz)
    root.add(dome)
    root.add(cyl(0.03, 0.045, 0.07, M.brass, { x: kx, y: 1.75, z: kz, seg: 12, cast: false }))
    const key = new THREE.Group()
    key.position.set(kx, 1.2, kz)
    key.rotation.y = 0.55
    key.rotation.z = 0.16
    const keyInner = new THREE.Group()
    key.add(keyInner)
    const keyBow = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.03, 10, 26), M.brassArt); keyBow.position.y = 0.19; keyBow.scale.set(1, 1, 0.7); keyInner.add(keyBow)
    const bowKnob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), M.brassArt); bowKnob.position.set(-0.105, 0.26, 0); keyInner.add(bowKnob)
    keyInner.add(cyl(0.027, 0.027, 0.42, M.brassArt, { y: -0.07, seg: 12, cast: false }))
    keyInner.add(box(0.11, 0.055, 0.035, M.brassArt, { x: 0.062, y: -0.2, tile: 1, cast: false, receive: false }))
    keyInner.add(box(0.075, 0.04, 0.035, M.brassArt, { x: 0.045, y: -0.27, tile: 1, cast: false, receive: false }))
    keyInner.add(cyl(0.04, 0.04, 0.03, M.brassArt, { y: 0.135, seg: 12, cast: false }))
    const keyHalo = haloRing(0.32, 0.01, 0xffb35c)
    keyHalo.rotation.x = Math.PI / 2
    keyHalo.position.y = -0.08
    key.add(keyHalo)
    const keyHalo2 = haloRing(0.4, 0.007, 0xffc070)
    keyHalo2.rotation.x = Math.PI / 2 - 0.35
    keyHalo2.position.y = -0.02
    key.add(keyHalo2)
    key.add(hitSphere(0.5, 'key', 0, 0, 0))
    key.scale.setScalar(1.25)
    addArtifact({ id: 'key', room: 'foyer', group: key, hitR: 0.5, halo: keyHalo, extraHalos: [keyHalo2] })

    // ferns in stone urns in the far corners
    root.add(makePlant({ kind: 'fern', height: 1.15, seed: 31, M, x: cx - 5.9, z: -4.25, potRadius: 0.34, potH: 0.62 }))
    root.add(makePlant({ kind: 'fern', height: 1.15, seed: 37, M, x: cx + 5.9, z: -4.25, potRadius: 0.34, potH: 0.62 }))
  }

  // ═══════════════════════════════════════════════════════════════════════
  // II — LIBRARY (cx = 14.8)
  // ═══════════════════════════════════════════════════════════════════════
  {
    const cx = CENTERS[1]
    // back wall with arched window opening (spring 3.1, w 2.64 → crown 4.42)
    const back = archWall({
      width: HW * 2 + 0.4, height: H, thickness: 0.36,
      opening: { x: 0, w: 2.66, spring: 3.1 }, material: M.stone, trimMaterial: M.stoneTrim, tile: 2.4,
    })
    back.position.set(cx, 0, -HD - 0.18)
    root.add(back)
    // leaded window
    const winMat = new THREE.MeshStandardMaterial({
      map: T.moonWin, emissive: 0xbad2f2, emissiveMap: T.moonWin, emissiveIntensity: 1.15, roughness: 0.2, metalness: 0, color: 0x1c2a3c,
    })
    windowMats.push({ mat: winMat, lantern: 1.25, moon: 2.4 })
    const win = archWindow({ w: 2.5, spring: 2.0, glassMat: winMat, barMat: M.iron, sillMat: M.stoneTrim })
    win.position.set(cx, 1.1, -HD - 0.18)
    root.add(win)
    // moon shafts slanting from the window into the room
    const beamMat = new THREE.MeshBasicMaterial({ map: beamTex, color: 0xa9c7ee, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })
    beamMats.push({ mat: beamMat, lantern: 0.1, moon: 0.26 })
    const shaftA = lightShaft({ length: 6.4, width: 1.5, mat: beamMat, x: cx - 0.35, y: 2.35, z: -2.15, rx: -0.95 })
    const shaftB = lightShaft({ length: 5.6, width: 0.9, mat: beamMat, x: cx + 0.55, y: 2.45, z: -2.2, rx: -0.95, rz: 0.08 })
    root.add(shaftA, shaftB)

    // bookcases
    addBookcase(root, { x: cx - 4.6, z: -HD + 0.02, width: 2.5, height: 4.7, depth: 0.42, books, M, seed: 11 })
    addBookcase(root, { x: cx + 4.6, z: -HD + 0.02, width: 2.5, height: 4.7, depth: 0.42, books, M, seed: 12 })
    for (const [z, s] of [[-3.25, 21], [3.12, 22]]) {
      addBookcase(root, { x: cx - HW + 0.02, z, rotY: Math.PI / 2, width: 2.4, height: 4.7, depth: 0.42, books, M, seed: s })
      addBookcase(root, { x: cx + HW - 0.02, z, rotY: -Math.PI / 2, width: 2.4, height: 4.7, depth: 0.42, books, M, seed: s + 10 })
    }
    // rolling ladder against the right-hand shelf
    {
      const baseX = cx + HW - 0.92
      const topX = cx + HW - 0.16
      const tilt = Math.atan2(topX - baseX, 4.85)
      for (const dz of [-0.26, 0.26]) {
        const rail = box(0.055, 5.0, 0.075, M.walnut, { x: (baseX + topX) / 2, y: 2.45, z: -2.95 + dz, tile: 1, cast: true })
        rail.rotation.z = -tilt
        root.add(rail)
      }
      for (let i = 0; i < 9; i += 1) {
        const t = 0.14 + i * 0.1
        const rung = box(0.1, 0.045, 0.56, M.walnut, { x: baseX + (topX - baseX) * t, y: 4.85 * t, z: -2.95, tile: 1, cast: false })
        rung.rotation.z = -tilt
        root.add(rung)
      }
    }
    // ceiling beams
    for (const bz of [-2.6, 0, 2.6]) root.add(box(HW * 2, 0.24, 0.28, M.walnutDark, { x: cx, y: H - 0.12, z: bz, tile: 1.4, cast: false }))

    // rug
    root.add(rugPlane(4.9, 3.3, M.libraryRug, cx + 0.3, -1.25))

    // reading table
    const tx = cx + 0.3
    const tz = -1.35
    root.add(box(3.0, 0.08, 1.15, M.walnut, { x: tx, y: 0.85, z: tz, tile: 1.6 }))
    root.add(box(2.86, 0.035, 0.075, M.brass, { x: tx, y: 0.895, z: tz, tile: 1, cast: false }))
    root.add(box(2.8, 0.12, 0.95, M.walnutDark, { x: tx, y: 0.76, z: tz, tile: 1.6, cast: false }))
    for (const sx of [-1.3, 1.3]) for (const sz of [-0.43, 0.43]) {
      root.add(cyl(0.055, 0.07, 0.76, M.walnut, { x: tx + sx, y: 0.38, z: tz + sz, seg: 14 }))
      root.add(cyl(0.085, 0.085, 0.06, M.brass, { x: tx + sx, y: 0.03, z: tz + sz, seg: 14 }))
    }
    // green glass reading lamp
    {
      const lx = tx - 0.72
      const lz = tz - 0.1
      root.add(cyl(0.13, 0.15, 0.035, M.brass, { x: lx, y: 0.91, z: lz, seg: 18 }))
      root.add(cyl(0.022, 0.026, 0.34, M.brass, { x: lx, y: 1.09, z: lz, seg: 10 }))
      const shadeMat = new THREE.MeshPhysicalMaterial({ color: 0x2f7066, roughness: 0.18, metalness: 0.1, transparent: true, opacity: 0.86, emissive: 0x2f7a6c, emissiveIntensity: 0.9, clearcoat: 0.8 })
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.46, 18, 1, true, 0, Math.PI), shadeMat)
      shade.rotation.z = Math.PI / 2
      shade.rotation.x = Math.PI
      shade.position.set(lx + 0.1, 1.26, lz)
      shade.material.side = THREE.DoubleSide
      root.add(shade)
      // glowing bar beneath the shade
      root.add(box(0.4, 0.028, 0.09, M.bulb, { x: lx + 0.1, y: 1.215, z: lz, tile: 1, cast: false, receive: false }))
      const h = makeHalo(haloTex, { color: 0xffc98a, scale: 1.0, opacity: 0.55 })
      h.position.set(lx + 0.1, 1.17, lz)
      root.add(h)
      addLamp({ halo: h, baseOp: 0.55, phase: 0.8, rate: 1.6, dim: 0.5 })
    }
    // a small stack of books + rolled paper on the table
    root.add(box(0.34, 0.055, 0.25, M.leatherRed, { x: tx - 0.08, y: 0.92, z: tz + 0.18, tile: 1 }))
    root.add(box(0.31, 0.05, 0.23, M.leatherGreen, { x: tx - 0.06, y: 0.972, z: tz + 0.16, tile: 1, ry: 0.18 }))
    root.add(box(0.28, 0.045, 0.21, M.leatherBlue, { x: tx - 0.07, y: 1.02, z: tz + 0.17, tile: 1, ry: -0.12 }))
    root.add(cyl(0.04, 0.04, 0.46, M.paper, { x: tx + 0.25, y: 0.93, z: tz + 0.36, seg: 10, rz: Math.PI / 2, ry: 0.4 }))

    // — Artifact 3: The Meridian Astrolabe —
    const astro = new THREE.Group()
    astro.position.set(tx + 0.72, 1.02, tz - 0.05)
    astro.rotation.y = -0.3
    const aInner = new THREE.Group()
    astro.add(aInner)
    // cradle
    aInner.add(box(0.2, 0.05, 0.14, M.brassDark, { y: -0.2, tile: 1, cast: false }))
    aInner.add(cyl(0.03, 0.04, 0.1, M.brassDark, { y: -0.14, seg: 10, cast: false }))
    // hanging ring + throne
    const throne = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.016, 8, 20), M.brassArt); throne.position.y = 0.29; aInner.add(throne)
    aInner.add(box(0.1, 0.035, 0.03, M.brassArt, { y: 0.235, tile: 1, cast: false, receive: false }))
    // chief disc (mater) + raised rete ring + alidade bar, tilted on an axis
    const mater = cyl(0.215, 0.215, 0.028, M.brassArt, { rx: Math.PI / 2, seg: 36, cast: false })
    aInner.add(mater)
    const reteRing = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.016, 8, 34), M.brassArt); reteRing.position.z = 0.035; aInner.add(reteRing)
    // rete star pointers
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2 + 0.4
      const p = box(0.1, 0.022, 0.014, M.brassArt, { x: Math.cos(a) * 0.085, y: Math.sin(a) * 0.085, z: 0.05, tile: 1, cast: false, receive: false })
      p.rotation.z = a + 1.2
      aInner.add(p)
    }
    const alidade = box(0.44, 0.028, 0.018, M.brassArt, { z: 0.068, tile: 1, cast: false, receive: false })
    alidade.rotation.z = 0.62
    aInner.add(alidade)
    aInner.add(cyl(0.03, 0.03, 0.03, M.brassArt, { z: 0.085, rx: Math.PI / 2, seg: 10, cast: false }))
    aInner.rotation.x = -0.42
    aInner.rotation.z = -0.28
    const astroHalo = haloRing(0.33, 0.01, 0xffb35c)
    astroHalo.rotation.x = -0.42
    astro.add(astroHalo)
    astro.add(hitSphere(0.46, 'astrolabe', 0, 0.05, 0))
    astro.scale.setScalar(1.15)
    addArtifact({ id: 'astrolabe', room: 'library', group: astro, hitR: 0.46, halo: astroHalo })

    // — Artifact 4: The Drowned Ledger on a lectern —
    const lecX = cx + 3.15
    const lecZ = -2.95
    root.add(box(0.64, 0.08, 0.52, M.walnutDark, { x: lecX, y: 0.04, z: lecZ, tile: 1.2 }))
    root.add(box(0.2, 0.92, 0.2, M.walnut, { x: lecX, y: 0.52, z: lecZ, tile: 1.2 }))
    const lect = new THREE.Group()
    lect.position.set(lecX, 1.14, lecZ)
    lect.rotation.x = -0.52
    lect.add(box(0.74, 0.045, 0.56, M.walnut, { tile: 1.2 }))
    const bookG = new THREE.Group()
    bookG.position.y = 0.065
    bookG.add(box(0.68, 0.03, 0.48, M.leatherRed, { tile: 1, cast: false }))
    for (const sx of [-1, 1]) {
      const pg = box(0.3, 0.032, 0.42, M.parchmentGlow, { x: sx * 0.155, tile: 1, cast: false, receive: false })
      pg.rotation.z = sx * 0.09
      bookG.add(pg)
    }
    bookG.add(box(0.022, 0.05, 0.44, M.leatherRed, { tile: 1, cast: false }))
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      bookG.add(box(0.07, 0.036, 0.07, M.brassArt, { x: sx * 0.31, y: 0.004, z: sz * 0.205, tile: 1, cast: false, receive: false }))
    }
    lect.add(bookG)
    const lecHalo = haloRing(0.4, 0.01, 0xffb35c)
    lecHalo.rotation.x = Math.PI / 2 - 0.5
    lecHalo.position.y = 0.14
    lect.add(lecHalo)
    lect.add(hitSphere(0.5, 'ledger', 0, 0.08, 0))
    root.add(lect)
    addArtifact({ id: 'ledger', room: 'library', group: lect, hitR: 0.5, halo: lecHalo })

    // globe
    root.add(makeGlobe(M, T.globe, { x: cx - 1.95, z: -3.95, rotY: 0.9 }))
    // armchair facing the table
    root.add(wingChair(M, M.velvet, { x: cx + 2.72, z: -0.25, rotY: Math.atan2(tx - (cx + 2.72), tz - (-0.25)) }))
    // two pendant globes over the table
    for (const px of [tx - 0.55, tx + 0.65]) {
      root.add(cyl(0.012, 0.012, 2.0, M.brass, { x: px, y: 4.8, z: tz, seg: 6, cast: false }))
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.125, 18, 14), M.bulb)
      globe.position.set(px, 3.72, tz)
      root.add(globe)
      const h = makeHalo(haloTex, { scale: 0.95, opacity: 0.5, color: 0xffc27a })
      h.position.set(px, 3.72, tz)
      root.add(h)
      addLamp({ halo: h, baseOp: 0.55, phase: px, rate: 1.4, dim: 0.35 })
    }
    // sconces flanking the window
    addSconce(cx - 2.15, 2.95, -4.98, 0, 1.15)
    addSconce(cx + 2.15, 2.95, -4.98, 0, 1.15)
  }

  // ═══════════════════════════════════════════════════════════════════════
  // III — CONSERVATORY / GLASSHOUSE (cx = 29.6)
  // ═══════════════════════════════════════════════════════════════════════
  {
    const cx = CENTERS[2]
    const PL = 1.12 // stone plinth height
    const EAVE = 4.46
    const RISE = 2.15
    const glassWallMat = new THREE.MeshPhysicalMaterial({ color: 0x8fb0cc, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.3 })
    const glassVaultMat = new THREE.MeshPhysicalMaterial({ color: 0x9cbcd8, roughness: 0.05, metalness: 0.0, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.4 })
    glassMats.push({ mat: glassWallMat, lantern: 0.1, moon: 0.2 }, { mat: glassVaultMat, lantern: 0.12, moon: 0.22 })

    // stone plinth walls (back, front) + stone end caps are the shared partitions
    root.add(box(HW * 2 + 0.4, PL, 0.42, M.stone, { x: cx, y: PL / 2, z: -HD - 0.02, tile: 2.4 }))
    root.add(box(HW * 2 + 0.4, PL, 0.42, M.stone, { x: cx, y: PL / 2, z: HD + 0.02, tile: 2.4 }))
    root.add(box(HW * 2 + 0.5, 0.12, 0.24, M.stoneTrim, { x: cx, y: PL + 0.06, z: -HD - 0.02, tile: 1.6, cast: false }))
    root.add(box(HW * 2 + 0.5, 0.12, 0.24, M.stoneTrim, { x: cx, y: PL + 0.06, z: HD + 0.02, tile: 1.6, cast: false }))

    // glazed walls above the plinth
    for (const gz of [-HD - 0.02, HD + 0.02]) {
      const g = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2 + 0.4, EAVE - PL), glassWallMat)
      g.position.set(cx, (EAVE + PL) / 2, gz)
      root.add(g)
    }
    // iron mullions / transoms on the back & front glazing
    for (const gz of [-HD - 0.02, HD - 0.02]) {
      for (let i = 0; i <= 12; i += 1) {
        root.add(box(0.07, EAVE - PL, 0.1, M.iron, { x: cx - 6.6 + i * 1.1, y: (EAVE + PL) / 2, z: gz, tile: 1, cast: false }))
      }
      for (const ty of [2.25, 3.36]) root.add(box(HW * 2 + 0.4, 0.065, 0.1, M.iron, { x: cx, y: ty, z: gz, tile: 1, cast: false }))
      root.add(box(HW * 2 + 0.4, 0.14, 0.22, M.iron, { x: cx, y: EAVE + 0.05, z: gz, tile: 1, cast: false }))
    }

    // vaulted roof: glass half-cylinder (basis: X→Z, Y→X, Z→Up)
    const basis = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0))
    const vGeo = new THREE.CylinderGeometry(1, 1, 1, 36, 1, true, -Math.PI / 2, Math.PI)
    vGeo.applyMatrix4(basis)
    vGeo.scale(HW * 2 + 0.4, RISE, HD + 0.06)
    vGeo.translate(cx, EAVE, 0)
    const vault = new THREE.Mesh(vGeo, glassVaultMat)
    root.add(vault)

    // iron ribs (9 stations) + ridge + purlins + eaves
    const ribAngles = []
    for (let i = 0; i <= 22; i += 1) {
      const a = (i / 22) * Math.PI
      ribAngles.push([Math.cos(a) * (HD + 0.02), EAVE + Math.sin(a) * RISE])
    }
    for (let s = 0; s <= 8; s += 1) {
      const rx = cx - HW + 0.1 + (s / 8) * (HW * 2 - 0.2)
      const pts = ribAngles.map(([z, y]) => new THREE.Vector3(rx, y, z))
      const curve = new THREE.CatmullRomCurve3(pts)
      const rib = new THREE.Mesh(new THREE.TubeGeometry(curve, 34, 0.05, 6, false), M.iron)
      root.add(rib)
    }
    root.add(cyl(0.06, 0.06, HW * 2 + 0.3, M.iron, { x: cx, y: EAVE + RISE, z: 0, seg: 8, rz: Math.PI / 2, cast: false }))
    for (const a of [Math.PI * 0.25, Math.PI * 0.75]) {
      root.add(cyl(0.035, 0.035, HW * 2 + 0.3, M.iron, { x: cx, y: EAVE + Math.sin(a) * RISE, z: Math.cos(a) * (HD + 0.02), seg: 6, rz: Math.PI / 2, cast: false }))
    }
    for (const ez of [-(HD + 0.02), HD + 0.02]) root.add(cyl(0.045, 0.045, HW * 2 + 0.3, M.iron, { x: cx, y: EAVE, z: ez, seg: 6, rz: Math.PI / 2, cast: false }))

    // night sky backdrop + moon disc + stars beyond the glass
    const skyMat = new THREE.MeshBasicMaterial({ map: T.sky, fog: false, toneMapped: false, color: new THREE.Color(0.62, 0.72, 0.92) })
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(46, 23), skyMat)
    sky.position.set(cx, 8.5, -17)
    root.add(sky)
    state.skyMat = skyMat
    // stars visible through the vault
    {
      const N = 260
      const pos = new Float32Array(N * 3)
      let s = 991
      const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
      for (let i = 0; i < N; i += 1) {
        pos[i * 3] = cx + (rnd() - 0.5) * 34
        pos[i * 3 + 1] = 7.4 + rnd() * 12
        pos[i * 3 + 2] = -16 + rnd() * 22
      }
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const m = new THREE.PointsMaterial({ map: moteTex, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xcfe0ff })
      const stars = new THREE.Points(g, m)
      root.add(stars)
      state.starsMat = m
    }

    // mosaic path from the library door to the study door
    {
      const geo = new THREE.PlaneGeometry(HW * 2 - 0.2, 1.7)
      uvTile(geo, 8, 0.9)
      geo.rotateX(-Math.PI / 2)
      const path = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ map: T.mosaic, roughness: 0.35, clearcoat: 0.4, clearcoatRoughness: 0.25, envMapIntensity: 0.5 }))
      path.position.set(cx, 0.012, 0)
      path.receiveShadow = true
      root.add(path)
    }

    // — Artifact 5: The Solstice Orrery on a stone pedestal —
    const ox = cx - 0.4
    const oz = -1.5
    root.add(pedestal(M, { x: ox, z: oz, h: 1.08, w: 0.56 }))
    const orr = new THREE.Group()
    orr.position.set(ox, 1.78, oz)
    orr.add(cyl(0.17, 0.2, 0.08, M.brass, { y: -0.62, seg: 20 }))
    orr.add(cyl(0.032, 0.045, 0.56, M.brass, { y: -0.34, seg: 12 }))
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), M.sunBead)
    orr.add(sun)
    const ringDefs = [
      { r: 0.46, tilt: [0.42, 0, 0.18], speed: 0.32, planet: 0.046, color: 0x9fb6c9 },
      { r: 0.37, tilt: [-0.3, 0, 0.5], speed: -0.44, planet: 0.04, color: 0xe89b4a },
      { r: 0.28, tilt: [0.2, 0, -0.46], speed: 0.58, planet: 0.034, color: 0x3f8b80 },
      { r: 0.19, tilt: [-0.55, 0, -0.1], speed: -0.72, planet: 0.03, color: 0xc9cdd2 },
    ]
    const rings = []
    ringDefs.forEach((d, i) => {
      const tiltG = new THREE.Group()
      tiltG.rotation.set(d.tilt[0], d.tilt[1], d.tilt[2])
      const spin = new THREE.Group()
      tiltG.add(spin)
      const torus = new THREE.Mesh(new THREE.TorusGeometry(d.r, 0.011, 8, 44), M.brassArt)
      torus.rotation.x = Math.PI / 2
      spin.add(torus)
      const pMat = new THREE.MeshStandardMaterial({ color: d.color, roughness: 0.4, metalness: 0.5, emissive: d.color, emissiveIntensity: 0.35 })
      const planet = new THREE.Mesh(new THREE.SphereGeometry(d.planet, 12, 9), pMat)
      planet.position.set(d.r, 0, 0)
      spin.add(planet)
      // tiny moon for the third ring
      if (i === 2) {
        const moon = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), M.brassArt)
        moon.position.set(d.r + 0.07, 0.02, 0)
        spin.add(moon)
      }
      orr.add(tiltG)
      rings.push({ group: spin, speed: d.speed, phase: i * 1.3 })
    })
    const orrHalo = haloRing(0.64, 0.013, 0xffb35c)
    orrHalo.rotation.x = Math.PI / 2
    orrHalo.position.y = 0.02
    orr.add(orrHalo)
    const orrHalo2 = haloRing(0.58, 0.009, 0xffc070)
    orrHalo2.rotation.x = 1.15
    orr.add(orrHalo2)
    const orrGlow = makeHalo(haloTex, { scale: 1.25, opacity: 0.7 })
    orr.add(orrGlow)
    addLamp({ halo: orrGlow, baseOp: 0.7, phase: 1.9, rate: 1.8, dim: 0.9 })
    orr.add(hitSphere(0.72, 'orrery', 0, 0.02, 0))
    root.add(orr)
    state.orrery = rings
    addArtifact({ id: 'orrery', room: 'conservatory', group: orr, hitR: 0.72, halo: orrHalo, extraHalos: [orrHalo2] })

    // stone birdbath with still water
    {
      const bx = cx + 3.35
      const bz = -2.35
      root.add(box(0.72, 0.14, 0.72, M.stoneSmooth, { x: bx, y: 0.07, z: bz, tile: 1.4 }))
      root.add(cyl(0.18, 0.26, 0.62, M.stoneSmooth, { x: bx, y: 0.45, z: bz, seg: 18 }))
      const basin = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.1, 10, 30), M.stoneSmooth)
      basin.rotation.x = Math.PI / 2
      basin.position.set(bx, 0.84, bz)
      root.add(basin)
      const water = new THREE.Mesh(new THREE.CircleGeometry(0.44, 30), M.water)
      water.rotation.x = -Math.PI / 2
      water.position.set(bx, 0.845, bz)
      root.add(water)
    }

    // planting
    root.add(makePlant({ kind: 'palm', height: 4.35, seed: 3, M, x: cx - 5.15, z: -3.65, potRadius: 0.42, potH: 0.68 }))
    root.add(makePlant({ kind: 'palm', height: 4.55, seed: 5, M, x: cx + 5.05, z: -3.75, potRadius: 0.42, potH: 0.68 }))
    root.add(makePlant({ kind: 'lemon', height: 2.2, seed: 7, M, x: cx + 3.55, z: 0.35, potRadius: 0.38, potH: 0.56 }))
    root.add(makePlant({ kind: 'lemon', height: 2.05, seed: 9, M, x: cx - 4.25, z: 0.95, potRadius: 0.36, potH: 0.54 }))
    root.add(makePlant({ kind: 'fern', height: 1.05, seed: 11, M, x: cx - 5.7, z: -1.35, potRadius: 0.34, potH: 0.5 }))
    root.add(makePlant({ kind: 'fern', height: 1.0, seed: 13, M, x: cx - 2.15, z: -4.2, potRadius: 0.34, potH: 0.5 }))
    root.add(makePlant({ kind: 'fern', height: 0.95, seed: 15, M, x: cx + 2.1, z: 2.25, potRadius: 0.32, potH: 0.48 }))
    root.add(makePlant({ kind: 'fern', height: 1.0, seed: 17, M, x: cx + 5.6, z: 1.45, potRadius: 0.34, potH: 0.5 }))

    // two hanging iron lanterns under the vault (out of the walk' line of sight)
    for (const [lx, lz, sc] of [[cx - 3.1, -1.2, 1.55], [cx + 3.05, -1.2, 1.55]]) {
      const topY = EAVE + RISE * Math.sqrt(Math.max(0.05, 1 - (lz / (HD + 0.02)) ** 2))
      root.add(cyl(0.011, 0.011, Math.max(0.4, topY - 4.12), M.iron, { x: lx, y: (topY + 4.12) / 2, z: lz, seg: 6, cast: false }))
      const lg = new THREE.Group()
      lg.position.set(lx, 3.98, lz)
      lg.scale.setScalar(sc)
      lg.add(cyl(0.02, 0.08, 0.06, M.brass, { y: 0.12, seg: 12, cast: false }))
      for (let i = 0; i < 4; i += 1) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4
        lg.add(box(0.012, 0.19, 0.012, M.brass, { x: Math.cos(a) * 0.07, y: -0.01, z: Math.sin(a) * 0.07, tile: 1, cast: false, receive: false }))
      }
      const coreG = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.18, 12, 1, true), M.lanternGlass)
      coreG.position.y = -0.01
      lg.add(coreG)
      lg.add(cyl(0.075, 0.055, 0.03, M.brass, { y: -0.12, seg: 12, cast: false }))
      const fl = flameMesh(M.lanternFlame, { s: 0.03, tall: 1.7 })
      fl.position.y = -0.02
      lg.add(fl)
      const h = makeHalo(haloTex, { scale: 0.6, opacity: 0.55, color: 0xffc27a })
      h.position.y = -0.01
      lg.add(h)
      root.add(lg)
      addLamp({ halo: h, flame: fl, baseScale: fl.scale.y, baseOp: 0.55, phase: lx, rate: 4.6, dim: 0.55 })
    }
  }

  // ═══════════════════════════════════════════════════════════════════════
  // IV — CARTOGRAPHER'S STUDY (cx = 44.4)
  // ═══════════════════════════════════════════════════════════════════════
  {
    const cx = CENTERS[3]
    const HS = H_STUDY
    // back wall (wood panelling) with arched window at +3.2 (spring 2.9 → crown 3.98)
    const back = archWall({
      width: HW * 2 + 0.4, height: HS, thickness: 0.36,
      opening: { x: -3.2, w: 2.14, spring: 2.9 }, material: M.woodPanel, trimMaterial: M.walnutDark, tile: 4.2,
    })
    back.position.set(cx, 0, -HD - 0.18)
    root.add(back)
    const winMat = new THREE.MeshStandardMaterial({
      map: T.moonWin, emissive: 0xb4cfee, emissiveMap: T.moonWin, emissiveIntensity: 1.0, roughness: 0.2, color: 0x1a2636,
    })
    windowMats.push({ mat: winMat, lantern: 1.15, moon: 2.2 })
    const win = archWindow({ w: 2.0, spring: 1.7, glassMat: winMat, barMat: M.iron, sillMat: M.stoneTrim })
    win.position.set(cx - 3.2, 1.2, -HD - 0.18)
    root.add(win)
    // drapes
    for (const sx of [-1, 1]) {
      for (let k = 0; k < 4; k += 1) {
        root.add(cyl(0.07, 0.075, 3.3, M.drape, { x: cx - 3.2 + sx * (1.1 + k * 0.115), y: 1.85, z: -HD + 0.16, seg: 10 }))
      }
    }
    root.add(box(3.0, 0.26, 0.2, M.drape, { x: cx - 3.2, y: 3.62, z: -HD + 0.16, tile: 1.6 }))
    root.add(cyl(0.028, 0.028, 3.1, M.brass, { x: cx - 3.2, y: 3.8, z: -HD + 0.16, seg: 8, rz: Math.PI / 2, cast: false }))
    for (const sx of [-1, 1]) root.add(new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), M.brass).translateX(cx - 3.2 + sx * 1.58).translateY(3.8).translateZ(-HD + 0.16))

    // ceiling beams
    for (const bz of [-2.5, 0, 2.5]) root.add(box(HW * 2, 0.26, 0.3, M.walnutDark, { x: cx, y: HS - 0.13, z: bz, tile: 1.4, cast: false }))

    // — fireplace on the left of the back wall —
    const fx = cx + 2.45
    const fz = -HD + 0.2
    root.add(box(2.6, 0.09, 0.9, M.stoneTrim, { x: fx, y: 0.045, z: -HD + 0.45, tile: 1.6 }))
    for (const sx of [-1, 1]) {
      root.add(box(0.42, 2.02, 0.36, M.stoneSmooth, { x: fx + sx * 0.9, y: 1.01, z: fz, tile: 1.6 }))
      root.add(box(0.52, 0.14, 0.46, M.stoneTrim, { x: fx + sx * 0.9, y: 0.11, z: fz + 0.02, tile: 1.6 }))
      root.add(box(0.5, 0.1, 0.44, M.stoneTrim, { x: fx + sx * 0.9, y: 1.98, z: fz + 0.02, tile: 1.6 }))
    }
    root.add(box(2.76, 0.2, 0.54, M.walnut, { x: fx, y: 2.16, z: fz + 0.06, tile: 1.6 }))
    root.add(box(2.3, 0.3, 0.36, M.stoneSmooth, { x: fx, y: 2.02, z: fz + 0.02, tile: 1.6 }))
    root.add(box(1.44, 1.96, 0.1, M.stoneDark, { x: fx, y: 0.98, z: -HD + 0.02, tile: 1.6 }))
    root.add(box(1.3, 1.04, 0.06, M.fireDark, { x: fx, y: 0.56, z: -HD + 0.1, tile: 1, cast: false, receive: false }))
    // logs + embers + flames
    root.add(cyl(0.07, 0.07, 0.86, M.walnutDark, { x: fx, y: 0.19, z: -HD + 0.32, seg: 9, rz: Math.PI / 2, ry: 0.12 }))
    root.add(cyl(0.06, 0.06, 0.8, M.walnutDark, { x: fx + 0.05, y: 0.29, z: -HD + 0.26, seg: 9, rz: Math.PI / 2, ry: -0.2 }))
    root.add(cyl(0.055, 0.055, 0.72, M.walnutDark, { x: fx - 0.06, y: 0.28, z: -HD + 0.4, seg: 9, rz: Math.PI / 2, ry: 0.45 }))
    const emberBed = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.34), M.ember)
    emberBed.rotation.x = -Math.PI / 2
    emberBed.position.set(fx, 0.115, -HD + 0.34)
    root.add(emberBed)
    for (const [dx, ss, tt] of [[-0.2, 0.05, 2.2], [0.02, 0.07, 2.7], [0.22, 0.045, 1.9], [-0.05, 0.035, 1.5]]) {
      const fl = flameMesh(M.hearthFlame, { s: ss, tall: tt })
      fl.position.set(fx + dx, 0.24 + ss * tt, -HD + 0.34)
      root.add(fl)
      addLamp({ flame: fl, baseScale: fl.scale.y, phase: fx + dx * 7, rate: 8.5, ember: true })
    }
    const hearthHalo = makeHalo(haloTex, { color: 0xff9a4a, scale: 1.7, opacity: 0.6 })
    hearthHalo.position.set(fx, 0.5, -HD + 0.32)
    root.add(hearthHalo)
    addLamp({ halo: hearthHalo, baseOp: 0.6, phase: 0.3, rate: 7.2, ember: true })

    // mantel candles
    for (const sx of [-0.78, 0.78]) {
      root.add(cyl(0.07, 0.1, 0.05, M.brass, { x: fx + sx, y: 2.29, z: fz + 0.05, seg: 14 }))
      root.add(cyl(0.026, 0.032, 0.22, M.wax, { x: fx + sx, y: 2.43, z: fz + 0.05, seg: 9 }))
      const fl = flameMesh(M.flame, { s: 0.032, tall: 1.8 })
      fl.position.set(fx + sx, 2.57, fz + 0.05)
      root.add(fl)
      const h = makeHalo(haloTex, { scale: 0.58, opacity: 0.85 })
      h.position.set(fx + sx, 2.58, fz + 0.08)
      root.add(h)
      addLamp({ halo: h, flame: fl, baseScale: fl.scale.y, baseOp: 0.85, phase: sx * 2.3, rate: 6.1, dim: 0.2 })
    }
    // portrait above the mantel
    root.add(box(0.94, 0.08, 0.09, M.brassDark, { x: fx, y: 4.12, z: -HD + 0.1, tile: 1, cast: false }))
    root.add(box(0.94, 0.08, 0.09, M.brassDark, { x: fx, y: 2.76, z: -HD + 0.1, tile: 1, cast: false }))
    root.add(box(0.08, 1.44, 0.09, M.brassDark, { x: fx - 0.43, y: 3.44, z: -HD + 0.1, tile: 1, cast: false }))
    root.add(box(0.08, 1.44, 0.09, M.brassDark, { x: fx + 0.43, y: 3.44, z: -HD + 0.1, tile: 1, cast: false }))
    {
      const pMat = new THREE.MeshStandardMaterial({ map: T.portraits[2], roughness: 0.82, emissiveMap: T.portraits[2], emissive: new THREE.Color(0x8a6a48), emissiveIntensity: 0.3 })
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.28), pMat)
      pic.position.set(fx, 3.44, -HD + 0.105)
      root.add(pic)
    }

    // rug
    root.add(rugPlane(4.7, 3.15, M.studyRug, cx + 0.45, -0.75))

    // — map table —
    const tx = cx + 0.5
    const tz = -1.25
    root.add(box(2.66, 0.085, 1.56, M.walnut, { x: tx, y: 0.9, z: tz, tile: 1.6 }))
    root.add(box(2.5, 0.12, 1.4, M.walnutDark, { x: tx, y: 0.81, z: tz, tile: 1.6, cast: false }))
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      root.add(box(0.14, 0.86, 0.14, M.walnutDark, { x: tx + sx * 1.16, y: 0.43, z: tz + sz * 0.62, tile: 1.6 }))
      root.add(box(0.18, 0.06, 0.18, M.brassDark, { x: tx + sx * 1.16, y: 0.03, z: tz + sz * 0.62, tile: 1.4, cast: false }))
    }
    {
      const pgeo = new THREE.PlaneGeometry(2.36, 1.32)
      pgeo.rotateX(-Math.PI / 2)
      const mapMat = new THREE.MeshStandardMaterial({ map: T.map, emissiveMap: T.map, emissive: new THREE.Color(0xf0b468), emissiveIntensity: 0.72, roughness: 0.62, metalness: 0.0 })
      state.mapMat = mapMat
      const map = new THREE.Mesh(pgeo, mapMat)
      map.position.set(tx, 0.946, tz)
      root.add(map)
      const gl = new THREE.Mesh(pgeo, new THREE.MeshPhysicalMaterial({ color: 0xb9d0e2, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.07, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.6, depthWrite: false }))
      gl.position.set(tx, 0.972, tz)
      root.add(gl)
      // brass frame strips
      for (const sz of [-1, 1]) root.add(box(2.46, 0.022, 0.055, M.brass, { x: tx, y: 0.955, z: tz + sz * 0.69, tile: 1, cast: false }))
      for (const sx of [-1, 1]) root.add(box(0.055, 0.022, 1.38, M.brass, { x: tx + sx * 1.21, y: 0.955, z: tz, tile: 1, cast: false }))
    }
    // scrolls + candle + dividers on the table
    root.add(cyl(0.042, 0.042, 0.5, M.paper, { x: tx - 0.95, y: 0.99, z: tz + 0.36, seg: 10, rz: Math.PI / 2, ry: 0.35 }))
    root.add(cyl(0.036, 0.036, 0.44, M.paper, { x: tx - 0.92, y: 0.955, z: tz + 0.52, seg: 10, rz: Math.PI / 2, ry: -0.2 }))
    {
      const cxp = tx - 0.72
      const czp = tz - 0.36
      root.add(cyl(0.08, 0.11, 0.03, M.brass, { x: cxp, y: 1.0, z: czp, seg: 14 }))
      root.add(cyl(0.026, 0.03, 0.2, M.wax, { x: cxp, y: 1.115, z: czp, seg: 9 }))
      const fl = flameMesh(M.flame, { s: 0.032, tall: 1.8 })
      fl.position.set(cxp, 1.25, czp)
      root.add(fl)
      const h = makeHalo(haloTex, { scale: 0.56, opacity: 0.85 })
      h.position.set(cxp, 1.26, czp)
      root.add(h)
      addLamp({ halo: h, flame: fl, baseScale: fl.scale.y, baseOp: 0.85, phase: 1.1, rate: 6.0, dim: 0.2 })
    }

    // — Artifact 6: The Cartographer's Sextant —
    const sext = new THREE.Group()
    sext.position.set(tx + 0.7, 1.1, tz + 0.08)
    sext.rotation.set(-0.25, -0.35, 0)
    const sInner = new THREE.Group()
    sext.add(sInner)
    // arc frame (60° sector)
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.022, 8, 30, 1.25), M.brassArt)
    arc.rotation.z = Math.PI / 2 - 0.625
    sInner.add(arc)
    // frame arms from apex (0, 0.2) down to arc ends
    for (const sx of [-1, 1]) {
      const a = sx * 0.625
      const ex = sx * Math.sin(0.625) * 0.25
      const ey = 0.2 - Math.cos(0.625) * 0.25
      const arm = box(0.026, Math.hypot(ex, 0.2 - ey), 0.022, M.brassArt, { x: ex / 2, y: (0.2 + ey) / 2, tile: 1, cast: false, receive: false })
      arm.rotation.z = Math.atan2(-ex, 0.2 - ey) * -1
      sInner.add(arm)
    }
    // index arm
    const idxArm = box(0.024, 0.26, 0.02, M.brassArt, { x: 0.035, y: 0.08, tile: 1, cast: false, receive: false })
    idxArm.rotation.z = 0.32
    sInner.add(idxArm)
    // apex pivot + mirrors + telescope + handle
    sInner.add(cyl(0.034, 0.034, 0.04, M.brassDark, { y: 0.2, rx: Math.PI / 2, seg: 12, cast: false }))
    sInner.add(box(0.075, 0.075, 0.03, M.brassDark, { x: -0.06, y: 0.195, z: 0.015, tile: 1, cast: false, receive: false }))
    sInner.add(box(0.06, 0.06, 0.03, M.brassDark, { x: 0.075, y: 0.015, z: 0.015, tile: 1, cast: false, receive: false }))
    const scope = cyl(0.02, 0.024, 0.22, M.brassArt, { x: 0.16, y: 0.15, z: 0.02, seg: 10, rz: Math.PI / 2 - 0.35, cast: false })
    sInner.add(scope)
    sInner.add(box(0.05, 0.12, 0.04, M.walnutDark, { y: -0.13, tile: 1, cast: false }))
    const sextHalo = haloRing(0.33, 0.01, 0xffb35c)
    sextHalo.position.set(0.02, 0.02, 0.03)
    sext.add(sextHalo)
    sext.add(hitSphere(0.48, 'sextant', 0, 0.02, 0))
    sext.scale.setScalar(1.15)
    addArtifact({ id: 'sextant', room: 'study', group: sext, hitR: 0.48, halo: sextHalo })

    // wing chair facing the map table
    root.add(wingChair(M, M.velvetRed, { x: cx + 3.05, z: 0.1, rotY: Math.atan2(tx - (cx + 3.05), tz - 0.1) }))

    // bookcases: right wall (2) + left wall (1, clear of the arch)
    addBookcase(root, { x: cx + HW - 0.02, z: -2.95, rotY: -Math.PI / 2, width: 2.4, height: 4.5, depth: 0.42, books, M, seed: 41 })
    addBookcase(root, { x: cx + HW - 0.02, z: 1.35, rotY: -Math.PI / 2, width: 2.4, height: 4.5, depth: 0.42, books, M, seed: 42 })
    addBookcase(root, { x: cx - HW + 0.02, z: -3.3, rotY: Math.PI / 2, width: 2.3, height: 4.5, depth: 0.42, books, M, seed: 43 })
    // globe beside the drapes
    root.add(makeGlobe(M, T.globe, { x: cx - 5.6, z: -3.95, rotY: 2.1 }))

    // sconces: one right of the fireplace, one on the right wall near the door
    addSconce(cx - 0.45, 2.75, -4.98, 0, 1.12)
    addSconce(cx + HW - 0.02, 2.75, 3.35, -Math.PI / 2, 1.12)

    // fire embers (Points rising in the firebox)
    {
      const N = 26
      const pos = new Float32Array(N * 3)
      const seeds = []
      let s = 4471
      const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
      for (let i = 0; i < N; i += 1) {
        seeds.push({ x: fx + (rnd() - 0.5) * 0.7, z: -HD + 0.36 + (rnd() - 0.5) * 0.16, off: rnd(), speed: 0.25 + rnd() * 0.35, sway: rnd() * 6 })
        pos[i * 3] = seeds[i].x; pos[i * 3 + 1] = 0.3; pos[i * 3 + 2] = seeds[i].z
      }
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const m = new THREE.PointsMaterial({ map: moteTex, color: 0xffa050, size: 0.055, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
      const pts = new THREE.Points(g, m)
      pts.frustumCulled = false
      root.add(pts)
      state.embers = { points: pts, seeds, fx }
    }
  }

  // ═══════════════════════════════════════════════════════════════════════
  // Books (single InstancedMesh) + dust motes + shared mode hooks
  // ═══════════════════════════════════════════════════════════════════════
  const bookMesh = buildBooks(books)
  root.add(bookMesh)

  // volumetric dust motes across the whole enfilade
  const dust = (() => {
    const N = 560
    const pos = new Float32Array(N * 3)
    const seed = new Float32Array(N)
    const size = new Float32Array(N)
    let s = 1789
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
    for (let i = 0; i < N; i += 1) {
      const room = Math.floor(rnd() * 4)
      const cx = CENTERS[room]
      pos[i * 3] = cx + (rnd() - 0.5) * 13.4
      pos[i * 3 + 1] = 0.35 + rnd() * 5.0
      pos[i * 3 + 2] = -4.6 + rnd() * 9.2
      seed[i] = rnd()
      size[i] = 0.6 + rnd() * 1.4
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(1.0, 0.78, 0.52) },
        uOpacity: { value: 0.6 },
        uPixelRatio: { value: 1 },
      },
      vertexShader: /* glsl */`
        attribute float aSeed;
        attribute float aSize;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vTw;
        void main() {
          vec3 p = position;
          p.x += sin(uTime * 0.11 + aSeed * 43.0) * 0.55;
          p.y += sin(uTime * 0.07 + aSeed * 29.0) * 0.3 + mod(uTime * 0.02 * (0.4 + aSeed) + aSeed * 5.0, 1.0) * 0.25;
          p.z += cos(uTime * 0.09 + aSeed * 61.0) * 0.45;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * 22.0 * uPixelRatio / max(1.0, -mv.z), 1.0, 14.0);
          vTw = 0.55 + 0.45 * sin(uTime * (0.6 + aSeed * 1.4) + aSeed * 90.0);
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vTw;
        void main() {
          vec2 q = gl_PointCoord - 0.5;
          float d = length(q);
          float a = smoothstep(0.5, 0.02, d);
          gl_FragColor = vec4(uColor * (0.6 + 0.8 * vTw), a * a * uOpacity * vTw);
        }`,
    })
    const pts = new THREE.Points(geo, mat)
    pts.frustumCulled = false
    pts.renderOrder = 5
    return pts
  })()
  root.add(dust)

  // Mode hooks — called by the engine with 'lantern' | 'moonlit'
  function applyMode(mode) {
    const moon = mode === 'moonlit'
    for (const w of windowMats) w.mat.emissiveIntensity = moon ? w.moon : w.lantern
    for (const g of glassMats) g.mat.opacity = moon ? g.moon : g.lantern
    for (const b of beamMats) b.mat.opacity = moon ? b.moon : b.lantern
    if (state.mapMat) state.mapMat.emissiveIntensity = moon ? 0.4 : 0.72
    if (state.skyMat) state.skyMat.color.setRGB(...(moon ? [1.2, 1.45, 1.95] : [0.6, 0.7, 0.9]))
    if (state.starsMat) state.starsMat.opacity = moon ? 0.95 : 0.55
    // lamplight colour: warm candle → cold moon-charged
    M.flame.color.setRGB(...(moon ? [0.5, 0.22, 0.08] : [2.7, 1.72, 0.74]))
    M.bulb.color.setRGB(...(moon ? [0.72, 0.92, 1.35] : [2.25, 1.46, 0.66]))
    M.lanternGlass.emissiveIntensity = moon ? 0.35 : 0.6
    M.lanternGlass.color.set(moon ? 0xcfe4ff : 0xffc98a)
    // halo dimming
    for (const l of lamps) {
      if (l.ember || !l.halo) continue
      l.halo.material.opacity = l.baseOp * (moon ? l.dim ?? 0.22 : 1)
      if (l.halo.material.color) {
        if (moon) l.halo.material.color.setRGB(0.62, 0.78, 1.0)
        else l.halo.material.color.setRGB(1.0, 0.69, 0.4)
      }
    }
  }

  return {
    root, artifacts, lamps, books: books.length, dust, state, applyMode,
    windowMats, glassMats, beamMats,
  }
}

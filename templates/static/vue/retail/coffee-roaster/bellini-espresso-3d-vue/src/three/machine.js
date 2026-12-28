// Bellini Brass — sculpted procedural 3D dual-boiler espresso machine.
// Everything is built from primitives, lathes and tubes at runtime: no model files.
//
//   baseGroup     feet, gunmetal plinth, drip tray recess, satin steel grate
//   bodyShell     rounded brushed/coated case (turns to glass in the cutaway)
//   beltGroup     trim belt line that traces the case footprint
//   topGroup      top slab, cup-warmer tray, steel rail, two porcelain demitasse cups
//   fasciaGroup   front fascia slab, BELLINI badge, twin brass gauges, PID readout,
//                 valve knobs, brew light bar, E61 group head + portafilter + wood handle
//   wandRight     steam wand (the steam plume origin)
//   wandLeft      hot-water spout
//   internals     brew boiler, steam boiler, PID board, rotary pump, copper lines, labels
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { makeDialTexture, makeBadgeTexture, makePidTexture, makeLabelTexture } from './textures.js'

const V = (x, y, z) => new THREE.Vector3(x, y, z)

function rbox(parent, w, h, d, r, mat, x, y, z, opts = {}) {
  const geo = new RoundedBoxGeometry(w, h, d, opts.seg || 4, Math.min(r, Math.min(w, h, d) * 0.49))
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  if (opts.rot) m.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2])
  m.castShadow = opts.cast !== false
  m.receiveShadow = opts.receive !== false
  parent.add(m)
  return m
}

function cyl(parent, rt, rb, h, mat, x, y, z, opts = {}) {
  const geo = new THREE.CylinderGeometry(rt, rb, h, opts.seg || 40, 1, !!opts.open)
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  if (opts.rot) m.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2])
  m.castShadow = opts.cast !== false
  m.receiveShadow = opts.receive !== false
  parent.add(m)
  return m
}

function ball(parent, r, mat, x, y, z, opts = {}) {
  const geo = new THREE.SphereGeometry(r, opts.seg || 24, opts.rings || 16)
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  m.castShadow = opts.cast !== false
  parent.add(m)
  return m
}

function rod(parent, a, b, r, mat, opts = {}) {
  const dir = new THREE.Vector3().subVectors(b, a)
  const len = dir.length()
  const geo = new THREE.CylinderGeometry(opts.r2 !== undefined ? opts.r2 : r, r, len, opts.seg || 18, 1, false)
  const m = new THREE.Mesh(geo, mat)
  m.position.copy(a).addScaledVector(dir, 0.5)
  m.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().normalize())
  m.castShadow = opts.cast !== false
  m.receiveShadow = opts.receive !== false
  parent.add(m)
  return m
}

function pipe(parent, pts, r, mat, seg = 48, radial = 12) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => V(p[0], p[1], p[2])))
  const geo = new THREE.TubeGeometry(curve, seg, r, radial, false)
  const m = new THREE.Mesh(geo, mat)
  m.castShadow = false
  parent.add(m)
  return m
}

// Lathe boiler shell: bottom dome → straight wall → top dome. Origin at the bottom centre.
function latheBoiler(radius, height, capH = radius * 0.42) {
  const pts = [new THREE.Vector2(0.0001, 0)]
  for (let i = 1; i <= 8; i += 1) {
    const t = (i / 8) * (Math.PI / 2)
    pts.push(new THREE.Vector2(Math.sin(t) * radius, capH * (1 - Math.cos(t))))
  }
  pts.push(new THREE.Vector2(radius, height - capH))
  for (let i = 1; i <= 8; i += 1) {
    const t = (i / 8) * (Math.PI / 2)
    pts.push(new THREE.Vector2(Math.cos(t) * radius, height - capH + Math.sin(t) * capH))
  }
  pts.push(new THREE.Vector2(0.0001, height))
  return new THREE.LatheGeometry(pts, 56)
}

export function buildEspressoMachine({ textures, finish, wood, trim }) {
  const group = new THREE.Group()

  /* ============================================================
     Materials
     ============================================================ */
  const mats = {
    finish: new THREE.MeshPhysicalMaterial({
      color: 0xbcc3ca, metalness: 1.0, roughness: 0.34, clearcoat: 0, clearcoatRoughness: 0.4,
      normalMap: textures.brushedNormal, roughnessMap: textures.brushedRough,
      normalScale: new THREE.Vector2(0.5, 0.5), envMapIntensity: 1.0,
    }),
    bodyShell: new THREE.MeshPhysicalMaterial({
      color: 0xbcc3ca, metalness: 1.0, roughness: 0.34, clearcoat: 0, clearcoatRoughness: 0.4,
      normalMap: textures.brushedNormal, roughnessMap: textures.brushedRough,
      normalScale: new THREE.Vector2(0.5, 0.5), envMapIntensity: 1.0,
      transparent: true, opacity: 1, depthWrite: true,
    }),
    fasciaShell: new THREE.MeshPhysicalMaterial({
      color: 0xbcc3ca, metalness: 1.0, roughness: 0.34, clearcoat: 0, clearcoatRoughness: 0.4,
      normalMap: textures.brushedNormal, roughnessMap: textures.brushedRough,
      normalScale: new THREE.Vector2(0.5, 0.5), envMapIntensity: 1.0,
      transparent: true, opacity: 1, depthWrite: true,
    }),
    trim: new THREE.MeshPhysicalMaterial({ color: 0xc89b54, metalness: 1.0, roughness: 0.26, clearcoat: 0.08, clearcoatRoughness: 0.3, envMapIntensity: 1.12 }),
    wood: new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: textures.woodMap.walnut, metalness: 0.0, roughness: 0.55, clearcoat: 0.34, clearcoatRoughness: 0.34, envMapIntensity: 0.7 }),
    steel: new THREE.MeshPhysicalMaterial({ color: 0xd6dbe0, metalness: 1.0, roughness: 0.17, clearcoat: 0.0, envMapIntensity: 1.15 }),
    steelSatin: new THREE.MeshPhysicalMaterial({ color: 0xb6bdc5, metalness: 1.0, roughness: 0.33, clearcoat: 0.0, envMapIntensity: 1.0 }),
    gunmetal: new THREE.MeshStandardMaterial({ color: 0x2c323b, metalness: 0.85, roughness: 0.42, envMapIntensity: 0.9 }),
    trayDark: new THREE.MeshStandardMaterial({ color: 0x0e1115, metalness: 0.55, roughness: 0.28, envMapIntensity: 0.7 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x14171b, metalness: 0.0, roughness: 0.86, envMapIntensity: 0.4 }),
    porcelain: new THREE.MeshPhysicalMaterial({ color: 0xe9ede9, metalness: 0.0, roughness: 0.15, clearcoat: 0.75, clearcoatRoughness: 0.1, envMapIntensity: 0.95 }),
    coffee: new THREE.MeshPhysicalMaterial({ color: 0x3a2416, metalness: 0.0, roughness: 0.14, clearcoat: 0.6, clearcoatRoughness: 0.08, envMapIntensity: 0.8 }),
    copper: new THREE.MeshPhysicalMaterial({ color: 0xc87c49, metalness: 1.0, roughness: 0.28, clearcoat: 0.0, envMapIntensity: 1.05 }),
    copperDark: new THREE.MeshPhysicalMaterial({ color: 0x9c5c36, metalness: 1.0, roughness: 0.36, envMapIntensity: 0.95 }),
    pcb: new THREE.MeshStandardMaterial({ color: 0x1c493b, metalness: 0.15, roughness: 0.46, envMapIntensity: 0.7 }),
    chip: new THREE.MeshStandardMaterial({ color: 0x101317, metalness: 0.3, roughness: 0.42, envMapIntensity: 0.6 }),
    cap: new THREE.MeshStandardMaterial({ color: 0x8e8462, metalness: 0.6, roughness: 0.4, envMapIntensity: 0.7 }),
    brassFit: new THREE.MeshStandardMaterial({ color: 0xc89b54, metalness: 1.0, roughness: 0.3, envMapIntensity: 1.0 }),
    motor: new THREE.MeshStandardMaterial({ color: 0x3b424c, metalness: 0.8, roughness: 0.44, envMapIntensity: 0.8 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xcfe0ea, transparent: true, opacity: 0.18, roughness: 0.05, metalness: 0.0, clearcoat: 1.0, depthWrite: false, envMapIntensity: 1.4 }),
    led: new THREE.MeshBasicMaterial({ color: 0x9af5d2 }),
    ledWarm: new THREE.MeshBasicMaterial({ color: 0xffdca8 }),
    pid: new THREE.MeshBasicMaterial({ map: null }),
    badge: new THREE.MeshBasicMaterial({ map: null, transparent: true, depthWrite: false }),
    dialBrew: new THREE.MeshBasicMaterial({ map: null }),
    dialSteam: new THREE.MeshBasicMaterial({ map: null }),
    needle: new THREE.MeshStandardMaterial({ color: 0x15181d, metalness: 0.55, roughness: 0.38, envMapIntensity: 0.8 }),
    pcbLed: new THREE.MeshBasicMaterial({ color: 0x6ef7c4 }),
    pcbLedAmber: new THREE.MeshBasicMaterial({ color: 0xffb454 }),
  }
  mats.pid.map = makePidTexture()
  mats.badge.map = makeBadgeTexture()
  mats.dialBrew.map = makeDialTexture('brew')
  mats.dialSteam.map = makeDialTexture('steam')

  /* ============================================================
     Base: feet, plinth, drip tray
     ============================================================ */
  const baseGroup = new THREE.Group()
  group.add(baseGroup)
  for (const x of [-1.42, 1.42]) {
    for (const z of [-1.62, 1.86]) {
      cyl(baseGroup, 0.14, 0.15, 0.1, mats.rubber, x, 0.05, z, { seg: 24 })
    }
  }
  rbox(baseGroup, 3.56, 0.42, 4.2, 0.07, mats.gunmetal, 0, 0.3, 0.13, { seg: 4 })
  // drip tray well
  rbox(baseGroup, 2.92, 0.03, 1.64, 0.01, mats.trayDark, 0, 0.518, 1.26, { cast: false })
  // tray frame
  rbox(baseGroup, 0.06, 0.06, 1.68, 0.02, mats.steelSatin, -1.46, 0.56, 1.26)
  rbox(baseGroup, 0.06, 0.06, 1.68, 0.02, mats.steelSatin, 1.46, 0.56, 1.26)
  rbox(baseGroup, 2.98, 0.06, 0.06, 0.02, mats.steelSatin, 0, 0.56, 0.44)
  rbox(baseGroup, 2.98, 0.06, 0.06, 0.02, mats.steelSatin, 0, 0.56, 2.08)
  // grate slats (front-to-back) and two cross bars
  for (let i = 0; i < 19; i += 1) {
    const x = -1.26 + i * 0.14
    rbox(baseGroup, 0.066, 0.036, 1.54, 0.014, mats.steelSatin, x, 0.556, 1.26, { seg: 2 })
  }
  rbox(baseGroup, 2.62, 0.018, 0.05, 0.006, mats.darkBar || mats.steelSatin, 0, 0.535, 0.92, { seg: 2, cast: false })
  rbox(baseGroup, 2.62, 0.018, 0.05, 0.006, mats.steelSatin, 0, 0.535, 1.6, { seg: 2, cast: false })

  /* ============================================================
     Body shell (ghosted in the cutaway) + trim belt
     ============================================================ */
  const bodyShell = rbox(group, 3.2, 2.92, 3.0, 0.16, mats.bodyShell, 0, 1.97, -0.25, { seg: 6 })

  const beltGroup = new THREE.Group()
  group.add(beltGroup)
  rbox(beltGroup, 2.96, 0.05, 0.04, 0.016, mats.trim, 0, 0.735, 1.302, { seg: 2 })
  rbox(beltGroup, 0.04, 0.05, 3.04, 0.016, mats.trim, -1.6, 0.735, -0.25, { seg: 2 })
  rbox(beltGroup, 0.04, 0.05, 3.04, 0.016, mats.trim, 1.6, 0.735, -0.25, { seg: 2 })
  rbox(beltGroup, 2.96, 0.05, 0.04, 0.016, mats.trim, 0, 0.735, -1.752, { seg: 2 })

  /* ============================================================
     Top group: slab, warmer tray, rail, two cups
     ============================================================ */
  const topGroup = new THREE.Group()
  group.add(topGroup)
  rbox(topGroup, 3.34, 0.12, 3.14, 0.055, mats.finish, 0, 3.45, -0.25, { seg: 4 })
  rbox(topGroup, 2.86, 0.022, 2.42, 0.008, mats.trayDark, 0, 3.512, -0.42, { seg: 2, cast: false })

  // cup rail — a rounded-rectangle tube loop on four posts
  const railY = 3.965
  const rx = 1.47
  const rz0 = -1.64
  const rz1 = 0.42
  const rc = 0.17
  const railPts = [
    [-rx + rc, railY, rz1], [rx - rc, railY, rz1], [rx, railY, rz1 - rc], [rx, railY, rz0 + rc],
    [rx - rc, railY, rz0], [-rx + rc, railY, rz0], [-rx, railY, rz0 + rc], [-rx, railY, rz1 - rc],
  ].map((p) => V(p[0], p[1], p[2]))
  const railCurve = new THREE.CatmullRomCurve3(railPts, true, 'catmullrom', 0.5)
  const railMesh = new THREE.Mesh(new THREE.TubeGeometry(railCurve, 160, 0.04, 12, true), mats.steel)
  railMesh.castShadow = true
  topGroup.add(railMesh)
  for (const x of [-rx, rx]) {
    for (const z of [rz0 + rc * 0.78, rz1 - rc * 0.78]) {
      cyl(topGroup, 0.034, 0.034, 0.43, mats.steel, x, 3.73, z, { seg: 16 })
    }
  }

  // demitasse cup: saucer + cup + handle + coffee
  function makeCup(porcelain, coffee) {
    const g = new THREE.Group()
    const saucerPts = [
      [0.0001, 0], [0.2, 0], [0.3, 0.022], [0.345, 0.048], [0.35, 0.062], [0.326, 0.07],
      [0.2, 0.05], [0.11, 0.036], [0.0001, 0.034],
    ].map((p) => new THREE.Vector2(p[0], p[1]))
    const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerPts, 40), porcelain)
    saucer.castShadow = true
    saucer.receiveShadow = true
    g.add(saucer)
    const cupPts = [
      [0.0001, 0], [0.1, 0], [0.132, 0.022], [0.19, 0.2], [0.238, 0.3], [0.252, 0.322],
      [0.24, 0.33], [0.222, 0.305], [0.176, 0.2], [0.118, 0.062], [0.0001, 0.052],
    ].map((p) => new THREE.Vector2(p[0], p[1]))
    const cup = new THREE.Mesh(new THREE.LatheGeometry(cupPts, 40), porcelain)
    cup.position.y = 0.045
    cup.castShadow = true
    cup.receiveShadow = true
    g.add(cup)
    // handle
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.021, 10, 26, Math.PI * 0.82), porcelain)
    handle.position.set(0.2, 0.2, 0)
    handle.rotation.set(0, 0, -Math.PI * 0.41)
    handle.castShadow = true
    g.add(handle)
    // coffee surface
    const surf = new THREE.Mesh(new THREE.CircleGeometry(0.196, 36), coffee)
    surf.rotation.x = -Math.PI / 2
    surf.position.y = 0.045 + 0.262
    g.add(surf)
    // crema ring
    const crema = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.196, 36), new THREE.MeshBasicMaterial({ color: 0xb07c4a }))
    crema.rotation.x = -Math.PI / 2
    crema.position.y = 0.045 + 0.263
    g.add(crema)
    return g
  }
  const cupA = makeCup(mats.porcelain, mats.coffee)
  cupA.position.set(-0.74, 3.524, -0.42)
  cupA.rotation.y = 0.62
  topGroup.add(cupA)
  const cupB = makeCup(mats.porcelain, mats.coffee)
  cupB.position.set(0.6, 3.524, -0.78)
  cupB.rotation.y = -0.85
  topGroup.add(cupB)

  /* ============================================================
     Fascia group: front panel, badge, gauges, PID, knobs, group head
     ============================================================ */
  const fascia = new THREE.Group()
  group.add(fascia)
  // fascia slab: front face at z = 1.305
  const fasciaSlab = rbox(fascia, 2.94, 2.68, 0.12, 0.05, mats.fasciaShell, 0, 2.0, 1.245, { seg: 4 })

  // badge
  const badge = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.264), mats.badge)
  badge.position.set(0, 3.215, 1.312)
  fascia.add(badge)

  // twin pressure gauges
  function makeGauge(kind, gx, gy) {
    const g = new THREE.Group()
    g.position.set(gx, gy, 1.305)
    // housing ring
    const housing = cyl(g, 0.35, 0.35, 0.1, mats.trim, 0, 0, 0.045, { rot: [Math.PI / 2, 0, 0], seg: 56 })
    housing.castShadow = true
    // dial face
    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.305, 64), kind === 'brew' ? mats.dialBrew : mats.dialSteam)
    dial.position.set(0, 0, 0.0965)
    g.add(dial)
    // bezel
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.325, 0.036, 16, 64), mats.trim)
    bezel.position.set(0, 0, 0.1)
    bezel.castShadow = true
    g.add(bezel)
    // needle (pivot at centre, points up at rotation 0)
    const needle = new THREE.Group()
    needle.position.set(0, 0, 0.102)
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.25, 0.006), mats.needle)
    blade.geometry.translate(0, 0.092, 0)
    needle.add(blade)
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.07, 0.006), mats.needle)
    tail.geometry.translate(0, -0.03, 0)
    needle.add(tail)
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.016, 24), mats.trim)
    hub.rotation.x = Math.PI / 2
    hub.position.set(0, 0, 0.008)
    needle.add(hub)
    g.add(needle)
    // glass
    const glass = new THREE.Mesh(new THREE.CircleGeometry(0.31, 48), mats.glass)
    glass.position.set(0, 0, 0.108)
    g.add(glass)
    fascia.add(g)
    return { group: g, needle }
  }
  const gaugeBrew = makeGauge('brew', -0.64, 2.76)
  const gaugeSteam = makeGauge('steam', 0.64, 2.76)

  // PID readout (lower right of the fascia, clear of the portafilter from the hero angle)
  const pid = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.1875), mats.pid)
  pid.position.set(0.86, 1.3, 1.311)
  fascia.add(pid)
  // power rocker + emerald pilot dot (lower left)
  rbox(fascia, 0.3, 0.36, 0.05, 0.02, mats.steelSatin, -0.9, 1.3, 1.318, { seg: 2 })
  rbox(fascia, 0.13, 0.22, 0.05, 0.018, mats.needle, -0.9, 1.315, 1.335, { seg: 2, rot: [0.14, 0, 0] })
  const pilot = new THREE.Mesh(new THREE.CircleGeometry(0.03, 20), mats.led)
  pilot.position.set(-0.9, 1.51, 1.314)
  fascia.add(pilot)

  // valve knobs (trim material)
  function makeKnob(kx, ky) {
    const k = new THREE.Group()
    k.position.set(kx, ky, 1.305)
    const base = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.024, 12, 40), mats.trim)
    base.position.set(0, 0, 0.012)
    k.add(base)
    const body = cyl(k, 0.165, 0.175, 0.15, mats.trim, 0, 0, 0.085, { rot: [Math.PI / 2, 0, 0], seg: 48 })
    body.castShadow = true
    // knurled cap
    const capD = cyl(k, 0.1, 0.11, 0.035, mats.trim, 0, 0, 0.172, { rot: [Math.PI / 2, 0, 0], seg: 32 })
    capD.castShadow = true
    // indicator notch
    const notch = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.095, 0.02), mats.needle)
    notch.position.set(0, 0.085, 0.176)
    k.add(notch)
    fascia.add(k)
    return k
  }
  const knobSteam = makeKnob(1.03, 2.12)
  const knobWater = makeKnob(-1.03, 2.12)
  knobSteam.rotation.z = 0.34
  knobWater.rotation.z = -0.28

  // brew light bar under the fascia bottom edge
  rbox(fascia, 1.86, 0.036, 0.03, 0.012, mats.ledWarm, 0, 0.705, 1.316, { seg: 2, cast: false, receive: false })

  /* ---------- E61 group head, portafilter, wood handle, brew paddle ---------- */
  const groupHead = new THREE.Group()
  fascia.add(groupHead)
  // group block that meets the fascia
  rbox(groupHead, 0.84, 0.92, 0.4, 0.1, mats.steel, 0, 2.06, 1.44, { seg: 4 })
  // E61 horizontal dome (axis z)
  const dome = cyl(groupHead, 0.43, 0.43, 0.5, mats.steel, 0, 2.1, 1.56, { rot: [Math.PI / 2, 0, 0], seg: 56 })
  dome.scale.z = 1
  // front cap ring + hex pre-infusion nut
  const domeRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.03, 14, 56), mats.steel)
  domeRing.position.set(0, 2.1, 1.812)
  groupHead.add(domeRing)
  const hexNut = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 6), mats.steel)
  hexNut.rotation.x = Math.PI / 2
  hexNut.position.set(0, 2.1, 1.83)
  hexNut.castShadow = true
  groupHead.add(hexNut)
  const hexBolt = cyl(groupHead, 0.055, 0.055, 0.08, mats.steel, 0, 2.1, 1.895, { rot: [Math.PI / 2, 0, 0], seg: 20 })
  hexBolt.castShadow = true

  // throat + bayonet ring
  cyl(groupHead, 0.3, 0.3, 0.42, mats.steel, 0, 1.72, 1.56, { seg: 48 })
  const bayonet = new THREE.Mesh(new THREE.TorusGeometry(0.305, 0.034, 12, 56), mats.steel)
  bayonet.rotation.x = Math.PI / 2
  bayonet.position.set(0, 1.51, 1.56)
  groupHead.add(bayonet)

  // portafilter assembly — rotated about the group axis so the handle sweeps to the front-left
  const portafilter = new THREE.Group()
  portafilter.position.set(0, 0, 1.56)
  portafilter.rotation.y = -0.52
  groupHead.add(portafilter)
  const basket = cyl(portafilter, 0.3, 0.29, 0.26, mats.steel, 0, 1.38, 0, { seg: 56 })
  basket.castShadow = true
  const basketLip = new THREE.Mesh(new THREE.TorusGeometry(0.296, 0.022, 12, 56), mats.steel)
  basketLip.rotation.x = Math.PI / 2
  basketLip.position.set(0, 1.5, 0)
  portafilter.add(basketLip)
  // spout boss + twin spouts
  cyl(portafilter, 0.115, 0.13, 0.1, mats.steel, 0, 1.2, 0, { seg: 28 }).castShadow = true
  rod(portafilter, V(-0.04, 1.16, 0), V(-0.1, 1.03, 0.01), 0.032, mats.steel, { r2: 0.026, seg: 14 })
  rod(portafilter, V(0.04, 1.16, 0), V(0.1, 1.03, 0.01), 0.032, mats.steel, { r2: 0.026, seg: 14 })
  // handle ferrule + steel collar
  cyl(portafilter, 0.085, 0.095, 0.2, mats.steel, 0, 1.4, 0.34, { rot: [Math.PI / 2, 0, 0], seg: 28 })
  cyl(portafilter, 0.108, 0.108, 0.07, mats.steel, 0, 1.4, 0.455, { rot: [Math.PI / 2, 0, 0], seg: 32 })
  // wood handle (lathe, tapered and rounded, pointing +Z)
  const handlePts = [
    [0.0001, 0], [0.088, 0], [0.108, 0.05], [0.122, 0.34], [0.117, 0.66], [0.1, 0.9], [0.066, 1.0], [0.0001, 1.025],
  ].map((p) => new THREE.Vector2(p[0], p[1]))
  const handle = new THREE.Mesh(new THREE.LatheGeometry(handlePts, 40), mats.wood)
  handle.rotation.x = Math.PI / 2 // lathe +Y → +Z
  handle.position.set(0, 1.4, 0.47)
  handle.castShadow = true
  portafilter.add(handle)

  // brew paddle (wood) on a chrome hub at the right front of the group dome
  const hub = cyl(groupHead, 0.075, 0.075, 0.18, mats.steel, 0.46, 2.34, 1.87, { rot: [Math.PI / 2, 0, 0], seg: 24 })
  hub.castShadow = true
  const paddle = rbox(groupHead, 0.15, 0.72, 0.075, 0.045, mats.wood, 0.56, 2.0, 1.9, { seg: 4, rot: [0, 0, 0.22] })

  /* ============================================================
     Wands
     ============================================================ */
  const wandRight = new THREE.Group()
  group.add(wandRight)
  ball(wandRight, 0.115, mats.steel, 1.585, 2.52, 0.82)
  pipe(wandRight, [
    [1.56, 2.52, 0.82], [1.93, 2.53, 1.02], [2.24, 2.18, 1.3], [2.34, 1.6, 1.55], [2.26, 1.0, 1.74], [2.16, 0.78, 1.82],
  ], 0.055, mats.steel, 64, 14).castShadow = true
  // rubber grip on the upper run
  rod(wandRight, V(1.9, 2.52, 1.0), V(2.23, 2.22, 1.26), 0.078, mats.rubber, { seg: 20 }).castShadow = true
  // tip
  const tip = new THREE.Group()
  tip.position.set(2.16, 0.76, 1.82)
  const tipCone = cyl(tip, 0.04, 0.056, 0.14, mats.steel, 0, 0, 0, { seg: 20 })
  tipCone.castShadow = true
  cyl(tip, 0.026, 0.03, 0.03, mats.trayDark, 0, -0.075, 0, { seg: 16 })
  wandRight.add(tip)
  const wandTip = new THREE.Object3D()
  wandTip.position.set(0, -0.085, 0)
  tip.add(wandTip)

  const wandLeft = new THREE.Group()
  group.add(wandLeft)
  ball(wandLeft, 0.1, mats.steel, -1.585, 2.5, 0.82)
  pipe(wandLeft, [
    [-1.56, 2.5, 0.82], [-1.82, 2.46, 0.98], [-1.99, 2.05, 1.25], [-2.0, 1.62, 1.42], [-1.96, 1.44, 1.46],
  ], 0.045, mats.steel, 48, 12).castShadow = true
  ball(wandLeft, 0.05, mats.steel, -1.96, 1.42, 1.46)

  /* ============================================================
     Internals: dual copper boilers, PID board, rotary pump, copper lines
     ============================================================ */
  const internals = new THREE.Group()
  group.add(internals)

  // brew boiler — 0.8 L copper
  const brewBoiler = new THREE.Group()
  brewBoiler.position.set(-0.7, 1.42, -0.05)
  internals.add(brewBoiler)
  const brewShell = new THREE.Mesh(latheBoiler(0.4, 1.05, 0.17), mats.copper)
  brewBoiler.add(brewShell)
  const brewBand = new THREE.Mesh(new THREE.TorusGeometry(0.403, 0.022, 10, 56), mats.steelSatin)
  brewBand.rotation.x = Math.PI / 2
  brewBand.position.y = 0.52
  brewBoiler.add(brewBand)
  cyl(brewBoiler, 0.075, 0.075, 0.12, mats.brassFit, 0, 1.09, 0, { seg: 20 })
  cyl(brewBoiler, 0.13, 0.13, 0.05, mats.brassFit, 0, 0.04, 0, { seg: 6 })
  // small copper feed stub on the side
  rod(brewBoiler, V(0.34, 0.3, 0.12), V(0.5, 0.3, 0.12), 0.04, mats.brassFit, { seg: 14 })

  // steam boiler — 1.6 L copper
  const steamBoiler = new THREE.Group()
  steamBoiler.position.set(0.68, 1.24, -0.52)
  internals.add(steamBoiler)
  const steamShell = new THREE.Mesh(latheBoiler(0.6, 1.52, 0.26), mats.copper)
  steamBoiler.add(steamShell)
  const steamBand = new THREE.Mesh(new THREE.TorusGeometry(0.603, 0.026, 10, 64), mats.steelSatin)
  steamBand.rotation.x = Math.PI / 2
  steamBand.position.y = 0.78
  steamBoiler.add(steamBand)
  cyl(steamBoiler, 0.11, 0.11, 0.14, mats.brassFit, -0.08, 1.56, 0, { seg: 24 })
  cyl(steamBoiler, 0.17, 0.17, 0.06, mats.brassFit, 0.06, 0.03, 0.1, { seg: 8 })
  // sight glass on the front-right shoulder
  cyl(steamBoiler, 0.036, 0.036, 0.78, mats.glass, 0.4, 0.82, 0.46, { seg: 16, cast: false })
  cyl(steamBoiler, 0.062, 0.062, 0.09, mats.brassFit, 0.4, 1.235, 0.46, { seg: 18 })
  cyl(steamBoiler, 0.062, 0.062, 0.09, mats.brassFit, 0.4, 0.405, 0.46, { seg: 18 })

  // PID controller board on the rear wall, tilted slightly forward
  const pidGroup = new THREE.Group()
  pidGroup.position.set(-0.12, 2.86, -1.44)
  pidGroup.rotation.x = 0.16
  internals.add(pidGroup)
  const board = new THREE.Mesh(new RoundedBoxGeometry(1.24, 0.76, 0.05, 3, 0.03), mats.pcb)
  pidGroup.add(board)
  // chips
  const addChip = (w, h, x, y) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), mats.chip)
    c.position.set(x, y, 0.045)
    pidGroup.add(c)
  }
  addChip(0.3, 0.3, -0.28, 0.08)
  addChip(0.22, 0.16, 0.16, 0.18)
  addChip(0.16, 0.1, 0.34, -0.12)
  // capacitors
  for (const [cx, cy] of [[-0.45, -0.2], [-0.35, -0.2], [0.02, -0.14], [0.5, 0.2]]) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.1, 16), mats.cap)
    cap.rotation.x = Math.PI / 2
    cap.position.set(cx, cy, 0.07)
    pidGroup.add(cap)
  }
  // pin header rows
  for (const y of [0.3, -0.3]) {
    for (let i = 0; i < 12; i += 1) {
      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.07, 0.06), mats.brassFit)
      pin.position.set(-0.5 + i * 0.09, y, 0.05)
      if (Math.abs(y) === 0.3) pidGroup.add(pin)
    }
  }
  // status LEDs + tiny display
  for (const [lx, ly, mat] of [[-0.54, 0.06, mats.pcbLed], [-0.54, -0.04, mats.pcbLedAmber], [0.5, -0.28, mats.pcbLed]]) {
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.04), mat)
    led.position.set(lx, ly, 0.05)
    pidGroup.add(led)
  }
  const pidChipDisplay = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.11), mats.pid)
  pidChipDisplay.position.set(0.28, 0.02, 0.052)
  pidGroup.add(pidChipDisplay)

  // rotary pump + motor (bottom rear)
  const pumpGroup = new THREE.Group()
  pumpGroup.position.set(0, 0.84, -0.9)
  internals.add(pumpGroup)
  const motor = cyl(pumpGroup, 0.235, 0.235, 0.64, mats.motor, -0.26, 0, 0, { rot: [0, 0, Math.PI / 2], seg: 40 })
  motor.castShadow = false
  for (const fx of [-0.46, -0.06]) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.238, 0.014, 8, 40), mats.steelSatin)
    rib.rotation.y = Math.PI / 2
    rib.position.set(fx, 0, 0)
    pumpGroup.add(rib)
  }
  cyl(pumpGroup, 0.2, 0.2, 0.32, mats.brassFit, 0.26, 0, 0, { rot: [0, 0, Math.PI / 2], seg: 36 })
  cyl(pumpGroup, 0.085, 0.085, 0.14, mats.steelSatin, 0.46, 0, 0, { rot: [0, 0, Math.PI / 2], seg: 24 })
  cyl(pumpGroup, 0.048, 0.048, 0.17, mats.brassFit, 0.3, 0.22, 0, { seg: 18 })
  cyl(pumpGroup, 0.048, 0.048, 0.17, mats.brassFit, 0.16, 0.22, 0, { seg: 18 })
  // rubber mounts + bypass hose
  rbox(pumpGroup, 0.5, 0.1, 0.3, 0.03, mats.rubber, -0.12, -0.27, 0, { seg: 2, cast: false })
  pipe(pumpGroup, [[0.16, 0.28, 0], [0.1, 0.44, 0.02], [0.02, 0.34, 0.04], [0.3, 0.28, 0]], 0.03, mats.rubber, 24, 8)

  // copper lines
  const pipes = new THREE.Group()
  internals.add(pipes)
  pipe(pipes, [[0.3, 1.1, -0.9], [0.0, 1.3, -0.74], [-0.4, 1.36, -0.4], [-0.68, 1.46, -0.08]], 0.036, mats.copper, 48, 12)
  pipe(pipes, [[-0.7, 2.5, -0.05], [-0.5, 2.78, 0.3], [-0.1, 2.86, 0.82], [0, 2.62, 1.26]], 0.036, mats.copper, 56, 12)
  pipe(pipes, [[0.82, 2.78, -0.32], [1.16, 2.86, 0.1], [1.42, 2.76, 0.56], [1.56, 2.52, 0.8]], 0.034, mats.copper, 48, 12)
  pipe(pipes, [[0.16, 1.08, -0.86], [0.34, 1.1, -0.76], [0.56, 1.24, -0.62]], 0.032, mats.copper, 32, 10)
  pipe(pipes, [[0.9, 2.7, -0.18], [1.34, 2.74, 0.42], [1.56, 2.5, 0.8]], 0.03, mats.copperDark, 40, 10)

  // cutaway label sprites
  const labelGroup = new THREE.Group()
  group.add(labelGroup)
  const labelDefs = [
    { text: 'Brew boiler', sub: '0.8 L copper', pos: [-1.5, 3.12, 0.3], id: 'brew' },
    { text: 'Steam boiler', sub: '1.6 L copper', pos: [2.6, 3.22, 0.45], id: 'steam' },
    { text: 'PID controller', sub: 'Dual probe · ±0.25 °C', pos: [-0.2, 4.02, -0.2], id: 'pid' },
    { text: 'Rotary pump', sub: '9 bar, adjustable', pos: [0.95, 0.72, 0.75], id: 'pump' },
  ]
  const labels = []
  for (const d of labelDefs) {
    const tex = makeLabelTexture(d.text, d.sub)
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false, fog: false })
    const sp = new THREE.Sprite(mat)
    sp.scale.set(1.85, 1.85 * (168 / 640), 1)
    sp.position.set(d.pos[0], d.pos[1], d.pos[2])
    sp.renderOrder = 30
    sp.visible = false
    labelGroup.add(sp)
    labels.push({ sprite: sp, mat })
  }

  /* ============================================================
     Finish / wood / trim / PBR
     ============================================================ */
  let pbrOn = true
  let currentFinish = finish
  let currentTrim = trim
  let currentWood = wood

  function applyFinish(f) {
    currentFinish = f
    for (const m of [mats.finish, mats.bodyShell, mats.fasciaShell]) {
      m.color.set(f.hex)
      m.metalness = pbrOn ? f.metalness : 0.08
      m.roughness = pbrOn ? f.roughness : 0.72
      m.clearcoat = pbrOn ? f.clearcoat : 0
      m.clearcoatRoughness = f.clearcoatRoughness
      m.normalScale.set(pbrOn ? 0.52 * f.brush : 0, pbrOn ? 0.52 * f.brush : 0)
      m.envMapIntensity = 1.0
      m.needsUpdate = true
    }
  }
  function applyWood(w) {
    currentWood = w
    mats.wood.map = textures.woodMap[w.id]
    mats.wood.needsUpdate = true
    return w
  }
  function applyTrim(t) {
    currentTrim = t
    mats.trim.color.set(t.hex)
    mats.trim.metalness = pbrOn ? t.metalness : 0.1
    mats.trim.roughness = pbrOn ? t.roughness : 0.6
    mats.trim.needsUpdate = true
  }
  function setPBR(on) {
    pbrOn = !!on
    applyFinish(currentFinish)
    applyTrim(currentTrim)
    for (const k of ['steel', 'steelSatin', 'gunmetal', 'copper', 'copperDark', 'porcelain', 'coffee']) {
      const m = mats[k]
      if (!m) continue
      if (m.userData.orig === undefined) {
        m.userData.orig = { metalness: m.metalness, roughness: m.roughness, clearcoat: m.clearcoat || 0, env: m.envMapIntensity || 1 }
      }
      const o = m.userData.orig
      if (pbrOn) {
        m.metalness = o.metalness; m.roughness = o.roughness
        if (m.isMeshPhysicalMaterial) m.clearcoat = o.clearcoat
        m.envMapIntensity = o.env
      } else {
        m.metalness = 0.06; m.roughness = 0.74
        if (m.isMeshPhysicalMaterial) m.clearcoat = 0
        m.envMapIntensity = 0.35
      }
      m.needsUpdate = true
    }
    mats.wood.clearcoat = pbrOn ? 0.34 : 0.0
    mats.wood.roughness = pbrOn ? 0.55 : 0.78
    mats.wood.needsUpdate = true
  }

  /* ============================================================
     Cutaway explosion
     ============================================================ */
  const explode = [
    { node: fascia, off: V(-1.68, 0.06, 1.22), rotY: 0.3 },
    { node: topGroup, off: V(0, 0.88, 0) },
    { node: wandRight, off: V(0.6, 0.06, 0.06) },
    { node: wandLeft, off: V(-0.6, 0.06, 0.06) },
    { node: brewBoiler, off: V(-0.44, -0.04, 0.06) },
    { node: steamBoiler, off: V(0.42, 0.0, 0.08) },
  ]
  for (const e of explode) e.base = e.node.position.clone()

  let cutT = 0
  function setCutaway(t) {
    cutT = Math.max(0, Math.min(1, t))
    const ease = cutT * cutT * (3 - 2 * cutT)
    for (const e of explode) {
      e.node.position.copy(e.base).addScaledVector(e.off, ease)
      if (e.rotY) e.node.rotation.y = e.rotY * ease
    }
    // ghost the outer case and the faceplate so the layout inside reads clearly
    mats.bodyShell.opacity = 1 - 0.915 * ease
    mats.bodyShell.depthWrite = ease < 0.02
    mats.fasciaShell.opacity = 1 - 0.9 * ease
    mats.fasciaShell.depthWrite = ease < 0.02
    bodyShell.castShadow = ease < 0.02
    fasciaSlab.castShadow = ease < 0.02
    // labels
    const lo = Math.max(0, (cutT - 0.45) / 0.55)
    for (const l of labels) {
      l.mat.opacity = lo
      l.sprite.visible = lo > 0.01
    }
    return cutT
  }

  /* ============================================================
     Gauges / lights
     ============================================================ */
  function setGaugeValue(kind, bar) {
    const max = kind === 'brew' ? 16 : 3
    const f = Math.max(0, Math.min(1, bar / max))
    const deg = 270 * f - 135
    const needle = kind === 'brew' ? gaugeBrew.needle : gaugeSteam.needle
    needle.rotation.z = -(deg * Math.PI) / 180
  }
  function setWorkLight(on) {
    mats.ledWarm.color.set(on ? 0xffdca8 : 0x3a3630)
  }
  function setPilot(on) {
    mats.led.color.set(on ? 0x9af5d2 : 0x243c33)
  }

  // initial state
  applyFinish(finish)
  applyWood(wood)
  applyTrim(trim)
  setCutaway(0)

  function getDebug() {
    return {
      cutT: +cutT.toFixed(3),
      ghostOpacity: +mats.bodyShell.opacity.toFixed(3),
      facadeGhostOpacity: +mats.fasciaShell.opacity.toFixed(3),
      ghostDepthWrite: mats.bodyShell.depthWrite,
      fasciaZ: +fascia.position.z.toFixed(3),
      fasciaX: +fascia.position.x.toFixed(3),
      topY: +topGroup.position.y.toFixed(3),
      brewX: +brewBoiler.position.x.toFixed(3),
      steamX: +steamBoiler.position.x.toFixed(3),
      wandRightX: +wandRight.position.x.toFixed(3),
      labelsVisible: labels.filter((l) => l.sprite.visible).length,
      labelOpacity: +labels[0].mat.opacity.toFixed(3),
      needleBrew: +gaugeBrew.needle.rotation.z.toFixed(4),
      needleSteam: +gaugeSteam.needle.rotation.z.toFixed(4),
      finishColor: '#' + mats.finish.color.getHexString(),
      shellColor: '#' + mats.bodyShell.color.getHexString(),
      trimColor: '#' + mats.trim.color.getHexString(),
      finishRoughness: +mats.finish.roughness.toFixed(3),
      finishMetalness: +mats.finish.metalness.toFixed(3),
      finishClearcoat: +mats.finish.clearcoat.toFixed(3),
      woodId: currentWood.id, woodBase: currentWood.base, woodDark: currentWood.dark,
      pbrOn,
    }
  }

  return {
    group, mats, meshes: {},
    applyFinish, applyWood, applyTrim, setPBR, setCutaway, setGaugeValue, setWorkLight, setPilot,
    wandTip, internals, bodyShell, fascia, topGroup, baseGroup, beltGroup, pidGroup, pumpGroup, pipes, labelGroup,
    getDebug,
  }
}

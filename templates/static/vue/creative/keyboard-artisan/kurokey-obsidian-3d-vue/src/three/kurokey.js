// KuroKey Studio — procedural Three.js hero:
// a 65% machined-aluminum chassis with translucent smoked-glass keycaps,
// glowing under-switch lightwells, spring-damped key press physics with
// neighbour light-pulse ripples, three backlight modes and an off-by-default
// Web Audio "thock". No external models, textures, fonts or CDN calls.

import * as THREE from 'three'
import { HERO_LAYOUT } from '../data/catalog.js'

const KEY_UNIT = 1
const PLATE_Y = 0.3
const CAP_BASE_Y = PLATE_Y + 0.028
const CAP_TRAVEL = 0.17
const FIELD_W = 15.0
const FIELD_D = 5.0
const TAPER = 0.13
const ROW_H = [0.5, 0.47, 0.44, 0.46, 0.49]

const MODE_COLORS = {
  ice: '#38bdf8',
  amber: '#ffb454',
  off: '#d7dde8',
}

// ---------------------------------------------------------------------------
// small helpers
// ---------------------------------------------------------------------------

function roundedRect(w, h, r) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  r = Math.min(r, w / 2, h / 2)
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

function roundedRectPath(w, h, r) {
  const p = new THREE.Path()
  const x = -w / 2
  const y = -h / 2
  r = Math.min(r, w / 2, h / 2)
  p.moveTo(x + r, y)
  p.lineTo(x + w - r, y)
  p.quadraticCurveTo(x + w, y, x + w, y + r)
  p.lineTo(x + w, y + h - r)
  p.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  p.lineTo(x + r, y + h)
  p.quadraticCurveTo(x, y + h, x, y + h - r)
  p.lineTo(x, y + r)
  p.quadraticCurveTo(x, y, x + r, y)
  return p
}

function radialTexture(stops, size = 256) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  for (const [o, col] of stops) grd.addColorStop(o, col)
  g.fillStyle = grd
  g.fillRect(0, 0, size, size)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// Build the legend atlas (8 × 8 cells of 256 × 128 px → 2048 × 1024).
function buildLegendAtlas(labels) {
  const COLS = 8
  const ROWS = 8
  const CW = 256
  const CH = 128
  const canvas = document.createElement('canvas')
  canvas.width = COLS * CW
  canvas.height = ROWS * CH
  const g = canvas.getContext('2d')
  g.clearRect(0, 0, canvas.width, canvas.height)
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  if ('letterSpacing' in g) g.letterSpacing = '2px'
  const cellOf = new Map()
  const sizes = { 1: 78, 2: 60, 3: 47, 4: 39, 5: 33, 6: 29 }
  let idx = 0
  for (const label of labels) {
    if (cellOf.has(label)) continue
    const col = idx % COLS
    const row = Math.floor(idx / COLS)
    cellOf.set(label, { col, row })
    idx += 1
    if (!label) continue
    const fs = sizes[label.length] || 26
    g.font = `600 ${fs}px 'Chakra Petch', 'Segoe UI', sans-serif`
    g.fillStyle = 'rgba(241, 243, 247, 0.86)'
    g.fillText(label, col * CW + CW / 2, row * CH + CH / 2 + 3)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  tex.needsUpdate = true
  return { tex, cellOf, CW, CH, canvas, cells: [COLS, ROWS] }
}

// A tapered, chamfered keycap: rounded-rect extrusion, rotated flat, top
// narrowed toward the fingertip plane.
function makeCapGeometry(w, h) {
  const bevel = 0.042
  const bw = w - bevel * 2
  const bd = 0.9 - bevel * 2
  const shape = roundedRect(bw, bd, 0.1)
  const depth = Math.max(0.08, h - bevel * 2)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    curveSegments: 3,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  })
  geo.rotateX(-Math.PI / 2)
  geo.computeBoundingBox()
  const bb = geo.boundingBox
  const h0 = bb.max.y - bb.min.y
  geo.translate(0, -bb.min.y, 0)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i += 1) {
    const y = pos.getY(i)
    const t = y / h0
    const s = 1 - TAPER * Math.pow(t, 1.35)
    pos.setX(i, pos.getX(i) * s)
    pos.setZ(i, pos.getZ(i) * s)
  }
  pos.needsUpdate = true
  geo.computeVertexNormals()
  geo.computeBoundingSphere()
  return { geo, hTop: h0 }
}

// ---------------------------------------------------------------------------
// Studio environment for reflections (PMREM from a tiny emissive light-rig).
// ---------------------------------------------------------------------------
function buildEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = new THREE.Scene()
  env.background = new THREE.Color(0x05070b)
  const mats = []
  const geos = []
  const add = (w, h, color, mult, pos, rot) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(mult),
      side: THREE.DoubleSide,
    })
    const geo = new THREE.PlaneGeometry(w, h)
    const m = new THREE.Mesh(geo, mat)
    m.position.set(pos[0], pos[1], pos[2])
    m.rotation.set(rot[0], rot[1], rot[2])
    env.add(m)
    mats.push(mat)
    geos.push(geo)
  }
  // overhead softbox
  add(16, 7, 0xd8e6ff, 5.2, [0, 10, 3], [Math.PI / 2, 0, 0])
  // cool right strip
  add(13, 2.0, 0xa9cdff, 4.0, [11, 2.8, -3], [0, -Math.PI / 2.5, 0])
  // cyan left kicker (tints the glass edges)
  add(11, 1.1, 0x38bdf8, 5.5, [-12, 1.4, 3], [0, Math.PI / 2.3, 0])
  // soft front fill
  add(7, 0.9, 0xffffff, 2.6, [1, 1.4, 10], [0, Math.PI, 0])
  // rear accent bounce
  add(12, 1.6, 0x4f7fd6, 2.2, [0, 2.2, -12], [0, 0, 0])
  const rt = pmrem.fromScene(env, 0.035)
  mats.forEach((m) => m.dispose())
  geos.forEach((g) => g.dispose())
  pmrem.dispose()
  return rt.texture
}

// ---------------------------------------------------------------------------
// Camera framing per aspect bucket. Tuned against 1440×900, 390×844, 844×390.
// ---------------------------------------------------------------------------
function cameraConfig(aspect) {
  if (aspect < 0.82) {
    // portrait phone: stand the board on its diagonal so it fills the column
    return { yaw: -1.18, elev: 0.62, fov: 30, showW: 7.2, tx: 0.25, ty: 2.05, camX: 0.0, drift: 0.45 }
  }
  if (aspect < 1.25) {
    return { yaw: -0.58, elev: 0.54, fov: 29, showW: 10.4, tx: 0.0, ty: 1.3, camX: -0.25, drift: 0.5 }
  }
  if (aspect >= 2.0) {
    // short landscape phones: tuck the copy in the top-left dark corner, board runs off the right
    return { yaw: -0.2, elev: 0.44, fov: 28, showW: 14.9, tx: -1.55, ty: 2.15, camX: -0.3, drift: 0.4 }
  }
  return { yaw: -0.2, elev: 0.47, fov: 28, showW: 14.6, tx: -0.08, ty: 1.6, camX: -0.45, drift: 0.55 }
}

// ---------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------
export function createKurokeyHero({ canvas, stageEl, reducedMotion = false, onState = null }) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    })
  } catch (err) {
    return { api: null, dispose() {}, error: err }
  }

  const gl = renderer.getContext()
  let rendererName = 'webgl'
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    if (ext) rendererName = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || 'webgl')
  } catch (err) {
    /* ignore */
  }
  const softGL = /swiftshader|llvmpipe|software|basic render/i.test(rendererName)

  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.shadowMap.enabled = false

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 120)
  scene.environment = buildEnvironment(renderer)
  scene.environmentIntensity = 0.9

  // ----- lights -----
  const keyLight = new THREE.DirectionalLight(0xe6efff, 2.5)
  keyLight.position.set(-5.5, 9, 6.5)
  scene.add(keyLight)
  const rimLight = new THREE.DirectionalLight(0x86b8ff, 1.5)
  rimLight.position.set(8, 5.5, -6)
  scene.add(rimLight)
  const fillLight = new THREE.DirectionalLight(0x44577a, 0.7)
  fillLight.position.set(0, 3, 10)
  scene.add(fillLight)
  const ambient = new THREE.AmbientLight(0x2a3448, 0.7)
  scene.add(ambient)
  const underLight = new THREE.PointLight(0x38bdf8, 0, 16, 2)
  underLight.position.set(0, 3.3, 2.2)
  scene.add(underLight)

  // ----- keyboard group -----
  const board = new THREE.Group()
  scene.add(board)

  const caseMat = new THREE.MeshStandardMaterial({
    color: 0x181b23,
    metalness: 0.88,
    roughness: 0.34,
    envMapIntensity: 1.0,
  })

  // bottom case
  {
    const shape = roundedRect(16.3 - 0.14, 6.3 - 0.14, 0.44)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.6,
      steps: 1,
      curveSegments: 6,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 3,
    })
    geo.rotateX(-Math.PI / 2)
    const mesh = new THREE.Mesh(geo, caseMat)
    mesh.position.y = PLATE_Y - 0.64
    board.add(mesh)
  }

  // chamfered top frame (extruded rounded ring with a hole)
  {
    const shape = roundedRect(16.3 - 0.1, 6.3 - 0.1, 0.42)
    shape.holes.push(roundedRectPath(15.34, 5.34, 0.17))
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.2,
      steps: 1,
      curveSegments: 8,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 3,
    })
    geo.rotateX(-Math.PI / 2)
    const frame = new THREE.Mesh(geo, caseMat)
    frame.position.y = PLATE_Y + 0.02
    board.add(frame)
  }

  // inner plate
  const plateMat = new THREE.MeshStandardMaterial({
    color: 0x0c0f15,
    metalness: 0.55,
    roughness: 0.52,
    envMapIntensity: 0.7,
  })
  {
    const geo = new THREE.PlaneGeometry(15.34, 5.34)
    geo.rotateX(-Math.PI / 2)
    const plate = new THREE.Mesh(geo, plateMat)
    plate.position.y = PLATE_Y + 0.004
    board.add(plate)
  }

  // glowing light-pipe outline around the key field
  const edgeLineMat = new THREE.LineBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.85,
    toneMapped: false,
  })
  {
    const pts = []
    const hw = 7.67
    const hd = 2.67
    const yy = PLATE_Y + 0.305
    pts.push(new THREE.Vector3(-hw, yy, -hd), new THREE.Vector3(hw, yy, -hd), new THREE.Vector3(hw, yy, hd), new THREE.Vector3(-hw, yy, hd))
    const geo = new THREE.BufferGeometry().setFromPoints(pts)
    const loop = new THREE.LineLoop(geo, edgeLineMat)
    board.add(loop)
  }

  // soft additive glow carpet between the caps
  const glowTex = radialTexture([
    [0, 'rgba(255,255,255,1)'],
    [0.45, 'rgba(255,255,255,0.45)'],
    [1, 'rgba(255,255,255,0)'],
  ])
  const carpetMat = new THREE.MeshBasicMaterial({
    map: glowTex,
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  })
  {
    const geo = new THREE.PlaneGeometry(18.5, 9.0)
    geo.rotateX(-Math.PI / 2)
    const carpet = new THREE.Mesh(geo, carpetMat)
    carpet.position.y = PLATE_Y + 0.016
    carpet.renderOrder = 2
    board.add(carpet)
  }

  // desk: fake shadow + accent spill, both flat planes below the board
  const shadowTex = radialTexture([
    [0, 'rgba(0,0,0,0.92)'],
    [0.55, 'rgba(0,0,0,0.55)'],
    [1, 'rgba(0,0,0,0)'],
  ])
  {
    const geo = new THREE.PlaneGeometry(36, 22)
    geo.rotateX(-Math.PI / 2)
    const mat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, toneMapped: false })
    const shadow = new THREE.Mesh(geo, mat)
    shadow.position.set(0, -0.64, 0.6)
    shadow.renderOrder = 0
    board.add(shadow)
  }
  const spillMat = new THREE.MeshBasicMaterial({
    map: glowTex,
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  })
  {
    const geo = new THREE.PlaneGeometry(30, 17)
    geo.rotateX(-Math.PI / 2)
    const spill = new THREE.Mesh(geo, spillMat)
    spill.position.set(0.4, -0.62, 1.0)
    spill.renderOrder = 1
    board.add(spill)
  }

  // ----- keycaps -----
  const labels = []
  for (const row of HERO_LAYOUT) for (const [, label] of row) if (label && !labels.includes(label)) labels.push(label)
  const atlas = buildLegendAtlas(labels)

  const legendMat = new THREE.MeshBasicMaterial({
    map: atlas.tex,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    toneMapped: false,
  })

  const accent = new THREE.Color(MODE_COLORS.ice)
  const accentTarget = new THREE.Color(MODE_COLORS.ice)
  const neutral = new THREE.Color(0xd7dde8)

  const keys = []
  const keyByCode = new Map()
  const capGeoCache = new Map()

  HERO_LAYOUT.forEach((row, rowIdx) => {
    let cum = 0
    const z = -FIELD_D / 2 + 0.5 + rowIdx * 1.0
    for (const [code, label, w] of row) {
      const x = -FIELD_W / 2 + cum + w / 2
      cum += w
      const hRow = ROW_H[rowIdx]
      const cacheKey = `${w}|${rowIdx}`
      let entry = capGeoCache.get(cacheKey)
      if (!entry) {
        entry = makeCapGeometry(w, hRow)
        capGeoCache.set(cacheKey, entry)
      }
      const capMat = new THREE.MeshPhysicalMaterial({
        color: 0x1f2531,
        metalness: 0.04,
        roughness: 0.24,
        transmission: 0,
        transparent: true,
        opacity: 0.8,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
        ior: 1.46,
        envMapIntensity: 1.35,
        emissive: accent.clone(),
        emissiveIntensity: 0.045,
        depthWrite: true,
      })
      const mesh = new THREE.Mesh(entry.geo, capMat)
      mesh.position.set(x, CAP_BASE_Y, z)
      mesh.userData.code = code
      board.add(mesh)

      // legend plane on the top face
      let legend = null
      if (label) {
        const planeH = 0.64
        const planeW = Math.min((w - 0.12) * 0.86, 1.34)
        const frac = Math.min(1, planeW / planeH / 2)
        const cell = atlas.cellOf.get(label)
        const geo = new THREE.PlaneGeometry(planeW, planeH)
        geo.rotateX(-Math.PI / 2)
        const uv = geo.attributes.uv
        const u0 = (cell.col + 0.5 - frac / 2) / atlas.cells[0]
        const u1 = (cell.col + 0.5 + frac / 2) / atlas.cells[0]
        // canvas row 0 is the top of the texture; with flipY, v=1 is canvas top
        const v1 = 1 - cell.row / atlas.cells[1]
        const v0 = 1 - (cell.row + 1) / atlas.cells[1]
        uv.setXY(0, u0, v1)
        uv.setXY(1, u1, v1)
        uv.setXY(2, u0, v0)
        uv.setXY(3, u1, v0)
        uv.needsUpdate = true
        legend = new THREE.Mesh(geo, legendMat)
        legend.position.set(0, entry.hTop + 0.008, 0)
        legend.renderOrder = 10
        mesh.add(legend)
      }

      // under-switch lightwell
      const lwGeo = new THREE.PlaneGeometry(Math.max(0.2, w - 0.16), 0.74)
      lwGeo.rotateX(-Math.PI / 2)
      const lwMat = new THREE.MeshBasicMaterial({ color: accent.clone(), toneMapped: true })
      const well = new THREE.Mesh(lwGeo, lwMat)
      well.position.set(x, PLATE_Y + 0.012, z)
      well.renderOrder = 1
      board.add(well)

      const key = {
        code,
        label,
        w,
        x,
        z,
        row: rowIdx,
        mesh,
        capMat,
        well,
        lwMat,
        baseY: CAP_BASE_Y,
        press: 0,
        vel: 0,
        target: 0,
        glow: 0,
      }
      keys.push(key)
      keyByCode.set(code, key)
    }
  })
  const capMeshes = keys.map((k) => k.mesh)

  // precompute neighbour pairs for ripple pulses
  const neighbours = keys.map((a) => {
    const list = []
    for (const b of keys) {
      if (a === b) continue
      const dx = (a.x - b.x)
      const dz = (a.z - b.z) * 1.15
      const d = Math.hypot(dx, dz)
      if (d < 2.0) list.push([b, Math.pow(Math.max(0, 1 - d / 2.0), 1.25)])
    }
    return list
  })

  // ----- state -----
  const state = {
    mode: 'ice',
    soundOn: false,
    visible: true,
    frames: 0,
    loops: 0,
    ripple: 0,
    pressed: 0,
    maxDepth: 0,
    glowSum: 0,
    interactions: 0,
    pointer: { x: 0, y: 0, tx: 0, ty: 0 },
    camBase: new THREE.Vector3(),
    target: new THREE.Vector3(),
    cfg: cameraConfig(1.6),
    width: 1,
    height: 1,
    aspect: 1.6,
    drift: 0,
  }
  const raycaster = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  let disposed = false
  let raf = 0
  let lastT = 0
  let hoverCode = null
  let pendingRender = true

  function markDirty() {
    pendingRender = true
  }

  function setCameraConfig() {
    const cfg = cameraConfig(state.aspect)
    state.cfg = cfg
    camera.fov = cfg.fov
    camera.aspect = state.aspect
    camera.updateProjectionMatrix()
    const tanF = Math.tan(THREE.MathUtils.degToRad(cfg.fov / 2))
    const d = cfg.showW / (2 * tanF * state.aspect)
    const el = cfg.elev
    state.target.set(cfg.tx, cfg.ty, 0.15)
    state.camBase.set(cfg.tx + cfg.camX * (d / 16), cfg.ty + d * Math.sin(el), d * Math.cos(el))
    board.rotation.y = cfg.yaw
    applyCamera(0)
  }

  function applyCamera(dt) {
    const p = state.pointer
    const k = dt > 0 ? 1 - Math.exp(-dt * 5) : 1
    p.x += (p.tx - p.x) * k
    p.y += (p.ty - p.y) * k
    const dr = reducedMotion || softGL ? 0 : Math.sin(state.drift) * 0.05 * state.cfg.drift
    const px = reducedMotion ? 0 : p.x * -0.55 * state.cfg.drift
    const py = reducedMotion ? 0 : p.y * 0.22 * state.cfg.drift
    camera.position.set(
      state.camBase.x + px + dr,
      state.camBase.y + py + dr * 0.35,
      state.camBase.z
    )
    camera.lookAt(state.target)
  }

  function resize() {
    const rect = canvas.getBoundingClientRect()
    const w = Math.max(1, Math.round(rect.width))
    const h = Math.max(1, Math.round(rect.height))
    state.width = w
    state.height = h
    state.aspect = w / h
    const dpr = softGL ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h, false)
    setCameraConfig()
    markDirty()
    requestFrame(true)
  }

  // ----- physics & visuals -----
  const SPRING_K = 1500
  const SPRING_C = 50

  function pressKey(code, down = true) {
    const k = keyByCode.get(code)
    if (!k) return false
    if (down) {
      const was = k.target
      k.target = 1
      if (was < 1) {
        k.vel += 5.5
        k.glow = 1
        state.ripple = Math.max(state.ripple, 0.55)
        state.interactions += 1
        for (const [nb, wgt] of neighbours[k.index ?? keys.indexOf(k)]) {
          nb.glow = Math.max(nb.glow, 0.72 * wgt)
        }
        playKeySound()
      }
    } else {
      k.target = 0
    }
    markDirty()
    requestFrame(true)
    return true
  }
  // attach index for neighbour lookup
  keys.forEach((k, i) => {
    k.index = i
  })

  function releaseAll() {
    for (const k of keys) k.target = 0
    heldPointers.clear()
    heldKeys.clear()
    hoverCode = null
    if (canvas) canvas.style.cursor = ''
  }

  function update(dt) {
    const wasActive = activePhysics()
    state.drift += dt
    // colour blend toward the chosen backlight
    const kCol = 1 - Math.exp(-dt * 6.5)
    accent.lerp(accentTarget, kCol)
    state.ripple = Math.max(0, state.ripple - dt * 2.6)

    // Integrate the springs in small fixed-ish sub-steps so a slow frame in
    // reduced-motion mode still settles in real time instead of slow motion.
    let remaining = dt
    while (remaining > 0.0001) {
      const step = Math.min(remaining, 0.02)
      remaining -= step
      for (let i = 0; i < keys.length; i += 1) {
        const k = keys[i]
        const acc = -SPRING_K * (k.press - k.target) - SPRING_C * k.vel
        k.vel += acc * step
        k.press += k.vel * step
        if (k.press < 0) {
          k.press = 0
          if (k.vel < 0) k.vel *= 0.35
        }
        if (k.press > 1.25) {
          k.press = 1.25
          if (k.vel > 0) k.vel *= 0.4
        }
        if (Math.abs(k.press - k.target) < 0.0015 && Math.abs(k.vel) < 0.004) {
          k.press = k.target
          k.vel = 0
        }
        if (k.target === 1) k.glow = Math.max(k.glow, 0.92)
        k.glow = Math.max(0, k.glow - k.glow * step * 3.9)
      }
    }

    let pressed = 0
    let maxDepth = 0
    let glowSum = 0
    const isOff = state.mode === 'off'
    const glowCol = accent
    const tmp = new THREE.Color()
    for (let i = 0; i < keys.length; i += 1) {
      const k = keys[i]
      k.mesh.position.y = k.baseY - CAP_TRAVEL * k.press
      // lightwell + glass emissive
      const g = k.glow
      if (isOff) {
        tmp.copy(neutral).multiplyScalar(0.04 + g * 1.5)
        k.capMat.emissive.copy(neutral)
        k.capMat.emissiveIntensity = 0.012 + g * 0.34
      } else {
        tmp.copy(glowCol).multiplyScalar(0.62 + g * 2.6)
        k.capMat.emissive.copy(glowCol)
        k.capMat.emissiveIntensity = 0.045 + g * 0.55
      }
      k.lwMat.color.copy(tmp)
      if (k.target === 1 || k.press > 0.03) pressed += 1
      if (k.press > maxDepth) maxDepth = k.press
      glowSum += k.glow
    }
    state.pressed = pressed
    state.maxDepth = maxDepth
    state.glowSum = glowSum

    // shared scene glow followers
    const glowBase = isOff ? 0.0 : 1
    edgeLineMat.color.copy(accent).multiplyScalar(isOff ? 0.05 : 1.05 + state.ripple * 0.6)
    edgeLineMat.opacity = 0.85
    carpetMat.color.copy(accent)
    carpetMat.opacity = 0.28 + state.ripple * 0.34 + (isOff ? -0.27 : 0)
    spillMat.color.copy(accent)
    spillMat.opacity = (0.22 + state.ripple * 0.2) * (isOff ? 0.08 : 1)
    underLight.color.copy(accent)
    underLight.intensity = (8.2 + state.ripple * 6) * (isOff ? 0.02 : 1) * glowBase + glowSum * 0.25
    keyLight.intensity = 2.5
    applyCamera(dt)
    const p = state.pointer
    const camMoving = Math.abs(p.tx - p.x) > 0.0008 || Math.abs(p.ty - p.y) > 0.0008
    const colorMoving = Math.abs(accent.r - accentTarget.r) + Math.abs(accent.g - accentTarget.g) + Math.abs(accent.b - accentTarget.b) > 0.003
    return wasActive || camMoving || colorMoving
  }

  function activePhysics() {
    if (state.ripple > 0.002) return true
    for (let i = 0; i < keys.length; i += 1) {
      const k = keys[i]
      if (k.press !== k.target || k.vel !== 0 || k.glow > 0.004) return true
    }
    return false
  }

  function renderOnce() {
    renderer.render(scene, camera)
    state.frames += 1
  }

  function shouldContinue() {
    if (disposed || !state.visible) return false
    if (document.hidden) return false
    if (reducedMotion) return activePhysics() || pointerDirty()
    return true
  }

  let pointerPending = false
  function pointerDirty() {
    return pointerPending
  }

  function frame(now) {
    raf = 0
    if (disposed || !state.visible) return
    state.loops += 1
    const dt = Math.min(reducedMotion ? 0.4 : 0.05, Math.max(0.0005, (now - lastT) / 1000 || 0.016))
    lastT = now
    pointerPending = false
    const active = update(dt)
    // On software GL (no GPU) only redraw when something actually changed, so
    // idle frames never hog the main thread while the visitor scrolls or types.
    if (!softGL || active || pendingRender) {
      renderOnce()
      pendingRender = false
    }
    if (shouldContinue()) raf = requestAnimationFrame(frame)
  }

  function requestFrame(force = false) {
    if (disposed) return
    if (!force && raf) return
    if (!state.visible) return
    if (reducedMotion) {
      // one-shot: advance physics to a stable state, render, and stop.
      if (!raf) {
        pointerPending = true
        lastT = performance.now()
        raf = requestAnimationFrame(frame)
      }
      return
    }
    if (!raf) {
      lastT = performance.now()
      raf = requestAnimationFrame(frame)
    }
  }

  // ----- input: pointer raycast -----
  const heldPointers = new Map()
  const heldKeys = new Set()

  function raycastKey(clientX, clientY) {
    const rect = canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return null
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1
    raycaster.setFromCamera(ndc, camera)
    const hits = raycaster.intersectObjects(capMeshes, false)
    if (!hits.length) return null
    return hits[0].object.userData.code || null
  }

  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return
    const code = raycastKey(e.clientX, e.clientY)
    if (!code) return
    heldPointers.set(e.pointerId, code)
    pressKey(code, true)
  }
  function onPointerMove(e) {
    if (e.pointerType === 'touch') return
    const code = raycastKey(e.clientX, e.clientY)
    if (code !== hoverCode) {
      hoverCode = code
      canvas.style.cursor = code ? 'pointer' : ''
    }
    state.pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
    state.pointer.ty = (e.clientY / window.innerHeight) * 2 - 1
    markDirty()
  }
  function onPointerUp(e) {
    const code = heldPointers.get(e.pointerId)
    if (code) {
      heldPointers.delete(e.pointerId)
      pressKey(code, false)
    }
  }
  function onPointerCancel(e) {
    const code = heldPointers.get(e.pointerId)
    if (code) {
      heldPointers.delete(e.pointerId)
      pressKey(code, false)
    }
  }
  function onPointerLeave() {
    for (const [id, code] of heldPointers) {
      heldPointers.delete(id)
      pressKey(code, false)
    }
    state.pointer.tx = 0
    state.pointer.ty = 0
    markDirty()
    if (hoverCode) {
      hoverCode = null
      canvas.style.cursor = ''
    }
  }

  // ----- input: real keyboard -----
  function typingTarget(e) {
    const t = e.target
    if (t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]')) return true
    if (document.querySelector('dialog[open]')) return true
    return false
  }
  function onKeyDown(e) {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
    if (typingTarget(e)) return
    if (!state.visible) return
    const k = keyByCode.get(e.code)
    if (!k) return
    if (!heldKeys.has(e.code)) {
      heldKeys.add(e.code)
      pressKey(e.code, true)
    }
  }
  function onKeyUp(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    if (!heldKeys.has(e.code)) return
    heldKeys.delete(e.code)
    pressKey(e.code, false)
  }
  function onWindowBlur() {
    releaseAll()
  }

  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerCancel)
  canvas.addEventListener('pointerleave', onPointerLeave)
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', onWindowBlur)

  // ----- visibility: pause when the hero is scrolled away -----
  let io = null
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        const vis = entries.some((en) => en.isIntersecting)
        state.visible = vis
        if (vis) {
          markDirty()
          requestFrame()
        }
      },
      { threshold: 0.01 }
    )
    io.observe(canvas)
  }
  const onVisChange = () => {
    if (!document.hidden) {
      markDirty()
      requestFrame()
    }
  }
  document.addEventListener('visibilitychange', onVisChange)

  const ro = 'ResizeObserver' in window ? new ResizeObserver(() => resize()) : null
  if (ro) ro.observe(canvas)

  // ----- audio (created lazily on a user gesture; OFF by default) -----
  let audioCtx = null
  let master = null
  let noiseBuf = null
  let lastSoundAt = 0
  let currentSwitch = 'graphite-t1'

  const SOUND_PROFILES = {
    'graphite-t1': { bodyTop: 150, bodyBot: 60, bodyGain: 0.3, noiseFreq: 760, noiseQ: 1.1, noiseGain: 0.19, noiseDur: 0.05, noiseType: 'bandpass', clickGain: 0.05, dur: 0.15 },
    'glass-l1': { bodyTop: 190, bodyBot: 82, bodyGain: 0.25, noiseFreq: 1450, noiseQ: 0.9, noiseGain: 0.17, noiseDur: 0.042, noiseType: 'bandpass', clickGain: 0.06, dur: 0.12 },
    'frost-s1': { bodyTop: 128, bodyBot: 54, bodyGain: 0.3, noiseFreq: 360, noiseQ: 0.7, noiseGain: 0.1, noiseDur: 0.07, noiseType: 'lowpass', clickGain: 0.0, dur: 0.18 },
  }

  function ensureAudio() {
    if (audioCtx) return true
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return false
    try {
      audioCtx = new AC()
      master = audioCtx.createGain()
      master.gain.value = 0.85
      master.connect(audioCtx.destination)
      const len = Math.floor(audioCtx.sampleRate * 0.12)
      noiseBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate)
      const data = noiseBuf.getChannelData(0)
      for (let i = 0; i < len; i += 1) data[i] = Math.random() * 2 - 1
      return true
    } catch (err) {
      audioCtx = null
      return false
    }
  }

  function playSwitchSound(switchId = currentSwitch) {
    if (!state.soundOn) return false
    if (!ensureAudio()) return false
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {})
    const now = performance.now()
    if (now - lastSoundAt < 24) return false
    lastSoundAt = now
    const p = SOUND_PROFILES[switchId] || SOUND_PROFILES['graphite-t1']
    const t = audioCtx.currentTime + 0.002

    // low body thump
    const osc = audioCtx.createOscillator()
    const og = audioCtx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(p.bodyTop, t)
    osc.frequency.exponentialRampToValueAtTime(p.bodyBot, t + 0.055)
    og.gain.setValueAtTime(0.0001, t)
    og.gain.exponentialRampToValueAtTime(p.bodyGain, t + 0.005)
    og.gain.exponentialRampToValueAtTime(0.0001, t + p.dur)
    osc.connect(og).connect(master)
    osc.start(t)
    osc.stop(t + p.dur + 0.03)

    // filtered noise knock
    const src = audioCtx.createBufferSource()
    src.buffer = noiseBuf
    const filt = audioCtx.createBiquadFilter()
    filt.type = p.noiseType
    filt.frequency.value = p.noiseFreq
    filt.Q.value = p.noiseQ
    const ng = audioCtx.createGain()
    ng.gain.setValueAtTime(p.noiseGain, t)
    ng.gain.exponentialRampToValueAtTime(0.0001, t + p.noiseDur)
    src.connect(filt).connect(ng).connect(master)
    src.start(t)
    src.stop(t + p.noiseDur + 0.03)

    // spring click
    if (p.clickGain > 0) {
      const csrc = audioCtx.createBufferSource()
      csrc.buffer = noiseBuf
      const hp = audioCtx.createBiquadFilter()
      hp.type = 'highpass'
      hp.frequency.value = 3200
      const cg = audioCtx.createGain()
      cg.gain.setValueAtTime(p.clickGain, t)
      cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.012)
      csrc.connect(hp).connect(cg).connect(master)
      csrc.start(t)
      csrc.stop(t + 0.04)
    }
    return true
  }

  function playKeySound() {
    playSwitchSound(currentSwitch)
  }

  // ----- public API -----
  function setMode(mode) {
    if (!MODE_COLORS[mode]) return false
    state.mode = mode
    accentTarget.set(MODE_COLORS[mode])
    if (stageEl) stageEl.style.setProperty('--glow', MODE_COLORS[mode])
    if (reducedMotion) {
      // snap colour + update immediately for the single rendered frame
      accent.copy(accentTarget)
    }
    markDirty()
    requestFrame(true)
    return true
  }

  function setSound(on) {
    state.soundOn = !!on
    if (on) {
      if (!ensureAudio()) {
        state.soundOn = false
        return false
      }
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {})
    }
    return state.soundOn
  }

  function setSwitch(id) {
    if (SOUND_PROFILES[id]) currentSwitch = id
  }

  function keyPoint(code) {
    const k = keyByCode.get(code)
    if (!k) return null
    const v = new THREE.Vector3()
    k.mesh.getWorldPosition(v)
    v.y += 0.45
    v.project(camera)
    const rect = canvas.getBoundingClientRect()
    return {
      x: rect.left + ((v.x + 1) / 2) * rect.width,
      y: rect.top + ((1 - v.y) / 2) * rect.height,
      onScreen: v.z < 1 && Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1,
    }
  }

  function getDebug() {
    return {
      webgl: true,
      softGL,
      renderer: rendererName,
      keys: keys.length,
      codes: keys.map((k) => k.code),
      pressed: state.pressed,
      maxDepth: Number(state.maxDepth.toFixed(4)),
      glowSum: Number(state.glowSum.toFixed(3)),
      ripple: Number(state.ripple.toFixed(3)),
      mode: state.mode,
      soundOn: state.soundOn,
      interactions: state.interactions,
      frames: state.frames,
      loops: state.loops,
      visible: state.visible,
      reducedMotion,
      width: state.width,
      height: state.height,
      aspect: Number(state.aspect.toFixed(3)),
      yaw: board.rotation.y,
      camera: {
        x: Number(camera.position.x.toFixed(2)),
        y: Number(camera.position.y.toFixed(2)),
        z: Number(camera.position.z.toFixed(2)),
        fov: camera.fov,
      },
      accent: '#' + accent.getHexString(),
      audio: !!audioCtx,
      downCodes: keys.filter((k) => k.target === 1).map((k) => k.code),
      pointer: { x: Number(state.pointer.x.toFixed(3)), y: Number(state.pointer.y.toFixed(3)), tx: Number(state.pointer.tx.toFixed(3)), ty: Number(state.pointer.ty.toFixed(3)) },
    }
  }

  // initial sizing + first render
  resize()

  const api = {
    getDebug,
    pressKey,
    releaseKey: (code) => pressKey(code, false),
    tapKey(code) {
      pressKey(code, true)
      setTimeout(() => pressKey(code, false), 110)
    },
    keyPoint,
    setMode,
    setSound,
    setSwitch,
    playSwitchSound,
    setPointer(x, y) {
      state.pointer.tx = x
      state.pointer.ty = y
      markDirty()
      requestFrame(true)
    },
    renderNow() {
      update(0)
      renderOnce()
      pendingRender = false
    },
    dispose() {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      if (io) io.disconnect()
      if (ro) ro.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerCancel)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onWindowBlur)
      document.removeEventListener('visibilitychange', onVisChange)
      try {
        if (audioCtx) audioCtx.close()
      } catch (err) {
        /* ignore */
      }
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material) {
          const ms = Array.isArray(o.material) ? o.material : [o.material]
          ms.forEach((m) => {
            if (m.map && m.map !== glowTex && m.map !== shadowTex && m.map !== atlas.tex) m.map.dispose()
            m.dispose()
          })
        }
      })
      glowTex.dispose()
      shadowTex.dispose()
      atlas.tex.dispose()
      if (scene.environment) scene.environment.dispose()
      renderer.dispose()
    },
  }

  return { api, dispose: api.dispose }
}

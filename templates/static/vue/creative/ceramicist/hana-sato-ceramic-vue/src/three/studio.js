// Hana Sato · Studio — the ceramic still life.
//
// A fully procedural Three.js scene: one hand-thrown chawan (tea bowl) and a
// companion yunomi (tea cup) built with LatheGeometry from hand-set profiles,
// deformed with low-order angular harmonics for an organic, warped rim, and
// dressed with high-resolution procedural stoneware albedo / roughness / bump
// maps drawn on canvas at boot. Soft three-point studio lighting plus a warm
// rim light and a RoomEnvironment PMREM map let the glaze catch real specular
// sheen. Everything below is generated in code: no models, no photos, no CDN.

import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { GLAZES } from '../data/pieces.js'

const DEG = Math.PI / 180
const FOV = 30
const BG = 0x0e1a18

// Camera rig framing
const TARGET_BASE = new THREE.Vector3(0.2, 0.42, 0)

// Glaze params flattened for tweening
function glazeParams(g) {
  return {
    color: new THREE.Color(g.hex),
    roughness: g.roughness,
    metalness: g.metalness,
    clearcoat: g.clearcoat,
    clearcoatRoughness: g.clearcoatRoughness,
    envMapIntensity: g.sheen,
  }
}

/* ------------------------------------------------------------------------- */
/* helpers                                                                    */
/* ------------------------------------------------------------------------- */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const lerp = (a, b, t) => a + (b - a) * t
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const damp = (lambda, dt) => 1 - Math.exp(-lambda * dt)

function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

/* ------------------------------------------------------------------------- */
/* procedural stoneware textures                                              */
/* ------------------------------------------------------------------------- */
// The lathe UV runs u = around the vessel, v = along the profile (foot to rim
// to inner well). Every mark is painted wrapped in u so the ring reads as a
// continuous band around the bowl.
function makeStonewareMaps(size, aniso) {
  const W = size
  const H = size
  const rand = rng(20261223)

  const wrapBlob = (ctx, x, y, r, fn) => {
    fn(ctx, x, y, r)
    if (x < r) fn(ctx, x + W, y, r)
    if (x > W - r) fn(ctx, x - W, y, r)
  }

  // --- albedo mottle (near-white; multiplied by the glaze colour) ---------
  const albedo = makeCanvas(W, H)
  {
    const c = albedo.getContext('2d')
    c.fillStyle = 'rgb(244, 243, 240)'
    c.fillRect(0, 0, W, H)

    // broad soft mottling
    for (let i = 0; i < 150; i++) {
      const x = rand() * W
      const y = rand() * H
      const r = 26 + rand() * 90
      const light = rand() > 0.5
      const a = 0.02 + rand() * 0.045
      wrapBlob(c, x, y, r, (ctx, xx, yy, rr) => {
        const g = ctx.createRadialGradient(xx, yy, 0, xx, yy, rr)
        g.addColorStop(0, light ? `rgba(255,255,255,${a})` : `rgba(96,88,78,${a})`)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(xx - rr, yy - rr, rr * 2, rr * 2)
      })
    }

    // throwing rings: horizontal bands with a faint wobble
    for (let y = 0; y < H; y += 2) {
      const band = Math.sin(y * 0.052) * 0.5 + Math.sin(y * 0.019 + 1.3) * 0.5
      const a = 0.028 * (0.5 + 0.5 * band)
      c.fillStyle = band > 0 ? `rgba(70,60,50,${a})` : `rgba(255,255,255,${a})`
      c.fillRect(0, y + Math.sin(y * 0.03) * 1.2, W, 1)
    }

    // fine iron speckles
    for (let i = 0; i < 1100; i++) {
      const x = rand() * W
      const y = rand() * H
      const r = 0.4 + rand() * 0.95
      const a = 0.05 + rand() * 0.13
      wrapBlob(c, x, y, r, (ctx, xx, yy, rr) => {
        ctx.fillStyle = `rgba(52, 40, 30, ${a})`
        ctx.beginPath()
        ctx.arc(xx, yy, rr, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    // fine grain
    const img = c.getImageData(0, 0, W, H)
    const d = img.data
    for (let i = 0; i < d.length; i += 4) {
      const n = (rand() - 0.5) * 14
      d[i] = clamp(d[i] + n, 0, 255)
      d[i + 1] = clamp(d[i + 1] + n, 0, 255)
      d[i + 2] = clamp(d[i + 2] + n, 0, 255)
    }
    c.putImageData(img, 0, 0)
  }

  // --- roughness variation (near 0.9; multiplies material.roughness) ------
  // Kept as soft throwing bands + grain only: speckled roughness reads as
  // stray glossy dots on the very glossy glazes.
  const rough = makeCanvas(W, H)
  {
    const c = rough.getContext('2d')
    c.fillStyle = 'rgb(232, 232, 232)'
    c.fillRect(0, 0, W, H)
    for (let y = 0; y < H; y += 2) {
      const band = Math.sin(y * 0.052) * 0.5 + Math.sin(y * 0.019 + 1.3) * 0.5
      c.fillStyle = band > 0 ? `rgba(170,170,170,${0.06 + 0.06 * band})` : 'rgba(255,255,255,0.05)'
      c.fillRect(0, y, W, 1)
    }
    const img = c.getImageData(0, 0, W, H)
    const d = img.data
    for (let i = 0; i < d.length; i += 4) {
      const n = (rand() - 0.5) * 22
      const v = clamp(d[i] + n, 150, 255)
      d[i] = d[i + 1] = d[i + 2] = v
    }
    c.putImageData(img, 0, 0)
  }

  // --- bump height ---------------------------------------------------------
  const bump = makeCanvas(W, H)
  {
    const c = bump.getContext('2d')
    c.fillStyle = 'rgb(128, 128, 128)'
    c.fillRect(0, 0, W, H)
    // throwing rings (gentle ridges)
    for (let y = 0; y < H; y += 2) {
      const band = Math.sin(y * 0.052) * 0.5 + Math.sin(y * 0.019 + 1.3) * 0.5
      const v = band > 0 ? 150 : 112
      c.fillStyle = `rgba(${v},${v},${v},0.22)`
      c.fillRect(0, y, W, 1)
    }
    // fine grain only: even, hand-smoothed stoneware surface without crater
    // dots that would stretch along the lathe UV inside the well
    const img = c.getImageData(0, 0, W, H)
    const d = img.data
    for (let i = 0; i < d.length; i += 4) {
      const n = (rand() - 0.5) * 34
      const v = clamp(d[i] + n, 20, 235)
      d[i] = d[i + 1] = d[i + 2] = v
    }
    c.putImageData(img, 0, 0)
  }

  const make = (canvas, srgb) => {
    const t = new THREE.CanvasTexture(canvas)
    t.wrapS = THREE.RepeatWrapping
    t.wrapT = THREE.ClampToEdgeWrapping
    t.repeat.set(2, 1)
    t.anisotropy = aniso
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace
    t.needsUpdate = true
    return t
  }

  return {
    map: make(albedo, true),
    roughnessMap: make(rough, false),
    bumpMap: make(bump, false),
  }
}

function makeRadialTexture(size, stops) {
  const c = makeCanvas(size, size)
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  for (const [o, col] of stops) g.addColorStop(o, col)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.needsUpdate = true
  return t
}

/* ------------------------------------------------------------------------- */
/* vessel geometry                                                            */
/* ------------------------------------------------------------------------- */
// Sample a smooth profile through the hand-set control points.
function sampleProfile(points, samples) {
  const curve = new THREE.SplineCurve(points.map(([x, y]) => new THREE.Vector2(x, y)))
  return curve.getPoints(samples)
}

function buildProfile(kind) {
  if (kind === 'chawan') {
    // foot ring (thrown, trimmed) -> generous bowl wall -> rolled rim -> inner well
    const ctrl = [
      [0.0, 0.062], [0.262, 0.062], [0.296, 0.018], [0.332, 0.02], [0.345, 0.108],
      [0.332, 0.142], [0.386, 0.156], [0.476, 0.196], [0.606, 0.282], [0.742, 0.402],
      [0.862, 0.532], [0.952, 0.642], [0.996, 0.7], [0.992, 0.718], [0.958, 0.71],
      [0.918, 0.632], [0.83, 0.506], [0.708, 0.376], [0.552, 0.262], [0.372, 0.196],
      [0.19, 0.172], [0.0, 0.168],
    ]
    const outerRows = 96
    const innerFromRow = 104
    return { ctrl, outerRows, innerFromRow, totalRows: 132, rimY: 0.718, height: 0.72 }
  }
  // yunomi: narrower, taller, gently flared lip
  const ctrl = [
    [0.0, 0.05], [0.212, 0.05], [0.244, 0.014], [0.278, 0.016], [0.292, 0.094],
    [0.284, 0.126], [0.318, 0.148], [0.376, 0.224], [0.44, 0.396], [0.486, 0.598],
    [0.522, 0.79], [0.55, 0.928], [0.566, 0.972], [0.556, 0.99], [0.526, 0.976],
    [0.498, 0.912], [0.462, 0.752], [0.414, 0.582], [0.352, 0.404], [0.268, 0.238],
    [0.15, 0.162], [0.0, 0.156],
  ]
  return { ctrl, outerRows: 88, innerFromRow: 96, totalRows: 120, rimY: 0.99, height: 0.99 }
}

function deformOrganic(geom, spec, amplitude = 1) {
  const pos = geom.attributes.position
  const count = pos.count
  const { rimY, height } = spec
  for (let i = 0; i < count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    const theta = Math.atan2(z, x)
    const w = smoothstep(height * 0.26, rimY, y)
    const rw = smoothstep(height * 0.52, rimY, y)
    // integer harmonics keep the seam (theta = ±PI) continuous
    const k =
      1 +
      amplitude *
        (0.03 * Math.sin(2 * theta + 0.7) +
          0.016 * Math.sin(3 * theta + 2.1) +
          0.007 * Math.sin(5 * theta + 0.3)) *
        w
    pos.setX(i, x * k)
    pos.setZ(i, z * k)
    pos.setY(i, y + amplitude * (0.019 * Math.sin(2 * theta + 0.25) + 0.011 * Math.sin(3 * theta + 2.6)) * rw)
  }
  geom.computeVertexNormals()

  // LatheGeometry stores vertices column-major: index = col * pointsLen + row
  // (col = 0..segments around, row = profile point). Average the duplicated
  // seam normals (col 0 and col segments) so the wrap stays invisible.
  const stride = spec.pointsLen
  const nrm = geom.attributes.normal
  const a = new THREE.Vector3()
  const b = new THREE.Vector3()
  for (let row = 0; row < stride; row++) {
    const i0 = row
    const i1 = spec.segments * stride + row
    a.fromBufferAttribute(nrm, i0)
    b.fromBufferAttribute(nrm, i1)
    a.add(b).normalize()
    nrm.setXYZ(i0, a.x, a.y, a.z)
    nrm.setXYZ(i1, a.x, a.y, a.z)
  }
  nrm.needsUpdate = true
  geom.computeBoundingSphere()
}

function paintVertexTones(geom, spec) {
  const pos = geom.attributes.position
  const count = pos.count
  const stride = spec.pointsLen
  const colors = new Float32Array(count * 3)
  const rim = spec.rimY
  for (let i = 0; i < count; i++) {
    const row = i % stride // profile point index (0 = base centre → rimIdx = crest → inner well)
    const y = pos.getY(i)
    let b
    if (row < spec.rimIdx) {
      // outer wall: a little lighter as the glaze thins toward the rim
      b = 0.86 + 0.14 * smoothstep(0.06, rim, y)
    } else {
      // inner well: glaze pools darker toward the centre
      b = 0.8 + 0.2 * smoothstep(0.14, rim, y)
    }
    const rimness = smoothstep(rim * 0.86, rim, y)
    // a whisper of warm "glaze break" on the lip
    colors[i * 3] = clamp(b + 0.03 * rimness, 0, 1.2)
    colors[i * 3 + 1] = clamp(b + 0.008 * rimness, 0, 1.2)
    colors[i * 3 + 2] = clamp(b - 0.05 * rimness, 0, 1.2)
  }
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3))
}

function buildVessel(kind, segments, profileSamples, deformation) {
  const spec = buildProfile(kind)
  spec.segments = segments
  const pts = sampleProfile(spec.ctrl, profileSamples)
  spec.pointsLen = pts.length
  let rimIdx = 0
  for (let i = 1; i < pts.length; i++) {
    if (pts[i].y > pts[rimIdx].y) rimIdx = i
  }
  spec.rimIdx = rimIdx
  // gentle hand-thrown ripple along the wall
  const ripple = pts.map((p) => {
    const fade = smoothstep(0.08, 0.2, p.y)
    const k = 1 + 0.0035 * Math.sin(p.y * 46 + 0.9) * fade
    return new THREE.Vector2(p.x * k, p.y)
  })
  const geom = new THREE.LatheGeometry(ripple, segments)
  deformOrganic(geom, spec, deformation)
  paintVertexTones(geom, spec)
  geom.computeBoundingSphere()

  // a thin, separate foot band left unglazed — matte stoneware clay
  const footCtrl = spec.ctrl.slice(0, 7).map(([x, y], i) => new THREE.Vector2(x * 1.003 + (i === 0 ? 0.0 : 0.004), y))
  const footPts = new THREE.SplineCurve(footCtrl).getPoints(24)
  const footGeom = new THREE.LatheGeometry(footPts, Math.max(48, Math.round(segments * 0.6)))
  footGeom.computeVertexNormals()
  return { geom, footGeom, spec }
}

/* ------------------------------------------------------------------------- */
/* engine                                                                     */
/* ------------------------------------------------------------------------- */
export function createStudio({ canvas, reducedMotion = false, onFirstFrame }) {
  const gl = canvas.getContext('webgl2', {
    antialias: true,
    alpha: false,
    depth: true,
    stencil: false,
    powerPreference: 'high-performance',
  }) || canvas.getContext('webgl', { antialias: true, alpha: false })

  if (!gl) throw new Error('WebGL unavailable')

  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: false })
  renderer.setClearColor(BG, 1)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.06
  renderer.shadowMap.enabled = false

  // Detect a software rasteriser (headless CI / no GPU) and step quality down.
  let softGL = false
  try {
    const dbg = gl.getExtension('WEBGL_debug_renderer_info')
    const name = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : ''
    softGL = /swiftshader|llvmpipe|software|basic render/i.test(String(name))
  } catch (_) {}

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(BG)
  scene.fog = new THREE.FogExp2(BG, 0.022)

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60)

  // Environment reflections (neutral studio softboxes)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envScene = new RoomEnvironment()
  const envRT = pmrem.fromScene(envScene, 0.04)
  scene.environment = envRT.texture
  envScene.traverse((o) => {
    if (o.isMesh) {
      o.geometry?.dispose?.()
      if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose())
      else o.material?.dispose?.()
    }
  })
  pmrem.dispose()

  // Three-point studio lighting + warm rim
  const hemi = new THREE.HemisphereLight(0x9fb8b1, 0x0e1a18, 0.42)
  scene.add(hemi)

  const key = new THREE.DirectionalLight(0xfff1e0, 2.9)
  key.position.set(-3.1, 4.6, 3.9)
  scene.add(key)

  const fill = new THREE.DirectionalLight(0xbcd8d0, 0.62)
  fill.position.set(3.8, 1.5, 2.7)
  scene.add(fill)

  const rimLight = new THREE.DirectionalLight(0xffd9bf, 3.4)
  rimLight.position.set(1.7, 2.7, -4.6)
  scene.add(rimLight)

  const rimCool = new THREE.DirectionalLight(0x8fc7b8, 1.1)
  rimCool.position.set(-3.4, 1.8, -3.6)
  scene.add(rimCool)

  // Textures
  const texSize = softGL ? 512 : 1024
  const aniso = Math.min(4, renderer.capabilities.getMaxAnisotropy())
  const maps = makeStonewareMaps(texSize, aniso)

  // Shared glazed material (both vessels carry the same glaze family)
  const material = new THREE.MeshPhysicalMaterial({
    color: GLAZES[0].hex,
    roughness: GLAZES[0].roughness,
    metalness: GLAZES[0].metalness,
    clearcoat: GLAZES[0].clearcoat,
    clearcoatRoughness: GLAZES[0].clearcoatRoughness,
    envMapIntensity: GLAZES[0].sheen,
    ior: 1.5,
    specularIntensity: 1.0,
    map: maps.map,
    roughnessMap: maps.roughnessMap,
    bumpMap: maps.bumpMap,
    bumpScale: 0.009,
    vertexColors: true,
    side: THREE.FrontSide,
  })

  const clay = new THREE.MeshStandardMaterial({
    color: 0x7c6b58,
    roughness: 0.95,
    metalness: 0,
    envMapIntensity: 0.32,
    side: THREE.DoubleSide,
  })

  // Vessels
  const segments = softGL ? 64 : 168
  const chawan = buildVessel('chawan', segments, softGL ? 56 : 112, 1.0)
  const yunomi = buildVessel('yunomi', segments, softGL ? 48 : 104, 0.72)

  const bowlSpin = new THREE.Group()
  const bowlMesh = new THREE.Mesh(chawan.geom, material)
  bowlMesh.frustumCulled = false
  const bowlFoot = new THREE.Mesh(chawan.footGeom, clay)
  bowlSpin.add(bowlMesh, bowlFoot)
  bowlSpin.position.set(-0.36, 0, 0.06)

  const cupSpin = new THREE.Group()
  const cupMesh = new THREE.Mesh(yunomi.geom, material)
  cupMesh.frustumCulled = false
  const cupFoot = new THREE.Mesh(yunomi.footGeom, clay)
  cupSpin.add(cupMesh, cupFoot)
  cupSpin.position.set(0.98, 0, -0.42)

  const vessels = new THREE.Group()
  vessels.add(bowlSpin, cupSpin)
  scene.add(vessels)

  // A quiet pool of jade light + two soft contact shadows ground the pair
  const poolTex = makeRadialTexture(256, [
    [0, 'rgba(74, 112, 101, 0.42)'],
    [0.45, 'rgba(52, 86, 77, 0.24)'],
    [1, 'rgba(14, 26, 24, 0)'],
  ])
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(7.4, 5.4),
    new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, opacity: 0.9 })
  )
  pool.rotation.x = -Math.PI / 2
  pool.position.set(0.3, -0.03, -0.1)
  scene.add(pool)

  const shadowTex = makeRadialTexture(256, [
    [0, 'rgba(2, 6, 5, 0.62)'],
    [0.52, 'rgba(2, 6, 5, 0.36)'],
    [1, 'rgba(2, 6, 5, 0)'],
  ])
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })

  const bowlShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 2.4), shadowMat)
  bowlShadow.rotation.x = -Math.PI / 2
  bowlShadow.position.set(bowlSpin.position.x + 0.03, 0.002, bowlSpin.position.z + 0.05)
  scene.add(bowlShadow)

  const cupShadow = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.5), shadowMat.clone())
  cupShadow.material.opacity = 0.9
  cupShadow.rotation.x = -Math.PI / 2
  cupShadow.position.set(cupSpin.position.x + 0.02, 0.002, cupSpin.position.z + 0.04)
  scene.add(cupShadow)

  // Material tween state
  const matCur = glazeParams(GLAZES[0])
  const matTgt = glazeParams(GLAZES[0])
  let glazeId = GLAZES[0].id

  const applyMaterial = () => {
    material.color.copy(matCur.color)
    material.roughness = matCur.roughness
    material.metalness = matCur.metalness
    material.clearcoat = matCur.clearcoat
    material.clearcoatRoughness = matCur.clearcoatRoughness
    material.envMapIntensity = matCur.envMapIntensity
  }
  applyMaterial()

  // Engine state
  const state = {
    frames: 0,
    redraws: 0,
    yaw: 0,
    yawTarget: 0,
    yawUser: 0,
    pitch: 0,
    pitchTarget: 0,
    pitchUser: 0,
    orbit: 0,
    orbitTarget: 0,
    camAz: 0,
    camEl: 0,
    dist: 5,
    dragging: false,
    lastX: 0,
    lastY: 0,
    width: 1,
    height: 1,
    visibleH: 1,
    fitDist: 5,
    tris: 0,
    running: false,
    active: true,
    first: false,
  }

  const triCount = (g) => (g.index ? g.index.count : g.attributes.position.count) / 3
  state.tris = Math.round(triCount(chawan.geom) + triCount(yunomi.geom) + triCount(chawan.footGeom) + triCount(yunomi.footGeom))

  // Responsive framing: on narrow screens the yunomi tucks behind the chawan
  // and the camera frames the pair tighter; on wide screens they sit side by side.
  let lookX = 0.22
  let narrow = false

  function layout() {
    const w = window.innerWidth
    const h = window.innerHeight
    state.width = w
    state.height = h
    renderer.setPixelRatio(softGL ? 0.72 : Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(w, h, false)
    const aspect = w / h
    narrow = aspect < 0.85
    if (narrow) {
      cupSpin.position.set(0.62, 0, -0.54)
      cupSpin.scale.setScalar(0.9)
      lookX = -0.115
    } else {
      cupSpin.position.set(0.98, 0, -0.42)
      cupSpin.scale.setScalar(1)
      lookX = 0.2
    }
    bowlShadow.position.set(bowlSpin.position.x + 0.03, 0.002, bowlSpin.position.z + 0.05)
    cupShadow.position.set(cupSpin.position.x + 0.02, 0.002, cupSpin.position.z + 0.04)
    const targetW = narrow ? 2.78 : 4.3
    state.fitDist = Math.max(3.95, targetW / (2 * Math.tan((FOV * DEG) / 2) * aspect))
    state.visibleH = 2 * state.fitDist * Math.tan((FOV * DEG) / 2)
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    updateCamera()
  }

  const tmpTarget = new THREE.Vector3()
  const isShort = () => state.height < 560

  function updateCamera() {
    const p = state.orbit
    const az = lerp(0.04, 0.66, p) + state.pitchUser * 0.55
    const el = lerp(0.255, 0.36, p) + state.pitch
    const zoom = lerp(1.0, narrow ? 1.04 : 1.18, p)
    // shift > 0 lifts the vessels on screen; in the study they sit lower on
    // wide screens so the copy in the top-left corner keeps its air.
    const shift = narrow ? lerp(0.015, 0.005, p) : isShort() ? lerp(0.02, 0.0, p) : lerp(0.02, -0.075, p)
    const lookXNow = narrow ? lookX : lerp(0.2, -0.1, p)
    const d = state.fitDist * zoom
    tmpTarget.set(lookXNow, TARGET_BASE.y - shift * state.visibleH, 0)
    camera.position.set(
      tmpTarget.x + Math.sin(az) * Math.cos(el) * d,
      tmpTarget.y + Math.sin(el) * d,
      tmpTarget.z + Math.cos(az) * Math.cos(el) * d
    )
    camera.lookAt(tmpTarget)
    state.camAz = az
    state.camEl = el
    state.dist = d
  }

  function render() {
    updateCamera()
    renderer.render(scene, camera)
    state.frames++
    if (!state.first) {
      state.first = true
      onFirstFrame?.()
    }
  }

  /* ----------------------------------------------------------------------- */
  /* interaction                                                              */
  /* ----------------------------------------------------------------------- */
  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return
    state.dragging = true
    state.lastX = e.clientX
    state.lastY = e.clientY
    canvas.classList.add('is-dragging')
    try {
      canvas.setPointerCapture(e.pointerId)
    } catch (_) {}
  }
  const onPointerMove = (e) => {
    if (!state.dragging) return
    const dx = e.clientX - state.lastX
    const dy = e.clientY - state.lastY
    state.lastX = e.clientX
    state.lastY = e.clientY
    state.yawTarget += dx * 0.0062
    state.yawUser += dx * 0.0062
    state.pitchTarget = clamp(state.pitchTarget + dy * 0.0026, -0.1, 0.3)
    state.pitchUser = clamp(state.pitchUser + dy * 0.0015, -0.06, 0.16)
    if (reducedMotion) {
      state.yaw = state.yawTarget
      state.pitch = state.pitchTarget
      state.redraws++
      render()
    }
  }
  const onPointerUp = () => {
    state.dragging = false
    canvas.classList.remove('is-dragging')
  }
  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointercancel', onPointerUp)
  canvas.addEventListener('lostpointercapture', onPointerUp)

  const onResize = () => {
    layout()
    if (reducedMotion) {
      render()
    }
  }
  window.addEventListener('resize', onResize)

  /* ----------------------------------------------------------------------- */
  /* loop                                                                     */
  /* ----------------------------------------------------------------------- */
  let raf = 0
  let lastT = 0
  let acc = 0
  const frameInterval = softGL ? 1 / 30 : 0

  function step(t) {
    raf = requestAnimationFrame(step)
    if (document.hidden || !state.active) {
      lastT = 0
      return
    }
    if (!lastT) lastT = t
    let dt = (t - lastT) / 1000
    lastT = t
    // Cap generously: on software GL a frame can take 150–250 ms, and a tight
    // 50 ms cap would make every tween crawl in slow motion.
    dt = Math.min(dt, 0.3)

    // auto-rotation: slow, continuous, gentle
    if (!state.dragging) state.yawTarget += 0.11 * dt

    const k = damp(7.5, dt)
    state.yaw += (state.yawTarget - state.yaw) * k
    state.pitch += (state.pitchTarget - state.pitch) * damp(6, dt)
    state.orbit += (state.orbitTarget - state.orbit) * damp(6.5, dt)

    const kt = damp(4.2, dt)
    matCur.color.lerp(matTgt.color, kt)
    matCur.roughness += (matTgt.roughness - matCur.roughness) * kt
    matCur.metalness += (matTgt.metalness - matCur.metalness) * kt
    matCur.clearcoat += (matTgt.clearcoat - matCur.clearcoat) * kt
    matCur.clearcoatRoughness += (matTgt.clearcoatRoughness - matCur.clearcoatRoughness) * kt
    matCur.envMapIntensity += (matTgt.envMapIntensity - matCur.envMapIntensity) * kt
    applyMaterial()

    bowlSpin.rotation.y = state.yaw
    cupSpin.rotation.y = state.yaw * 0.92 + 0.35

    if (softGL) {
      acc += dt
      if (acc < frameInterval) return
      acc = 0
    }
    render()
  }

  function start() {
    if (reducedMotion) {
      // one static frame, redrawn only on interaction changes
      layout()
      render()
      return
    }
    if (state.running) return
    state.running = true
    lastT = 0
    raf = requestAnimationFrame(step)
  }
  function stop() {
    state.running = false
    cancelAnimationFrame(raf)
  }

  /* ----------------------------------------------------------------------- */
  /* public API                                                               */
  /* ----------------------------------------------------------------------- */
  function setGlaze(id, opts = {}) {
    const g = GLAZES.find((x) => x.id === id)
    if (!g) return
    glazeId = g.id
    const p = glazeParams(g)
    matTgt.color.copy(p.color)
    matTgt.roughness = p.roughness
    matTgt.metalness = p.metalness
    matTgt.clearcoat = p.clearcoat
    matTgt.clearcoatRoughness = p.clearcoatRoughness
    matTgt.envMapIntensity = p.envMapIntensity
    if (reducedMotion || opts.immediate) {
      matCur.color.copy(p.color)
      matCur.roughness = p.roughness
      matCur.metalness = p.metalness
      matCur.clearcoat = p.clearcoat
      matCur.clearcoatRoughness = p.clearcoatRoughness
      matCur.envMapIntensity = p.envMapIntensity
      applyMaterial()
      if (reducedMotion) {
        state.redraws++
        render()
      }
    }
  }

  function setOrbit(p) {
    state.orbitTarget = clamp(p, 0, 1)
    if (reducedMotion) {
      state.orbit = state.orbitTarget
      state.redraws++
      render()
    }
  }

  function setActive(v) {
    state.active = !!v
    if (state.active && reducedMotion) render()
  }

  function snapshot() {
    const c = matCur.color
    return {
      ok: true,
      soft: softGL,
      frames: state.frames,
      redraws: state.redraws,
      tris: state.tris,
      textureSize: texSize,
      glaze: glazeId,
      color: '#' + c.getHexString(),
      targetColor: '#' + matTgt.color.getHexString(),
      roughness: +matCur.roughness.toFixed(4),
      metalness: +matCur.metalness.toFixed(4),
      clearcoat: +matCur.clearcoat.toFixed(4),
      clearcoatRoughness: +matCur.clearcoatRoughness.toFixed(4),
      sheen: +matCur.envMapIntensity.toFixed(4),
      targetRoughness: matTgt.roughness,
      targetMetalness: matTgt.metalness,
      targetSheen: matTgt.envMapIntensity,
      yaw: +state.yaw.toFixed(4),
      yawUser: +state.yawUser.toFixed(4),
      pitchUser: +state.pitchUser.toFixed(4),
      orbit: +state.orbit.toFixed(4),
      orbitTarget: state.orbitTarget,
      camAz: +state.camAz.toFixed(4),
      camEl: +state.camEl.toFixed(4),
      dist: +state.dist.toFixed(3),
      dragging: state.dragging,
      running: state.running,
      active: state.active,
      hidden: document.hidden,
      rimRadius: chawan.spec.ctrl[12][0],
      height: chawan.spec.height,
    }
  }

  // Render one frame and read back a central patch of the framebuffer: proves
  // the canvas is actually painting the vessel and gives a cheap pixel hash to
  // compare across glaze changes.
  function probe() {
    updateCamera()
    renderer.render(scene, camera)
    const w = renderer.domElement.width
    const h = renderer.domElement.height
    const n = Math.max(32, Math.min(140, Math.floor(Math.min(w, h) * 0.22)))
    const x = Math.floor(w / 2 - n / 2)
    const y = Math.floor(h / 2 - n / 2 + h * 0.02)
    const buf = new Uint8Array(n * n * 4)
    try {
      gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, buf)
    } catch (_) {
      return { hash: 0, mean: [0, 0, 0], lit: 0, n: 0, w, h }
    }
    let hash = 2166136261
    let r = 0
    let g = 0
    let b = 0
    let lit = 0
    for (let i = 0; i < buf.length; i += 4) {
      r += buf[i]
      g += buf[i + 1]
      b += buf[i + 2]
      // background is #0E1A18 (sum 64); anything brighter belongs to the vessel
      if (buf[i] + buf[i + 1] + buf[i + 2] > 104) lit++
      hash ^= buf[i] + (buf[i + 1] << 8) + (buf[i + 2] << 16)
      hash = Math.imul(hash, 16777619) >>> 0
    }
    const count = n * n
    return {
      hash: hash >>> 0,
      mean: [+(r / count).toFixed(2), +(g / count).toFixed(2), +(b / count).toFixed(2)],
      lit: +(lit / count).toFixed(4),
      n,
      w,
      h,
    }
  }

  function dispose() {
    stop()
    window.removeEventListener('resize', onResize)
    canvas.removeEventListener('pointerdown', onPointerDown)
    canvas.removeEventListener('pointermove', onPointerMove)
    canvas.removeEventListener('pointerup', onPointerUp)
    canvas.removeEventListener('pointercancel', onPointerUp)
    canvas.removeEventListener('lostpointercapture', onPointerUp)
    chawan.geom.dispose()
    chawan.footGeom.dispose()
    yunomi.geom.dispose()
    yunomi.footGeom.dispose()
    material.dispose()
    clay.dispose()
    maps.map.dispose()
    maps.roughnessMap.dispose()
    maps.bumpMap.dispose()
    envRT.dispose()
    renderer.dispose()
  }

  layout()
  start()

  const api = {
    snapshot,
    probe,
    setGlaze,
    setOrbit,
    setActive,
    dispose,
    get glaze() {
      return glazeId
    },
  }
  window.__hana = api
  return api
}

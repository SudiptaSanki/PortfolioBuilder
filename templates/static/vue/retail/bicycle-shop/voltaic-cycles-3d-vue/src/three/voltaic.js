// =============================================================================
// Voltaic Cycles — V—01 interactive 3D configurator engine (Three.js r170)
//
// A subject-native hero: a procedurally sculpted electric bike — hydroformed
// "Power Spine" frame with an integrated 540 Wh battery, hub-motor rear wheel,
// carbon belt drive, carbon/alloy cockpit and a technical turntable plinth.
// No photos, no cut-outs, no card grid: the object is built from swept tubes,
// torus tyres, hub shells and shader-driven wind-tunnel streamlines.
//
//   createVoltaicHero({ canvas, stage, reducedMotion, onReadout })
//     → { api, dispose }
//   api: setFinish(id) · setAssist(id) · setAero(bool) · resetView()
//        setScrollProgress(p) · sample() · snapshot() · info · state
// =============================================================================
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { FINISHES, ASSISTS } from '../data/platform.js'

const TAU = Math.PI * 2
const V3 = (x, y, z = 0) => new THREE.Vector3(x, y, z)

// ---------------------------------------------------------------------------
// Geometry helpers
// ---------------------------------------------------------------------------
/** Variable-radius swept tube along a Catmull-Rom curve (elliptical section). */
function sweepTube(points, opts = {}) {
  const {
    r = 0.02,
    rFn = null,
    radial = 12,
    tubular = 40,
    flatten = 1,
    tension = 0.5,
  } = opts
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', tension)
  const frames = curve.computeFrenetFrames(tubular, false)
  const pos = []
  const uv = []
  const idx = []
  const P = new THREE.Vector3()
  for (let i = 0; i <= tubular; i++) {
    const t = i / tubular
    curve.getPointAt(t, P)
    const N = frames.normals[i]
    const B = frames.binormals[i]
    const rad = rFn ? rFn(t) : r
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * TAU
      const cx = Math.cos(a) * rad
      const cy = Math.sin(a) * rad * flatten
      pos.push(P.x + N.x * cx + B.x * cy, P.y + N.y * cx + B.y * cy, P.z + N.z * cx + B.z * cy)
      uv.push(t, j / radial)
    }
  }
  for (let i = 0; i < tubular; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j
      const b = (i + 1) * (radial + 1) + j
      const c = (i + 1) * (radial + 1) + j + 1
      const d = i * (radial + 1) + j + 1
      idx.push(a, b, d, b, c, d)
    }
  }
  let geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo = mergeVertices(geo, 1e-4)
  geo.computeVertexNormals()
  return geo
}

function softShadowTexture() {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 128
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(128, 64, 4, 128, 64, 120)
  g.addColorStop(0, 'rgba(0,0,0,0.92)')
  g.addColorStop(0.45, 'rgba(0,0,0,0.62)')
  g.addColorStop(0.8, 'rgba(0,0,0,0.16)')
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.save()
  ctx.translate(128, 64)
  ctx.scale(1, 0.5)
  ctx.translate(-128, -64)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 128)
  ctx.restore()
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

// ---------------------------------------------------------------------------
// Wind-tunnel flow field (shared by streamlines and particles)
// ---------------------------------------------------------------------------
const CY = 0.64
function deflectAt(x, y0, z0) {
  const env = Math.exp(-Math.pow((x + 0.02) / 0.82, 2))
  const dyCore = Math.exp(-Math.pow((y0 - CY) / 0.5, 2))
  const zf = Math.exp(-Math.pow(z0 / 0.36, 2))
  const signY = y0 >= CY ? 1 : -1
  const push = 0.24 * env * dyCore * (0.45 + 0.55 * zf)
  const y = Math.max(0.04, y0 + signY * push)
  const signZ = z0 >= 0 ? 1 : -1
  const z = z0 + signZ * 0.2 * env * zf * (1 - dyCore * 0.55) * Math.min(1, Math.abs(z0) / 0.12)
  const speed = Math.min(1, 0.22 + 0.85 * env * dyCore * zf + 0.24 * env)
  return { y, z, speed }
}

const FLOW_GLSL = /* glsl */ `
  float envAt(float x){ return exp(-pow((x + 0.02) / 0.82, 2.0)); }
  float coreAt(float y){ return exp(-pow((y - 0.64) / 0.5, 2.0)); }
  float zAt(float z){ return exp(-pow(z / 0.36, 2.0)); }
  vec3 deflect(float x, float y0, float z0){
    float env = envAt(x);
    float dyCore = coreAt(y0);
    float zf = zAt(z0);
    float signY = y0 >= 0.64 ? 1.0 : -1.0;
    float y = max(0.04, y0 + signY * 0.24 * env * dyCore * (0.45 + 0.55 * zf));
    float signZ = z0 >= 0.0 ? 1.0 : -1.0;
    float z = z0 + signZ * 0.20 * env * zf * (1.0 - dyCore * 0.55) * min(1.0, abs(z0) / 0.12);
    float speed = min(1.0, 0.22 + 0.85 * env * dyCore * zf + 0.24 * env);
    return vec3(y, z, speed);
  }
`

// ---------------------------------------------------------------------------
// Main factory
// ---------------------------------------------------------------------------
export function createVoltaicHero({ canvas, stage, reducedMotion = false, onReadout = null }) {
  const finishById = (id) => FINISHES.find((f) => f.id === id) || FINISHES[0]
  const assistById = (id) => ASSISTS.find((a) => a.id === id) || ASSISTS[1]

  const state = {
    finish: 'titanium',
    assist: 'urban',
    aero: false,
    yaw: 0,
    yawUser: 0,
    pitchUser: 0,
    idleYaw: 0,
    scrollP: 0,
    frames: 0,
    drags: 0,
    aeroMix: 0,
    wheelAngle: 0,
    wheelSpeed: 0,
    soft: false,
  }

  // ---- renderer ----------------------------------------------------------
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08

  let glInfo = { renderer: 'unknown', soft: false }
  try {
    const gl = renderer.getContext()
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)
    const soft = /swiftshader|llvmpipe|software|basic render/i.test(String(name))
    glInfo = { renderer: String(name), soft }
    state.soft = soft
    if (soft) document.documentElement.classList.add('soft-gl')
  } catch (_) {}

  const DPR_MAX = state.soft ? 1 : Math.min(window.devicePixelRatio || 1, 1.75)
  renderer.setPixelRatio(DPR_MAX)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1.6, 0.1, 80)
  const TARGET = new THREE.Vector3(0, 0.74, 0)
  const BASE_YAW = 0.62
  const BASE_PITCH = 0.105
  let fitR = 3.6

  // ---- environment & lights ----------------------------------------------
  try {
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envScene = new RoomEnvironment()
    const envTex = pmrem.fromScene(envScene, 0.04).texture
    scene.environment = envTex
    pmrem.dispose()
    envScene.traverse?.((o) => {
      if (o.geometry) o.geometry.dispose?.()
      if (o.material) o.material.dispose?.()
    })
  } catch (_) {}

  const hemi = new THREE.HemisphereLight(0xc8d4ff, 0x0a0c11, 0.55)
  scene.add(hemi)
  const key = new THREE.DirectionalLight(0xffffff, 2.1)
  key.position.set(3.4, 5.2, 4.2)
  scene.add(key)
  const rimVolt = new THREE.DirectionalLight(0xc6ff3d, 1.9)
  rimVolt.position.set(-4.2, 2.4, -2.8)
  scene.add(rimVolt)
  const fillBlue = new THREE.DirectionalLight(0x3b82f6, 1.35)
  fillBlue.position.set(-3.2, 1.2, 3.6)
  scene.add(fillBlue)

  // ---- materials ---------------------------------------------------------
  const startFinish = finishById(state.finish)
  const mat = {
    frame: new THREE.MeshStandardMaterial({
      color: new THREE.Color(startFinish.hex),
      metalness: startFinish.metalness,
      roughness: startFinish.roughness,
      emissive: new THREE.Color(startFinish.emissive),
      emissiveIntensity: startFinish.emissiveStrength,
      envMapIntensity: 1.25,
    }),
    trim: new THREE.MeshStandardMaterial({
      color: new THREE.Color(startFinish.hex),
      metalness: 0.96,
      roughness: 0.2,
      envMapIntensity: 1.35,
    }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0e1014, metalness: 0.02, roughness: 0.92 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x15181e, metalness: 0.6, roughness: 0.48 }),
    fin: new THREE.MeshStandardMaterial({ color: 0x2b303a, metalness: 0.88, roughness: 0.36 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xa8afba, metalness: 1, roughness: 0.26, envMapIntensity: 1.3 }),
    chain: new THREE.MeshStandardMaterial({ color: 0x20242c, metalness: 0.7, roughness: 0.5 }),
    led: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C6FF3D'),
      emissive: new THREE.Color('#C6FF3D'),
      emissiveIntensity: 2.2,
      roughness: 0.35,
      metalness: 0.1,
      toneMapped: false,
    }),
    motorRing: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C6FF3D'),
      emissive: new THREE.Color('#C6FF3D'),
      emissiveIntensity: 1.7,
      roughness: 0.3,
      metalness: 0.25,
      toneMapped: false,
    }),
    stripe: new THREE.MeshBasicMaterial({ color: 0xc6ff3d, toneMapped: false, transparent: true, opacity: 0.85 }),
    lens: new THREE.MeshStandardMaterial({
      color: 0xf2f7ff,
      emissive: 0xcfe2ff,
      emissiveIntensity: 2.4,
      roughness: 0.12,
      metalness: 0.1,
      toneMapped: false,
    }),
  }

  // ---- bike assembly -----------------------------------------------------
  const bike = new THREE.Group()
  scene.add(bike)
  const add = (parent, geo, material, pos, rot) => {
    const m = new THREE.Mesh(geo, material)
    if (pos) m.position.set(pos[0], pos[1], pos[2] || 0)
    if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0)
    parent.add(m)
    return m
  }
  const tube = (pts, material, opts) => {
    const m = new THREE.Mesh(sweepTube(pts, opts), material)
    bike.add(m)
    return m
  }

  // Axles / key points
  const R_OUT = 0.355
  const REAR = [-0.565, R_OUT, 0]
  const FRONT = [0.565, R_OUT, 0]
  const BB = [-0.075, 0.3]
  const HTt = [0.405, 0.94]
  const HTb = [0.455, 0.775]
  const STt = [-0.245, 0.885]

  // — Wheels ---------------------------------------------------------------
  function buildWheel(isRear) {
    const g = new THREE.Group()
    const spin = new THREE.Group()
    g.add(spin)
    const tireCenterR = R_OUT - 0.033
    // Tyre
    add(spin, new THREE.TorusGeometry(tireCenterR, 0.033, 16, 72), mat.rubber)
    // Rim + reflective line
    add(spin, new THREE.TorusGeometry(0.283, 0.012, 10, 72), mat.trim)
    add(spin, new THREE.TorusGeometry(0.262, 0.006, 6, 64), mat.steel)
    add(spin, new THREE.TorusGeometry(0.298, 0.0028, 5, 72), mat.stripe)
    // Spokes (12 aero blades)
    const hubR = isRear ? 0.086 : 0.032
    const spokeLen = 0.27 - hubR
    const spokeGeo = new THREE.BoxGeometry(0.0105, spokeLen, 0.0045)
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU + (isRear ? 0.13 : 0.0)
      const midR = hubR + spokeLen / 2
      const s = add(spin, spokeGeo, mat.steel, [Math.cos(a) * midR, Math.sin(a) * midR, 0.006 * (k % 2 ? 1 : -1)])
      s.rotation.z = a - Math.PI / 2 + (k % 2 ? 0.16 : -0.16)
    }
    // Hub
    if (isRear) {
      const shell = add(spin, new THREE.CylinderGeometry(0.088, 0.088, 0.086, 40), mat.dark, [0, 0, 0], [Math.PI / 2, 0, 0])
      shell.name = 'hub-motor'
      for (let i = 0; i < 6; i++) {
        add(spin, new THREE.TorusGeometry(0.089, 0.0034, 6, 40), mat.fin, [0, 0, -0.032 + i * 0.0128])
      }
      add(spin, new THREE.CylinderGeometry(0.058, 0.058, 0.094, 32), mat.fin, [0, 0, 0], [Math.PI / 2, 0, 0])
      add(spin, new THREE.TorusGeometry(0.065, 0.0048, 8, 40), mat.motorRing, [0, 0, 0.047])
      add(spin, new THREE.TorusGeometry(0.065, 0.0048, 8, 40), mat.motorRing, [0, 0, -0.047])
      add(spin, new THREE.CylinderGeometry(0.022, 0.022, 0.1, 20), mat.steel, [0, 0, 0], [Math.PI / 2, 0, 0])
      // Rear sprocket
      add(spin, new THREE.TorusGeometry(0.046, 0.006, 8, 32), mat.steel, [0, 0, 0.055])
    } else {
      add(spin, new THREE.CylinderGeometry(0.032, 0.032, 0.088, 28), mat.fin, [0, 0, 0], [Math.PI / 2, 0, 0])
      add(spin, new THREE.TorusGeometry(0.034, 0.004, 6, 28), mat.motorRing, [0, 0, 0.045])
      add(spin, new THREE.TorusGeometry(0.034, 0.004, 6, 28), mat.motorRing, [0, 0, -0.045])
      add(spin, new THREE.CylinderGeometry(0.013, 0.013, 0.11, 16), mat.steel, [0, 0, 0], [Math.PI / 2, 0, 0])
    }
    // Brake rotor (left side)
    add(spin, new THREE.TorusGeometry(0.079, 0.0055, 6, 40), mat.steel, [0, 0, -0.05])
    add(spin, new THREE.TorusGeometry(0.046, 0.0055, 6, 32), mat.steel, [0, 0, -0.05])
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU
      add(spin, new THREE.BoxGeometry(0.036, 0.008, 0.004), mat.steel, [Math.cos(a) * 0.062, Math.sin(a) * 0.062, -0.05], [0, 0, a])
    }
    return { group: g, spin }
  }

  const rearWheel = buildWheel(true)
  rearWheel.group.position.set(REAR[0], REAR[1], 0)
  bike.add(rearWheel.group)
  const frontWheel = buildWheel(false)
  frontWheel.group.position.set(FRONT[0], FRONT[1], 0)
  bike.add(frontWheel.group)

  // — Frame ----------------------------------------------------------------
  // Power Spine down tube (battery inside)
  const spinePts = [V3(0.448, 0.79), V3(0.375, 0.655), V3(0.235, 0.52), V3(0.065, 0.405), V3(-0.075, 0.305)]
  tube(spinePts, mat.frame, {
    rFn: (t) => 0.042 + 0.036 * Math.pow(Math.sin(Math.PI * t), 1.15),
    radial: 18,
    tubular: 56,
    flatten: 0.66,
  })
  // Top tube
  tube(
    [V3(-0.245, 0.885), V3(-0.12, 0.905), V3(0.03, 0.925), V3(0.18, 0.935), V3(0.33, 0.942), V3(0.405, 0.935)],
    mat.frame,
    { rFn: (t) => 0.022 + 0.007 * Math.pow(Math.sin(Math.PI * t), 0.8), radial: 14, tubular: 40, flatten: 0.8 }
  )
  // Seat tube
  tube(
    [V3(-0.075, 0.3), V3(-0.115, 0.455), V3(-0.17, 0.65), V3(-0.225, 0.83), V3(-0.245, 0.885)],
    mat.frame,
    { rFn: (t) => 0.031 - 0.005 * t, radial: 14, tubular: 36, flatten: 0.85 }
  )
  // Head tube
  tube([V3(0.402, 0.95), V3(0.455, 0.775)], mat.frame, { r: 0.037, radial: 16, tubular: 8, flatten: 0.92 })
  // Headset rings
  const headDir = V3(HTb[0] - HTt[0], HTb[1] - HTt[1], 0).normalize()
  const qHead = new THREE.Quaternion().setFromUnitVectors(V3(0, 0, 1), headDir)
  const hsTop = add(bike, new THREE.TorusGeometry(0.039, 0.006, 8, 28), mat.dark, [HTt[0], HTt[1] + 0.004, 0])
  hsTop.quaternion.copy(qHead)
  const hsBot = add(bike, new THREE.TorusGeometry(0.041, 0.006, 8, 28), mat.dark, [HTb[0], HTb[1] - 0.002, 0])
  hsBot.quaternion.copy(qHead)

  // Battery side panel + charge LEDs (hugging the Power Spine)
  {
    const curve = new THREE.CatmullRomCurve3(spinePts, false, 'catmullrom', 0.5)
    const tP = 0.5
    const p = curve.getPointAt(tP)
    const tan = curve.getTangentAt(tP)
    const ang = Math.atan2(tan.y, tan.x)
    const rMid = 0.042 + 0.036 * Math.pow(Math.sin(Math.PI * tP), 1.15)
    const zOff = rMid * 0.66 + 0.0015
    for (const s of [-1, 1]) {
      const panel = new THREE.Group()
      panel.position.set(p.x, p.y, s * zOff)
      panel.rotation.z = ang
      bike.add(panel)
      const pill = new THREE.Mesh(new THREE.CapsuleGeometry(0.033, 0.17, 6, 12), mat.dark)
      pill.rotation.z = Math.PI / 2
      pill.scale.set(1, 1, 0.24)
      panel.add(pill)
      for (let k = 0; k < 4; k++) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.008, 0.005), mat.led)
        led.position.set(-0.02 + k * 0.03, 0, s * 0.0085)
        panel.add(led)
      }
    }
  }

  // Chainstays + seatstays
  for (const s of [-1, 1]) {
    tube(
      [V3(-0.075, 0.3, s * 0.036), V3(-0.2, 0.3, s * 0.052), V3(-0.4, 0.318, s * 0.06), V3(-0.545, 0.345, s * 0.056), V3(-0.565, 0.355, s * 0.052)],
      mat.frame,
      { rFn: (t) => 0.018 - 0.008 * t, radial: 12, tubular: 36, flatten: 0.62 }
    )
    tube(
      [V3(-0.235, 0.86, s * 0.028), V3(-0.33, 0.675, s * 0.045), V3(-0.46, 0.49, s * 0.055), V3(-0.565, 0.355, s * 0.052)],
      mat.frame,
      { rFn: (t) => 0.013 - 0.0045 * t, radial: 10, tubular: 32, flatten: 0.8 }
    )
    add(bike, new THREE.BoxGeometry(0.055, 0.05, 0.014), mat.frame, [REAR[0], REAR[1], s * 0.052])
    add(bike, new THREE.BoxGeometry(0.045, 0.04, 0.014), mat.frame, [FRONT[0], FRONT[1], s * 0.047])
  }

  // Fork
  add(bike, new THREE.CylinderGeometry(0.021, 0.021, 0.125, 18), mat.frame, [0.452, 0.766, 0], [Math.PI / 2, 0, 0])
  for (const s of [-1, 1]) {
    tube(
      [V3(0.452, 0.762, s * 0.048), V3(0.485, 0.65, s * 0.056), V3(0.525, 0.5, s * 0.056), V3(0.558, 0.375, s * 0.051), V3(0.565, 0.355, s * 0.048)],
      mat.frame,
      { rFn: (t) => 0.02 - 0.0085 * t, radial: 12, tubular: 32, flatten: 0.78 }
    )
  }

  // Seatpost + collar + saddle
  tube([V3(-0.245, 0.885), V3(-0.262, 0.955), V3(-0.285, 1.03)], mat.trim, { r: 0.0165, radial: 12, tubular: 12 })
  {
    const seatDir = V3(-0.17, 0.585, 0).normalize()
    const collar = add(bike, new THREE.TorusGeometry(0.033, 0.007, 8, 26), mat.dark, [STt[0], STt[1], 0])
    collar.quaternion.setFromUnitVectors(V3(0, 0, 1), seatDir)
  }
  {
    const saddle = new THREE.Group()
    saddle.position.set(-0.305, 1.052, 0)
    bike.add(saddle)
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.185, 8, 18), mat.rubber)
    body.rotation.z = Math.PI / 2
    body.scale.set(1, 0.5, 1.55)
    saddle.add(body)
    const nose = new THREE.Mesh(new THREE.CapsuleGeometry(0.029, 0.09, 8, 16), mat.rubber)
    nose.rotation.z = Math.PI / 2
    nose.position.set(0.12, -0.004, 0)
    nose.scale.set(1, 0.62, 1.05)
    saddle.add(nose)
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(sweepTube([V3(-0.065, -0.044, s * 0.026), V3(0, -0.052, s * 0.022), V3(0.065, -0.03, s * 0.02)], { r: 0.0045, radial: 6, tubular: 8 }), mat.steel)
      saddle.add(rail)
    }
  }

  // Stem, handlebar, grips, display, brake levers
  tube([V3(0.405, 0.942), V3(0.392, 0.995), V3(0.355, 1.052), V3(0.336, 1.066)], mat.dark, { r: 0.019, radial: 12, tubular: 14 })
  tube(
    [V3(0.272, 1.078, -0.315), V3(0.318, 1.072, -0.2), V3(0.342, 1.066, 0), V3(0.318, 1.072, 0.2), V3(0.272, 1.078, 0.315)],
    mat.dark,
    { r: 0.0125, radial: 12, tubular: 44 }
  )
  for (const s of [-1, 1]) {
    add(bike, new THREE.CapsuleGeometry(0.019, 0.085, 6, 14), mat.rubber, [0.272, 1.078, s * 0.288], [Math.PI / 2, 0, 0])
    add(bike, new THREE.BoxGeometry(0.095, 0.009, 0.012), mat.steel, [0.325, 1.062, s * 0.262], [0, 0, -0.34])
  }
  add(bike, new THREE.BoxGeometry(0.058, 0.012, 0.078), mat.dark, [0.352, 1.086, 0], [0, 0, -0.28])
  add(bike, new THREE.BoxGeometry(0.036, 0.004, 0.056), mat.lens, [0.354, 1.093, 0], [0, 0, -0.28])

  // Crankset + belt
  add(bike, new THREE.CylinderGeometry(0.016, 0.016, 0.175, 20), mat.steel, [BB[0], BB[1], 0], [Math.PI / 2, 0, 0])
  for (const s of [-1, 1]) {
    const ang = s > 0 ? -0.62 : Math.PI - 0.62
    const cx = BB[0] + Math.cos(ang) * 0.083
    const cy = BB[1] + Math.sin(ang) * 0.083
    add(bike, new THREE.BoxGeometry(0.168, 0.022, 0.011), mat.dark, [cx, cy, s * 0.088], [0, 0, ang])
    const px = BB[0] + Math.cos(ang) * 0.168
    const py = BB[1] + Math.sin(ang) * 0.168
    add(bike, new THREE.BoxGeometry(0.085, 0.013, 0.068), mat.rubber, [px, py, s * 0.115], [0, 0, ang])
  }
  {
    const ring = add(bike, new THREE.TorusGeometry(0.072, 0.006, 8, 40), mat.steel, [BB[0], BB[1], 0.055])
    ring.name = 'chainring'
    add(bike, new THREE.CircleGeometry(0.066, 32), mat.dark, [BB[0], BB[1], 0.052])
    // Belt runs
    tube([V3(-0.075, 0.372, 0.055), V3(-0.565, 0.401, 0.055)], mat.chain, { r: 0.0042, radial: 6, tubular: 8, flatten: 1.8 })
    tube([V3(-0.075, 0.228, 0.055), V3(-0.565, 0.309, 0.055)], mat.chain, { r: 0.0042, radial: 6, tubular: 8, flatten: 1.8 })
  }

  // Fenders
  {
    const rf = add(bike, new THREE.TorusGeometry(0.389, 0.006, 4, 48, 2.0), mat.frame, [REAR[0], REAR[1], 0])
    rf.scale.z = 3.1
    rf.rotation.z = 0.45
    const ff = add(bike, new THREE.TorusGeometry(0.389, 0.006, 4, 44, 1.25), mat.frame, [FRONT[0], FRONT[1], 0])
    ff.scale.z = 3.1
    ff.rotation.z = 0.55
    // Tail light strip on the rear fender
    const tl = add(bike, new THREE.BoxGeometry(0.018, 0.05, 0.036), mat.led, [REAR[0] + Math.cos(2.32) * 0.395, REAR[1] + Math.sin(2.32) * 0.395, 0], [0, 0, 2.32])
    tl.name = 'tail-light'
  }
  // Headlight
  add(bike, new THREE.CylinderGeometry(0.024, 0.021, 0.046, 20), mat.dark, [0.478, 0.706, 0], [0, 0, -Math.PI / 2])
  add(bike, new THREE.CircleGeometry(0.017, 20), mat.lens, [0.502, 0.706, 0], [0, Math.PI / 2, 0])

  // ---- plinth / technical turntable --------------------------------------
  const plinth = new THREE.Group()
  scene.add(plinth)
  {
    const shadowTex = softShadowTexture()
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.86, toneMapped: false })
    const shGeo = new THREE.PlaneGeometry(2.7, 1.35)
    const sh = new THREE.Mesh(shGeo, shadowMat)
    sh.rotation.x = -Math.PI / 2
    sh.position.set(0, 0.002, 0)
    plinth.add(sh)

    const discGeo = new THREE.CircleGeometry(0.95, 72)
    discGeo.scale(1.52, 0.6, 1)
    discGeo.rotateX(-Math.PI / 2)
    const disc = new THREE.Mesh(discGeo, new THREE.MeshBasicMaterial({ color: 0x0c1017, transparent: true, opacity: 0.78, depthWrite: false }))
    disc.position.y = 0.004
    plinth.add(disc)

    const ring = (r, color, opacity, width = 0.004) => {
      const g = new THREE.RingGeometry(r - width, r + width, 120)
      g.scale(1.52, 0.6, 1)
      g.rotateX(-Math.PI / 2)
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }))
      m.position.y = 0.006
      plinth.add(m)
    }
    ring(0.93, 0x3b82f6, 0.55, 0.0035)
    ring(0.72, 0x9ca3af, 0.3, 0.0025)
    ring(0.42, 0xc6ff3d, 0.55, 0.0025)

    // Tick marks around the outer ring
    const tickPos = []
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * TAU
      const r0 = i % 8 === 0 ? 0.955 : 0.972
      const r1 = 1.0
      const c = Math.cos(a)
      const s = Math.sin(a)
      tickPos.push(c * r0 * 1.52, 0, s * r0 * 0.6, c * r1 * 1.52, 0, s * r1 * 0.6)
    }
    const tickGeo = new THREE.BufferGeometry()
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPos, 3))
    const ticks = new THREE.LineSegments(tickGeo, new THREE.LineBasicMaterial({ color: 0x8e98a8, transparent: true, opacity: 0.5, toneMapped: false }))
    ticks.position.y = 0.008
    plinth.add(ticks)
  }

  // ---- wind-tunnel aero streamlines --------------------------------------
  const aeroGroup = new THREE.Group()
  aeroGroup.visible = false
  scene.add(aeroGroup)

  const aeroUniforms = {
    uTime: { value: 0 },
    uMix: { value: 0 },
    uFlow: { value: 1 },
  }

  // Streamlines (one indexed LineSegments draw call)
  {
    const N = 128
    const STEPS = 42
    const pos = []
    const aT = []
    const aSeed = []
    const aSpeed = []
    const aFade = []
    const idx = []
    let v = 0
    for (let i = 0; i < N; i++) {
      const fy = ((i * 0.6180339887) % 1 + 1) % 1
      const fz = ((i * 0.3819660113 + 0.17) % 1 + 1) % 1
      const y0 = 0.05 + fy * 1.38
      const z0 = -0.52 + fz * 1.04
      const seed = ((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1 + 1) % 1
      // fade the plume softly at its top / bottom / side edges
      const edgeFade = Math.max(
        0.08,
        Math.min(1, Math.min(fy / 0.16, (1 - fy) / 0.16, fz / 0.16, (1 - fz) / 0.16))
      )
      let prev = null
      for (let k = 0; k <= STEPS; k++) {
        const t = k / STEPS
        const x = 1.6 - t * 3.2
        const d = deflectAt(x, y0, z0)
        const cur = [x, d.y, d.z]
        if (prev) {
          pos.push(prev[0], prev[1], prev[2], cur[0], cur[1], cur[2])
          const tp = (k - 1) / STEPS
          aT.push(tp, t)
          aSeed.push(seed, seed)
          aSpeed.push(d.speed, d.speed)
          aFade.push(edgeFade, edgeFade)
          idx.push(v, v + 1)
          v += 2
        }
        prev = cur
      }
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    geo.setAttribute('aT', new THREE.Float32BufferAttribute(aT, 1))
    geo.setAttribute('aSeed', new THREE.Float32BufferAttribute(aSeed, 1))
    geo.setAttribute('aSpeed', new THREE.Float32BufferAttribute(aSpeed, 1))
    geo.setAttribute('aFade', new THREE.Float32BufferAttribute(aFade, 1))
    const lineMat = new THREE.ShaderMaterial({
      uniforms: aeroUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      vertexShader: /* glsl */ `
        attribute float aT;
        attribute float aSeed;
        attribute float aSpeed;
        attribute float aFade;
        varying float vT;
        varying float vSeed;
        varying float vSpeed;
        varying float vFade;
        void main(){
          vT = aT; vSeed = aSeed; vSpeed = aSpeed; vFade = aFade;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uMix;
        uniform float uFlow;
        varying float vT;
        varying float vSeed;
        varying float vSpeed;
        varying float vFade;
        void main(){
          float travel = (0.26 + vSeed * 0.24) * uFlow;
          float head = fract(vT - uTime * travel + vSeed * 7.0);
          // comet: sharp leading edge, long tail behind it (toward lower vT)
          float pulse = smoothstep(0.0, 0.46, head) * (1.0 - smoothstep(0.46, 0.54, head));
          float a = (0.055 + pulse * 0.95) * uMix * vFade;
          vec3 blue = vec3(0.231, 0.510, 0.965);
          vec3 volt = vec3(0.776, 1.0, 0.239);
          vec3 col = mix(blue, volt, clamp(vSpeed * 0.95, 0.0, 1.0));
          col += volt * pulse * 0.42;
          gl_FragColor = vec4(col, a);
        }
      `,
    })
    const lines = new THREE.LineSegments(geo, lineMat)
    lines.frustumCulled = false
    aeroGroup.add(lines)
  }

  // Wind particles (Points)
  {
    const N = 260
    const pos = new Float32Array(N * 3)
    const aY0 = new Float32Array(N)
    const aZ0 = new Float32Array(N)
    const aPhase = new Float32Array(N)
    const aSize = new Float32Array(N)
    const aSeed = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      const fy = ((i * 0.6180339887) % 1 + 1) % 1
      const fz = ((i * 0.3819660113 + 0.31) % 1 + 1) % 1
      aY0[i] = 0.05 + fy * 1.38
      aZ0[i] = -0.5 + fz * 1.0
      aPhase[i] = ((i * 0.7548776662) % 1 + 1) % 1
      aSize[i] = 0.5 + ((Math.sin(i * 91.7) * 43758.5453) % 1 + 1) % 1
      aSeed[i] = ((i * 0.569840291) % 1 + 1) % 1
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('aY0', new THREE.BufferAttribute(aY0, 1))
    geo.setAttribute('aZ0', new THREE.BufferAttribute(aZ0, 1))
    geo.setAttribute('aPhase', new THREE.BufferAttribute(aPhase, 1))
    geo.setAttribute('aSize', new THREE.BufferAttribute(aSize, 1))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(aSeed, 1))
    const pointMat = new THREE.ShaderMaterial({
      uniforms: aeroUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uFlow;
        attribute float aY0;
        attribute float aZ0;
        attribute float aPhase;
        attribute float aSize;
        attribute float aSeed;
        varying float vSpeed;
        varying float vTwinkle;
        ${FLOW_GLSL}
        void main(){
          float tt = fract(aPhase + uTime * uFlow * 0.075);
          float x = mix(1.62, -1.62, tt);
          vec3 d = deflect(x, aY0, aZ0);
          vec4 mv = modelViewMatrix * vec4(x, d.x, d.y, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (aSize * 2.4 + 1.4) * (3.2 / max(0.6, -mv.z));
          vSpeed = d.z;
          vTwinkle = 0.55 + 0.45 * sin(uTime * (2.2 + aSeed * 3.0) + aPhase * 24.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uMix;
        varying float vSpeed;
        varying float vTwinkle;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float a = smoothstep(0.5, 0.06, d) * vTwinkle * uMix * 0.85;
          vec3 blue = vec3(0.231, 0.510, 0.965);
          vec3 volt = vec3(0.776, 1.0, 0.239);
          vec3 col = mix(blue, volt, clamp(vSpeed, 0.0, 1.0));
          gl_FragColor = vec4(col, a);
        }
      `,
    })
    const points = new THREE.Points(geo, pointMat)
    points.frustumCulled = false
    aeroGroup.add(points)
  }

  // ---- interaction / camera ----------------------------------------------
  let dragging = false
  let dragMoved = false
  let lastX = 0
  let lastY = 0
  let idleWeight = 1
  let lastInteract = 0
  const pointer = { x: 0.5, y: 0.5 }

  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return
    dragging = true
    dragMoved = false
    lastX = e.clientX
    lastY = e.clientY
    lastInteract = performance.now()
    try {
      canvas.setPointerCapture(e.pointerId)
    } catch (_) {}
  }
  function onPointerMove(e) {
    const rect = canvas.getBoundingClientRect()
    if (rect.width) {
      pointer.x = (e.clientX - rect.left) / rect.width
      pointer.y = (e.clientY - rect.top) / rect.height
    }
    if (!dragging) return
    const dx = e.clientX - lastX
    const dy = e.clientY - lastY
    lastX = e.clientX
    lastY = e.clientY
    if (!dragMoved && Math.hypot(dx, dy) > 1.5) {
      dragMoved = true
      state.drags++
    }
    state.yawUser -= dx * 0.0072
    state.pitchUser = Math.max(-0.22, Math.min(0.5, state.pitchUser + dy * 0.0042))
    lastInteract = performance.now()
    if (reducedMotion) renderNow()
  }
  function onPointerUp(e) {
    if (!dragging) return
    dragging = false
    lastInteract = performance.now()
    try {
      canvas.releasePointerCapture(e.pointerId)
    } catch (_) {}
    if (reducedMotion) renderNow()
  }
  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointercancel', onPointerUp)
  canvas.addEventListener('pointerleave', onPointerUp)

  // ---- finish / assist state blending ------------------------------------
  const targetColor = new THREE.Color(startFinish.hex)
  const targetEmissive = new THREE.Color(startFinish.emissive)
  let targetMetal = startFinish.metalness
  let targetRough = startFinish.roughness
  let targetEmissiveStrength = startFinish.emissiveStrength

  const assistStart = assistById(state.assist)
  const targetLed = new THREE.Color(assistStart.accent)
  let targetWheelSpeed = assistStart.wheelSpeed
  let targetFlow = assistStart.flow

  function setFinish(id) {
    const f = finishById(id)
    state.finish = f.id
    targetColor.set(f.hex)
    targetEmissive.set(f.emissive)
    targetMetal = f.metalness
    targetRough = f.roughness
    targetEmissiveStrength = f.emissiveStrength
    if (reducedMotion) {
      snapMaterials()
      renderNow()
    }
  }
  function setAssist(id) {
    const a = assistById(id)
    state.assist = a.id
    targetLed.set(a.accent)
    targetWheelSpeed = a.wheelSpeed
    targetFlow = a.flow
    if (reducedMotion) {
      snapMaterials()
      renderNow()
    }
  }
  function setAero(on) {
    state.aero = !!on
    if (reducedMotion) {
      state.aeroMix = on ? 1 : 0
      aeroGroup.visible = !!on
      aeroUniforms.uMix.value = state.aeroMix
      renderNow()
    } else if (on) {
      aeroGroup.visible = true
    }
  }
  function resetView() {
    state.yawUser = 0
    state.pitchUser = 0
    lastInteract = performance.now()
    if (reducedMotion) renderNow()
  }
  function setScrollProgress(p) {
    state.scrollP = Math.max(0, Math.min(1.2, p))
  }

  function snapMaterials() {
    mat.frame.color.copy(targetColor)
    mat.frame.metalness = targetMetal
    mat.frame.roughness = targetRough
    mat.frame.emissive.copy(targetEmissive)
    mat.frame.emissiveIntensity = targetEmissiveStrength
    mat.trim.color.copy(targetColor)
    mat.led.color.copy(targetLed)
    mat.led.emissive.copy(targetLed)
    mat.stripe.color.copy(targetLed)
    mat.motorRing.color.copy(targetLed)
    mat.motorRing.emissive.copy(targetLed)
    state.aeroMix = state.aero ? 1 : 0
    aeroUniforms.uMix.value = state.aeroMix
    aeroGroup.visible = state.aero
    state.wheelSpeed = targetWheelSpeed
  }
  snapMaterials()

  // ---- resize / framing --------------------------------------------------
  function resize() {
    const w = stage?.clientWidth || canvas.clientWidth || window.innerWidth
    const h = stage?.clientHeight || canvas.clientHeight || window.innerHeight
    if (!w || !h) return
    renderer.setPixelRatio(state.soft ? Math.min(DPR_MAX, 0.92) : DPR_MAX)
    renderer.setSize(w, h, false)
    const aspect = w / h
    camera.aspect = aspect
    const tan = Math.tan((34 * Math.PI) / 360)
    fitR = Math.max(3.82, 2.86 / (2 * tan * aspect))
    if (aspect > 1.15) {
      const shiftX = Math.round(w * 0.06)
      camera.setViewOffset(w, h, shiftX, Math.round(h * 0.018), w, h)
    } else {
      camera.clearViewOffset()
    }
    camera.updateProjectionMatrix()
    if (reducedMotion) renderNow()
  }

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resize()) : null
  ro?.observe(stage || canvas)
  window.addEventListener('resize', resize)

  // ---- render loop -------------------------------------------------------
  const clock = new THREE.Clock()
  let elapsed = 0
  let raf = 0
  let active = true
  let lastReadout = ''
  let lastRender = 0
  let disposed = false
  let io = null

  function emitReadout() {
    if (!onReadout) return
    const yawDeg = (((state.yaw * 180) / Math.PI) % 360 + 360) % 360
    const pitch = ((BASE_PITCH + state.pitchUser) * 180) / Math.PI
    const key = `${Math.round(yawDeg)}|${pitch.toFixed(1)}`
    if (key === lastReadout) return
    lastReadout = key
    onReadout({ yaw: Math.round(yawDeg), pitch })
  }

  function updateCamera() {
    const yaw = BASE_YAW + state.idleYaw + state.yawUser + state.scrollP * 0.5
    const pitch = Math.max(-0.1, Math.min(0.62, BASE_PITCH + state.pitchUser + state.scrollP * 0.04))
    state.yaw = yaw
    const r = fitR * (1 - state.scrollP * 0.07)
    const cp = Math.cos(pitch)
    camera.position.set(
      TARGET.x + Math.sin(yaw) * cp * r,
      TARGET.y + Math.sin(pitch) * r + 0.04,
      TARGET.z + Math.cos(yaw) * cp * r
    )
    camera.lookAt(TARGET.x, TARGET.y + 0.04, TARGET.z)
  }

  function renderNow() {
    updateCamera()
    renderer.render(scene, camera)
    state.frames++
    emitReadout()
  }

  function step(dt) {
    elapsed += dt
    // idle auto-orbit (pauses while dragging, resumes smoothly)
    const sinceInteract = performance.now() - lastInteract
    const wantIdle = !dragging && sinceInteract > 900 ? 1 : 0
    idleWeight += (wantIdle - idleWeight) * Math.min(1, dt * 2.2)
    state.idleYaw = Math.sin(elapsed * 0.36) * 0.3 * idleWeight

    // wheel spin
    state.wheelSpeed += (targetWheelSpeed - state.wheelSpeed) * Math.min(1, dt * 2.4)
    state.wheelAngle -= state.wheelSpeed * dt
    rearWheel.spin.rotation.z = state.wheelAngle
    frontWheel.spin.rotation.z = state.wheelAngle * 1.02

    // material blends (finish + assist accents)
    const k = 1 - Math.exp(-dt * 7.5)
    mat.frame.color.lerp(targetColor, k)
    mat.frame.metalness += (targetMetal - mat.frame.metalness) * k
    mat.frame.roughness += (targetRough - mat.frame.roughness) * k
    mat.frame.emissive.lerp(targetEmissive, k)
    mat.frame.emissiveIntensity += (targetEmissiveStrength - mat.frame.emissiveIntensity) * k
    mat.trim.color.lerp(targetColor, k)
    mat.led.color.lerp(targetLed, k)
    mat.led.emissive.lerp(targetLed, k)
    mat.stripe.color.lerp(targetLed, k)
    mat.motorRing.color.lerp(targetLed, k)
    mat.motorRing.emissive.lerp(targetLed, k)
    mat.motorRing.emissiveIntensity = 1.55 + Math.sin(elapsed * 2.4) * 0.25 + (state.assist === 'boost' ? 0.55 : 0)

    // aero mix
    const aeroTarget = state.aero ? 1 : 0
    state.aeroMix += (aeroTarget - state.aeroMix) * Math.min(1, dt * 4.2)
    if (state.aero && !aeroGroup.visible) aeroGroup.visible = true
    if (!state.aero && state.aeroMix < 0.01) state.aeroMix = 0
    aeroUniforms.uMix.value = state.aeroMix
    aeroUniforms.uTime.value = elapsed
    aeroUniforms.uFlow.value += (targetFlow - aeroUniforms.uFlow.value) * Math.min(1, dt * 3)
    if (!state.aero && state.aeroMix === 0) aeroGroup.visible = false
  }

  function loop() {
    if (disposed) return
    raf = requestAnimationFrame(loop)
    const root = document.documentElement
    if (!active || document.hidden || root.classList.contains('menu-open') || root.classList.contains('modal-open')) return
    const dt = Math.min(clock.getDelta(), 0.25)
    if (state.soft) {
      const now = performance.now()
      if (now - lastRender < 32) return
      lastRender = now
    }
    step(Math.max(dt, 0.001))
    renderNow()
  }

  if (typeof IntersectionObserver !== 'undefined' && stage) {
    io = new IntersectionObserver(
      (entries) => {
        active = entries.some((en) => en.isIntersecting)
      },
      { threshold: 0.02 }
    )
    io.observe(stage)
  }
  const onVis = () => {
    if (!document.hidden) clock.getDelta()
  }
  document.addEventListener('visibilitychange', onVis)

  resize()
  if (reducedMotion) {
    snapMaterials()
    state.idleYaw = 0
    renderNow()
  } else {
    renderNow()
    raf = requestAnimationFrame(loop)
  }

  // ---- public api --------------------------------------------------------
  const api = {
    state,
    info: {
      ...glInfo,
      lines: 128,
      particles: 260,
      spokes: 24,
      tubeSegments: 128,
    },
    setFinish,
    setAssist,
    setAero,
    resetView,
    setScrollProgress,
    sample() {
      if (!reducedMotion) {
        // advance a deterministic step then force a frame (used by the QA harness
        // to fast-forward finish / assist / aero blends on slow software GL)
        step(0.12)
        step(0.12)
      }
      renderNow()
      return api.snapshot()
    },
    snapshot() {
      const a = assistById(state.assist)
      const f = finishById(state.finish)
      return {
        finish: state.finish,
        finishHex: f.hex,
        assist: state.assist,
        aero: state.aero,
        aeroMix: +state.aeroMix.toFixed(3),
        yaw: +((((state.yaw * 180) / Math.PI) % 360 + 360) % 360).toFixed(1),
        pitch: +(((BASE_PITCH + state.pitchUser) * 180) / Math.PI).toFixed(1),
        yawUser: +state.yawUser.toFixed(4),
        pitchUser: +state.pitchUser.toFixed(4),
        scrollP: +state.scrollP.toFixed(3),
        frames: state.frames,
        drags: state.drags,
        wheelSpeed: +state.wheelSpeed.toFixed(2),
        frameColor: '#' + mat.frame.color.getHexString(),
        ledColor: '#' + mat.led.color.getHexString(),
        aeroVisible: aeroGroup.visible,
        assistRange: a.range,
        assistTorque: a.torque,
      }
    },
  }

  function dispose() {
    disposed = true
    cancelAnimationFrame(raf)
    ro?.disconnect()
    io?.disconnect()
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', onVis)
    canvas.removeEventListener('pointerdown', onPointerDown)
    canvas.removeEventListener('pointermove', onPointerMove)
    canvas.removeEventListener('pointerup', onPointerUp)
    canvas.removeEventListener('pointercancel', onPointerUp)
    canvas.removeEventListener('pointerleave', onPointerUp)
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose?.()
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose?.())
        else o.material.dispose?.()
      }
    })
    renderer.dispose()
  }

  return { api, dispose }
}

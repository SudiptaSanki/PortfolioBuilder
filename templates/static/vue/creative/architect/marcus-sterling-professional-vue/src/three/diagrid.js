// ===========================================================================
// DiagridHero — real Three.js / WebGL structural model for the hero.
//
// A tapered 16-column × 12-storey diagrid facade tower (192 diagonal members,
// 208 ring beams, 208 nodes, 192 glass cladding cassettes, 4 floor plates,
// crown mast and a blueprint ground grid) with three live views:
//
//   'wireframe'  — luminous amber load-path skeleton on the navy blueprint
//   'stress'     — utilisation-ratio heatmap (gravity + wind + a mid-height
//                  windward hotspot), members recoloured per instance
//   'glass'      — unitised triple-silver glass cladding over a steel frame
//
// Pointer drag orbits the model with inertia; page scroll turns and dollies
// the camera; idle auto-orbit is paused off-screen, in background tabs and
// entirely under prefers-reduced-motion. Everything is drawn in one canvas
// with instanced meshes: no external model, texture or library beyond three.
// ===========================================================================
import * as THREE from 'three'

const TAU = Math.PI * 2
const COLS = 16
const FLOORS = 12
const FLOOR_H = 1.0
const RADIUS_BASE = 4.35
const RADIUS_TOP = 3.35
const Z_SQUASH = 0.88
const TWIST = 0.24
const PHASE = 0.4
const WIND_DIR = 0.72 // rad — windward bearing of the stress study
const CENTER_Y = 0

// ---- colour helpers --------------------------------------------------------
const HEAT_STOPS = [
  [0.0, '#1e40af'],
  [0.0, '#2563eb'],
  [0.3, '#0ea5e9'],
  [0.52, '#fbbf24'],
  [0.72, '#f97316'],
  [0.88, '#ef4444'],
  [1.0, '#f87171'],
]
const HEAT_COLORS = HEAT_STOPS.map(([, hex]) => new THREE.Color(hex))
const HEAT_POS = HEAT_STOPS.map(([p]) => p)

function heatColor(u, out) {
  const t = Math.min(1, Math.max(0, u))
  let i = 1
  while (i < HEAT_POS.length - 1 && t > HEAT_POS[i]) i++
  const a = HEAT_POS[i - 1]
  const b = HEAT_POS[i]
  const k = b > a ? (t - a) / (b - a) : 0
  out.copy(HEAT_COLORS[i - 1]).lerp(HEAT_COLORS[i], k)
  return out
}

// ---- tower geometry --------------------------------------------------------
function radiusAt(f) {
  const t = f / FLOORS
  return RADIUS_BASE - (RADIUS_BASE - RADIUS_TOP) * Math.pow(t, 1.35)
}

function nodePos(i, f, target) {
  const a = ((i % COLS) / COLS) * TAU + TWIST * (f / FLOORS) + PHASE
  const r = radiusAt(f)
  const y = (f / FLOORS - 0.5) * FLOORS * FLOOR_H + CENTER_Y
  return target.set(Math.cos(a) * r, y, Math.sin(a) * r * Z_SQUASH)
}

function clamp01(v) {
  return Math.max(0.02, Math.min(1, v))
}

function diagUtil(i, f) {
  const h = (f + 0.5) / FLOORS
  const theta = ((i + 0.5) / COLS) * TAU + TWIST * h + PHASE
  const windward = 0.5 + 0.5 * Math.cos(theta - WIND_DIR)
  const gravity = 0.22 + 0.34 * Math.pow(1 - h, 1.1)
  const lateral = 0.4 * windward * Math.sin(Math.PI * Math.min(1, h))
  const hotspot = windward > 0.7 && (f === 6 || f === 7) ? 0.17 * windward : 0
  const noise = 0.045 * Math.sin(i * 1.9 + f * 2.4) + 0.03 * Math.cos(i * 0.8 - f * 1.7)
  return clamp01(gravity + lateral + hotspot + noise)
}

function ringUtil(i, f) {
  const h = f / FLOORS
  const theta = ((i + 0.5) / COLS) * TAU + TWIST * h + PHASE
  const windward = 0.5 + 0.5 * Math.cos(theta - WIND_DIR)
  return clamp01(0.16 + 0.26 * (1 - h) + 0.2 * windward * Math.sin(Math.PI * h) + 0.04 * Math.sin(i * 2.1 + f))
}

function buildModel() {
  const members = []
  const v1 = new THREE.Vector3()
  const v2 = new THREE.Vector3()

  // diagonals — one per bay per storey, direction alternating to form diamonds
  for (let f = 0; f < FLOORS; f++) {
    for (let i = 0; i < COLS; i++) {
      const dirA = (i + f) % 2 === 0
      const a = dirA ? nodePos(i, f, new THREE.Vector3()) : nodePos(i, f + 1, new THREE.Vector3())
      const b = dirA ? nodePos(i + 1, f + 1, new THREE.Vector3()) : nodePos(i + 1, f, new THREE.Vector3())
      members.push({
        kind: 'diag',
        floor: f,
        bay: i,
        a,
        b,
        util: diagUtil(i, f),
        radius: 0.05,
        id: `D-${String(f * COLS + i + 1).padStart(3, '0')}`,
      })
    }
  }
  // horizontal ring beams at every floor line
  for (let f = 0; f <= FLOORS; f++) {
    for (let i = 0; i < COLS; i++) {
      members.push({
        kind: 'ring',
        floor: f,
        bay: i,
        a: nodePos(i, f, new THREE.Vector3()),
        b: nodePos(i + 1, f, new THREE.Vector3()),
        util: ringUtil(i, f),
        radius: f === 0 || f === FLOORS ? 0.045 : 0.028,
        id: `R-${String(f * COLS + i + 1).padStart(3, '0')}`,
      })
    }
  }
  // nodes — every column/floor intersection
  const nodes = []
  for (let f = 0; f <= FLOORS; f++) {
    for (let i = 0; i < COLS; i++) {
      nodes.push({ pos: nodePos(i, f, new THREE.Vector3()), floor: f, bay: i, util: diagUtil(i, Math.min(FLOORS - 1, f)) })
    }
  }
  return { members, nodes, v1, v2 }
}

// per-mode member target colours
const C = {
  wireDiag: new THREE.Color('#f59e0b'),
  wireRing: new THREE.Color('#9c600c'),
  wireNode: new THREE.Color('#fde68a'),
  wireMast: new THREE.Color('#fbbf24'),
  stressNode: new THREE.Color('#ffffff'),
  glassDiag: new THREE.Color('#a9bdd6'),
  glassRing: new THREE.Color('#6b819d'),
  glassNode: new THREE.Color('#f59e0b'),
  glassMast: new THREE.Color('#f59e0b'),
}

function utilColor(u, out) {
  return heatColor(u, out)
}

export function createDiagridHero({ canvas, stage, reducedMotion = false, onReadout = null, onPeak = null }) {
  const model = buildModel()
  const { members, nodes } = model
  const N_MEM = members.length
  const N_NODE = nodes.length

  // ---- capability probe (software rasteriser → lighter settings) -----------
  let rendererName = 'webgl'
  let software = false
  try {
    const probe = document.createElement('canvas').getContext('webgl')
    if (probe) {
      const dbg = probe.getExtension('WEBGL_debug_renderer_info')
      if (dbg) rendererName = String(probe.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '')
      software = /swiftshader|llvmpipe|software/i.test(rendererName)
      const lose = probe.getExtension('WEBGL_lose_context')
      lose?.loseContext()
    }
  } catch (_) {
    /* probe is best-effort */
  }

  // On a software rasteriser (headless CI / no GPU) large backdrop blurs over
  // the live canvas are very expensive: flag the document so CSS falls back to
  // opaque glass panels. Real GPUs keep the full glassmorphism.
  if (software) document.documentElement.classList.add('soft-gl')

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !software,
    alpha: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  })
  renderer.setClearColor(0x050a14, 1)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.12

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x050a14)
  scene.fog = new THREE.Fog(0x050a14, 30, 52)

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 120)

  // ---- lights (floor plates + crown use lit materials) ----------------------
  scene.add(new THREE.HemisphereLight(0x9fc4ff, 0x0a1222, 1.15))
  const key = new THREE.DirectionalLight(0xffe2b0, 2.4)
  key.position.set(-8, 12, 12)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0x5b8dff, 1.6)
  rim.position.set(10, 4, -12)
  scene.add(rim)

  // ---- rig groups ------------------------------------------------------------
  const rig = new THREE.Group()
  const ground = new THREE.Group()
  scene.add(rig)
  scene.add(ground)

  // ---- members (instanced cylinders) ---------------------------------------
  const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true)
  const yAxis = new THREE.Vector3(0, 1, 0)
  const matWire = new THREE.MeshBasicMaterial({ toneMapped: false })
  const matSolid = new THREE.MeshStandardMaterial({ roughness: 0.36, metalness: 0.55, toneMapped: true })
  const memberMesh = new THREE.InstancedMesh(unitCyl, matWire, N_MEM)
  memberMesh.instanceMatrix.setUsage(THREE.StaticDrawUsage)
  memberMesh.frustumCulled = false

  const glowMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0.055,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  })
  const glowMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 5, 1, true), glowMat, N_MEM)
  glowMesh.instanceMatrix.setUsage(THREE.StaticDrawUsage)
  glowMesh.frustumCulled = false

  const dummy = new THREE.Object3D()
  const dir = new THREE.Vector3()
  const mid = new THREE.Vector3()
  const quat = new THREE.Quaternion()
  for (let k = 0; k < N_MEM; k++) {
    const m = members[k]
    dir.subVectors(m.b, m.a)
    const len = dir.length()
    mid.addVectors(m.a, m.b).multiplyScalar(0.5)
    quat.setFromUnitVectors(yAxis, dir.normalize())
    dummy.position.copy(mid)
    dummy.quaternion.copy(quat)
    dummy.scale.set(m.radius, len, m.radius)
    dummy.updateMatrix()
    memberMesh.setMatrixAt(k, dummy.matrix)
    dummy.scale.set(m.radius * 2.7, len, m.radius * 2.7)
    dummy.updateMatrix()
    glowMesh.setMatrixAt(k, dummy.matrix)
  }
  memberMesh.instanceMatrix.needsUpdate = true
  glowMesh.instanceMatrix.needsUpdate = true
  rig.add(memberMesh)
  rig.add(glowMesh)

  // ---- nodes (instanced octahedra) ------------------------------------------
  const nodeMat = new THREE.MeshBasicMaterial({ toneMapped: false })
  const nodeMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), nodeMat, N_NODE)
  nodeMesh.frustumCulled = false
  for (let k = 0; k < N_NODE; k++) {
    dummy.position.copy(nodes[k].pos)
    dummy.quaternion.identity()
    const s = 0.095
    dummy.scale.set(s, s, s)
    dummy.updateMatrix()
    nodeMesh.setMatrixAt(k, dummy.matrix)
  }
  nodeMesh.instanceMatrix.needsUpdate = true
  rig.add(nodeMesh)

  // ---- glass cladding (one BufferedGeometry, custom Fresnel shader) ---------
  const glassGeom = new THREE.BufferGeometry()
  {
    const pos = []
    const nor = []
    const uvs = []
    const idx = []
    const p00 = new THREE.Vector3()
    const p10 = new THREE.Vector3()
    const p11 = new THREE.Vector3()
    const p01 = new THREE.Vector3()
    const e1 = new THREE.Vector3()
    const e2 = new THREE.Vector3()
    const n = new THREE.Vector3()
    const inset = (p) => {
      p.x *= 0.972
      p.z *= 0.972
      return p
    }
    for (let f = 0; f < FLOORS; f++) {
      for (let i = 0; i < COLS; i++) {
        nodePos(i, f, p00)
        nodePos(i + 1, f, p10)
        nodePos(i + 1, f + 1, p11)
        nodePos(i, f + 1, p01)
        inset(p00)
        inset(p10)
        inset(p11)
        inset(p01)
        p00.y += 0.035
        p10.y += 0.035
        p11.y -= 0.035
        p01.y -= 0.035
        e1.subVectors(p10, p00)
        e2.subVectors(p01, p00)
        n.crossVectors(e1, e2).normalize()
        const cx = (p00.x + p11.x) * 0.5
        const cz = (p00.z + p11.z) * 0.5
        if (n.x * cx + n.z * cz < 0) n.negate()
        const base = pos.length / 3
        for (const [p, uv] of [
          [p00, [0, 0]],
          [p10, [1, 0]],
          [p11, [1, 1]],
          [p01, [0, 1]],
        ]) {
          pos.push(p.x, p.y, p.z)
          nor.push(n.x, n.y, n.z)
          uvs.push(uv[0], uv[1])
        }
        idx.push(base, base + 1, base + 2, base, base + 2, base + 3)
      }
    }
    glassGeom.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    glassGeom.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
    glassGeom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
    glassGeom.setIndex(idx)
  }
  const glassMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uOpacity: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec3 vN;
      varying vec3 vV;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform float uOpacity;
      varying vec3 vN;
      varying vec3 vV;
      varying vec2 vUv;
      void main() {
        float ndv = abs(dot(normalize(vN), normalize(vV)));
        float fres = pow(1.0 - ndv, 2.0);
        float band = smoothstep(0.0, 0.5, 0.5 + 0.5 * sin((vUv.x * 2.1 + vUv.y * 1.5) * 6.2831 - 1.2));
        vec3 deep = vec3(0.035, 0.085, 0.185);
        vec3 sky = vec3(0.36, 0.58, 0.92);
        vec3 amber = vec3(1.0, 0.70, 0.28);
        vec3 col = mix(deep, sky, fres * 0.85 + band * 0.22);
        col += amber * pow(fres, 3.0) * 0.6;
        float ex = smoothstep(0.0, 0.045, vUv.x) * smoothstep(0.0, 0.045, 1.0 - vUv.x);
        float ey = smoothstep(0.0, 0.05, vUv.y) * smoothstep(0.0, 0.05, 1.0 - vUv.y);
        float mullion = mix(0.45, 1.0, ex * ey);
        float alpha = uOpacity * (0.12 + 0.46 * fres + 0.10 * band) * mullion;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  })
  const glassMesh = new THREE.Mesh(glassGeom, glassMat)
  glassMesh.frustumCulled = false
  glassMesh.renderOrder = 2
  rig.add(glassMesh)

  // ---- floor plates + amber edge rings + core (glass view) ------------------
  const plateMat = new THREE.MeshStandardMaterial({
    color: 0x16284a,
    roughness: 0.48,
    metalness: 0.6,
    emissive: 0x0a1730,
    emissiveIntensity: 0.9,
    transparent: true,
    opacity: 0,
  })
  const rimMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0, toneMapped: false })
  const plates = []
  for (const f of [0, 3, 6, 9]) {
    const r = radiusAt(f) - 0.42
    const slab = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.09, 40, 1), plateMat)
    slab.scale.set(r, 1, r * Z_SQUASH)
    slab.position.y = (f / FLOORS - 0.5) * FLOORS * FLOOR_H + 0.02
    rig.add(slab)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.022, 5, 56), rimMat)
    ring.rotation.x = Math.PI / 2
    ring.scale.set(r, r * Z_SQUASH, 1)
    ring.position.y = slab.position.y + 0.055
    rig.add(ring)
    plates.push(slab, ring)
  }

  // crown mast + beacon (all views)
  const mastMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, toneMapped: false })
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.11, 1.9, 6), mastMat)
  const topY = (FLOORS / FLOORS - 0.5) * FLOORS * FLOOR_H + CENTER_Y
  mast.position.set(0, topY + 0.95, 0)
  rig.add(mast)
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4, toneMapped: false })
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), beaconMat)
  beacon.position.set(0, topY + 1.94, 0)
  rig.add(beacon)
  const beaconGlowMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  })
  const beaconGlow = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), beaconGlowMat)
  beaconGlow.position.copy(beacon.position)
  rig.add(beaconGlow)

  // ---- blueprint ground: drafting grid, concentric rings, radial ticks -----
  const grid = new THREE.GridHelper(46, 46, 0x2f568f, 0x152b4f)
  grid.position.y = -FLOORS * FLOOR_H * 0.5 - 0.12
  grid.material.transparent = true
  grid.material.opacity = 0.5
  grid.material.depthWrite = false
  ground.add(grid)

  for (const [r0, r1, op] of [
    [5.5, 5.6, 0.42],
    [6.7, 6.76, 0.3],
    [7.9, 7.94, 0.22],
  ]) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(r0, r1, 72),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })
    )
    ring.rotation.x = -Math.PI / 2
    ring.position.y = grid.position.y + 0.01
    ground.add(ring)
  }
  {
    const pts = []
    const n = 48
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU
      const r0 = 6.76
      const r1 = i % 4 === 0 ? 7.25 : 6.95
      pts.push(Math.cos(a) * r0, 0, Math.sin(a) * r0 * Z_SQUASH, Math.cos(a) * r1, 0, Math.sin(a) * r1 * Z_SQUASH)
    }
    const tg = new THREE.BufferGeometry()
    tg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    const ticks = new THREE.LineSegments(
      tg,
      new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false })
    )
    ticks.position.y = grid.position.y + 0.012
    ground.add(ticks)
  }

  // ---- per-instance colour buffers + mode targets ---------------------------
  const colCur = new Float32Array(N_MEM * 3)
  const colTgt = new Float32Array(N_MEM * 3)
  const colStart = new Float32Array(N_MEM * 3)
  const nodeCur = new Float32Array(N_NODE * 3)
  const nodeTgt = new Float32Array(N_NODE * 3)
  const nodeStart = new Float32Array(N_NODE * 3)
  const tmpColor = new THREE.Color()
  const peak = { util: 0, id: '', floor: 0, bay: 0 }

  // find the governing member (stress study)
  for (const m of members) {
    if (m.kind === 'diag' && m.util > peak.util) {
      peak.util = m.util
      peak.id = m.id
      peak.floor = m.floor
      peak.bay = m.bay
    }
  }
  peak.floorLabel = `L${String(peak.floor + 1).padStart(2, '0')}`

  function computeTargets(mode) {
    for (let k = 0; k < N_MEM; k++) {
      const m = members[k]
      if (mode === 'wireframe') {
        tmpColor.copy(m.kind === 'diag' ? C.wireDiag : C.wireRing)
        if (m.kind === 'diag' && m.bay % 4 === 0) tmpColor.lerp(C.wireNode, 0.14)
      } else if (mode === 'stress') {
        utilColor(m.kind === 'diag' ? m.util : m.util * 0.72, tmpColor)
        if (m.kind === 'ring') tmpColor.multiplyScalar(0.72)
      } else {
        tmpColor.copy(m.kind === 'diag' ? C.glassDiag : C.glassRing)
      }
      colTgt[k * 3] = tmpColor.r
      colTgt[k * 3 + 1] = tmpColor.g
      colTgt[k * 3 + 2] = tmpColor.b
    }
    for (let k = 0; k < N_NODE; k++) {
      const nd = nodes[k]
      if (mode === 'wireframe') tmpColor.copy(C.wireNode)
      else if (mode === 'stress') {
        utilColor(Math.min(1, nd.util + 0.08), tmpColor)
        tmpColor.lerp(C.stressNode, 0.35)
      } else tmpColor.copy(C.glassNode)
      nodeTgt[k * 3] = tmpColor.r
      nodeTgt[k * 3 + 1] = tmpColor.g
      nodeTgt[k * 3 + 2] = tmpColor.b
    }
  }

  function writeColors(which) {
    for (let k = 0; k < N_MEM * 3; k++) {
      if (which === 'target') colCur[k] = colTgt[k]
    }
    for (let k = 0; k < N_NODE * 3; k++) {
      if (which === 'target') nodeCur[k] = nodeTgt[k]
    }
    for (let k = 0; k < N_MEM; k++) tmpColor.setRGB(colCur[k * 3], colCur[k * 3 + 1], colCur[k * 3 + 2])
    // setColorAt needs a Color per call — reuse tmp
    for (let k = 0; k < N_MEM; k++) {
      tmpColor.setRGB(colCur[k * 3], colCur[k * 3 + 1], colCur[k * 3 + 2])
      memberMesh.setColorAt(k, tmpColor)
      glowMesh.setColorAt(k, tmpColor)
    }
    for (let k = 0; k < N_NODE; k++) {
      tmpColor.setRGB(nodeCur[k * 3], nodeCur[k * 3 + 1], nodeCur[k * 3 + 2])
      nodeMesh.setColorAt(k, tmpColor)
    }
    if (memberMesh.instanceColor) memberMesh.instanceColor.needsUpdate = true
    if (glowMesh.instanceColor) glowMesh.instanceColor.needsUpdate = true
    if (nodeMesh.instanceColor) nodeMesh.instanceColor.needsUpdate = true
  }

  function blendFromStart(k) {
    for (let i = 0; i < N_MEM * 3; i++) colCur[i] = colStart[i] + (colTgt[i] - colStart[i]) * k
    for (let i = 0; i < N_NODE * 3; i++) nodeCur[i] = nodeStart[i] + (nodeTgt[i] - nodeStart[i]) * k
    writeColors('none')
  }

  // ---- state -----------------------------------------------------------------
  const state = {
    mode: 'wireframe',
    glassMix: 0,
    glassTarget: 0,
    yaw: 0.55,
    pitch: 0.06,
    spin: 0,
    yawUser: 0,
    scrollP: 0,
    reduced: reducedMotion,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    lastX: 0,
    lastY: 0,
    dragMoved: 0,
    drags: 0,
    frames: 0,
    blendT: 1,
    glassStart: 0,
    running: false,
    lastRenderAt: 0,
    visible: true,
    baseLookX: -3.2,
    baseLookY: 0.1,
    baseCamZ: 24.5,
    baseCamY: 2.6,
    wide: true,
  }

  // initial colours
  computeTargets(state.mode)
  writeColors('target')

  function applyMaterials() {
    const glass = state.mode === 'glass'
    memberMesh.material = glass ? matSolid : matWire
    glassMat.uniforms.uOpacity.value = state.glassMix
    glowMat.opacity = 0.055 * (1 - state.glassMix)
    glassMesh.visible = state.glassMix > 0.004
    glowMesh.visible = !software && state.glassMix < 0.985
    const lit = state.mode === 'glass' || state.glassMix > 0.02
    plateMat.opacity = state.glassMix
    rimMat.opacity = state.glassMix * 0.9
    for (const p of plates) p.visible = lit && state.glassMix > 0.01
    mastMat.color.copy(glass ? C.glassMast : C.wireMast)
    // nodes slightly smaller in glass view
    nodeMat.opacity = 1
  }
  applyMaterials()

  // ---- layout ---------------------------------------------------------------
  let viewW = 1
  let viewH = 1

  function layout() {
    const box = stage || canvas.parentElement
    const w = Math.max(120, box.clientWidth)
    const h = Math.max(120, box.clientHeight)
    viewW = w
    viewH = h
    const dpr = software ? 0.78 : Math.min(window.devicePixelRatio || 1, 1.75)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h, false)
    const wide = w >= 1024
    state.wide = wide
    const aspect = w / h
    camera.aspect = aspect
    // fit the 12-unit tower with breathing room; on narrow stages pull back a little
    const fitH = wide ? 21 : 16.6
    const camZ = wide ? 33 : 29.5
    camera.fov = (2 * Math.atan(fitH / (2 * camZ)) * 180) / Math.PI
    // if the stage is unusually narrow, widen the vertical fit so the tower width also fits
    const fitW = 11.4
    const needFovForWidth = (2 * Math.atan(fitW / (aspect * 2 * camZ)) * 180) / Math.PI
    if (needFovForWidth > camera.fov) camera.fov = needFovForWidth
    camera.updateProjectionMatrix()
    state.baseLookX = wide ? -4.35 : 0
    state.baseLookY = wide ? 1.05 : 0.85
    state.baseCamZ = camZ
    state.baseCamY = wide ? 3.4 : 2.5
    render()
  }

  // ---- per-frame camera + pose ----------------------------------------------
  function pose() {
    const p = state.reduced ? 0 : state.scrollP
    const yaw = state.yaw + state.yawUser + p * 1.25
    rig.rotation.y = yaw
    rig.rotation.x = state.pitch + p * -0.1
    // gentle float in the model's local frame (animation only, never reduced)
    rig.position.y = state.reduced ? 0 : Math.sin(state.yaw * 0.9) * 0.06
    ground.rotation.y = state.yaw * 0.35 + p * 0.5
    const cx = state.baseLookX
    const cy = state.baseCamY + p * 2.4
    const cz = state.baseCamZ - p * 3.6
    camera.position.set(cx + 0.9, cy, cz)
    camera.lookAt(cx, state.baseLookY - p * 0.3, 0)
  }

  function render() {
    pose()
    renderer.render(scene, camera)
    state.frames++
  }

  // ---- readout ----------------------------------------------------------------
  let readoutT = 0
  function emitReadout(now) {
    if (!onReadout) return
    if (now - readoutT < 110) return
    readoutT = now
    const yawDeg = (((rig.rotation.y * 180) / Math.PI) % 360 + 360) % 360
    const pitchDeg = (rig.rotation.x * 180) / Math.PI
    onReadout({ yaw: Math.round(yawDeg), pitch: +pitchDeg.toFixed(1) })
  }

  // ---- animation loop ---------------------------------------------------------
  let rafId = 0
  let lastT = 0

  function frame(now) {
    rafId = 0
    if (state.reduced) {
      state.running = false
      return
    }
    const blocked =
      document.body.classList.contains('no-scroll') || document.body.classList.contains('modal-open')
    if (!state.visible || document.hidden || blocked) {
      state.running = false
      return
    }
    const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0.016
    // software rasteriser: cap to ~24 fps so the rest of the page stays snappy
    if (software && state.lastRenderAt && now - state.lastRenderAt < 40) {
      rafId = requestAnimationFrame(frame)
      return
    }
    lastT = now
    state.lastRenderAt = now
    // idle auto-orbit + drag inertia
    if (!state.dragging) {
      state.yaw += (0.085 + state.spin) * dt
      state.spin *= Math.exp(-2.6 * dt)
      if (Math.abs(state.spin) < 0.002) state.spin = 0
    }
    // mode cross-fade — progress is time-based (3–4 frames even at low fps)
    if (state.blendT < 1) {
      state.blendT = Math.min(1, state.blendT + dt * 5.5)
      const e = 1 - Math.pow(1 - state.blendT, 3)
      blendFromStart(e)
      state.glassMix = state.glassStart + (state.glassTarget - state.glassStart) * e
      if (state.blendT >= 1) state.glassMix = state.glassTarget
      applyMaterials()
    }
    render()
    emitReadout(now)
    rafId = requestAnimationFrame(frame)
  }

  function kick() {
    if (state.reduced || rafId || state.running) return
    state.running = true
    lastT = 0
    rafId = requestAnimationFrame(frame)
  }

  // ---- public API ---------------------------------------------------------------
  function setMode(mode) {
    if (!['wireframe', 'stress', 'glass'].includes(mode)) return
    colStart.set(colCur)
    nodeStart.set(nodeCur)
    state.glassStart = state.glassMix
    state.mode = mode
    computeTargets(mode)
    state.glassTarget = mode === 'glass' ? 1 : 0
    state.blendT = 0
    if (state.reduced) {
      // no animation under reduced motion — jump straight to the destination
      state.glassMix = state.glassTarget
      colCur.set(colTgt)
      nodeCur.set(nodeTgt)
      writeColors('none')
      applyMaterials()
      render()
    } else {
      // start the colour blend from the current values
      applyMaterials()
      kick()
    }
    if (onPeak) onPeak({ ...peak })
  }

  function setScrollProgress(p) {
    // prefers-reduced-motion: the model ignores page scroll completely
    if (state.reduced) return
    const v = Math.max(0, Math.min(1, p))
    if (v === state.scrollP) return
    state.scrollP = v
    kick()
  }

  // ---- pointer drag (orbit with inertia) -----------------------------------------
  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return
    state.dragging = true
    state.dragStartX = e.clientX
    state.dragStartY = e.clientY
    state.lastX = e.clientX
    state.lastY = e.clientY
    state.dragMoved = 0
    state.spin = 0
    try {
      canvas.setPointerCapture(e.pointerId)
    } catch (_) {}
    canvas.classList.add('is-grabbing')
    if (state.reduced) {
      // allow manual orbit but do not run a loop
      e.preventDefault?.()
    }
  }

  function onPointerMove(e) {
    if (!state.dragging) return
    const dx = e.clientX - state.lastX
    const dy = e.clientY - state.lastY
    state.lastX = e.clientX
    state.lastY = e.clientY
    state.dragMoved += Math.abs(dx) + Math.abs(dy)
    if (state.dragMoved > 5) {
      state.yawUser += dx * 0.0078
      state.pitch = Math.max(-0.32, Math.min(0.5, state.pitch + dy * 0.0042))
      state.spin = Math.max(-2.4, Math.min(2.4, dx * 0.09))
      if (state.reduced) render()
      else kick()
    }
  }

  function endDrag(e) {
    if (!state.dragging) return
    state.dragging = false
    if (state.dragMoved > 6) {
      state.drags++
      state.yaw += 0 // drags are accumulated in yawUser
    }
    canvas.classList.remove('is-grabbing')
    try {
      if (e && e.pointerId !== undefined) canvas.releasePointerCapture(e.pointerId)
    } catch (_) {}
  }

  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', endDrag)
  canvas.addEventListener('pointercancel', endDrag)
  canvas.addEventListener('lostpointercapture', endDrag)

  const onContextLost = (e) => {
    e.preventDefault()
    state.running = false
    if (rafId) cancelAnimationFrame(rafId)
    rafId = 0
  }
  canvas.addEventListener('webglcontextlost', onContextLost)

  // ---- sizing + visibility ---------------------------------------------------------
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => layout()) : null
  ro?.observe(stage || canvas.parentElement)
  window.addEventListener('resize', layout, { passive: true })

  const io =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            for (const en of entries) {
              state.visible = en.isIntersecting
              if (en.isIntersecting) kick()
            }
          },
          { threshold: 0.02 }
        )
      : null
  io?.observe(stage || canvas.parentElement)

  const onVis = () => {
    if (!document.hidden) kick()
  }
  document.addEventListener('visibilitychange', onVis)

  const bodyObs =
    typeof MutationObserver !== 'undefined'
      ? new MutationObserver(() => {
          if (!document.body.classList.contains('no-scroll') && !document.body.classList.contains('modal-open')) kick()
        })
      : null
  bodyObs?.observe(document.body, { attributes: true, attributeFilter: ['class'] })

  layout()
  emitReadout(performance.now())
  if (!state.reduced) kick()

  // sample() renders once and reads back pixels in the same task, so tests can
  // prove WebGL is really painting (works without preserveDrawingBuffer).
  function sample() {
    pose()
    renderer.render(scene, camera)
    const gl = renderer.getContext()
    const w = gl.drawingBufferWidth
    const h = gl.drawingBufferHeight
    const block = 3
    const buf = new Uint8Array(block * block * 4)
    let lit = 0
    let total = 0
    let sum = 0
    const px = []
    for (let gy = 1; gy <= 8; gy++) {
      for (let gx = 1; gx <= 8; gx++) {
        const x = Math.max(0, Math.min(w - block, Math.floor((w * gx) / 9) - 1))
        const y = Math.max(0, Math.min(h - block, Math.floor((h * gy) / 9) - 1))
        gl.readPixels(x, y, block, block, gl.RGBA, gl.UNSIGNED_BYTE, buf)
        for (let k = 0; k < buf.length; k += 4) {
          const lum = buf[k] + buf[k + 1] + buf[k + 2]
          total++
          sum += lum
          if (buf[k + 3] > 12 && lum > 36) lit++
        }
        px.push(buf[0], buf[1], buf[2], buf[3])
      }
    }
    return { w, h, lit, total, sum, px }
  }

  const api = {
    setMode,
    setScrollProgress,
    refresh: layout,
    sample,
    get state() {
      return state
    },
    peak: { ...peak },
    info: {
      webgl: true,
      software,
      renderer: rendererName,
      members: N_MEM,
      diagonals: members.filter((m) => m.kind === 'diag').length,
      rings: members.filter((m) => m.kind === 'ring').length,
      nodes: N_NODE,
      panels: COLS * FLOORS,
      floors: FLOORS,
      columns: COLS,
    },
  }

  function dispose() {
    if (rafId) cancelAnimationFrame(rafId)
    cancelAnimationFrame(rafId)
    ro?.disconnect()
    io?.disconnect()
    window.removeEventListener('resize', layout)
    document.removeEventListener('visibilitychange', onVis)
    bodyObs?.disconnect()
    canvas.removeEventListener('pointerdown', onPointerDown)
    canvas.removeEventListener('pointermove', onPointerMove)
    canvas.removeEventListener('pointerup', endDrag)
    canvas.removeEventListener('pointercancel', endDrag)
    canvas.removeEventListener('lostpointercapture', endDrag)
    canvas.removeEventListener('webglcontextlost', onContextLost)
    if (software) document.documentElement.classList.remove('soft-gl')
    renderer.dispose()
  }

  return { api, dispose }
}

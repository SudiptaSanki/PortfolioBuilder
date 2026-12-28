// Helix 6 — Three.js r170 stage.
// A refractive glass torus-knot monolith at the centre of a helical ribbon of
// eight procedural project plates. Scroll turns and travels the helix; pointer
// tilt parallaxes the camera; hovering a plate lifts it forward; clicking opens
// its case sheet. Zero Gravity mode inverts the stage shader and releases every
// plate to drift with gentle angular momentum, then springs them back onto the
// track when switched off.
import * as THREE from 'three'
import { createPlateCanvas } from './plateArt.js'

const PLATE_W = 2.44
const PLATE_H = 1.525
const RADIUS = 2.62
const Y_STEP = 0.9
const TURNS = 1.75
const ANG = (Math.PI * 2 * TURNS) / 8 // 1.3744 rad between plates
const TRAVEL_HALF = 3.5 * Y_STEP // 3.15
const SPAN_Y = 7 * Y_STEP // 6.3
const SPAN_ROT = 7 * ANG // 9.621 rad over one viewport of scroll

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt))

export function isWebGLAvailable() {
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl')
    return !!(gl && typeof gl.getParameter === 'function')
  } catch {
    return false
  }
}

const BG_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`

const BG_FRAG = /* glsl */ `
  precision highp float;
  uniform float uDark;
  varying vec2 vUv;
  void main() {
    vec3 lightTop = vec3(0.953, 0.969, 0.984);
    vec3 lightBot = vec3(0.847, 0.891, 0.933);
    vec3 darkTop  = vec3(0.098, 0.122, 0.157);
    vec3 darkBot  = vec3(0.043, 0.059, 0.082);
    float g = smoothstep(0.0, 1.0, vUv.y);
    vec3 col = mix(mix(lightBot, lightTop, g), mix(darkBot, darkTop, g), uDark);
    vec2 p = (vUv - vec2(0.5, 0.54)) * vec2(1.55, 1.0);
    float d = length(p);
    float glow = smoothstep(0.62, 0.0, d);
    vec3 glowCol = mix(vec3(0.16, 0.34, 1.0), vec3(0.30, 0.46, 1.0), uDark);
    col = mix(col, glowCol, glow * mix(0.10, 0.24, uDark));
    float corner = smoothstep(0.42, 1.0, length((vUv - 0.5) * vec2(1.25, 1.0)));
    col *= 1.0 - 0.10 * corner;
    gl_FragColor = vec4(col, 1.0);
  }
`

const GLASS_VERT = /* glsl */ `
  varying vec3 vN;
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`

const GLASS_FRAG = /* glsl */ `
  precision highp float;
  uniform float uDark;
  uniform float uTime;
  uniform vec3 uAccent;
  uniform vec3 uAccent2;
  varying vec3 vN;
  varying vec3 vWorldPos;
  void main() {
    vec3 N = normalize(vN);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fres = pow(1.0 - ndv, 2.3);

    vec3 R = refract(-V, N, 1.36);
    float sky = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
    float band = sin(R.x * 3.1 + R.z * 2.3 + uTime * 0.22) * 0.5 + 0.5;

    vec3 envL = mix(vec3(0.68, 0.81, 0.96), vec3(0.99, 1.0, 1.0), sky);
    vec3 envD = mix(vec3(0.06, 0.11, 0.25), vec3(0.24, 0.37, 0.78), sky);
    vec3 env = mix(envL, envD, uDark);

    vec3 Refl = reflect(-V, N);
    float spec  = pow(max(dot(Refl, normalize(vec3(0.35, 0.78, 0.55))), 0.0), 46.0);
    float spec2 = pow(max(dot(Refl, normalize(vec3(-0.62, 0.18, 0.72))), 0.0), 26.0);

    vec3 rimCol = mix(vec3(0.26, 0.43, 1.0), vec3(0.62, 0.76, 1.0), uDark);

    vec3 col = env * (0.42 + 0.22 * band);
    col += uAccent * 0.30 * ndv;
    col = mix(col, rimCol, fres * 0.86);
    col += vec3(1.0) * spec * mix(0.95, 0.82, uDark);
    col += uAccent2 * spec2 * 0.32;

    float alpha = mix(0.80, 0.94, fres);
    gl_FragColor = vec4(col, alpha);
  }
`

const PLATE_VERT = /* glsl */ `
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

const PLATE_FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D map;
  uniform float uHover;
  uniform float uDim;
  uniform float uDark;
  uniform float uOpacity;
  uniform float uLift;
  uniform vec3 uAccent;
  varying vec2 vUv;
  varying float vDepth;

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(1.6, 1.0);
    float d = sdRoundBox(p, vec2(0.8, 0.5), 0.085);
    float alpha = 1.0 - smoothstep(-0.012, 0.0, d);
    if (alpha < 0.01) discard;

    // both faces carry the artwork; the back is sampled un-mirrored and frosted
    vec2 suv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
    vec3 art = texture2D(map, suv).rgb;
    vec3 backTint = mix(vec3(0.89, 0.94, 0.99), vec3(0.10, 0.14, 0.23), uDark);
    vec3 tex = gl_FrontFacing ? art : mix(art, backTint, 0.24);
    float sheen = smoothstep(0.0, 1.0, vUv.x * 0.55 + (1.0 - vUv.y) * 0.65);
    tex += (1.0 - float(gl_FrontFacing)) * sheen * mix(0.05, 0.10, uDark);

    // translucent frame ring, inner edge highlight
    float ring = smoothstep(-0.05, -0.038, d) * alpha;
    vec3 frame = mix(vec3(0.975, 0.985, 1.0), vec3(0.58, 0.69, 0.95), uDark);
    vec3 col = mix(tex, frame, ring * 0.94);

    // hover: accent frame + gentle brighten
    col = mix(col, uAccent, ring * uHover * 0.92);
    col += uHover * 0.06;

    // filter dim: desaturate and fade
    float lum = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(col, vec3(lum) * mix(0.98, 0.62, uDark), uDim * 0.78);

    // depth fade toward the far end of the helix
    vec3 farCol = mix(vec3(0.86, 0.90, 0.94), vec3(0.06, 0.08, 0.11), uDark);
    col = mix(col, farCol, smoothstep(11.0, 15.5, vDepth) * 0.6);

    float op = alpha * uOpacity * (1.0 - uDim * 0.55);
    gl_FragColor = vec4(col, op);
  }
`

const CORE_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uDark;
  varying vec3 vN;
  varying vec3 vWorldPos;
  void main() {
    vec3 N = normalize(vN);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.0);
    float pulse = 0.88 + 0.12 * sin(uTime * 1.5);
    vec3 a = mix(vec3(0.14, 0.33, 1.0), vec3(0.28, 0.45, 1.0), uDark);
    vec3 b = mix(vec3(0.55, 0.78, 1.0), vec3(0.80, 0.90, 1.0), uDark);
    vec3 col = mix(a, b, fres) * pulse;
    gl_FragColor = vec4(col, 0.94);
  }
`

export function createHelixStage(container, opts = {}) {
  const projects = opts.projects || []
  const reduced = !!opts.reducedMotion
  const onFocus = opts.onFocus || (() => {})
  const onOpen = opts.onOpen || (() => {})
  const onHoverChange = opts.onHoverChange || (() => {})

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.domElement.style.display = 'block'
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  renderer.domElement.style.touchAction = 'pan-y'
  renderer.domElement.setAttribute('aria-hidden', 'true')
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60)
  let camDist = 9.2
  camera.position.set(0, 0.15, camDist)

  // ---------- background shader plane ----------
  const bgUniforms = { uDark: { value: 0 } }
  const bgMat = new THREE.ShaderMaterial({
    vertexShader: BG_VERT,
    fragmentShader: BG_FRAG,
    uniforms: bgUniforms,
    depthTest: false,
    depthWrite: false,
  })
  const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat)
  bgMesh.frustumCulled = false
  bgMesh.renderOrder = -10
  scene.add(bgMesh)

  const root = new THREE.Group()
  scene.add(root)

  // ---------- helix group ----------
  const helix = new THREE.Group()
  root.add(helix)

  // helix rail guide
  const railPts = []
  for (let k = 0; k <= 140; k += 1) {
    const t = k / 140
    const th = (8 - 1) * ANG * t
    railPts.push(new THREE.Vector3(Math.sin(th) * RADIUS, (-TRAVEL_HALF + SPAN_Y * t), Math.cos(th) * RADIUS))
  }
  const railGeo = new THREE.BufferGeometry().setFromPoints(railPts)
  const railMat = new THREE.LineBasicMaterial({ color: 0x2455ff, transparent: true, opacity: 0.22 })
  const rail = new THREE.Line(railGeo, railMat)
  helix.add(rail)

  // ---------- plates ----------
  const plateGeo = new THREE.PlaneGeometry(PLATE_W, PLATE_H, 1, 1)
  const canvasTexs = []
  const plates = []
  const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy())

  projects.forEach((project, i) => {
    const cvs = createPlateCanvas(project, 960, 600)
    const tex = new THREE.CanvasTexture(cvs)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = maxAniso
    tex.needsUpdate = true
    canvasTexs.push(tex)
    const mat = new THREE.ShaderMaterial({
      vertexShader: PLATE_VERT,
      fragmentShader: PLATE_FRAG,
      uniforms: {
        map: { value: tex },
        uHover: { value: 0 },
        uDim: { value: 0 },
        uDark: { value: 0 },
        uOpacity: { value: 0 },
        uLift: { value: 0 },
        uAccent: { value: new THREE.Color(0x2455ff) },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    const theta = i * ANG
    const base = new THREE.Vector3(Math.sin(theta) * RADIUS, -TRAVEL_HALF + i * Y_STEP, Math.cos(theta) * RADIUS)
    const mesh = new THREE.Mesh(plateGeo, mat)
    mesh.position.copy(base)
    mesh.rotation.order = 'YXZ'
    mesh.rotation.y = theta
    mesh.renderOrder = 2 + i
    mesh.userData.index = i
    helix.add(mesh)

    // deterministic drift seed
    const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1
    const r2 = Math.abs(Math.sin((i + 1) * 78.233) * 12543.123) % 1
    const r3 = Math.abs(Math.sin((i + 2) * 39.425) * 9341.77) % 1
    const outward = new THREE.Vector3(Math.sin(theta), 0, Math.cos(theta))
    const tangent = new THREE.Vector3(Math.cos(theta), 0, -Math.sin(theta))
    const v = outward
      .clone()
      .multiplyScalar(0.30 + r1 * 0.22)
      .addScaledVector(tangent, (r2 - 0.5) * 0.42)
    v.y = 0.10 + r3 * 0.24
    const rv = new THREE.Vector3((r1 - 0.5) * 0.55, (r2 - 0.5) * 0.4, (r3 - 0.5) * 0.5)
    // slower, heavier plates on even indices
    if (i % 2 === 0) {
      v.multiplyScalar(0.78)
      rv.multiplyScalar(0.8)
    }

    plates.push({
      i,
      project,
      mesh,
      mat,
      tex,
      theta,
      base,
      outward,
      hover: 0,
      hoverTarget: 0,
      dim: 0,
      dimTarget: 0,
      opacity: 0,
      driftP: new THREE.Vector3(),
      driftV: v,
      driftR: new THREE.Vector3(),
      driftRV: rv,
      phase: r1 * Math.PI * 2,
      seedV: v.clone(),
      seedRV: rv.clone(),
      entered: false,
    })
  })

  // ---------- glass monolith ----------
  const monolith = new THREE.Group()
  root.add(monolith)

  const glassUniforms = {
    uDark: { value: 0 },
    uTime: { value: 0 },
    uAccent: { value: new THREE.Color(0x2455ff) },
    uAccent2: { value: new THREE.Color(0x0ea57a) },
  }
  const glassMat = new THREE.ShaderMaterial({
    vertexShader: GLASS_VERT,
    fragmentShader: GLASS_FRAG,
    uniforms: glassUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
  const glassGeo = new THREE.TorusKnotGeometry(0.92, 0.27, 126, 20, 2, 3)
  const glass = new THREE.Mesh(glassGeo, glassMat)
  glass.renderOrder = 1
  monolith.add(glass)

  const coreUniforms = { uTime: { value: 0 }, uDark: { value: 0 } }
  const coreMat = new THREE.ShaderMaterial({
    vertexShader: GLASS_VERT,
    fragmentShader: CORE_FRAG,
    uniforms: coreUniforms,
    transparent: true,
    depthWrite: false,
  })
  const coreGeo = new THREE.IcosahedronGeometry(0.46, 1)
  const core = new THREE.Mesh(coreGeo, coreMat)
  core.renderOrder = 0
  monolith.add(core)

  const cageGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.78, 1))
  const cageMat = new THREE.LineBasicMaterial({ color: 0x2455ff, transparent: true, opacity: 0.34 })
  const cage = new THREE.LineSegments(cageGeo, cageMat)
  monolith.add(cage)

  const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x2455ff, transparent: true, opacity: 0.38 })
  const ringGeo = new THREE.TorusGeometry(1.62, 0.006, 6, 96)
  const ring1 = new THREE.Mesh(ringGeo, ringMat1)
  ring1.rotation.x = 1.15
  monolith.add(ring1)
  const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x0ea57a, transparent: true, opacity: 0.42 })
  const ring2 = new THREE.Mesh(ringGeo, ringMat2)
  ring2.scale.setScalar(0.82)
  ring2.rotation.x = -0.9
  ring2.rotation.y = 0.6
  monolith.add(ring2)

  // ---------- dust particles ----------
  const PCOUNT = 110
  const pPos = new Float32Array(PCOUNT * 3)
  for (let k = 0; k < PCOUNT; k += 1) {
    const ang = (k * 2.399963) % (Math.PI * 2)
    const rad = 1.2 + ((k * 37) % 100) / 100 * 3.4
    pPos[k * 3] = Math.cos(ang) * rad
    pPos[k * 3 + 1] = ((k * 53) % 100) / 100 * 7 - 3.5
    pPos[k * 3 + 2] = Math.sin(ang) * rad
  }
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
  const pMat = new THREE.PointsMaterial({
    color: 0x2455ff,
    size: 0.05,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    sizeAttenuation: true,
  })
  const dust = new THREE.Points(pGeo, pMat)
  dust.renderOrder = 0
  root.add(dust)

  // ---------- state ----------
  let scrollP = 0
  let zeroG = false
  let heldRot = 0
  let heldY = 0
  let filterRot = 0
  let filterRotTarget = 0
  let filterY = 0
  let filterYTarget = 0
  let filterSet = null
  let hoverIndex = -1
  let focusIndex = 0
  let dark = 0
  let time = 0
  let last = performance.now()
  let active = true
  let disposed = false
  let needsRender = true
  let helixScale = 1
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const raycaster = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  const tmpV = new THREE.Vector3()
  const baseColor = new THREE.Color()
  const accentLight = new THREE.Color(0x2455ff)
  const accentDark = new THREE.Color(0x7e9cff)
  const tubeColor = new THREE.Color()

  // initial placement
  helix.position.y = TRAVEL_HALF
  helix.rotation.y = 0

  // group.position is in parent (unscaled) space, so the travel distance is
  // scaled by helixScale to keep plate 0 centred at scroll 0 on every viewport.
  function targetHelixY() {
    return (TRAVEL_HALF - scrollP * SPAN_Y + filterY) * helixScale
  }

  // ---------- sizing ----------
  function resize() {
    const w = Math.max(1, container.clientWidth)
    const h = Math.max(1, container.clientHeight)
    renderer.setSize(w, h, false)
    const aspect = w / h
    camera.aspect = aspect
    camDist = aspect >= 1.9 ? 7.6 : 9.2
    camera.position.set(0, 0.15, camDist)
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()

    const visH = 2 * camDist * Math.tan((38 * Math.PI) / 360)
    const visW = visH * aspect
    const heightFit = (visH / 6.33) * 0.95
    const horizFit = ((visW / 2) * 0.97) / 2.95
    const s = clamp(Math.min(0.86, heightFit, horizFit), 0.4, 0.86)
    helixScale = s
    helix.scale.setScalar(s)
    monolith.scale.setScalar(clamp(s / 0.86, 0.62, 1))
    // on wide screens the helix sits right of centre so the editorial copy stays clear;
    // on tall portrait screens it sits higher so plate 0 clears the headline
    root.position.x = aspect >= 1.05 ? 1.5 : 0
    root.position.y = aspect < 1.05 ? 1.05 : 0
    if (reduced || !zeroG) {
      helix.position.y = targetHelixY()
    }
    needsRender = true
  }
  resize()
  const ro = new ResizeObserver(() => resize())
  ro.observe(container)

  const io = new IntersectionObserver(
    (entries) => {
      active = entries[0]?.isIntersecting ?? true
      if (active) last = performance.now()
    },
    { threshold: 0.01 },
  )
  io.observe(container)

  // ---------- pointer ----------
  function setNdcFromEvent(e) {
    const rect = renderer.domElement.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
    pointer.tx = ndc.x
    pointer.ty = ndc.y
  }

  function raycastPlates() {
    raycaster.setFromCamera(ndc, camera)
    const hits = raycaster.intersectObjects(
      plates.map((p) => p.mesh),
      false,
    )
    for (const hit of hits) {
      const idx = hit.object.userData.index
      if (idx !== undefined && plates[idx] && plates[idx].opacity > 0.5) return idx
    }
    return -1
  }

  let dragging = false
  function onPointerMove(e) {
    if (e.pointerType === 'touch') return
    setNdcFromEvent(e)
    if (reduced) {
      setHoverIndex(raycastPlates())
      updateFrame(0.016)
      draw()
    }
  }
  function onPointerLeave() {
    pointer.tx = 0
    pointer.ty = 0
    setHoverIndex(-1)
    if (reduced) {
      updateFrame(0.016)
      draw()
    }
  }
  function onPointerDown(e) {
    dragging = true
    if (e.pointerType === 'touch') setNdcFromEvent(e)
  }
  function onClick(e) {
    setNdcFromEvent(e)
    const idx = raycastPlates()
    if (idx >= 0) {
      onOpen(idx)
      setHoverIndex(idx)
    }
  }
  function applyHoverTargets() {
    plates.forEach((p) => {
      p.hoverTarget = p.i === hoverIndex ? 1 : 0
    })
  }

  function setHoverIndex(idx) {
    if (idx === hoverIndex) return
    hoverIndex = idx
    applyHoverTargets()
    onHoverChange(hoverIndex)
    renderer.domElement.style.cursor = idx >= 0 ? 'pointer' : ''
  }

  const el = renderer.domElement
  el.addEventListener('pointermove', onPointerMove, { passive: true })
  el.addEventListener('pointerleave', onPointerLeave, { passive: true })
  el.addEventListener('pointerdown', onPointerDown, { passive: true })
  el.addEventListener('click', onClick)

  // ---------- state API ----------
  function setScroll(p) {
    scrollP = clamp(p, 0, 1)
    if (reduced) {
      snapHelixToTarget()
      updateFrame(0.016)
      draw()
    }
  }

  function setZeroG(on) {
    const next = !!on
    if (next === zeroG) return
    zeroG = next
    if (zeroG) {
      heldRot = helix.rotation.y
      heldY = helix.position.y
      if (!reduced) {
        plates.forEach((p) => {
          // restart from the seeded gentle velocity, slightly varied each release
          const jitter = 0.85 + 0.3 * Math.random()
          p.driftV.copy(p.seedV).multiplyScalar(jitter)
          p.driftRV.copy(p.seedRV).multiplyScalar(jitter)
        })
      }
    } else {
      // returning: spring back handled in updateFrame
      plates.forEach((p) => {
        p.driftV.multiplyScalar(0.2)
        p.driftRV.multiplyScalar(0.2)
      })
    }
    if (reduced) {
      dark = zeroG ? 1 : 0
      updateFrame(0.016)
      draw()
    }
  }

  function setFilter(indexes) {
    filterSet = indexes && indexes.length ? new Set(indexes) : null
    if (filterSet) {
      const first = indexes[0]
      filterRotTarget = -plates[first].theta
      filterYTarget = -plates[first].base.y - TRAVEL_HALF
    } else {
      filterRotTarget = 0
      filterYTarget = 0
    }
    plates.forEach((p) => {
      p.dimTarget = filterSet && !filterSet.has(p.i) ? 1 : 0
    })
    if (reduced) {
      filterRot = filterRotTarget
      filterY = filterYTarget
      plates.forEach((p) => (p.dim = p.dimTarget))
      snapHelixToTarget()
      updateFrame(0.016)
      draw()
    }
  }

  function focusPlate(index) {
    if (index < 0 || index >= plates.length) return
    filterRotTarget = -plates[index].theta
    filterYTarget = -plates[index].base.y - TRAVEL_HALF
  }

  function snapHelixToTarget() {
    filterRot = filterRotTarget
    filterY = filterYTarget
    const tRot = zeroG ? heldRot : -scrollP * SPAN_ROT + filterRot
    const tY = zeroG ? heldY : (TRAVEL_HALF - scrollP * SPAN_Y + filterY) * helixScale
    helix.rotation.y = tRot
    helix.position.y = tY
  }

  // ---------- per-frame update ----------
  function updateFrame(dtRaw) {
    const dt = clamp(dtRaw, 0.001, 0.05)
    time += dt

    // dark inversion uniform
    dark = reduced ? (zeroG ? 1 : 0) : damp(dark, zeroG ? 1 : 0, 5.5, dt)
    bgUniforms.uDark.value = dark
    glassUniforms.uDark.value = dark
    coreUniforms.uDark.value = dark
    glassUniforms.uTime.value = time
    coreUniforms.uTime.value = time

    // pointer parallax (camera look offset)
    pointer.x = reduced ? 0 : damp(pointer.x, pointer.tx, 4, dt)
    pointer.y = reduced ? 0 : damp(pointer.y, pointer.ty, 4, dt)

    // helix transform
    filterRot = reduced ? filterRotTarget : damp(filterRot, filterRotTarget, 4.5, dt)
    filterY = reduced ? filterYTarget : damp(filterY, filterYTarget, 4.5, dt)
    const tRot = zeroG ? heldRot : -scrollP * SPAN_ROT + filterRot
    const tY = zeroG ? heldY : targetHelixY()
    if (reduced) {
      helix.rotation.y = tRot
      helix.position.y = tY
    } else {
      helix.rotation.y = damp(helix.rotation.y, tRot, 6.5, dt)
      helix.position.y = damp(helix.position.y, tY, 6.5, dt)
    }

    // idle monolith motion
    const spin = reduced ? 0 : dt
    glass.rotation.y += spin * 0.17
    glass.rotation.x += spin * 0.09
    glass.rotation.z -= spin * 0.05
    core.rotation.y -= spin * 0.24
    core.rotation.x += spin * 0.12
    cage.rotation.y -= spin * 0.16
    cage.rotation.z += spin * 0.1
    ring1.rotation.z += spin * 0.22
    ring2.rotation.z -= spin * 0.16
    const pulse = reduced ? 1 : 1 + Math.sin(time * 1.4) * 0.035
    core.scale.setScalar(pulse)
    dust.rotation.y += spin * 0.025
    dust.position.y = reduced ? 0 : Math.sin(time * 0.22) * 0.18

    // theme-driven colours
    baseColor.copy(accentLight).lerp(accentDark, dark)
    tubeColor.setHex(0x2455ff).lerp(new THREE.Color(0x86a6ff), dark)
    railMat.color.copy(tubeColor)
    railMat.opacity = damp(railMat.opacity, zeroG ? 0.07 : 0.22, 5, dt)
    ringMat1.color.copy(tubeColor)
    cageMat.color.copy(tubeColor)
    pMat.color.copy(tubeColor)
    pMat.opacity = damp(pMat.opacity, zeroG ? 0.78 : 0.5, 4, dt)
    pMat.size = damp(pMat.size, zeroG ? 0.065 : 0.05, 4, dt)

    // plates
    let maxDrift = 0
    for (const pl of plates) {
      // fade in on first frames
      pl.opacity = reduced ? 1 : damp(pl.opacity, 1, 3.2, dt * 2.5)

      // hover
      pl.hover = reduced ? pl.hoverTarget : damp(pl.hover, pl.hoverTarget, 12, dt)
      // dim for filters
      pl.dim = reduced ? pl.dimTarget : damp(pl.dim, pl.dimTarget, 9, dt)

      // drift simulation
      const dP = pl.driftP
      const dV = pl.driftV
      const dR = pl.driftR
      const dRV = pl.driftRV
      if (zeroG && !reduced) {
        // gentle buoyancy + slow angular momentum
        dV.x += Math.sin(time * 0.62 + pl.phase) * 0.045 * dt
        dV.y += (0.05 + Math.sin(time * 0.48 + pl.phase * 1.7) * 0.05) * dt
        dV.z += Math.cos(time * 0.55 + pl.phase * 0.8) * 0.045 * dt
        dV.multiplyScalar(Math.max(0, 1 - 0.045 * dt))
        dP.addScaledVector(dV, dt)
        const len = dP.length()
        if (len > 1.65) {
          tmpV.copy(dP).divideScalar(len)
          dP.addScaledVector(tmpV, -(len - 1.65) * 0.85)
          const vn = dV.dot(tmpV)
          if (vn > 0) dV.addScaledVector(tmpV, -1.55 * vn)
        }
        dR.addScaledVector(dRV, dt)
        const rl = dR.length()
        if (rl > 0.62) {
          tmpV.copy(dR).divideScalar(rl)
          dR.addScaledVector(tmpV, -(rl - 0.62) * 0.7)
          const vn = dRV.dot(tmpV)
          if (vn > 0) dRV.addScaledVector(tmpV, -1.4 * vn)
        }
      } else if (!reduced) {
        // critically-ish damped spring back to the track
        const kP = 120
        const cP = 15.5
        const kR = 95
        const cR = 13
        dV.x += (-kP * dP.x - cP * dV.x) * dt
        dV.y += (-kP * dP.y - cP * dV.y) * dt
        dV.z += (-kP * dP.z - cP * dV.z) * dt
        dP.addScaledVector(dV, dt)
        dRV.x += (-kR * dR.x - cR * dRV.x) * dt
        dRV.y += (-kR * dR.y - cR * dRV.y) * dt
        dRV.z += (-kR * dR.z - cR * dRV.z) * dt
        dR.addScaledVector(dRV, dt)
        if (dP.lengthSq() < 1e-6 && dV.lengthSq() < 1e-5) {
          dP.set(0, 0, 0)
          dV.set(0, 0, 0)
        }
        if (dR.lengthSq() < 1e-6 && dRV.lengthSq() < 1e-5) {
          dR.set(0, 0, 0)
          dRV.set(0, 0, 0)
        }
      }
      const driftLen = dP.length()
      if (driftLen > maxDrift) maxDrift = driftLen

      const bob = zeroG && !reduced ? Math.sin(time * 0.7 + pl.phase) * 0.04 : 0
      const lift = pl.hover * 0.44
      pl.mesh.position.set(
        pl.base.x + dP.x + pl.outward.x * lift,
        pl.base.y + dP.y + bob,
        pl.base.z + dP.z + pl.outward.z * lift,
      )
      const tiltX = pl.hover * -0.1
      pl.mesh.rotation.x = dR.x + tiltX
      pl.mesh.rotation.y = pl.theta + dR.y + pl.hover * 0.05
      pl.mesh.rotation.z = dR.z
      const sc = 1 + pl.hover * 0.055
      pl.mesh.scale.setScalar(sc)

      const u = pl.mat.uniforms
      u.uHover.value = pl.hover
      u.uDim.value = pl.dim
      u.uDark.value = dark
      u.uOpacity.value = pl.opacity
      u.uAccent.value.copy(baseColor)
    }

    // camera parallax + focus target
    const px = pointer.x * 0.55
    const py = pointer.y * 0.35
    camera.position.x = damp(camera.position.x, reduced ? 0 : px, 4, dt)
    camera.position.y = damp(camera.position.y, 0.15 + (reduced ? 0 : py), 4, dt)
    camera.lookAt(0, 0, 0)

    // focus plate = whichever plate is nearest the front centre
    let best = -1
    let bestScore = -Infinity
    for (const pl of plates) {
      tmpV.copy(pl.mesh.position)
      helix.localToWorld(tmpV)
      const score = tmpV.z - Math.abs(tmpV.x) * 1.6 - Math.abs(tmpV.y) * 1.1
      if (score > bestScore) {
        bestScore = score
        best = pl.i
      }
    }
    const nextFocus = hoverIndex >= 0 ? hoverIndex : zeroG ? focusIndex : best
    if (nextFocus >= 0 && nextFocus !== focusIndex) {
      focusIndex = nextFocus
      onFocus(focusIndex)
    }
    return maxDrift
  }

  // ---------- render loop ----------
  let rafId = 0
  function draw() {
    renderer.render(scene, camera)
    needsRender = false
  }

  function loop(now) {
    if (disposed) return
    rafId = requestAnimationFrame(loop)
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000))
    last = now
    if (!active || document.hidden) return
    if (reduced) {
      if (needsRender) {
        updateFrame(0.016)
        draw()
      }
      return
    }
    // hover raycast while pointer is inside
    if (pointer.tx !== 0 || pointer.ty !== 0) {
      setHoverIndex(raycastPlates())
    }
    updateFrame(dt)
    draw()
  }
  last = performance.now()
  rafId = requestAnimationFrame(loop)

  // initial render so the hero never flashes empty
  updateFrame(0.016)
  draw()

  // ---------- debug / verification API ----------
  function getState() {
    const rect = renderer.domElement.getBoundingClientRect()
    const screens = plates.map((pl) => {
      tmpV.copy(pl.mesh.position)
      helix.localToWorld(tmpV)
      const w = tmpV.clone()
      tmpV.project(camera)
      return {
        i: pl.i,
        x: Math.round(rect.left + (tmpV.x * 0.5 + 0.5) * rect.width),
        y: Math.round(rect.top + (-tmpV.y * 0.5 + 0.5) * rect.height),
        z: +w.z.toFixed(2),
        wx: +w.x.toFixed(2),
        wy: +w.y.toFixed(2),
        front: tmpV.z < 1 && w.z > 0,
        drift: +pl.driftP.length().toFixed(3),
        hover: +pl.hover.toFixed(2),
        dim: +pl.dim.toFixed(2),
      }
    })
    return {
      scrollP,
      zeroG,
      dark: +dark.toFixed(3),
      hoverIndex,
      focusIndex,
      rotY: +helix.rotation.y.toFixed(3),
      groupY: +helix.position.y.toFixed(3),
      scale: +helix.scale.x.toFixed(3),
      rect: { w: Math.round(rect.width), h: Math.round(rect.height) },
      maxDrift: +Math.max(0, ...plates.map((p) => p.driftP.length())).toFixed(3),
      plates: screens,
    }
  }

  function dispose() {
    disposed = true
    cancelAnimationFrame(rafId)
    ro.disconnect()
    io.disconnect()
    el.removeEventListener('pointermove', onPointerMove)
    el.removeEventListener('pointerleave', onPointerLeave)
    el.removeEventListener('pointerdown', onPointerDown)
    el.removeEventListener('click', onClick)
    plateGeo.dispose()
    plates.forEach((p) => {
      p.mat.dispose()
      p.tex.dispose()
    })
    glassGeo.dispose()
    glassMat.dispose()
    coreGeo.dispose()
    coreMat.dispose()
    cageGeo.dispose()
    cageMat.dispose()
    ringGeo.dispose()
    ringMat1.dispose()
    ringMat2.dispose()
    railGeo.dispose()
    railMat.dispose()
    pGeo.dispose()
    pMat.dispose()
    bgMat.dispose()
    bgMesh.geometry.dispose()
    renderer.dispose()
    if (el.parentNode) el.parentNode.removeChild(el)
  }

  function refreshTextures() {
    plates.forEach((pl) => {
      const c = pl.tex.image
      const ctx = c && c.getContext && c.getContext('2d')
      if (!ctx) return
      const fresh = createPlateCanvas(pl.project, c.width, c.height)
      ctx.clearRect(0, 0, c.width, c.height)
      ctx.drawImage(fresh, 0, 0)
      pl.tex.needsUpdate = true
    })
    updateFrame(0.016)
    draw()
  }

  return { setScroll, setZeroG, setFilter, focusPlate, refreshTextures, getState, dispose, resize }
}

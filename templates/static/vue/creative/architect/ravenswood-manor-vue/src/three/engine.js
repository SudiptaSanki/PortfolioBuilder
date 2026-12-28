// Ravenswood Estate — Three.js r170 engine.
// A procedural four-room enfilade (Foyer → Library → Conservatory → Study) with
// a spring-damped camera route through the archways, pointer-tracked hand lantern,
// Lantern / Moonlit atmosphere presets, clickable glowing brass artifacts,
// UnrealBloom + ACES film grade, and graceful reduced-motion / context-loss paths.
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import * as TX from './textures.js'
import { makeMaterials, buildEstate } from './rooms.js'
import { GradeShader } from './grade.js'
import { makeHandLantern } from './arch.js'

const FOV = { wide: 50, portrait: 65, short: 46 }

// Camera poses per room (interrupted-transit safe: any pose can start a route).
const CAMS = [
  { pos: new THREE.Vector3(1.95, 1.72, 4.22), look: new THREE.Vector3(-0.55, 2.2, -3.3) },
  { pos: new THREE.Vector3(12.9, 1.68, 3.92), look: new THREE.Vector3(15.35, 2.05, -3.3) },
  { pos: new THREE.Vector3(31.15, 1.7, 4.12), look: new THREE.Vector3(29.25, 2.3, -3.0) },
  { pos: new THREE.Vector3(42.75, 1.72, 3.95), look: new THREE.Vector3(44.85, 1.98, -3.1) },
]
// Portrait (phone) poses: a little further back and centred on each room's focal object.
const CAMS_PORTRAIT = [
  { pos: new THREE.Vector3(0.8, 1.74, 4.76), look: new THREE.Vector3(-0.2, 2.25, -3.4) },
  { pos: new THREE.Vector3(14.25, 1.7, 4.76), look: new THREE.Vector3(15.2, 2.1, -3.5) },
  { pos: new THREE.Vector3(30.05, 1.72, 4.76), look: new THREE.Vector3(29.35, 2.35, -3.2) },
  { pos: new THREE.Vector3(43.9, 1.74, 4.76), look: new THREE.Vector3(44.9, 2.0, -3.3) },
]
const CENTERS = [0, 14.8, 29.6, 44.4]
const DOORS = [new THREE.Vector3(7.4, 1.8, 0.05), new THREE.Vector3(22.2, 1.8, 0.05), new THREE.Vector3(37.0, 1.8, 0.05)]
const ROOM_LIGHT_POS = [
  [0, 4.15, -0.7],
  [14.9, 3.55, -1.35],
  [29.4, 3.75, -1.25],
  [44.9, 3.0, -0.9],
]

// Art-directed look presets — lights, fog, glass, grade and bloom move together.
const MODES = {
  lantern: {
    fog: 0x1b222c, fogDensity: 0.015, bg: 0x0b0f15,
    hemiSky: 0x9ab2d6, hemiGround: 0x36353c, hemiInt: 3.6,
    moonColor: 0x8fb0dd, moonInt: 0.6,
    roomColor: 0xffc898, roomInt: [40, 44, 46, 24],
    lanternColor: 0xffc690, lanternInt: 40,
    bloom: { strength: 0.34, radius: 0.55, threshold: 0.72 },
    grade: { exposure: 2.8, tint: [1.005, 1.0, 1.0], sat: 1.04, contrast: 1.05, vignette: 0.3, grain: 0.028 },
    dust: { color: [1.0, 0.82, 0.6], opacity: 0.4 },
    fire: 1,
  },
  moonlit: {
    fog: 0x101d2e, fogDensity: 0.013, bg: 0x070d17,
    hemiSky: 0xa6c0e4, hemiGround: 0x1a2532, hemiInt: 4.2,
    moonColor: 0xb4d0f4, moonInt: 5.2,
    roomColor: 0xff9460, roomInt: [8, 3.5, 9, 8],
    lanternColor: 0xbfdcff, lanternInt: 34,
    bloom: { strength: 0.44, radius: 0.65, threshold: 0.7 },
    grade: { exposure: 3.3, tint: [0.95, 0.995, 1.06], sat: 0.84, contrast: 1.07, vignette: 0.36, grain: 0.026 },
    dust: { color: [0.74, 0.86, 1.0], opacity: 0.46 },
    fire: 0.45,
  },
}

function buildEnv(renderer) {
  const env = new THREE.Scene()
  env.background = new THREE.Color(0.012, 0.015, 0.02)
  const disposables = []
  const panel = (w, h, rgb, pos, rot) => {
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(rgb[0], rgb[1], rgb[2]), side: THREE.DoubleSide, toneMapped: false, fog: false })
    const geo = new THREE.PlaneGeometry(w, h)
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(pos[0], pos[1], pos[2])
    mesh.rotation.set(rot[0], rot[1], rot[2])
    env.add(mesh)
    disposables.push(geo, mat)
  }
  // dark plaster shell
  panel(40, 40, [0.05, 0.058, 0.075], [0, 12, 0], [Math.PI / 2, 0, 0]) // ceiling
  panel(40, 40, [0.1, 0.075, 0.055], [0, -2, 0], [-Math.PI / 2, 0, 0]) // parquet bounce
  panel(40, 16, [0.055, 0.064, 0.082], [0, 5, -14], [0, 0, 0])
  panel(40, 16, [0.07, 0.064, 0.058], [0, 5, 14], [0, Math.PI, 0])
  panel(16, 40, [0.05, 0.06, 0.08], [14, 5, 0], [0, -Math.PI / 2, 0])
  panel(16, 40, [0.05, 0.06, 0.08], [-14, 5, 0], [0, Math.PI / 2, 0])
  // cool moonlit window panels (front-left and behind) + warm candle pools
  panel(8, 9, [0.42, 0.58, 0.92], [-6, 5.5, -13.5], [0, 0, 0])
  panel(5, 7, [0.3, 0.42, 0.7], [7, 6, -13.5], [0, 0, 0])
  panel(4.5, 3.2, [1.3, 0.78, 0.36], [11.5, 3.4, 2], [0, -Math.PI / 2, 0])
  panel(3.4, 2.4, [1.05, 0.62, 0.28], [-11.5, 3.2, -2], [0, Math.PI / 2, 0])
  panel(5, 0.5, [1.5, 1.05, 0.6], [0, 11.4, -1], [Math.PI / 2, 0, 0])
  const pmrem = new THREE.PMREMGenerator(renderer)
  const rt = pmrem.fromScene(env, 0.03, 0.1, 100)
  pmrem.dispose()
  disposables.forEach((d) => d.dispose())
  return rt
}

function buildTextures(aniso) {
  const T = {
    checker: TX.checkerFloor(),
    parquet: TX.parquet(),
    parquetDark: TX.parquet([56, 37, 26]),
    flag: TX.flagstone(),
    ashlar: TX.ashlar(),
    panels: TX.woodPanels(),
    plaster: TX.plaster(),
    moonWin: TX.moonWindow(),
    sky: TX.nightSky(),
    map: TX.mapSheet(),
    globe: TX.globeTexture(),
    mosaic: TX.mosaic(),
    portraits: [TX.portraitTexture(1), TX.portraitTexture(2), TX.portraitTexture(3)],
    rugRunner: TX.rugTexture({ field: '#5a1f26', border: '#1e3f3c', accent: '#c98b3e', seed: 3 }),
    rugLibrary: TX.rugTexture({ field: '#561d24', border: '#1d3a3f', accent: '#c98b3e', seed: 7 }),
    rugStudy: TX.rugTexture({ field: '#1e4340', border: '#5a1f26', accent: '#c98b3e', seed: 11 }),
    halo: TX.haloSprite(),
    mote: TX.moteSprite(),
    beam: TX.beamTexture(),
  }
  T.rugRunner.center.set(0.5, 0.5)
  T.rugRunner.rotation = Math.PI / 2
  for (const k of ['checker', 'parquet', 'parquetDark', 'flag', 'ashlar', 'panels', 'plaster', 'mosaic', 'globe']) {
    T[k].anisotropy = aniso
  }
  return T
}

export async function createRavenswood({ canvas, stageEl, reducedMotion = false, initial = {}, onState = () => {} }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' })
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6)
  renderer.setPixelRatio(pixelRatio)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(MODES.lantern.bg)
  scene.fog = new THREE.FogExp2(MODES.lantern.fog, MODES.lantern.fogDensity)

  let envRT = buildEnv(renderer)
  scene.environment = envRT.texture
  scene.environmentIntensity = 0.5

  const camera = new THREE.PerspectiveCamera(FOV.wide, 1, 0.08, 130)
  scene.add(camera) // the hand lantern is a child of the camera

  // textures & materials
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  const T = buildTextures(aniso)
  const M = makeMaterials(T)
  M.runnerRug = new THREE.MeshStandardMaterial({ map: T.rugRunner, roughness: 0.95 })
  M.libraryRug = new THREE.MeshStandardMaterial({ map: T.rugLibrary, roughness: 0.95 })
  M.studyRug = new THREE.MeshStandardMaterial({ map: T.rugStudy, roughness: 0.95 })

  const estate = buildEstate({ M, T, haloTex: T.halo, beamTex: T.beam, moteTex: T.mote })
  scene.add(estate.root)

  // ── Lights ─────────────────────────────────────────────────────────────
  const hemi = new THREE.HemisphereLight(0x9ab2d6, 0x36353c, 3.6)
  scene.add(hemi)

  const moon = new THREE.DirectionalLight(0x8fb0dd, 0.55)
  moon.castShadow = true
  moon.shadow.mapSize.set(1024, 1024)
  moon.shadow.camera.left = -9.5
  moon.shadow.camera.right = 9.5
  moon.shadow.camera.top = 9.5
  moon.shadow.camera.bottom = -9.5
  moon.shadow.camera.near = 1
  moon.shadow.camera.far = 40
  moon.shadow.bias = -0.0006
  moon.shadow.normalBias = 0.045
  moon.shadow.radius = 4
  scene.add(moon)
  scene.add(moon.target)

  const roomLights = ROOM_LIGHT_POS.map((p, i) => {
    const l = new THREE.PointLight(0xffb066, 1, 17, 2)
    l.position.set(p[0], p[1], p[2])
    l.userData.idx = i
    scene.add(l)
    return l
  })
  const lanternLight = new THREE.PointLight(0xffb26a, 40, 13, 2)
  lanternLight.position.set(2, 2, 2)
  scene.add(lanternLight)

  // hand lantern carried at the corner of the view
  const hand = makeHandLantern({ M, haloTex: T.halo })
  hand.group.scale.setScalar(0.95)
  camera.add(hand.group)

  // ── Post-processing: RenderPass → UnrealBloom → Grade (ACES + sRGB + vignette + grain) ──
  const composer = new EffectComposer(renderer)
  composer.setPixelRatio(pixelRatio)
  const renderPass = new RenderPass(scene, camera)
  const bloom = new UnrealBloomPass(new THREE.Vector2(1280, 720), MODES.lantern.bloom.strength, MODES.lantern.bloom.radius, MODES.lantern.bloom.threshold)
  const grade = new ShaderPass(GradeShader)
  composer.addPass(renderPass)
  composer.addPass(bloom)
  composer.addPass(grade)

  // ── State ──────────────────────────────────────────────────────────────
  let mode = initial.mode === 'moonlit' ? 'moonlit' : 'lantern'
  let currentRoom = Math.min(3, Math.max(0, initial.room ?? 0))
  let targetRoom = currentRoom
  const camPos = CAMS[currentRoom].pos.clone()
  const camLook = CAMS[currentRoom].look.clone()
  let route = null
  let hoverId = null
  let ctxLost = false
  let ready = false
  let traceOn = false
  let trace = []

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const ndc = new THREE.Vector2(-2, -2)
  const raycaster = new THREE.Raycaster()
  const tmpV = new THREE.Vector3()
  const tmpV2 = new THREE.Vector3()
  const tmpV3 = new THREE.Vector3()
  const fwd = new THREE.Vector3()
  const rightV = new THREE.Vector3()
  const upV = new THREE.Vector3()
  const camRight = new THREE.Vector3()
  const camUp = new THREE.Vector3()
  const camFwd = new THREE.Vector3()
  const hitMeshes = estate.artifacts.map((a) => a.group.children.find((c) => c.userData && c.userData.clueId === a.id)).filter(Boolean)

  let W = 1
  let H = 1
  let aspect = 1

  // ── mode application ───────────────────────────────────────────────────
  function setMode(next) {
    mode = next === 'moonlit' ? 'moonlit' : 'lantern'
    const P = MODES[mode]
    scene.fog.color.setHex(P.fog)
    scene.fog.density = P.fogDensity
    scene.background.setHex(P.bg)
    hemi.color.setHex(P.hemiSky)
    hemi.groundColor.setHex(P.hemiGround)
    hemi.intensity = P.hemiInt
    moon.color.setHex(P.moonColor)
    moon.intensity = P.moonInt
    roomLights.forEach((l, i) => { l.color.setHex(P.roomColor); l.userData.base = P.roomInt[i] })
    lanternLight.color.setHex(P.lanternColor)
    lanternLight.userData.base = P.lanternInt
    bloom.strength = P.bloom.strength
    bloom.radius = P.bloom.radius
    bloom.threshold = P.bloom.threshold
    grade.uniforms.uExposure.value = P.grade.exposure
    grade.uniforms.uTint.value = P.grade.tint
    grade.uniforms.uSat.value = P.grade.sat
    grade.uniforms.uContrast.value = P.grade.contrast
    grade.uniforms.uVignette.value = P.grade.vignette
    grade.uniforms.uGrain.value = P.grade.grain
    estate.dust.material.uniforms.uColor.value.setRGB(...P.dust.color)
    estate.dust.material.uniforms.uOpacity.value = P.dust.opacity
    estate.applyMode(mode)
    M.lanternFlame.color.setRGB(...(mode === 'moonlit' ? [0.6, 0.8, 1.3] : [2.6, 1.7, 0.8]))
    hand.halo.material.color.set(mode === 'moonlit' ? 0x9cc4ff : 0xffc07a)
    emitState()
    requestRender()
  }

  // ── room route ─────────────────────────────────────────────────────────
  const poses = () => (aspect < 0.8 ? CAMS_PORTRAIT : CAMS)

  function snap() {
    route = null
    const P = poses()
    camPos.copy(P[targetRoom].pos)
    camLook.copy(P[targetRoom].look)
    currentRoom = targetRoom
  }

  function setRoom(i, { immediate = false } = {}) {
    i = Math.min(3, Math.max(0, i | 0))
    targetRoom = i
    if (immediate || reducedMotion) {
      snap()
      emitState()
      requestRender()
      return
    }
    const P = poses()
    if (route && Math.abs(camPos.x - P[i].pos.x) < 0.4) {
      // already heading there
      return
    }
    const dest = P[i]
    const nodes = [{ pos: camPos.clone(), look: camLook.clone() }]
    const dx = dest.pos.x - camPos.x
    const doors = []
    if (dx > 0) {
      for (let k = 0; k < 3; k += 1) if (DOORS[k].x > camPos.x + 0.6 && DOORS[k].x < dest.pos.x - 0.6) doors.push(k)
    } else {
      for (let k = 2; k >= 0; k -= 1) if (DOORS[k].x < camPos.x - 0.6 && DOORS[k].x > dest.pos.x + 0.6) doors.push(k)
    }
    for (const k of doors) {
      const look = P[k].look.clone().lerp(P[k + 1].look, dx > 0 ? 0.78 : 0.22)
      nodes.push({ pos: DOORS[k].clone(), look })
    }
    nodes.push({ pos: dest.pos.clone(), look: dest.look.clone() })
    const posCurve = new THREE.CatmullRomCurve3(nodes.map((n) => n.pos), false, 'centripetal', 0.5)
    const lookCurve = new THREE.CatmullRomCurve3(nodes.map((n) => n.look), false, 'centripetal', 0.5)
    route = { posCurve, lookCurve, n: nodes.length, u: 0, vel: 0, targetU: nodes.length - 1 }
    emitState()
    requestRender()
  }

  // ── hover / picking ────────────────────────────────────────────────────
  function emitHover(id) {
    if (id === hoverId) return
    hoverId = id
    canvas.style.cursor = id ? 'pointer' : ''
    let pt = null
    if (id) {
      const a = estate.artifacts.find((x) => x.id === id)
      if (a) {
        tmpV.copy(a.center).project(camera)
        pt = { x: Math.round((tmpV.x * 0.5 + 0.5) * W), y: Math.round((-tmpV.y * 0.5 + 0.5) * H) }
      }
    }
    onState({ type: 'hover', id, pt })
    requestRender()
  }

  function pickAt(clientX, clientY) {
    const r = canvas.getBoundingClientRect()
    if (r.width < 2 || r.height < 2) return null
    ndc.x = ((clientX - r.left) / r.width) * 2 - 1
    ndc.y = -((clientY - r.top) / r.height) * 2 + 1
    tmpV.setFromMatrixPosition(camera.matrixWorld)
    raycaster.setFromCamera(ndc, camera)
    estate.root.updateMatrixWorld()
    const hits = raycaster.intersectObjects(hitMeshes, false)
    return hits.length ? hits[0].object.userData.clueId : null
  }

  function triggerArtifact(id) {
    const a = estate.artifacts.find((x) => x.id === id)
    if (!a) return false
    a.pulse = 1
    onState({ type: 'open-clue', id })
    requestRender()
    return true
  }

  function artifactScreen(id) {
    const a = estate.artifacts.find((x) => x.id === id)
    if (!a) return null
    camera.updateMatrixWorld()
    tmpV.copy(a.center).project(camera)
    return { x: (tmpV.x * 0.5 + 0.5) * W, y: (-tmpV.y * 0.5 + 0.5) * H, inFront: tmpV.z < 1 }
  }

  // ── DOM events ─────────────────────────────────────────────────────────
  let down = null
  const onPointerMove = (e) => {
    const r = stageEl.getBoundingClientRect()
    if (r.width < 2 || r.height < 2) return
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
    const relY = e.clientY - r.top
    // the carried lantern only answers to the hall itself — not to the header chrome
    if (inside && relY > 78) {
      pointer.tx = Math.max(-0.9, Math.min(0.9, ((e.clientX - r.left) / r.width) * 2 - 1))
      pointer.ty = Math.max(-0.9, Math.min(0.9, -((relY / r.height) * 2 - 1)))
    }
    if (e.pointerType === 'touch') return
    if (inside) {
      const id = pickAt(e.clientX, e.clientY)
      emitHover(id)
    } else if (hoverId) {
      emitHover(null)
    }
  }
  const onPointerDown = (e) => {
    if (e.target !== canvas) return
    down = { x: e.clientX, y: e.clientY, t: performance.now() }
  }
  // Open clues on the native click (fired after pointerup) so the dialog that
  // appears can never swallow the same click as a backdrop press.
  const onClick = (e) => {
    if (e.target !== canvas || !down) return
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y)
    const quick = performance.now() - down.t < 900
    down = null
    if (moved > 9 || !quick) return
    const id = pickAt(e.clientX, e.clientY)
    if (id) {
      emitHover(null)
      triggerArtifact(id)
    }
  }
  const onLeave = () => { if (hoverId) emitHover(null) }
  const onCtxLost = (e) => {
    e.preventDefault()
    ctxLost = true
    emitState()
  }
  const onCtxRestored = () => {
    try {
      envRT = buildEnv(renderer)
      scene.environment = envRT.texture
      moon.shadow.needsUpdate = true
      renderer.shadowMap.needsUpdate = true
    } catch (err) { /* keep going with what we have */ }
    ctxLost = false
    emitState()
    requestRender(4)
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  stageEl.addEventListener('pointerdown', onPointerDown, { passive: true })
  canvas.addEventListener('click', onClick)
  stageEl.addEventListener('pointerleave', onLeave)
  canvas.addEventListener('webglcontextlost', onCtxLost, false)
  canvas.addEventListener('webglcontextrestored', onCtxRestored, false)

  // ── Resize ─────────────────────────────────────────────────────────────
  function resize() {
    const w = Math.max(1, stageEl.clientWidth || window.innerWidth)
    const h = Math.max(1, stageEl.clientHeight || window.innerHeight)
    W = w
    H = h
    aspect = w / h
    renderer.setSize(w, h, false)
    composer.setSize(w, h)
    camera.aspect = aspect
    camera.fov = aspect < 0.8 ? FOV.portrait : aspect > 1.95 ? FOV.short : FOV.wide
    camera.updateProjectionMatrix()
    grade.uniforms.uResolution.value = [w * pixelRatio, h * pixelRatio]
    estate.dust.material.uniforms.uPixelRatio.value = pixelRatio
    // hand lantern sits in the lower-right corner for every aspect
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * 1.42
    const halfW = halfH * aspect
    hand.homeX = halfW * 0.78
    hand.homeY = -halfH * 0.78
    hand.homeZ = -1.42
    // keep the resting camera framed for the new aspect (portrait phones get their own poses)
    if (!route) {
      const P = poses()
      camPos.copy(P[currentRoom].pos)
      camLook.copy(P[currentRoom].look)
    }
    requestRender(2)
  }
  const ro = new ResizeObserver(resize)
  ro.observe(stageEl)
  window.addEventListener('resize', resize)

  // ── Visibility ─────────────────────────────────────────────────────────
  let inView = true
  const io = new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting
    if (inView) requestRender(2)
  }, { threshold: 0.02 })
  io.observe(stageEl)

  // ── Loop control ───────────────────────────────────────────────────────
  let paused = false
  let frozen = false
  let frozenAt = 0
  let elapsed = 0
  let last = performance.now()
  let raf = 0
  let frames = 0
  let dirtyFrames = 2

  function requestRender(n = 2) { dirtyFrames = Math.max(dirtyFrames, n) }

  function emitState() {
    onState({
      type: 'state',
      room: currentRoom,
      targetRoom,
      mode,
      moving: !!route,
      hover: hoverId,
      ctxLost,
      ready,
    })
  }

  // ── Per-frame simulation ───────────────────────────────────────────────
  function update(dt, t) {
    // route spring
    if (route) {
      const omega = 1.75
      const k = omega * omega
      const c = 2 * omega
      let h = Math.min(dt, 0.05)
      let remaining = dt
      let guard = 0
      while (remaining > 1e-5 && guard < 12) {
        const step = Math.min(h, remaining)
        route.vel += (-k * (route.u - route.targetU) - c * route.vel) * step
        route.u += route.vel * step
        remaining -= step
        guard += 1
        if (traceOn) {
          route.posCurve.getPoint(Math.max(0, Math.min(1, route.u / route.targetU)), tmpV3)
          trace.push([+tmpV3.x.toFixed(2), +tmpV3.y.toFixed(2), +tmpV3.z.toFixed(2)])
        }
      }
      if (Math.abs(route.u - route.targetU) < 0.0018 && Math.abs(route.vel) < 0.005) {
        snap()
        emitState()
      } else {
        const uu = Math.max(0, Math.min(route.targetU, route.u))
        const tt = uu / route.targetU
        route.posCurve.getPoint(tt, camPos)
        route.lookCurve.getPoint(tt, camLook)
      }
    }

    // pointer smoothing (lantern)
    const lerp = reducedMotion ? 1 : Math.min(1, dt * 5.5)
    pointer.x += (pointer.tx - pointer.x) * lerp
    pointer.y += (pointer.ty - pointer.y) * lerp

    // camera basis + gentle pointer parallax (zero while passing through the arches)
    fwd.copy(camLook).sub(camPos).normalize()
    rightV.crossVectors(fwd, camera.up).normalize()
    upV.crossVectors(rightV, fwd).normalize()
    const parallax = reducedMotion ? 0 : Math.max(0, Math.min(1, (camPos.z - 0.9) / 2.2))
    camera.position.copy(camPos).addScaledVector(rightV, pointer.x * 0.36 * parallax).addScaledVector(upV, pointer.y * 0.2 * parallax)
    tmpV2.copy(camLook).addScaledVector(rightV, pointer.x * 0.6 * parallax).addScaledVector(upV, pointer.y * 0.32 * parallax)
    camera.lookAt(tmpV2)
    camera.updateMatrixWorld()
    camFwd.set(0, 0, -1).applyQuaternion(camera.quaternion)
    camRight.set(1, 0, 0).applyQuaternion(camera.quaternion)
    camUp.set(0, 1, 0).applyQuaternion(camera.quaternion)

    if (traceOn) trace.push([+camPos.x.toFixed(2), +camPos.y.toFixed(2), +camPos.z.toFixed(2)])

    // hand lantern sway in the corner of the view
    hand.group.position.set(hand.homeX + pointer.x * 0.05, hand.homeY + pointer.y * 0.035 + Math.sin(t * 1.3) * 0.012, hand.homeZ)
    hand.group.rotation.z = -pointer.x * 0.22 + Math.sin(t * 1.1) * 0.035
    hand.group.rotation.x = pointer.y * 0.14

    // pointer-tracked lantern light in the hall
    lanternLight.position.copy(camera.position)
      .addScaledVector(camFwd, 3.3)
      .addScaledVector(camRight, pointer.x * 3.3 + 0.35)
      .addScaledVector(camUp, pointer.y * 1.9 + 0.55)
    const foc = Math.max(0, Math.min(3, Math.round((camera.position.x - CENTERS[0]) / 14.8)))
    lanternLight.position.x = Math.max(CENTERS[foc] - 6.6, Math.min(CENTERS[foc] + 6.6, lanternLight.position.x))
    lanternLight.position.z = Math.max(-4.0, Math.min(3.6, lanternLight.position.z))

    // moon key follows the active room; its shadow map re-fits once per room move
    const cx = CENTERS[foc]
    moon.position.set(cx - 2.6, 7.3, -14)
    moon.target.position.set(cx + 0.6, 1.1, 0.6)
    moon.target.updateMatrixWorld()

    // lights
    const P = MODES[mode]
    const fl = reducedMotion
      ? [1, 1, 1, 1]
      : [
        1 + 0.035 * Math.sin(t * 7.3 + 0.4) + 0.02 * Math.sin(t * 13.1),
        1 + 0.02 * Math.sin(t * 2.1 + 1),
        1 + 0.03 * Math.sin(t * 3.3 + 2),
        0.94 + 0.08 * Math.sin(t * 11.7) + 0.045 * Math.sin(t * 23.1 + 0.7),
      ]
    roomLights.forEach((l, i) => { l.intensity = l.userData.base * fl[i] })
    lanternLight.intensity = lanternLight.userData.base * (reducedMotion ? 1 : 0.94 + 0.06 * Math.sin(t * 5.1 + 0.6))

    // flames & halo flicker
    for (const l of estate.lamps) {
      const phase = reducedMotion ? 0 : Math.sin(t * l.rate + l.phase) * 0.5 + Math.sin(t * l.rate * 2.3 + l.phase * 1.7) * 0.25
      if (l.flame) l.flame.scale.y = l.baseScale * (0.92 + 0.14 * phase)
      if (l.halo) {
        const base = l.halo.material.opacity
        const dim = l.ember ? 1 : (mode === 'moonlit' ? (l.dim ?? 0.22) : 1)
        const P0 = l.baseOp * dim
        l.halo.material.opacity = P0 * (0.86 + 0.16 * phase)
      }
    }
    // artifacts: pulse, hover lift, rotating halos, breathing brass
    for (let i = 0; i < estate.artifacts.length; i += 1) {
      const a = estate.artifacts[i]
      const hovered = hoverId === a.id
      a.hover += ((hovered ? 1 : 0) - a.hover) * Math.min(1, dt * 10)
      if (a.pulse > 0.001) a.pulse *= Math.exp(-dt * 3.4)
      else a.pulse = 0
      const beat = reducedMotion ? 0 : Math.sin(t * 1.9 + i * 1.2)
      const sc = a.baseScale * (1 + a.hover * 0.07 + a.pulse * 0.16 + beat * 0.008)
      a.group.scale.setScalar(sc)
      const rotSpeed = reducedMotion ? 0 : 0.55
      if (a.halo) {
        a.halo.rotation.z += dt * rotSpeed
        a.halo.material.opacity = 0.62 + 0.2 * (reducedMotion ? 0.5 : beat * 0.5 + 0.5) + a.hover * 0.25 + a.pulse * 0.3
      }
      for (let k = 0; k < a.extraHalos.length; k += 1) {
        a.extraHalos[k].rotation.z -= dt * rotSpeed * (0.7 + k * 0.4)
      }
    }
    M.brassArt.emissiveIntensity = 0.26 + (reducedMotion ? 0 : 0.16 * Math.sin(t * 1.9)) + 0.22 * estate.artifacts.reduce((m, a) => Math.max(m, a.hover, a.pulse), 0)

    // orrery rings
    if (estate.state.orrery && !reducedMotion) {
      for (const r of estate.state.orrery) r.group.rotation.y = t * r.speed + r.phase * 0.2
    }
    // fireplace embers
    if (estate.state.embers && !reducedMotion) {
      const { points, seeds } = estate.state.embers
      const pos = points.geometry.attributes.position
      for (let i = 0; i < seeds.length; i += 1) {
        const s = seeds[i]
        const life = (t * s.speed + s.off) % 1
        pos.setXYZ(i, s.x + Math.sin(t * 2.2 + s.sway) * 0.07 * life, 0.3 + life * 1.15, s.z + Math.cos(t * 1.7 + s.sway) * 0.04 * life)
      }
      pos.needsUpdate = true
    }
    // dust + grade time
    estate.dust.material.uniforms.uTime.value = reducedMotion ? 0 : t
    grade.uniforms.uTime.value = reducedMotion ? 0 : t
  }

  function render() {
    if (ctxLost) return
    composer.render()
    frames += 1
    if (!ready) {
      ready = true
      window.__ravenswoodReady = true
      emitState()
    }
  }

  function frame(now) {
    raf = requestAnimationFrame(frame)
    // allow up to 0.4 s per frame so slow software renderers still traverse rooms in wall-clock time
    const dt = Math.min(0.4, Math.max(0, (now - last) / 1000))
    last = now
    if (paused) return
    if (!frozen) elapsed += dt
    const t = frozen ? frozenAt : elapsed
    if (reducedMotion) {
      if (dirtyFrames > 0 && inView && !ctxLost) {
        dirtyFrames -= 1
        update(0, 3.0)
        render()
      }
      return
    }
    if (!inView || ctxLost) return
    update(dt, t)
    render()
  }

  // ── Public API ─────────────────────────────────────────────────────────
  function setFrozen(v) {
    frozen = !!v
    if (frozen) frozenAt = elapsed
    else last = performance.now()
    requestRender(2)
  }
  function setPaused(v) { paused = !!v; if (!paused) { last = performance.now(); requestRender(2) } }

  function getDebug() {
    const info = renderer.info
    const P = MODES[mode]
    return {
      ready, frames, ctxLost, paused, frozen, reduced: reducedMotion,
      room: currentRoom, targetRoom, mode, moving: !!route,
      progress: route ? route.u / route.targetU : 1,
      cam: { x: +camera.position.x.toFixed(3), y: +camera.position.y.toFixed(3), z: +camera.position.z.toFixed(3), lx: +camLook.x.toFixed(3), ly: +camLook.y.toFixed(3), lz: +camLook.z.toFixed(3), fov: camera.fov },
      pos: { x: +camPos.x.toFixed(3), z: +camPos.z.toFixed(3) },
      lantern: { x: +lanternLight.position.x.toFixed(2), y: +lanternLight.position.y.toFixed(2), z: +lanternLight.position.z.toFixed(2), i: +lanternLight.intensity.toFixed(2) },
      pointer: { x: +pointer.x.toFixed(3), y: +pointer.y.toFixed(3) },
      hover: hoverId,
      artifacts: estate.artifacts.map((a) => ({ id: a.id, room: a.room, hover: +a.hover.toFixed(2), pulse: +a.pulse.toFixed(2), x: a.center.x, y: a.center.y, z: a.center.z })),
      lights: { hemi: +hemi.intensity.toFixed(3), moon: +moon.intensity.toFixed(3), moonPos: [+moon.position.x.toFixed(1), moon.position.y, moon.position.z], room: roomLights.map((l) => +l.intensity.toFixed(2)), lantern: +lanternLight.intensity.toFixed(2) },
      bloom: { strength: +bloom.strength.toFixed(3), radius: +bloom.radius.toFixed(3), threshold: +bloom.threshold.toFixed(3) },
      grade: { exposure: grade.uniforms.uExposure.value, tint: [...grade.uniforms.uTint.value], sat: grade.uniforms.uSat.value, contrast: grade.uniforms.uContrast.value, vignette: grade.uniforms.uVignette.value },
      fog: { color: '#' + scene.fog.color.getHexString(), density: +scene.fog.density.toFixed(5) },
      bg: '#' + scene.background.getHexString(),
      render: { calls: info.render.calls, triangles: info.render.triangles, points: info.render.points, programs: info.programs ? info.programs.length : 0, geometries: info.memory.geometries, textures: info.memory.textures },
      content: { books: estate.books, lamps: estate.lamps.length, artifacts: estate.artifacts.length, modes: P.bloom, size: [W, H], dpr: pixelRatio },
      environmentIntensity: scene.environmentIntensity,
      shadows: renderer.shadowMap.enabled,
      envReady: !!scene.environment,
    }
  }

  setMode(mode)
  resize()
  // put the camera at its resting pose before the first frame
  snap()
  raf = requestAnimationFrame(frame)
  requestRender(3)

  function probe(nx, ny) {
    const rc = new THREE.Raycaster()
    rc.setFromCamera(new THREE.Vector2(nx, ny), camera)
    const hits = rc.intersectObjects(scene.children, true).filter((h) => h.object.isMesh || h.object.isSprite)
    return hits.slice(0, 3).map((h) => {
      const m = h.object.material
      return {
        dist: +h.distance.toFixed(2), type: h.object.type,
        mat: m ? m.type : null, color: m && m.color ? '#' + m.color.getHexString() : null,
        hasMap: !!(m && m.map), visible: h.object.visible,
        pos: [+h.point.x.toFixed(2), +h.point.y.toFixed(2), +h.point.z.toFixed(2)],
        scale: m && m.map ? [+m.map.repeat.x.toFixed(2), +m.map.repeat.y.toFixed(2)] : null,
      }
    })
  }

  const _dbg = { scene, camera, renderer, composer, grade, bloom, hemi, moon, roomLights, lanternLight, THREE, renderPass }
  function startTrace() { trace = []; traceOn = true }
  function stopTrace() { traceOn = false; return trace }
  return {
    getDebug, probe, _dbg, startTrace, stopTrace, setRoom, setMode, setFrozen, setPaused, triggerArtifact, artifactScreen, requestRender,
    snap: () => setRoom(targetRoom, { immediate: true }),
    dispose() {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      stageEl.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('click', onClick)
      stageEl.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('webglcontextlost', onCtxLost)
      canvas.removeEventListener('webglcontextrestored', onCtxRestored)
      renderer.dispose()
    },
  }
}

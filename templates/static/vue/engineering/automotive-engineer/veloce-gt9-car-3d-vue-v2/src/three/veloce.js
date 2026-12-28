// Veloce GT-9 — Three.js r170 showroom engine.
// One scene, seven real rendering layers, all live and individually switchable:
//   1 PBR clearcoat paint     2 PCF soft shadows + contact AO   3 PMREM studio HDRI
//   4 Reflector planar floor  5 FogExp2 + GLSL shafts / beams   6 GPU dust + streaks
//   7 EffectComposer bloom + custom colour-grade ShaderPass
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { buildCoupe, CAR, roofProfileY } from './car.js'
import { buildStudioEnv } from './environment.js'
import { createShafts, createBeams, createDust, createStreaks } from './effects.js'
import { GradeShader } from './grade.js'
import {
  makeFlakeMaps, makeFloorTexture, makeContactShadow, makeRotorTexture,
  makeGrilleTexture, makeCarbonTexture, makeBadgeTexture,
} from './textures.js'
import {
  PAINTS, PAINT_BY_ID, LOOK_RENDER, DEFAULT_STATE,
  CALIPER_BY_ID, INTERIOR_BY_ID, WHEEL_BY_ID, DEFAULT_BUILD,
} from '../data/showroom.js'

export { roofProfileY }

/* Camera presets: azimuth (from +Z toward +X), elevation, radius, target y, fov. */
const CAM_PRESETS = {
  hero: { az: 0.74, elev: 0.2, r: 7.3, ty: 0.52, tx: 0.0, fov: 30 },
  side: { az: 0.0, elev: 0.075, r: 8.3, ty: 0.5, tx: 0.0, fov: 30 },
  rear: { az: -2.3, elev: 0.19, r: 7.25, ty: 0.52, tx: 0.0, fov: 30 },
  interior: { az: 0.98, elev: 0.3, r: 5.3, ty: 0.96, tx: 0.14, fov: 32 },
}

function profileFor(aspect) {
  if (aspect < 0.8) return { name: 'portrait', rMul: 1.62, elevAdd: 0.2, fovAdd: 10, tyAdd: -0.06 }
  if (aspect > 1.95) return { name: 'landscape', rMul: 0.9, elevAdd: 0.02, fovAdd: 2, tyAdd: -0.03 }
  if (aspect < 1.15) return { name: 'square', rMul: 1.18, elevAdd: 0.1, fovAdd: 5, tyAdd: -0.03 }
  return { name: 'desktop', rMul: 1.0, elevAdd: 0.0, fovAdd: 0, tyAdd: 0.0 }
}

function presetFor(name, profile) {
  const base = CAM_PRESETS[name] || CAM_PRESETS.hero
  let az = base.az
  let elev = base.elev + profile.elevAdd
  let r = base.r * profile.rMul
  let fov = base.fov + profile.fovAdd
  let ty = base.ty + profile.tyAdd
  let tx = base.tx
  if (profile.name === 'portrait') {
    if (name === 'hero') { az = 0.88; elev = 0.34; r = 13.2; fov = 42; ty = 0.44 }
    else if (name === 'side') { az = 0.17; elev = 0.27; r = 14.6; fov = 42; ty = 0.44 }
    else if (name === 'rear') { az = -2.24; elev = 0.33; r = 13.6; fov = 42; ty = 0.44 }
    else if (name === 'interior') { az = 0.95; elev = 0.5; r = 7.0; fov = 40; ty = 0.82; tx = 0.2 }
  } else if (profile.name === 'landscape') {
    if (name === 'hero') { r *= 0.92; }
    if (name === 'interior') { r *= 1.05; }
  }
  return { az, elev, r, fov, ty, tx }
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

// Reflector shader variant: overlays the mirrored render with a soft elliptical
// falloff so the reflection pools under the car and dissolves into the concrete
// toward the showroom perimeter (blended over the opaque base floor).
const FloorReflectorShader = {
  name: 'VeloceFloorReflector',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
  },
  vertexShader: /* glsl */`
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec2 vPlane;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vPlane = position.xy / 13.0;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    varying vec4 vUv;
    varying vec2 vPlane;
    vec3 blendOverlay(vec3 base, vec3 blend) {
      return mix(2.0 * base * blend, 1.0 - 2.0 * (1.0 - base) * (1.0 - blend), step(0.5, base));
    }
    void main() {
      vec4 base = texture2DProj(tDiffuse, vUv);
      vec3 col = blendOverlay(clamp(base.rgb, 0.0, 1.0), color);
      float d = length(vPlane * vec2(0.82, 1.0));
      float alpha = 1.0 - smoothstep(0.46, 0.97, d);
      gl_FragColor = vec4(col, alpha);
    }`,
}

export function createVeloceShowroom({ canvas, stageEl, reducedMotion = false, initial = {}, onState = () => {} }) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas, antialias: false, alpha: false, stencil: false, depth: true,
      powerPreference: 'high-performance', preserveDrawingBuffer: true,
    })
  } catch (e) {
    return null
  }
  const gl = renderer.getContext()
  if (!gl) return null
  const dbgExt = gl.getExtension('WEBGL_debug_renderer_info')
  const rname = String(dbgExt ? gl.getParameter(dbgExt.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER))
  const softGL = /swiftshader|llvmpipe|software|basic render/i.test(rname)
  const pr = softGL ? 1 : Math.min(window.devicePixelRatio || 1, 1.75)

  renderer.setPixelRatio(pr)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.shadowMap.autoUpdate = false

  /* ---------------- state ---------------- */
  const S = {
    effects: { ...DEFAULT_STATE.effects, ...(initial.effects || {}) },
    paint: initial.paint || DEFAULT_BUILD.paint,
    wheelStyle: initial.wheelStyle || DEFAULT_BUILD.wheel,
    caliper: initial.caliper || DEFAULT_BUILD.caliper,
    interior: initial.interior || DEFAULT_BUILD.interior,
    look: initial.look || DEFAULT_STATE.look,
    headlights: initial.headlights !== undefined ? !!initial.headlights : DEFAULT_STATE.headlights,
    wind: initial.wind !== undefined ? !!initial.wind : DEFAULT_STATE.wind,
    camera: initial.camera || DEFAULT_STATE.camera,
    breath: true,
  }
  const snapshot = () => ({
    effects: { ...S.effects }, paint: S.paint, wheelStyle: S.wheelStyle, caliper: S.caliper,
    interior: S.interior, look: S.look, headlights: S.headlights,
    wind: S.wind, camera: S.camera,
  })
  const emit = () => onState(snapshot())

  /* ---------------- scene & camera ---------------- */
  const scene = new THREE.Scene()
  const look0 = LOOK_RENDER[S.look] || LOOK_RENDER.showroom
  scene.background = new THREE.Color(look0.bg)
  const fog = new THREE.FogExp2(new THREE.Color(look0.fog), look0.fogDensity)
  scene.fog = S.effects.fog ? fog : null

  const camera = new THREE.PerspectiveCamera(30, 1.6, 0.1, 140)

  /* ---------------- HDRI studio environment ---------------- */
  let envRT = buildStudioEnv(renderer)
  scene.environment = S.effects.hdri ? envRT.texture : null
  scene.environmentIntensity = look0.envInt

  /* ---------------- WebGL context loss / restore recovery ---------------- */
  let ctxLossCount = 0
  let ctxRestoreCount = 0
  function onCtxLost(e) {
    if (e && e.preventDefault) e.preventDefault()
    ctxLossCount += 1
    dirty = 2
  }
  function onCtxRestored() {
    ctxRestoreCount += 1
    // The PMREM render target's GPU storage does not survive a context loss and
    // three.js cannot re-bake it lazily — rebuild the studio HDRI and re-arm the
    // shadow map and material programs so the showroom returns intact.
    envRT = buildStudioEnv(renderer)
    scene.environment = S.effects.hdri ? envRT.texture : null
    renderer.shadowMap.needsUpdate = true
    scene.traverse((o) => {
      if (o.isMesh) {
        const ms = Array.isArray(o.material) ? o.material : [o.material]
        for (const m of ms) {
          if (!m) continue
          for (const k of ['map', 'normalMap', 'roughnessMap', 'alphaMap', 'emissiveMap']) {
            if (m[k] && m[k].isTexture) m[k].needsUpdate = true
          }
          m.needsUpdate = true
        }
      }
    })
    for (const tx of Object.values(textures)) { if (tx && tx.isTexture) tx.needsUpdate = true }
    applyLook(S.look)
    dirty = 4
  }
  canvas.addEventListener('webglcontextlost', onCtxLost, false)
  canvas.addEventListener('webglcontextrestored', onCtxRestored, false)

  /* ---------------- procedural textures + coupe ---------------- */
  const flake = makeFlakeMaps()
  const textures = {
    flakeNormal: flake.normalMap,
    flakeRough: flake.roughnessMap,
    floor: makeFloorTexture(),
    contact: makeContactShadow(),
    rotor: makeRotorTexture(),
    grille: makeGrilleTexture(),
    carbon: makeCarbonTexture(),
    badge: makeBadgeTexture('GT-9'),
  }
  const coupe = buildCoupe({
    textures,
    paint: PAINT_BY_ID[S.paint] || PAINTS[0],
    caliper: (CALIPER_BY_ID[S.caliper] || { hex: '#23C6E6' }).hex,
    interiorTrim: INTERIOR_BY_ID[S.interior] || INTERIOR_BY_ID.nero,
    wheelStyle: S.wheelStyle,
  })
  scene.add(coupe.group)
  // Initial state application for headlights / PBR before first frame
  coupe.setHeadlights(S.headlights)
  if (!S.effects.pbr) coupe.setPBR(false)

  /* ---------------- lights ---------------- */
  const hemi = new THREE.HemisphereLight(0x93a7c8, 0x1a1d23, 0.42)
  scene.add(hemi)

  const key = new THREE.DirectionalLight(0xf2f5ff, 2.3)
  key.position.set(2.6, 9.0, 2.2)
  key.target.position.set(0, 0.4, 0)
  key.castShadow = S.effects.shadows
  key.shadow.mapSize.set(2048, 2048)
  key.shadow.camera.left = -4.4
  key.shadow.camera.right = 4.4
  key.shadow.camera.top = 3.6
  key.shadow.camera.bottom = -3.6
  key.shadow.camera.near = 2
  key.shadow.camera.far = 20
  key.shadow.bias = -0.0004
  key.shadow.normalBias = 0.04
  key.shadow.radius = 5
  scene.add(key, key.target)

  const rim = new THREE.DirectionalLight(0x7f9fff, 1.15)
  rim.position.set(-5, 2.8, -4.5)
  scene.add(rim)

  const warm = new THREE.DirectionalLight(0xffc48a, 0.65)
  warm.position.set(6.5, 2.2, 1.2)
  scene.add(warm)

  const spots = [1, -1].map((sx) => {
    const sp = new THREE.SpotLight(0xd8ecff, S.headlights ? 45 : 0, 20, 0.44, 0.75, 1.5)
    sp.position.set(2.3, 0.62, sx * 0.55)
    sp.target.position.set(10.5, -0.6, sx * 0.9)
    scene.add(sp, sp.target)
    return sp
  })
  const tailLight = new THREE.PointLight(0xff2236, 2.6, 4.6, 2)
  tailLight.position.set(-2.72, 0.8, 0)
  scene.add(tailLight)
  const cabinLight = new THREE.PointLight(0x9fc6ff, 0.75, 2.9, 2)
  cabinLight.position.set(0.05, 1.12, 0)
  scene.add(cabinLight)

  /* ---------------- showroom floor: base + Reflector + concrete overlay + contact AO ---------------- */
  const baseFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(180, 180),
    new THREE.MeshStandardMaterial({ color: 0x15181d, roughness: 0.95, metalness: 0.0, envMapIntensity: 0.25 }),
  )
  baseFloor.rotation.x = -Math.PI / 2
  baseFloor.position.y = -0.012
  baseFloor.receiveShadow = true
  scene.add(baseFloor)

  let W = 1440, H = 900
  let reflector = new Reflector(new THREE.PlaneGeometry(26, 26), {
    clipBias: 0.004,
    textureWidth: Math.round(W * 0.5 * pr),
    textureHeight: Math.round(H * 0.5 * pr),
    color: 0x7b8592,
    multisample: 0,
    shader: FloorReflectorShader,
  })
  reflector.rotation.x = -Math.PI / 2
  reflector.position.y = 0.0005
  reflector.visible = S.effects.reflection
  reflector.material.transparent = true
  reflector.material.depthWrite = false
  reflector.renderOrder = 1
  scene.add(reflector)

  const floorMat = new THREE.MeshStandardMaterial({
    map: textures.floor,
    transparent: true,
    opacity: S.effects.reflection ? 0.62 : 1.0,
    roughness: 0.6,
    metalness: 0.04,
    envMapIntensity: 0.38,
  })
  const floorOverlay = new THREE.Mesh(new THREE.PlaneGeometry(28, 28), floorMat)
  floorOverlay.rotation.x = -Math.PI / 2
  floorOverlay.position.y = 0.012
  floorOverlay.receiveShadow = true
  floorOverlay.renderOrder = 2
  scene.add(floorOverlay)

  const contactMat = new THREE.MeshBasicMaterial({
    map: textures.contact, transparent: true, opacity: 0.92, depthWrite: false, color: 0x000000, toneMapped: false, fog: false,
  })
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 3.44), contactMat)
  contact.rotation.x = -Math.PI / 2
  contact.position.set(0, 0.026, 0)
  contact.renderOrder = 3
  contact.visible = S.effects.shadows
  scene.add(contact)

  /* ---------------- atmosphere ---------------- */
  const shafts = createShafts()
  shafts.group.visible = S.effects.fog
  scene.add(shafts.group)

  const beams = createBeams()
  beams.group.visible = S.effects.fog && S.headlights
  scene.add(beams.group)

  const dust = createDust(380)
  dust.mat.uniforms.uPixelRatio.value = pr
  dust.points.visible = S.effects.particles
  scene.add(dust.points)

  const streaks = createStreaks(64)
  streaks.lines.visible = S.effects.particles
  scene.add(streaks.lines)

  /* ---------------- composer: RenderPass → Bloom → Grade (or OutputPass) ---------------- */
  const composer = new EffectComposer(renderer)
  composer.setPixelRatio(pr)
  composer.setSize(W, H)
  const renderPass = new RenderPass(scene, camera)
  composer.addPass(renderPass)
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(W, H), look0.bloomStrength, look0.bloomRadius, look0.bloomThreshold)
  composer.addPass(bloomPass)
  const gradePass = new ShaderPass(GradeShader)
  composer.addPass(gradePass)
  const outputPass = new OutputPass()
  composer.addPass(outputPass)

  /* ---------------- look / effect application ---------------- */
  function applyLook(id) {
    const L = LOOK_RENDER[id] || LOOK_RENDER.showroom
    scene.background.set(L.bg)
    fog.color.set(L.fog)
    fog.density = L.fogDensity
    scene.environmentIntensity = S.effects.hdri ? L.envInt : 0
    hemi.color.set(L.hemiSky)
    hemi.groundColor.set(L.hemiGround)
    hemi.intensity = L.hemiInt
    key.color.set(L.keyColor)
    key.intensity = L.keyInt
    rim.color.set(L.rimColor)
    rim.intensity = L.rimInt
    rim.position.set(L.rimPos[0], L.rimPos[1], L.rimPos[2])
    warm.color.set(L.warmColor)
    warm.intensity = L.warmInt
    for (const sp of spots) sp.intensity = S.headlights ? L.spotInt : 0
    tailLight.intensity = L.tailInt
    bloomPass.strength = L.bloomStrength
    bloomPass.radius = L.bloomRadius
    bloomPass.threshold = L.bloomThreshold
    const gu = gradePass.uniforms
    gu.uExposure.value = L.exposure
    gu.uTemp.value = L.temp
    gu.uLift.value = L.lift
    gu.uGamma.value = L.gamma
    gu.uGain.value = L.gain
    gu.uSat.value = L.sat
    gu.uContrast.value = L.contrast
    gu.uVignette.value = L.vignette
    gu.uGrain.value = L.grain
    dust.mat.uniforms.uColor.value.set(L.dustColor)
    dust.mat.uniforms.uOpacity.value = L.dustOpacity * (S.effects.particles ? 1 : 0)
    for (const m of shafts.mats) {
      m.uniforms.uColor.value.set(L.shaftColor)
      m.uniforms.uOpacity.value = L.shaftOpacity * (S.effects.fog ? 1 : 0)
    }
    for (const m of beams.mats) {
      m.uniforms.uColor.value.set(L.beamColor)
      m.uniforms.uIntensity.value = L.beamInt * ((S.headlights && S.effects.fog) ? 1 : 0)
    }
    streaks.mat.uniforms.uColor.value.set(L.streakColor)
    reflector.material.uniforms.color.value.set(L.reflTint)
    floorMat.color.set(L.floorTint)
    dirty = Math.max(dirty, 2)
  }

  function refreshLitMaterials() {
    const touch = (root) => root.traverse((o) => {
      if (o.isMesh) {
        const ms = Array.isArray(o.material) ? o.material : [o.material]
        for (const m of ms) if (m && (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial)) m.needsUpdate = true
      }
    })
    touch(coupe.group)
    baseFloor.material.needsUpdate = true
    floorMat.needsUpdate = true
  }

  function applyEffect(keyName, on) {
    S.effects[keyName] = !!on
    const L = LOOK_RENDER[S.look]
    if (keyName === 'pbr') {
      coupe.setPBR(!!on)
      renderer.shadowMap.needsUpdate = true
    } else if (keyName === 'shadows') {
      key.castShadow = !!on
      contact.visible = !!on
      renderer.shadowMap.needsUpdate = true
      // receiving materials must recompile with/without shadow-map sampling
      refreshLitMaterials()
    } else if (keyName === 'hdri') {
      scene.environment = on ? envRT.texture : null
      scene.environmentIntensity = on ? L.envInt : 0
      refreshLitMaterials()
    } else if (keyName === 'reflection') {
      reflector.visible = !!on
      floorMat.opacity = on ? 0.62 : 1.0
    } else if (keyName === 'fog') {
      scene.fog = on ? fog : null
      shafts.group.visible = !!on
      beams.group.visible = !!on && S.headlights
      for (const m of shafts.mats) m.uniforms.uOpacity.value = L.shaftOpacity * (on ? 1 : 0)
      for (const m of beams.mats) m.uniforms.uIntensity.value = L.beamInt * ((on && S.headlights) ? 1 : 0)
      // fog define changes → refresh standard materials
      refreshLitMaterials()
      dirty = Math.max(dirty, 2)
    } else if (keyName === 'particles') {
      dust.points.visible = !!on
      streaks.lines.visible = !!on
      dust.mat.uniforms.uOpacity.value = L.dustOpacity * (on ? 1 : 0)
    } else if (keyName === 'grade') {
      applyGradeFlags()
    }
    dirty = Math.max(dirty, 2)
  }

  function applyGradeFlags() {
    const on = !!S.effects.grade
    bloomPass.enabled = on
    gradePass.enabled = on
    outputPass.enabled = !on
  }
  applyGradeFlags()

  /* ---------------- camera state ---------------- */
  let profile = profileFor(1.6)
  const cur = { az: 0, elev: 0, r: 10, fov: 30, ty: 0.5, tx: 0 }
  const want = { ...cur }
  const vel = { az: 0, elev: 0, r: 0, fov: 0, ty: 0, tx: 0 }
  function snapToWant() { Object.assign(cur, want); vel.az = vel.elev = vel.r = vel.fov = vel.ty = vel.tx = 0 }
  function setPresetWant(name) {
    const p = presetFor(name, profile)
    // take the short way round the turntable
    let az = p.az
    while (az - cur.az > Math.PI) az -= Math.PI * 2
    while (az - cur.az < -Math.PI) az += Math.PI * 2
    want.az = az; want.elev = p.elev; want.r = p.r; want.fov = p.fov; want.ty = p.ty; want.tx = p.tx
  }
  setPresetWant(S.camera)
  snapToWant()

  /* ---------------- resize ---------------- */
  let dirty = 4
  let didInitResize = false
  function resize() {
    const w = stageEl.clientWidth || 1440
    const h = stageEl.clientHeight || 900
    const aspect = w / h
    const oldProfile = profile
    profile = profileFor(aspect)
    W = w; H = h
    renderer.setPixelRatio(pr)
    renderer.setSize(W, H, false)
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    composer.setPixelRatio(pr)
    composer.setSize(W, H)
    const rt = reflector.getRenderTarget()
    rt.setSize(Math.max(4, Math.round(W * 0.5 * pr)), Math.max(4, Math.round(H * 0.5 * pr)))
    gradePass.uniforms.uResolution.value = [Math.round(W * pr), Math.round(H * pr)]
    dust.mat.uniforms.uPixelRatio.value = pr
    if (S.camera) {
      setPresetWant(S.camera)
    } else {
      want.r *= profile.rMul / oldProfile.rMul
      want.fov += profile.fovAdd - oldProfile.fovAdd
      want.elev = clamp(want.elev + profile.elevAdd - oldProfile.elevAdd, 0.04, 1.25)
    }
    if (reducedMotion || !didInitResize) snapToWant()
    didInitResize = true
    dirty = Math.max(dirty, 2)
  }
  resize()
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => resize())
    ro.observe(stageEl)
    stageEl.__veloceRO = ro
  }

  /* ---------------- input: orbit, wheel zoom, pinch ---------------- */
  const pointers = new Map()
  let dragging = false
  let pinchStartDist = 1
  let pinchStartR = 7.3
  let lastInteract = performance.now()

  function markInteract() { lastInteract = performance.now() }

  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType })
    try { canvas.setPointerCapture(e.pointerId) } catch (err) { /* noop */ }
    if (pointers.size === 1) {
      dragging = true
      canvas.classList.add('is-dragging')
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()]
      pinchStartDist = Math.max(10, Math.hypot(a.x - b.x, a.y - b.y))
      pinchStartR = want.r
      dragging = false
    }
    markInteract()
    if (S.camera) { S.camera = null; emit() }
    dirty = Math.max(dirty, 2)
  }

  function onPointerMove(e) {
    const p = pointers.get(e.pointerId)
    if (!p) return
    const dx = e.clientX - p.x
    const dy = e.clientY - p.y
    p.x = e.clientX; p.y = e.clientY
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()]
      const dist = Math.max(10, Math.hypot(a.x - b.x, a.y - b.y))
      want.r = clamp(pinchStartR * (pinchStartDist / dist), 4.2, 16.5)
      markInteract()
      dirty = Math.max(dirty, 2)
      return
    }
    if (!dragging) return
    if (p.type === 'touch') {
      want.az -= dx * 0.0062
    } else {
      want.az -= dx * 0.0056
      want.elev = clamp(want.elev + dy * 0.0036, 0.045, 1.25)
    }
    markInteract()
    dirty = Math.max(dirty, 2)
  }

  function onPointerUp(e) {
    pointers.delete(e.pointerId)
    try { canvas.releasePointerCapture(e.pointerId) } catch (err) { /* noop */ }
    if (pointers.size === 0) { dragging = false; canvas.classList.remove('is-dragging') }
    markInteract()
    dirty = Math.max(dirty, 2)
  }

  function onWheel(e) {
    if (e.ctrlKey) e.preventDefault()
    const factor = Math.exp(clamp(e.deltaY, -140, 140) * 0.0012)
    const next = clamp(want.r * factor, 4.2, 16.5)
    if (Math.abs(next - want.r) < 0.0005) return // at zoom limit → let the page scroll
    e.preventDefault()
    want.r = next
    if (S.camera) { S.camera = null; emit() }
    markInteract()
    dirty = Math.max(dirty, 2)
  }

  function onDblClick() { api.setCamera('hero') }

  function onTouchMove(e) {
    if (e.touches && e.touches.length > 1) e.preventDefault()
  }

  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointercancel', onPointerUp)
  canvas.addEventListener('wheel', onWheel, { passive: false })
  canvas.addEventListener('dblclick', onDblClick)
  canvas.addEventListener('touchmove', onTouchMove, { passive: false })

  /* ---------------- animation loop ---------------- */
  let raf = 0
  let disposed = false
  let last = performance.now()
  let t = 0
  let frames = 0
  let loops = 0
  let wheelAngle = 0
  let frozen = false
  let windAmt = S.wind ? 1 : 0
  let visible = true
  let paused = false
  let io = null

  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting
      if (visible) dirty = Math.max(dirty, 2)
    }, { threshold: 0.01 })
    io.observe(stageEl)
  }
  const onVis = () => { if (!document.hidden) dirty = Math.max(dirty, 2) }
  document.addEventListener('visibilitychange', onVis)

  function update(dt) {
    // wind / rolling ramp (frame-rate independent exponential approach)
    const sdt = (frozen || reducedMotion) ? 0 : dt
    const targetWind = S.wind ? 1 : 0
    windAmt += (targetWind - windAmt) * (1 - Math.exp(-sdt * 3.4))
    if (Math.abs(windAmt - targetWind) < 0.002) windAmt = targetWind
    if (!reducedMotion && !frozen) wheelAngle += dt * 9.2 * windAmt
    for (const w of coupe.wheels) w.spinner.rotation.z = -w.side * wheelAngle
    streaks.mat.uniforms.uAmount.value = windAmt * (S.effects.particles ? 1 : 0)

    // damped spring camera toward the wanted preset / orbit
    if (reducedMotion) {
      Object.assign(cur, want)
      vel.az = vel.elev = vel.r = vel.fov = vel.ty = vel.tx = 0
    } else {
      // Spring-damper sub-stepped at ~60 Hz over the real frame interval so camera
      // transitions take the same wall-clock time at any frame rate.
      const k = 26, c = 13.5
      const steps = Math.max(1, Math.min(40, Math.ceil(dt / 0.0167)))
      const h = dt / steps
      for (let s = 0; s < steps; s += 1) {
        for (const f of ['az', 'elev', 'r', 'fov', 'ty', 'tx']) {
          vel[f] += (want[f] - cur[f]) * k * h - vel[f] * c * h
          cur[f] += vel[f] * h
        }
      }
    }
    // gentle idle studio breath
    let bAz = 0, bEl = 0, bR = 0
    const idle = performance.now() - lastInteract > 1400
    if (!reducedMotion && S.breath && idle && !dragging) {
      bAz = Math.sin(t * 0.21) * 0.032
      bEl = Math.sin(t * 0.17 + 1.1) * 0.011
      bR = Math.sin(t * 0.13 + 0.4) * 0.06
    }
    const az = cur.az + bAz
    const el = cur.elev + bEl
    const rr = Math.max(2.5, cur.r + bR)
    camera.position.set(
      cur.tx + rr * Math.cos(el) * Math.sin(az),
      cur.ty + rr * Math.sin(el),
      rr * Math.cos(el) * Math.cos(az),
    )
    camera.lookAt(cur.tx, cur.ty, 0)
    if (Math.abs(camera.fov - cur.fov) > 0.001) {
      camera.fov = cur.fov
      camera.updateProjectionMatrix()
    }

    // shader clocks (static under reduced motion or when frozen for capture)
    const tu = reducedMotion ? 12.0 : t
    dust.mat.uniforms.uTime.value = tu
    streaks.mat.uniforms.uTime.value = reducedMotion ? 0.9 : t
    for (const m of shafts.mats) m.uniforms.uTime.value = tu
    for (const m of beams.mats) m.uniforms.uTime.value = tu
    gradePass.uniforms.uTime.value = reducedMotion ? 3.7 : t
  }

  function render() {
    if (!S.effects.grade) {
      bloomPass.enabled = false
      gradePass.enabled = false
      outputPass.enabled = true
    } else {
      bloomPass.enabled = true
      gradePass.enabled = true
      outputPass.enabled = false
    }
    composer.render()
  }

  function frame(now) {
    if (disposed) return
    raf = requestAnimationFrame(frame)
    loops += 1
    if (!visible || document.hidden || paused) { last = now; return }
    const dt = Math.min(0.6, Math.max(0, (now - last) / 1000))
    last = now
    if (reducedMotion) {
      if (dirty > 0) {
        t += 0.016
        update(0.016)
        render()
        frames += 1
        dirty -= 1
      }
      return
    }
    if (!frozen) t += dt
    update(dt)
    render()
    frames += 1
  }

  // Render the shadow map once (it is static: manual updates on toggles only)
  renderer.shadowMap.needsUpdate = true
  applyLook(S.look)
  update(0.016)
  render()
  frames += 1
  dirty = 2
  raf = requestAnimationFrame(frame)

  /* ---------------- public API ---------------- */
  function setEffect(keyName, on) {
    if (!(keyName in S.effects)) return
    applyEffect(keyName, on)
    emit()
  }
  function setPaint(id) {
    const p = PAINT_BY_ID[id]
    if (!p) return
    S.paint = id
    coupe.applyPaint(p)
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setWheelStyle(id) {
    if (!WHEEL_BY_ID[id]) return
    S.wheelStyle = id
    coupe.applyWheelStyle(id)
    renderer.shadowMap.needsUpdate = true
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setCaliper(id) {
    const c = CALIPER_BY_ID[id]
    if (!c) return
    S.caliper = id
    coupe.applyCaliper(c.hex)
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setInterior(id) {
    const t = INTERIOR_BY_ID[id]
    if (!t) return
    S.interior = id
    coupe.applyInterior(t)
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setLook(id) {
    if (!LOOK_RENDER[id]) return
    S.look = id
    if (id === 'tunnel') S.wind = true
    else if (S.look === 'tunnel' || id !== 'tunnel') S.wind = false
    applyLook(id)
    emit()
  }
  function setHeadlights(on) {
    S.headlights = !!on
    const L = LOOK_RENDER[S.look]
    coupe.setHeadlights(S.headlights)
    beams.group.visible = S.effects.fog && S.headlights
    for (const sp of spots) sp.intensity = S.headlights ? L.spotInt : 0
    for (const m of beams.mats) m.uniforms.uIntensity.value = L.beamInt * ((S.headlights && S.effects.fog) ? 1 : 0)
    tailLight.intensity = S.headlights ? L.tailInt : L.tailInt * 0.45
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setWind(on) {
    S.wind = !!on
    if (S.wind && S.look !== 'tunnel') {
      S.look = 'tunnel'
      applyLook('tunnel')
    } else if (!S.wind && S.look === 'tunnel') {
      S.look = 'showroom'
      applyLook('showroom')
    }
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setCamera(name) {
    if (!CAM_PRESETS[name]) return
    S.camera = name
    setPresetWant(name)
    if (reducedMotion) snapToWant()
    lastInteract = 0
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setBreath(on) { S.breath = !!on; dirty = Math.max(dirty, 2) }
  // Test / capture hook: freeze the scene clock (dust, shafts, grain, wind) while the camera still responds
  function setFrozen(on) { frozen = !!on; dirty = Math.max(dirty, 2) }
  // Test / capture hook: jump the wind ramp straight to its target value
  function snapWind() { windAmt = S.wind ? 1 : 0; dirty = Math.max(dirty, 2) }
  // Test / capture hook: freeze the render loop (keeps the last presented frame on screen)
  function setPaused(on) { paused = !!on; if (!paused) { last = performance.now(); dirty = Math.max(dirty, 2) } }

  function countMeshes() {
    let meshes = 0, tris = 0
    scene.traverse((o) => {
      if (o.isMesh || o.isPoints || o.isLineSegments) {
        meshes += 1
        const g = o.geometry
        if (g) {
          const n = g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0)
          if (o.isMesh) tris += Math.round(n)
        }
      }
    })
    return { meshes, tris }
  }

  function getDebug() {
    const L = LOOK_RENDER[S.look]
    return {
      webgl: true, renderer: rname, softGL, reducedMotion,
      frames, loops, visible, paused, frozen, time: +t.toFixed(2), ctxLost: ctxLossCount, ctxRestored: ctxRestoreCount,
      effects: { ...S.effects },
      paint: S.paint, wheelStyle: S.wheelStyle, caliper: S.caliper, interior: S.interior,
      looks: { ...LOOK_RENDER[S.look] },
      look: S.look, headlights: S.headlights, wind: S.wind,
      wheels: coupe.wheels.map((w) => ({
        side: w.side, rear: w.rear, R: w.R, hw: +w.hw.toFixed(3), rimR: w.rimR,
        faceZ: Object.fromEntries(Object.entries(w.faceZ).map(([k, v]) => [k, +v.toFixed(4)])),
        visible: Object.fromEntries(Object.entries(w.styleGroups).map(([k, g]) => [k, g.visible])),
      })),
      splitter: (() => {
        const m = coupe.group.getObjectByName('chin-splitter')
        if (!m) return null
        m.geometry.computeBoundingBox()
        const bb = m.geometry.boundingBox
        return {
          min: [bb.min.x, bb.min.y, bb.min.z].map((v) => +v.toFixed(3)),
          max: [bb.max.x, bb.max.y, bb.max.z].map((v) => +v.toFixed(3)),
        }
      })(),
      interiorHex: { seat: '#' + coupe.mats.seat.color.getHexString(), insert: '#' + coupe.mats.seatInsert.color.getHexString() },
      windAmt: +windAmt.toFixed(3), wheelAngle: +wheelAngle.toFixed(2),
      camera: S.camera,
      cam: {
        az: +cur.az.toFixed(3), elev: +cur.elev.toFixed(3), r: +cur.r.toFixed(2),
        fov: +cur.fov.toFixed(1), ty: +cur.ty.toFixed(2), tx: +cur.tx.toFixed(2),
        wantAz: +want.az.toFixed(3), wantR: +want.r.toFixed(2),
      },
      pos: { x: +camera.position.x.toFixed(2), y: +camera.position.y.toFixed(2), z: +camera.position.z.toFixed(2) },
      sizes: { w: W, h: H, pr, profile: profile.name },
      passes: {
        bloom: bloomPass.enabled, grade: gradePass.enabled, output: outputPass.enabled,
        strength: +bloomPass.strength.toFixed(2), threshold: +bloomPass.threshold.toFixed(2),
      },
      grade: {
        exposure: gradePass.uniforms.uExposure.value, sat: gradePass.uniforms.uSat.value,
        vignette: gradePass.uniforms.uVignette.value,
      },
      reflector: { visible: reflector.visible, rt: [reflector.getRenderTarget().width, reflector.getRenderTarget().height], opacity: floorMat.opacity },
      fog: scene.fog ? { density: +scene.fog.density.toFixed(4), color: '#' + scene.fog.color.getHexString() } : null,
      environment: scene.environment ? +scene.environmentIntensity.toFixed(2) : 0,
      dust: { visible: dust.points.visible, count: dust.points.geometry.attributes.position.count, opacity: +dust.mat.uniforms.uOpacity.value.toFixed(3) },
      shafts: { visible: shafts.group.visible, opacity: +shafts.mats[0].uniforms.uOpacity.value.toFixed(4) },
      beams: { visible: beams.group.visible, intensity: +beams.mats[0].uniforms.uIntensity.value.toFixed(3) },
      streaks: { visible: streaks.lines.visible, amount: +streaks.mat.uniforms.uAmount.value.toFixed(3) },
      paintHex: '#' + coupe.paintMat.color.getHexString(),
      caliperHex: '#' + coupe.caliperMat.color.getHexString(),
      paintMat: {
        clearcoat: coupe.paintMat.clearcoat, clearcoatRoughness: +coupe.paintMat.clearcoatRoughness.toFixed(3),
        metalness: coupe.paintMat.metalness, roughness: +coupe.paintMat.roughness.toFixed(3),
        normalScale: +coupe.paintMat.normalScale.x.toFixed(2),
      },
      glass: { transmission: coupe.glassMat.transmission, roughness: +coupe.glassMat.roughness.toFixed(3), opacity: coupe.glassMat.opacity },
      shadow: { enabled: key.castShadow, type: renderer.shadowMap.type, contact: contact.visible, map: key.shadow.mapSize.x, radius: key.shadow.radius, bias: key.shadow.bias },
      lights: { key: +key.intensity.toFixed(2), rim: +rim.intensity.toFixed(2), warm: +warm.intensity.toFixed(2), spots: +spots[0].intensity.toFixed(1), tail: +tailLight.intensity.toFixed(2) },
      bg: '#' + scene.background.getHexString(),
      floopTint: L.floorTint,
      objects: countMeshes(),
      breathing: S.breath,
    }
  }

  const api = {
    getDebug,
    setEffect, setPaint, setWheelStyle, setCaliper, setInterior, setLook, setHeadlights, setWind, setCamera, setBreath, setPaused, setFrozen, snapWind,
    presets: Object.keys(CAM_PRESETS),
    _internals: { scene, camera, renderer, coupe, reflector, bloomPass, gradePass, floorMat, floorOverlay, key },
    renderNow() { update(0.016); render(); dirty = 1 },
    dispose() {
      disposed = true
      cancelAnimationFrame(raf)
      if (io) io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      if (stageEl.__veloceRO) stageEl.__veloceRO.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerUp)
      canvas.removeEventListener('wheel', onWheel)
      canvas.removeEventListener('dblclick', onDblClick)
      canvas.removeEventListener('touchmove', onTouchMove)
      canvas.removeEventListener('webglcontextlost', onCtxLost)
      canvas.removeEventListener('webglcontextrestored', onCtxRestored)
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material) {
          const ms = Array.isArray(o.material) ? o.material : [o.material]
          for (const m of ms) {
            if (!m) continue
            for (const k of Object.keys(m)) {
              const v = m[k]
              if (v && v.isTexture) v.dispose()
            }
            m.dispose()
          }
        }
      })
      Object.values(textures).forEach((tx) => { if (tx && tx.dispose) tx.dispose() })
      envRT.dispose()
      reflector.dispose()
      composer.dispose()
      renderer.dispose()
    },
  }

  return api
}

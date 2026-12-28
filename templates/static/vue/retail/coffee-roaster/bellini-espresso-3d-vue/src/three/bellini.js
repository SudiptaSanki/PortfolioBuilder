// Bellini Brass — Three.js r170 stage engine.
// One scene, seven real rendering layers, all live and individually switchable:
//   1 PBR materials           2 PCF soft shadows + contact AO   3 PMREM studio HDRI
//   4 Reflector planar counter 5 FogExp2 + haze sheets + shafts 6 GPU steam plume
//   7 EffectComposer bloom + custom colour-grade ShaderPass (AgX ↔ ACES)
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { buildEspressoMachine } from './machine.js'
import { buildStudioEnv } from './environment.js'
import { createSteam, createHaze, createShafts } from './effects.js'
import { GradeShader } from './grade.js'
import { makeBrushedMaps, makeCounterTexture, makeContactShadow, makeWoodTexture, makeBackdropTexture } from './textures.js'
import {
  FINISH_BY_ID, FINISHES, WOOD_BY_ID, WOODS, TRIM_BY_ID, TRIMS,
  LOOK_RENDER, DEFAULT_STATE, DEFAULT_BUILD,
} from '../data/espresso.js'

/* Camera presets: azimuth (from +Z toward +X), elevation, radius, target, fov. */
const CAM_PRESETS = {
  hero: { az: 0.62, elev: 0.255, r: 11.6, ty: 1.95, tx: 0.0, fov: 30 },
  front: { az: 0.05, elev: 0.15, r: 12.0, ty: 1.98, tx: 0.0, fov: 30 },
  steam: { az: 1.14, elev: 0.21, r: 11.0, ty: 1.95, tx: 0.12, fov: 30 },
  top: { az: 0.5, elev: 0.86, r: 11.8, ty: 1.72, tx: 0.0, fov: 30 },
  cutaway: { az: 0.42, elev: 0.37, r: 12.8, ty: 2.22, tx: 0.0, fov: 30 },
}

function profileFor(aspect) {
  if (aspect < 0.8) return { name: 'portrait', rMul: 1.62, elevAdd: 0.17, fovAdd: 7, tyAdd: -0.08 }
  if (aspect > 1.95) return { name: 'landscape', rMul: 0.92, elevAdd: 0.02, fovAdd: 2, tyAdd: -0.04 }
  if (aspect < 1.15) return { name: 'square', rMul: 1.14, elevAdd: 0.1, fovAdd: 5, tyAdd: -0.03 }
  return { name: 'desktop', rMul: 1.0, elevAdd: 0.0, fovAdd: 0, tyAdd: 0.0 }
}

function presetFor(name, profile, panelOpen) {
  const base = CAM_PRESETS[name] || CAM_PRESETS.hero
  let az = base.az
  let elev = base.elev + profile.elevAdd
  let r = base.r * profile.rMul
  let fov = base.fov + profile.fovAdd
  let ty = base.ty + profile.tyAdd
  let tx = base.tx
  if (profile.name === 'portrait') {
    if (name === 'hero') { az = 0.42; elev = 0.33; r = 19.2; fov = 36; ty = 2.75; tx = 0 }
    else if (name === 'front') { az = 0.05; elev = 0.2; r = 19.4; fov = 36; ty = 2.2; tx = 0 }
    else if (name === 'steam') { az = 1.05; elev = 0.3; r = 19.0; fov = 36; ty = 2.2; tx = 0.4 }
    else if (name === 'top') { az = 0.45; elev = 0.8; r = 18.0; fov = 36; ty = 2.0; tx = 0 }
    else if (name === 'cutaway') { az = 0.34; elev = 0.42; r = 25.5; fov = 36; ty = 2.45; tx = -0.15 }
  } else if (profile.name === 'landscape') {
    if (name === 'hero') r *= 0.96
    if (name === 'cutaway') r *= 1.02
  }
  // With the stage full-width (no side sheet) on desktop, slide the machine right of
  // centre so the hero headline can sit in the left column without covering it.
  if (profile.name === 'desktop' && !panelOpen && name !== 'cutaway') {
    tx -= name === 'hero' ? 1.0 : 0.6
  }
  return { az, elev, r, fov, ty, tx }
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

// Reflector shader variant: mirrors the scene onto the honed slate counter, tinted and
// pooled under the machine with an elliptical alpha falloff over the stone overlay.
const CounterReflectorShader = {
  name: 'BelliniCounterReflector',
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
      vPlane = position.xy / 11.0;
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
      float d = length(vPlane * vec2(0.8, 1.0));
      float alpha = 1.0 - smoothstep(0.34, 0.95, d);
      gl_FragColor = vec4(col, alpha);
    }`,
}

export function createBelliniStage({ canvas, stageEl, reducedMotion = false, initial = {}, onState = () => {} }) {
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
    finish: initial.finish || DEFAULT_BUILD.finish,
    wood: initial.wood || DEFAULT_BUILD.wood,
    trim: initial.trim || DEFAULT_BUILD.trim,
    supply: initial.supply || DEFAULT_BUILD.supply,
    look: initial.look || DEFAULT_STATE.look,
    needles: initial.needles !== undefined ? !!initial.needles : DEFAULT_STATE.needles,
    workLight: initial.workLight !== undefined ? !!initial.workLight : DEFAULT_STATE.workLight,
    camera: initial.camera || DEFAULT_STATE.camera,
    cutaway: false,
    panelOpen: false,
    breath: true,
  }
  const snapshot = () => ({
    effects: { ...S.effects }, finish: S.finish, wood: S.wood, trim: S.trim, supply: S.supply,
    look: S.look, needles: S.needles, workLight: S.workLight, camera: S.camera, cutaway: S.cutaway,
  })
  const emit = () => onState(snapshot())

  /* ---------------- scene & camera ---------------- */
  const scene = new THREE.Scene()
  const look0 = LOOK_RENDER[S.look] || LOOK_RENDER.studio
  scene.background = new THREE.Color(look0.bg)
  const fog = new THREE.FogExp2(new THREE.Color(look0.fog), look0.fogDensity)
  scene.fog = S.effects.fog ? fog : null

  const camera = new THREE.PerspectiveCamera(30, 1.6, 0.1, 160)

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
  function bumpSceneTextures() {
    scene.traverse((o) => {
      if (o.isMesh || o.isSprite) {
        const ms = Array.isArray(o.material) ? o.material : [o.material]
        for (const m of ms) {
          if (!m) continue
          const keys = ['map', 'normalMap', 'roughnessMap', 'alphaMap', 'emissiveMap']
          for (const k of keys) {
            if (m[k] && m[k].isTexture) m[k].needsUpdate = true
          }
          m.needsUpdate = true
        }
      }
    })
    for (const tx of Object.values(textures)) { if (tx && tx.isTexture) tx.needsUpdate = true }
    woodTextures.forEach((tx) => { if (tx && tx.needsUpdate) tx.needsUpdate = true })
    renderer.shadowMap.needsUpdate = true
    dirty = Math.max(dirty, 4)
  }

  function onCtxRestored() {
    ctxRestoreCount += 1
    // The PMREM env map, composer targets and drawing-buffer size do not survive a
    // context loss — rebuild the env, re-apply the canvas + composer sizes and re-arm
    // the shadow map and material programs so the stage returns intact.
    envRT = buildStudioEnv(renderer)
    scene.environment = S.effects.hdri ? envRT.texture : null
    bumpSceneTextures()
    applyLook(S.look)
    applyGradeFlags()
    didInitResize = false
    resize()
    snapToWant()
    // second pass once the restored context is presenting again (belt and braces)
    const again = () => { try { bumpSceneTextures(); applyGradeFlags() } catch (e) { /* noop */ } }
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(again)
    setTimeout(again, 350)
    dirty = 4
  }
  canvas.addEventListener('webglcontextlost', onCtxLost, false)
  canvas.addEventListener('webglcontextrestored', onCtxRestored, false)

  /* ---------------- procedural textures + machine ---------------- */
  const brushed = makeBrushedMaps()
  const woodMap = {}
  const woodTextures = []
  WOODS.forEach((w, i) => {
    const t = makeWoodTexture(w, 3301 + i * 97)
    t.repeat.set(1, 1)
    const tv = t.clone()
    tv.center.set(0.5, 0.5)
    tv.rotation = Math.PI / 2
    tv.needsUpdate = true
    woodMap[w.id] = tv
    woodTextures.push(t, tv)
  })
  const textures = {
    brushedNormal: brushed.normalMap,
    brushedRough: brushed.roughnessMap,
    counter: makeCounterTexture(),
    contact: makeContactShadow(),
    backdrop: makeBackdropTexture(),
    woodMap,
  }
  const machine = buildEspressoMachine({
    textures,
    finish: FINISH_BY_ID[S.finish] || FINISHES[0],
    wood:WOOD_BY_ID[S.wood] || WOODS[0],
    trim: TRIM_BY_ID[S.trim] || TRIMS[0],
  })
  scene.add(machine.group)
  if (!S.effects.pbr) machine.setPBR(false)
  machine.setWorkLight(S.workLight)
  machine.setPilot(true)

  /* ---------------- soft studio backdrop glow behind the machine ---------------- */
  const backdropMat = new THREE.MeshBasicMaterial({
    map: textures.backdrop, transparent: true, opacity: 0.5, depthWrite: false,
    blending: THREE.AdditiveBlending, toneMapped: false, fog: false, color: 0x4a5668,
  })
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(52, 28), backdropMat)
  backdrop.position.set(0, 6.6, -13)
  backdrop.renderOrder = -1
  scene.add(backdrop)

  /* ---------------- lights ---------------- */
  const hemi = new THREE.HemisphereLight(0xa9b7cc, 0x242830, 0.62)
  scene.add(hemi)

  const key = new THREE.DirectionalLight(0xf3f5fa, 2.5)
  key.position.set(4.6, 9.0, 5.2)
  key.target.position.set(0, 1.8, 0.1)
  key.castShadow = S.effects.shadows
  key.shadow.mapSize.set(2048, 2048)
  key.shadow.camera.left = -4.8
  key.shadow.camera.right = 4.8
  key.shadow.camera.top = 5.4
  key.shadow.camera.bottom = -4.0
  key.shadow.camera.near = 2
  key.shadow.camera.far = 26
  key.shadow.bias = -0.0004
  key.shadow.normalBias = 0.035
  key.shadow.radius = 5
  scene.add(key, key.target)

  const rim = new THREE.DirectionalLight(0xa9c0f0, 1.25)
  rim.position.set(-5.2, 3.8, -4.4)
  scene.add(rim)

  const warm = new THREE.DirectionalLight(0xffcf9a, 0.85)
  warm.position.set(5.4, 2.6, 2.2)
  scene.add(warm)

  // brew light — a warm LED pool under the group head onto the drip tray
  const workLight = new THREE.SpotLight(0xffd6a0, 0, 6.0, 0.66, 0.85, 1.5)
  workLight.position.set(0, 1.66, 1.95)
  workLight.target.position.set(0, 0.5, 1.72)
  workLight.intensity = S.workLight ? 16 : 0
  scene.add(workLight, workLight.target)

  // interior emerald glow used only by the exploded cutaway
  const cutLight = new THREE.PointLight(0x47e0b2, 0, 7.5, 1.7)
  cutLight.position.set(-0.1, 2.45, 0.6)
  scene.add(cutLight)

  /* ---------------- counter: base + Reflector + slate overlay + contact AO ---------------- */
  const baseFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({ color: 0x181c22, roughness: 0.95, metalness: 0.0, envMapIntensity: 0.22 }),
  )
  baseFloor.rotation.x = -Math.PI / 2
  baseFloor.position.y = -0.012
  baseFloor.receiveShadow = true
  scene.add(baseFloor)

  let W = 1440, H = 900
  const reflector = new Reflector(new THREE.PlaneGeometry(22, 22), {
    clipBias: 0.004,
    textureWidth: Math.round(W * 0.5 * pr),
    textureHeight: Math.round(H * 0.5 * pr),
    color: 0x7e8794,
    multisample: 0,
    shader: CounterReflectorShader,
  })
  reflector.rotation.x = -Math.PI / 2
  reflector.position.y = 0.0006
  reflector.visible = S.effects.reflection
  reflector.material.transparent = true
  reflector.material.depthWrite = false
  reflector.renderOrder = 1
  scene.add(reflector)

  const floorMat = new THREE.MeshStandardMaterial({
    map: textures.counter,
    transparent: true,
    opacity: S.effects.reflection ? 0.6 : 1.0,
    roughness: 0.62,
    metalness: 0.04,
    envMapIntensity: 0.32,
  })
  const floorOverlay = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), floorMat)
  floorOverlay.rotation.x = -Math.PI / 2
  floorOverlay.position.y = 0.011
  floorOverlay.receiveShadow = true
  floorOverlay.renderOrder = 2
  scene.add(floorOverlay)

  const contactMat = new THREE.MeshBasicMaterial({
    map: textures.contact, transparent: true, opacity: 0.92, depthWrite: false, color: 0x000000, toneMapped: false, fog: false,
  })
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 6.4), contactMat)
  contact.rotation.x = -Math.PI / 2
  contact.position.set(0, 0.018, 0)
  contact.renderOrder = 3
  contact.visible = S.effects.shadows
  scene.add(contact)

  /* ---------------- atmosphere ---------------- */
  const shafts = createShafts()
  shafts.group.visible = S.effects.fog
  scene.add(shafts.group)

  const haze = createHaze()
  haze.group.visible = S.effects.fog
  scene.add(haze.group)

  const steam = createSteam(200)
  steam.mat.uniforms.uPixelRatio.value = pr
  steam.points.visible = S.effects.particles
  scene.add(steam.points)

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
    const L = LOOK_RENDER[id] || LOOK_RENDER.studio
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
    warm.position.set(L.warmPos[0], L.warmPos[1], L.warmPos[2])
    bloomPass.strength = L.bloomStrength
    bloomPass.radius = L.bloomRadius
    bloomPass.threshold = L.bloomThreshold
    const gu = gradePass.uniforms
    gu.uExposure.value = L.exposure
    gu.uTone.value = L.agx
    gu.uTemp.value = L.temp
    gu.uLift.value = L.lift
    gu.uGamma.value = L.gamma
    gu.uGain.value = L.gain
    gu.uSat.value = L.sat
    gu.uContrast.value = L.contrast
    gu.uVignette.value = L.vignette
    gu.uGrain.value = L.grain
    steam.mat.uniforms.uColor.value.set(L.steamColor)
    for (const m of haze.mats) {
      m.uniforms.uColor.value.set(L.hazeColor)
    }
    for (const m of shafts.mats) {
      m.uniforms.uColor.value.set(L.shaftColor)
    }
    applyAtmosphereOpacity()
    reflector.material.uniforms.color.value.set(L.reflTint)
    floorMat.color.set(L.floorTint)
    backdropMat.color.set(L.fog).lerp(new THREE.Color(0x8ea3c4), 0.35)
    backdropMat.opacity = 0.42
    dirty = Math.max(dirty, 2)
  }

  function applyAtmosphereOpacity() {
    const L = LOOK_RENDER[S.look] || LOOK_RENDER.studio
    steam.mat.uniforms.uOpacity.value = L.steamOpacity * (S.effects.particles ? 1 : 0)
    steam.mat.uniforms.uStrength.value = 1 - 0.85 * cutAmt
    haze.mats.forEach((m, i) => {
      const base = [L.hazeOpacity, L.hazeOpacity * 0.85, L.hazeOpacity * 0.7][i] ?? L.hazeOpacity
      m.uniforms.uOpacity.value = base * (S.effects.fog ? 1 : 0)
    })
    for (const m of shafts.mats) {
      m.uniforms.uOpacity.value = L.shaftOpacity * (S.effects.fog ? 1 : 0)
    }
  }

  function refreshLitMaterials() {
    machine.group.traverse((o) => {
      if (o.isMesh) {
        const ms = Array.isArray(o.material) ? o.material : [o.material]
        for (const m of ms) if (m && (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial)) m.needsUpdate = true
      }
    })
    baseFloor.material.needsUpdate = true
    floorMat.needsUpdate = true
  }

  function applyEffect(keyName, on) {
    S.effects[keyName] = !!on
    const L = LOOK_RENDER[S.look]
    if (keyName === 'pbr') {
      machine.setPBR(!!on)
      renderer.shadowMap.needsUpdate = true
    } else if (keyName === 'shadows') {
      key.castShadow = !!on
      contact.visible = !!on
      renderer.shadowMap.needsUpdate = true
      refreshLitMaterials()
    } else if (keyName === 'hdri') {
      scene.environment = on ? envRT.texture : null
      scene.environmentIntensity = on ? L.envInt : 0
      refreshLitMaterials()
    } else if (keyName === 'reflection') {
      reflector.visible = !!on
      floorMat.opacity = on ? 0.6 : 1.0
    } else if (keyName === 'fog') {
      scene.fog = on ? fog : null
      shafts.group.visible = !!on
      haze.group.visible = !!on
      applyAtmosphereOpacity()
      refreshLitMaterials()
      dirty = Math.max(dirty, 2)
    } else if (keyName === 'particles') {
      steam.points.visible = !!on
      applyAtmosphereOpacity()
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
    const p = presetFor(name, profile, S.panelOpen)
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
    steam.mat.uniforms.uPixelRatio.value = pr
    if (S.camera) {
      setPresetWant(S.cutaway ? 'cutaway' : S.camera)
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
    stageEl.__belliniRO = ro
  }

  /* ---------------- input: orbit, wheel zoom, pinch ---------------- */
  const pointers = new Map()
  let dragging = false
  let pinchStartDist = 1
  let pinchStartR = 11.6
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
      want.r = clamp(pinchStartR * (pinchStartDist / dist), 6.0, 24.0)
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
    const next = clamp(want.r * factor, 6.0, 24.0)
    if (Math.abs(next - want.r) < 0.0005) return // at a zoom limit → let the page scroll
    e.preventDefault()
    want.r = next
    if (S.camera) { S.camera = null; emit() }
    markInteract()
    dirty = Math.max(dirty, 2)
  }

  function onDblClick() { setCamera('hero') }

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
  let frozen = false
  let visible = true
  let paused = false
  let cutAmt = 0
  let io = null
  const wandWorld = new THREE.Vector3()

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
    const sdt = (frozen || reducedMotion) ? 0 : dt

    // cutaway explode / collapse (keeps easing even when the shader clock is frozen)
    const cutTarget = S.cutaway ? 1 : 0
    if (reducedMotion) cutAmt = cutTarget
    else {
      cutAmt += (cutTarget - cutAmt) * (1 - Math.exp(-dt * 5.2))
      if (Math.abs(cutTarget - cutAmt) < 0.002) cutAmt = cutTarget
    }
    machine.setCutaway(cutAmt)
    cutLight.intensity = 22 * cutAmt
    applyAtmosphereOpacity()
    steam.mat.uniforms.uOrigin.value.copy(machine.wandTip.getWorldPosition(wandWorld))

    // gauge needles — live, gently breathing around 9.0 bar and 1.25 bar
    if (S.needles && !reducedMotion) {
      const brew = 9.0 + Math.sin(t * 0.85) * 0.22 + Math.sin(t * 2.3 + 1.2) * 0.05
      const steamBar = 1.26 + Math.sin(t * 0.53 + 0.8) * 0.06
      machine.setGaugeValue('brew', brew)
      machine.setGaugeValue('steam', steamBar)
    } else {
      machine.setGaugeValue('brew', 9.0)
      machine.setGaugeValue('steam', 1.26)
    }

    // damped spring camera toward the wanted preset / orbit
    if (reducedMotion) {
      Object.assign(cur, want)
      vel.az = vel.elev = vel.r = vel.fov = vel.ty = vel.tx = 0
    } else {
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
    let bAz = 0, bEl = 0, bR = 0
    const idle = performance.now() - lastInteract > 1400
    if (!reducedMotion && S.breath && idle && !dragging) {
      bAz = Math.sin(t * 0.21) * 0.03
      bEl = Math.sin(t * 0.17 + 1.1) * 0.01
      bR = Math.sin(t * 0.13 + 0.4) * 0.06
    }
    const az = cur.az + bAz
    const el = cur.elev + bEl
    const rr = Math.max(4.5, cur.r + bR)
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
    steam.mat.uniforms.uTime.value = frozen ? 3.4 : tu
    for (const m of haze.mats) m.uniforms.uTime.value = frozen ? 5.2 : tu
    for (const m of shafts.mats) m.uniforms.uTime.value = tu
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
  function setFinish(id) {
    const f = FINISH_BY_ID[id]
    if (!f) return
    S.finish = id
    machine.applyFinish(f)
    renderer.shadowMap.needsUpdate = true
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setWood(id) {
    const w = WOOD_BY_ID[id]
    if (!w) return
    S.wood = id
    machine.applyWood(w)
    renderer.shadowMap.needsUpdate = true
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setTrim(id) {
    const tr = TRIM_BY_ID[id]
    if (!tr) return
    S.trim = id
    machine.applyTrim(tr)
    renderer.shadowMap.needsUpdate = true
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setSupply(id) {
    S.supply = id
    emit()
  }
  function setLook(id) {
    if (!LOOK_RENDER[id]) return
    S.look = id
    applyLook(id)
    emit()
  }
  function setNeedles(on) {
    S.needles = !!on
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setWorkLight(on) {
    S.workLight = !!on
    machine.setWorkLight(S.workLight)
    workLight.intensity = S.workLight ? 16 : 0
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setCamera(name) {
    if (!CAM_PRESETS[name]) return
    S.camera = name
    setPresetWant(S.cutaway && name !== 'cutaway' ? 'cutaway' : name)
    if (reducedMotion) snapToWant()
    lastInteract = 0
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setPanel(open) {
    const next = !!open
    if (next === S.panelOpen) return
    S.panelOpen = next
    if (S.camera && !S.cutaway) {
      setPresetWant(S.camera)
      if (reducedMotion) snapToWant()
    }
    dirty = Math.max(dirty, 2)
  }
  function setCutaway(on) {
    const next = !!on
    if (next === S.cutaway) return
    S.cutaway = next
    renderer.shadowMap.needsUpdate = true
    if (next) {
      if (S.camera) setPresetWant('cutaway')
      else { want.ty = 2.15; want.elev = Math.max(want.elev, 0.34); want.r = Math.max(want.r, 12.6) }
      lastInteract = performance.now() + 60000
    } else {
      if (S.camera) setPresetWant(S.camera)
    }
    if (reducedMotion) snapToWant()
    dirty = Math.max(dirty, 2)
    emit()
  }
  function setBreath(on) { S.breath = !!on; dirty = Math.max(dirty, 2) }
  function setFrozen(on) { frozen = !!on; dirty = Math.max(dirty, 2) }
  function snapCutaway() { cutAmt = S.cutaway ? 1 : 0; dirty = Math.max(dirty, 2) }
  function setPaused(on) { paused = !!on; if (!paused) { last = performance.now(); dirty = Math.max(dirty, 2) } }

  function countMeshes() {
    let meshes = 0, tris = 0
    scene.traverse((o) => {
      if (o.isMesh || o.isPoints || o.isLineSegments || o.isSprite) {
        meshes += 1
        const g = o.geometry
        if (g && o.isMesh) {
          const n = g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0)
          tris += Math.round(n)
        }
      }
    })
    return { meshes, tris }
  }

  function getDebug() {
    const L = LOOK_RENDER[S.look]
    const md = machine.getDebug()
    return {
      webgl: true, renderer: rname, softGL, reducedMotion,
      frames, loops, visible, paused, frozen, time: +t.toFixed(2), ctxLost: ctxLossCount, ctxRestored: ctxRestoreCount,
      effects: { ...S.effects },
      finish: S.finish, wood: S.wood, trim: S.trim, supply: S.supply, look: S.look,
      needlesOn: S.needles, workLightOn: S.workLight,
      cutaway: S.cutaway, cutAmt: +cutAmt.toFixed(3),
      machine: md,
      looks: { ...L },
      camera: S.camera, panelOpen: S.panelOpen,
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
        exposure: gradePass.uniforms.uExposure.value, tone: gradePass.uniforms.uTone.value,
        sat: gradePass.uniforms.uSat.value, vignette: gradePass.uniforms.uVignette.value,
      },
      reflector: { visible: reflector.visible, rt: [reflector.getRenderTarget().width, reflector.getRenderTarget().height], opacity: floorMat.opacity },
      fog: scene.fog ? { density: +scene.fog.density.toFixed(4), color: '#' + scene.fog.color.getHexString() } : null,
      environment: scene.environment ? +scene.environmentIntensity.toFixed(2) : 0,
      steam: { visible: steam.points.visible, count: steam.points.geometry.attributes.position.count, opacity: +steam.mat.uniforms.uOpacity.value.toFixed(3), origin: steam.mat.uniforms.uOrigin.value.toArray().map((v) => +v.toFixed(2)) },
      haze: { visible: haze.group.visible, opacity: +haze.mats[0].uniforms.uOpacity.value.toFixed(4) },
      shafts: { visible: shafts.group.visible, opacity: +shafts.mats[0].uniforms.uOpacity.value.toFixed(4) },
      shadow: { enabled: key.castShadow, type: renderer.shadowMap.type, contact: contact.visible, map: key.shadow.mapSize.x, radius: key.shadow.radius, bias: key.shadow.bias },
      lights: { key: +key.intensity.toFixed(2), rim: +rim.intensity.toFixed(2), warm: +warm.intensity.toFixed(2), work: +workLight.intensity.toFixed(1), cut: +cutLight.intensity.toFixed(1) },
      bg: '#' + scene.background.getHexString(),
      objects: countMeshes(),
      breathing: S.breath,
    }
  }

  const api = {
    getDebug,
    setEffect, setFinish, setWood, setTrim, setSupply, setLook, setNeedles, setWorkLight, setCamera,
    setPanel, setCutaway, setBreath, setPaused, setFrozen, snapCutaway,
    presets: Object.keys(CAM_PRESETS),
    _internals: { scene, camera, renderer, machine, reflector, bloomPass, gradePass, floorMat, floorOverlay, key },
    renderNow() { update(0.016); render(); dirty = 1 },
    dispose() {
      disposed = true
      cancelAnimationFrame(raf)
      if (io) io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      if (stageEl.__belliniRO) stageEl.__belliniRO.disconnect()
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
      woodTextures.forEach((tx) => { if (tx && tx.dispose) tx.dispose() })
      envRT.dispose()
      reflector.dispose()
      composer.dispose()
      renderer.dispose()
    },
  }

  return api
}

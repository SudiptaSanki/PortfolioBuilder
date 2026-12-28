// Kaito Sato — Three.js audio-reactive hero scene.
//
// A particle sphere (~6,000 points on an icosahedron lattice) that deforms with live
// frequency bands, a translucent Fresnel glow core, a geodesic wire shell, two 3D
// oscilloscope rings (waveform ring + radial spectrum ring) and drifting dust.
// Signal comes from the Web Audio master analyser when sound is on; otherwise the scene
// breathes on a deterministic 440 Hz-based idle wave so it stays alive without audio.
//
// Under prefers-reduced-motion, one static frame is rendered and no loop starts.
import * as THREE from 'three'

const VIOLET = new THREE.Color('#8B5CF6')
const CYAN = new THREE.Color('#22D3EE')
const IVORY = new THREE.Color('#F4F4F5')

const POINT_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uBass;
  uniform float uMid;
  uniform float uHigh;
  uniform float uIdle;
  uniform float uPixelRatio;
  uniform float uRadius;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  attribute float aPhase;
  attribute float aSize;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 dir = normalize(position);
    float band = uBass * (0.55 + 0.45 * sin(dir.y * 2.4 + uTime * 2.0 + aPhase * 1.7));
    band += uMid * (0.5 + 0.5 * sin(dir.x * 3.2 + dir.z * 2.4 + uTime * 2.7));
    band += uHigh * (0.5 + 0.5 * sin(dir.y * 6.0 + dir.x * 4.0 + uTime * 4.6 + aPhase * 3.0));
    float ridge = 0.5 + 0.5 * sin(dir.y * 5.5 + dir.x * 3.4 + dir.z * 2.8 + uTime * 1.3);
    float idleWave = 0.5 + 0.5 * sin(dir.y * 3.1 + uTime * 0.9 + aPhase * 6.2831);
    float disp = (0.04 + uIdle * 0.04)
      + band * 0.5
      + ridge * (uBass * 0.18 + uMid * 0.14 + uIdle * 0.04)
      + idleWave * uIdle * 0.09;
    vec3 pos = dir * (uRadius + disp);
    pos += vec3(
      sin(uTime * 1.7 + aPhase * 31.0),
      cos(uTime * 1.3 + aPhase * 17.0),
      sin(uTime * 1.1 + aPhase * 23.0)
    ) * (0.016 + uHigh * 0.05);
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float base = aSize * uPixelRatio * (40.0 / max(1.0, -mv.z));
    gl_PointSize = base * (1.0 + uBass * 0.45 + uHigh * 0.25);
    float mixv = clamp(0.06 + disp * 0.95 + uHigh * 0.3, 0.0, 1.0);
    vColor = mix(uColorA, uColorB, mixv * 0.86);
    vColor = mix(vColor, vec3(0.96, 0.96, 0.97), clamp(band * 0.24 - 0.12, 0.0, 0.32));
    vAlpha = 0.3 + band * 0.3 + uHigh * 0.12;
  }
`

const POINT_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`

const CORE_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`

const CORE_FRAG = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uBass;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float fres = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vView)), 0.0, 1.0), 2.4);
    vec3 col = mix(uColorA, uColorB, clamp(fres * 0.72, 0.0, 1.0));
    float pulse = 0.5 + 0.5 * sin(uTime * 2.2);
    float a = (0.02 + fres * 0.3 + uBass * 0.05 + pulse * 0.015);
    gl_FragColor = vec4(col, a);
  }
`

export function createAudioScene(canvas, options = {}) {
  const { reduced = false, getSignal = null } = options
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !reduced,
      alpha: true,
      powerPreference: 'high-performance',
    })
  } catch (err) {
    return { ok: false, destroy() {}, error: err?.message || 'WebGL unavailable' }
  }

  const isMobile = window.innerWidth < 760
  const DPR = Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.5)
  renderer.setPixelRatio(DPR)
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80)
  const root = new THREE.Group()
  const sphereGroup = new THREE.Group()
  root.add(sphereGroup)
  scene.add(root)

  // ---- particle sphere -------------------------------------------------------
  const detail = isMobile ? 13 : 20
  const ico = new THREE.IcosahedronGeometry(1, detail)
  const basePos = ico.attributes.position
  const count = basePos.count
  const positions = new Float32Array(count * 3)
  const phases = new Float32Array(count)
  const sizes = new Float32Array(count)
  for (let i = 0; i < count; i += 1) {
    const x = basePos.getX(i)
    const y = basePos.getY(i)
    const z = basePos.getZ(i)
    const len = Math.hypot(x, y, z) || 1
    positions[i * 3] = x / len
    positions[i * 3 + 1] = y / len
    positions[i * 3 + 2] = z / len
    phases[i] = Math.random()
    sizes[i] = 0.75 + Math.random() * 2.1
  }
  const icoGeo = new THREE.BufferGeometry()
  icoGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  icoGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
  icoGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
  ico.dispose()

  const radius = 1.92
  const pointUniforms = {
    uTime: { value: 0 },
    uBass: { value: 0.32 },
    uMid: { value: 0.18 },
    uHigh: { value: 0.12 },
    uIdle: { value: 1 },
    uPixelRatio: { value: DPR },
    uRadius: { value: radius },
    uColorA: { value: VIOLET.clone() },
    uColorB: { value: CYAN.clone() },
  }
  const pointMat = new THREE.ShaderMaterial({
    uniforms: pointUniforms,
    vertexShader: POINT_VERT,
    fragmentShader: POINT_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const points = new THREE.Points(icoGeo, pointMat)
  sphereGroup.add(points)

  // ---- glow core ------------------------------------------------------------
  const coreGeo = new THREE.SphereGeometry(1, 48, 48)
  const coreUniforms = {
    uColorA: { value: VIOLET.clone() },
    uColorB: { value: CYAN.clone() },
    uBass: { value: 0.3 },
    uTime: { value: 0 },
  }
  const coreMat = new THREE.ShaderMaterial({
    uniforms: coreUniforms,
    vertexShader: CORE_VERT,
    fragmentShader: CORE_FRAG,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  })
  const core = new THREE.Mesh(coreGeo, coreMat)
  core.scale.setScalar(1.18)
  sphereGroup.add(core)

  // ---- geodesic wire shell ---------------------------------------------------
  const wireBase = new THREE.IcosahedronGeometry(2.36, 2)
  const wireGeo = new THREE.WireframeGeometry(wireBase)
  wireBase.dispose()
  const wirePos = wireGeo.attributes.position
  const wireColors = new Float32Array(wirePos.count * 3)
  const tmpColor = new THREE.Color()
  for (let i = 0; i < wirePos.count; i += 1) {
    const y = wirePos.getY(i) / 2.36
    const x = wirePos.getX(i) / 2.36
    tmpColor.copy(VIOLET).lerp(CYAN, Math.min(1, Math.abs(y) * 0.9 + Math.max(0, x) * 0.25))
    wireColors[i * 3] = tmpColor.r
    wireColors[i * 3 + 1] = tmpColor.g
    wireColors[i * 3 + 2] = tmpColor.b
  }
  wireGeo.setAttribute('color', new THREE.BufferAttribute(wireColors, 3))
  const wireMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  const wireShell = new THREE.LineSegments(wireGeo, wireMat)
  root.add(wireShell)

  // thin concentric calibration circles
  const ringGroup = new THREE.Group()
  root.add(ringGroup)
  const mkCircle = (r, color, opacity) => {
    const pts = []
    const seg = 128
    for (let i = 0; i <= seg; i += 1) {
      const a = (i / seg) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0))
    }
    const g = new THREE.BufferGeometry().setFromPoints(pts)
    const m = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    return new THREE.Line(g, m)
  }
  const calA = mkCircle(2.78, VIOLET, 0.22)
  calA.rotation.x = 0.46
  calA.rotation.y = 0.22
  const calB = mkCircle(2.98, CYAN, 0.16)
  calB.rotation.x = -0.62
  calB.rotation.y = 0.5
  ringGroup.add(calA, calB)

  // ---- 3D oscilloscope ring (waveform) --------------------------------------
  const WAVE_N = 256
  const wavePositions = new Float32Array(WAVE_N * 3)
  for (let i = 0; i < WAVE_N; i += 1) {
    const a = (i / WAVE_N) * Math.PI * 2
    wavePositions[i * 3] = Math.cos(a) * 2.98
    wavePositions[i * 3 + 1] = 0
    wavePositions[i * 3 + 2] = Math.sin(a) * 2.98
  }
  const waveGeo = new THREE.BufferGeometry()
  waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePositions, 3))
  const waveMat = new THREE.LineBasicMaterial({
    color: CYAN,
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  const waveRing = new THREE.LineLoop(waveGeo, waveMat)
  const waveTilt = new THREE.Group()
  waveTilt.rotation.x = 1.14
  waveTilt.rotation.z = -0.18
  waveTilt.add(waveRing)
  const waveEchoMat = waveMat.clone()
  waveEchoMat.opacity = 0.25
  const waveEcho = new THREE.LineLoop(waveGeo, waveEchoMat)
  waveEcho.scale.setScalar(1.055)
  waveTilt.add(waveEcho)
  root.add(waveTilt)

  // ---- radial spectrum ring --------------------------------------------------
  const SPEC_N = 128
  const specPositions = new Float32Array(SPEC_N * 3)
  for (let i = 0; i < SPEC_N; i += 1) {
    const a = (i / SPEC_N) * Math.PI * 2
    specPositions[i * 3] = Math.cos(a) * 2.66
    specPositions[i * 3 + 1] = Math.sin(a) * 2.66
    specPositions[i * 3 + 2] = 0
  }
  const specGeo = new THREE.BufferGeometry()
  specGeo.setAttribute('position', new THREE.BufferAttribute(specPositions, 3))
  const specMat = new THREE.LineBasicMaterial({
    color: VIOLET,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  const specRing = new THREE.LineLoop(specGeo, specMat)
  const specTilt = new THREE.Group()
  specTilt.rotation.x = 0.55
  specTilt.rotation.z = 0.66
  specTilt.add(specRing)
  root.add(specTilt)

  // ---- background dust -------------------------------------------------------
  const dustCount = isMobile ? 420 : 900
  const dustPos = new Float32Array(dustCount * 3)
  for (let i = 0; i < dustCount; i += 1) {
    const r = 3.8 + Math.random() * 7.2
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    dustPos[i * 3 + 1] = r * Math.cos(phi) * 0.8
    dustPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
  }
  const dustGeo = new THREE.BufferGeometry()
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
  const dustMat = new THREE.PointsMaterial({
    color: 0x8b5cf6,
    size: 0.032,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  })
  const dust = new THREE.Points(dustGeo, dustMat)
  root.add(dust)

  // ---- state -----------------------------------------------------------------
  const waveBuf = new Float32Array(WAVE_N)
  const specBuf = new Float32Array(SPEC_N)
  const smooth = { bass: 0.32, mid: 0.18, high: 0.12 }
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const drag = { down: false, lastX: 0, vel: 0, spinY: 0, spinX: 0 }
  let time = 0
  let lastTs = 0
  let raf = 0
  let visible = true
  let destroyed = false
  let baseZ = 13.4
  let baseY = 0.35

  function fitCamera() {
    const w = canvas.clientWidth || canvas.parentElement?.clientWidth || 1
    const h = canvas.clientHeight || canvas.parentElement?.clientHeight || 1
    if (w < 2 || h < 2) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    baseZ = 13.4
    baseY = 0.32
    const shortView = window.innerHeight < 560
    if (camera.aspect < 0.95) {
      // Portrait: fit the sphere to the hero stage and lift it above the tagline.
      baseZ = Math.max(baseZ, 7.1 / (0.728 * camera.aspect))
      baseY = -1.65
      if (shortView) {
        baseZ = Math.max(baseZ, 8.2 / (0.728 * camera.aspect))
        baseY = -0.6
      }
    } else if (shortView) {
      baseZ = 16.6
      baseY = 0.1
    } else if (camera.aspect > 2.0) {
      baseZ = 11.2
    }
    camera.position.z = baseZ
    camera.position.y = baseY
    camera.updateProjectionMatrix()
  }

  function getIdleBands(t) {
    smooth.bass = 0.22 + 0.08 * Math.sin(t * 1.15)
    smooth.mid = 0.12 + 0.05 * Math.sin(t * 0.85 + 1.2)
    smooth.high = 0.07 + 0.04 * Math.sin(t * 1.65 + 2.1)
    for (let i = 0; i < WAVE_N; i += 1) {
      const u = i / WAVE_N
      waveBuf[i] =
        Math.sin(u * Math.PI * 6 + t * 2.4) * 0.48 +
        Math.sin(u * Math.PI * 12 - t * 1.5) * 0.14 +
        Math.sin(u * Math.PI * 2 + t * 0.7) * 0.16
    }
    for (let i = 0; i < SPEC_N; i += 1) {
      const u = i / SPEC_N
      specBuf[i] = 0.12 + 0.32 * Math.abs(Math.sin(u * Math.PI * 3 + t * 0.6)) * (1 - u * 0.5)
    }
  }

  function readSignal(t) {
    const sig = getSignal ? getSignal() : null
    if (sig && sig.active && sig.wave && sig.spectrum) {
      let bass = 0
      let mid = 0
      let high = 0
      const n = sig.spectrum.length
      const bEnd = Math.max(2, Math.floor(n * 0.12))
      const mEnd = Math.max(bEnd + 2, Math.floor(n * 0.42))
      for (let i = 1; i < bEnd; i += 1) bass += sig.spectrum[i]
      for (let i = bEnd; i < mEnd; i += 1) mid += sig.spectrum[i]
      for (let i = mEnd; i < Math.floor(n * 0.9); i += 1) high += sig.spectrum[i]
      bass /= (bEnd - 1 || 1)
      mid /= (mEnd - bEnd || 1)
      high /= (Math.floor(n * 0.9) - mEnd || 1)
      const tb = Math.min(1, bass * 1.55)
      const tm = Math.min(1, mid * 1.9)
      const th = Math.min(1, high * 2.4)
      smooth.bass += (tb - smooth.bass) * 0.22
      smooth.mid += (tm - smooth.mid) * 0.22
      smooth.high += (th - smooth.high) * 0.22
      const wn = sig.wave.length
      for (let i = 0; i < WAVE_N; i += 1) {
        const v = sig.wave[Math.floor((i / WAVE_N) * wn)]
        waveBuf[i] = Math.max(-1, Math.min(1, v * 1.9))
      }
      const sn = sig.spectrum.length
      for (let i = 0; i < SPEC_N; i += 1) {
        specBuf[i] = sig.spectrum[Math.floor((i / SPEC_N) * sn)]
      }
      return
    }
    getIdleBands(t)
  }

  function updateGeometry(t) {
    // waveform ring: radius gently breathes, y offset follows the waveform
    const wp = waveGeo.attributes.position.array
    for (let i = 0; i < WAVE_N; i += 1) {
      const a = (i / WAVE_N) * Math.PI * 2
      const amp = waveBuf[i]
      const r = 2.96 * (1 + amp * 0.045)
      wp[i * 3] = Math.cos(a) * r
      wp[i * 3 + 1] = amp * 0.78
      wp[i * 3 + 2] = Math.sin(a) * r
    }
    waveGeo.attributes.position.needsUpdate = true
    // radial spectrum ring
    const sp = specGeo.attributes.position.array
    for (let i = 0; i < SPEC_N; i += 1) {
      const a = (i / SPEC_N) * Math.PI * 2
      const r = 2.62 + specBuf[i] * 0.82
      sp[i * 3] = Math.cos(a) * r
      sp[i * 3 + 1] = Math.sin(a) * r
      sp[i * 3 + 2] = 0
    }
    specGeo.attributes.position.needsUpdate = true

    pointUniforms.uTime.value = t
    pointUniforms.uBass.value = smooth.bass
    pointUniforms.uMid.value = smooth.mid
    pointUniforms.uHigh.value = smooth.high
    coreUniforms.uTime.value = t
    coreUniforms.uBass.value = smooth.bass
    core.scale.setScalar(1.16 + smooth.bass * 0.22)
    wireShell.rotation.y = -t * 0.06
    wireShell.rotation.x = Math.sin(t * 0.2) * 0.12
    wireShell.scale.setScalar(1 + smooth.bass * 0.035)
    dust.rotation.y = t * 0.014
    dust.rotation.x = Math.sin(t * 0.1) * 0.05
  }

  function renderStatic() {
    time = 0.42
    fitCamera()
    readSignal(0)
    updateGeometry(0.42)
    pointUniforms.uIdle.value = 1
    root.rotation.y = 0.24
    root.rotation.x = -0.06
    camera.position.z = baseZ
    camera.position.y = baseY
    renderer.render(scene, camera)
  }

  function frame(ts) {
    if (destroyed) return
    raf = requestAnimationFrame(frame)
    if (!visible || document.hidden) {
      lastTs = ts
      return
    }
    const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016)
    lastTs = ts
    time += dt

    pointer.x += (pointer.tx - pointer.x) * 0.045
    pointer.y += (pointer.ty - pointer.y) * 0.045
    drag.spinY *= 0.94
    drag.spinX *= 0.94

    const scrollP = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)))
    const targetZ = baseZ * (1 + scrollP * 0.14)
    camera.position.z += (targetZ - camera.position.z) * 0.06
    camera.position.y += (baseY + scrollP * 0.35 - camera.position.y) * 0.05

    root.rotation.y = pointer.x * 0.32 + drag.spinY + scrollP * 0.5
    root.rotation.x = -pointer.y * 0.2 + drag.spinX
    sphereGroup.rotation.y = time * 0.1
    waveTilt.rotation.z = -0.18 + Math.sin(time * 0.35) * 0.18
    specTilt.rotation.z = 0.66 + time * 0.04
    ringGroup.rotation.z = time * 0.02

    readSignal(time)
    updateGeometry(time)
    renderer.render(scene, camera)
  }

  // ---- events ----------------------------------------------------------------
  const onPointerMove = (e) => {
    if (e.pointerType === 'touch') return
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1
    if (drag.down) {
      const dx = e.clientX - drag.lastX
      drag.spinY += dx * 0.006
      drag.spinX += (e.movementY || 0) * 0.002
      drag.lastX = e.clientX
    }
  }
  const onPointerDown = (e) => {
    if (e.target !== canvas) return
    drag.down = true
    drag.lastX = e.clientX
    drag.spinY *= 0.5
  }
  const onPointerUp = () => {
    drag.down = false
  }
  const onResize = () => {
    fitCamera()
    if (reduced) renderStatic()
  }

  let ro = null
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(onResize)
    ro.observe(canvas)
  }
  window.addEventListener('resize', onResize)

  let io = null
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
      },
      { rootMargin: '10% 0px' }
    )
    io.observe(canvas)
  }

  if (!reduced) {
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    canvas.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    fitCamera()
    pointUniforms.uIdle.value = 1
    raf = requestAnimationFrame(frame)
  } else {
    renderStatic()
  }

  return {
    ok: true,
    renderStatic,
    destroy() {
      destroyed = true
      if (raf) cancelAnimationFrame(raf)
      if (ro) ro.disconnect()
      if (io) io.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointerdown', onPointerDown)
      icoGeo.dispose()
      pointMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      ringGroup.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material) o.material.dispose()
      })
      waveGeo.dispose()
      waveMat.dispose()
      waveEchoMat.dispose()
      specGeo.dispose()
      specMat.dispose()
      dustGeo.dispose()
      dustMat.dispose()
      renderer.dispose()
      try {
        renderer.forceContextLoss()
      } catch (_) {}
    },
  }
}

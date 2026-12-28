// Maison Varel — Three.js gallery atmosphere.
//
// A single full-screen orthographic plane with a custom fragment shader sits
// behind the DOM carousel (pointer-events: none). It paints the gallery light:
// a soft cool-white pool drifting from the top-left window, two faint diagonal
// window bands, a whisper of plaster grain, a cool edge vignette and a dozen
// slow dust motes caught in the light. It also shifts with the carousel
// position (`setProgress(0…1)`) so the room seems to follow the plates.
//
// The plate carousel itself is real CSS 3D (transform: rotateY + translateZ)
// for crisp DOM images, accessible buttons and pixel-sharp typography; this
// WebGL layer supplies the air and depth behind it.
//
// • prefers-reduced-motion: one static frame, no rAF loop.
// • SwiftShader / software GL: lower pixel ratio, still one cheap plane.
// • WebGL unavailable: returns { ok: false } and the caller shows CSS fallback.

import * as THREE from 'three'

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uPos;
  uniform float uReduced;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    float t = uTime * (1.0 - uReduced * 0.999);

    // 1 — main window light, drifting gently with the carousel position
    vec2 lc = vec2(-0.46 + uPos * 0.24 + 0.018 * sin(t * 0.07), 0.26 + 0.012 * sin(t * 0.05 + 1.3));
    vec2 d = p - lc;
    d.x *= 0.82;
    float glow = exp(-dot(d, d) * 3.4);
    float core = exp(-dot(d, d) * 14.0);

    // 2 — cool counter-pool low on the right, keeps the plaster from going flat
    vec2 rc = vec2(0.58 - uPos * 0.16, -0.26);
    vec2 dr = (p - rc) * vec2(0.72, 1.15);
    float cool = exp(-dot(dr, dr) * 3.1);

    // 3 — two soft diagonal window bands
    float s = uv.x * 1.05 + uv.y * 0.72 + 0.03 * sin(t * 0.05) + 0.06;
    float bandA = smoothstep(0.55, 1.0, sin(s * 5.2));
    float bandB = smoothstep(0.72, 1.0, sin(s * 2.6 + 1.1));
    float bands = bandA * 0.55 + bandB * 0.45;

    // 4 — cool edge falloff (museum plaster)
    float edge = smoothstep(0.52, 1.12, length(p * vec2(0.72, 0.95)));
    float corner = smoothstep(0.75, 1.25, length(p * vec2(0.58, 0.82) - vec2(0.14, 0.02)));

    // 5 — static plaster grain
    float grain = hash21(floor(gl_FragCoord.xy * 0.5)) - 0.5;

    // 6 — dust motes drifting through the light
    float motes = 0.0;
    for (int i = 0; i < 12; i++) {
      float fi = float(i);
      vec2 base = vec2(
        fract(sin(fi * 127.1 + 3.7) * 43758.5453),
        fract(sin(fi * 311.7 + 9.1) * 43758.5453)
      );
      vec2 dp = base * vec2(aspect, 1.0) - vec2(aspect * 0.5, 0.5);
      dp += vec2(
        0.035 * sin(t * 0.13 + fi * 2.1),
        0.028 * cos(t * 0.10 + fi * 1.7)
      );
      dp.x += (uPos - 0.5) * 0.05 * (base.y - 0.5);
      float dm = length(p - dp);
      float twinkle = 0.55 + 0.45 * sin(t * 0.43 + fi * 2.7);
      motes += smoothstep(0.0042, 0.0, dm) * twinkle * (0.35 + 0.65 * base.x);
    }
    motes *= (0.35 + 0.65 * glow);

    // compose — straight alpha, additive-looking light over #F4F4F0
    vec3 lightCol = vec3(1.0, 0.998, 0.988);
    vec3 coolCol = vec3(0.845, 0.875, 0.885);
    vec3 shadeCol = vec3(0.80, 0.825, 0.835);

    vec3 col = lightCol;
    float alpha = 0.0;

    // cool shadow first
    float shadeA = edge * 0.105 + corner * 0.085;
    col = mix(col, shadeCol, clamp(shadeA * 4.0, 0.0, 1.0));
    alpha += shadeA;

    // cool counter pool
    col = mix(col, coolCol, clamp(cool * 0.9, 0.0, 1.0));
    alpha += cool * 0.10;

    // window bands — a touch lighter than plaster
    col = mix(col, lightCol, bands * 0.65);
    alpha += bands * 0.052;

    // main glow
    col = mix(col, lightCol, clamp(glow * 1.2, 0.0, 1.0));
    alpha += glow * 0.30 + core * 0.18;

    // grain + motes
    alpha += grain * 0.022;
    col = mix(col, lightCol, 0.5);
    alpha += motes * 0.22;

    alpha = clamp(alpha, 0.0, 0.82);
    gl_FragColor = vec4(col, alpha);
  }
`

export function createAtmosphere({ canvas, reducedMotion = false } = {}) {
  if (!canvas) return { ok: false, reason: 'no-canvas' }
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: true,
    })
  } catch (err) {
    return { ok: false, reason: 'webgl-unavailable', error: String(err && err.message) }
  }

  const gl = renderer.getContext()
  let rendererName = ''
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    rendererName = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '')
  } catch {
    rendererName = ''
  }
  const software = /swiftshader|llvmpipe|software|basic render/i.test(rendererName)
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NoToneMapping

  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const uniforms = {
    uRes: { value: new THREE.Vector2(1, 1) },
    uTime: { value: 0 },
    uPos: { value: 0 },
    uReduced: { value: reducedMotion ? 1 : 0 },
  }
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
  mesh.frustumCulled = false
  scene.add(mesh)

  let dpr = Math.min(window.devicePixelRatio || 1, software ? 0.8 : 1.5)
  let raf = 0
  let running = false
  let visible = true
  let last = 0
  let frames = 0
  let time = reducedMotion ? 12.5 : 0
  let pos = 0
  let posTarget = 0

  function resize() {
    const w = Math.max(1, canvas.clientWidth || window.innerWidth)
    const h = Math.max(1, canvas.clientHeight || window.innerHeight)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h, false)
    uniforms.uRes.value.set(w * dpr, h * dpr)
    if (reducedMotion || !running) renderOnce()
  }

  function renderOnce() {
    renderer.render(scene, camera)
    frames++
  }

  function tick(now) {
    if (!running) return
    raf = requestAnimationFrame(tick)
    if (!last) last = now
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    time += dt
    pos += (posTarget - pos) * (1 - Math.exp(-dt * 4.2))
    uniforms.uTime.value = time
    uniforms.uPos.value = pos
    renderOnce()
  }

  function start() {
    if (running || reducedMotion) return
    if (!visible || document.hidden) return
    running = true
    last = 0
    raf = requestAnimationFrame(tick)
  }

  function stop() {
    running = false
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }

  function onVisibility() {
    if (document.hidden) stop()
    else if (visible) start()
  }

  resize()
  uniforms.uTime.value = time
  renderOnce()
  if (!reducedMotion) start()
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', onVisibility)

  return {
    ok: true,
    software,
    renderer: rendererName,
    setVisible(v) {
      visible = !!v
      if (visible) start()
      else stop()
    },
    setReduced(v) {
      uniforms.uReduced.value = v ? 1 : 0
      if (v) {
        stop()
        renderOnce()
      } else start()
    },
    setProgress(p) {
      const n = Math.min(1, Math.max(0, Number(p) || 0))
      posTarget = n
      if (reducedMotion) {
        pos = n
        uniforms.uPos.value = n
        renderOnce()
      }
    },
    probe() {
      try {
        renderOnce()
        const w = renderer.domElement.width
        const h = renderer.domElement.height
        const px = new Uint8Array(4)
        gl.readPixels(Math.floor(w * 0.3), Math.floor(h * 0.65), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px)
        return { rgba: Array.from(px), width: w, height: h, frames, renderer: rendererName, software }
      } catch (err) {
        return { error: String(err && err.message), frames, renderer: rendererName, software }
      }
    },
    stats() {
      return { frames, running, visible, dpr, software, renderer: rendererName, pos, posTarget }
    },
    dispose() {
      stop()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      mesh.geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}

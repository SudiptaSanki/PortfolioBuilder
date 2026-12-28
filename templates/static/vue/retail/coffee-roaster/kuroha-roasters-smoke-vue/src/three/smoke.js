import * as THREE from 'three'

// Kuroha Roasters — hero Smoke & Warm Embers shader.
//
// One GPU-light full-screen quad behind the hero copy: a domain-warped 4-octave
// value-noise FBM plume drifting upward with a slow sideways curl, plus three
// layers of hashed ember flecks flickering up through the plume. The canvas sits
// above the photograph and its scrim, blending straight-alpha warm light over the
// image, so the steam reads through the dark espresso photograph.
//
// Lifecycle: pauses whenever the hero leaves the viewport or the tab is hidden,
// renders exactly one fixed frame under prefers-reduced-motion, and falls back to
// a CSS radiance layer when WebGL is unavailable (data-state="fallback").
// Internal render resolution is capped at a ~1.05 MP budget (DPR capped at 1.5)
// because the effect is soft, which keeps it fast on integrated GPUs and in
// software-rendered headless Chromium.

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
uniform float uTime;
uniform vec2 uRes;
uniform vec3 uSmoke;
uniform vec3 uEmber;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.03 + vec2(11.7, 5.3);
    a *= 0.5;
  }
  return v;
}

float emberLayer(vec2 uv, float cells, float speed, float seed) {
  // Square cells in screen space (x scaled by aspect) so flecks stay round.
  float aspect = uRes.x / max(1.0, uRes.y);
  vec2 p = vec2(uv.x * aspect * cells, (uv.y + uTime * speed) * cells);
  vec2 id = floor(p);
  vec2 f = fract(p) - 0.5;
  float r1 = hash21(id + seed);
  float r2 = hash21(id * 1.7 + seed + 9.2);
  float r3 = hash21(id * 2.3 + seed + 27.1);
  float sway = sin(uTime * (0.5 + r2 * 0.7) + r3 * 6.283 + id.y * 0.7) * 0.13;
  vec2 c = vec2((r1 - 0.5) * 0.52 + sway, (r3 - 0.5) * 0.44);
  float d = length(f - c);
  float size = mix(0.03, 0.075, r2 * r2);
  float core = smoothstep(size, 0.0, d);
  float halo = smoothstep(size * 5.2, 0.0, d);
  float flick = 0.45 + 0.55 * sin(uTime * (2.2 + r2 * 4.5) + r3 * 31.0);
  float alive = step(0.73, r1);
  return (core + halo * 0.28) * mix(0.5, 1.0, flick) * alive;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(1.0, uRes.y);
  float t = uTime * 0.06;

  // Rising smoke: domain-warped fbm, a lazy plume above the pour.
  vec2 q = vec2((uv.x - 0.5) * aspect, uv.y);
  float warpA = fbm(q * 1.4 + vec2(0.0, -t * 1.5));
  float warpB = fbm(q * 2.2 + vec2(4.7, -t * 2.0));
  vec2 flow = q + vec2((warpA - 0.5) * 1.05, -t * 1.1);
  float n = fbm(flow * 1.3 + vec2(warpB * 0.55, -t * 0.5));
  float n2 = fbm(flow * 2.7 + vec2(-t * 0.4, 2.3));
  float density = n * 0.68 + n2 * 0.32;

  float plumeX = uv.x - 0.53 - (uv.y - 0.3) * 0.08;
  float column = exp(-plumeX * plumeX * 6.0) * 0.9 + 0.28;
  float vertical = smoothstep(0.0, 0.24, uv.y) * (1.0 - smoothstep(0.66, 1.02, uv.y));
  float smoke = smoothstep(0.38, 0.84, density) * vertical * column;
  smoke *= 0.84;

  vec3 smokeColor = mix(uSmoke, uEmber * 1.3, smoothstep(0.54, 0.92, n) * 0.55);

  // Ember flecks rising through the plume: three layers at different scales.
  // Cell count adapts to aspect so phones and wide screens keep a similar count.
  float baseCells = mix(15.0, 8.0, clamp((aspect - 0.5) / 1.1, 0.0, 1.0));
  float e1 = emberLayer(uv, baseCells, 0.030, 1.3);
  float e2 = emberLayer(uv + vec2(0.41, 0.17), baseCells * 1.37, 0.048, 7.9);
  float e3 = emberLayer(uv + vec2(0.13, 0.43), baseCells * 1.9, 0.070, 15.4);
  float emberBand = smoothstep(0.0, 0.10, uv.y) * (1.0 - smoothstep(0.46, 0.90, uv.y));
  float emberCol = exp(-plumeX * plumeX * 3.2) * 0.85 + 0.24;
  float ember = (e1 * 1.15 + e2 * 0.82 + e3 * 0.56) * emberBand * emberCol;
  ember = clamp(ember, 0.0, 1.0);

  float alpha = clamp(smoke * 0.94 + ember * 0.9, 0.0, 0.94);
  vec3 col = smokeColor * smoke + uEmber * 1.45 * ember;
  col = clamp(col / max(alpha, 0.0001), 0.0, 1.6);

  // Soft edge fade so the overlay never reads as a hard rectangle.
  float edge = smoothstep(0.0, 0.10, uv.x) * smoothstep(1.0, 0.90, uv.x);
  col *= edge;
  alpha *= edge;

  gl_FragColor = vec4(col, alpha);
}
`

const BUDGET = 1050000

export function mountSmoke(canvas) {
  const state = {
    mode: 'fallback',
    frames: 0,
    playing: false,
    paused: false,
    ready: false,
    time: 0,
    reduced: false,
    supported: false,
    w: 0,
    h: 0,
  }
  if (!canvas) return { snapshot: () => ({ ...state }), destroy() {} }

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      powerPreference: 'low-power',
    })
    state.supported = true
  } catch (err) {
    canvas.dataset.state = 'fallback'
    state.mode = 'fallback'
    return { snapshot: () => ({ ...state }), destroy() {} }
  }

  renderer.setClearColor(0x000000, 0)
  renderer.setPixelRatio(1)

  const scene = new THREE.Scene()
  const camera = new THREE.Camera()
  const geometry = new THREE.PlaneGeometry(2, 2)
  const uniforms = {
    uTime: { value: 0 },
    uRes: { value: new THREE.Vector2(1, 1) },
    uSmoke: { value: new THREE.Vector3(0.82, 0.72, 0.62) },
    uEmber: { value: new THREE.Vector3(1.0, 0.56, 0.25) },
  }
  // NoBlending + straight alpha: the single full-screen quad writes vec4(col, alpha)
  // directly into the buffer, and the canvas (premultipliedAlpha: false) composites
  // it over the photograph as col * alpha + photo * (1 - alpha).
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms,
    transparent: true,
    blending: THREE.NoBlending,
    depthTest: false,
    depthWrite: false,
    premultipliedAlpha: false,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.frustumCulled = false
  scene.add(mesh)

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  state.reduced = reducedQuery.matches

  let alive = true
  let raf = 0
  let resizeRaf = 0
  let clockStart = 0
  let elapsed = 0
  let intersecting = true
  let docVisible = !document.hidden

  function draw(t) {
    uniforms.uTime.value = t
    state.time = +t.toFixed(3)
    renderer.render(scene, camera)
    state.frames += 1
  }

  function resize() {
    const rect = canvas.getBoundingClientRect()
    const cw = Math.max(1, Math.round(rect.width || window.innerWidth || 1))
    const ch = Math.max(1, Math.round(rect.height || window.innerHeight || 1))
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let w = Math.round(cw * dpr)
    let h = Math.round(ch * dpr)
    const area = w * h
    if (area > BUDGET) {
      const s = Math.sqrt(BUDGET / area)
      w = Math.max(1, Math.round(w * s))
      h = Math.max(1, Math.round(h * s))
    }
    if (w === state.w && h === state.h) return false
    state.w = w
    state.h = h
    renderer.setSize(w, h, false)
    uniforms.uRes.value.set(w, h)
    return true
  }

  function markMode(mode) {
    state.mode = mode
    state.ready = true
    canvas.dataset.state = mode
    canvas.dataset.ready = '1'
  }

  function renderStatic() {
    if (raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
    state.playing = false
    state.paused = true
    elapsed = 6.5
    draw(elapsed)
    markMode('static')
  }

  function loop(now) {
    raf = 0
    if (!alive || state.reduced || !state.playing) return
    if (!clockStart) clockStart = now - elapsed * 1000
    elapsed = Math.max(0, (now - clockStart) / 1000)
    draw(elapsed)
    raf = requestAnimationFrame(loop)
  }

  function sync() {
    if (!alive) return
    if (state.reduced) {
      state.paused = true
      state.playing = false
      return
    }
    const shouldPlay = intersecting && docVisible
    state.paused = !shouldPlay
    if (shouldPlay && !state.playing) {
      state.playing = true
      clockStart = 0
      if (!raf) raf = requestAnimationFrame(loop)
    } else if (!shouldPlay) {
      state.playing = false
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }
  }

  resize()
  if (state.reduced) {
    renderStatic()
  } else {
    draw(0)
    markMode('webgl')
    sync()
  }

  const io =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            const entry = entries[entries.length - 1]
            // Pause once less than ~12% of the hero is left on screen, so the
            // shader never competes with the next section on scroll.
            intersecting = entry.isIntersecting && entry.intersectionRatio > 0.12
            sync()
          },
          { threshold: [0, 0.12, 0.3, 1] }
        )
      : null
  if (io) io.observe(canvas)

  const onVis = () => {
    docVisible = !document.hidden
    sync()
  }
  const onReduced = (ev) => {
    state.reduced = ev.matches
    if (state.reduced) {
      renderStatic()
    } else {
      markMode('webgl')
      clockStart = 0
      sync()
    }
  }
  const onResize = () => {
    if (resizeRaf) return
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0
      if (!alive) return
      const changed = resize()
      if (!changed) return
      if (state.reduced) renderStatic()
      else if (!state.playing) draw(elapsed)
    })
  }
  const onLost = (ev) => {
    ev.preventDefault()
    if (raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
    state.playing = false
    state.mode = 'fallback'
    state.ready = false
    state.paused = true
    canvas.dataset.state = 'fallback'
    delete canvas.dataset.ready
  }

  document.addEventListener('visibilitychange', onVis)
  window.addEventListener('resize', onResize)
  if (reducedQuery.addEventListener) reducedQuery.addEventListener('change', onReduced)
  canvas.addEventListener('webglcontextlost', onLost)

  return {
    snapshot: () => ({ ...state }),
    probe() {
      // Render the current frame, then read it back so the harness can prove the
      // shader is actually painting warm smoke (not just reporting a frame count).
      if (!alive || !state.ready) return null
      try {
        renderer.render(scene, camera)
        const gl = renderer.getContext()
        const w = state.w
        const h = state.h
        const buf = new Uint8Array(w * h * 4)
        gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, buf)
        let lit = 0
        let total = 0
        let sr = 0
        let sg = 0
        let sb = 0
        for (let y = 0; y < h; y += 3) {
          for (let x = 0; x < w; x += 3) {
            const i = (y * w + x) * 4
            total += 1
            if (buf[i + 3] > 8) {
              lit += 1
              sr += buf[i]
              sg += buf[i + 1]
              sb += buf[i + 2]
            }
          }
        }
        let sig = 7
        for (let by = 0; by < 8; by += 1) {
          for (let bx = 0; bx < 8; bx += 1) {
            const sx = Math.min(w - 1, Math.floor(((bx + 0.5) * w) / 8))
            const sy = Math.min(h - 1, Math.floor(((by + 0.5) * h) / 8))
            sig = (sig * 33 + buf[(sy * w + sx) * 4 + 3] * (bx + by * 8 + 1)) % 1000000007
          }
        }
        return {
          lit: +(lit / Math.max(1, total)).toFixed(4),
          mean: lit ? [Math.round(sr / lit), Math.round(sg / lit), Math.round(sb / lit)] : [0, 0, 0],
          sig,
          frames: state.frames,
          time: state.time,
        }
      } catch (err) {
        return { error: String((err && err.message) || err) }
      }
    },
    destroy() {
      alive = false
      if (raf) cancelAnimationFrame(raf)
      if (resizeRaf) cancelAnimationFrame(resizeRaf)
      if (io) io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('resize', onResize)
      if (reducedQuery.removeEventListener) reducedQuery.removeEventListener('change', onReduced)
      canvas.removeEventListener('webglcontextlost', onLost)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}

/* Taro Vektor — CRT RGB phosphor backdrop.
   A single full-bleed Three.js quad running one hand-written GLSL fragment shader:
   - sub-pixel RGB aperture grille triads + fine scanlines + faint shadow mask
   - soft phosphor bloom from a blurred offscreen canvas texture (giant "TARO / VEKTOR")
   - mouse-driven chromatic distortion (RGB split + lens warp around the pointer)
   - calm breathing warmth, tiny flicker, grain and CRT vignette
   - prefers-reduced-motion -> one static frame, no time advance, no pointer distortion
   - WebGL unavailable -> returns failed=true so the CSS fallback backdrop takes over. */
import * as THREE from 'three';

const TEX_W = 1280;
const TEX_H = 800;

function drawBackdropTexture(ctx, w, h, ready) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#040506';
  ctx.fillRect(0, 0, w, h);

  // Soft phosphor colour fields (teal upper-right, amber lower-left, cobalt corner)
  const g1 = ctx.createRadialGradient(w * 0.64, h * 0.2, 0, w * 0.64, h * 0.2, w * 0.62);
  g1.addColorStop(0, 'rgba(38, 148, 126, 0.55)');
  g1.addColorStop(0.5, 'rgba(20, 78, 68, 0.24)');
  g1.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, w, h);

  const g2 = ctx.createRadialGradient(w * 0.14, h * 0.94, 0, w * 0.14, h * 0.94, w * 0.66);
  g2.addColorStop(0, 'rgba(156, 86, 30, 0.5)');
  g2.addColorStop(0.5, 'rgba(72, 40, 16, 0.22)');
  g2.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, w, h);

  const g3 = ctx.createRadialGradient(w * 0.9, h * 0.9, 0, w * 0.9, h * 0.9, w * 0.46);
  g3.addColorStop(0, 'rgba(26, 56, 128, 0.34)');
  g3.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g3;
  ctx.fillRect(0, 0, w, h);

  // Giant soft wordmark behind the glass
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.filter = 'blur(30px)';
  ctx.fillStyle = 'rgba(210, 230, 222, 0.62)';
  const fam = ready ? '"Azeret Mono", "IBM Plex Mono", monospace' : '"IBM Plex Mono", monospace';
  ctx.font = `800 344px ${fam}`;
  ctx.fillText('TARO', w * 0.5, h * 0.47);
  ctx.font = `800 306px ${fam}`;
  ctx.fillText('VEKTOR', w * 0.5, h * 0.86);
  ctx.restore();

  // A second, slightly tighter ghost pass for crisp-ish phosphor edge depth
  ctx.save();
  ctx.textAlign = 'center';
  ctx.filter = 'blur(14px)';
  ctx.fillStyle = 'rgba(214, 236, 226, 0.2)';
  ctx.font = `800 344px ${fam}`;
  ctx.fillText('TARO', w * 0.5, h * 0.47);
  ctx.font = `800 306px ${fam}`;
  ctx.fillText('VEKTOR', w * 0.5, h * 0.86);
  ctx.restore();

  // Three low horizontal phosphor bands to echo a studio monitor's field
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) {
    const y = h * (0.34 + i * 0.16);
    const lg = ctx.createLinearGradient(0, y - 60, 0, y + 60);
    lg.addColorStop(0, 'rgba(0,0,0,0)');
    lg.addColorStop(0.5, i === 0 ? 'rgba(52, 168, 140, 0.09)' : 'rgba(214, 170, 110, 0.06)');
    lg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(0, y - 60, w, 120);
  }
  ctx.restore();
}

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D tBackdrop;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  uniform float uTime;
  uniform float uMouseAmp;
  uniform float uReduced;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  vec2 curve(vec2 uv) {
    vec2 c = uv * 2.0 - 1.0;
    c *= 1.0 + 0.022 * dot(c, c);
    return c * 0.5 + 0.5;
  }

  vec3 sampleBackdrop(vec2 uv) {
    // cover-fit a 16:10 texture to any viewport aspect
    float texAspect = 1.6;
    float resAspect = uRes.x / max(uRes.y, 1.0);
    vec2 tuv = uv - 0.5;
    if (resAspect > texAspect) {
      tuv.y *= texAspect / resAspect;
    } else {
      tuv.x *= resAspect / texAspect;
    }
    tuv += 0.5;
    return texture2D(tBackdrop, clamp(tuv, 0.001, 0.999)).rgb;
  }

  void main() {
    vec2 uv = curve(vUv);

    // mouse-driven lens warp + chromatic distortion
    vec2 m = uMouse;
    float md = distance(vUv, m);
    float nearM = smoothstep(0.46, 0.0, md) * uMouseAmp * (1.0 - uReduced);
    vec2 warpDir = normalize(vUv - m + vec2(0.0001));
    vec2 wuv = uv + warpDir * nearM * 0.022;

    // base chromatic convergence error + slow wobble + pointer-driven split
    float wobble = 0.0006 * sin(wuv.y * 8.0 + uTime * 0.8) * (1.0 - uReduced);
    float split = 0.0015 + nearM * 0.013 + 0.0007 * sin(uTime * 0.53) * (1.0 - uReduced);

    vec2 offR = vec2(split + wobble, split * 0.28);
    vec2 offB = vec2(-(split + wobble), -split * 0.28);

    vec3 col;
    col.r = sampleBackdrop(wuv + offR).r;
    col.g = sampleBackdrop(wuv).g;
    col.b = sampleBackdrop(wuv + offB).b;

    // gentle phosphor bloom (4 wide taps + 4 tight taps)
    vec2 px = 1.0 / uRes;
    vec3 bloom = vec3(0.0);
    bloom += sampleBackdrop(wuv + vec2( 9.0, 0.0) * px);
    bloom += sampleBackdrop(wuv + vec2(-9.0, 0.0) * px);
    bloom += sampleBackdrop(wuv + vec2(0.0, 5.0) * px);
    bloom += sampleBackdrop(wuv + vec2(0.0, -5.0) * px);
    bloom += sampleBackdrop(wuv + vec2( 4.0, 2.0) * px);
    bloom += sampleBackdrop(wuv + vec2(-4.0, -2.0) * px);
    float breath = uReduced > 0.5 ? 0.5 : (0.5 + 0.5 * sin(uTime * 0.42));
    col += bloom * 0.07 * (1.0 + 0.35 * breath);

    // exposure lift so the phosphor field and RGB triads read clearly
    col *= 1.55;

    // calm breathing warmth
    col *= mix(vec3(0.95, 0.99, 1.0), vec3(1.07, 1.0, 0.92), breath * 0.5);
    col += vec3(0.012, 0.009, 0.004) * breath;

    // sub-pixel RGB aperture grille — vertical RGB triads, 4.5 css px period
    float gx = vUv.x * uRes.x / 4.5;
    vec3 triadPhase = 6.2831853 * (gx + vec3(0.0, 0.3333, 0.6667));
    vec3 grille = vec3(0.38) + 0.80 * pow(0.5 + 0.5 * cos(triadPhase), vec3(1.35));
    col *= grille * 1.05;

    // scanlines (3 css px period) + faint diagonal shadow mask
    float sy = vUv.y * uRes.y / 3.0;
    float scan = 0.93 + 0.07 * sin(6.2831853 * sy);
    float mask = 0.97 + 0.03 * sin(6.2831853 * (vUv.x * uRes.x + vUv.y * uRes.y) / 6.0);
    col *= scan * mask;

    // slow rolling refresh bar — almost subliminal
    float rollY = fract(0.055 * uTime + 0.25);
    float roll = smoothstep(0.16, 0.0, abs(vUv.y - rollY)) * (1.0 - uReduced);
    col += vec3(0.018, 0.026, 0.022) * roll;

    // tiny tube flicker + grain
    float flick = 1.0 - (0.012 * (0.5 + 0.5 * sin(uTime * 11.0)) + 0.014 * hash(vec2(floor(uTime * 24.0), 3.1))) * (1.0 - uReduced);
    col *= flick;
    float grain = hash(vUv * uRes + floor(uTime * 24.0)) - 0.5;
    col += grain * 0.022;

    // CRT vignette + rounded glass edge
    vec2 vv = uv * (1.0 - uv);
    float vig = pow(clamp(vv.x * vv.y * 16.0, 0.0, 1.0), 0.2);
    col *= mix(0.62, 1.0, vig);

    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      col = vec3(0.012, 0.013, 0.014);
    }

    // keep the low end deep so the paper card and ink stay high-contrast
    col = col * 0.97 + vec3(0.003, 0.004, 0.004);
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createCrtBackdrop({ canvas, reduced = false }) {
  const state = {
    webgl: false,
    failed: false,
    reduced: !!reduced,
    frames: 0,
    time: 0,
    mouseAmp: 0.15,
    width: 0,
    height: 0
  };

  let renderer = null;
  let scene = null;
  let camera = null;
  let material = null;
  let texture = null;
  let texCanvas = null;
  let raf = 0;
  let lastNow = 0;
  let texReady = false;
  let disposed = false;
  let mouse = { x: 0.5, y: 0.5 };
  let targetAmp = 0.15;
  let lastMove = { x: 0, y: 0, t: 0 };

  const texAspect = TEX_W / TEX_H;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    state.failed = true;
    return makeFallbackApi(state);
  }

  if (!renderer || !renderer.getContext()) {
    state.failed = true;
    return makeFallbackApi(state);
  }
  state.webgl = true;

  texCanvas = document.createElement('canvas');
  texCanvas.width = TEX_W;
  texCanvas.height = TEX_H;
  const ctx = texCanvas.getContext('2d');
  drawBackdropTexture(ctx, TEX_W, TEX_H, false);

  texture = new THREE.CanvasTexture(texCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;

  const uniforms = {
    tBackdrop: { value: texture },
    uRes: { value: new THREE.Vector2(1, 1) },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uTime: { value: 0 },
    uMouseAmp: { value: 0.15 },
    uReduced: { value: state.reduced ? 1 : 0 }
  };

  material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    depthTest: false,
    depthWrite: false
  });

  scene = new THREE.Scene();
  camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  scene.add(mesh);

  try {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    resize();
  } catch (err) {
    state.failed = true;
    return makeFallbackApi(state);
  }

  function resize() {
    if (!renderer || disposed) return;
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    state.width = w;
    state.height = h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    uniforms.uRes.value.set(w, h);
    renderOnce();
  }

  function renderOnce() {
    if (!renderer || disposed) return;
    uniforms.uTime.value = state.reduced ? 0 : state.time;
    uniforms.uMouse.value.set(mouse.x, mouse.y);
    uniforms.uMouseAmp.value = state.reduced ? 0 : state.mouseAmp;
    uniforms.uReduced.value = state.reduced ? 1 : 0;
    renderer.render(scene, camera);
  }

  function frame(now) {
    if (disposed) return;
    if (state.reduced) {
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000 || 0.016));
    lastNow = now;
    state.time += dt;
    state.frames += 1;

    // pointer speed excites chromatic distortion, then settles back to a quiet baseline
    targetAmp *= Math.exp(-dt * 2.6);
    if (targetAmp < 0.15) targetAmp = 0.15;
    state.mouseAmp += (targetAmp - state.mouseAmp) * Math.min(1, dt * 7);
    renderOnce();
  }

  function start() {
    if (raf || state.reduced || disposed) return;
    lastNow = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function onPointerMove(e) {
    if (state.reduced) return;
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const nx = Math.min(1, Math.max(0, e.clientX / w));
    const ny = Math.min(1, Math.max(0, 1 - e.clientY / h));
    mouse.x = nx;
    mouse.y = ny;
    const now = performance.now();
    const dt = Math.max(8, now - lastMove.t);
    const dist = Math.hypot(e.clientX - lastMove.x, e.clientY - lastMove.y);
    const speed = dist / dt; // px per ms
    targetAmp = Math.max(targetAmp, Math.min(1.0, 0.24 + speed * 1.5));
    lastMove = { x: e.clientX, y: e.clientY, t: now };
  }

  function onResize() {
    resize();
    if (state.reduced) renderOnce();
  }

  function onVisibility() {
    if (document.hidden) stop();
    else start();
  }

  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  // First paint (important for reduced motion: a single static frame)
  renderOnce();
  state.frames = 1;
  if (!state.reduced) start();

  // Redraw the backdrop once the self-hosted display face has arrived (giant wordmark)
  const refreshFonts = () => {
    if (disposed) return;
    try {
      drawBackdropTexture(ctx, TEX_W, TEX_H, true);
      texReady = true;
      texture.needsUpdate = true;
      renderOnce();
      if (state.reduced) state.frames = 1;
    } catch (err) {
      /* keep the fallback-font texture */
    }
  };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshFonts).catch(() => {});
  }
  window.setTimeout(refreshFonts, 900);

  function setReduced(next) {
    state.reduced = !!next;
    uniforms.uReduced.value = state.reduced ? 1 : 0;
    if (state.reduced) {
      stop();
      state.mouseAmp = 0;
      renderOnce();
      state.frames = 1;
    } else {
      state.time = 0;
      start();
    }
  }

  function sample() {
    if (!renderer || disposed) return null;
    renderOnce();
    const gl = renderer.getContext();
    const w = gl.drawingBufferWidth;
    const h = gl.drawingBufferHeight;
    const px = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    let sum = 0;
    let sumSq = 0;
    let count = 0;
    let maxLum = 0;
    let rSum = 0;
    let gSum = 0;
    let bSum = 0;
    const stepX = Math.max(1, Math.floor(w / 160));
    const stepY = Math.max(1, Math.floor(h / 90));
    for (let y = 0; y < h; y += stepY) {
      for (let x = 0; x < w; x += stepX) {
        const i = (y * w + x) * 4;
        const r = px[i];
        const g = px[i + 1];
        const b = px[i + 2];
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        sum += lum;
        sumSq += lum * lum;
        if (lum > maxLum) maxLum = lum;
        rSum += r;
        gSum += g;
        bSum += b;
        count += 1;
      }
    }
    const mean = sum / count;
    const variance = Math.max(0, sumSq / count - mean * mean);
    return {
      width: w,
      height: h,
      meanLum: +mean.toFixed(2),
      variance: +variance.toFixed(2),
      maxLum: +maxLum.toFixed(1),
      meanR: +(rSum / count).toFixed(1),
      meanG: +(gSum / count).toFixed(1),
      meanB: +(bSum / count).toFixed(1)
    };
  }

  function getDebug() {
    return {
      webgl: state.webgl,
      failed: state.failed,
      reduced: state.reduced,
      frames: state.frames,
      time: +state.time.toFixed(3),
      mouseAmp: +state.mouseAmp.toFixed(3),
      width: state.width,
      height: state.height,
      dpr: renderer ? renderer.getPixelRatio() : 1,
      texture: texReady ? 'azeret' : 'fallback'
    };
  }

  function dispose() {
    disposed = true;
    stop();
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('visibilitychange', onVisibility);
    try {
      texture && texture.dispose();
      material && material.dispose();
      renderer && renderer.dispose();
    } catch (err) {
      /* noop */
    }
  }

  return { getDebug, sample, setReduced, dispose, refreshFonts, failed: false };
}

function makeFallbackApi(state) {
  return {
    failed: true,
    getDebug: () => ({
      webgl: false,
      failed: true,
      reduced: state.reduced,
      frames: 0,
      time: 0,
      mouseAmp: 0,
      width: state.width,
      height: state.height,
      dpr: 1,
      texture: 'fallback'
    }),
    sample: () => null,
    setReduced: (next) => {
      state.reduced = !!next;
    },
    dispose: () => {},
    refreshFonts: () => {}
  };
}

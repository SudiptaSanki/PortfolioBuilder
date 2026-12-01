// Solstice Interactive — shader sandbox and motion playground.

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PALETTES = {
  solstice: { a: '#5346f5', b: '#f0a25f', c: '#12131a', label: 'Solstice' },
  ember: { a: '#f0a25f', b: '#ff5f6d', c: '#160f14', label: 'Ember' },
  kelp: { a: '#1f8a70', b: '#c9efd9', c: '#0c1a16', label: 'Kelp' },
};

const state = {
  palette: 'solstice',
  speed: 1,
  warp: 1,
  grain: true,
  ready: false,
};

/* ---------------- shader ---------------- */

async function bootShader() {
  const canvas = document.getElementById('labCanvas');
  if (!canvas) return;
  const stage = canvas.closest('.lab-stage');

  let THREE;
  try {
    THREE = await import('https://cdn.jsdelivr.net/npm/three@0.166.1/build/three.module.js');
  } catch (err) {
    if (stage) stage.style.background = 'linear-gradient(140deg,#5346f5,#f0a25f)';
    $('#labFps').textContent = 'WebGL unavailable · CSS fallback';
    window.__lab = { ready: true, mode: 'fallback', ...state };
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  } catch (err) {
    if (stage) stage.style.background = 'linear-gradient(140deg,#5346f5,#f0a25f)';
    window.__lab = { ready: true, mode: 'fallback', ...state };
    return;
  }

  renderer.setPixelRatio(1);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pal = PALETTES[state.palette];

  const uniforms = {
    uRes: { value: new THREE.Vector2(1, 1) },
    uTime: { value: 0 },
    uSpeed: { value: state.speed },
    uWarp: { value: state.warp },
    uGrain: { value: state.grain ? 1 : 0 },
    uA: { value: new THREE.Color(pal.a) },
    uB: { value: new THREE.Color(pal.b) },
    uC: { value: new THREE.Color(pal.c) },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform vec2 uRes;
      uniform float uTime;
      uniform float uSpeed;
      uniform float uWarp;
      uniform float uGrain;
      uniform vec3 uA;
      uniform vec3 uB;
      uniform vec3 uC;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        for (int i = 0; i < 5; i++) {
          v += amp * noise(p);
          p *= 2.03;
          amp *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        float t = uTime * uSpeed * 0.16;

        vec2 q = vec2(fbm(uv * 2.2 + vec2(0.0, t)), fbm(uv * 2.2 + vec2(5.2, 1.3) - t * 0.7));
        vec2 r = vec2(
          fbm(uv * 2.4 + 3.6 * q * uWarp + vec2(1.7, 9.2) + t),
          fbm(uv * 2.4 + 3.6 * q * uWarp + vec2(8.3, 2.8) - t * 0.6)
        );
        float f = fbm(uv * 2.6 + 3.2 * r * uWarp);

        vec3 col = mix(uC, uA, smoothstep(0.15, 0.95, f * 1.5));
        col = mix(col, uB, smoothstep(0.25, 1.0, length(r) * 0.72));
        col += 0.06 * sin(uv.y * 9.0 + uTime * 0.4) * smoothstep(0.4, 1.0, q.x);

        float vig = smoothstep(1.35, 0.25, length(uv));
        col *= 0.58 + 0.42 * vig;

        if (uGrain > 0.5) {
          float g = hash(gl_FragCoord.xy + fract(uTime) * 91.7);
          col += (g - 0.5) * 0.045;
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  scene.add(quad);

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(r.width));
    const h = Math.max(1, Math.floor(r.height));
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w, h);
  };
  resize();
  window.addEventListener('resize', resize);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);

  let visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => entries.forEach((e) => (visible = e.isIntersecting)), { threshold: 0.02 }).observe(canvas);
  }

  const clock = new THREE.Clock();
  let frames = 0;
  let fpsStart = performance.now();
  let fpsCount = 0;
  const fpsEl = document.getElementById('labFps');

  const render = () => {
    requestAnimationFrame(render);
    if (!visible) return;
    uniforms.uTime.value = clock.getElapsedTime();
    uniforms.uSpeed.value += (state.speed - uniforms.uSpeed.value) * 0.08;
    uniforms.uWarp.value += (state.warp - uniforms.uWarp.value) * 0.08;
    renderer.render(scene, camera);
    frames += 1;
    fpsCount += 1;
    if (performance.now() - fpsStart > 900) {
      const fps = Math.round((fpsCount * 1000) / (performance.now() - fpsStart));
      if (fpsEl) fpsEl.textContent = `WebGL · ${Math.min(fps, 99)} fps`;
      fpsCount = 0;
      fpsStart = performance.now();
    }
    if (frames === 2) {
      state.ready = true;
      canvas.classList.add('is-live');
      window.__lab = {
        ready: true,
        mode: 'webgl',
        drawCalls: renderer.info.render.calls,
        get palette() {
          return state.palette;
        },
        get speed() {
          return state.speed;
        },
        get warp() {
          return state.warp;
        },
        get grain() {
          return state.grain;
        },
        setPalette: applyPalette,
        setSpeed: (v) => {
          state.speed = v;
        },
        setWarp: (v) => {
          state.warp = v;
        },
      };
    }
  };
  render();

  function applyPalette(name) {
    const p = PALETTES[name];
    if (!p) return;
    state.palette = name;
    uniforms.uA.value.set(p.a);
    uniforms.uB.value.set(p.b);
    uniforms.uC.value.set(p.c);
    $$('.lab-pill').forEach((btn) => {
      const on = btn.dataset.palette === name;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    updateSnippet();
  }

  // controls
  $$('.lab-pill').forEach((btn) => btn.addEventListener('click', () => applyPalette(btn.dataset.palette)));

  const speed = $('#labSpeed');
  const warp = $('#labWarp');
  speed && speed.addEventListener('input', () => {
    state.speed = Number(speed.value);
    $('#speedOut').textContent = `${state.speed.toFixed(1)}×`;
    updateSnippet();
  });
  warp && warp.addEventListener('input', () => {
    state.warp = Number(warp.value);
    $('#warpOut').textContent = state.warp.toFixed(1);
    updateSnippet();
  });

  const grainBtn = $('#grainBtn');
  grainBtn &&
    grainBtn.addEventListener('click', () => {
      state.grain = !state.grain;
      uniforms.uGrain.value = state.grain ? 1 : 0;
      grainBtn.textContent = state.grain ? 'Grain on' : 'Grain off';
      grainBtn.setAttribute('aria-pressed', state.grain ? 'true' : 'false');
    });

  $('#resetBtn') &&
    $('#resetBtn').addEventListener('click', () => {
      state.speed = 1;
      state.warp = 1;
      state.grain = true;
      if (speed) speed.value = '1';
      if (warp) warp.value = '1';
      $('#speedOut').textContent = '1.0×';
      $('#warpOut').textContent = '1.0';
      uniforms.uGrain.value = 1;
      grainBtn.textContent = 'Grain on';
      applyPalette('solstice');
    });

  $('#copyBtn') &&
    $('#copyBtn').addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const text = cssForPalette();
      btn.textContent = 'Copied';
      btn.classList.add('is-copied');
      setTimeout(() => {
        btn.textContent = 'Copy CSS';
        btn.classList.remove('is-copied');
      }, 1600);
      try {
        await Promise.race([
          navigator.clipboard.writeText(text),
          new Promise((_, reject) => setTimeout(() => reject(new Error('clipboard timeout')), 700)),
        ]);
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
        } catch (e2) {}
        ta.remove();
      }
    });

  window.__setLabPalette = applyPalette;
  updateSnippet();
}

function cssForPalette() {
  const p = PALETTES[state.palette];
  return `.solstice-field {
  background:
    radial-gradient(circle at 30% 25%, ${p.a}, transparent 55%),
    radial-gradient(circle at 75% 70%, ${p.b}, transparent 50%),
    ${p.c};
  animation: drift ${(18 / Math.max(state.speed, 0.2)).toFixed(1)}s ease-in-out infinite;
  filter: blur(${(state.warp * 26).toFixed(0)}px) saturate(1.1);
}`;
}

function updateSnippet() {
  const snippet = document.getElementById('labSnippet');
  if (snippet) snippet.textContent = cssForPalette();
}

/* ---------------- motion curves ---------------- */

const CURVES = {
  snap: 'cubic-bezier(.7, 0, .2, 1)',
  smooth: 'cubic-bezier(.45, 0, .15, 1)',
  float: 'cubic-bezier(.22, 1, .36, 1)',
};

(function motion() {
  const demo = document.getElementById('motionDemo');
  if (!demo) return;
  const tracks = $$('.motion-track', demo);
  const replay = document.getElementById('replayBtn');
  const speed = document.getElementById('motionSpeed');
  const speedOut = document.getElementById('motionSpeedOut');
  const chips = $$('[data-curve]');
  let curve = 'snap';
  let duration = 900;
  let timer = null;

  const travel = () => {
    tracks.forEach((track) => {
      const ball = track.querySelector('.ball');
      if (!ball) return;
      const w = track.clientWidth;
      track.style.setProperty('--travel', `${Math.max(0, w - 30)}px`);
    });
  };

  const run = () => {
    tracks.forEach((t) => t.classList.remove('is-run'));
    // force reflow so the class re-add restarts the transition
    void demo.offsetWidth;
    requestAnimationFrame(() => tracks.forEach((t) => t.classList.add('is-run')));
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      tracks.forEach((t) => t.classList.remove('is-run'));
    }, duration + 120);
  };

  const apply = () => {
    demo.style.setProperty('--dur', `${duration}ms`);
    demo.style.setProperty('--curve', CURVES[curve]);
    if (speedOut) speedOut.textContent = `${duration} ms`;
    const labels = demo.querySelectorAll('.motion-labels span');
    if (labels[1]) labels[1].textContent = `${duration} ms`;
    travel();
    run();
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      curve = chip.dataset.curve;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      apply();
    });
  });

  speed && speed.addEventListener('input', () => {
    duration = Number(speed.value);
    apply();
  });

  replay && replay.addEventListener('click', run);
  window.addEventListener('resize', travel);
  if (reduceMotion) {
    tracks.forEach((t) => t.classList.add('is-run'));
  } else {
    travel();
    run();
  }
})();

bootShader();

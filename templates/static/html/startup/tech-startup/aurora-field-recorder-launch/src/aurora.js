/* Aether Labs — aurora field
   A pointer-reactive fluid aurora drawn on WebGL, with a canvas-2d fallback. */

const canvas = document.getElementById('aurora');

if (canvas) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = {
    mode: 'none',
    frames: 0,
    pointer: { x: 0.66, y: 0.36 },
    target: { x: 0.66, y: 0.36 },
    started: false,
    paused: false,
    error: null,
  };
  window.AETHER = window.AETHER || {};
  window.AETHER.aurora = state;

  const RENDER_SCALE = 0.72;
  const FPS = 30;

  const start = () => {
    try {
      startWebGL();
    } catch (err) {
      state.error = String(err && err.message ? err.message : err);
      try { start2D(); } catch (err2) { state.mode = 'none'; }
    }
    state.started = true;
  };

  function sizeCanvas() {
    const w = Math.max(320, Math.round(window.innerWidth * RENDER_SCALE));
    const h = Math.max(320, Math.round(window.innerHeight * RENDER_SCALE));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    return { w, h };
  }

  /* ---------------- pointer ---------------- */
  const onPointer = (e) => {
    const x = Math.min(1, Math.max(0, e.clientX / window.innerWidth));
    const y = 1 - Math.min(1, Math.max(0, e.clientY / window.innerHeight));
    state.target.x = x;
    state.target.y = y;
  };

  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) onPointer(e.touches[0]);
  }, { passive: true });

  /* ---------------- WebGL ---------------- */
  function startWebGL() {
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    });
    if (!gl) throw new Error('webgl unavailable');

    const vert = `
      attribute vec2 aPos;
      void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
    `;

    const frag = `
      precision highp float;
      uniform vec2 uRes;
      uniform float uTime;
      uniform vec2 uPointer;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.55;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.03 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / uRes;
        float aspect = uRes.x / uRes.y;
        vec2 p = uv * 2.0 - 1.0;
        p.x *= aspect;

        vec2 ptr = uPointer * 2.0 - 1.0;
        ptr.x *= aspect;

        float t = uTime * 0.055;

        vec2 q = p * 1.35;
        float n1 = fbm(q + vec2(t * 1.2, -t * 0.8));

        vec2 warp = vec2(
          fbm(q + vec2(3.1, 1.7) + n1 * 1.6 + t),
          fbm(q + vec2(8.3, 2.8) - n1 * 1.3 - t * 0.9)
        );

        float n2 = fbm(q + warp * 1.9 + vec2(0.0, -t * 0.5));
        float n3 = fbm(q * 1.7 + warp * 2.6 + t * 0.6);

        float d = distance(p, ptr * 0.92);
        float glow = exp(-d * d * 1.35);

        vec3 mint = vec3(0.46, 0.96, 0.80);
        vec3 violet = vec3(0.62, 0.53, 1.0);
        vec3 rose = vec3(1.0, 0.58, 0.70);

        vec3 col = vec3(0.022, 0.026, 0.050);
        col += mint * smoothstep(0.40, 1.02, n2) * (0.50 + 0.62 * glow) * 0.92;
        col += violet * smoothstep(0.34, 0.98, n3) * 0.80;
        col += rose * smoothstep(0.54, 1.08, n2 * n3 * 1.5) * 0.46;

        float band = sin(p.y * 3.1 + warp.x * 2.6 + t * 2.2) * 0.5 + 0.5;
        col += violet * pow(band, 7.0) * 0.20;

        col += mint * glow * 0.14 + violet * glow * 0.15;

        float vig = smoothstep(1.9, 0.28, length(p * vec2(0.78, 1.0)));
        col *= mix(0.55, 1.0, vig);

        col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.022;
        col = pow(max(col, 0.0), vec3(0.94));

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(sh);
        gl.deleteShader(sh);
        throw new Error('shader: ' + log);
      }
      return sh;
    };

    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vert));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error('link: ' + gl.getProgramInfoLog(program));
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'uRes');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uPointer = gl.getUniformLocation(program, 'uPointer');

    state.mode = 'webgl';

    let { w, h } = sizeCanvas();
    gl.viewport(0, 0, w, h);

    const resize = () => {
      // A fresh viewport keeps SwiftShader from stretching a stale buffer.
      ({ w, h } = sizeCanvas());
      gl.viewport(0, 0, w, h);
      if (reduce) draw(2.4);
    };

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    });

    let time = 0;
    let last = 0;

    const draw = (forced) => {
      if (typeof forced === 'number') time = forced;
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uTime, time);
      gl.uniform2f(uPointer, state.pointer.x, state.pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      state.frames += 1;
    };

    const loop = (now) => {
      if (state.paused) {
        requestAnimationFrame(loop);
        return;
      }
      if (now - last >= 1000 / FPS) {
        last = now;
        time += 1 / FPS;
        state.pointer.x += (state.target.x - state.pointer.x) * 0.045;
        state.pointer.y += (state.target.y - state.pointer.y) * 0.045;
        draw();
      }
      requestAnimationFrame(loop);
    };

    if (reduce) {
      draw(2.4);
    } else {
      requestAnimationFrame(loop);
    }

    document.addEventListener('visibilitychange', () => {
      state.paused = document.hidden;
    });
  }

  /* ---------------- 2D fallback ---------------- */
  function start2D() {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2d unavailable');
    state.mode = '2d';

    const { w, h } = sizeCanvas();
    let time = 0;

    const blobs = [
      { c: 'rgba(123,247,207,', x: 0.28, y: 0.62, r: 0.55, a: 0.5, s: 0.7 },
      { c: 'rgba(165,139,255,', x: 0.72, y: 0.34, r: 0.62, a: 0.55, s: 1.1 },
      { c: 'rgba(255,154,184,', x: 0.52, y: 0.78, r: 0.42, a: 0.28, s: 1.5 },
    ];

    const frame = (forced) => {
      const t = typeof forced === 'number' ? forced : time;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#05060a';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      blobs.forEach((b, i) => {
        const px = (b.x + Math.sin(t * 0.22 * b.s + i) * 0.06 + (state.pointer.x - 0.5) * 0.16) * w;
        const py = (1 - (b.y + Math.cos(t * 0.18 * b.s + i) * 0.06 + (1 - state.pointer.y - 0.5) * 0.16)) * h;
        const r = b.r * Math.max(w, h);
        const g = ctx.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, b.c + (b.a * 0.85) + ')');
        g.addColorStop(0.55, b.c + (b.a * 0.22) + ')');
        g.addColorStop(1, b.c + '0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });

      ctx.globalCompositeOperation = 'source-over';
      const vig = ctx.createRadialGradient(w * 0.55, h * 0.45, Math.min(w, h) * 0.12, w * 0.55, h * 0.45, Math.max(w, h) * 0.78);
      vig.addColorStop(0, 'rgba(5,6,10,0)');
      vig.addColorStop(1, 'rgba(5,6,10,0.9)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
      state.frames += 1;
    };

    if (reduce) {
      frame(2.4);
      return;
    }

    let last = 0;
    const loop = (now) => {
      if (!state.paused && now - last >= 1000 / FPS) {
        last = now;
        time += 1 / FPS;
        frame();
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    document.addEventListener('visibilitychange', () => {
      state.paused = document.hidden;
    });

    window.addEventListener('resize', () => {
      sizeCanvas();
      frame();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
}

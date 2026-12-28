import { useEffect, useRef, useState } from 'react';
import type { MutableRefObject } from 'react';

export interface StageSignals {
  /** Hero scroll progress, 0 at rest → 1 when the sticky stage releases. */
  p: number;
  /** Pointer position, −1 → 1 across the viewport. */
  mx: number;
  my: number;
}

interface Props {
  signals: MutableRefObject<StageSignals>;
  reduced: boolean;
}

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

/* One full-screen pass: a gel-lit studio cyclorama with a seam glow, drifting
   window slats, a scroll-driven light sweep, floor bounce, vignette and grain.
   Colours follow the Midnight Studio palette (tangerine #FF6A3D, cobalt #5B7BFF). */
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uProgress;
uniform vec2 uPointer;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = (uv - vec2(0.5)) * vec2(aspect, 1.0);
  float prog = clamp(uProgress, 0.0, 1.0);
  vec2 ptr = uPointer;

  // Cyclorama seam: wall above, floor below (uv.y measured from the bottom).
  float horizon = 0.36;
  float wallMask = smoothstep(horizon - 0.05, horizon + 0.12, uv.y);

  vec3 cWallTop = vec3(0.016, 0.020, 0.045);
  vec3 cWallLow = vec3(0.072, 0.088, 0.176);
  vec3 cFloor   = vec3(0.016, 0.018, 0.038);
  vec3 col = mix(cFloor, mix(cWallLow, cWallTop, smoothstep(horizon, 0.95, uv.y)), wallMask);

  // Gel lights: tangerine from the left, cobalt from the right.
  vec2 g1 = vec2(-0.58 + 0.30 * prog + 0.05 * ptr.x, 0.14 + 0.05 * sin(uTime * 0.15) - 0.03 * prog);
  vec2 g2 = vec2( 0.62 - 0.26 * prog + 0.04 * ptr.x, 0.56 + 0.04 * cos(uTime * 0.12) + 0.03 * prog);
  float d1 = length((p - g1) * vec2(0.58, 1.0));
  float d2 = length((p - g2) * vec2(0.72, 1.0));
  float glow1 = exp(-d1 * 1.85) * (0.85 + 0.45 * prog);
  float glow2 = exp(-d2 * 1.95) * (0.80 + 0.34 * (1.0 - prog));
  col += vec3(1.00, 0.38, 0.18) * glow1 * 0.86;
  col += vec3(0.30, 0.44, 1.00) * glow2 * 0.50;

  // A broad light sweep crossing the wall as the visitor scrolls.
  float sweepCoord = dot(p, normalize(vec2(1.0, 0.38)));
  float sweep = exp(-pow((sweepCoord - mix(-1.5, 1.5, prog)) * 2.1, 2.0));
  col += vec3(1.00, 0.72, 0.55) * sweep * 0.12 * wallMask;

  // Architectural light slats (window blinds) drifting with scroll.
  float ang = -0.34 + 0.26 * prog;
  vec2 sdir = vec2(cos(ang), sin(ang));
  float sc = dot(p, sdir) * 5.6 + prog * 1.9 + ptr.x * 0.22;
  float stripe = smoothstep(0.70, 0.95, 0.5 + 0.5 * sin(sc * 6.28318));
  float envX = smoothstep(-0.85, 0.25, p.x - 0.18 + 0.5 * prog);
  float envY = smoothstep(horizon + 0.02, horizon + 0.30, uv.y) * (1.0 - 0.7 * smoothstep(0.78, 1.05, uv.y));
  col += vec3(1.00, 0.64, 0.46) * stripe * envX * envY * 0.10 * wallMask;

  // Cooler slats from the right side (cobalt gel through the same blinds).
  float sc2 = dot(p, vec2(cos(-0.18), sin(-0.18))) * 7.4 - prog * 1.4 + ptr.y * 0.15;
  float stripe2 = smoothstep(0.80, 0.97, 0.5 + 0.5 * sin(sc2 * 6.28318));
  float env2 = smoothstep(0.05, 0.75, p.x) * smoothstep(horizon + 0.15, horizon + 0.55, uv.y) * wallMask;
  col += vec3(0.42, 0.54, 1.00) * stripe2 * env2 * 0.05;

  // Infinity-cove seam glow.
  float seam = exp(-abs(uv.y - horizon) * 46.0);
  col += vec3(0.55, 0.62, 0.95) * seam * 0.13;

  // Floor bounce from the gels.
  float floorMask = 1.0 - wallMask;
  float bounce1 = exp(-length((p - vec2(g1.x * 0.7, horizon - 0.16)) * vec2(0.7, 2.4)) * 2.4);
  float bounce2 = exp(-length((p - vec2(g2.x * 0.8, horizon - 0.20)) * vec2(0.8, 2.6)) * 2.2);
  col += vec3(1.00, 0.42, 0.22) * bounce1 * floorMask * 0.28;
  col += vec3(0.34, 0.48, 1.00) * bounce2 * floorMask * 0.24;

  // Vignette + film grain.
  float vig = smoothstep(1.35, 0.30, length((uv - 0.5) * vec2(aspect * 0.78, 1.0)));
  col *= mix(0.52, 1.0, vig);
  float grain = hash21(gl_FragCoord.xy + fract(uTime) * 131.0) - 0.5;
  col += grain * 0.03;

  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function StudioBackdrop({ signals, reduced }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [glReady, setGlReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl =
        (canvas.getContext('webgl', {
          antialias: false,
          alpha: false,
          depth: false,
          stencil: false,
          preserveDrawingBuffer: true,
          powerPreference: 'high-performance'
        }) as WebGLRenderingContext | null) ||
        (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    } catch {
      gl = null;
    }
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    // Full-screen triangle pair.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'uRes');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uProgress = gl.getUniformLocation(program, 'uProgress');
    const uPointer = gl.getUniformLocation(program, 'uPointer');

    // Adaptive resolution: if the GPU (or a software rasteriser) cannot hold a
    // steady frame rate, step the internal resolution down before dropping frames.
    let quality = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const cw = Math.max(1, Math.round(rect.width || window.innerWidth));
      const ch = Math.max(1, Math.round(rect.height || window.innerHeight));
      let dpr = Math.min(window.devicePixelRatio || 1, 1.5) * quality;
      // Keep the fill-rate sane on very large displays.
      const maxPixels = 2_700_000;
      if (cw * ch * dpr * dpr > maxPixels) dpr = Math.sqrt(maxPixels / (cw * ch));
      const w = Math.max(1, Math.round(cw * dpr));
      const h = Math.max(1, Math.round(ch * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      canvas.dataset.quality = quality.toFixed(2);
      gl!.viewport(0, 0, canvas.width, canvas.height);
      gl!.uniform2f(uRes, canvas.width, canvas.height);
    };

    const draw = (time: number, p: number, mx: number, my: number) => {
      gl!.uniform1f(uTime, time);
      gl!.uniform1f(uProgress, p);
      gl!.uniform2f(uPointer, mx, my);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    };

    resize();
    setGlReady(true);
    canvas.dataset.gl = 'ok';

    // Static frame for visitors who prefer reduced motion.
    if (reduced) {
      gl.clearColor(0.027, 0.035, 0.07, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      draw(2.0, 0.2, 0, 0);
      window.addEventListener('resize', resize);
      window.addEventListener('resize', handleReducedResize);
      function handleReducedResize() {
        draw(2.0, 0.2, 0, 0);
      }
      return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('resize', handleReducedResize);
      };
    }

    let raf = 0;
    let last = performance.now();
    let time = 0;
    let sp = signals.current.p;
    let smx = signals.current.mx;
    let smy = signals.current.my;
    let visible = true;
    let frames = 0;
    let windowStart = last;

    const tick = (now: number) => {
      raf = window.requestAnimationFrame(tick);
      const rawDt = (now - last) / 1000;
      const dt = Math.min(0.1, Math.max(0, rawDt));
      last = now;
      if (!visible) {
        windowStart = now;
        frames = 0;
        return;
      }
      time += dt;
      const sig = signals.current;
      sp += (sig.p - sp) * (1 - Math.pow(0.0015, dt));
      smx += (sig.mx - smx) * (1 - Math.pow(0.02, dt));
      smy += (sig.my - smy) * (1 - Math.pow(0.02, dt));
      draw(time, sp, smx, smy);

      // Frame-rate guard: after a one-second window below 24 fps, render smaller.
      frames += 1;
      if (now - windowStart >= 1000) {
        const fps = (frames * 1000) / (now - windowStart);
        if (fps < 24 && quality > 0.42) {
          quality = Math.max(0.4, quality * 0.7);
          resize();
        }
        frames = 0;
        windowStart = now;
      }
    };
    raf = window.requestAnimationFrame(tick);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '80px' }
    );
    io.observe(canvas);

    const onResize = () => {
      resize();
      draw(time, sp, smx, smy);
    };
    const onLost = (event: Event) => {
      event.preventDefault();
      canvas.dataset.gl = 'lost';
    };
    window.addEventListener('resize', onResize);
    canvas.addEventListener('webglcontextlost', onLost);

    return () => {
      window.cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onLost);
    };
  }, [reduced, signals]);

  return (
    <>
      <div className="stage-fallback" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className="stage-canvas"
        data-gl={glReady ? 'ok' : 'pending'}
        aria-hidden="true"
      />
    </>
  );
}

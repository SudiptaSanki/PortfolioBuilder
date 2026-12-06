/* Refract — code generation for the export drawer.
   Three deliverables, all derived from the same live state:
     vanilla  → a dependency-free WebGL module
     css      → a layered CSS mesh-gradient fallback
     html     → a complete self-contained page */

import { fragmentFor } from './shaders.js';

const num = (v) => (Math.round(v * 1000) / 1000).toString();

function seedOf(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) / 4294967295;
}

function rgba(hex, a) {
  const h = hex.replace('#', '');
  const n = parseInt(h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

export function vanillaJS(state, shader) {
  const frag = fragmentFor(shader);
  return `/* ${shader.name} — exported from Refract
   Vanilla WebGL, no dependencies. Attach to any <canvas id="shader">.
   Uniforms are wired to the values you exported; drop the keyframes to bake it. */

const canvas = document.getElementById('shader');
const gl = canvas.getContext('webgl', { antialias: false, depth: false, alpha: false });
if (!gl) throw new Error('WebGL is not available');

const VERT = \`attribute vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }\`;

const FRAG = \`${frag}\`;

function compile(type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

const program = gl.createProgram();
gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
gl.linkProgram(program);
if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
gl.useProgram(program);

const buffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
const aPos = gl.getAttribLocation(program, 'aPos');
gl.enableVertexAttribArray(aPos);
gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

const u = {};
for (const name of ['uRes', 'uTime', 'uScale', 'uWarp', 'uAngle', 'uGrain', 'uC0', 'uC1', 'uC2', 'uC3']) {
  u[name] = gl.getUniformLocation(program, name);
}

const PALETTE = ${JSON.stringify(state.colors, null, 2)};
const COLORS = PALETTE.map((hex) => {
  const n = parseInt(hex.replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
});

/* tweak these four numbers to taste */
const params = {
  speed: ${num(state.speed)},
  scale: ${num(state.scale)},
  warp: ${num(state.warp)},
  angle: ${num(state.angle)},
  grain: ${num(state.grain)}
};

let time = 0;
let last = 0;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.floor(canvas.clientWidth * dpr);
  const h = Math.floor(canvas.clientHeight * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
  }
}

function frame(now) {
  const dt = last ? Math.min(80, now - last) : 16.6;
  last = now;
  time += (dt / 1000) * params.speed;
  resize();
  gl.uniform2f(u.uRes, canvas.width, canvas.height);
  gl.uniform1f(u.uTime, time);
  gl.uniform1f(u.uScale, params.scale);
  gl.uniform1f(u.uWarp, params.warp);
  gl.uniform1f(u.uAngle, params.angle);
  gl.uniform1f(u.uGrain, params.grain);
  gl.uniform3fv(u.uC0, COLORS[0]);
  gl.uniform3fv(u.uC1, COLORS[1]);
  gl.uniform3fv(u.uC2, COLORS[2]);
  gl.uniform3fv(u.uC3, COLORS[3]);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  requestAnimationFrame(frame);
}

resize();
requestAnimationFrame(frame);
`;
}

export function cssMesh(state, shader) {
  const [c0, c1, c2, c3] = state.colors;
  const s = seedOf(shader.id);
  const pos = [
    [14 + s * 12, 20 + s * 10],
    [80 - s * 14, 16 + s * 8],
    [70 + s * 10, 82 - s * 12],
    [22 - s * 8, 86 - s * 8]
  ];
  const drift = Math.round(22 + s * 14);
  return `/* ${shader.name} — CSS mesh fallback, exported from Refract.
   Layered radial gradients animate against each other behind a blur, so it
   degrades anywhere WebGL is unavailable. It is an approximation of the shader,
   not a pixel match: the colour story is preserved, the noise is not. */

.mesh-gradient {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: ${c0};
}

.mesh-gradient::before,
.mesh-gradient::after {
  content: "";
  position: absolute;
  inset: -30%;
  pointer-events: none;
  background-repeat: no-repeat;
  filter: blur(48px) saturate(130%);
  mix-blend-mode: screen;
  will-change: transform;
}

.mesh-gradient::before {
  background-image:
    radial-gradient(42% 46% at ${pos[0][0].toFixed(1)}% ${pos[0][1].toFixed(1)}%, ${rgba(c1, 0.95)} 0%, ${rgba(c1, 0)} 68%),
    radial-gradient(46% 50% at ${pos[1][0].toFixed(1)}% ${pos[1][1].toFixed(1)}%, ${rgba(c2, 0.9)} 0%, ${rgba(c2, 0)} 64%);
  animation: mesh-a ${drift}s ease-in-out infinite alternate;
}

.mesh-gradient::after {
  background-image:
    radial-gradient(50% 54% at ${pos[2][0].toFixed(1)}% ${pos[2][1].toFixed(1)}%, ${rgba(c3, 0.85)} 0%, ${rgba(c3, 0)} 60%),
    radial-gradient(44% 48% at ${pos[3][0].toFixed(1)}% ${pos[3][1].toFixed(1)}%, ${rgba(c1, 0.75)} 0%, ${rgba(c1, 0)} 66%);
  animation: mesh-b ${drift + 8}s ease-in-out infinite alternate;
  opacity: 0.85;
}

@keyframes mesh-a {
  from { transform: translate3d(-4%, -3%, 0) scale(1.04); }
  to   { transform: translate3d(5%, 4%, 0) scale(1.16); }
}

@keyframes mesh-b {
  from { transform: translate3d(4%, 3%, 0) scale(1.12); }
  to   { transform: translate3d(-5%, -4%, 0) scale(1.02); }
}

@media (prefers-reduced-motion: reduce) {
  .mesh-gradient::before,
  .mesh-gradient::after { animation: none; }
}
`;
}

export function fullHTML(state, shader) {
  const js = vanillaJS(state, shader);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${shader.name} — Refract export</title>
<style>
  html, body { height: 100%; margin: 0; background: #000; }
  #shader { display: block; width: 100%; height: 100%; }
</style>
</head>
<body>
<canvas id="shader"></canvas>
<script>
${js}
</script>
</body>
</html>
`;
}

export function exportSet(state, shader) {
  return {
    vanilla: vanillaJS(state, shader),
    css: cssMesh(state, shader),
    html: fullHTML(state, shader)
  };
}

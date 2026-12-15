import { F, R, EZ, DR } from "../core/engine.js";

/* ===================== SHADERS & CANVAS MOTION =====================
   Twelve procedural backdrops. Six are real GLSL fragment shaders on
   WebGL (with a 2D painter as the fallback when no context is given),
   six are hand-written 2D canvas painters. Every piece reads the
   accent from its own --accent token, pauses its loop while offscreen
   (IntersectionObserver), and caps DPR at 1.5 so a page of 24 cards
   stays smooth.
   ==================================================================== */

const SH_INK = "#17191f", SH_SURF = "#fffdf6", SH_LINE = "#e8dcc3", SH_MUTED = "#6b6355";

function shBox(v, extra) {
  return "position:relative;width:100%;max-width:520px;aspect-ratio:16/10;overflow:hidden;" +
    "border-radius:" + R(v) + ";border:1px solid " + SH_LINE + ";background:" + SH_INK + ";" +
    "font-family:\"Inter\",system-ui,sans-serif;" + (extra || "");
}
function shLabel(v, text) {
  return `<span class="${v.c}-tag">${text}</span>`;
}

/* Shared canvas bootstrap, emitted as the piece's wiring source.
   `glsl` is a fragment-shader main() body, `paint2d` a fallback painter
   body that receives (ctx, w, h, t, accent). */
function shWire(v, glsl, paint2d) {
  var frag = glsl ? `
precision highp float;
uniform vec2 u_res; uniform float u_time; uniform vec3 u_accent; uniform vec2 u_mouse;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a * noise(p); p *= 2.02; a *= 0.5; } return s; }
void main(){ vec2 uv = gl_FragCoord.xy / u_res; float t = u_time; vec3 a = u_accent; vec3 col = vec3(0.0);
${glsl}
gl_FragColor = vec4(col, 1.0);
}` : "";
  return `var box = root.querySelector(".${v.c}");
var cv = box.querySelector("canvas");
if (!cv) return;
var DPR = Math.min(window.devicePixelRatio || 1, 1.5);
var W = 2, H = 2, raf = 0, live = true, gl = null, prog = null, uRes = null, uTime = null, uAcc = null, uMouse = null;
var mouse = [0.5, 0.5], elapsed = 0, lastNow = (window.performance || Date).now();
function accent() {
  var s = (getComputedStyle(root).getPropertyValue("--accent") || getComputedStyle(document.documentElement).getPropertyValue("--accent") || "").trim();
  var rm = /^rgb\\(\\s*(\\d+),\\s*(\\d+),\\s*(\\d+)/i.exec(s);
  if (rm) return [+rm[1]/255, +rm[2]/255, +rm[3]/255];
  var h = s.replace("#", "");
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  if (!/^[0-9a-f]{6}$/i.test(h)) h = "1d4ed8";
  return [parseInt(h.slice(0,2),16)/255, parseInt(h.slice(2,4),16)/255, parseInt(h.slice(4,6),16)/255];
}
function speedFactor() {
  var f = parseFloat(getComputedStyle(root).getPropertyValue("--speed-factor"));
  return isFinite(f) && f > 0 ? f : 1;
}
function size() {
  var r = box.getBoundingClientRect();
  W = Math.max(2, Math.round((r.width || 320) * DPR));
  H = Math.max(2, Math.round((r.height || 200) * DPR));
  cv.width = W; cv.height = H;
  if (gl) gl.viewport(0, 0, W, H);
  if (uRes) gl.uniform2f(uRes, W, H);
}
function sh(type, src) {
  var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn("shader", gl.getShaderInfoLog(s)); return null; }
  return s;
}
function boot() {
  try { gl = cv.getContext("webgl", { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: false }); } catch (e) { gl = null; }
  if (!gl) return false;
  var vs = sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}");
  var fs = sh(gl.FRAGMENT_SHADER, ${JSON.stringify(frag)});
  if (!vs || !fs) return false;
  prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
  gl.useProgram(prog);
  var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  uRes = gl.getUniformLocation(prog, "u_res");
  uTime = gl.getUniformLocation(prog, "u_time");
  uAcc = gl.getUniformLocation(prog, "u_accent");
  uMouse = gl.getUniformLocation(prog, "u_mouse");
  return true;
}
var ok = boot();
var ctx = null;
if (!ok) {
  var fresh = cv.cloneNode(false);
  cv.parentNode.replaceChild(fresh, cv);
  cv = fresh;
  ctx = cv.getContext("2d");
}
${paint2d ? 'function paint(ctx, w, h, t, a) {' + paint2d + '}' : 'function paint() {}'}
function frame() {
  var now = (window.performance || Date).now();
  var dt = Math.min(0.1, Math.max(0, (now - lastNow) / 1000));
  lastNow = now;
  elapsed += dt * speedFactor();
  var t = elapsed;
  if (ok) {
    var a = accent();
    gl.uniform1f(uTime, t);
    gl.uniform3f(uAcc, a[0], a[1], a[2]);
    gl.uniform2f(uMouse, mouse[0], mouse[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  } else if (ctx) {
    paint(ctx, W, H, t, accent());
  }
}
function loop() {
  raf = 0;
  if (!live || !box.isConnected) return;
  frame();
  raf = window.requestAnimationFrame(loop);
}
var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
function start() {
  lastNow = (window.performance || Date).now();
  if (reduce) { size(); frame(); return; }
  if (!raf && live) { size(); raf = window.requestAnimationFrame(loop); }
}
function stop() { if (raf) { window.cancelAnimationFrame(raf); raf = 0; } }
root.addEventListener("pg:tune", function () { if (box.isConnected) frame(); });
box.addEventListener("pointermove", function (e) {
  var r = cv.getBoundingClientRect();
  mouse = [(e.clientX - r.left) / Math.max(1, r.width), 1 - (e.clientY - r.top) / Math.max(1, r.height)];
});
if (window.IntersectionObserver) {
  var io = new window.IntersectionObserver(function (es) {
    es.forEach(function (en) { live = en.isIntersecting; if (live) start(); else stop(); });
  }, { threshold: 0.05 });
  io.observe(box);
} else { start(); }
if (window.ResizeObserver) new window.ResizeObserver(function () { size(); }).observe(box);
size();
start();
box.addEventListener("click", function () { elapsed = 0; lastNow = (window.performance || Date).now(); start(); });`;
}

/* ---------- 1 · domain-warped liquid marble (GLSL) ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-marble", name: "Liquid marble shader", seed: 101,
  note: "Domain-warped fBm folds the accent through a slow liquid marble, drawn per pixel on the GPU.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "WebGL · fbm warp")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}
@media (prefers-reduced-motion:reduce){.${v.c}-tag{display:none}}`,
  wire: (v) => shWire(v,
    `vec2 q = vec2(fbm(uv * 3.0 + t * 0.12), fbm(uv * 3.0 + vec2(5.2, 1.3) - t * 0.1));
 vec2 r = vec2(fbm(uv * 4.0 + q * 2.4 + t * 0.08), fbm(uv * 4.0 - q * 2.1 + t * 0.06));
 float v1 = fbm(uv * 5.0 + r * 3.0);
 col = mix(vec3(0.035, 0.04, 0.055), a * 1.25, smoothstep(0.18, 0.86, v1));
 col += vec3(0.55, 0.45, 0.32) * pow(v1, 3.4) * 0.5;
 col *= 0.9 + 0.25 * noise(uv * 260.0);`,
    `var g = ctx.createLinearGradient(0, 0, w, h);
   g.addColorStop(0, "rgb(" + (a[0]*255|0) + "," + (a[1]*255|0) + "," + (a[2]*255|0) + ")");
   g.addColorStop(1, "#0b0f16");
   ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
   for (var i = 0; i < 26; i++) {
     ctx.beginPath();
     ctx.strokeStyle = "rgba(255,253,246," + (0.03 + 0.03 * Math.sin(t + i)) + ")";
     ctx.lineWidth = 2;
     for (var x = 0; x <= w; x += 8) {
       var y = h * 0.5 + Math.sin(x * 0.012 + t * 0.7 + i * 0.6) * h * 0.22 * Math.sin(i * 0.4 + 1);
       x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
     }
     ctx.stroke();
   }`)
});

/* ---------- 2 · aurora ribbons (GLSL) ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-aurora", name: "Aurora ribbon shader", seed: 102,
  note: "Three layered noise bands drift like aurora curtains over a cold night sky.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "WebGL · ribbons")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}`,
  wire: (v) => shWire(v,
    `col = vec3(0.02, 0.035, 0.06);
 float skyGlow = pow(1.0 - uv.y, 2.2) * 0.18;
 col += a * skyGlow;
 for (int i = 0; i < 3; i++) {
   float fi = float(i);
   float band = fbm(vec2(uv.x * (1.7 + fi * 0.9) + t * (0.07 + fi * 0.03), uv.y * 1.1 + fi * 7.0));
   float folds = 0.5 + 0.5 * sin(uv.x * (16.0 + fi * 7.0) + fbm(vec2(uv.x * 2.0, t * 0.25)) * 7.0 + t * 0.5);
   float curtain = smoothstep(0.40, 0.70, band) * (0.3 + 0.7 * folds) * (1.0 - smoothstep(0.2, 0.96, uv.y));
   vec3 tint = mix(a, vec3(0.32, 0.95, 0.72), 0.42 - fi * 0.12);
   col += tint * curtain * (1.7 - fi * 0.4);
 }
 vec2 g = floor(uv * 150.0);
 float star = step(0.994, hash(g)) * (0.45 + 0.55 * sin(t * 1.8 + hash(g + 3.0) * 6.28));
 col += vec3(star) * 0.7 * (1.0 - uv.y);
 col *= 1.12;`,
    `ctx.fillStyle = "#05080d"; ctx.fillRect(0, 0, w, h);
   for (var i = 0; i < 3; i++) {
     var g = ctx.createLinearGradient(0, 0, 0, h);
     var c = i === 0 ? a : [0.3, 0.9, 0.75];
     g.addColorStop(0, "rgba(" + (c[0]*255|0) + "," + (c[1]*255|0) + "," + (c[2]*255|0) + ",0.34)");
     g.addColorStop(1, "rgba(5,8,13,0)");
     ctx.fillStyle = g;
     ctx.beginPath(); ctx.moveTo(0, 0);
     for (var x = 0; x <= w; x += 10) {
       var y = h * (0.3 + 0.22 * Math.sin(x * 0.006 + t * 0.5 + i * 1.7));
       ctx.lineTo(x, y);
     }
     ctx.lineTo(w, 0); ctx.closePath(); ctx.fill();
   }`)
});

/* ---------- 3 · voronoi caustics (GLSL) ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-voronoi", name: "Voronoi caustic shader", seed: 103,
  note: "Cellular distance fields ripple like light through shallow water, tinted by the accent.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "WebGL · cells")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}`,
  wire: (v) => shWire(v,
    `vec2 p = uv * 6.0 + vec2(t * 0.12, t * 0.09);
 vec2 g = floor(p), f = fract(p);
 float d1 = 8.0, d2 = 8.0;
 for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
   vec2 o = vec2(float(x), float(y));
   vec2 pt = o + vec2(hash(g + o), hash(g + o + 19.7)) - f;
   float d = length(pt);
   if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
 }
 float edge = smoothstep(0.0, 0.16, d2 - d1);
 float caus = pow(1.0 - d1, 5.0);
 col = mix(vec3(0.02, 0.03, 0.05), a * 1.3, caus * 0.9) + vec3(0.9) * pow(caus, 7.0) * 0.7;
 col *= 0.55 + 0.45 * edge;`,
    `ctx.fillStyle = "#05080d"; ctx.fillRect(0, 0, w, h);
   var n = 42, pts = [];
   for (var i = 0; i < n; i++) {
     var s = i * 97.13;
     pts.push([ (Math.sin(s) * 0.5 + 0.5) * w, (Math.cos(s * 1.7) * 0.5 + 0.5) * h ]);
   }
   for (var k = 0; k < n; k++) {
     var px = pts[k][0] + Math.sin(t * 0.4 + k) * 18, py = pts[k][1] + Math.cos(t * 0.33 + k) * 14;
     var g2 = ctx.createRadialGradient(px, py, 0, px, py, 90);
     g2.addColorStop(0, "rgba(" + (a[0]*255|0) + "," + (a[1]*255|0) + "," + (a[2]*255|0) + ",0.20)");
     g2.addColorStop(1, "rgba(5,8,13,0)");
     ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(px, py, 90, 0, 6.2832); ctx.fill();
   }`)
});

/* ---------- 4 · plasma interference (GLSL) ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-plasma", name: "Plasma interference", seed: 104,
  note: "Six interfering sine fields beat against each other in a slow chromatic plasma.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "WebGL · plasma")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}`,
  wire: (v) => shWire(v,
    `vec2 p = (uv - 0.5) * vec2(2.4, 1.6);
 float v1 = sin(p.x * 3.1 + t * 0.9) + sin(p.y * 2.7 - t * 0.7) + sin((p.x + p.y) * 2.1 + t * 0.5);
 float v2 = sin(p.x * 1.7 - t * 0.4) + cos(p.y * 3.3 + t * 0.6);
 float k = 0.5 + 0.5 * sin(v1 + v2 * 1.7);
 col = mix(vec3(0.02, 0.025, 0.05), u_accent, k);
 col += vec3(0.9, 0.7, 0.4) * pow(k, 6.0) * 0.35;
 col *= 0.85 + 0.15 * sin(t * 0.6);`,
    `ctx.fillStyle = "#05070d"; ctx.fillRect(0, 0, w, h);
   for (var y = 0; y < h; y += 6) for (var x = 0; x < w; x += 6) {
     var v1 = Math.sin(x * 0.02 + t) + Math.sin(y * 0.017 - t * 0.8) + Math.sin((x + y) * 0.012 + t * 0.5);
     var k = 0.5 + 0.5 * Math.sin(v1 * 1.6);
     ctx.fillStyle = "rgba(" + (a[0]*255|0) + "," + (a[1]*255|0) + "," + (a[2]*255|0) + "," + (k * 0.42).toFixed(3) + ")";
     ctx.fillRect(x, y, 6, 6);
   }`)
});

/* ---------- 5 · kaleidoscope tunnel (GLSL) ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-kaleido", name: "Kaleidoscope tunnel", seed: 105,
  note: "Polar symmetry folds a noisy tunnel into six mirrored petals that breathe outward.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "WebGL · radial")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}`,
  wire: (v) => shWire(v,
    `vec2 p = (uv - 0.5) * vec2(u_res.x / u_res.y, 1.0);
 float r = length(p) + 0.001;
 float ang = atan(p.y, p.x);
 float seg = 6.28318 / 6.0;
 ang = abs(mod(ang + seg * 0.5, seg) - seg * 0.5);
 float z = 1.0 / r + t * 0.5;
 float folds = sin(ang * 6.0) * 0.5 + 0.5;
 float stars = smoothstep(0.72, 1.0, sin(z * 3.4 + folds * 4.0) * 0.5 + 0.5);
 col = mix(vec3(0.02, 0.02, 0.04), u_accent * 1.15, folds * smoothstep(1.4, 0.2, r));
 col += vec3(1.0) * stars * 0.55 * smoothstep(1.2, 0.1, r);
 col *= smoothstep(1.9, 0.2, r) + 0.25;`,
    `ctx.fillStyle = "#05070d"; ctx.fillRect(0, 0, w, h);
   var cx = w / 2, cy = h / 2;
   for (var i = 0; i < 46; i++) {
     var a0 = (i / 46) * Math.PI * 2 + t * 0.2;
     var rad = (0.2 + 0.8 * ((i * 37) % 100) / 100) * Math.min(w, h);
     var spin = rad * (0.8 + 0.2 * Math.sin(t + i));
     ctx.beginPath();
     ctx.arc(cx + Math.cos(a0) * spin * 0.5, cy + Math.sin(a0) * spin * 0.5, 3 + (i % 5), 0, 6.2832);
     ctx.fillStyle = "rgba(" + (a[0]*255|0) + "," + (a[1]*255|0) + "," + (a[2]*255|0) + ",0.5)";
     ctx.fill();
   }`)
});

/* ---------- 6 · iridescent oil slick (GLSL) ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-iridescent", name: "Iridescent oil slick", seed: 106,
  note: "A thin-film interference sweep pushes the accent through violet, teal and gold.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "WebGL · thin film")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}`,
  wire: (v) => shWire(v,
    `vec2 p = uv * vec2(u_res.x / u_res.y, 1.0) * 2.4;
 float n = fbm(p + vec2(t * 0.15, -t * 0.11));
 float n2 = fbm(p * 1.7 - vec2(t * 0.09, t * 0.13));
 float film = n * 1.4 + n2 * 0.8;
 vec3 iri = 0.5 + 0.5 * cos(6.28318 * (vec3(0.0, 0.33, 0.67) + film + t * 0.05));
 vec3 tint = mix(u_accent, iri, 0.72);
 col = tint * (0.42 + 0.5 * n2) + vec3(0.02);
 col *= smoothstep(0.0, 0.35, uv.y) * smoothstep(1.0, 0.65, uv.y) * 0.6 + 0.45;`,
    `ctx.fillStyle = "#05070d"; ctx.fillRect(0, 0, w, h);
   var g = ctx.createLinearGradient(0, 0, w, h);
   g.addColorStop(0, "rgb(" + (a[0]*255|0) + "," + (a[1]*255|0) + "," + (a[2]*255|0) + ")");
   g.addColorStop(0.45, "#6d28d9");
   g.addColorStop(0.75, "#0e7490");
   g.addColorStop(1, "#b45309");
   ctx.globalAlpha = 0.85; ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1;
   for (var i = 0; i < 18; i++) {
     ctx.beginPath();
     ctx.strokeStyle = "rgba(255,255,255,0.06)";
     for (var x = 0; x <= w; x += 12) {
       var y = h * 0.5 + Math.sin(x * 0.01 + t * 0.5 + i) * 40;
       x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
     }
     ctx.stroke();
   }`)
});

/* ---------- 7 · CRT phosphor scanlines (2D canvas) ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-crt", name: "CRT phosphor screen", seed: 107,
  note: "A phosphor grid and a rolling scanline sit over a vignette. Every pixel glows.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "Canvas 2D · CRT")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}`,
  wire: (v) => shWire(v, null,
    `ctx.fillStyle = "#04070a"; ctx.fillRect(0, 0, w, h);
   var r = (a[0]*255)|0, g = (a[1]*255)|0, b = (a[2]*255)|0;
   var step = Math.max(3, Math.round(w / 150));
   var y0 = (t * 60) % (step * 2);
   for (var y = -step * 2; y < h; y += step * 2) {
     ctx.fillStyle = "rgba(" + r + "," + g + "," + b + ",0.12)";
     ctx.fillRect(0, y + y0, w, 2);
   }
   ctx.fillStyle = "rgba(" + r + "," + g + "," + b + ",0.16)";
   ctx.fillRect(0, (t * 90) % h, w, 12);
   var vg = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.72);
   vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.75)");
   ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);`)
});

/* ---------- 8 · starfield warp ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-starfield", name: "Starfield warp", seed: 108,
  note: "Stars stream out of the vanishing point, accelerating as they reach the edges.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "Canvas 2D · warp")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}`,
  wire: (v) => shWire(v, null,
    `ctx.fillStyle = "#04060c"; ctx.fillRect(0, 0, w, h);
   var cx = w / 2, cy = h / 2;
   var r = (a[0]*255)|0, g = (a[1]*255)|0, b = (a[2]*255)|0;
   for (var i = 0; i < 190; i++) {
     var seed = i * 12.9898;
     var ang = (Math.sin(seed) * 0.5 + 0.5) * Math.PI * 2;
     var sp = 0.08 + ((Math.cos(seed) * 0.5 + 0.5) * 0.9);
     var d = ((t * sp * 0.55 + i * 0.017) % 1);
     var rad = Math.pow(d, 2.2) * Math.max(w, h) * 0.85;
     var px = cx + Math.cos(ang) * rad, py = cy + Math.sin(ang) * rad;
     var sz = 0.6 + d * 2.6;
     var al = Math.min(1, d * 1.6);
     ctx.fillStyle = "rgba(" + r + "," + g + "," + b + "," + al.toFixed(2) + ")";
     ctx.fillRect(px, py, sz, sz);
   }`)
});

/* ---------- 9 · halftone wave ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-halftone", name: "Halftone wave field", seed: 109,
  note: "A dot matrix swells and shrinks along a travelling wave, like print texture in motion.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "Canvas 2D · halftone")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}`,
  wire: (v) => shWire(v, null,
    `ctx.fillStyle = "#07090e"; ctx.fillRect(0, 0, w, h);
   var gap = Math.max(9, Math.round(w / 46));
   var r = (a[0]*255)|0, g = (a[1]*255)|0, b = (a[2]*255)|0;
   for (var y = gap / 2; y < h; y += gap) for (var x = gap / 2; x < w; x += gap) {
     var u = x / w, vv = y / h;
     var wave = Math.sin(u * 9 + t * 1.1) * Math.cos(vv * 7 - t * 0.8) * 0.5 + 0.5;
     var rad = gap * 0.46 * (0.12 + wave * 0.95);
     ctx.beginPath();
     ctx.arc(x, y, rad, 0, 6.2832);
     ctx.fillStyle = "rgba(" + r + "," + g + "," + b + "," + (0.18 + wave * 0.72).toFixed(3) + ")";
     ctx.fill();
   }`)
});

/* ---------- 10 · topographic contours ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-topo", name: "Topographic contours", seed: 110,
  note: "Slow contour lines ripple like a survey map redrawn every frame, accent on the ridgelines.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "Canvas 2D · contours")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}`,
  wire: (v) => shWire(v, null,
    `ctx.fillStyle = "#06090e"; ctx.fillRect(0, 0, w, h);
   var r = (a[0]*255)|0, g = (a[1]*255)|0, b = (a[2]*255)|0;
   var rows = 16;
   for (var i = 0; i < rows; i++) {
     ctx.beginPath();
     var base = (i + 0.5) / rows * h;
     for (var x = 0; x <= w; x += 6) {
       var u = x / w;
       var y = base + Math.sin(u * 7 + t * 0.7 + i * 0.55) * (h / rows) * 0.42
                    + Math.sin(u * 17 - t * 0.5 + i) * 4;
       x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
     }
     ctx.strokeStyle = "rgba(" + r + "," + g + "," + b + "," + (0.16 + (i % 3) * 0.12).toFixed(2) + ")";
     ctx.lineWidth = i % 4 === 0 ? 1.8 : 1;
     ctx.stroke();
   }`)
});

/* ---------- 11 · pointer ripple / gravity lens ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-ripple", name: "Pointer ripple lens", seed: 111,
  note: "Concentric rings follow the pointer and bend the glow like a lens over water.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "Canvas 2D · pointer")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}`,
  wire: (v) => shWire(v, null,
    `ctx.fillStyle = "#05080e"; ctx.fillRect(0, 0, w, h);
   var r = (a[0]*255)|0, g = (a[1]*255)|0, b = (a[2]*255)|0;
   var cx = mouse[0] * w, cy = (1 - mouse[1]) * h;
   var g0 = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.6);
   g0.addColorStop(0, "rgba(" + r + "," + g + "," + b + ",0.55)");
   g0.addColorStop(1, "rgba(5,8,14,0)");
   ctx.fillStyle = g0; ctx.fillRect(0, 0, w, h);
   for (var i = 0; i < 7; i++) {
     var rad = ((t * 0.35 + i * 0.12) % 1) * Math.max(w, h) * 0.7;
     ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 6.2832);
     ctx.strokeStyle = "rgba(" + r + "," + g + "," + b + "," + (0.55 * (1 - rad / (Math.max(w, h) * 0.75))).toFixed(3) + ")";
     ctx.lineWidth = 2; ctx.stroke();
   }`)
});

/* ---------- 12 · neon grid horizon ---------- */
F({
  cat: "Canvas & Shaders", slug: "sh-grid", name: "Neon grid horizon", seed: 112,
  note: "A perspective grid runs to a glowing horizon, with scan pulses travelling down the lines.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  ${shLabel(v, "Canvas 2D · horizon")}
</div>`,
  css: (v) => `.${v.c}{${shBox(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.72);padding:4px 8px;border-radius:999px;background:rgba(11,15,22,.44);backdrop-filter:blur(6px)}`,
  wire: (v) => shWire(v, null,
    `var hor = h * 0.46;
   var sky = ctx.createLinearGradient(0, 0, 0, hor);
   sky.addColorStop(0, "#05070e"); sky.addColorStop(1, "rgba(30,12,44,1)");
   ctx.fillStyle = sky; ctx.fillRect(0, 0, w, hor);
   var r = (a[0]*255)|0, g = (a[1]*255)|0, b = (a[2]*255)|0;
   var glow = ctx.createRadialGradient(w / 2, hor, 0, w / 2, hor, w * 0.55);
   glow.addColorStop(0, "rgba(" + r + "," + g + "," + b + ",0.55)");
   glow.addColorStop(1, "rgba(0,0,0,0)");
   ctx.fillStyle = glow; ctx.fillRect(0, hor - h * 0.2, w, h * 0.25);
   ctx.strokeStyle = "rgba(" + r + "," + g + "," + b + ",0.75)";
   ctx.lineWidth = 1.4;
   for (var i = -10; i <= 10; i++) {
     ctx.beginPath(); ctx.moveTo(w / 2 + i * 6, hor); ctx.lineTo(w / 2 + i * w * 0.16, h); ctx.stroke();
   }
   for (var k = 0; k < 14; k++) {
     var p = ((k / 14) + (t * 0.14) % (1 / 14));
     var y = hor + Math.pow(p, 2.4) * (h - hor) * 2.2;
     if (y > h) continue;
     ctx.strokeStyle = "rgba(" + r + "," + g + "," + b + "," + (0.5 - p * 0.5).toFixed(3) + ")";
     ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
   }
   ctx.fillStyle = "#05070e"; ctx.fillRect(0, h - 2, w, 2);`)
});

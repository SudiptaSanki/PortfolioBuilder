import { R, FSZ, EZ, FX } from "../core/engine.js";

/* ============================================================
   LIQUID GLASS & MARQUEE CRAFT — three families cut from three
   places that all treat an edge as the thing that carries the
   light: the liquid-glass refraction studies out of Codrops
   (a lens is a signed distance field, not a blur), House of
   Yellow's four-side rotating marquee button (a frame is four
   independent tickers meeting at four corners), and Brandon
   Yasin's solar phase dial (a switch whose states are hours of
   the day, so the surface has to change temperature, not just
   colour).

   The rules these pieces put on the shelf:
     · glass is geometry: an SDF bevel bends the field it sits on,
       a blur alone just smears it
     · dispersion is three samples of one displacement — red inward,
       blue outward — so the rim shows a real fringe and not a tint
     · a marquee frame is four tracks, one per edge, each with its
       own duration; together they read as one loop around the rim
     · a pill is clipped by its own radius, so the strips at the
       corners are cut by the shape instead of stacked on top of it
     · a press is 0.97 in 120 ms at a 44 px face; nothing else
     · a phase switch has to move its tokens together: sky, sun,
       label, kelvin and puck all change in the same 620 ms

   Registered with FX so the 6,805 ids already on the shelf do not
   move; these run their own 24-step ladder afterwards:
   3 families x 24 variants = 72 pieces, 6,877 in total.
   ============================================================ */

const MONO = 'ui-monospace,"IBM Plex Mono",monospace';
const OUT = "cubic-bezier(.16,1,.3,1)";

/* The ten surfaces, as a frame for the specimen rather than a fill
   for its object. Ink is stated, because four of them are light
   surfaces standing inside a dark stage. */
const SURF = {
  solid: { bg: "background:linear-gradient(168deg,#15151b,#0c0c10 86%)", bd: "border:1px solid color-mix(in srgb,#f4f4f5 12%,transparent)", ink: "#f4f4f5" },
  soft: { bg: "background:linear-gradient(168deg,color-mix(in srgb,var(--accent) 13%,#101014 87%),#0a0a0e 84%)", bd: "border:1px solid color-mix(in srgb,var(--accent) 22%,transparent)", ink: "#f4f4f5" },
  outline: { bg: "background:transparent", bd: "border:1px dashed color-mix(in srgb,var(--accent) 48%,transparent)", ink: "#f4f4f5" },
  gradient: { bg: "background:linear-gradient(156deg,color-mix(in srgb,var(--accent) 28%,#0d0d12 72%),#0a0a0e 80%)", bd: "border:1px solid color-mix(in srgb,#ffffff 13%,transparent)", ink: "#f4f4f5" },
  glow: { bg: "background:radial-gradient(120% 128% at 30% -12%,color-mix(in srgb,var(--accent) 30%,#0d0d12 70%),#09090b 78%)", bd: "border:1px solid color-mix(in srgb,var(--accent) 34%,transparent)", ink: "#f4f4f5" },
  duotone: { bg: "background:linear-gradient(155deg,var(--accent-soft),#eef1f7 82%)", bd: "border:1px solid color-mix(in srgb,#0b0f16 12%,transparent)", ink: "#12161d" },
  rim: { bg: "background:linear-gradient(#12141b,#0d0f14) padding-box,conic-gradient(from 140deg,var(--accent),#ffffff,var(--accent),#0b0f16,var(--accent)) border-box", bd: "border:1.5px solid transparent", ink: "#f4f6fb" },
  ghost: { bg: "background:color-mix(in srgb,#f4f4f5 4%,transparent)", bd: "border:1px dashed color-mix(in srgb,#f4f4f5 22%,transparent)", ink: "#f4f4f5" },
  ink: { bg: "background:linear-gradient(180deg,#fbfbfc,#e9ecf1)", bd: "border:1px solid color-mix(in srgb,#09090b 12%,transparent)", ink: "#09090b" },
  frost: { bg: "background:color-mix(in srgb,#dfe8f6 9%,transparent)", bd: "border:1px solid color-mix(in srgb,#ffffff 20%,transparent)", ink: "#f4f4f5" }
};

const FOOT = (v) => `.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-foot code{font-family:${MONO};font-size:8.5px;letter-spacing:.01em;opacity:.68;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.${v.c}-foot button{flex:none;border:1px solid color-mix(in srgb,currentColor 24%,transparent);
  background:transparent;color:inherit;border-radius:999px;padding:5px 10px;
  font:inherit;font-size:10px;font-weight:600;letter-spacing:.01em;line-height:1.3;cursor:pointer;
  transition:border-color .15s,background .15s,transform .12s;-webkit-tap-highlight-color:transparent}
.${v.c}-foot button:hover{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent)}
.${v.c}-foot button:active{transform:scale(.96)}
.${v.c}-foot button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`;

const W = (v) => (v.sz === "lg" ? 340 : v.sz === "sm" ? 292 : 316);

/* A pill radius on a 300 px box draws an ellipse, so the small inner
   shells clamp it while the outer card keeps the ladder's answer. */
const inner = (v) => (R(v) === "999px" ? "22px" : R(v));

/* Three labelled sliders, the same contract in every piece: a name, a
   live output, and an aria-label that says what the number moves. */
const CTLS = (v, rows) => `<div class="${v.c}-ctls">${rows.map((r) =>
  `<label class="${v.c}-ctl"><span>${r[1]}</span><input type="range" min="${r[2]}" max="${r[3]}" step="${r[4]}" value="${r[5]}" data-r="${r[0]}" aria-label="${r[7]}"><output data-o="${r[0]}">${r[6]}</output></label>`).join("\n    ")}</div>`;

const CTLS_CSS = (v) => {
  const r = R(v) === "999px" ? "10px" : `calc(${R(v)} * .45)`;
  return `.${v.c}-ctls{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.${v.c}-ctl{display:flex;flex-direction:column;gap:2px;min-width:0;min-height:34px;
  padding:4px 7px 5px;border-radius:${r};
  background:color-mix(in srgb,currentColor 6%,transparent);
  border:1px solid color-mix(in srgb,currentColor 10%,transparent)}
.${v.c}-ctl span{font-family:${MONO};font-size:7px;letter-spacing:.14em;text-transform:uppercase;opacity:.55;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-ctl input{width:100%;height:14px;margin:1px 0 0;accent-color:var(--accent);cursor:pointer}
.${v.c}-ctl output{font-family:${MONO};font-size:8px;font-variant-numeric:tabular-nums;opacity:.8;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;
};

/* ============================================================
   1 · LIQUID GLASS LENS · Canvas & Shaders
   ------------------------------------------------------------
   A real refracting tile, not a frosted panel. The backdrop is
   painted once into an offscreen canvas (bands, a grid, three
   warm marks) and blurred a second time into a sampler source.
   The lens is a rounded box signed distance field: inside it,
   every pixel samples the blurred field displaced along the SDF
   gradient, so the rim drags the environment outward and the
   middle magnifies. Three samples of that one displacement, at
   0.96 / 1.00 / 1.05, give the red-blue fringe of dispersion.
   Fresnel skirt, bevel band and a travelling specular are added
   on top of the sampled colour. Bevel, Blur and Rim are live;
   the lens follows the pointer, stays where you drop it, eases
   home on leave, and paints one honest frame when motion is
   reduced.
   ============================================================ */
FX({
  cat: "Canvas & Shaders", slug: "liquid-glass-lens", name: "Liquid glass lens", seed: 735, count: 24, accent: "#7dd3fc",
  tags: "liquid glass lens sdf refraction dispersion fresnel bevel rim optical tile draggable pointer backdrop blur apple glass codrops signed distance field magnify chromatic fringe",
  note: "A refracting tile built on a signed distance field, not a frosted panel: the backdrop is painted once, blurred once, and the lens samples that field displaced along the SDF gradient, so the rim drags the environment outward and the centre magnifies. Three samples of one displacement (0.96 / 1.00 / 1.05) produce the red-blue fringe of dispersion, and a Fresnel skirt plus a travelling specular ride on the sampled colour. Drag it or point at it; Bevel, Blur and Rim are live sliders inside the piece.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-plate" data-plate>
    <canvas class="${v.c}-cv" aria-hidden="true"></canvas>
    <span class="${v.c}-tag">SDF lens · dispersion</span>
    <span class="${v.c}-hint" data-hint>drag the lens</span>
  </div>
  ${CTLS(v, [
    ["bevel", "Bevel", 4, 34, 1, 30, "30 px", "Bevel depth in pixels"],
    ["blur", "Blur", 0, 14, 1, 0, "0 px", "Backdrop blur in pixels"],
    ["rim", "Rim", 0, 100, 1, 56, "56%", "Fresnel rim intensity"]
  ])}
  <div class="${v.c}-foot"><code data-out>bevel 30 px · blur 0 · rim 56%</code><button type="button" data-act>Recentre ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:${W(v)}px;display:flex;flex-direction:column;gap:9px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-plate{position:relative;height:${v.sz === "lg" ? 196 : v.sz === "sm" ? 158 : 176}px;
  border-radius:${inner(v)};overflow:hidden;cursor:grab;isolation:isolate;touch-action:none;
  border:1px solid color-mix(in srgb,currentColor 12%,transparent);background:#070a10}
.${v.c}-plate:active{cursor:grabbing}
.${v.c}-plate:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-cv{position:absolute;inset:0;display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:9px;bottom:8px;font-family:${MONO};font-size:7.5px;letter-spacing:.14em;
  text-transform:uppercase;color:rgba(240,247,255,.62);pointer-events:none;text-shadow:0 1px 2px #000}
.${v.c}-hint{position:absolute;right:9px;top:8px;font-family:${MONO};font-size:7.5px;letter-spacing:.1em;
  text-transform:uppercase;color:rgba(240,247,255,.5);pointer-events:none;transition:opacity .2s;text-shadow:0 1px 2px #000}
${CTLS_CSS(v)}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-hint{opacity:.9}
}`;
  },
  wire: (v) => {
    return `var box = root.querySelector(".${v.c}");
var plate = box.querySelector("[data-plate]");
var cv = box.querySelector("canvas");
if (!cv || !plate) return;
var ctx = cv.getContext("2d");
var out = box.querySelector("[data-out]");
var hint = box.querySelector("[data-hint]");
var rBevel = box.querySelector('[data-r="bevel"]');
var rBlur = box.querySelector('[data-r="blur"]');
var rRim = box.querySelector('[data-r="rim"]');
var oBevel = box.querySelector('[data-o="bevel"]');
var oBlur = box.querySelector('[data-o="blur"]');
var oRim = box.querySelector('[data-o="rim"]');
var btn = box.querySelector("[data-act]");
var DPR = Math.min(window.devicePixelRatio || 1, 1.25);
var W = 2, H = 2, raf = 0, live = true, frames = 0, drags = 0;
var bevel = 30, blur = 0, rim = 56;
var rW = 80, rH = 50, rad = 20;
var cx = 0, cy = 0, tx = 0, ty = 0, follow = false, dragging = false;
var base = document.createElement("canvas");
var baseCtx = base.getContext("2d", { willReadFrequently: true });
var blurC = document.createElement("canvas");
var blurCtx = blurC.getContext("2d", { willReadFrequently: true });
var raw = null, src = null, buf = null;
var reduced = false;
try { reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (err) {}
box.dataset.mode = reduced ? "still" : "live";

var lastAccKey = "", elapsedMs = 0, lastFrameMs = (window.performance || Date).now();
function accent() {
  var s = "";
  try { s = (getComputedStyle(box).getPropertyValue("--accent") || "").trim(); } catch (err) {}
  var rm = /^rgb\\(\\s*(\\d+),\\s*(\\d+),\\s*(\\d+)/i.exec(s);
  if (rm) return [+rm[1], +rm[2], +rm[3]];
  var h = s.replace("#", "");
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  if (h.length !== 6) return [125, 211, 252];
  var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  if (r !== r || g !== g || b !== b) return [125, 211, 252];
  return [r, g, b];
}
function refreshPalette() {
  if (!W || !H) return;
  var a = accent(), key = a.join(",");
  if (key !== lastAccKey) {
    lastAccKey = key;
    paintBase();
    paintBlur();
    if (reduced || !live) paint(elapsedMs);
  }
}
root.addEventListener("pg:tune", refreshPalette);
function clampCentre() {
  cx = Math.max(rW + 2, Math.min(W - rW - 2, cx));
  cy = Math.max(rH + 2, Math.min(H - rH - 2, cy));
  tx = Math.max(rW + 2, Math.min(W - rW - 2, tx));
  ty = Math.max(rH + 2, Math.min(H - rH - 2, ty));
}
function paintBase() {
  var b = baseCtx, a = accent();
  var g = b.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#0c1622");
  g.addColorStop(0.55, "#0a0e17");
  g.addColorStop(1, "#06090f");
  b.fillStyle = g;
  b.fillRect(0, 0, W, H);
  var glow = b.createRadialGradient(W * 0.74, H * 0.16, 0, W * 0.74, H * 0.16, Math.max(W, H) * 0.86);
  glow.addColorStop(0, "rgba(" + a[0] + "," + a[1] + "," + a[2] + ",.44)");
  glow.addColorStop(1, "rgba(7,10,16,0)");
  b.fillStyle = glow;
  b.fillRect(0, 0, W, H);
  /* the band stack: two of the stripes are always warm, so dispersion
     has something with a different wavelength to split */
  var bands = [
    [-0.66, 0.05, "rgba(255,140,92,.55)"],
    [-0.46, 0.10, "rgba(" + a[0] + "," + a[1] + "," + a[2] + ",.66)"],
    [-0.24, 0.030, "rgba(242,248,255,.5)"],
    [-0.07, 0.15, "rgba(" + a[0] + "," + a[1] + "," + a[2] + ",.24)"],
    [0.17, 0.05, "rgba(118,220,255,.42)"],
    [0.31, 0.09, "rgba(255,178,108,.4)"],
    [0.47, 0.035, "rgba(255,255,255,.34)"]
  ];
  b.save();
  b.translate(W / 2, H / 2);
  b.rotate(-0.42);
  for (var i = 0; i < bands.length; i += 1) {
    b.fillStyle = bands[i][2];
    b.fillRect(bands[i][0] * W, -H * 1.6, bands[i][1] * W, H * 3.2);
  }
  b.restore();
  /* the measurement grid: 18 CSS px, hairline, so displacement reads
     as bent lines rather than a soft smudge */
  var step = Math.max(6, Math.round(18 * DPR));
  b.strokeStyle = "rgba(255,255,255,.085)";
  b.lineWidth = 1;
  b.beginPath();
  for (var x = step; x < W; x += step) { b.moveTo(x + 0.5, 0); b.lineTo(x + 0.5, H); }
  for (var y = step; y < H; y += step) { b.moveTo(0, y + 0.5); b.lineTo(W, y + 0.5); }
  b.stroke();
  b.fillStyle = "rgba(255,255,255,.42)";
  for (var d = 0; d < 3; d += 1) {
    b.beginPath();
    b.arc(W * (0.2 + d * 0.27), H * (0.72 - d * 0.16), Math.max(1.2, 2 * DPR), 0, Math.PI * 2);
    b.fill();
  }
  raw = baseCtx.getImageData(0, 0, W, H);
}
function paintBlur() {
  var a = accent();
  blurC.width = W; blurC.height = H;
  blurCtx.setTransform(1, 0, 0, 1, 0, 0);
  blurCtx.clearRect(0, 0, W, H);
  var px = Math.max(0, blur) * DPR;
  var used = false;
  if (px > 0.2) {
    try {
      blurCtx.filter = "blur(" + px.toFixed(2) + "px) saturate(1.12)";
      used = blurCtx.filter !== "none";
    } catch (err) { used = false; }
  }
  blurCtx.drawImage(base, 0, 0, W, H);
  blurCtx.filter = "none";
  if (!used && px > 0.2) {
    /* no canvas filter (an old engine): a two-step box blur by
       downscale keeps the sampler honest instead of skipping it */
    blurCtx.clearRect(0, 0, W, H);
    var small = document.createElement("canvas");
    var f = Math.max(0.08, 1 / (1 + px / 2));
    small.width = Math.max(2, Math.round(W * f));
    small.height = Math.max(2, Math.round(H * f));
    var sc = small.getContext("2d");
    sc.imageSmoothingQuality = "high";
    sc.drawImage(base, 0, 0, small.width, small.height);
    blurCtx.imageSmoothingQuality = "high";
    blurCtx.drawImage(small, 0, 0, W, H);
  }
  src = blurCtx.getImageData(0, 0, W, H);
  void a;
}
function size() {
  var r = plate.getBoundingClientRect();
  W = Math.max(2, Math.round((r.width || 300) * DPR));
  H = Math.max(2, Math.round((r.height || 170) * DPR));
  cv.width = W; cv.height = H;
  rW = Math.max(24, Math.round(W * 0.3));
  rH = Math.max(18, Math.round(H * 0.34));
  rad = Math.round(Math.min(rW, rH) * 0.42);
  base.width = W; base.height = H;
  buf = ctx.createImageData(W, H);
  paintBase();
  paintBlur();
  if (!cx && !cy) { cx = W / 2; cy = H / 2; tx = cx; ty = cy; }
  clampCentre();
}
function roundPath(c, x, y, hw, hh, r) {
  var rr = Math.max(0, Math.min(r, Math.min(hw, hh)));
  c.beginPath();
  c.moveTo(x - hw + rr, y - hh);
  c.lineTo(x + hw - rr, y - hh);
  c.quadraticCurveTo(x + hw, y - hh, x + hw, y - hh + rr);
  c.lineTo(x + hw, y + hh - rr);
  c.quadraticCurveTo(x + hw, y + hh, x + hw - rr, y + hh);
  c.lineTo(x - hw + rr, y + hh);
  c.quadraticCurveTo(x - hw, y + hh, x - hw, y + hh - rr);
  c.lineTo(x - hw, y - hh + rr);
  c.quadraticCurveTo(x - hw, y - hh, x - hw + rr, y - hh);
  c.closePath();
}
function paint(ms) {
  var t = (ms || 0) / 1000;
  var a = accent();
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(base, 0, 0, W, H);
  if (!raw || !src || !buf) return;
  var hw = rW, hh = rH, r = rad;
  var bev = Math.max(4, bevel) * DPR;
  var rimAmt = Math.max(0, Math.min(100, rim)) / 100;
  var x0 = Math.max(0, Math.floor(cx - hw - 2));
  var x1 = Math.min(W, Math.ceil(cx + hw + 2));
  var y0 = Math.max(0, Math.floor(cy - hh - 2));
  var y1 = Math.min(H, Math.ceil(cy + hh + 2));
  var w = x1 - x0, h = y1 - y0;
  if (w <= 0 || h <= 0) return;
  var d = buf.data, sd = src.data, rd = raw.data;
  var specPos = ((t * 52) % (W + H + 220)) - 110;
  var specW = 30 * DPR;
  var lifts = 1.03;

  function sdf(x, y) {
    var qx = Math.abs(x - cx) - hw + r;
    var qy = Math.abs(y - cy) - hh + r;
    var ax = qx > 0 ? qx : 0;
    var ay = qy > 0 ? qy : 0;
    return Math.sqrt(ax * ax + ay * ay) + Math.min(Math.max(qx, qy), 0) - r;
  }
  function tap(data, x, y, ch) {
    var ix = x | 0, iy = y | 0;
    if (ix < 0) ix = 0; else if (ix >= W) ix = W - 1;
    if (iy < 0) iy = 0; else if (iy >= H) iy = H - 1;
    return data[(iy * W + ix) * 4 + ch];
  }

  for (var y = 0; y < h; y += 1) {
    var py = y0 + y;
    for (var x = 0; x < w; x += 1) {
      var px = x0 + x;
      var wi = (py * W + px) * 4;
      var dist = sdf(px, py);
      if (dist > 1) {
        d[wi] = rd[wi]; d[wi + 1] = rd[wi + 1]; d[wi + 2] = rd[wi + 2]; d[wi + 3] = 255;
        continue;
      }
      var depth = -dist;
      var e = depth / bev;
      if (e > 1) e = 1;
      var gx = sdf(px + 1, py) - sdf(px - 1, py);
      var gy = sdf(px, py + 1) - sdf(px, py - 1);
      var gl = Math.sqrt(gx * gx + gy * gy) || 1;
      gx /= gl; gy /= gl;
      var edge = 1 - e;
      edge = edge * edge;
      var disp = bev * (1.55 * edge - 0.14);
      var fR = 0.96, fB = 1.052;
      var R0 = tap(sd, px + gx * disp * fR, py + gy * disp * fR, 0);
      var G0 = tap(sd, px + gx * disp, py + gy * disp, 1);
      var B0 = tap(sd, px + gx * disp * fB, py + gy * disp * fB, 2);
      var fres = edge * Math.sqrt(edge) * rimAmt;
      var band = Math.exp(-Math.pow((depth - bev * 0.42) / (bev * 0.17), 2)) * rimAmt;
      var spec = Math.exp(-Math.pow((px * 0.6 + py * 0.8 - specPos) / specW, 2)) * 0.085;
      R0 = R0 * lifts + 3 + 255 * fres * 0.34 + a[0] * fres * 0.3 + 236 * band * 0.26 + 255 * spec;
      G0 = G0 * lifts + 4 + 255 * fres * 0.38 + a[1] * fres * 0.28 + 240 * band * 0.28 + 255 * spec;
      B0 = B0 * lifts + 5 + 255 * fres * 0.44 + a[2] * fres * 0.32 + 250 * band * 0.32 + 255 * spec;
      d[wi] = R0 > 255 ? 255 : R0;
      d[wi + 1] = G0 > 255 ? 255 : G0;
      d[wi + 2] = B0 > 255 ? 255 : B0;
      d[wi + 3] = 255;
    }
  }
  ctx.putImageData(buf, 0, 0, x0, y0, w, h);

  /* the physical edge: one lit stroke, one softer inner stroke */
  ctx.lineWidth = Math.max(1, DPR * 0.9);
  ctx.strokeStyle = "rgba(255,255,255,.42)";
  roundPath(ctx, cx, cy, hw, hh, r);
  ctx.stroke();
  ctx.lineWidth = Math.max(1, DPR * 0.8);
  ctx.strokeStyle = "rgba(255,255,255," + (0.08 + 0.18 * rimAmt).toFixed(2) + ")";
  roundPath(ctx, cx, cy, hw - 2.2 * DPR, hh - 2.2 * DPR, Math.max(1, r - 2.2 * DPR));
  ctx.stroke();
}
function report() {
  var txt = "bevel " + bevel + " px · blur " + blur + " · rim " + rim + "%";
  if (reduced) txt += " · still";
  if (out) out.textContent = txt;
  box.dataset.bevel = String(bevel);
  box.dataset.blur = String(blur);
  box.dataset.rim = String(rim);
}
function frame() {
  raf = 0;
  if (!box.isConnected) { stop(); return; }
  frames += 1;
  box.dataset.frames = String(frames);
  var now = (window.performance || Date).now();
  var spd = parseFloat(getComputedStyle(root).getPropertyValue("--speed-factor"));
  spd = isFinite(spd) && spd > 0 ? spd : 1;
  elapsedMs += Math.min(100, Math.max(0, now - lastFrameMs)) * spd;
  lastFrameMs = now;
  var t = elapsedMs;
  if (!follow && !dragging) {
    tx = W / 2 + Math.sin(t / 2600) * W * 0.045;
    ty = H / 2 + Math.cos(t / 3100) * H * 0.05;
  }
  cx += (tx - cx) * (dragging ? 0.45 : 0.13);
  cy += (ty - cy) * (dragging ? 0.45 : 0.13);
  clampCentre();
  paint(t);
  if (live && !reduced) raf = window.requestAnimationFrame(frame);
}
function onscreen() {
  var r = plate.getBoundingClientRect();
  var vh = window.innerHeight || 800;
  return r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < vh;
}
function setLive(v) {
  live = !!v;
  box.dataset.live = live ? "1" : "0";
  if (live) start(); else stop();
}
function start() {
  if (reduced) { paint((window.performance || Date).now()); return; }
  if (live && !raf) raf = window.requestAnimationFrame(frame);
}
function stop() {
  if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
}
function sync(rebuildBlur) {
  bevel = Number(rBevel && rBevel.value) || 0;
  blur = Number(rBlur && rBlur.value) || 0;
  rim = Number(rRim && rRim.value) || 0;
  if (oBevel) oBevel.textContent = bevel + " px";
  if (oBlur) oBlur.textContent = blur + " px";
  if (oRim) oRim.textContent = rim + "%";
  report();
  if (rebuildBlur) paintBlur();
  if (reduced) paint((window.performance || Date).now());
}
function place(e) {
  var r = plate.getBoundingClientRect();
  if (!r.width || !r.height) return;
  tx = (e.clientX - r.left) * (W / r.width);
  ty = (e.clientY - r.top) * (H / r.height);
  follow = true;
  clampCentre();
  if (hint) hint.textContent = "lens at " + Math.round((tx / W) * 100) + "%";
}
[rBevel, rRim].forEach(function (el) {
  if (el) el.addEventListener("input", function () { sync(false); });
});
if (rBlur) rBlur.addEventListener("input", function () { sync(true); });
plate.addEventListener("pointerdown", function (e) {
  dragging = true;
  drags += 1;
  box.dataset.drags = String(drags);
  place(e);
  if (hint) hint.textContent = "dragging · " + drags;
  if (plate.setPointerCapture) { try { plate.setPointerCapture(e.pointerId); } catch (err) {} }
  start();
});
plate.addEventListener("pointermove", function (e) {
  if (!dragging && !follow) return;
  place(e);
});
plate.addEventListener("pointerup", function () { dragging = false; });
plate.addEventListener("pointercancel", function () { dragging = false; follow = false; });
plate.addEventListener("pointerleave", function () {
  if (dragging) return;
  follow = false;
  if (hint) hint.textContent = "drag the lens";
});
if (btn) btn.addEventListener("click", function () {
  follow = false;
  dragging = false;
  tx = W / 2; ty = H / 2;
  cx = W / 2; cy = H / 2;
  if (hint) hint.textContent = "recentred";
  if (reduced) paint((window.performance || Date).now());
});
if (window.IntersectionObserver) {
  var io = new window.IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!box.isConnected) { io.disconnect(); stop(); return; }
      setLive(en.isIntersecting);
      if (!en.isIntersecting) {
        window.setTimeout(function () {
          if (box.isConnected && !live && onscreen()) setLive(true);
        }, 420);
      }
    });
  }, { threshold: 0 });
  io.observe(plate);
}
box.dataset.live = live ? "1" : "0";
if (window.ResizeObserver) {
  var ro = new window.ResizeObserver(function () {
    if (!box.isConnected) { ro.disconnect(); return; }
    size();
    if (reduced) paint((window.performance || Date).now());
  });
  ro.observe(plate);
}
if (window.matchMedia) {
  try {
    var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    var onMq = function () {
      reduced = mq.matches;
      box.dataset.mode = reduced ? "still" : "live";
      if (reduced) { stop(); paint((window.performance || Date).now()); }
      else start();
      report();
    };
    if (mq.addEventListener) mq.addEventListener("change", onMq);
  } catch (err) {}
}
size();
sync(false);
start();`;
  }
});

/* ============================================================
   2 · MARQUEE FRAME · Buttons
   ------------------------------------------------------------
   A call to action inside four tickers. Each edge is a strip of
   its own: the top runs right, the right edge runs down, the
   bottom runs left, the left edge runs up, so the four tracks
   read as one loop travelling clockwise even though each has its
   own duration. Corners are four squares that join them. The
   whole button is clipped by its own radius, so in the pill
   variant the strips are cut by the shape rather than stacked
   on it. Hover doubles the rate; the press is 0.97 in 120 ms on
   a 44 px face; Gap, Speed and Accent are live.
   ============================================================ */
const MQ_WORDS = ["Motion studio", "Ship it", "Design engineering", "Available Q1"];
const MQ_HALF = MQ_WORDS.map((t) => `<b>${t}</b><i aria-hidden="true">·</i>`).join("");
const mqTrack = (v) => `<span class="${v.c}-half">${MQ_HALF}</span><span class="${v.c}-half">${MQ_HALF}</span>`;
const mqEdge = (v, side) => `<span class="${v.c}-edge ${v.c}-edge--${side}" aria-hidden="true"><span class="${v.c}-track">${mqTrack(v)}</span></span>`;

FX({
  cat: "Buttons", slug: "marquee-frame-btn", name: "Marquee frame button", seed: 736, count: 24, accent: "#f0476b",
  tags: "marquee button four side frame ticker scrolling border cta house of yellow perimeter loop press 0.97 44px gap speed accent pill clipped",
  note: "A call to action framed by four independent tickers: the top runs right, the right edge runs down, the bottom runs left, the left edge runs up, so the strips read as one loop travelling clockwise while each keeps its own duration. Four corner squares join them; in the pill variant the two running edges are cut by the cap itself, because the cap is the frame there. Hover doubles the rate, the press is 0.97 in 120 ms at a 44 px face, and Gap, Speed and Accent are live.",
  html: (v) => `<div class="${v.c}" data-box data-nofit>
  <button type="button" class="${v.c}-btn" data-cta aria-label="Start a project">
    <span class="${v.c}-frame" aria-hidden="true">
      ${mqEdge(v, "t")}
      ${mqEdge(v, "r")}
      ${mqEdge(v, "b")}
      ${mqEdge(v, "l")}
      <span class="${v.c}-corner ${v.c}-corner--tl" aria-hidden="true"></span>
      <span class="${v.c}-corner ${v.c}-corner--tr" aria-hidden="true"></span>
      <span class="${v.c}-corner ${v.c}-corner--br" aria-hidden="true"></span>
      <span class="${v.c}-corner ${v.c}-corner--bl" aria-hidden="true"></span>
    </span>
    <span class="${v.c}-face">
      <span class="${v.c}-eyebrow">Studio · 2026</span>
      <span class="${v.c}-label">Start a project <i class="${v.c}-arrow" aria-hidden="true">→</i></span>
      <span class="${v.c}-meta">Frame reels · press 0.97</span>
    </span>
  </button>
  ${CTLS(v, [
    ["speed", "Speed", 0.4, 2.4, 0.05, 1, "1.0×", "Marquee speed multiplier"],
    ["gap", "Gap", 10, 34, 1, 20, "20 px", "Frame depth in pixels"],
    ["accent", "Accent", 0, 100, 1, 64, "64%", "How much accent the strips take"]
  ])}
  <div class="${v.c}-foot"><code data-out>0 presses · 20 px frame · 1.0×</code><button type="button" data-act>Reset ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    const base = R(v);
    const pill = base === "999px";
    /* a 999 px radius on a 316 px card draws an ellipse and eats its own
       controls, so the panel caps the pill while the button keeps it */
    const panel = pill ? "26px" : base;
    return `.${v.c}{width:${W(v)}px;max-width:100%;display:flex;flex-direction:column;gap:9px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${panel};
  --gap:20px;--spd:1;--acc:64%}
.${v.c}-btn{position:relative;display:block;width:100%;padding:0;border:0;background:none;
  min-height:calc(44px + var(--gap) * 2);
  cursor:pointer;overflow:hidden;isolation:isolate;border-radius:${base};
  -webkit-tap-highlight-color:transparent;touch-action:manipulation;
  transition:transform 120ms ${EZ(v)},box-shadow 140ms linear}
.${v.c}-btn:active,.${v.c}-btn.is-down{transform:scale(.97);
  transition-duration:70ms}
.${v.c}-btn:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.${v.c}-btn:hover .${v.c}-face{background:linear-gradient(170deg,#1a202a,#0b0e15 88%)}
.${v.c}-frame{position:absolute;inset:0;border-radius:${base};overflow:hidden;pointer-events:none}
.${v.c}-edge{position:absolute;overflow:hidden;display:flex;align-items:center;justify-content:flex-start;
  background:color-mix(in srgb,var(--accent) var(--acc),#0a0c11);color:#f4f7fb;
  box-shadow:inset 0 0 0 .5px rgba(255,255,255,.16)}
.${v.c}-edge--t{top:0;left:var(--gap);right:var(--gap);height:var(--gap)}
.${v.c}-edge--b{bottom:0;left:var(--gap);right:var(--gap);height:var(--gap)}
.${v.c}-edge--l{top:var(--gap);bottom:var(--gap);left:0;width:var(--gap)}
.${v.c}-edge--r{top:var(--gap);bottom:var(--gap);right:0;width:var(--gap)}
.${v.c}-track{display:flex;flex:none;align-items:center;width:max-content;
  animation-timing-function:linear;animation-iteration-count:infinite}
.${v.c}-half{display:flex;flex:none;align-items:center}
.${v.c}-half b{font-family:${MONO};font-size:8px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;
  padding:0 8px;white-space:nowrap;line-height:1}
.${v.c}-half i{font-style:normal;font-size:8px;opacity:.5;line-height:1}
.${v.c}-edge--t .${v.c}-track{animation-name:${v.c}-mxr;animation-duration:calc(9s / var(--spd))}
.${v.c}-edge--r .${v.c}-track{animation-name:${v.c}-myr;animation-duration:calc(11s / var(--spd))}
.${v.c}-edge--b .${v.c}-track{animation-name:${v.c}-mx;animation-duration:calc(10s / var(--spd))}
.${v.c}-edge--l .${v.c}-track{animation-name:${v.c}-my;animation-duration:calc(12s / var(--spd))}
.${v.c}-edge--l .${v.c}-track,.${v.c}-edge--r .${v.c}-track{flex-direction:column;writing-mode:vertical-rl;
  width:100%;height:max-content}
.${v.c}-edge--l .${v.c}-half,.${v.c}-edge--r .${v.c}-half{flex-direction:column}
.${v.c}-edge--l .${v.c}-half b,.${v.c}-edge--r .${v.c}-half b{padding:8px 0}
@keyframes ${v.c}-mx{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
@keyframes ${v.c}-mxr{from{transform:translate3d(-50%,0,0)}to{transform:translate3d(0,0,0)}}
@keyframes ${v.c}-my{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-50%,0)}}
@keyframes ${v.c}-myr{from{transform:translate3d(0,-50%,0)}to{transform:translate3d(0,0,0)}}
.${v.c}-corner{position:absolute;width:var(--gap);height:var(--gap);
  background:color-mix(in srgb,var(--accent) calc(var(--acc) * .62),#0a0c11);
  box-shadow:inset 0 0 0 .5px rgba(255,255,255,.2)}
.${v.c}-corner--tl{left:0;top:0;border-radius:${pill ? base : "0"}}
.${v.c}-corner--tr{right:0;top:0}
.${v.c}-corner--br{right:0;bottom:0}
.${v.c}-corner--bl{left:0;bottom:0}
.${v.c}-face{position:absolute;inset:var(--gap);display:flex;flex-direction:column;align-items:flex-start;
  justify-content:center;gap:3px;padding:11px 16px;min-height:44px;
  border-radius:${pill ? base : `calc(${base} * .8)`};overflow:hidden;
  background:linear-gradient(170deg,#141821,#0a0c12 88%);
  border:1px solid color-mix(in srgb,#ffffff 10%,transparent);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.1);
  transition:background 180ms linear}
.${v.c}-eyebrow{font-family:${MONO};font-size:7px;letter-spacing:.2em;text-transform:uppercase;
  color:color-mix(in srgb,var(--accent) 64%,#e8edf5);opacity:.9}
.${v.c}-label{display:flex;align-items:center;gap:7px;font-size:${FSZ(v)};font-weight:650;letter-spacing:-.01em;
  color:#f5f8fc;line-height:1.15}
.${v.c}-arrow{font-style:normal;display:inline-block;transition:transform 220ms ${OUT};color:var(--accent)}
.${v.c}-btn:hover .${v.c}-arrow{transform:translateX(5px)}
.${v.c}-meta{font-family:${MONO};font-size:7px;letter-spacing:.12em;text-transform:uppercase;
  color:rgba(235,242,250,.48)}
@media (hover:hover) and (pointer:fine){
  .${v.c}-btn:hover .${v.c}-edge--t .${v.c}-track{animation-duration:calc(9s / (var(--spd) * 2.3))}
  .${v.c}-btn:hover .${v.c}-edge--r .${v.c}-track{animation-duration:calc(11s / (var(--spd) * 2.3))}
  .${v.c}-btn:hover .${v.c}-edge--b .${v.c}-track{animation-duration:calc(10s / (var(--spd) * 2.3))}
  .${v.c}-btn:hover .${v.c}-edge--l .${v.c}-track{animation-duration:calc(12s / (var(--spd) * 2.3))}
}
${pill ? `.${v.c}-edge--l,.${v.c}-edge--r{display:none}
.${v.c}-corner{display:none}
/* the cap itself is the frame at the ends of a pill: the two running
   edges are cut by the radius instead of stacking crescents */
` : ""}${CTLS_CSS(v)}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-edge .${v.c}-track{animation:none}
  .${v.c}-btn{transition:none}
  .${v.c}-btn:active,.${v.c}-btn.is-down{transform:none}
  .${v.c}-arrow{transition:none}
}`;
  },
  wire: (v) => {
    return `var box = root.querySelector(".${v.c}");
var cta = box.querySelector("[data-cta]");
var track = null;
var out = box.querySelector("[data-out]");
var rSpeed = box.querySelector('[data-r="speed"]');
var rGap = box.querySelector('[data-r="gap"]');
var rAcc = box.querySelector('[data-r="accent"]');
var oSpeed = box.querySelector('[data-o="speed"]');
var oGap = box.querySelector('[data-o="gap"]');
var oAcc = box.querySelector('[data-o="accent"]');
var btn = box.querySelector("[data-act]");
var presses = 0;
var speed = 1, gap = 20, acc = 64;
function report() {
  var txt = presses + (presses === 1 ? " press" : " presses") + " · " + gap + " px frame · " + speed.toFixed(1) + "×";
  if (out) out.textContent = txt;
  box.dataset.presses = String(presses);
  box.dataset.speed = speed.toFixed(2);
  box.dataset.gap = String(gap);
  box.dataset.acc = String(acc);
}
function sync() {
  speed = Number(rSpeed && rSpeed.value) || 1;
  gap = Number(rGap && rGap.value) || 0;
  acc = Number(rAcc && rAcc.value) || 0;
  box.style.setProperty("--spd", String(speed));
  box.style.setProperty("--gap", gap + "px");
  box.style.setProperty("--acc", acc + "%");
  if (oSpeed) oSpeed.textContent = speed.toFixed(1) + "×";
  if (oGap) oGap.textContent = gap + " px";
  if (oAcc) oAcc.textContent = acc + "%";
  report();
}
function down() { cta.classList.add("is-down"); }
function up() { cta.classList.remove("is-down"); }
[rSpeed, rGap, rAcc].forEach(function (el) {
  if (el) el.addEventListener("input", sync);
});
cta.addEventListener("pointerdown", down);
cta.addEventListener("pointerup", up);
cta.addEventListener("pointerleave", up);
cta.addEventListener("pointercancel", up);
cta.addEventListener("keydown", function (e) {
  if (e.key === " " || e.key === "Enter") down();
});
cta.addEventListener("keyup", up);
cta.addEventListener("blur", up);
cta.addEventListener("click", function () {
  presses += 1;
  report();
});
if (btn) btn.addEventListener("click", function () {
  presses = 0;
  if (rSpeed) rSpeed.value = "1";
  if (rGap) rGap.value = "20";
  if (rAcc) rAcc.value = "64";
  sync();
});
sync();`;
  }
});

/* ============================================================
   3 · SOLAR PHASE DIAL · Tabs & popups
   ------------------------------------------------------------
   Four hours on one dial: Dawn above left, Day above right,
   Dusk below right, Night below left, in the order the sun
   actually travels. Each phase owns a sky layer that crossfades
   under the glass core, a sun (or moon) colour and position, its
   own time and Kelvin figure, and one radius on the ring. A
   click, a drag around the rim or the arrow keys picks the
   nearest phase; the puck, the sky, the label and the readout
   all move in the same 620 ms. Phase, Warmth and Size are live,
   and Warmth shifts the Kelvin number with the tint, because a
   temperature switch that only repaints is a colour picker.
   ============================================================ */
const PHASES = [
  { name: "Dawn", time: "06:12", kelvin: 2900, a: 300, sx: -30, sy: 12, sun: "#ffc98f" },
  { name: "Day", time: "12:40", kelvin: 5600, a: 30, sx: 0, sy: -36, sun: "#fff4d2" },
  { name: "Dusk", time: "18:52", kelvin: 3100, a: 120, sx: 30, sy: 12, sun: "#ff9d63" },
  { name: "Night", time: "23:20", kelvin: 1800, a: 210, sx: -2, sy: 30, sun: "#cfdcff" }
];

FX({
  cat: "Tabs & popups", slug: "solar-dial-switch", name: "Solar phase dial", seed: 737, count: 24, accent: "#f2a35c",
  tags: "solar dial phase switch dawn day dusk night temperature kelvin rotary radial segmented switcher sky sun moon brandon yasin token transition drag keyboard",
  note: "Four hours on one dial — Dawn above left, Day above right, Dusk below right, Night below left — in the order the sun travels. Each phase owns a sky layer that crossfades under the glass core, its own sun colour and altitude, its own time and Kelvin figure, and one radius on the ring. Click a stop, drag around the rim or use the arrow keys and the puck, sky, label and readout all move in the same 620 ms; Warmth moves the tint and the Kelvin number together.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-plate">
    <div class="${v.c}-dial" data-dial tabindex="0" role="radiogroup" aria-label="Solar phase: Dawn, Day, Dusk or Night">
      <span class="${v.c}-sky" aria-hidden="true">
        ${PHASES.map((p, i) => `<i class="${i === 1 ? "is-on" : ""}" data-sky="${i}"></i>`).join("\n        ")}
        <b class="${v.c}-sun" aria-hidden="true"></b>
        <u class="${v.c}-horizon" aria-hidden="true"></u>
      </span>
      <span class="${v.c}-ring" aria-hidden="true"></span>
      <span class="${v.c}-ticks" aria-hidden="true"></span>
      ${PHASES.map((p, i) => `<button type="button" class="${v.c}-stop${i === 1 ? " is-on" : ""}" data-phase="${i}" role="radio" aria-checked="${i === 1 ? "true" : "false"}" style="--a:${p.a}deg"><b>${p.name}</b></button>`).join("\n      ")}
      <span class="${v.c}-arm" aria-hidden="true"><span class="${v.c}-puck"></span></span>
      <span class="${v.c}-core" aria-hidden="true">
        <b data-name>${PHASES[1].name}</b>
        <i data-time>${PHASES[1].time}</i>
        <span data-temp>5,600 K</span>
        <span class="${v.c}-pips"><em class="is-on"></em><em></em><em></em><em></em></span>
      </span>
    </div>
  </div>
  ${CTLS(v, [
    ["phase", "Phase", 0, 3, 1, 1, "Day", "Selected phase"],
    ["warmth", "Warmth", 0, 100, 1, 50, "50%", "Warmth of the sky and the Kelvin figure"],
    ["size", "Size", 168, 264, 2, 216, "216 px", "Dial diameter in pixels"]
  ])}
  <div class="${v.c}-foot"><code data-out>Day · 5,600 K · 2/4</code><button type="button" data-act>Cycle ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    const base = R(v);
    return `.${v.c}{width:100%;max-width:${W(v)}px;display:flex;flex-direction:column;gap:9px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${base};
  --size:216px;--rot:30deg;--warmO:.14;--sx:0%;--sy:-36%;--sun:${PHASES[1].sun}}
.${v.c}-plate{position:relative;display:flex;align-items:center;justify-content:center;
  padding:12px;border-radius:${inner(v)};overflow:hidden;
  height:calc(var(--size) + 24px);
  border:1px solid color-mix(in srgb,currentColor 11%,transparent);
  background:radial-gradient(120% 110% at 50% 0%,#111826,#07090e 78%)}
.${v.c}-dial{position:relative;width:var(--size);height:var(--size);border-radius:50%;
  cursor:pointer;isolation:isolate;touch-action:none;
  box-shadow:0 22px 46px -30px #000,inset 0 0 0 1px color-mix(in srgb,#fff 12%,transparent)}
.${v.c}-dial:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.${v.c}-sky{position:absolute;inset:0;border-radius:50%;overflow:hidden;z-index:0}
.${v.c}-sky i{position:absolute;inset:0;border-radius:50%;opacity:0;
  transition:opacity 620ms ${OUT}}
.${v.c}-sky i.is-on{opacity:1}
.${v.c}-sky i:nth-child(1){background:radial-gradient(125% 92% at 50% 108%,#f6b783 0%,#c47a72 22%,#4b3f66 52%,#141a2e 86%)}
.${v.c}-sky i:nth-child(2){background:radial-gradient(125% 92% at 50% 112%,#cfeaf8 0%,#79b3d6 26%,#2e6591 58%,#0e2239 92%)}
.${v.c}-sky i:nth-child(3){background:radial-gradient(125% 92% at 50% 108%,#f59a5f 0%,#c2555f 22%,#552f5e 54%,#160f24 90%)}
.${v.c}-sky i:nth-child(4){background:radial-gradient(125% 92% at 50% 112%,#2b3f68 0%,#1a2745 30%,#0b1222 62%,#04060c 94%)}
.${v.c}-sky i::after{content:"";position:absolute;inset:0;border-radius:50%;
  background:radial-gradient(70% 55% at 30% 12%,rgba(255,255,255,.16),transparent 70%);
  mix-blend-mode:screen}
.${v.c}-sun{position:absolute;left:calc(50% + var(--sx));top:calc(50% + var(--sy));
  width:calc(var(--size) * .16);height:calc(var(--size) * .16);border-radius:50%;
  transform:translate(-50%,-50%);background:radial-gradient(circle at 36% 32%,#fff,var(--sun) 58%,transparent 74%);
  box-shadow:0 0 calc(var(--size) * .16) var(--sun);z-index:1;opacity:.95;
  transition:left 620ms ${OUT},top 620ms ${OUT},background 620ms linear,box-shadow 620ms linear}
.${v.c}-horizon{position:absolute;left:8%;right:8%;top:68%;height:1px;z-index:1;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.4),transparent);opacity:.5}
.${v.c}-ring{position:absolute;inset:7%;border-radius:50%;z-index:2;pointer-events:none;
  border:1px solid color-mix(in srgb,#fff 24%,transparent);
  box-shadow:inset 0 0 22px rgba(0,0,0,.28)}
.${v.c}-ticks{position:absolute;inset:7%;border-radius:50%;z-index:2;pointer-events:none;opacity:.5;
  background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.55) 0deg .8deg,transparent .8deg 15deg);
  -webkit-mask-image:radial-gradient(circle,transparent 0 calc(50% - 9px),#000 calc(50% - 8px) calc(50% - 2px),transparent calc(50% - 1px));
  mask-image:radial-gradient(circle,transparent 0 calc(50% - 9px),#000 calc(50% - 8px) calc(50% - 2px),transparent calc(50% - 1px))}
.${v.c}-stop{position:absolute;left:50%;top:50%;z-index:4;display:inline-flex;align-items:center;justify-content:center;
  min-height:22px;padding:2px 6px;border-radius:999px;border:1px solid color-mix(in srgb,#fff 18%,transparent);
  background:color-mix(in srgb,#080b12 74%,transparent);color:rgba(240,246,255,.8);
  font-family:${MONO};font-size:7px;letter-spacing:.12em;text-transform:uppercase;line-height:1;cursor:pointer;
  -webkit-tap-highlight-color:transparent;white-space:nowrap;
  transform:translate(-50%,-50%) rotate(var(--a)) translateY(calc(var(--size) * -0.385)) rotate(calc(var(--a) * -1));
  transition:color 200ms linear,background 200ms linear,border-color 200ms linear,box-shadow 220ms linear}
.${v.c}-stop b{font-weight:600}
.${v.c}-stop.is-on{color:#0a0c12;background:color-mix(in srgb,#fff 86%,var(--sun));
  border-color:color-mix(in srgb,#fff 60%,transparent);box-shadow:0 0 14px color-mix(in srgb,var(--sun) 55%,transparent)}
.${v.c}-stop:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.${v.c}-arm{position:absolute;inset:0;z-index:3;pointer-events:none;transform:rotate(var(--rot));
  transition:transform 620ms ${OUT}}
.${v.c}-puck{position:absolute;left:50%;top:calc(50% - var(--size) * .295);width:8px;height:8px;margin:-4px;border-radius:50%;
  background:color-mix(in srgb,#fff 70%,var(--sun));
  box-shadow:0 0 10px var(--sun),0 0 2px #fff;
  transition:background 620ms linear,box-shadow 620ms linear}
.${v.c}-core{position:absolute;left:50%;top:50%;z-index:5;transform:translate(-50%,-50%);
  width:calc(var(--size) * .44);aspect-ratio:1;border-radius:50%;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;
  background:color-mix(in srgb,#070a11 70%,transparent);
  border:1px solid color-mix(in srgb,#fff 20%,transparent);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 12px 26px -18px #000;
  -webkit-backdrop-filter:blur(9px) saturate(1.1);backdrop-filter:blur(9px) saturate(1.1);
  color:#f4f8ff;text-align:center;pointer-events:none}
.${v.c}-core b{font-size:${v.sz === "lg" ? 14 : 12.5}px;font-weight:650;letter-spacing:-.01em;line-height:1.1;
  transition:color 300ms linear}
.${v.c}-core i{font-style:normal;font-family:${MONO};font-size:7.5px;letter-spacing:.12em;opacity:.66}
.${v.c}-core [data-temp]{font-family:${MONO};font-size:7.5px;letter-spacing:.06em;
  color:color-mix(in srgb,var(--sun) 72%,#fff);font-variant-numeric:tabular-nums}
.${v.c}-pips{display:flex;gap:3px;margin-top:3px}
.${v.c}-pips em{width:3px;height:3px;border-radius:50%;background:rgba(255,255,255,.3);
  transition:background 240ms linear,transform 240ms linear}
.${v.c}-pips em.is-on{background:color-mix(in srgb,var(--sun) 80%,#fff);transform:scale(1.5)}
.${v.c}-plate::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:6;
  background:radial-gradient(circle at 50% 100%,rgba(255,152,84,var(--warmO)),transparent 64%);
  mix-blend-mode:screen;transition:opacity 300ms linear}
${CTLS_CSS(v)}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-sky i,.${v.c}-stop,.${v.c}-arm,.${v.c}-puck,.${v.c}-sun,.${v.c}-pips em{transition:none}
}`;
  },
  wire: (v) => {
    return `var box = root.querySelector(".${v.c}");
var dial = box.querySelector("[data-dial]");
var stops = [].slice.call(box.querySelectorAll("[data-phase]"));
var skies = [].slice.call(box.querySelectorAll("[data-sky]"));
var pips = [].slice.call(box.querySelectorAll(".${v.c}-pips em"));
var nameEl = box.querySelector("[data-name]");
var timeEl = box.querySelector("[data-time]");
var tempEl = box.querySelector("[data-temp]");
var out = box.querySelector("[data-out]");
var rPhase = box.querySelector('[data-r="phase"]');
var rWarm = box.querySelector('[data-r="warmth"]');
var rSize = box.querySelector('[data-r="size"]');
var oPhase = box.querySelector('[data-o="phase"]');
var oWarm = box.querySelector('[data-o="warmth"]');
var oSize = box.querySelector('[data-o="size"]');
var btn = box.querySelector("[data-act]");
var PH = ${JSON.stringify(PHASES)};
var sel = 1, warmth = 50, size = 216;

function kelvin() {
  var base = PH[sel].kelvin;
  var k = base + (warmth - 50) * 7;
  return Math.round(k / 50) * 50;
}
function report() {
  if (nameEl) nameEl.textContent = PH[sel].name;
  if (timeEl) timeEl.textContent = PH[sel].time;
  if (tempEl) tempEl.textContent = kelvin().toLocaleString("en-US") + " K";
  if (oPhase) oPhase.textContent = PH[sel].name;
  if (oWarm) oWarm.textContent = warmth + "%";
  if (oSize) oSize.textContent = size + " px";
  if (out) out.textContent = PH[sel].name + " · " + kelvin().toLocaleString("en-US") + " K · " + (sel + 1) + "/4";
  box.dataset.sel = String(sel);
  box.dataset.warmth = String(warmth);
  box.dataset.kelvin = String(kelvin());
}
function apply(i) {
  sel = Math.max(0, Math.min(3, i));
  var p = PH[sel];
  box.style.setProperty("--rot", p.a + "deg");
  box.style.setProperty("--sx", p.sx + "%");
  box.style.setProperty("--sy", p.sy + "%");
  box.style.setProperty("--sun", p.sun);
  skies.forEach(function (s, j) { s.classList.toggle("is-on", j === sel); });
  stops.forEach(function (s, j) {
    s.classList.toggle("is-on", j === sel);
    s.setAttribute("aria-checked", j === sel ? "true" : "false");
  });
  pips.forEach(function (em, j) { em.classList.toggle("is-on", j === sel); });
  if (rPhase) rPhase.value = String(sel);
  report();
}
function warm() {
  warmth = Number(rWarm && rWarm.value);
  if (isNaN(warmth)) warmth = 50;
  size = Number(rSize && rSize.value) || 216;
  box.style.setProperty("--warmO", (warmth / 100 * 0.34).toFixed(3));
  box.style.setProperty("--size", size + "px");
  report();
}
function nearest(cx0, cy0, ev) {
  var r = dial.getBoundingClientRect();
  if (!r.width || !r.height) return sel;
  var dx = ev.clientX - (r.left + r.width / 2);
  var dy = ev.clientY - (r.top + r.height / 2);
  var ang = Math.atan2(dx, -dy) * 180 / Math.PI;
  if (ang < 0) ang += 360;
  var best = 0, bd = 999;
  PH.forEach(function (p, i) {
    var d = Math.abs(((ang - p.a + 540) % 360) - 180);
    if (d < bd) { bd = d; best = i; }
  });
  return best;
}
stops.forEach(function (s) {
  s.addEventListener("click", function () {
    apply(Number(s.getAttribute("data-phase")));
  });
});
var dragging = false;
dial.addEventListener("pointerdown", function (e) {
  /* the root also carries data-sel; data-phase belongs to the stops alone,
     so this guard must never match the dial itself or its ancestors */
  if (e.target && e.target.closest && e.target.closest("[data-phase]")) return;
  dragging = true;
  apply(nearest(0, 0, e));
  if (dial.setPointerCapture) { try { dial.setPointerCapture(e.pointerId); } catch (err) {} }
});
dial.addEventListener("pointermove", function (e) {
  if (!dragging) return;
  apply(nearest(0, 0, e));
});
dial.addEventListener("pointerup", function () { dragging = false; });
dial.addEventListener("pointercancel", function () { dragging = false; });
dial.addEventListener("keydown", function (e) {
  if (e.key === "ArrowRight" || e.key === "ArrowDown") {
    e.preventDefault();
    apply((sel + 1) % 4);
  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
    e.preventDefault();
    apply((sel + 3) % 4);
  } else if (e.key === "Home") {
    e.preventDefault();
    apply(0);
  }
});
if (rPhase) rPhase.addEventListener("input", function () {
  apply(Number(rPhase.value));
});
[rWarm, rSize].forEach(function (el) {
  if (el) el.addEventListener("input", warm);
});
if (btn) btn.addEventListener("click", function () {
  apply((sel + 1) % 4);
});
warm();
apply(sel);`;
  }
});

import { R, FSZ, EZ, DR, FX } from "../core/engine.js";

/* ============================================================
   WAVE & SPINE CRAFT — three families cut from three places
   that all treat light as material rather than paint: the
   refraction studies Codrops publishes (a sine-warped field with
   a real gaussian ripple), the publisher Stripe Press (books as
   objects on a shelf, foil on cloth), and letterpress ticket
   printing (dotted register rings, champagne foil, a press that
   gives 3% when you push it).

   The rules these pieces put on the shelf:
     · a wave is one sine term per scanline, not a picture of water
     · a ripple is a gaussian ring travelling outward from the click
       point, so it bends the field it passes through and then fades
     · a raf loop owes the page a stop: no node, no frame
     · a book spine is a plane with a page block turned 90° behind it,
       which is what makes a shelf read as depth rather than as stripes
     · foil is a moving specular band on the glyphs, never a yellow fill
     · a press is a transform, a shadow and a hundred milliseconds;
       0.97 at 44 px is the whole tactile contract

   Registered with FX so the 6,733 ids already on the shelf do not
   move; these run their own 24-step ladder afterwards:
   3 families x 24 variants = 72 pieces, 6,805 in total.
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
.${v.c}-foot code{font-family:${MONO};font-size:8.5px;letter-spacing:.01em;opacity:.55;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.${v.c}-foot button{flex:none;border:1px solid color-mix(in srgb,currentColor 24%,transparent);
  background:transparent;color:inherit;border-radius:999px;padding:5px 10px;
  font:inherit;font-size:10px;font-weight:600;letter-spacing:.01em;line-height:1.3;cursor:pointer;
  transition:border-color .15s,background .15s,transform .12s;-webkit-tap-highlight-color:transparent}
.${v.c}-foot button:hover{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent)}
.${v.c}-foot button:active{transform:scale(.96)}
.${v.c}-foot button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`;

const W = (v) => (v.sz === "lg" ? 340 : v.sz === "sm" ? 292 : 316);

/* ============================================================
   1 · WAVE REFRACTION · Canvas & Shaders
   ------------------------------------------------------------
   A sine-wave refraction drawn on a 2D canvas. Each vertical
   band is a stroked polyline whose x is offset by one sine term
   of y, so the whole field bends together and every band keeps
   its own phase. A click seeds a gaussian ring that travels out
   from the pointer: the ring's profile bends the bands it passes
   and its own circle is stroked twice, so the disturbance is
   visible as displacement and as light. Cell, Amp and Speed are
   live; reduced motion paints one honest frame and stops; the
   loop refuses to run once its node leaves the document.
   ============================================================ */
FX({
  cat: "Canvas & Shaders", slug: "wave-refract-shader", name: "Wave refraction", seed: 732, count: 24,
  tags: "sine wave refraction canvas 2d ripple gaussian click displacement codrops shader warp bands water optical glass distort cell amplitude speed slider",
  note: "A sine-wave refraction, not a picture of water: every vertical band is a stroked polyline whose x is one sine term of y, with a phase offset per band so the field bends as a single surface. A click seeds a gaussian ring that travels outward at 190 px/s, bending the bands it crosses and stroking itself twice. Cell, Amp and Speed are live; the loop paints nothing once its node leaves the page, and reduced motion gets one still frame.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-plate" data-plate>
    <canvas class="${v.c}-cv" aria-hidden="true"></canvas>
    <span class="${v.c}-tag">Canvas 2D · sine refract</span>
    <span class="${v.c}-hint" data-hint>click to ripple</span>
  </div>
  <div class="${v.c}-ctls">
    <label class="${v.c}-ctl"><span>Cell</span><input type="range" min="8" max="30" step="1" value="14" data-r="cell" aria-label="Band cell width in pixels"><output data-o="cell">14</output></label>
    <label class="${v.c}-ctl"><span>Amp</span><input type="range" min="0" max="26" step="1" value="12" data-r="amp" aria-label="Wave amplitude in pixels"><output data-o="amp">12</output></label>
    <label class="${v.c}-ctl"><span>Speed</span><input type="range" min="2" max="20" step="1" value="9" data-r="speed" aria-label="Wave speed multiplier"><output data-o="speed">0.9×</output></label>
  </div>
  <div class="${v.c}-foot"><code data-out>— bands · amp 12 px · 0.9×</code><button type="button" data-act>Ripple ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:${W(v)}px;display:flex;flex-direction:column;gap:9px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-plate{position:relative;height:${v.sz === "lg" ? 172 : v.sz === "sm" ? 138 : 152}px;border-radius:calc(${R(v)} * .7);
  overflow:hidden;cursor:crosshair;isolation:isolate;touch-action:manipulation;
  border:1px solid color-mix(in srgb,currentColor 12%,transparent);
  background:radial-gradient(110% 130% at 62% 32%,#101720,#06070a 78%)}
.${v.c}-cv{position:absolute;inset:0;display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:9px;bottom:8px;font-family:${MONO};font-size:7.5px;letter-spacing:.14em;
  text-transform:uppercase;color:rgba(246,241,228,.6);pointer-events:none}
.${v.c}-hint{position:absolute;right:9px;top:8px;font-family:${MONO};font-size:7.5px;letter-spacing:.1em;
  text-transform:uppercase;color:rgba(246,241,228,.42);pointer-events:none;transition:opacity .2s}
.${v.c}-ctls{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.${v.c}-ctl{display:flex;flex-direction:column;gap:2px;min-width:0;min-height:34px;
  padding:4px 7px 5px;border-radius:calc(${R(v)} * .45);
  background:color-mix(in srgb,currentColor 6%,transparent);
  border:1px solid color-mix(in srgb,currentColor 10%,transparent)}
.${v.c}-ctl span{font-family:${MONO};font-size:7px;letter-spacing:.14em;text-transform:uppercase;opacity:.55}
.${v.c}-ctl input{width:100%;height:14px;margin:1px 0 0;accent-color:var(--accent);cursor:pointer}
.${v.c}-ctl output{font-family:${MONO};font-size:8px;font-variant-numeric:tabular-nums;opacity:.8}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-hint{opacity:.9}
  .${v.c}-ctl input{scroll-behavior:auto}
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
var rCell = box.querySelector('[data-r="cell"]');
var rAmp = box.querySelector('[data-r="amp"]');
var rSpeed = box.querySelector('[data-r="speed"]');
var oCell = box.querySelector('[data-o="cell"]');
var oAmp = box.querySelector('[data-o="amp"]');
var oSpeed = box.querySelector('[data-o="speed"]');
var btn = box.querySelector("[data-act]");
var DPR = Math.min(window.devicePixelRatio || 1, 1.5);
var W = 2, H = 2, raf = 0, live = true, frames = 0, hits = 0;
var cell = 14, amp = 12, speed = 0.9;
var ripples = [];
var reduced = false;
try { reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (err) {}
box.dataset.mode = reduced ? "still" : "live";

function accent() {
  var s = "";
  try { s = (getComputedStyle(box).getPropertyValue("--accent") || "").trim(); } catch (err) {}
  var m = /^#?([0-9a-f]{6})$/i.exec(s);
  if (!m) return [14, 116, 144];
  var h = m[1];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
function size() {
  var r = plate.getBoundingClientRect();
  W = Math.max(2, Math.round((r.width || 300) * DPR));
  H = Math.max(2, Math.round((r.height || 150) * DPR));
  cv.width = W; cv.height = H;
}
function bandsNow() { return Math.max(8, Math.round(W / (cell * DPR))); }
function report() {
  var txt = bandsNow() + " bands · amp " + amp + " px · " + speed.toFixed(1) + "×";
  if (reduced) txt += " · still";
  if (out) out.textContent = txt;
}
function paint(ms) {
  var t = (ms || 0) / 1000;
  var a = accent();
  var g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#0a0c11");
  g.addColorStop(1, "#060709");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  var glow = ctx.createRadialGradient(W * 0.62, H * 0.3, 0, W * 0.62, H * 0.3, Math.max(W, H) * 0.95);
  glow.addColorStop(0, "rgba(" + a[0] + "," + a[1] + "," + a[2] + ",.3)");
  glow.addColorStop(1, "rgba(6,7,10,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  var c = Math.max(8, cell) * DPR;
  var N = bandsNow();
  var step = Math.max(3, Math.round(c * 0.3));
  var ampPx = amp * DPR;
  var ph = t * speed * 1.7;
  var freq = (Math.PI * 2) / Math.max(1, H * 0.74);

  for (var k = ripples.length - 1; k >= 0; k -= 1) {
    if (t - ripples[k].t > 2.8) ripples.splice(k, 1);
  }

  ctx.lineCap = "butt";
  for (var i = 0; i < N; i += 1) {
    var x0 = (i + 0.5) * (W / N);
    var bell = Math.sin((i + 0.5) / N * Math.PI);
    var alpha = 0.07 + 0.4 * bell;
    if (i % 7 === 3) {
      ctx.strokeStyle = "rgba(246,241,228," + (alpha * 0.62).toFixed(3) + ")";
    } else {
      ctx.strokeStyle = "rgba(" + a[0] + "," + a[1] + "," + a[2] + "," + alpha.toFixed(3) + ")";
    }
    ctx.lineWidth = Math.max(1.2 * DPR, (W / N) * 0.34);
    ctx.beginPath();
    for (var y = -step; y <= H + step; y += step) {
      var wx = ampPx * Math.sin(y * freq + ph + i * 0.17);
      var dx = 0;
      for (var q = 0; q < ripples.length; q += 1) {
        var rp = ripples[q];
        var age = t - rp.t;
        if (age < 0 || age > 2.8) continue;
        var radius = age * 190 * DPR;
        var ddx = x0 + wx - rp.x;
        var ddy = y - rp.y;
        var d = Math.sqrt(ddx * ddx + ddy * ddy) || 1;
        var band = Math.exp(-((d - radius) * (d - radius)) / (2 * 20 * DPR * 20 * DPR));
        var fall = Math.exp(-age * 1.15);
        var gg = band * fall;
        if (gg > 0.004) dx += (ddx / d) * gg * 26 * DPR;
      }
      var px = x0 + wx + dx;
      if (y === -step) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();
  }

  for (var q2 = 0; q2 < ripples.length; q2 += 1) {
    var rp2 = ripples[q2];
    var age2 = t - rp2.t;
    if (age2 < 0 || age2 > 2.8) continue;
    var rad = age2 * 190 * DPR;
    var fade = Math.exp(-age2 * 1.35);
    ctx.beginPath();
    ctx.arc(rp2.x, rp2.y, Math.max(1, rad), 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(246,238,220," + (0.34 * fade).toFixed(3) + ")";
    ctx.lineWidth = Math.max(1, 1.4 * DPR);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rp2.x, rp2.y, Math.max(1, rad * 0.72), 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(" + a[0] + "," + a[1] + "," + a[2] + "," + (0.32 * fade).toFixed(3) + ")";
    ctx.stroke();
  }

  ctx.beginPath();
  for (var x = 0; x <= W; x += 4 * DPR) {
    var yy = H * 0.64 + ampPx * 0.5 * Math.sin(x * 0.011 + ph * 1.25);
    if (x === 0) ctx.moveTo(x, yy);
    else ctx.lineTo(x, yy);
  }
  ctx.strokeStyle = "rgba(246,238,220,.16)";
  ctx.lineWidth = Math.max(1, DPR);
  ctx.stroke();
}
var elapsedMs = 0, lastWaveMs = (window.performance || Date).now();
function frame() {
  raf = 0;
  if (!box.isConnected) { stop(); return; }
  /* only the loop counts itself, so a still frame repainted on a resize
     can never be mistaken for a running animation */
  frames += 1;
  box.dataset.frames = String(frames);
  var now = (window.performance || Date).now();
  var spd = parseFloat(getComputedStyle(root).getPropertyValue("--speed-factor"));
  spd = isFinite(spd) && spd > 0 ? spd : 1;
  elapsedMs += Math.min(100, Math.max(0, now - lastWaveMs)) * spd;
  lastWaveMs = now;
  paint(elapsedMs);
  if (live && !reduced) raf = window.requestAnimationFrame(frame);
}
root.addEventListener("pg:tune", function () {
  if (box.isConnected && (reduced || !live)) paint(elapsedMs);
});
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
function sync() {
  cell = Number(rCell && rCell.value) || 14;
  amp = Number(rAmp && rAmp.value) || 0;
  speed = (Number(rSpeed && rSpeed.value) || 9) / 10;
  if (oCell) oCell.textContent = String(cell);
  if (oAmp) oAmp.textContent = String(amp);
  if (oSpeed) oSpeed.textContent = speed.toFixed(1) + "×";
  report();
  if (reduced) paint((window.performance || Date).now());
}
function seed(x, y) {
  ripples.push({ x: x, y: y, t: (window.performance || Date).now() / 1000 });
  if (ripples.length > 5) ripples.shift();
  hits += 1;
  if (hint) hint.textContent = hits + (hits === 1 ? " ripple" : " ripples");
  if (reduced) paint((window.performance || Date).now());
}
[rCell, rAmp, rSpeed].forEach(function (el) {
  if (el) el.addEventListener("input", sync);
});
plate.addEventListener("pointerdown", function (e) {
  var r = plate.getBoundingClientRect();
  if (!r.width || !r.height) return;
  seed((e.clientX - r.left) * DPR, (e.clientY - r.top) * DPR);
  start();
});
if (btn) btn.addEventListener("click", function () {
  ripples.length = 0;
  seed((W || 2) * 0.5, (H || 2) * 0.56);
  start();
});
if (window.IntersectionObserver) {
  /* The observer is the pause switch, not the start switch. A mount that is
     still being measured can report a zero rect once; the delayed re-check
     only restarts a piece that is genuinely inside the viewport, and it runs
     once per pause, so a card left offscreen stays paused. */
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
      if (reduced) stop();
      start();
      report();
    };
    if (mq.addEventListener) mq.addEventListener("change", onMq);
  } catch (err) {}
}
size();
sync();
start();`;
  }
});

/* ============================================================
   2 · SPINE STACK · 3D & Perspective
   ------------------------------------------------------------
   Five books standing on a shelf, drawn as planes: the spine is
   the front face, the page block is a sibling turned 90° behind
   its right edge, and the whole row lives inside one 820 px
   perspective. The pointer writes one pair of angles on the row,
   so the shelf leans with the hand; pointing at a spine lifts
   that book forward by 20 px and its foil sweeps once. A click
   opens the colophon printed inside that cover, and a second
   click closes it. Every spine is a real button with its own
   aria-expanded state.
   ============================================================ */
const BOOKS = [
  { t: "Grid &amp; Grain", sp: "Grid &amp; Grain", a: "I. Kestrel", h: 0.92, w: 35, dh: 0, col: "Set in Marr Text and Atlas Mono. Printed offset on 120 gsm Fenwick Cream, sewn on three tapes and stamped in champagne foil." },
  { t: "The Quiet Machine", sp: "Quiet Machine", a: "R. Voss", h: 0.98, w: 38, dh: 26, col: "Bound in Brillianta cloth over 2 mm board. The jacket is uncoated, the spine blind-embossed, and the colophon set in 8 pt italic." },
  { t: "Signal / Noise", sp: "Signal / Noise", a: "A. Maren", h: 0.88, w: 32, dh: 164, col: "Two inks on a warm white stock, with a foil rule at the head and a letterpress number stamped on the colophon page." },
  { t: "Paper Systems", sp: "Paper Systems", a: "T. Okada", h: 0.95, w: 36, dh: 252, col: "A working manual: 240 pages, section-sewn, with a dotted register printed inside the cover and a foil monogram on the spine." },
  { t: "North Light", sp: "North Light", a: "S. Halden", h: 1, w: 34, dh: 318, col: "Photographs printed duotone on 150 gsm matte, cased in linen, the spine stamped once and left otherwise bare." }
];

FX({
  cat: "3D & Perspective", slug: "spine-stack-3d", name: "Spine stack", seed: 733, count: 24,
  tags: "book spine stack shelf 3d perspective stripe press foil sheen tilt hover lift colophon letterpress publisher library spine-out books",
  note: "Five books standing on a shelf, built as planes rather than stripes: each spine is the front face and its page block is a sibling turned 90° behind the right edge, all inside one 820 px perspective. The pointer writes one pair of angles on the row, so the shelf leans with the hand; pointing at a spine lifts it 20 px forward and runs one specular foil sweep across it. Click a spine to open the colophon printed inside its cover, click again to close.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage tabindex="0" role="group" aria-label="Five book spines on a shelf. Point to tilt the row, tab to a spine and press Enter for its colophon.">
    <span class="${v.c}-glow" aria-hidden="true"></span>
    <div class="${v.c}-row" data-row>
      ${BOOKS.map((b, i) => `<button type="button" class="${v.c}-book" data-book="${i}" style="--i:${i};--h:${b.h};--w:${b.w}px;--dh:${b.dh}" aria-expanded="false" aria-controls="${v.c}-note" data-bt="${b.t}" data-ba="${b.a}" data-bc="${b.col}">
        <span class="${v.c}-spine">
          <span class="${v.c}-band" aria-hidden="true"></span>
          <b>${b.sp}</b>
          <i>${b.a}</i>
          <span class="${v.c}-mark" aria-hidden="true"></span>
          <span class="${v.c}-foil" aria-hidden="true"></span>
        </span>
        <span class="${v.c}-page" aria-hidden="true"></span>
      </button>`).join("\n      ")}
    </div>
    <span class="${v.c}-shelf" aria-hidden="true"></span>
  </div>
  <div class="${v.c}-note" id="${v.c}-note">
    <div class="${v.c}-notein">
      <div class="${v.c}-body">
        <p class="${v.c}-eyebrow" data-ne>Colophon</p>
        <p class="${v.c}-title" data-nt>Pick a spine</p>
        <p class="${v.c}-col" data-nc>Each spine opens the note printed inside its cover: the type, the paper and the binding.</p>
      </div>
    </div>
  </div>
  <div class="${v.c}-foot"><code data-out>5 spines · tilt −19°</code><button type="button" data-act>Tilt ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    const base = R(v);
    const small = R(v) === "999px" ? "22px" : base;
    const bk = v.sz === "lg" ? 186 : v.sz === "sm" ? 150 : 168;
    const tit = v.sz === "lg" ? "9.5" : v.sz === "sm" ? "7.5" : "8.5";
    const aut = v.sz === "lg" ? "6.5" : v.sz === "sm" ? "5.5" : "6";
    const top = v.sz === "lg" ? 22 : v.sz === "sm" ? 16 : 20;
    return `.${v.c}{--bk:${bk}px;width:100%;max-width:${W(v)}px;display:flex;flex-direction:column;gap:9px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${base}}
.${v.c}-stage{position:relative;height:${v.sz === "lg" ? 248 : v.sz === "sm" ? 206 : 226}px;
  border-radius:${small};overflow:hidden;isolation:isolate;touch-action:manipulation;
  border:1px solid color-mix(in srgb,currentColor 11%,transparent);
  background:radial-gradient(120% 105% at 50% -4%,color-mix(in srgb,var(--accent) 15%,#0b0b10 85%),#07080b 74%);
  perspective:820px;perspective-origin:50% 40%}
.${v.c}-stage:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-glow{position:absolute;left:8%;right:8%;top:0;height:34%;
  background:radial-gradient(60% 100% at 50% 0%,color-mix(in srgb,var(--accent) 26%,transparent),transparent 72%);
  filter:blur(8px);opacity:.7;pointer-events:none}
.${v.c}-row{position:absolute;left:50%;bottom:34px;transform:translateX(calc(-50% - 6px))
  rotateX(calc(var(--ty,0) * 4deg)) rotateY(calc(-19deg + var(--tx,0) * 7deg));
  transform-style:preserve-3d;display:flex;align-items:flex-end;gap:4px;
  transition:transform 420ms ${OUT};will-change:transform}
.${v.c}-book{position:relative;width:var(--w,35px);height:calc(var(--h,1) * var(--bk,168px));border:0;padding:0;
  background:none;cursor:pointer;transform-style:preserve-3d;
  transform:translateZ(calc(var(--i) * 2px));
  transition:transform 320ms ${OUT};-webkit-tap-highlight-color:transparent}
.${v.c}-book:focus{outline:none}
.${v.c}-spine{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;
  justify-content:space-between;padding:10px 0 9px;overflow:hidden;
  border-radius:2px 3px 3px 2px;color:#0c0c10;
  background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 46%,#08090c),
    color-mix(in srgb,var(--accent) 84%,#ffffff 4%) 42%,color-mix(in srgb,var(--accent) 54%,#000) 100%);
  background:linear-gradient(90deg,
    hsl(from var(--accent) calc(h + var(--dh,0)) s calc(l * .56)) 0%,
    hsl(from var(--accent) calc(h + var(--dh,0)) s calc(l * .82)) 40%,
    hsl(from var(--accent) calc(h + var(--dh,0)) s calc(l * .48)) 100%);
  box-shadow:inset 2px 0 0 rgba(255,255,255,.24),inset -2px 0 0 rgba(0,0,0,.5),
    0 16px 22px -18px #000}
.${v.c}-book:focus-visible .${v.c}-spine{box-shadow:0 0 0 2px var(--accent),inset 2px 0 0 rgba(255,255,255,.28),0 16px 22px -18px #000}
.${v.c}-book[aria-expanded="true"]{transform:translateZ(calc(var(--i) * 2px + 26px)) translateY(-7px)}
.${v.c}-book[aria-expanded="true"] .${v.c}-spine{box-shadow:0 0 0 1.5px #efe0bc,inset 2px 0 0 rgba(255,255,255,.3),0 20px 26px -18px #000}
.${v.c}-book:hover,.${v.c}-book:focus-visible{transform:translateZ(calc(var(--i) * 2px + 20px)) translateY(-9px)}
.${v.c}-book:hover .${v.c}-foil,.${v.c}-book:focus-visible .${v.c}-foil{animation:${v.c}-sheen .9s ${OUT} both}
@media (hover:hover) and (pointer:fine){
  .${v.c}-row:hover .${v.c}-book:not(:hover){opacity:.86}
}
.${v.c}-spine b,.${v.c}-spine i{writing-mode:vertical-rl;text-orientation:mixed;white-space:nowrap;
  text-shadow:0 1px 0 rgba(255,255,255,.28),0 -1px 0 rgba(0,0,0,.42)}
.${v.c}-spine b{font-family:"Inter",system-ui,sans-serif;font-weight:650;font-size:${tit}px;
  letter-spacing:.01em;color:#f7ead0;margin-top:${top}px;line-height:1.1}
.${v.c}-spine i{font-style:normal;font-family:${MONO};font-size:${aut}px;letter-spacing:.14em;
  text-transform:uppercase;color:rgba(247,234,208,.76)}
.${v.c}-band{position:absolute;left:0;right:0;top:12px;height:3px;
  background:linear-gradient(90deg,#8a6f3f,#e7d6ae 38%,#a9874e 66%,#f4e8cd);
  box-shadow:0 1px 0 rgba(0,0,0,.35);opacity:.9}
.${v.c}-mark{width:5px;height:5px;border-radius:1px;background:#f4e8cd;opacity:.8;
  box-shadow:0 0 0 .5px rgba(0,0,0,.35)}
.${v.c}-foil{position:absolute;inset:0;pointer-events:none;opacity:0;mix-blend-mode:screen;
  background:linear-gradient(104deg,transparent 28%,rgba(255,255,255,.62) 45%,
    rgba(255,255,255,.08) 52%,transparent 66%);transform:translateX(-130%)}
@keyframes ${v.c}-sheen{0%{opacity:.95;transform:translateX(-130%)}100%{opacity:0;transform:translateX(130%)}}
.${v.c}-page{position:absolute;left:100%;top:7px;bottom:7px;width:20px;transform-origin:0 50%;
  transform:rotateY(90deg);border-radius:0 1px 1px 0;
  background:repeating-linear-gradient(180deg,#f2ead8 0 1px,#d7cbb2 2px);
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)}
.${v.c}-shelf{position:absolute;left:7%;right:7%;bottom:26px;height:8px;border-radius:2px;
  background:linear-gradient(180deg,color-mix(in srgb,currentColor 20%,#0b0b10),#05060a);
  box-shadow:0 12px 20px -12px #000,inset 0 1px 0 color-mix(in srgb,currentColor 24%,transparent)}
.${v.c}-note{max-height:0;overflow:hidden;opacity:0;
  transition:max-height .42s ${OUT},opacity .28s linear}
.${v.c}.is-open .${v.c}-note{max-height:180px;opacity:1}
.${v.c}-notein{overflow:hidden;transform:translateY(-4px);transition:transform .38s ${OUT}}
.${v.c}.is-open .${v.c}-notein{transform:none}
.${v.c}-body{border-top:1px dashed color-mix(in srgb,currentColor 22%,transparent);padding-top:8px}
.${v.c}-eyebrow{margin:0;font-family:${MONO};font-size:7.5px;letter-spacing:.18em;
  text-transform:uppercase;opacity:.55}
.${v.c}-title{margin:2px 0 3px;font-family:Georgia,"Iowan Old Style",serif;
  font-size:${v.sz === "lg" ? 14 : 13}px;letter-spacing:-.01em;line-height:1.3}
.${v.c}-col{margin:0;font-family:Georgia,"Iowan Old Style",serif;font-size:10.5px;
  line-height:1.5;opacity:.72}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-row,.${v.c}-book,.${v.c}-note,.${v.c}-notein{transition:none}
  .${v.c}-book:hover .${v.c}-foil{animation:none}
  .${v.c}-book:hover{transform:translateZ(calc(var(--i) * 2px))}
}`;
  },
  wire: (v) => {
    return `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var row = box.querySelector("[data-row]");
var note = box.querySelector("#${v.c}-note");
var books = [].slice.call(box.querySelectorAll("[data-book]"));
var ne = box.querySelector("[data-ne]");
var nt = box.querySelector("[data-nt]");
var nc = box.querySelector("[data-nc]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var open = -1, tx = 0, ty = 0;
function pad(n) { return n < 10 ? "0" + n : "" + n; }
function report() {
  var txt = books.length + " spines · ";
  txt += open < 0 ? "tilt " + Math.round(-19 + tx * 7) + "°" : "open " + pad(open + 1);
  if (out) out.textContent = txt;
  box.dataset.open = String(open);
}
function tilt(nx, ny) {
  tx = Math.max(-1, Math.min(1, nx));
  ty = Math.max(-1, Math.min(1, ny));
  row.style.setProperty("--tx", tx.toFixed(3));
  row.style.setProperty("--ty", ty.toFixed(3));
  report();
}
function closeNote() {
  open = -1;
  box.classList.remove("is-open");
  books.forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
  if (ne) ne.textContent = "Colophon";
  if (nt) nt.textContent = "Pick a spine";
  if (nc) nc.textContent = "Each spine opens the note printed inside its cover: the type, the paper and the binding.";
  report();
}
stage.addEventListener("pointermove", function (e) {
  var r = stage.getBoundingClientRect();
  if (!r.width || !r.height) return;
  tilt(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
});
stage.addEventListener("pointerleave", function () { tilt(0, 0); });
stage.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    tilt(tx + (e.key === "ArrowLeft" ? -0.2 : 0.2), ty);
  } else if (e.key === "Home") {
    e.preventDefault();
    tilt(0, 0);
  }
});
books.forEach(function (b, i) {
  b.addEventListener("click", function () {
    if (open === i) { closeNote(); return; }
    open = i;
    books.forEach(function (x, j) { x.setAttribute("aria-expanded", j === i ? "true" : "false"); });
    box.classList.add("is-open");
    if (ne) ne.textContent = "Colophon · " + pad(i + 1);
    if (nt) nt.textContent = b.getAttribute("data-bt") + " — " + b.getAttribute("data-ba");
    if (nc) nc.textContent = b.getAttribute("data-bc");
    report();
  });
});
if (btn) btn.addEventListener("click", function () {
  tilt(0, 0);
  closeNote();
});
if (note) note.setAttribute("aria-live", "polite");
report();`;
  }
});

/* ============================================================
   3 · FOIL TICKET · Buttons
   ------------------------------------------------------------
   Two ticket buttons on one punched card. The primary is
   letterpress: a champagne-foil label clipped out of a moving
   gradient, a dotted register ring four pixels inside the edge,
   and an embossed shell that gives 3% and a pixel on press. The
   secondary is debossed ink on the raw plate. Both keep a 44 px
   hit height, both answer the keyboard, and the stub counts the
   presses in tabular figures. The card itself is masked at the
   left and right edges so the punches are cut, not drawn.
   ============================================================ */
FX({
  cat: "Buttons", slug: "foil-ticket-btn", name: "Foil ticket button", seed: 734, count: 24, accent: "#a8854e",
  tags: "foil ticket button champagne gold letterpress embossed debossed dotted perforated punch press tactile 0.97 44px hit area square stamp admission",
  note: "A letterpress ticket, not a gradient chip: the label is champagne foil cut out of a moving gradient, the register ring is a 1.5 px dotted border four pixels inside the edge, and the shell is embossed with two inset shadows. Pressing gives 3% and one pixel, in 120 ms, at a 44 px hit height; the stub counts presses in tabular figures. The card is masked at both edges so the punches are cut out of it rather than drawn on.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-ticket">
    <div class="${v.c}-head"><span>Admit one</span><span class="${v.c}-seat">Row C · 14</span></div>
    <div class="${v.c}-acts">
      <button type="button" class="${v.c}-btn ${v.c}-btn--primary" data-issue>
        <span class="${v.c}-foil">Issue pass</span>
        <span class="${v.c}-dots" aria-hidden="true"></span>
        <span class="${v.c}-flash" aria-hidden="true"></span>
      </button>
      <button type="button" class="${v.c}-btn ${v.c}-btn--ghost" data-void>
        <span class="${v.c}-deboss">Void</span>
        <span class="${v.c}-dots" aria-hidden="true"></span>
      </button>
    </div>
    <p class="${v.c}-stub"><b data-count>0</b> pressed · <span data-state>ready</span></p>
  </div>
  <div class="${v.c}-foot"><code data-out>0.97 press · 44 px hit</code><button type="button" data-act>Reset ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    const base = R(v);
    return `.${v.c}{width:100%;max-width:${W(v)}px;display:flex;flex-direction:column;gap:9px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${base}}
.${v.c}-ticket{position:relative;display:flex;flex-direction:column;gap:11px;padding:12px 12px 10px;
  border-radius:${base === "999px" ? "24px" : base};color:#f2e7cf;
  background:linear-gradient(168deg,#181a20,#0a0b0e 88%);
  border:1px solid color-mix(in srgb,#ffffff 12%,transparent);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 14px 24px -20px #000;
  -webkit-mask-image:radial-gradient(circle 6px at 0 58%,#0000 96%,#000 100%),radial-gradient(circle 6px at 100% 58%,#0000 96%,#000 100%);
  mask-image:radial-gradient(circle 6px at 0 58%,#0000 96%,#000 100%),radial-gradient(circle 6px at 100% 58%,#0000 96%,#000 100%);
  -webkit-mask-composite:source-in;mask-composite:intersect}
.${v.c}-head{display:flex;align-items:center;justify-content:space-between;gap:8px;
  font-family:${MONO};font-size:7.5px;letter-spacing:.18em;text-transform:uppercase;
  color:rgba(242,231,207,.6)}
.${v.c}-seat{color:rgba(232,212,164,.78)}
.${v.c}-acts{display:flex;gap:8px;flex-wrap:wrap}
.${v.c}-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;
  min-height:44px;padding:12px 18px;border-radius:${base === "999px" ? "999px" : base};
  font:inherit;font-size:${FSZ(v)};font-weight:600;letter-spacing:.01em;line-height:1;
  border:1px solid transparent;cursor:pointer;overflow:hidden;isolation:isolate;
  -webkit-tap-highlight-color:transparent;touch-action:manipulation;
  transition:transform 120ms ${EZ(v)},box-shadow 140ms linear,background-color 140ms linear,color 140ms linear}
.${v.c}-btn--primary{color:#f8eed6;
  background:linear-gradient(180deg,#24262e,#0f1014);
  border-color:color-mix(in srgb,#d8bd85 38%,transparent);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 -2px 0 rgba(0,0,0,.42),
    0 8px 16px -10px #000}
@media (hover:hover) and (pointer:fine){
  .${v.c}-btn--primary:hover{background:linear-gradient(180deg,#2a2d36,#12131a)}
}
.${v.c}-btn--ghost{background:transparent;color:#efe6d2;
  border-color:color-mix(in srgb,#efe6d2 26%,transparent);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.03)}
.${v.c}-btn--ghost:hover{border-color:color-mix(in srgb,#efe6d2 56%,transparent);
  background:color-mix(in srgb,#efe6d2 6%,transparent)}
.${v.c}-btn:active,.${v.c}-btn.is-down{transform:translateY(1px) scale(.97);
  box-shadow:inset 0 2px 5px rgba(0,0,0,.55),0 2px 4px -2px #000;
  transition-duration:70ms}
.${v.c}-btn:focus-visible{outline:2px solid #e8d4a4;outline-offset:3px}
.${v.c}-foil{position:relative;z-index:1;
  background:linear-gradient(104deg,#8d7139 0%,#f6e9c9 18%,#b8914f 36%,#fff7e4 54%,#a37f45 74%,#f3e5c4 100%);
  background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 1px 0 rgba(0,0,0,.5))}
.${v.c}-btn:hover .${v.c}-foil,.${v.c}-btn:focus-visible .${v.c}-foil{animation:${v.c}-foilsweep .9s ${EZ(v)}}
.${v.c}-deboss{position:relative;z-index:1;
  text-shadow:0 1px 0 rgba(255,255,255,.12),0 -1px 0 rgba(0,0,0,.62)}
@keyframes ${v.c}-foilsweep{0%{background-position:110% 0}100%{background-position:-10% 0}}
.${v.c}-dots{position:absolute;inset:4px;border:1.5px dotted color-mix(in srgb,#e8d4a4 44%,transparent);
  border-radius:inherit;pointer-events:none;opacity:.75;transition:opacity .2s linear}
.${v.c}-btn:hover .${v.c}-dots{opacity:1}
.${v.c}-flash{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;
  background:radial-gradient(circle at 50% 50%,rgba(255,247,228,.5),transparent 62%)}
.${v.c}.is-stamped .${v.c}-btn--primary .${v.c}-flash{animation:${v.c}-stamp .5s ${OUT}}
@keyframes ${v.c}-stamp{0%{opacity:.85;transform:scale(.9)}100%{opacity:0;transform:scale(1.35)}}
.${v.c}-stub{display:flex;align-items:center;gap:5px;margin:0;padding-top:8px;
  border-top:1px dashed color-mix(in srgb,#e8d4a4 24%,transparent);
  font-family:${MONO};font-size:8px;letter-spacing:.12em;text-transform:uppercase;
  color:rgba(242,231,207,.5)}
.${v.c}-stub b{font-weight:500;color:#f0e2bd;font-variant-numeric:tabular-nums}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-btn{transition:none}
  .${v.c}-btn:active,.${v.c}-btn.is-down{transform:none}
  .${v.c}-btn:hover .${v.c}-foil{animation:none}
  .${v.c}.is-stamped .${v.c}-btn--primary .${v.c}-flash{animation:none;opacity:0}
}`;
  },
  wire: (v) => {
    return `var box = root.querySelector(".${v.c}");
var issue = box.querySelector("[data-issue]");
var voidBtn = box.querySelector("[data-void]");
var btns = [issue, voidBtn].filter(Boolean);
var countEl = box.querySelector("[data-count]");
var stateEl = box.querySelector("[data-state]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var presses = 0;
function stamp(el, word) {
  presses += 1;
  if (countEl) countEl.textContent = String(presses);
  if (stateEl) stateEl.textContent = word;
  if (out) out.textContent = "pressed " + presses + "× · 0.97";
  box.dataset.presses = String(presses);
  box.classList.add("is-stamped");
  window.setTimeout(function () { box.classList.remove("is-stamped"); }, 520);
}
btns.forEach(function (b) {
  var down = function () { b.classList.add("is-down"); };
  var up = function () { b.classList.remove("is-down"); };
  b.addEventListener("pointerdown", down);
  b.addEventListener("pointerup", up);
  b.addEventListener("pointerleave", up);
  b.addEventListener("pointercancel", up);
  b.addEventListener("keydown", function (e) {
    if (e.key === " " || e.key === "Enter") down();
  });
  b.addEventListener("keyup", up);
  b.addEventListener("blur", up);
  b.addEventListener("click", function () {
    stamp(b, b === issue ? "issued" : "voided");
  });
});
if (btn) btn.addEventListener("click", function () {
  presses = 0;
  if (countEl) countEl.textContent = "0";
  if (stateEl) stateEl.textContent = "ready";
  if (out) out.textContent = "0.97 press · 44 px hit";
  box.dataset.presses = "0";
  box.classList.remove("is-stamped");
});
box.dataset.presses = "0";`;
  }
});

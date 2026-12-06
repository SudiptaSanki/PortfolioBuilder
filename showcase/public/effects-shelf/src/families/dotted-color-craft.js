import { R, FSZ, EZ, DR, fill, fillHover, FX } from "../core/engine.js";

/* ============================================================
   DOTTED BUTTONS & COLOUR CRAFT — four families cut from two
   places: the dot-lattice and ticket printing that hardware and
   transit interfaces have always used, and the colour work the
   CSS Color 4/5 specs finally make native (oklch, relative colour,
   color-mix, Display-P3).

   The rules these pieces put on the shelf:
     · a dotted border is a dash pattern with round caps, so the dots
       follow the radius exactly and dashoffset is the march
     · a perforation is a mask, never a picture of one
     · a halftone is one repeating radial behind a moving mask
     · a shadow in the accent's own hue reads as colour, a black one
       reads as dirt
     · a tone pair solves contrast before a single pixel is painted
     · a P3 chip is the same token with more chroma, not a new token

   Registered with FX so the 6,061 ids already on the shelf do not
   move; these run their own 24-step ladder afterwards:
   4 families x 24 variants = 96 pieces, 6,157 in total.
   ============================================================ */

export const OUT = "cubic-bezier(.16,1,.3,1)";
export const PULL = "cubic-bezier(.22,1.3,.36,1)";

/* The dotted ring runs four pixels inside the border, so its rect
   radius is the button's radius less that inset. */
const ringR = (v) => Math.max(1, parseInt(R(v), 10) - 4) + "px";

/* ------------------------------------------------------------
   Ten surfaces, shared by the ticket, the card and the status
   panel so the variant ladder is visible on all three. Only the
   background, the edge, the border and the base ink live here;
   every secondary line inside a piece is mixed from currentColor,
   which is why one table serves a light and a dark finish.
   ------------------------------------------------------------ */
const SHELL = {
  solid: {
    bg: "linear-gradient(158deg,color-mix(in srgb,var(--accent) 94%,#0b0b0f),color-mix(in srgb,var(--accent-dark) 90%,#08080b))",
    border: "1px solid color-mix(in srgb,var(--accent-dark) 72%,#000)",
    ink: "var(--accent-ink)", edge: "0 20px 32px -26px rgba(0,0,0,.85)"
  },
  soft: {
    bg: "linear-gradient(160deg,color-mix(in srgb,var(--accent-soft) 24%,#101014),#0e0e12 80%)",
    border: "1px solid color-mix(in srgb,var(--accent) 28%,transparent)",
    ink: "#f4f4f5", edge: "0 18px 30px -28px rgba(0,0,0,.8)"
  },
  outline: {
    bg: "linear-gradient(180deg,#0f0f14,#0b0b0f)",
    border: "1px solid color-mix(in srgb,var(--accent) 54%,transparent)",
    ink: "#f4f4f5", edge: "0 0 0 1px color-mix(in srgb, var(--accent) 12%, transparent)"
  },
  gradient: {
    bg: "linear-gradient(152deg,color-mix(in srgb,var(--accent) 64%,#0c0c10),#0c0c10 76%)",
    border: "1px solid color-mix(in srgb,#ffffff 12%,transparent)",
    ink: "#f4f4f5", edge: "0 22px 36px -28px var(--accent-glow)"
  },
  glow: {
    bg: "radial-gradient(130% 130% at 50% -20%,color-mix(in srgb,var(--accent) 32%,#0d0d11),#0a0a0d 70%)",
    border: "1px solid color-mix(in srgb,var(--accent) 34%,transparent)",
    ink: "#f4f4f5", edge: "0 24px 40px -26px var(--accent-glow)"
  },
  duotone: {
    bg: "linear-gradient(150deg,var(--accent-soft),#fbf7ef 78%)",
    border: "1px solid color-mix(in srgb,var(--accent) 22%,transparent)",
    ink: "#14161a", edge: "0 20px 32px -28px rgba(0,0,0,.55)"
  },
  rim: {
    bg: "linear-gradient(#12141b,#0e1016) padding-box,conic-gradient(from 140deg,var(--accent),#ffffff,var(--accent),#0b0f16,var(--accent)) border-box",
    border: "1.5px solid transparent",
    ink: "#f4f6fb", edge: "0 22px 36px -28px var(--accent-glow)"
  },
  ghost: {
    bg: "color-mix(in srgb,#f4f4f5 4%,transparent)",
    border: "1px dashed color-mix(in srgb,currentColor 22%,transparent)",
    ink: "inherit", edge: "none"
  },
  ink: {
    bg: "linear-gradient(180deg,#ffffff,#f1f1f3)",
    border: "1px solid color-mix(in srgb,#09090b 12%,transparent)",
    ink: "#09090b", edge: "0 16px 28px -26px rgba(0,0,0,.5)"
  },
  frost: {
    bg: "color-mix(in srgb,#f4ead6 9%,transparent)",
    border: "1px solid color-mix(in srgb,#ffffff 20%,transparent)",
    ink: "#f4f4f5", edge: "0 18px 30px -28px rgba(0,0,0,.55)"
  }
};

const EDGE = (f) => (f.edge === "none" ? "" : f.edge + ",");

const STITCH_R = {
  a: (v) => Math.max(1, parseInt(R(v), 10) - 4) + "px",
  b: (v) => Math.max(1, parseInt(R(v), 10) - 8) + "px"
};

const DOTS = (n) => {
  let out = "";
  for (let i = 0; i < n; i += 1) out += "<i></i>";
  return out;
};

/* ============================================================
   1 · DOT-MATRIX BUTTON · Buttons
   ------------------------------------------------------------
   A button printed on a dot lattice. The border is an SVG rect
   stroked with `stroke-dasharray:.1 6.4` and round caps: one dot
   every 6.4 px, and the dots follow the real corner radius at any
   size because the rect carries it. Turning `stroke-dashoffset`
   is the march — no sprite, no background-position stepping.
   The hover fill is a single repeating radial dot grid revealed by
   a mask that travels with the pointer, and the ring of dots
   outside the button leans toward the pointer by a fraction of its
   distance, which is what makes a magnetic CTA feel magnetic.
   ============================================================ */
FX({
  cat: "Buttons", slug: "dot-matrix-btn", name: "Dot-matrix button", seed: 704, count: 24, accent: "#0f766e",
  tags: "dotted border dash round caps marching ants dot matrix lattice halftone perforated stamp edge magnetic pointer ring button",
  note: "The dotted border is a dash pattern with round caps on an SVG rect, so the dots follow the corner radius and stroke-dashoffset is the whole march. Inside it, a five-pixel lattice sits at 14% and a nine-pixel halftone blooms under the pointer through a mask that travels with it. Fourteen dots orbit the button and each leans toward the pointer by a quarter of the distance, then springs home. The stamped copy button below is a real perforation: two radial masks punch the tooth row, with nothing drawn.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-wrap">
    <button class="${v.c}-b" type="button">
      <svg class="${v.c}-ring" aria-hidden="true" focusable="false"><rect class="${v.c}-edge" x="0" y="0" width="100%" height="100%" rx="${ringR(v)}"/></svg>
      <span class="${v.c}-matrix" aria-hidden="true"></span>
      <span class="${v.c}-half" aria-hidden="true"></span>
      <span class="${v.c}-lead" aria-hidden="true"></span>
      <span class="${v.c}-label">Deploy preview</span>
      <span class="${v.c}-go" aria-hidden="true">→</span>
    </button>
    <span class="${v.c}-mag" aria-hidden="true">${DOTS(14)}</span>
  </div>
  <div class="${v.c}-foot">
    <button class="${v.c}-stamp" type="button"><i aria-hidden="true"></i><span>Copy accent</span></button>
    <span class="${v.c}-meta"><b data-dots>—</b> dots · <b>6.4</b>px march</span>
  </div>
</div>`,
  css: (v) => {
    const pad = v.sz === "lg" ? "16px 30px" : v.sz === "sm" ? "11px 18px" : "13px 23px";
    const lead = v.sz === "lg" ? 6 : 5;
    return `.${v.c}{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:318px;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-wrap{position:relative;display:inline-flex;padding:9px;max-width:100%}
.${v.c}-b{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:9px;
  min-height:44px;padding:${pad};border-radius:${R(v)};font:inherit;font-size:${FSZ(v)};font-weight:600;
  letter-spacing:-.01em;line-height:1;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;
  ${fill(v)};
  transition:background-color 140ms linear,border-color 140ms linear,color 140ms linear,transform 120ms ${OUT}}
.${v.c}-b:active{transform:scale(.975)}
.${v.c}-b:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
@media (hover:hover) and (pointer:fine){.${v.c}-b:hover{${fillHover(v)}}}
.${v.c}-ring{position:absolute;left:3px;top:3px;width:calc(100% - 6px);height:calc(100% - 6px);
  overflow:visible;pointer-events:none}
.${v.c}-edge{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;
  stroke-dasharray:.1 ${6.4 - 0.1};opacity:.58;
  animation:${v.c}-march ${DR(v)} linear infinite}
@keyframes ${v.c}-march{from{stroke-dashoffset:0}to{stroke-dashoffset:-6.4}}
.${v.c}-matrix{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:.14;
  background-image:radial-gradient(circle at 1.1px 1.1px,currentColor .9px,transparent 1.5px);
  background-size:5px 5px}
.${v.c}-half{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;
  background-image:radial-gradient(circle at 2px 2px,currentColor 1.7px,transparent 2.2px);
  background-size:9px 9px;
  -webkit-mask-image:radial-gradient(circle 64px at var(--mx,50%) var(--my,50%),#000 0,#0000 72%);
  mask-image:radial-gradient(circle 64px at var(--mx,50%) var(--my,50%),#000 0,#0000 72%);
  transition:opacity 200ms ${EZ(v)}}
@media (hover:hover) and (pointer:fine){.${v.c}-b:hover .${v.c}-half{opacity:.4}}
.${v.c}-lead{position:relative;flex:none;width:${lead}px;height:${lead}px;border-radius:50%;background:currentColor}
.${v.c}-lead::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:1px solid currentColor;opacity:.4;
  animation:${v.c}-ping 2.4s ${EZ(v)} infinite}
@keyframes ${v.c}-ping{0%{transform:scale(.55);opacity:.5}68%,100%{transform:scale(1.55);opacity:0}}
.${v.c}-label{position:relative;white-space:nowrap}
.${v.c}-go{position:relative;display:grid;place-items:center;width:18px;height:18px;border-radius:50%;
  border:1px dotted currentColor;font-size:8.5px;line-height:1;opacity:.75;
  transition:transform 200ms ${EZ(v)},opacity 160ms linear}
.${v.c}-b:hover .${v.c}-go{transform:translateX(2px);opacity:1}
.${v.c}-mag{position:absolute;inset:0;pointer-events:none}
.${v.c}-mag i{position:absolute;left:50%;top:50%;width:3.5px;height:3.5px;border-radius:50%;
  background:var(--accent);opacity:.8;transform:translate(-50%,-50%);
  transition:transform 320ms ${EZ(v)},opacity 200ms linear}
.${v.c}.is-mag .${v.c}-mag i{opacity:1;transition:transform 90ms linear,opacity 200ms linear}
.${v.c}-foot{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}
.${v.c}-stamp{position:relative;display:inline-flex;align-items:center;gap:7px;min-height:34px;padding:9px 14px;
  border:0;border-radius:${v.sh === "sharp" ? "2px" : "7px"};
  background:color-mix(in srgb,var(--accent) 13%,transparent);color:var(--accent);
  font-family:inherit;font-size:10.5px;font-weight:600;letter-spacing:.01em;cursor:pointer;
  -webkit-mask-image:radial-gradient(circle 3.2px at 50% -.5px,#0000 96%,#000 100%),radial-gradient(circle 3.2px at 50% calc(100% + .5px),#0000 96%,#000 100%);
  mask-image:radial-gradient(circle 3.2px at 50% -.5px,#0000 96%,#000 100%),radial-gradient(circle 3.2px at 50% calc(100% + .5px),#0000 96%,#000 100%);
  -webkit-mask-size:9px 100%,9px 100%;mask-size:9px 100%,9px 100%;
  -webkit-mask-repeat:repeat-x,repeat-x;mask-repeat:repeat-x;
  -webkit-mask-composite:source-in;mask-composite:intersect;
  transition:background-color 140ms linear}
.${v.c}-stamp:hover{background:color-mix(in srgb,var(--accent) 23%,transparent)}
.${v.c}-stamp:active{transform:scale(.98)}
.${v.c}-stamp:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.${v.c}-stamp i{width:6px;height:6px;border-radius:50%;background:currentColor}
.${v.c}-meta{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.06em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 52%,transparent);white-space:nowrap}
.${v.c}-meta b{font-weight:500;font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){
  .${v.c}-edge,.${v.c}-lead::after{animation:none}
  .${v.c}-b,.${v.c}-go,.${v.c}-mag i{transition:none}
  .${v.c}-b:active{transform:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var btn = box.querySelector(".${v.c}-b");
var wrap = box.querySelector(".${v.c}-wrap");
var edge = box.querySelector(".${v.c}-edge");
var dots = [].slice.call(box.querySelectorAll(".${v.c}-mag i"));
var countEl = box.querySelector("[data-dots]");
var stamp = box.querySelector(".${v.c}-stamp");
var LIMIT = 6;
function layout(){
  var w = wrap.clientWidth, h = wrap.clientHeight;
  var br = btn.getBoundingClientRect();
  if (!w || !h || !br.width) return;
  /* The orbit follows the button's own rounded-rect perimeter, not an
     ellipse: an ellipse cuts through the ends of a pill. Walk the eight
     segments by arc length so the dots are evenly spaced on every shape. */
  var hw = br.width / 2 + 8, hh = br.height / 2 + 8;
  var rad = 8;
  try { rad = parseFloat(getComputedStyle(btn).borderTopLeftRadius) || 8; } catch (err) { rad = 8; }
  var Rr = Math.min(rad + 8, Math.min(hw, hh));
  var sx = Math.max(0, hw - Rr), sy = Math.max(0, hh - Rr);
  var arc = Math.PI * Rr / 2;
  var segs = [2 * sx, arc, 2 * sy, arc, 2 * sx, arc, 2 * sy, arc];
  var total = 0;
  for (var k = 0; k < segs.length; k++) total += segs[k];
  function walk(s){
    var i = 0;
    while (i < segs.length && s > segs[i]) { s -= segs[i]; i++; }
    if (i >= segs.length) i = 0;
    var t;
    switch (i){
      case 0: return [-sx + s, -hh];
      case 2: return [hw, -sy + s];
      case 4: return [sx - s, hh];
      case 6: return [-hw, sy - s];
      case 1: t = -Math.PI / 2 + (s / Rr); return [sx + Rr * Math.cos(t), -sy + Rr * Math.sin(t)];
      case 3: t = (s / Rr); return [sx + Rr * Math.cos(t), sy + Rr * Math.sin(t)];
      case 5: t = Math.PI / 2 + (s / Rr); return [-sx + Rr * Math.cos(t), sy + Rr * Math.sin(t)];
      default: t = Math.PI + (s / Rr); return [-sx + Rr * Math.cos(t), -sy + Rr * Math.sin(t)];
    }
  }
  for (var i = 0; i < dots.length; i++){
    var p = walk((i / dots.length) * total);
    var x = w / 2 + p[0], y = h / 2 + p[1];
    dots[i].style.left = x.toFixed(1) + "px";
    dots[i].style.top = y.toFixed(1) + "px";
    dots[i].setAttribute("data-x", x.toFixed(2));
    dots[i].setAttribute("data-y", y.toFixed(2));
  }
  var len = 0;
  try { len = edge.getTotalLength(); } catch (err) { len = 0; }
  if (countEl) countEl.textContent = len ? String(Math.round(len / 6.4)) : "—";
}
function reset(){
  box.classList.remove("is-mag");
  for (var i = 0; i < dots.length; i++) dots[i].style.transform = "translate(-50%,-50%)";
}
btn.addEventListener("pointermove", function(e){
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var r = btn.getBoundingClientRect();
  if (!r.width || !r.height) return;
  var mx = e.clientX - r.left, my = e.clientY - r.top;
  btn.style.setProperty("--mx", (mx / r.width * 100).toFixed(1) + "%");
  btn.style.setProperty("--my", (my / r.height * 100).toFixed(1) + "%");
  box.classList.add("is-mag");
  for (var i = 0; i < dots.length; i++){
    var x = parseFloat(dots[i].getAttribute("data-x"));
    var y = parseFloat(dots[i].getAttribute("data-y"));
    var dx = (mx - x) * 0.24, dy = (my - y) * 0.24;
    if (dx > LIMIT) dx = LIMIT;
    if (dx < -LIMIT) dx = -LIMIT;
    if (dy > LIMIT) dy = LIMIT;
    if (dy < -LIMIT) dy = -LIMIT;
    dots[i].style.transform = "translate(-50%,-50%) translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)";
  }
});
btn.addEventListener("pointerleave", reset);
if (stamp){
  stamp.addEventListener("click", function(){
    var hex = (getComputedStyle(box).getPropertyValue("--accent") || "#0f766e").trim();
    var label = stamp.querySelector("span");
    var was = label ? label.textContent : "";
    var say = function(){
      if (!label) return;
      label.textContent = "Copied " + hex.toUpperCase();
      setTimeout(function(){ label.textContent = was; }, 1300);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(hex.toUpperCase()).then(say, say);
    else say();
  });
}
window.addEventListener("resize", layout);
window.requestAnimationFrame(function(){ window.requestAnimationFrame(layout); });`
});

/* ============================================================
   2 · STITCHED TICKET TOGGLE · Buttons
   ------------------------------------------------------------
   A ticket you tear with the thumb. Two SVG rects carry the two
   real stitch patterns — a running stitch at 5/4 and a basting
   stitch at 2/3 — and the perforation between the body and the
   stub is two radial masks that bite the frame, the stitch line
   and all. The switch lives in the stub as a vertical track, so
   the ticket is the control: 86 px tall, the full width, one
   label for a screen reader.
   ============================================================ */
FX({
  cat: "Buttons", slug: "dash-stitch-ctrl", name: "Stitched ticket toggle", seed: 705, count: 24, accent: "#be123c",
  tags: "dashed stitch seam ticket perforation toggle switch stub tear chromatic shadow split text dotted tag",
  note: "Two stitches sit on the same ticket: a running stitch dashed 5 on 4 that walks its offset forever, and a basting stitch at 2 on 3 eight pixels inside it. The tear is two radial masks cutting a 5.5 px notch at the top and bottom of a 76 px stub, and the notch bites through both stitch lines, which is why the frame breaks there. The stub holds a vertical track and a knob that moves 20 px between states; the tag above it splits the accent into cyan and pink at 1.2 px each side.",
  html: (v) => `<div class="${v.c} is-on">
  <div class="${v.c}-ticket">
    <button class="${v.c}-switch" type="button" role="switch" aria-checked="true" aria-label="Queue priority: expedited">
      <svg class="${v.c}-st" aria-hidden="true" focusable="false"><rect class="${v.c}-s1" x="0" y="0" width="100%" height="100%" rx="${STITCH_R.a(v)}"/></svg>
      <svg class="${v.c}-st ${v.c}-st--b" aria-hidden="true" focusable="false"><rect class="${v.c}-s2" x="0" y="0" width="100%" height="100%" rx="${STITCH_R.b(v)}"/></svg>
      <span class="${v.c}-main">
        <span class="${v.c}-k">Queue priority</span>
        <span class="${v.c}-val" data-val>Expedited</span>
        <span class="${v.c}-sub">moves ahead of standard</span>
      </span>
      <span class="${v.c}-stub">
        <span class="${v.c}-track" aria-hidden="true"><span class="${v.c}-knob"></span></span>
        <span class="${v.c}-pos" data-pos>ON</span>
      </span>
    </button>
    <span class="${v.c}-tag" data-tag aria-hidden="true">flash</span>
  </div>
  <div class="${v.c}-foot">
    <span class="${v.c}-meta">stitch <b>5/4</b> · basting <b>2/3</b> · tear <b>76</b>px</span>
  </div>
</div>`,
  css: (v) => {
    const val = v.sz === "lg" ? 18.5 : v.sz === "sm" ? 15 : 16.5;
    const f = SHELL[v.t];
    return `.${v.c}{display:flex;flex-direction:column;align-items:center;gap:11px;width:100%;max-width:318px;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-ticket{position:relative;width:100%;padding-top:9px}
.${v.c}-switch{position:relative;display:flex;align-items:stretch;width:100%;min-height:86px;padding:0;
  border-radius:${v.sh === "pill" ? "24px" : R(v)};font:inherit;color:${f.ink};text-align:left;cursor:pointer;touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
  background:
    repeating-linear-gradient(135deg,color-mix(in srgb,var(--accent) 8%,transparent) 0 1px,transparent 1px 11px),
    ${f.bg};
  border:${f.border};
  box-shadow:${EDGE(f)}
    inset 0 0 0 1px color-mix(in srgb,currentColor 8%,transparent);
  -webkit-mask-image:radial-gradient(circle 5.5px at calc(100% - 76px) -.5px,#0000 96%,#000 100%),radial-gradient(circle 5.5px at calc(100% - 76px) calc(100% + .5px),#0000 96%,#000 100%);
  mask-image:radial-gradient(circle 5.5px at calc(100% - 76px) -.5px,#0000 96%,#000 100%),radial-gradient(circle 5.5px at calc(100% - 76px) calc(100% + .5px),#0000 96%,#000 100%);
  -webkit-mask-composite:source-in;mask-composite:intersect;
  transition:box-shadow 240ms ${EZ(v)}}
.${v.c}-switch:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.${v.c}-switch:hover{box-shadow:0 22px 34px -26px color-mix(in oklch,var(--accent) 92%,transparent),
    inset 0 0 0 1px color-mix(in srgb,var(--accent) 44%,transparent)}
.${v.c}-st{position:absolute;left:4px;top:4px;width:calc(100% - 8px);height:calc(100% - 8px);
  overflow:visible;pointer-events:none}
.${v.c}-st--b{left:8px;top:8px;width:calc(100% - 16px);height:calc(100% - 16px)}
.${v.c}-s1,.${v.c}-s2{fill:none;stroke-width:1.15;stroke-linecap:round}
.${v.c}-s1{stroke:color-mix(in srgb,var(--accent) 76%,transparent);stroke-dasharray:5 4;
  animation:${v.c}-run 3.6s linear infinite}
.${v.c}-s2{stroke:color-mix(in srgb,currentColor 26%,transparent);stroke-dasharray:2 3;
  transition:stroke 260ms linear}
@keyframes ${v.c}-run{from{stroke-dashoffset:0}to{stroke-dashoffset:-18}}
.${v.c}.is-on .${v.c}-s2{stroke:color-mix(in srgb,var(--accent) 48%,transparent)}
.${v.c}-main{display:flex;flex-direction:column;gap:3px;flex:1 1 auto;min-width:0;padding:14px 10px 13px 16px}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.17em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 52%,transparent)}
.${v.c}-val{font-size:${val}px;font-weight:650;letter-spacing:-.025em;line-height:1.1;color:currentColor}
.${v.c}-sub{font-size:9.5px;line-height:1.25;color:color-mix(in srgb,currentColor 44%,transparent)}
.${v.c}-stub{position:relative;flex:0 0 76px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;
  padding:9px 6px;border-left:1.5px dashed color-mix(in srgb,var(--accent) 36%,transparent)}
.${v.c}-track{position:relative;display:block;width:28px;height:48px;border-radius:999px;
  background:color-mix(in srgb,#08080b 62%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 26%,transparent)}
.${v.c}-knob{position:absolute;left:50%;top:3px;width:22px;height:22px;margin-left:-11px;border-radius:50%;
  background:var(--accent);
  box-shadow:0 4px 10px -4px var(--accent-glow),inset 0 -2px 3px color-mix(in srgb,#000000 26%,transparent);
  transition:top 420ms ${PULL},background-color 200ms linear}
.${v.c}-knob::after{content:"";position:absolute;inset:5px;border-radius:50%;
  border:1px dotted color-mix(in srgb,var(--accent-ink) 62%,transparent)}
.${v.c}.is-on .${v.c}-knob{top:23px}
.${v.c}-pos{font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.16em;
  color:color-mix(in srgb,currentColor 56%,transparent)}
.${v.c}-tag{position:absolute;top:-2px;right:10px;z-index:2;padding:3px 8px;border-radius:3px;
  background:#0f0f13;border:1px dotted color-mix(in srgb,var(--accent) 62%,transparent);
  font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.18em;text-transform:uppercase;
  color:var(--accent);
  text-shadow:-1.2px 0 0 color-mix(in oklch,var(--accent) 62%,#22d3ee),1.2px 0 0 color-mix(in oklch,var(--accent) 62%,#f0abfc);
  box-shadow:2.5px 2.5px 0 -1px color-mix(in oklch,var(--accent) 28%,transparent),
    -2px -2px 0 -1px color-mix(in oklch,var(--accent) 22%,#38bdf8);
  transition:color 220ms linear,box-shadow 220ms ${EZ(v)},text-shadow 220ms linear}
.${v.c}.is-on .${v.c}-tag{color:var(--accent-soft)}
.${v.c}-foot{display:flex;align-items:center;justify-content:center;gap:9px}
.${v.c}-meta{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.06em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 50%,transparent);white-space:nowrap}
.${v.c}-meta b{font-weight:500;color:color-mix(in srgb,var(--accent) 82%,currentColor);font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){
  .${v.c}-s1{animation:none}
  .${v.c}-knob{transition:background-color 0ms linear}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var sw = box.querySelector(".${v.c}-switch");
var val = box.querySelector("[data-val]");
var pos = box.querySelector("[data-pos]");
var tag = box.querySelector("[data-tag]");
function paint(){
  var on = sw.getAttribute("aria-checked") === "true";
  box.classList.toggle("is-on", on);
  if (val) val.textContent = on ? "Expedited" : "Standard";
  if (pos) pos.textContent = on ? "ON" : "OFF";
  if (tag) tag.textContent = on ? "flash" : "queued";
  sw.setAttribute("aria-label", "Queue priority: " + (on ? "expedited" : "standard"));
}
function set(on){
  sw.setAttribute("aria-checked", on ? "true" : "false");
  paint();
}
sw.addEventListener("click", function(){
  set(sw.getAttribute("aria-checked") !== "true");
});
sw.addEventListener("keydown", function(e){
  if (e.key === "ArrowDown" || e.key === "ArrowLeft") { e.preventDefault(); set(false); }
  else if (e.key === "ArrowUp" || e.key === "ArrowRight") { e.preventDefault(); set(true); }
  else if (e.key === "Home") { e.preventDefault(); set(false); }
  else if (e.key === "End") { e.preventDefault(); set(true); }
});
paint();`
});

/* ============================================================
   3 · CHROMATIC SHADOW CARD · Card effects
   ------------------------------------------------------------
   A token card built out of the colour work CSS Color 4/5 made
   native. Every tint is `oklch(from var(--accent) …)` — one hue,
   an authored tone and an authored chroma — so the ramp, the panel
   and the shadows all follow the picker. The shadow is two hues of
   the accent at 85% and 82%, never black: a black shadow on a
   coloured surface reads as dirt, a tinted one reads as light.
   The two bars are the same two stops interpolated in sRGB and in
   OKLCH, and the readout prints the lightness and chroma each
   interpolation actually reaches at its midpoint.
   ============================================================ */
FX({
  cat: "Card effects", slug: "oklch-ramp-card", name: "Chromatic shadow card", seed: 706, count: 24, accent: "#6d28d9", tall: true,
  tags: "oklch oklab relative color color-mix chromatic shadow tinted neutral ramp perceptual gradient token card design system",
  note: "Every tint here is relative colour: oklch(from var(--accent) tone chroma h), so one hue carries the whole ramp. The plate sits on a hue-shifted twin of its own shadow, which is why the lift looks lit rather than dirty. The two bars share their stops and differ only in interpolation, and the readout prints the lightness and chroma each one reaches at the midpoint: sRGB averages encoded values, OKLCH averages perception, and the two numbers disagree rather than one being right. Drag the chroma slider and the ramp retints live.",
  html: (v) => `<div class="${v.c}">
  <article class="${v.c}-card">
    <div class="${v.c}-top"><span class="${v.c}-k">surface/tint-<b data-token>72</b></span><span class="${v.c}-pill">oklch</span></div>
    <div class="${v.c}-hero">
      <div class="${v.c}-plate">
        <span class="${v.c}-hk">Settled volume · Q4</span>
        <b class="${v.c}-hv">+18.4%</b>
        <span class="${v.c}-hs">month over month</span>
      </div>
    </div>
    <div class="${v.c}-ramp" role="group" aria-label="Tint ramp">
      <button class="${v.c}-step" type="button" aria-pressed="false" style="--tone:12" data-tone="12"><i aria-hidden="true"></i><span>12</span></button>
      <button class="${v.c}-step" type="button" aria-pressed="false" style="--tone:32" data-tone="32"><i aria-hidden="true"></i><span>32</span></button>
      <button class="${v.c}-step" type="button" aria-pressed="false" style="--tone:52" data-tone="52"><i aria-hidden="true"></i><span>52</span></button>
      <button class="${v.c}-step" type="button" aria-pressed="true" style="--tone:72" data-tone="72"><i aria-hidden="true"></i><span>72</span></button>
      <button class="${v.c}-step" type="button" aria-pressed="false" style="--tone:92" data-tone="92"><i aria-hidden="true"></i><span>92</span></button>
    </div>
    <div class="${v.c}-cmp">
      <span class="${v.c}-line"><em>srgb</em><span class="${v.c}-bar ${v.c}-bar--s" aria-hidden="true"><i></i></span></span>
      <span class="${v.c}-line"><em>oklch</em><span class="${v.c}-bar ${v.c}-bar--o" aria-hidden="true"><i></i></span></span>
      <span class="${v.c}-leg" data-leg>mid L .— / .— · C .— / .—</span>
    </div>
    <div class="${v.c}-foot">
      <input class="${v.c}-sl" type="range" min="0" max="100" value="36" step="1" aria-label="Tint chroma">
      <span class="${v.c}-read">c <b data-c>0.022</b></span>
    </div>
  </article>
</div>`,
  css: (v) => {
    const big = v.sz === "lg" ? 25 : v.sz === "sm" ? 19 : 21;
    const f = SHELL[v.t];
    return `.${v.c}{--ct:72;--ch:0.022;display:flex;justify-content:center;width:100%;max-width:318px;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-card{position:relative;display:flex;flex-direction:column;gap:9px;width:100%;padding:11px;border-radius:${R(v)};
  color:${f.ink};background:${f.bg};border:${f.border};
  box-shadow:
    ${EDGE(f)}
    0 30px 44px -34px oklch(from var(--accent) calc(l * .8) calc(c * 1.7) calc(h + 44) / .85),
    0 16px 26px -24px color-mix(in oklch,var(--accent) 82%,transparent),
    inset 0 0 0 1px color-mix(in srgb,currentColor 8%,transparent);
  transition:transform 260ms ${OUT},box-shadow 260ms ${EZ(v)}}
@media (hover:hover) and (pointer:fine){
  .${v.c}-card:hover{transform:translateY(-3px);
    box-shadow:
      0 36px 52px -32px oklch(from var(--accent) calc(l * .8) calc(c * 1.8) calc(h + 44) / .96),
      0 20px 30px -22px color-mix(in oklch,var(--accent) 92%,transparent),
      inset 0 0 0 1px color-mix(in srgb,var(--accent) 30%,transparent)}
}
.${v.c}-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 1px}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.14em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 52%,transparent);font-variant-numeric:tabular-nums}
.${v.c}-k b{font-weight:500;color:color-mix(in srgb,var(--accent) 78%,currentColor)}
.${v.c}-pill{padding:2px 6px;border-radius:3px;border:1px dotted color-mix(in srgb,var(--accent) 45%,transparent);
  font-family:var(--mono,ui-monospace);font-size:7px;letter-spacing:.12em;text-transform:uppercase;
  color:color-mix(in srgb,var(--accent) 76%,currentColor)}
.${v.c}-hero{position:relative;overflow:clip;padding:9px;border-radius:calc(${R(v)} * .62);
  background:linear-gradient(152deg in oklab,
    oklch(from var(--accent) calc(var(--ct) / 100) calc(var(--ch) * 2.4) h) 0%,
    oklch(from var(--accent) calc(var(--ct) / 200 + .05) calc(var(--ch) * 1.5) h) 46%,
    #0b0b0f 96%);
  transition:background 280ms linear}
.${v.c}-plate{position:relative;display:flex;flex-direction:column;gap:2px;padding:9px 11px 10px;
  border-radius:calc(${R(v)} * .42);background:linear-gradient(170deg,#141419,#0b0b0f);
  box-shadow:
    0 14px 22px -14px oklch(from var(--accent) calc(l * .78) calc(c * 1.9) calc(h + 48) / .95),
    0 6px 12px -10px color-mix(in oklch,var(--accent) 90%,transparent),
    inset 0 0 0 1px color-mix(in srgb,#ffffff 9%,transparent);
  transition:transform 260ms ${OUT},box-shadow 260ms ${EZ(v)}}
.${v.c}-card:hover .${v.c}-plate{transform:translateY(-1.5px)}
.${v.c}-hk{font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.15em;text-transform:uppercase;
  color:color-mix(in srgb,#f4f4f5 46%,transparent)}
.${v.c}-hv{font-size:${big}px;font-weight:680;letter-spacing:-.035em;line-height:1;color:#ffffff;
  font-variant-numeric:tabular-nums}
.${v.c}-hs{font-size:9px;line-height:1.2;color:color-mix(in srgb,#f4f4f5 44%,transparent)}
.${v.c}-ramp{display:flex;gap:5px}
.${v.c}-step{flex:1 1 0;display:flex;flex-direction:column;gap:3px;padding:0;border:0;background:none;
  cursor:pointer;font:inherit;touch-action:manipulation}
.${v.c}-step i{display:block;height:24px;border-radius:calc(${R(v)} * .3);
  background:oklch(from var(--accent) calc(var(--tone) / 100) calc(var(--ch) * 2.2) h);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,#ffffff 7%,transparent);
  transition:transform 200ms ${OUT},box-shadow 200ms linear}
.${v.c}-step span{font-family:var(--mono,ui-monospace);font-size:7px;letter-spacing:.04em;text-align:center;
  color:color-mix(in srgb,currentColor 44%,transparent);font-variant-numeric:tabular-nums}
.${v.c}-step:hover i{transform:translateY(-2px)}
.${v.c}-step[aria-pressed="true"] i{box-shadow:0 0 0 1.5px var(--accent),0 8px 14px -10px var(--accent-glow),
  inset 0 0 0 1px color-mix(in srgb,#ffffff 16%,transparent)}
.${v.c}-step:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:4px}
.${v.c}-cmp{display:flex;flex-direction:column;gap:4px;padding-top:1px}
.${v.c}-line{display:flex;align-items:center;gap:6px}
.${v.c}-line em{flex:none;width:24px;font-family:var(--mono,ui-monospace);font-size:7px;font-style:normal;
  letter-spacing:.06em;text-transform:uppercase;color:color-mix(in srgb,currentColor 42%,transparent)}
.${v.c}-bar{position:relative;display:block;flex:1 1 auto;height:7px;border-radius:999px;overflow:hidden}
.${v.c}-bar i{position:absolute;left:50%;top:-2px;bottom:-2px;width:1px;
  background:color-mix(in srgb,currentColor 55%,transparent)}
.${v.c}-bar--s{background:linear-gradient(90deg,
  oklch(from var(--accent) calc(var(--ct) / 100) calc(var(--ch) * 2.4) h),var(--accent))}
.${v.c}-bar--o{background:linear-gradient(90deg in oklch,
  oklch(from var(--accent) calc(var(--ct) / 100) calc(var(--ch) * 2.4) h),var(--accent))}
.${v.c}-leg{font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.03em;
  color:color-mix(in srgb,currentColor 50%,transparent);font-variant-numeric:tabular-nums;white-space:nowrap}
.${v.c}-foot{display:flex;align-items:center;gap:8px}
.${v.c}-sl{flex:1 1 auto;min-width:0;height:14px;margin:0;padding:0;appearance:none;-webkit-appearance:none;
  background:transparent;cursor:ew-resize;touch-action:manipulation}
.${v.c}-sl::-webkit-slider-runnable-track{height:3px;border-radius:2px;
  background:linear-gradient(90deg,#3f3f46,var(--accent))}
.${v.c}-sl::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:11px;height:11px;margin-top:-4px;
  border-radius:50%;background:var(--accent);box-shadow:0 0 0 1px #09090b}
.${v.c}-sl::-moz-range-track{height:3px;border-radius:2px;background:linear-gradient(90deg,#3f3f46,var(--accent))}
.${v.c}-sl::-moz-range-thumb{width:11px;height:11px;border:0;border-radius:50%;background:var(--accent)}
.${v.c}-sl:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:4px}
.${v.c}-read{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.04em;
  color:color-mix(in srgb,currentColor 54%,transparent);white-space:nowrap;font-variant-numeric:tabular-nums}
.${v.c}-read b{font-weight:600;color:color-mix(in srgb,var(--accent) 70%,currentColor)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-card,.${v.c}-plate,.${v.c}-step i{transition:none}
  .${v.c}-card:hover{transform:none}
  .${v.c}-card:hover .${v.c}-plate{transform:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var card = box.querySelector(".${v.c}-card");
var steps = [].slice.call(box.querySelectorAll(".${v.c}-step"));
var slider = box.querySelector(".${v.c}-sl");
var tokenEl = box.querySelector("[data-token]");
var cEl = box.querySelector("[data-c]");
var legEl = box.querySelector("[data-leg]");
function lin(x){ return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }
function gam(x){ return x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055; }
function lab(r, g, b){
  var R = lin(r), G = lin(g), B = lin(b);
  var l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  var m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  var s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  var L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  var a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  var bb = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
  return { L: L, C: Math.sqrt(a * a + bb * bb), h: (Math.atan2(bb, a) * 180 / Math.PI + 360) % 360 };
}
function hexLab(hex){
  var h = (hex || "").trim().replace("#", "");
  if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
  if (h.length !== 6) return null;
  var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return null;
  return lab(r / 255, g / 255, b / 255);
}
function oklchGamma(L, C, hue){
  var a = C * Math.cos(hue * Math.PI / 180), bb = C * Math.sin(hue * Math.PI / 180);
  var l_ = L + 0.3963377774 * a + 0.2158037573 * bb;
  var m_ = L - 0.1055613458 * a - 0.0638541728 * bb;
  var s_ = L - 0.0894841775 * a - 1.2914855480 * bb;
  var l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
  var R = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  var G = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  var B = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
  return [gam(Math.max(0, Math.min(1, R))), gam(Math.max(0, Math.min(1, G))), gam(Math.max(0, Math.min(1, B)))];
}
function measure(){
  var cs = getComputedStyle(box);
  var ch = parseFloat(cs.getPropertyValue("--ch"));
  var ct = parseFloat(cs.getPropertyValue("--ct"));
  if (!isFinite(ch)) ch = 0.022;
  if (!isFinite(ct)) ct = 72;
  var accent = hexLab(cs.getPropertyValue("--accent"));
  if (!accent || !legEl) return;
  var A = oklchGamma(ct / 100, ch * 2.4, accent.h);
  var B = oklchGamma(accent.L, accent.C, accent.h);
  var mid = lab((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2);
  var oL = (ct / 100 + accent.L) / 2, oC = (ch * 2.4 + accent.C) / 2;
  var f2 = function(n){ return n.toFixed(2).slice(1); };
  var f3 = function(n){ return n.toFixed(3).slice(1); };
  legEl.textContent = "mid L " + f2(mid.L) + " / " + f2(oL) + " · C " + f3(mid.C) + " / " + f3(oC);
}
function pin(tone){
  for (var i = 0; i < steps.length; i++){
    steps[i].setAttribute("aria-pressed", steps[i].getAttribute("data-tone") === String(tone) ? "true" : "false");
  }
  box.style.setProperty("--ct", String(tone));
  if (tokenEl) tokenEl.textContent = String(tone);
  measure();
}
for (var i = 0; i < steps.length; i++){
  steps[i].addEventListener("click", function(){ pin(this.getAttribute("data-tone")); });
}
if (slider){
  slider.addEventListener("input", function(){
    var c = (parseFloat(slider.value) / 100) * 0.06;
    box.style.setProperty("--ch", c.toFixed(3));
    if (cEl) cEl.textContent = c.toFixed(3);
    measure();
  });
}
card.addEventListener("pointerenter", measure);
card.addEventListener("focusin", measure);
if (window.MutationObserver){
  var mo = new MutationObserver(measure);
  if (box.parentElement) mo.observe(box.parentElement, { attributes: true, attributeFilter: ["style"] });
  if (box.parentElement && box.parentElement.parentElement)
    mo.observe(box.parentElement.parentElement, { attributes: true, attributeFilter: ["style"] });
}
window.requestAnimationFrame(function(){ window.requestAnimationFrame(measure); });`
});

/* ============================================================
   4 · TONE-LOCKED STATUS BADGE · Badges & Chips
   ------------------------------------------------------------
   Material's tonal system solves contrast before the first pixel:
   pick a container tone and an ink tone of one hue, and the pair is
   legible by construction. HCT's tone is CIE L*; the same idea runs
   here in OKLCH lightness, which is why a pair can be swapped with
   one custom property and nothing reflows. The readout does not
   trust the token — it reads the painted colour and the painted ink
   back out of the element, converts both to luminance and divides,
   so the number is the badge's real WCAG ratio. The chips beside it
   are the same accent encoded for Display-P3 and stretched to 1.5x
   chroma, which is what a vivid P3 accent actually is.
   ============================================================ */
FX({
  cat: "Badges & Chips", slug: "hct-tonal-badge", name: "Tone-locked status badge", seed: 707, count: 24, accent: "#c2410c",
  tags: "hct tonal palette material 3 tone pair container ink accessible contrast apca wcag display-p3 wide gamut chip status badge",
  note: "Pick a tone pair and the badge repaints from two custom properties: a container at that tone and an ink at its partner, both of the accent's hue, so legibility is decided before any pixel is painted. The readout does not trust the pair — it reads the painted background and the painted ink back out of the element, converts both to luminance through OKLCH and divides, so you see the badge's real contrast and its grade. The chips beside it are the accent encoded for Display-P3, and again with 1.5x chroma, which only a wide-gamut screen can show.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-panel">
  <div class="${v.c}-row">
    <span class="${v.c}-badge" data-badge><i aria-hidden="true"></i>Operational</span>
    <span class="${v.c}-chip">Live</span>
    <span class="${v.c}-chip ${v.c}-chip--v" data-vivid>Beta</span>
    <span class="${v.c}-ptag" data-ptag aria-hidden="true">P3</span>
  </div>
  <div class="${v.c}-ruler" aria-hidden="true">
    <i class="${v.c}-mk ${v.c}-mk--c" data-mkc></i>
    <i class="${v.c}-mk ${v.c}-mk--i" data-mki></i>
    <span class="${v.c}-tick ${v.c}-tick--a">0</span>
    <span class="${v.c}-tick ${v.c}-tick--b">100</span>
  </div>
  <div class="${v.c}-pairs" role="radiogroup" aria-label="Tone pair">
    <button class="${v.c}-pair" type="button" role="radio" aria-checked="true" tabindex="0" style="--ct:90;--ci:10" data-ct="90" data-ci="10">90/10</button>
    <button class="${v.c}-pair" type="button" role="radio" aria-checked="false" tabindex="-1" style="--ct:80;--ci:20" data-ct="80" data-ci="20">80/20</button>
    <button class="${v.c}-pair" type="button" role="radio" aria-checked="false" tabindex="-1" style="--ct:95;--ci:40" data-ct="95" data-ci="40">95/40</button>
    <button class="${v.c}-pair" type="button" role="radio" aria-checked="false" tabindex="-1" style="--ct:70;--ci:30" data-ct="70" data-ci="30">70/30</button>
  </div>
  <div class="${v.c}-read">
    <span>tones <b data-pair>90/10</b></span>
    <span>ratio <b data-ratio>—</b></span>
    <span class="${v.c}-grade" data-grade>—</span>
    <span class="${v.c}-gamut" data-gamut>sRGB</span>
  </div>
  </div>
</div>`,
  css: (v) => {
    const f = SHELL[v.t];
    return `.${v.c}{--ct:90;--ci:10;display:flex;justify-content:center;width:100%;max-width:318px;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-panel{position:relative;display:flex;flex-direction:column;gap:10px;width:100%;padding:11px;
  border-radius:${v.sh === "pill" ? "26px" : R(v)};color:${f.ink};background:${f.bg};border:${f.border};
  box-shadow:${EDGE(f)} inset 0 0 0 1px color-mix(in srgb,currentColor 8%,transparent)}
.${v.c}-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.${v.c}-badge{display:inline-flex;align-items:center;gap:6px;min-height:28px;padding:6px 11px;border-radius:${R(v)};
  font-size:11.5px;font-weight:600;letter-spacing:.01em;
  background:oklch(from var(--accent) calc(var(--ct) / 100) calc(c * .32) h);
  color:oklch(from var(--accent) calc(var(--ci) / 100) calc(c * .6) h);
  box-shadow:inset 0 0 0 1px oklch(from var(--accent) calc((var(--ct) - 14) / 100) calc(c * .45) h);
  /* the pair swaps at once: a tonal step is a decision, not an animation,
     and the readout below it has to describe the colour it actually paints */
  transition:box-shadow 200ms linear}
.${v.c}-badge i{width:6px;height:6px;border-radius:50%;background:currentColor;
  box-shadow:0 0 0 2px color-mix(in srgb,currentColor 24%,transparent)}
.${v.c}-chip{display:inline-flex;align-items:center;min-height:24px;padding:5px 9px;border-radius:${R(v)};
  font-size:10px;font-weight:600;letter-spacing:.02em;
  background:color(from var(--accent) display-p3 r g b);color:var(--accent-ink);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,#ffffff 14%,transparent)}
.${v.c}-chip--v{background:oklch(from var(--accent) l calc(c * 1.5) h)}
.${v.c}-ptag{display:none;align-items:center;padding:2px 5px;border-radius:2px;
  border:1px dotted color-mix(in srgb,var(--accent) 55%,transparent);
  font-family:var(--mono,ui-monospace);font-size:7px;letter-spacing:.14em;color:color-mix(in srgb,var(--accent) 76%,currentColor)}
.${v.c}.has-p3 .${v.c}-ptag{display:inline-flex}
.${v.c}-ruler{position:relative;height:10px;margin:3px 0 9px;border-radius:999px;
  background:linear-gradient(90deg,
    oklch(from var(--accent) 0 calc(c * .8) h),
    oklch(from var(--accent) .5 calc(c * .8) h) 50%,
    oklch(from var(--accent) 1 calc(c * .06) h));
  box-shadow:inset 0 0 0 1px color-mix(in srgb,#ffffff 10%,transparent)}
.${v.c}-mk{position:absolute;width:3px;height:16px;border-radius:2px;background:#f4f4f5;
  box-shadow:0 0 0 1px #09090b;transition:left 300ms ${PULL}}
.${v.c}-mk--c{top:-7px;transform:translateX(-50%)}
.${v.c}-mk--i{top:1px;width:3px;height:16px;background:transparent;border:1.5px solid #f4f4f5;transform:translateX(-50%)}
.${v.c}-tick{position:absolute;bottom:-13px;font-family:var(--mono,ui-monospace);font-size:7px;
  letter-spacing:.04em;color:color-mix(in srgb,currentColor 56%,transparent);padding-bottom:2px}
.${v.c}-tick--a{left:0}
.${v.c}-tick--b{right:0}
.${v.c}-pairs{display:flex;gap:5px;flex-wrap:wrap;padding-top:2px}
.${v.c}-pair{display:inline-flex;align-items:center;justify-content:center;min-height:30px;padding:7px 9px;border:0;
  border-radius:${v.sh === "sharp" ? "3px" : "7px"};
  font-family:var(--mono,ui-monospace);font-size:9px;font-weight:500;letter-spacing:.02em;cursor:pointer;
  background:oklch(from var(--accent) calc(var(--ct) / 100) calc(c * .3) h);
  color:oklch(from var(--accent) calc(var(--ci) / 100) calc(c * .6) h);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,#ffffff 10%,transparent);
  transition:transform 150ms ${OUT},box-shadow 160ms linear}
.${v.c}-pair:hover{transform:translateY(-1px)}
.${v.c}-pair[aria-checked="true"]{box-shadow:0 0 0 2px var(--accent),inset 0 0 0 1px color-mix(in srgb,#ffffff 16%,transparent)}
.${v.c}-pair:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.${v.c}-read{display:flex;align-items:center;gap:9px;flex-wrap:wrap;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.05em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 66%,transparent);font-variant-numeric:tabular-nums}
.${v.c}-read b{font-weight:600;color:color-mix(in srgb,var(--accent) 78%,currentColor)}
.${v.c}-grade{padding:2px 6px;border-radius:3px;border:1px solid color-mix(in srgb,var(--accent) 44%,transparent);
  color:color-mix(in srgb,var(--accent) 84%,currentColor)}
.${v.c}-grade.is-low{border-color:color-mix(in srgb,#f59e0b 52%,transparent);color:#f59e0b}
.${v.c}-gamut{letter-spacing:.08em;opacity:.72}
@media (prefers-reduced-motion:reduce){.${v.c}-mk,.${v.c}-pair{transition:none}}
@media (max-width:360px){.${v.c}-pair{flex:1 1 auto}}
`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var badge = box.querySelector("[data-badge]");
var pairs = [].slice.call(box.querySelectorAll(".${v.c}-pair"));
var mkC = box.querySelector("[data-mkc]");
var mkI = box.querySelector("[data-mki]");
var pairEl = box.querySelector("[data-pair]");
var ratioEl = box.querySelector("[data-ratio]");
var gradeEl = box.querySelector("[data-grade]");
var gamutEl = box.querySelector("[data-gamut]");
function lin(x){ return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }
function chans(str){
  if (!str) return null;
  var a = str.indexOf("(");
  if (a < 0) return null;
  var body = str.slice(a + 1, str.indexOf(")", a + 1));
  var slash = body.indexOf("/");
  if (slash >= 0) body = body.slice(0, slash);
  body = body.replace(/,/g, " ");
  var parts = body.split(" ");
  var out = [];
  for (var i = 0; i < parts.length; i++){
    var t = parts[i];
    if (t && t.length) out.push(parseFloat(t));
  }
  if (!out.length || isNaN(out[0])) return null;
  var space = "other";
  if (str.indexOf("oklch") === 0) space = "oklch";
  else if (str.indexOf("oklab") === 0) space = "oklab";
  else if (str.indexOf("rgb") === 0) space = "rgb";
  else if (str.indexOf("color(") === 0) space = "color";
  return { space: space, v: out };
}
function linRGB(c){
  if (!c) return null;
  var L, A, B, R, G, Bl, l_, m_, s_, l, m, s;
  if (c.space === "oklch"){
    L = c.v[0];
    var C = c.v[1] || 0, hue = (c.v[2] || 0) * Math.PI / 180;
    A = C * Math.cos(hue);
    B = C * Math.sin(hue);
  } else if (c.space === "oklab"){
    L = c.v[0]; A = c.v[1] || 0; B = c.v[2] || 0;
  } else if (c.space === "color"){
    A = 0; B = 0; L = 0;
    return [Math.max(0, Math.min(1, c.v[0])), Math.max(0, Math.min(1, c.v[1])), Math.max(0, Math.min(1, c.v[2]))];
  } else if (c.space === "rgb"){
    return [lin(c.v[0] / 255), lin(c.v[1] / 255), lin(c.v[2] / 255)];
  } else {
    return null;
  }
  l_ = L + 0.3963377774 * A + 0.2158037573 * B;
  m_ = L - 0.1055613458 * A - 0.0638541728 * B;
  s_ = L - 0.0894841775 * A - 1.2914855480 * B;
  l = l_ * l_ * l_; m = m_ * m_ * m_; s = s_ * s_ * s_;
  R = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  G = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  Bl = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
  return [Math.max(0, Math.min(1, R)), Math.max(0, Math.min(1, G)), Math.max(0, Math.min(1, Bl))];
}
function Y(c){
  var rgb = linRGB(c);
  if (!rgb) return null;
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
function measure(){
  if (!badge) return null;
  var cs = getComputedStyle(badge);
  var bg = Y(chans(cs.backgroundColor));
  var fg = Y(chans(cs.color));
  if (bg == null || fg == null) return null;
  var hi = Math.max(bg, fg), lo = Math.min(bg, fg);
  var r = (hi + 0.05) / (lo + 0.05);
  if (ratioEl) ratioEl.textContent = r.toFixed(1) + ":1";
  if (gradeEl){
    var grade = r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA large" : "low";
    gradeEl.textContent = grade;
    gradeEl.classList.toggle("is-low", r < 4.5);
  }
  return r;
}
function pick(btn){
  for (var i = 0; i < pairs.length; i++){
    var on = pairs[i] === btn;
    pairs[i].setAttribute("aria-checked", on ? "true" : "false");
    pairs[i].setAttribute("tabindex", on ? "0" : "-1");
  }
  var ct = parseFloat(btn.getAttribute("data-ct"));
  var ci = parseFloat(btn.getAttribute("data-ci"));
  box.style.setProperty("--ct", String(ct));
  box.style.setProperty("--ci", String(ci));
  if (mkC) mkC.style.left = ct + "%";
  if (mkI) mkI.style.left = ci + "%";
  if (pairEl) pairEl.textContent = ct + "/" + ci;
  window.requestAnimationFrame(function(){ window.requestAnimationFrame(measure); });
  setTimeout(measure, 300);
}
for (var i = 0; i < pairs.length; i++){
  pairs[i].addEventListener("click", function(){ pick(this); });
  pairs[i].addEventListener("keydown", function(e){
    var i = pairs.indexOf(this);
    var next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % pairs.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + pairs.length) % pairs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = pairs.length - 1;
    if (next >= 0){
      e.preventDefault();
      pick(pairs[next]);
      pairs[next].focus();
    }
  });
}
var p3 = false;
if (window.matchMedia) p3 = window.matchMedia("(color-gamut: p3)").matches;
box.classList.toggle("has-p3", p3);
if (gamutEl) gamutEl.textContent = p3 ? "display-p3" : "sRGB clamp";
if (window.MutationObserver){
  var mo = new MutationObserver(function(){ measure(); });
  if (box.parentElement) mo.observe(box.parentElement, { attributes: true, attributeFilter: ["style"] });
  if (box.parentElement && box.parentElement.parentElement)
    mo.observe(box.parentElement.parentElement, { attributes: true, attributeFilter: ["style"] });
}
box.addEventListener("pointerenter", measure);
pick(pairs[0]);
measure();`
});


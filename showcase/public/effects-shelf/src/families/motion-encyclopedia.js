import { R, FSZ, FX } from "../core/engine.js";

/* ============================================================
   MOTION ENCYCLOPEDIA — twenty families, one for each named
   motion-design effect the shelf is now indexed by.

   Every piece is the effect itself, not a picture of it: a camera
   that dollies, a gooey body that splits, reels that roll, a mask
   that cuts, a spring that overshoots, a shake that decays. Each
   card note says what the technique is called and what it costs,
   which is the part a component library usually leaves out.

   Registered with FX so the 6,253 ids already on the shelf do not
   move; these run their own 24-step ladder afterwards:
   20 families x 24 variants = 480 pieces, 6,733 in total.
   ============================================================ */

const MONO = 'ui-monospace,"IBM Plex Mono",monospace';
const OUT = "cubic-bezier(.16,1,.3,1)";
const SPRING = "cubic-bezier(.34,1.56,.64,1)";
const INOUT = "cubic-bezier(.65,0,.35,1)";

/* The ten surface treatments, as a frame for the demo rather than a
   fill for a control. Ink is stated, because four of them are light
   surfaces sitting inside a dark stage. */
const SURF = {
  solid: { bg: "background:linear-gradient(168deg,#15151b,#0c0c10 86%)", bd: "border:1px solid color-mix(in srgb,#f4f4f5 12%,transparent)", ink: "#f4f4f5", dim: "rgba(244,244,245,.52)" },
  soft: { bg: "background:linear-gradient(168deg,color-mix(in srgb,var(--accent) 13%,#101014 87%),#0a0a0e 84%)", bd: "border:1px solid color-mix(in srgb,var(--accent) 22%,transparent)", ink: "#f4f4f5", dim: "rgba(244,244,245,.55)" },
  outline: { bg: "background:transparent", bd: "border:1px dashed color-mix(in srgb,var(--accent) 48%,transparent)", ink: "#f4f4f5", dim: "rgba(244,244,245,.52)" },
  gradient: { bg: "background:linear-gradient(156deg,color-mix(in srgb,var(--accent) 28%,#0d0d12 72%),#0a0a0e 80%)", bd: "border:1px solid color-mix(in srgb,#ffffff 13%,transparent)", ink: "#f4f4f5", dim: "rgba(244,244,245,.56)" },
  glow: { bg: "background:radial-gradient(120% 128% at 30% -12%,color-mix(in srgb,var(--accent) 30%,#0d0d12 70%),#09090b 78%)", bd: "border:1px solid color-mix(in srgb,var(--accent) 34%,transparent)", ink: "#f4f4f5", dim: "rgba(244,244,245,.56)" },
  duotone: { bg: "background:linear-gradient(155deg,var(--accent-soft),#eef1f7 82%)", bd: "border:1px solid color-mix(in srgb,#0b0f16 12%,transparent)", ink: "#12161d", dim: "rgba(18,22,29,.55)" },
  rim: { bg: "background:linear-gradient(#12141b,#0d0f14) padding-box,conic-gradient(from 140deg,var(--accent),#ffffff,var(--accent),#0b0f16,var(--accent)) border-box", bd: "border:1.5px solid transparent", ink: "#f4f6fb", dim: "rgba(244,246,251,.55)" },
  ghost: { bg: "background:color-mix(in srgb,#f4f4f5 4%,transparent)", bd: "border:1px dashed color-mix(in srgb,#f4f4f5 22%,transparent)", ink: "#f4f4f5", dim: "rgba(244,244,245,.5)" },
  ink: { bg: "background:linear-gradient(180deg,#fbfbfc,#e9ecf1)", bd: "border:1px solid color-mix(in srgb,#09090b 12%,transparent)", ink: "#09090b", dim: "rgba(9,9,11,.55)" },
  frost: { bg: "background:color-mix(in srgb,#dfe8f6 9%,transparent)", bd: "border:1px solid color-mix(in srgb,#ffffff 20%,transparent)", ink: "#f4f4f5", dim: "rgba(244,244,245,.55)" }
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

/* ------------------------------------------------------------
   1 · Zoom through · Depth
   ------------------------------------------------------------ */
FX({
  cat: "3D & Perspective", slug: "zoom-through", name: "Zoom through", seed: 712, count: 24,
  tags: "zoom through z-axis camera dolly portal depth transition push in fly through zoom-thru scale through z space perspective tunnel",
  note: "A camera dolly, not a scale: four planes sit 780 px behind the glass and travel to 210 px in front of it inside one fixed 520 px perspective, so each frame grows because it is closer. Every plane starts 620 ms after the one before, which is what turns four separate moves into one continuous tunnel, and clicking Walk in restarts the camera without remounting the piece.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-view" data-view>
    <span class="${v.c}-portal" aria-hidden="true"></span>
    <span class="${v.c}-plane" data-k="0" style="--k:0"><i>01</i><em>Approach</em></span>
    <span class="${v.c}-plane" data-k="1" style="--k:1"><i>02</i><em>Threshold</em></span>
    <span class="${v.c}-plane" data-k="2" style="--k:2"><i>03</i><em>Interior</em></span>
    <span class="${v.c}-plane" data-k="3" style="--k:3"><i>04</i><em>Arrival</em></span>
  </div>
  <div class="${v.c}-foot"><code data-out>4 planes · z −880 → +286</code><button type="button" data-act aria-label="Restart the zoom-through camera">Walk in ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:9px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-view{position:relative;height:160px;border-radius:${R(v)};overflow:hidden;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:radial-gradient(110% 130% at 50% 50%,color-mix(in srgb,var(--accent) 22%,#0a0a0e 78%),#08080b 80%);
  perspective:520px;perspective-origin:50% 48%;isolation:isolate}
.${v.c}-portal{position:absolute;left:50%;top:50%;width:104px;height:104px;margin:-52px 0 0 -52px;
  border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--accent) 62%,transparent),transparent 68%);
  filter:blur(7px);opacity:.8}
.${v.c}-plane{position:absolute;left:50%;top:50%;width:200px;height:112px;margin:-56px 0 0 -100px;
  display:flex;flex-direction:column;justify-content:space-between;padding:10px 12px;
  border-radius:calc(${R(v)} * .62);border:1px solid color-mix(in srgb,#ffffff 22%,transparent);
  background:linear-gradient(158deg,color-mix(in srgb,var(--accent) 44%,#16161d 56%),#0b0b10 88%);
  box-shadow:0 20px 34px -26px #000,inset 0 1px 0 color-mix(in srgb,#fff 22%,transparent);animation:mx-zoom ${v.mo === "swift" ? "2.1s" : v.mo === "spring" ? "2.7s" : "2.6s"} linear infinite;
  animation-delay:calc(var(--k, 0) * -0.62s);will-change:transform,opacity}
.${v.c}-plane[data-k="1"]{background:linear-gradient(158deg,color-mix(in srgb,var(--accent) 26%,#151520 74%),#0a0a0f 90%)}
.${v.c}-plane[data-k="2"]{background:linear-gradient(158deg,color-mix(in srgb,var(--accent) 58%,#131319 42%),#0b0b10 90%)}
.${v.c}-plane[data-k="3"]{background:linear-gradient(158deg,color-mix(in srgb,var(--accent) 16%,#16161c 84%),#09090d 90%)}
.${v.c}-plane i{font-family:${MONO};font-style:normal;font-size:8.5px;letter-spacing:.16em;opacity:.62}
.${v.c}-plane em{font-style:normal;font-size:${FSZ(v)};font-weight:600;letter-spacing:-.02em}
@keyframes mx-zoom{
  0%{transform:translateZ(-780px);opacity:0}
  14%{opacity:1}
  64%{opacity:1}
  86%{opacity:0}
  100%{transform:translateZ(210px);opacity:0}
}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-plane{animation:none;transform:translateZ(-320px);opacity:.5}
  .${v.c}-plane[data-k="1"]{transform:translateZ(-180px);opacity:.68}
  .${v.c}-plane[data-k="2"]{transform:translateZ(-60px);opacity:.86}
  .${v.c}-plane[data-k="3"]{transform:translateZ(40px);opacity:1}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var view = box.querySelector("[data-view]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var planes = Array.prototype.slice.call(box.querySelectorAll(".${v.c}-plane"));
box.dataset.runs = "0";
var dur = "2.6s";
try { dur = getComputedStyle(planes[0]).animationDuration || dur; } catch (e) {}
out.textContent = planes.length + " planes · " + (parseFloat(dur) ? parseFloat(dur).toFixed(1) + "s loop" : "static");
btn.addEventListener("click", function () {
  planes.forEach(function (p) { p.style.animation = "none"; });
  void view.offsetWidth;
  planes.forEach(function (p) { p.style.animation = ""; });
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  out.textContent = planes.length + " planes · " + (parseFloat(dur) ? parseFloat(dur).toFixed(1) + "s loop" : "static");
});`
});

/* ------------------------------------------------------------
   2 · Pop-in · Entrance
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "pop-in", name: "Pop-in", seed: 713, count: 24,
  tags: "pop in pop-in spring scale entrance opacity overshoot badge toast stagger popin elastic appearance",
  note: "The oldest entrance in the book, done properly: each row starts at 85% scale and zero opacity, arrives at 104% at the 62% mark, then settles at 100%. The 90 ms stagger is what keeps four rows from reading as one flash, and the whole thing costs two compositor properties, transform and opacity.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-list" role="list">
    <div class="${v.c}-row" data-pop style="--i:0" role="listitem"><span class="${v.c}-dot" aria-hidden="true"></span><b>Payment received</b><em>₹12,480</em></div>
    <div class="${v.c}-row" data-pop style="--i:1" role="listitem"><span class="${v.c}-dot" aria-hidden="true"></span><b>Invoice sent</b><em>#2041</em></div>
    <div class="${v.c}-row" data-pop style="--i:2" role="listitem"><span class="${v.c}-dot" aria-hidden="true"></span><b>Card verified</b><em>Visa · 4242</em></div>
    <div class="${v.c}-row" data-pop style="--i:3" role="listitem"><span class="${v.c}-dot" aria-hidden="true"></span><b>Seat added</b><em>+1</em></div>
  </div>
  <div class="${v.c}-foot"><code data-out>scale .85 → 1 · 4 rows · 90 ms apart</code><button type="button" data-act>Pop in ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:9px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-list{display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:${R(v)};
  ${s.bg};${s.bd}}
.${v.c}-row{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:calc(${R(v)} * .58);
  background:color-mix(in srgb,currentColor 7%,transparent);
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  transform-origin:50% 50%;will-change:transform,opacity}
.${v.c}-row .${v.c}-dot{width:6px;height:6px;border-radius:50%;flex:none;background:var(--accent);
  box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 18%,transparent)}
.${v.c}-row b{flex:1 1 auto;min-width:0;font-size:${FSZ(v)};font-weight:560;letter-spacing:-.012em;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-row em{font-style:normal;font-family:${MONO};font-size:8.5px;opacity:.55;flex:none}
.${v.c}.is-in .${v.c}-row{animation:mx-pop var(--pop,520ms) ${SPRING} both;animation-delay:calc(var(--i) * 90ms)}
/* the reduce-motion switch is a class on the stage, not a media query, so
   the piece states the still state itself as well as answering the OS */
.${v.c}.is-static .${v.c}-row{animation:none;opacity:1;transform:none}
@keyframes mx-pop{
  0%{opacity:0;transform:scale(.85) translateY(6px)}
  62%{opacity:1;transform:scale(1.035) translateY(0)}
  100%{opacity:1;transform:scale(1) translateY(0)}
}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}.is-in .${v.c}-row{animation:none;opacity:1;transform:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var out = box.querySelector("[data-out]");
var rows = box.querySelectorAll("[data-pop]");
var btn = box.querySelector("[data-act]");
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
if (mq && mq.matches) box.classList.add("is-static");
function run() {
  box.classList.remove("is-in");
  void box.offsetWidth;
  box.classList.add("is-in");
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
}
box.dataset.runs = "0";
requestAnimationFrame(run);
btn.addEventListener("click", run);
out.textContent = "scale .85 → 1 · " + rows.length + " rows · 90 ms apart";`
});

/* ------------------------------------------------------------
   3 · Liquid transition · Transition
   ------------------------------------------------------------ */
FX({
  cat: "Card effects", slug: "liquid-transition", name: "Liquid transition", seed: 714, count: 24,
  tags: "liquid transition gooey metaball svg feGaussianBlur feColorMatrix feBlend blob merge split viscous morph",
  note: "Two bodies that touch become one body. An feGaussianBlur widens both edges, an alpha colour matrix with a 19/-8 row pulls the soft part back to a hard threshold, and feBlend lays the crisp source over the top, so the bridge between the circles is drawn by the filter rather than by an extra element. Drag the separation until the bridge snaps.",
  html: (v) => `<div class="${v.c}">
  <svg class="${v.c}-defs" aria-hidden="true" focusable="false"><defs>
    <filter id="${v.c}-goo" x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b"/>
      <feColorMatrix in="b" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 19 -8" result="g"/>
      <feBlend in="SourceGraphic" in2="g"/>
    </filter>
  </defs></svg>
  <div class="${v.c}-stage" data-stage>
    <div class="${v.c}-goo" data-goo>
      <span class="${v.c}-blob" data-b="a"></span>
      <span class="${v.c}-blob" data-b="b"></span>
    </div>
    <span class="${v.c}-lbl la">Draft</span>
    <span class="${v.c}-lbl lb">Final</span>
  </div>
  <div class="${v.c}-ctrl">
    <input type="range" min="0" max="64" value="46" step="1" data-range aria-label="Separation in pixels">
    <button type="button" data-act>Merge ⇄</button>
  </div>
  <code class="${v.c}-out" data-out>gap 46px · goo 6px · 2 bodies</code>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-defs{position:absolute;width:0;height:0;overflow:hidden}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;border:1px solid color-mix(in srgb,currentColor 10%,transparent);isolation:isolate}
.${v.c}-goo{position:absolute;left:50%;top:50%;width:0;height:0;filter:url(#${v.c}-goo)}
.${v.c}-blob{position:absolute;left:-45px;top:-45px;width:90px;height:90px;border-radius:50%;
  background:var(--accent);transition:transform .62s ${INOUT}}
.${v.c}-blob[data-b="b"]{background:color-mix(in srgb,var(--accent) 88%,#ffffff 12%);
  transform:translateX(calc(var(--gap, 46px) * 1))}
.${v.c}-blob[data-b="a"]{transform:translateX(calc(var(--gap, 46px) * -1))}
.${v.c}-lbl{position:absolute;bottom:9px;font-family:${MONO};font-size:8.5px;letter-spacing:.14em;
  text-transform:uppercase;opacity:.6;transition:opacity .3s}
.${v.c}-lbl.la{left:11px}
.${v.c}-lbl.lb{right:11px}
.${v.c}-ctrl{display:flex;align-items:center;gap:8px}
.${v.c}-ctrl input{flex:1 1 auto;min-width:0;accent-color:var(--accent);height:16px}
.${v.c}-ctrl button{flex:none;border:1px solid color-mix(in srgb,currentColor 24%,transparent);
  background:transparent;color:inherit;border-radius:999px;padding:4px 9px;font:inherit;font-size:10px;
  font-weight:600;cursor:pointer}
.${v.c}-out{font-family:${MONO};font-size:8.5px;opacity:.55;letter-spacing:.01em}
@media (prefers-reduced-motion:reduce){.${v.c}-blob{transition:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var range = box.querySelector("[data-range]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
function paint() {
  var g = Number(range.value);
  stage.style.setProperty("--gap", g + "px");
  out.textContent = "gap " + g + "px · goo 6px · 2 bodies";
}
range.addEventListener("input", paint);
btn.addEventListener("click", function () {
  range.value = Number(range.value) > 12 ? "0" : "46";
  paint();
});
paint();`
});

/* ------------------------------------------------------------
   4 · Count-up · Text
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "count-up", name: "Count-up", seed: 715, count: 24,
  tags: "count up count-up odometer number roll reel counter digits tabular numerals statistic metric tally",
  note: "A real odometer: each digit is a clipped slot with the old figure leaving at the top and the new one arriving from below, and the slots start 55 ms apart so the number builds from the left. Tabular numerals keep every column on the same width while it turns — without them the figure would twitch sideways on each frame — and the final value is written to the element's label when the roll lands.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-head"><span class="${v.c}-lbl">Monthly active</span><span class="${v.c}-pill">+18.4%</span></div>
  <div class="${v.c}-num" data-num aria-label="Monthly active users"></div>
  <div class="${v.c}-foot"><code data-out>5 digits · 700 ms</code><button type="button" data-act>Count up ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:9px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-lbl{font-family:${MONO};font-size:8.5px;letter-spacing:.13em;text-transform:uppercase;opacity:.55}
.${v.c}-pill{font-family:${MONO};font-size:8.5px;padding:2px 6px;border-radius:999px;
  border:1px solid color-mix(in srgb,var(--accent) 40%,transparent);color:var(--accent);
  background:color-mix(in srgb,var(--accent) 10%,transparent)}
.${v.c}-num{display:flex;align-items:flex-end;height:${v.sz === "lg" ? 58 : v.sz === "sm" ? 38 : 46}px;
  padding:2px 0;font-size:${v.sz === "lg" ? 46 : v.sz === "sm" ? 30 : 38}px;font-weight:700;
  letter-spacing:-.045em;line-height:1;font-variant-numeric:tabular-nums;
  font-feature-settings:"tnum" 1}
.${v.c}-d{position:relative;display:block;width:.62em;height:1em;overflow:hidden}
.${v.c}-slot{display:block;position:absolute;left:0;top:0;width:100%;height:2em;
  transition:transform 700ms ${OUT}}
.${v.c}-slot b{display:block;height:1em;line-height:1em;text-align:center;font-weight:inherit}
.${v.c}-sep{display:block;width:.3em;height:1em;line-height:1em;text-align:center;opacity:.45}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-slot{transition:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var num = box.querySelector("[data-num]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var VALUES = [12480, 18420, 9315, 26704];
var at = 0;
function build(text) {
  num.textContent = "";
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if (ch === ",") {
      var sep = document.createElement("b");
      sep.className = "${v.c}-sep";
      sep.textContent = ",";
      num.appendChild(sep);
      continue;
    }
    var d = document.createElement("span");
    d.className = "${v.c}-d";
    d.setAttribute("data-d", ch);
    d.innerHTML = '<span class="${v.c}-slot"><b>0</b><b>' + ch + "</b></span>";
    num.appendChild(d);
  }
}
function roll() {
  var digits = num.querySelectorAll(".${v.c}-d");
  digits.forEach(function (el) {
    var slot = el.firstElementChild;
    slot.style.transition = "none";
    slot.style.transform = "translateY(0)";
  });
  void num.offsetWidth;
  digits.forEach(function (el, i) {
    var slot = el.firstElementChild;
    slot.style.transition = "transform 700ms ${OUT}";
    slot.style.transitionDelay = (i * 55) + "ms";
    slot.style.transform = "translateY(-1em)";
  });
  num.setAttribute("aria-label", "Monthly active users " + VALUES[at].toLocaleString("en-US"));
  out.textContent = digits.length + " digits · 700 ms · rolls 0 → " + VALUES[at].toLocaleString("en-US");
}
var value = VALUES[at];
build(value.toLocaleString("en-US"));
box.dataset.value = String(value);
requestAnimationFrame(roll);
btn.addEventListener("click", function () {
  at = (at + 1) % VALUES.length;
  build(VALUES[at].toLocaleString("en-US"));
  box.dataset.value = String(VALUES[at]);
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  requestAnimationFrame(roll);
});`
});

/* ------------------------------------------------------------
   5 · Particles · Ambient
   ------------------------------------------------------------ */
FX({
  cat: "Canvas & Shaders", slug: "particles", name: "Particles", seed: 716, count: 24,
  tags: "particles particle field emitter canvas 2d confetti embers dust sparks ambient field drift sparkle",
  note: "Sixty embers on one 2D canvas: a fixed particle count, a rise with lateral drift, a flicker on opacity, and a pointer that pushes them aside instead of attracting them. The loop stops when the node leaves the document, which is the part that matters — a canvas animation that outlives its element is the usual leak.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage>
    <canvas class="${v.c}-cv" data-cv aria-label="Sixty embers drifting upward, repelled by the pointer"></canvas>
    <span class="${v.c}-cap">embers · 2D canvas</span>
  </div>
  <div class="${v.c}-foot"><code data-out>60 embers</code><button type="button" data-act>Burst ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:linear-gradient(160deg,#0b1018,#06070b 84%);isolation:isolate}
.${v.c}-cv{display:block;width:100%;height:100%;touch-action:pan-y}
.${v.c}-cap{position:absolute;left:10px;bottom:8px;font-family:${MONO};font-size:8px;
  letter-spacing:.13em;text-transform:uppercase;opacity:.45;pointer-events:none}
${FOOT(v)}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var cv = box.querySelector("[data-cv]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var ctx = cv.getContext("2d");
var dpr = Math.min(2, window.devicePixelRatio || 1);
var W = 0, H = 0;
var N = 60;
var ps = [];
var accent = "#7dd3fc";
function readAccent() {
  try {
    var raw = getComputedStyle(box).getPropertyValue("--accent").trim();
    if (raw) accent = raw;
  } catch (e) {}
}
readAccent();
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
var reduced = !!(mq && mq.matches);
var px = -999, py = -999;
function size() {
  var r = stage.getBoundingClientRect();
  W = Math.max(60, Math.round(r.width));
  H = Math.max(60, Math.round(r.height));
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function seed() {
  ps = [];
  for (var i = 0; i < N; i++) {
    ps.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 0.7 + Math.random() * 1.9,
      vy: 0.18 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.22,
      a: 0.18 + Math.random() * 0.6,
      ph: Math.random() * 6.28
    });
  }
}
function dot(p, alpha) {
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.r, 0, 6.283);
  ctx.fillStyle = accent;
  ctx.globalAlpha = alpha;
  ctx.fill();
  ctx.globalAlpha = 1;
}
function paint() {
  ctx.clearRect(0, 0, W, H);
  for (var i = 0; i < ps.length; i++) dot(ps[i], ps[i].a * 0.9);
}
function frame(t) {
  if (!root.isConnected) return;
  readAccent();
  var spd = parseFloat(getComputedStyle(root).getPropertyValue("--speed-factor"));
  spd = isFinite(spd) && spd > 0 ? spd : 1;
  ctx.clearRect(0, 0, W, H);
  for (var i = 0; i < ps.length; i++) {
    var p = ps[i];
    p.y -= p.vy * spd;
    p.x += (p.vx + Math.sin((t || 0) / 900 + p.ph) * 0.16) * spd;
    var dx = p.x - px, dy = p.y - py;
    var d2 = dx * dx + dy * dy;
    if (d2 < 1600 && d2 > 0.5) {
      var d = Math.sqrt(d2);
      p.x += (dx / d) * 1.1;
      p.y += (dy / d) * 1.1;
    }
    if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; }
    if (p.x < -6) p.x = W + 6;
    if (p.x > W + 6) p.x = -6;
    dot(p, p.a * (0.62 + 0.38 * Math.sin((t || 0) / 420 + p.ph)));
  }
  requestAnimationFrame(frame);
}
root.addEventListener("pg:tune", function () {
  if (!root.isConnected) return;
  readAccent();
  if (reduced) paint();
});
stage.addEventListener("mousemove", function (e) {
  var r = stage.getBoundingClientRect();
  px = e.clientX - r.left;
  py = e.clientY - r.top;
});
stage.addEventListener("mouseleave", function () { px = -999; py = -999; });
fit_stage();
function fit_stage() {
  size(); seed();
  if (reduced) paint(); else requestAnimationFrame(frame);
  out.textContent = N + " embers · " + W + "×" + H;
}
btn.addEventListener("click", function () {
  seed();
  if (reduced) paint();
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  out.textContent = N + " embers · " + W + "×" + H;
});
if (window.ResizeObserver) {
  var ro = new ResizeObserver(function () {
    if (!root.isConnected) { ro.disconnect(); return; }
    size();
    if (reduced) paint();
  });
  ro.observe(stage);
}`
});

/* ------------------------------------------------------------
   6 · Mask transition · Transition
   ------------------------------------------------------------ */
FX({
  cat: "Card effects", slug: "mask-transition", name: "Mask transition", seed: 717, count: 24,
  tags: "mask transition clip-path wipe iris split reveal mask-image inset circle polygon cut reveal",
  note: "One layer covers another and a moving shape cuts it away. The inset wipe leaves a straight edge, the iris grows a circle from its own centre, and the split opens two doors — all three are one clip-path on one element, so the layer underneath never moves and nothing is repainted except the mask edge.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage>
    <div class="${v.c}-a"><span>Draft</span><i>01</i></div>
    <div class="${v.c}-b" data-b><span>Final</span><i>02</i></div>
  </div>
  <div class="${v.c}-modes" role="group" aria-label="Mask shape">
    <button type="button" data-mode="wipe" aria-pressed="true">Wipe</button>
    <button type="button" data-mode="iris" aria-pressed="false">Iris</button>
    <button type="button" data-mode="split" aria-pressed="false">Split</button>
    <button type="button" class="${v.c}-act" data-act>Reveal ⇄</button>
  </div>
  <code class="${v.c}-out" data-out>clip-path: inset(0 100% 0 0)</code>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;${s.bd};isolation:isolate}
.${v.c}-a,.${v.c}-b{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;
  padding:11px 12px}
.${v.c}-a{background:linear-gradient(152deg,#1b1f2a,#0b0d13 84%)}
.${v.c}-a::after{content:"";position:absolute;left:12px;right:12px;top:16px;height:66px;
  border-radius:calc(${R(v)} * .5);border:1px dashed rgba(244,244,245,.18);
  background:repeating-linear-gradient(135deg,rgba(244,244,245,.06) 0 6px,transparent 6px 12px)}
.${v.c}-b{background:linear-gradient(148deg,var(--accent),var(--accent-dark) 86%);
  clip-path:var(--clip,inset(0 100% 0 0));transition:clip-path .62s ${INOUT};will-change:clip-path}
.${v.c}-a span,.${v.c}-b span{font-size:${FSZ(v)};font-weight:640;letter-spacing:-.02em;line-height:1}
.${v.c}-a span{color:#f4f4f5}
.${v.c}-b span{color:var(--accent-ink)}
.${v.c}-a i,.${v.c}-b i{font-style:normal;font-family:${MONO};font-size:8.5px;letter-spacing:.14em;margin-top:4px;opacity:.6}
.${v.c}-b i{color:var(--accent-ink)}
.${v.c}-b::after{content:"";position:absolute;right:12px;top:14px;width:34px;height:34px;border-radius:50%;
  border:1.5px solid color-mix(in srgb,var(--accent-ink) 55%,transparent)}
.${v.c}-modes{display:flex;align-items:center;gap:5px}
.${v.c}-modes button{flex:1 1 0;min-width:0;border:1px solid color-mix(in srgb,currentColor 20%,transparent);
  background:transparent;color:inherit;border-radius:999px;padding:5px 4px;font:inherit;font-size:10px;
  font-weight:600;line-height:1.3;cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s}
.${v.c}-modes button[aria-pressed="true"]{background:color-mix(in srgb,var(--accent) 20%,transparent);
  border-color:color-mix(in srgb,var(--accent) 60%,transparent)}
.${v.c}-modes button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-modes .${v.c}-act{flex:0 0 auto;padding:5px 9px}
.${v.c}-out{font-family:${MONO};font-size:8.5px;opacity:.55;letter-spacing:.01em;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (prefers-reduced-motion:reduce){.${v.c}-b{transition:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var layer = box.querySelector("[data-b]");
var out = box.querySelector("[data-out]");
var modes = Array.prototype.slice.call(box.querySelectorAll("[data-mode]"));
var btn = box.querySelector("[data-act]");
var mode = "wipe";
var p = 58;
function clipFor(m, pv) {
  if (m === "iris") return "circle(" + (pv * 0.72).toFixed(1) + "% at 50% 50%)";
  if (m === "split") {
    var w = (pv / 2).toFixed(1);
    var r = (100 - pv / 2).toFixed(1);
    return "polygon(0 0," + w + "% 0," + w + "% 100%,0 100%,0 0,100% 0,100% 100%," + r + "% 100%," + r + "% 0,100% 0)";
  }
  return "inset(0 " + (100 - pv).toFixed(1) + "% 0 0)";
}
function paint() {
  var c = clipFor(mode, p);
  stage.style.setProperty("--clip", c);
  out.textContent = "clip-path: " + c;
  box.dataset.clip = c;
  box.dataset.p = String(p);
}
modes.forEach(function (b) {
  b.addEventListener("click", function () {
    mode = b.getAttribute("data-mode");
    modes.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
    paint();
  });
});
btn.addEventListener("click", function () {
  p = p >= 99 ? 0 : 100;
  btn.textContent = p >= 99 ? "Restore ⇄" : "Reveal ⇄";
  paint();
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
paint();`
});

/* ------------------------------------------------------------
   7 · Kinetic typography · Text
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "kinetic-type", name: "Kinetic typography", seed: 718, count: 24,
  tags: "kinetic typography kinetic-type moving type split letters wave hover stretch marquee variable type display motion text",
  note: "Type treated as a material: each letter is its own span on a looping wave with a 120 ms delay down the word, and hovering a letter lifts it 28% as the rest keep moving. The slider changes one duration and both the wave and the ticker below follow it, which is how a kinetic type system should be wired.",
  html: (v) => {
    const word = "MOTION".split("").map((ch, i) => `<span data-l style="--i:${i}">${ch}</span>`).join("");
    return `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <div class="${v.c}-word" data-word aria-label="Motion">${word}</div>
    <div class="${v.c}-ticker" aria-hidden="true"><span>kinetic typography · type in motion · timing is the design · </span></div>
  </div>
  <div class="${v.c}-ctrl">
    <input type="range" min="0.8" max="2.6" step="0.1" value="1.4" data-range aria-label="Wave duration in seconds">
    <span class="${v.c}-read" data-out>wave 1.4s</span>
  </div>
</div>`;
  },
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;isolation:isolate}
.${v.c}-word{display:flex;font-size:${v.sz === "lg" ? 40 : v.sz === "sm" ? 26 : 33}px;font-weight:800;
  letter-spacing:-.045em;line-height:1;--dur:1.4s}
.${v.c}-word span{display:inline-block;animation:mx-wave var(--dur) ${INOUT} infinite;
  animation-delay:calc(var(--i) * -0.12s);transform-origin:50% 70%;cursor:default;
  transition:transform .28s ${SPRING},color .28s}
@media (hover:hover) and (pointer:fine){
  .${v.c}-word span:hover{transform:translateY(-28%) scale(1.18);color:var(--accent)}
}
.${v.c}-ticker{max-width:86%;overflow:hidden;white-space:nowrap;
  border-top:1px solid color-mix(in srgb,currentColor 12%,transparent);
  border-bottom:1px solid color-mix(in srgb,currentColor 12%,transparent);padding:5px 0}
.${v.c}-ticker span{display:inline-block;font-family:${MONO};font-size:8.5px;letter-spacing:.18em;
  text-transform:uppercase;opacity:.5;animation:mx-marq calc(var(--dur) * 6) linear infinite}
.${v.c}-ctrl{display:flex;align-items:center;gap:8px}
.${v.c}-ctrl input{flex:1 1 auto;min-width:0;accent-color:var(--accent);height:16px}
.${v.c}-read{font-family:${MONO};font-size:8.5px;opacity:.55;flex:none}
@keyframes mx-wave{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-16%) rotate(-4deg)}}
@keyframes mx-marq{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){
  .${v.c}-word span,.${v.c}-ticker span{animation:none}
  .${v.c}-word span:hover{transform:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var word = box.querySelector("[data-word]");
var range = box.querySelector("[data-range]");
var out = box.querySelector("[data-out]");
function paint() {
  var s = Number(range.value).toFixed(1);
  word.style.setProperty("--dur", s + "s");
  out.textContent = "wave " + s + "s · " + word.children.length + " letters";
}
range.addEventListener("input", paint);
paint();`
});

/* ------------------------------------------------------------
   8 · Shape morph · Transition
   ------------------------------------------------------------ */
FX({
  cat: "3D & Perspective", slug: "shape-morph", name: "Shape morph", seed: 719, count: 24,
  tags: "shape morph morphing clip-path polygon border-radius blob square star transform geometry tween",
  note: "Both outlines are eight points, listed in the same order, so the browser can tween them point by point and the shape bends instead of crossfading. The readout prints the polygon it is painting; hold the slider anywhere between the ends and the outline is a real intermediate, not a blend of two images.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <div class="${v.c}-shape" data-shape aria-hidden="true"></div>
    <span class="${v.c}-tag" data-tag>square</span>
  </div>
  <div class="${v.c}-ctrl">
    <input type="range" min="0" max="100" value="0" step="1" data-range aria-label="Morph amount">
    <button type="button" data-act>Morph ⇄</button>
  </div>
  <code class="${v.c}-out" data-out>clip-path: polygon(8 points) · 0%</code>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  display:flex;align-items:center;justify-content:center;isolation:isolate}
.${v.c}-shape{width:${v.sz === "lg" ? 118 : v.sz === "sm" ? 84 : 100}px;aspect-ratio:1;
  background:conic-gradient(from 210deg,var(--accent),var(--accent-dark) 42%,var(--accent) 78%,color-mix(in srgb,var(--accent) 64%,#0b0b10 36%));
  clip-path:var(--clip,square());transition:clip-path .7s ${INOUT};
  box-shadow:0 0 40px -12px var(--accent-glow)}
.${v.c}-shape.is-drag{transition:none}
.${v.c}-tag{position:absolute;left:10px;top:8px;font-family:${MONO};font-size:8px;
  letter-spacing:.12em;text-transform:uppercase;opacity:.62;padding:2px 6px;border-radius:999px;
  background:color-mix(in srgb,#0b0b0e 66%,transparent);border:1px solid color-mix(in srgb,currentColor 16%,transparent)}
.${v.c}-ctrl{display:flex;align-items:center;gap:8px}
.${v.c}-ctrl input{flex:1 1 auto;min-width:0;accent-color:var(--accent);height:16px}
.${v.c}-ctrl button{flex:none;border:1px solid color-mix(in srgb,currentColor 24%,transparent);
  background:transparent;color:inherit;border-radius:999px;padding:4px 9px;font:inherit;font-size:10px;
  font-weight:600;cursor:pointer}
.${v.c}-out{font-family:${MONO};font-size:8.5px;opacity:.55;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (prefers-reduced-motion:reduce){.${v.c}-shape{transition:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var shape = box.querySelector("[data-shape]");
var tag = box.querySelector("[data-tag]");
var range = box.querySelector("[data-range]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var A = [[0,0],[50,0],[100,0],[100,50],[100,100],[50,100],[0,100],[0,50]];
var B = [[50,0],[61,39],[100,50],[61,61],[50,100],[39,61],[0,50],[39,39]];
function paint() {
  var p = Number(range.value) / 100;
  var pts = A.map(function (a, i) {
    var x = (a[0] + (B[i][0] - a[0]) * p).toFixed(2);
    var y = (a[1] + (B[i][1] - a[1]) * p).toFixed(2);
    return x + "% " + y + "%";
  });
  var clip = "polygon(" + pts.join(",") + ")";
  shape.style.setProperty("--clip", clip);
  box.dataset.p = String(Math.round(p * 100));
  out.textContent = "clip-path: polygon(8 points) · " + Math.round(p * 100) + "%";
  tag.textContent = p < 0.06 ? "square · 8 pts" : p > 0.94 ? "star · 8 pts" : "morph " + Math.round(p * 100) + "%";
}
range.addEventListener("input", function () {
  shape.classList.add("is-drag");
  paint();
  clearTimeout(shape._t);
  shape._t = setTimeout(function () { shape.classList.remove("is-drag"); }, 240);
});
btn.addEventListener("click", function () {
  shape.classList.remove("is-drag");
  range.value = Number(range.value) > 50 ? "0" : "100";
  paint();
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
paint();`
});

/* ------------------------------------------------------------
   9 · Parallax · Depth
   ------------------------------------------------------------ */
FX({
  cat: "3D & Perspective", slug: "parallax", name: "Parallax", seed: 720, count: 24,
  tags: "parallax layers depth scroll pointer multi-plane planes speed translation 3d landscape differential",
  note: "Five planes, one pointer, five factors: 0.06× for the sun, then 0.22, 0.5 and 1.15 for the ridges, so the near ground outruns the horizon by nineteen times. When the pointer rests, the same value drifts on a slow sine, which is what keeps a parallax scene from looking frozen on a phone.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-scene" data-scene>
    <span class="${v.c}-sun" data-f="0.06" aria-hidden="true"></span>
    <span class="${v.c}-ridge r1" data-f="0.22" aria-hidden="true"></span>
    <span class="${v.c}-ridge r2" data-f="0.5" aria-hidden="true"></span>
    <span class="${v.c}-ridge r3" data-f="1.15" aria-hidden="true"></span>
    <span class="${v.c}-fg" data-f="1.6" aria-hidden="true"></span>
    <span class="${v.c}-read" data-out>x 0 · y 0</span>
  </div>
  <div class="${v.c}-foot"><code>0.06× · 0.22× · 0.5× · 1.15×</code><span class="${v.c}-hint">pointer</span></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-scene{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;${s.bd};
  background:linear-gradient(178deg,#0a1020,color-mix(in srgb,var(--accent) 22%,#0a0f1c 78%) 68%,#070a11);
  isolation:isolate}
.${v.c}-sun{position:absolute;left:50%;top:34px;width:34px;height:34px;margin-left:-17px;border-radius:50%;
  background:radial-gradient(circle at 40% 36%,#fff,var(--accent) 62%,color-mix(in srgb,var(--accent) 30%,transparent));
  box-shadow:0 0 26px 6px color-mix(in srgb,var(--accent) 34%,transparent);
  transform:translate3d(calc(var(--px,0px) * var(--f,0)),calc(var(--py,0px) * var(--f,0) * .4),0)}
.${v.c}-ridge,.${v.c}-fg{position:absolute;left:-10%;right:-10%;bottom:0;
  transform:translate3d(calc(var(--px,0px) * var(--f,0)),calc(var(--py,0px) * var(--f,0) * .35),0);
  will-change:transform}
.${v.c}-ridge.r1{height:74%;background:color-mix(in srgb,var(--accent) 30%,#0b1524 70%);
  clip-path:polygon(0 100%,0 62%,14% 44%,30% 58%,46% 30%,62% 56%,78% 40%,100% 60%,100% 100%);opacity:.55}
.${v.c}-ridge.r2{height:58%;background:color-mix(in srgb,var(--accent) 18%,#0a1018 82%);
  clip-path:polygon(0 100%,0 76%,18% 58%,34% 70%,52% 48%,70% 68%,86% 54%,100% 72%,100% 100%);opacity:.8}
.${v.c}-ridge.r3{height:42%;background:color-mix(in srgb,var(--accent) 9%,#080c13 91%);
  clip-path:polygon(0 100%,0 88%,20% 74%,40% 84%,58% 68%,76% 82%,100% 72%,100% 100%)}
.${v.c}-fg{height:20%;background:#05070b;opacity:.94;
  clip-path:polygon(0 100%,0 72%,16% 52%,34% 68%,52% 44%,70% 64%,84% 50%,100% 66%,100% 100%)}
.${v.c}-read{position:absolute;left:9px;bottom:7px;font-family:${MONO};font-size:8px;
  letter-spacing:.06em;color:#e9eef8;opacity:.62}
${FOOT(v)}
.${v.c}-hint{font-family:${MONO};font-size:8.5px;opacity:.45;flex:none}
@media (prefers-reduced-motion:reduce){.${v.c}-ridge,.${v.c}-fg,.${v.c}-sun{transform:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var scene = box.querySelector("[data-scene]");
var out = box.querySelector("[data-out]");
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
var reduced = !!(mq && mq.matches);
var px = 0, py = 0, idle = 0, t0 = 0;
function paint() {
  scene.style.setProperty("--px", px.toFixed(2) + "px");
  scene.style.setProperty("--py", py.toFixed(2) + "px");
  scene.dataset.px = px.toFixed(1);
  out.textContent = "x " + Math.round(px) + " · y " + Math.round(py) + " · 5 planes";
}
scene.addEventListener("mousemove", function (e) {
  var r = scene.getBoundingClientRect();
  px = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 30;
  py = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 22;
  idle = 0;
  paint();
});
scene.addEventListener("mouseleave", function () { idle = 0; });
if (!reduced) {
  (function loop(t) {
    if (!root.isConnected) return;
    if (!t0) t0 = t || 0;
    var now = (t || 0) - t0;
    idle += 16;
    if (idle > 700) {
      px = Math.sin(now / 2600) * 9;
      py = Math.cos(now / 3400) * 6;
      paint();
    }
    requestAnimationFrame(loop);
  })();
}
paint();`
});

/* ------------------------------------------------------------
   10 · Glitch · Feedback
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "glitch", name: "Glitch", seed: 721, count: 24,
  tags: "glitch rgb chromatic split slice jitter scanline burst corruption error signal shift aberration",
  note: "A broken frame, built from two copies of the same text: one pushed into cyan, one into pink, each clipped into horizontal slices that jump on a stepped timeline. The base word jitters by the strength value, the scanline is a repeating gradient, and the whole burst is removed on a timer so nothing keeps moving after the moment has passed.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <span class="${v.c}-word" data-word data-text="SIGNAL" aria-label="Signal">SIGNAL</span>
    <span class="${v.c}-scan" aria-hidden="true"></span>
  </div>
  <div class="${v.c}-ctrl">
    <input type="range" min="1" max="8" value="4" step="1" data-range aria-label="Glitch strength in pixels">
    <button type="button" data-act>Glitch ↺</button>
  </div>
  <code class="${v.c}-out" data-out>rgb split ±4px · 4 slices</code>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  display:flex;align-items:center;justify-content:center;isolation:isolate;--amp:4}
.${v.c}-word{position:relative;display:inline-block;font-size:${v.sz === "lg" ? 40 : v.sz === "sm" ? 26 : 33}px;
  font-weight:800;letter-spacing:-.03em;line-height:1;color:currentColor}
.${v.c}-word::before,.${v.c}-word::after{content:attr(data-text);position:absolute;left:0;top:0;
  width:100%;pointer-events:none;mix-blend-mode:screen}
.${v.c}-word::before{color:#22d3ee;transform:translateX(calc(var(--amp) * -1px));
  clip-path:inset(12% 0 58% 0)}
.${v.c}-word::after{color:#f472b6;transform:translateX(calc(var(--amp) * 1px));
  clip-path:inset(62% 0 14% 0)}
.${v.c}.is-burst .${v.c}-word{animation:mx-jit .34s steps(2,end) 2}
.${v.c}.is-burst .${v.c}-word::before{animation:mx-slice-a .34s steps(2,end) 2}
.${v.c}.is-burst .${v.c}-word::after{animation:mx-slice-b .34s steps(2,end) 2}
.${v.c}-scan{position:absolute;inset:0;pointer-events:none;opacity:.22;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.14) 0 1px,transparent 1px 3px)}
.${v.c}.is-burst .${v.c}-scan{animation:mx-flash .5s steps(2,end) 1}
.${v.c}-ctrl{display:flex;align-items:center;gap:8px}
.${v.c}-ctrl input{flex:1 1 auto;min-width:0;accent-color:var(--accent);height:16px}
.${v.c}-ctrl button{flex:none;border:1px solid color-mix(in srgb,currentColor 24%,transparent);
  background:transparent;color:inherit;border-radius:999px;padding:4px 9px;font:inherit;font-size:10px;
  font-weight:600;cursor:pointer}
.${v.c}-out{font-family:${MONO};font-size:8.5px;opacity:.55}
@keyframes mx-jit{
  0%{transform:translate(0,0)}25%{transform:translate(-2px,1px)}
  50%{transform:translate(3px,-1px)}75%{transform:translate(-1px,0)}100%{transform:translate(0,0)}
}
@keyframes mx-slice-a{
  0%{clip-path:inset(8% 0 62% 0);transform:translateX(calc(var(--amp) * -1px))}
  50%{clip-path:inset(46% 0 30% 0);transform:translateX(calc(var(--amp) * -2.2px))}
  100%{clip-path:inset(12% 0 58% 0);transform:translateX(calc(var(--amp) * -1px))}
}
@keyframes mx-slice-b{
  0%{clip-path:inset(66% 0 10% 0);transform:translateX(calc(var(--amp) * 1px))}
  50%{clip-path:inset(24% 0 52% 0);transform:translateX(calc(var(--amp) * 2.4px))}
  100%{clip-path:inset(62% 0 14% 0);transform:translateX(calc(var(--amp) * 1px))}
}
@keyframes mx-flash{0%{opacity:.5}50%{opacity:.08}100%{opacity:.22}}
@media (prefers-reduced-motion:reduce){
  .${v.c}.is-burst .${v.c}-word,.${v.c}.is-burst .${v.c}-word::before,
  .${v.c}.is-burst .${v.c}-word::after,.${v.c}.is-burst .${v.c}-scan{animation:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector(".${v.c}-stage");
var range = box.querySelector("[data-range]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var timer = null;
function paint() {
  var a = Number(range.value);
  stage.style.setProperty("--amp", a);
  out.textContent = "rgb split ±" + a + "px · 4 slices";
}
function burst() {
  box.classList.remove("is-burst");
  void box.offsetWidth;
  box.classList.add("is-burst");
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  clearTimeout(timer);
  timer = setTimeout(function () { if (box.isConnected) box.classList.remove("is-burst"); }, 720);
}
range.addEventListener("input", paint);
btn.addEventListener("click", burst);
paint();`
});

/* ------------------------------------------------------------
   11 · Burst · Feedback
   ------------------------------------------------------------ */
FX({
  cat: "Interactive Tools", slug: "burst", name: "Burst", seed: 722, count: 24,
  tags: "burst radial sparks ring explode click trigger celebration confetti pop radial burst particles",
  note: "One point throws twelve sparks and two rings. The sparks are twelve absolutely positioned dots on transform transitions at staggered angles, the rings are two scaling borders, and both are removed after 700 ms, so a hundred clicks leave nothing behind in the DOM.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage>
    <span class="${v.c}-halo" aria-hidden="true"></span>
    <button type="button" class="${v.c}-target" data-target aria-label="Trigger a burst">
      <span class="${v.c}-dot" aria-hidden="true"></span>Tap
    </button>
    <span class="${v.c}-field" data-field aria-hidden="true"></span>
  </div>
  <div class="${v.c}-foot"><code data-out>12 sparks · 2 rings</code><button type="button" data-act>Burst ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  display:flex;align-items:center;justify-content:center;isolation:isolate}
.${v.c}-halo{position:absolute;left:50%;top:50%;width:110px;height:110px;margin:-55px 0 0 -55px;
  border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--accent) 30%,transparent),transparent 70%);filter:blur(4px)}
.${v.c}-target{position:relative;z-index:2;display:inline-flex;align-items:center;gap:7px;
  padding:9px 15px;border-radius:999px;border:1px solid color-mix(in srgb,var(--accent) 55%,transparent);
  background:color-mix(in srgb,var(--accent) 16%,#101014 84%);color:${s.ink};
  font:inherit;font-size:${FSZ(v)};font-weight:600;letter-spacing:-.01em;cursor:pointer;
  transition:transform .14s ${SPRING},background .18s}
.${v.c}-target:active{transform:scale(.95)}
.${v.c}-target:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.${v.c}-dot{width:7px;height:7px;border-radius:50%;background:var(--accent);
  box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 22%,transparent)}
.${v.c}-field{position:absolute;inset:0;pointer-events:none}
.${v.c}-spark{position:absolute;width:5px;height:5px;border-radius:50%;background:var(--accent);
  animation:mx-spark .68s cubic-bezier(.15,.7,.3,1) forwards}
.${v.c}-ring{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;
  border:1.5px solid color-mix(in srgb,var(--accent) 70%,transparent);
  animation:mx-ring .74s cubic-bezier(.16,1,.3,1) forwards}
@keyframes mx-spark{
  0%{transform:translate(-50%,-50%) scale(1);opacity:1}
  100%{transform:translate(calc(-50% + var(--tx)),calc(-50% + var(--ty))) scale(.15);opacity:0}
}
${FOOT(v)}
@keyframes mx-ring{
  0%{transform:scale(.3);opacity:.9}
  100%{transform:scale(4.2);opacity:0}
}
@media (prefers-reduced-motion:reduce){
  .${v.c}-spark,.${v.c}-ring{animation-duration:.01s}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var field = box.querySelector("[data-field]");
var out = box.querySelector("[data-out]");
var target = box.querySelector("[data-target]");
var btn = box.querySelector("[data-act]");
var bursts = 0;
function fire(cx, cy) {
  var r = stage.getBoundingClientRect();
  var scale = r.width / Math.max(1, stage.offsetWidth);
  var x = Math.max(8, Math.min(r.width - 8, cx - r.left)) / scale;
  var y = Math.max(8, Math.min(r.height - 8, cy - r.top)) / scale;
  for (var i = 0; i < 12; i++) {
    var a = (i / 12) * Math.PI * 2 + 0.22;
    var dist = 34 + (i % 3) * 14;
    var sp = document.createElement("span");
    sp.className = "${v.c}-spark";
    sp.style.left = x + "px";
    sp.style.top = y + "px";
    sp.style.setProperty("--tx", (Math.cos(a) * dist).toFixed(1) + "px");
    sp.style.setProperty("--ty", (Math.sin(a) * dist).toFixed(1) + "px");
    sp.style.animationDelay = (i % 3) * 30 + "ms";
    sp.style.background = i % 3 === 0 ? "#f4f4f5" : "var(--accent)";
    field.appendChild(sp);
    (function (node) { setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 900); })(sp);
  }
  for (var k = 0; k < 2; k++) {
    var ring = document.createElement("span");
    ring.className = "${v.c}-ring";
    ring.style.left = x + "px";
    ring.style.top = y + "px";
    ring.style.animationDelay = k * 110 + "ms";
    field.appendChild(ring);
    (function (node) { setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 1000); })(ring);
  }
  bursts += 1;
  box.dataset.bursts = String(bursts);
  out.textContent = "12 sparks · 2 rings · " + bursts + " bursts";
}
stage.addEventListener("click", function (e) {
  if (e.target.closest("[data-target]")) fire(e.clientX, e.clientY);
});
target.addEventListener("click", function (e) {
  var r = target.getBoundingClientRect();
  e.stopPropagation();
  fire(r.left + r.width / 2, r.top + r.height / 2);
});
btn.addEventListener("click", function () {
  var r = target.getBoundingClientRect();
  fire(r.left + r.width / 2, r.top + r.height / 2);
});`
});

/* ------------------------------------------------------------
   12 · Shape transition · Transition
   ------------------------------------------------------------ */
FX({
  cat: "Tabs & popups", slug: "shape-transition", name: "Shape transition", seed: 723, count: 24,
  tags: "shape transition container morph pill to modal expand geometry width height radius panel resize",
  note: "One element changes its own geometry: 138 × 38 at a 999 px radius becomes 252 × 130 at 16 px, while the pill label fades out and the panel fades in 120 ms later. Because it is one box growing rather than a modal appearing, the transition has a direction and the eye can follow it.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <div class="${v.c}-shell" data-shell>
      <button type="button" class="${v.c}-pill" data-act aria-expanded="false"><span class="${v.c}-plus" aria-hidden="true">+</span>New project</button>
      <div class="${v.c}-panel" data-panel aria-hidden="true">
        <div class="${v.c}-row"><b>New project</b><button type="button" class="${v.c}-x" data-close aria-label="Collapse to the pill">✕</button></div>
        <label class="${v.c}-field"><span>Name</span><input value="Untitled board" readonly></label>
        <div class="${v.c}-chips"><span>Web</span><span>Brand</span><span>+2</span></div>
      </div>
    </div>
  </div>
  <code class="${v.c}-out" data-out>w 138 · h 38 · r 999</code>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  display:flex;align-items:center;justify-content:center;isolation:isolate;overflow:hidden}
.${v.c}-shell{position:relative;width:138px;height:38px;border-radius:999px;overflow:hidden;
  border:1px solid color-mix(in srgb,var(--accent) 48%,transparent);
  background:color-mix(in srgb,var(--accent) 14%,#101014 86%);
  box-shadow:0 16px 30px -25px #000;
  transition:width .5s ${INOUT},height .5s ${INOUT},border-radius .5s ${INOUT},background .3s}
.${v.c}.is-open .${v.c}-shell{width:252px;height:130px;border-radius:16px;
  background:#101013;border-color:color-mix(in srgb,var(--accent) 34%,transparent)}
.${v.c}-pill{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:7px;
  border:0;background:transparent;color:inherit;font:inherit;font-size:${FSZ(v)};font-weight:600;
  letter-spacing:-.012em;cursor:pointer;transition:opacity .2s}
.${v.c}.is-open .${v.c}-pill{opacity:0;pointer-events:none}
.${v.c}-plus{font-size:14px;line-height:1;color:var(--accent)}
.${v.c}-panel{position:absolute;inset:0;padding:11px 12px;display:flex;flex-direction:column;gap:7px;
  opacity:0;transform:translateY(4px);transition:opacity .22s .16s,transform .26s .16s;pointer-events:none}
.${v.c}.is-open .${v.c}-panel{opacity:1;transform:none;pointer-events:auto}
.${v.c}-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-row b{font-size:${FSZ(v)};font-weight:640;letter-spacing:-.015em}
.${v.c}-x{border:0;background:transparent;color:inherit;opacity:.6;font:inherit;font-size:12px;
  cursor:pointer;padding:2px 4px;line-height:1}
.${v.c}-field{display:flex;flex-direction:column;gap:3px}
.${v.c}-field span{font-family:${MONO};font-size:8px;letter-spacing:.12em;text-transform:uppercase;opacity:.5}
.${v.c}-field input{width:100%;box-sizing:border-box;background:color-mix(in srgb,#fff 6%,transparent);
  border:1px solid color-mix(in srgb,#fff 12%,transparent);border-radius:6px;color:inherit;
  font:inherit;font-size:11px;padding:4px 7px}
.${v.c}-chips{display:flex;gap:4px}
.${v.c}-chips span{font-family:${MONO};font-size:8px;padding:2px 6px;border-radius:999px;
  background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent)}
.${v.c}-out{font-family:${MONO};font-size:8.5px;opacity:.55}
@media (prefers-reduced-motion:reduce){
  .${v.c}-shell,.${v.c}-panel,.${v.c}-pill{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var shell = box.querySelector("[data-shell]");
var panel = box.querySelector("[data-panel]");
var pill = box.querySelector("[data-act]");
var close = box.querySelector("[data-close]");
var out = box.querySelector("[data-out]");
function readback() {
  var r = shell.getBoundingClientRect();
  var rad = getComputedStyle(shell).borderTopLeftRadius;
  out.textContent = "w " + Math.round(r.width) + " · h " + Math.round(r.height) + " · r " + Math.round(parseFloat(rad) || 0);
  box.dataset.w = String(Math.round(r.width));
}
function set(open) {
  box.classList.toggle("is-open", open);
  pill.setAttribute("aria-expanded", open ? "true" : "false");
  panel.setAttribute("aria-hidden", open ? "false" : "true");
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  setTimeout(readback, 560);
}
pill.addEventListener("click", function () { set(true); });
close.addEventListener("click", function () { set(false); });
shell.addEventListener("transitionend", function (e) {
  if (e.propertyName === "width") readback();
});
setTimeout(readback, 620);
readback();`
});

/* ------------------------------------------------------------
   13 · Typewriter · Text
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "typewriter", name: "Typewriter", seed: 724, count: 24,
  tags: "typewriter typing caret cursor character reveal terminal delete loop typed text type-out",
  note: "One character per tick behind a real caret, then a hold, then a delete, then the next line. The spacing is deliberate: 55 ms per character to type, 26 ms to remove, and a 1.1 s hold, because a typewriter that types as fast as it deletes reads as a loading bar rather than a voice.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <div class="${v.c}-line"><span class="${v.c}-txt" data-txt></span><span class="${v.c}-care" aria-hidden="true"></span></div>
    <span class="${v.c}-meta" data-out>phrase 1 / 3</span>
  </div>
  <div class="${v.c}-foot"><code>55 ms per character</code><button type="button" data-act>Replay ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:12px;
  padding:0 18px;isolation:isolate;overflow:hidden}
.${v.c}-stage::before{content:"›";position:absolute;left:8px;top:12px;font-family:${MONO};
  font-size:10px;opacity:.3}
.${v.c}-line{display:flex;align-items:baseline;min-height:2.7em;max-width:100%}
.${v.c}-txt{font-size:${v.sz === "lg" ? 22 : v.sz === "sm" ? 15 : 18}px;font-weight:600;
  letter-spacing:-.022em;line-height:1.35;white-space:pre-wrap;word-break:break-word}
.${v.c}-care{display:inline-block;width:2px;height:1.05em;margin-left:2px;background:var(--accent);
  animation:mx-blink 1.05s steps(1,end) infinite;flex:none;transform:translateY(2px)}
.${v.c}-meta{font-family:${MONO};font-size:8px;letter-spacing:.1em;text-transform:uppercase;opacity:.45}
@keyframes mx-blink{0%,49%{opacity:1}50%,100%{opacity:0}}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-care{animation:none;opacity:1}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var txt = box.querySelector("[data-txt]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var PHRASES = ["Motion is a language.", "Timing beats easing.", "Ease out, then stop."];
var pi = 0, ci = 0, del = false, timer = null;
function tick() {
  if (!root.isConnected) return;
  var line = PHRASES[pi];
  ci += del ? -1 : 1;
  txt.textContent = line.slice(0, ci);
  out.textContent = "phrase " + (pi + 1) + " / " + PHRASES.length + " · " + txt.textContent.length + " chars";
  var wait = del ? 26 : 55;
  if (!del && ci >= line.length) { del = true; wait = 1150; }
  else if (del && ci <= 0) { del = false; pi = (pi + 1) % PHRASES.length; wait = 380; }
  timer = setTimeout(tick, wait);
}
function start() {
  clearTimeout(timer);
  pi = 0; ci = 0; del = false;
  txt.textContent = "";
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  timer = setTimeout(tick, 320);
}
btn.addEventListener("click", start);
start();`
});

/* ------------------------------------------------------------
   14 · Motion trail · Ambient
   ------------------------------------------------------------ */
FX({
  cat: "Cursor & Trails", slug: "motion-trail", name: "Motion trail", seed: 725, count: 24,
  tags: "motion trail cursor ghosting velocity stagger follow lag echo afterimage pointer trail smear",
  note: "Eight ghosts, each one chasing the one in front, so the trail bends around a corner instead of retracing the exact path. The head follows the pointer, the tail lags about 240 ms behind it, and when nobody touches the pad a slow lissajous curve drives the same chain so the piece is never static on a phone.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-pad" data-pad>
    ${Array.from({ length: 8 }, (_, i) => `<span class="${v.c}-dot" data-dot style="--i:${i}"></span>`).join("")}
    <span class="${v.c}-hint">move the pointer</span>
  </div>
  <div class="${v.c}-foot"><code data-out>8 ghosts · lag 0.26</code><span class="${v.c}-spd" data-spd>0 px/ms</span></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-pad{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  cursor:crosshair;isolation:isolate;touch-action:pan-y}
.${v.c}-pad::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(circle at 50% 50%,color-mix(in srgb,var(--accent) 12%,transparent),transparent 68%)}
.${v.c}-dot{position:absolute;left:0;top:0;border-radius:50%;background:var(--accent);
  width:calc(13px - var(--i) * 1.2px);height:calc(13px - var(--i) * 1.2px);
  margin:calc((13px - var(--i) * 1.2px) / -2) 0 0 calc((13px - var(--i) * 1.2px) / -2);
  opacity:calc(1 - var(--i) * 0.105);will-change:transform;pointer-events:none}
.${v.c}-dot[data-dot="0"]{width:13px;height:13px;margin:-6.5px 0 0 -6.5px;opacity:1}
.${v.c}-hint{position:absolute;left:10px;bottom:8px;font-family:${MONO};font-size:8px;
  letter-spacing:.13em;text-transform:uppercase;opacity:.4}
${FOOT(v)}
.${v.c}-spd{font-family:${MONO};font-size:8.5px;opacity:.5;flex:none}
@media (prefers-reduced-motion:reduce){.${v.c}-dot{transition:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var pad = box.querySelector("[data-pad]");
var dots = Array.prototype.slice.call(box.querySelectorAll("[data-dot]"));
var out = box.querySelector("[data-out]");
var spd = box.querySelector("[data-spd]");
var pts = dots.map(function () { return { x: 0, y: 0 }; });
var tx = 0, ty = 0, t0 = 0, last = 0, moving = 0, speed = 0;
var LAG = 0.26;
/* the chain starts already strung out along the path, so the first frame
   shows a trail rather than one dot on top of another */
(function seedChain() {
  var r = pad.getBoundingClientRect();
  var w = r.width || 300, h = r.height || 150;
  pts.forEach(function (p, i) {
    var tt = i * 0.42;
    p.x = w * (0.5 + 0.34 * Math.sin(tt));
    p.y = h * (0.5 + 0.3 * Math.sin(tt * 1.5 + 1.1));
  });
})();
function place() {
  pts.forEach(function (p, i) { dots[i].style.transform = "translate3d(" + p.x.toFixed(1) + "px," + p.y.toFixed(1) + "px,0)"; });
}
function aim(e) {
  var r = pad.getBoundingClientRect();
  tx = e.clientX - r.left;
  ty = e.clientY - r.top;
  moving = 900;
}
pad.addEventListener("mousemove", aim);
pad.addEventListener("pointerdown", aim);
(function loop(t) {
  if (!root.isConnected) return;
  if (!t0) { t0 = t || 0; var r0 = pad.getBoundingClientRect(); tx = r0.width * 0.5; ty = r0.height * 0.5; }
  var now = (t || 0) - t0;
  var r = pad.getBoundingClientRect();
  if (moving > 0) { moving -= 16; }
  else {
    tx = r.width * (0.5 + 0.34 * Math.sin(now / 1500));
    ty = r.height * (0.5 + 0.3 * Math.sin(now / 980 + 1.1));
  }
  var px0 = pts[0].x, py0 = pts[0].y;
  pts[0].x += (tx - pts[0].x) * (1 - LAG * 0.5);
  pts[0].y += (ty - pts[0].y) * (1 - LAG * 0.5);
  for (var i = 1; i < pts.length; i++) {
    pts[i].x += (pts[i - 1].x - pts[i].x) * (1 - LAG);
    pts[i].y += (pts[i - 1].y - pts[i].y) * (1 - LAG);
  }
  place();
  if (last) speed = Math.sqrt(Math.pow(pts[0].x - px0, 2) + Math.pow(pts[0].y - py0, 2)) / Math.max(1, (t || 0) - last);
  last = t || 0;
  if (Math.round(now) % 300 < 20) spd.textContent = (speed * 1000).toFixed(0) + " px/s";
  requestAnimationFrame(loop);
})();
place();
out.textContent = dots.length + " ghosts · lag " + LAG;`
});

/* ------------------------------------------------------------
   15 · Flip · Transition
   ------------------------------------------------------------ */
FX({
  cat: "3D & Perspective", slug: "flip", name: "Flip", seed: 726, count: 24,
  tags: "flip 3d rotateY rotateX backface card flip flip-layout first last invert play shared element layout transition",
  note: "Two things share the name. The card is a real rotateY(180deg) inside one perspective, with backface-visibility hiding the far side. The chip below is the FLIP technique: measure First, move it, measure Last, Invert with a transform, then Play the transform away — so the item travels from where it was instead of jumping to where it is.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-flip" data-flip role="button" tabindex="0" aria-pressed="false" aria-label="Flip the card">
    <div class="${v.c}-inner" data-inner>
      <div class="${v.c}-face front"><i>Brief</i><b>v2 · draft</b></div>
      <div class="${v.c}-face back"><i>Approved</i><b>Shipped</b></div>
    </div>
  </div>
  <div class="${v.c}-row">
    <div class="${v.c}-slot" data-slot="a"><span class="${v.c}-chip" data-chip>KB</span><i>Inbox</i></div>
    <div class="${v.c}-slot" data-slot="b"><i>Archive</i></div>
    <button type="button" class="${v.c}-move" data-act>Move</button>
  </div>
  <code class="${v.c}-out" data-out>rotateY 0° · FLIP Δ 0×0</code>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-flip{position:relative;height:96px;perspective:620px;cursor:pointer;outline:none}
.${v.c}-flip:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:10px}
.${v.c}-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;
  transition:transform .62s ${INOUT}}
.${v.c}.is-flipped .${v.c}-inner{transform:rotateY(180deg)}
.${v.c}-face{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;
  padding:11px 13px;border-radius:${R(v)};backface-visibility:hidden;-webkit-backface-visibility:hidden;
  border:1px solid color-mix(in srgb,currentColor 14%,transparent)}
.${v.c}-face.front{background:linear-gradient(150deg,color-mix(in srgb,var(--accent) 20%,#111116 80%),#0c0c10 88%)}
.${v.c}-face.back{background:linear-gradient(150deg,var(--accent),var(--accent-dark) 90%);
  transform:rotateY(180deg);color:var(--accent-ink);border-color:transparent}
.${v.c}-face i{font-style:normal;font-family:${MONO};font-size:8.5px;letter-spacing:.14em;
  text-transform:uppercase;opacity:.6}
.${v.c}-face b{font-size:${FSZ(v)};font-weight:640;letter-spacing:-.015em}
.${v.c}-row{display:flex;align-items:center;gap:6px}
.${v.c}-slot{position:relative;flex:1 1 0;min-width:0;height:32px;display:flex;align-items:center;gap:5px;
  padding:0 7px;border-radius:8px;border:1px dashed color-mix(in srgb,currentColor 18%,transparent)}
.${v.c}-slot i{font-style:normal;font-family:${MONO};font-size:7.5px;letter-spacing:.1em;
  text-transform:uppercase;opacity:.4;margin-left:auto;white-space:nowrap}
.${v.c}-chip{display:inline-flex;align-items:center;justify-content:center;height:20px;padding:0 7px;
  border-radius:6px;background:var(--accent);color:var(--accent-ink);
  font-family:${MONO};font-size:8.5px;font-weight:700;letter-spacing:.04em;will-change:transform}
.${v.c}-move{flex:none;border:1px solid color-mix(in srgb,currentColor 24%,transparent);
  background:transparent;color:inherit;border-radius:999px;padding:5px 9px;font:inherit;font-size:9.5px;
  font-weight:600;cursor:pointer;align-self:stretch}
.${v.c}-out{font-family:${MONO};font-size:8.5px;opacity:.55}
@media (prefers-reduced-motion:reduce){
  .${v.c}-inner{transition:none}
  .${v.c}-chip{transition:none !important}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var flip = box.querySelector("[data-flip]");
var chip = box.querySelector("[data-chip]");
var slotA = box.querySelector('[data-slot="a"]');
var slotB = box.querySelector('[data-slot="b"]');
var btn = box.querySelector("[data-act]");
var out = box.querySelector("[data-out]");
var flipped = false;
function turn() {
  flipped = !flipped;
  box.classList.toggle("is-flipped", flipped);
  flip.setAttribute("aria-pressed", flipped ? "true" : "false");
  out.textContent = "rotateY " + (flipped ? 180 : 0) + "° · " + (box.dataset.flip || "FLIP Δ 0×0");
}
flip.addEventListener("click", turn);
flip.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); turn(); }
});
btn.addEventListener("click", function () {
  var first = chip.getBoundingClientRect();
  var to = chip.parentNode === slotA ? slotB : slotA;
  to.appendChild(chip);
  var last = chip.getBoundingClientRect();
  var dx = first.left - last.left, dy = first.top - last.top;
  chip.style.transition = "none";
  chip.style.transform = "translate(" + dx + "px," + dy + "px)";
  void chip.offsetWidth;
  chip.style.transition = "transform .5s cubic-bezier(.16,1,.3,1)";
  chip.style.transform = "translate(0,0)";
  box.dataset.flip = "FLIP Δ " + Math.round(dx) + "×" + Math.round(dy);
  out.textContent = "rotateY " + (flipped ? 180 : 0) + "° · " + box.dataset.flip;
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});`
});

/* ------------------------------------------------------------
   16 · Liquid motion · Ambient
   ------------------------------------------------------------ */
FX({
  cat: "Canvas & Shaders", slug: "liquid-motion", name: "Liquid motion", seed: 727, count: 24,
  tags: "liquid motion fluid organic blob viscous wave metaball lava morphing surface continuous ambient gooey",
  note: "Three blurred bodies on long, offset border-radius keyframes, blended into one surface. Nothing starts and nothing stops: the durations are 6, 9 and 12 seconds so they never resync, and the viscosity control multiplies all three at once rather than changing a single speed.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <span class="${v.c}-orb o1" aria-hidden="true"></span>
    <span class="${v.c}-orb o2" aria-hidden="true"></span>
    <span class="${v.c}-orb o3" aria-hidden="true"></span>
    <span class="${v.c}-surface" aria-hidden="true"></span>
    <span class="${v.c}-cap">viscous surface</span>
  </div>
  <div class="${v.c}-ctrl">
    <input type="range" min="0.6" max="1.8" step="0.1" value="1" data-range aria-label="Viscosity">
    <span class="${v.c}-read" data-out>1.0× · 6s</span>
  </div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;
  background:radial-gradient(120% 120% at 30% 10%,#0d1424,#07080c 76%);${s.bd};isolation:isolate;
  --visc:1}
.${v.c}-orb{position:absolute;display:block;filter:blur(11px);mix-blend-mode:screen;opacity:.86;
  animation:mx-blob calc(6s * var(--visc)) ease-in-out infinite alternate;
  transition:border-radius 1s linear}
.${v.c}-orb.o1{width:120px;height:112px;left:16px;top:18px;
  background:radial-gradient(circle at 40% 38%,var(--accent),color-mix(in srgb,var(--accent) 40%,transparent) 72%)}
.${v.c}-orb.o2{width:104px;height:120px;right:26px;top:8px;
  background:radial-gradient(circle at 60% 40%,color-mix(in srgb,var(--accent) 60%,#ffffff 40%),transparent 74%);
  animation-duration:calc(9s * var(--visc));animation-delay:-2.4s}
.${v.c}-orb.o3{width:132px;height:96px;left:64px;bottom:-16px;
  background:radial-gradient(circle at 50% 50%,color-mix(in srgb,var(--accent) 70%,#0b1220 30%),transparent 76%);
  animation-duration:calc(12s * var(--visc));animation-delay:-5.1s}
.${v.c}-surface{position:absolute;left:0;right:0;bottom:0;height:44px;
  background:repeating-linear-gradient(180deg,color-mix(in srgb,var(--accent) 18%,transparent) 0 1px,transparent 1px 7px);
  mask-image:linear-gradient(180deg,transparent,#000 70%);
  -webkit-mask-image:linear-gradient(180deg,transparent,#000 70%);opacity:.7}
.${v.c}-cap{position:absolute;left:10px;bottom:8px;font-family:${MONO};font-size:8px;
  letter-spacing:.13em;text-transform:uppercase;opacity:.45}
.${v.c}-ctrl{display:flex;align-items:center;gap:8px}
.${v.c}-ctrl input{flex:1 1 auto;min-width:0;accent-color:var(--accent);height:16px}
.${v.c}-read{font-family:${MONO};font-size:8.5px;opacity:.55;flex:none}
@keyframes mx-blob{
  0%{border-radius:62% 38% 44% 56% / 48% 60% 40% 52%;transform:translate3d(0,0,0) rotate(0)}
  50%{border-radius:38% 62% 58% 42% / 60% 40% 56% 44%;transform:translate3d(10px,-6px,0) rotate(8deg)}
  100%{border-radius:50% 50% 34% 66% / 40% 58% 42% 60%;transform:translate3d(-6px,8px,0) rotate(-6deg)}
}
@media (prefers-reduced-motion:reduce){.${v.c}-orb{animation:none;border-radius:52% 48% 44% 56% / 50% 52% 48% 50%}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector(".${v.c}-stage");
var range = box.querySelector("[data-range]");
var out = box.querySelector("[data-out]");
var orb = box.querySelector(".${v.c}-orb");
function paint() {
  var k = Number(range.value).toFixed(1);
  stage.style.setProperty("--visc", k);
  var dur = "6.0s";
  try { dur = parseFloat(getComputedStyle(orb).animationDuration).toFixed(1) + "s"; } catch (e) {}
  out.textContent = k + "× · " + dur;
  box.dataset.visc = k;
}
range.addEventListener("input", paint);
paint();`
});

/* ------------------------------------------------------------
   17 · Line draw · Text
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "line-draw", name: "Line draw", seed: 728, count: 24,
  tags: "line draw stroke dasharray dashoffset svg path drawing signature write reveal trace underline",
  note: "The path is measured with getTotalLength(), that number becomes its stroke-dasharray, and stroke-dashoffset runs from the length to zero, so the line is written rather than faded in. One property animates, the geometry never changes, and the readout prints the length the browser actually measured.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <svg class="${v.c}-svg" viewBox="0 0 260 130" role="img" aria-label="A signature drawing itself">
      <path class="${v.c}-rule" d="M18 108 H242"/>
      <path class="${v.c}-path" data-path d="M22 86 C46 62 52 34 70 42 C88 50 74 92 96 92 C118 92 104 40 126 44 C148 48 136 96 158 90 C180 84 168 46 190 52 C210 58 206 78 236 60"/>
      <circle class="${v.c}-start" cx="22" cy="86" r="3.2"/>
    </svg>
    <span class="${v.c}-tag" data-tag>dashoffset —</span>
  </div>
  <div class="${v.c}-foot"><code data-out>path length —</code><button type="button" data-act>Draw ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  display:flex;align-items:center;justify-content:center;isolation:isolate}
.${v.c}-svg{display:block;width:100%;height:100%}
.${v.c}-rule{fill:none;stroke:color-mix(in srgb,currentColor 14%,transparent);stroke-width:1;
  stroke-dasharray:3 5}
.${v.c}-path{fill:none;stroke:var(--accent);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;
  transition:stroke-dashoffset 1.15s ${INOUT}}
.${v.c}-start{fill:var(--accent)}
.${v.c}-tag{position:absolute;right:10px;bottom:8px;font-family:${MONO};font-size:8px;
  letter-spacing:.05em;opacity:.45}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-path{transition:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var path = box.querySelector("[data-path]");
var tag = box.querySelector("[data-tag]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var len = 0;
try { len = Math.round(path.getTotalLength()); } catch (e) { len = 0; }
path.style.strokeDasharray = len + "px";
path.style.strokeDashoffset = len + "px";
function draw() {
  path.style.transition = "none";
  path.style.strokeDashoffset = len + "px";
  void path.getBoundingClientRect();
  path.style.transition = "";
  path.style.strokeDashoffset = "0px";
  tag.textContent = "dashoffset " + len + " → 0";
  out.textContent = "path length " + len + "px";
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
}
btn.addEventListener("click", draw);
out.textContent = "path length " + len + "px";
tag.textContent = "dasharray " + len + "px";
requestAnimationFrame(draw);`
});

/* ------------------------------------------------------------
   18 · Overshoot · Physics
   ------------------------------------------------------------ */
FX({
  cat: "Sliders", slug: "overshoot", name: "Overshoot", seed: 729, count: 24,
  tags: "overshoot spring elastic bounce cubic-bezier physics past target settle toggle switch stiffness damping",
  note: "A real spring, integrated frame by frame: stiffness 520 and a damping value the slider moves from 26 to 14. The knob passes the stop, the readout prints how far past it went, and settling is the spring running out of energy rather than a transition ending — which is why the peak is measurable instead of assumed.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <div class="${v.c}-track" data-track role="switch" tabindex="0" aria-checked="false" aria-label="Auto-save with a spring knob">
      <span class="${v.c}-stop" aria-hidden="true"></span>
      <span class="${v.c}-knob" data-knob aria-hidden="true"></span>
    </div>
    <span class="${v.c}-on" data-state>Auto-save off</span>
    <span class="${v.c}-read" data-out>peak 0.0% past the stop</span>
  </div>
  <div class="${v.c}-ctrl">
    <span class="${v.c}-lbl">bounce</span>
    <input type="range" min="0" max="100" value="45" data-range aria-label="Bounce amount">
    <button type="button" data-act>Toggle ↺</button>
  </div>
  <code class="${v.c}-out">spring · k 520 · damping 26 → 14</code>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;isolation:isolate}
.${v.c}-track{position:relative;width:214px;height:46px;border-radius:999px;cursor:pointer;
  background:color-mix(in srgb,currentColor 8%,transparent);
  border:1px solid color-mix(in srgb,currentColor 16%,transparent);outline:none;
  display:flex;align-items:center}
.${v.c}-track:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.${v.c}-stop{position:absolute;right:10px;top:50%;width:34px;height:34px;margin-top:-17px;
  border-radius:50%;border:1px dashed color-mix(in srgb,var(--accent) 46%,transparent)}
.${v.c}-knob{position:absolute;left:6px;top:6px;width:34px;height:34px;border-radius:50%;
  background:linear-gradient(160deg,var(--accent),var(--accent-dark));
  box-shadow:0 6px 16px -8px var(--accent-glow),inset 0 1px 0 color-mix(in srgb,#fff 40%,transparent);
  will-change:transform}
.${v.c}-on{font-family:${MONO};font-size:8.5px;letter-spacing:.12em;
  text-transform:uppercase;opacity:.55;pointer-events:none}
.${v.c}-read{font-family:${MONO};font-size:8.5px;letter-spacing:.03em;opacity:.6}
.${v.c}-ctrl{display:flex;align-items:center;gap:8px}
.${v.c}-lbl{font-family:${MONO};font-size:8px;letter-spacing:.12em;text-transform:uppercase;opacity:.5;flex:none}
.${v.c}-ctrl input{flex:1 1 auto;min-width:0;accent-color:var(--accent);height:16px}
.${v.c}-ctrl button{flex:none;border:1px solid color-mix(in srgb,currentColor 24%,transparent);
  background:transparent;color:inherit;border-radius:999px;padding:4px 9px;font:inherit;font-size:10px;
  font-weight:600;cursor:pointer}
.${v.c}-out{font-family:${MONO};font-size:8.5px;opacity:.45}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var track = box.querySelector("[data-track]");
var knob = box.querySelector("[data-knob]");
var stateOut = box.querySelector("[data-state]");
var range = box.querySelector("[data-range]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var on = false;
var x = 6, v = 0, target = 6, raf = 0, last = 0, peak = 0, settled = true;
function travel() { return Math.max(20, track.clientWidth - 46); }
function damping() { return 26 - (Number(range.value) / 100) * 12; }
function commit(next) {
  on = next;
  track.setAttribute("aria-checked", on ? "true" : "false");
  track.style.background = on ? "color-mix(in srgb,var(--accent) 16%,transparent)" : "";
  if (stateOut) stateOut.textContent = on ? "Auto-save on" : "Auto-save off";
  target = on ? travel() : 6;
  peak = 0;
  settled = false;
  if (!raf) { last = 0; raf = requestAnimationFrame(step); }
  box.dataset.on = on ? "1" : "0";
}
function step(t) {
  if (!root.isConnected) { raf = 0; return; }
  if (!last) last = t || 0;
  var dt = Math.min(0.032, Math.max(0.001, ((t || 0) - last) / 1000));
  last = t || 0;
  var k = 520, c = damping();
  var a = (target - x) * k - v * c;
  v += a * dt;
  x += v * dt;
  var past = on ? x - target : target - x;
  if (past > peak) peak = past;
  if (Math.abs(target - x) < 0.15 && Math.abs(v) < 2) { x = target; v = 0; settled = true; }
  knob.style.transform = "translateX(" + x.toFixed(2) + "px)";
  var pct = (peak / Math.max(1, travel() - 6)) * 100;
  out.textContent = "peak " + pct.toFixed(1) + "% past the stop" + (settled ? "" : " · moving");
  box.dataset.peak = pct.toFixed(1);
  if (settled && raf) { raf = 0; return; }
  raf = requestAnimationFrame(step);
}
track.addEventListener("click", function () { commit(!on); });
track.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); commit(!on); }
});
btn.addEventListener("click", function () { commit(!on); box.dataset.runs = String(Number(box.dataset.runs || 0) + 1); });
range.addEventListener("input", function () { if (!settled && !raf) { last = 0; raf = requestAnimationFrame(step); } });
knob.style.transform = "translateX(6px)";
track.setAttribute("aria-checked", "false");`
});

/* ------------------------------------------------------------
   19 · Light sweep · Ambient
   ------------------------------------------------------------ */
FX({
  cat: "Hover effects", slug: "light-sweep", name: "Light sweep", seed: 730, count: 24,
  tags: "light sweep specular sheen glare metallic shine glint shine sweep surface highlight reflection",
  note: "A specular band crosses a surface at 18°, the way a brushed-metal plaque catches a light. The band is a skewed white-to-transparent gradient on translateX, clipped by the plate; the pointer adds a second radial glare at its own position, so the surface answers to both the loop and the hand.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-plate" data-plate>
    <span class="${v.c}-sheen" aria-hidden="true"></span>
    <span class="${v.c}-glare" aria-hidden="true"></span>
    <span class="${v.c}-mark" aria-hidden="true">ES</span>
    <b>Brushed steel</b>
    <i>Specular · 18°</i>
  </div>
  <div class="${v.c}-foot"><code data-out>sheen 18° · 3.2s</code><span class="${v.c}-hint">pointer steers the glare</span></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};--gx:50%;--gy:40%;
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-plate{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:linear-gradient(162deg,#3a414d,#1e232a 44%,#13161b 72%,#2c3139);
  display:flex;flex-direction:column;justify-content:flex-end;padding:12px;isolation:isolate}
.${v.c}-plate::before{content:"";position:absolute;inset:0;
  background:repeating-linear-gradient(92deg,rgba(255,255,255,.05) 0 1px,transparent 1px 3px);opacity:.5}
.${v.c}-sheen{position:absolute;top:-60%;bottom:-60%;left:-40%;width:44%;pointer-events:none;
  background:linear-gradient(96deg,transparent,rgba(255,255,255,.52) 44%,rgba(255,255,255,.86) 50%,rgba(255,255,255,.24) 56%,transparent);
  filter:blur(2px);transform:skewX(-18deg) translateX(0);
  animation:mx-sheen ${v.mo === "swift" ? "2.4s" : v.mo === "spring" ? "3.6s" : "3.2s"} ${INOUT} infinite;
  mix-blend-mode:screen}
.${v.c}-glare{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:0;
  background:radial-gradient(120px 90px at var(--gx) var(--gy),rgba(255,255,255,.34),transparent 70%);
  transition:opacity .3s}
.${v.c}-plate:hover .${v.c}-glare{opacity:1}
.${v.c}-mark{position:absolute;left:12px;top:12px;width:26px;height:26px;border-radius:7px;
  display:flex;align-items:center;justify-content:center;font-family:${MONO};font-size:9px;
  letter-spacing:.04em;color:#dfe6f2;border:1px solid rgba(255,255,255,.22);
  background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.02))}
.${v.c}-hint{font-family:${MONO};font-size:8.5px;opacity:.45;flex:none}
${FOOT(v)}
.${v.c}-plate b{position:relative;font-size:${FSZ(v)};font-weight:640;letter-spacing:-.015em;color:#eef2f8}
.${v.c}-plate i{position:relative;font-style:normal;font-family:${MONO};font-size:8px;
  letter-spacing:.14em;text-transform:uppercase;color:rgba(238,242,248,.5);margin-top:3px}
.${v.c}-hint{font-family:${MONO};font-size:8.5px;opacity:.45;flex:none}
@keyframes mx-sheen{
  0%{transform:skewX(-18deg) translateX(-140%)}
  100%{transform:skewX(-18deg) translateX(420%)}
}
@media (prefers-reduced-motion:reduce){.${v.c}-sheen{animation:none;left:34%;opacity:.5}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var plate = box.querySelector("[data-plate]");
var sheen = box.querySelector(".${v.c}-sheen");
var out = box.querySelector("[data-out]");
plate.addEventListener("mousemove", function (e) {
  var r = plate.getBoundingClientRect();
  var x = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
  var y = ((e.clientY - r.top) / Math.max(1, r.height)) * 100;
  plate.style.setProperty("--gx", x.toFixed(1) + "%");
  plate.style.setProperty("--gy", y.toFixed(1) + "%");
});
var dur = "3.2s";
try { dur = parseFloat(getComputedStyle(sheen).animationDuration).toFixed(1) + "s"; } catch (e) {}
out.textContent = "sheen 18° · " + dur;`
});

/* ------------------------------------------------------------
   20 · Impact shake · Feedback
   ------------------------------------------------------------ */
FX({
  cat: "Interactive Tools", slug: "impact-shake", name: "Impact shake", seed: 731, count: 24,
  tags: "impact shake error shake jitter shock hit rejection invalid vibrate micro-shake feedback declined",
  note: "A shake that decays: eight pixels, then seven the other way, then five, three, one, zero, in 460 ms. The amplitude halves each swing and the rotation stays under a degree, so it reads as an impact rather than a wobble; the message underneath does the explaining, and the class is removed on animationend so a second press starts clean.",
  html: (v) => `<div class="${v.c}" data-box data-attempts="0">
  <div class="${v.c}-card" data-card>
    <div class="${v.c}-top"><span class="${v.c}-lbl">Card number</span><span class="${v.c}-brand">VISA</span></div>
    <div class="${v.c}-line">
      <input class="${v.c}-input" value="4242 4242 4242 0000" readonly aria-label="Card number">
      <button type="button" class="${v.c}-pay" data-act>Pay ₹24</button>
    </div>
    <p class="${v.c}-err" data-err hidden>Card declined — check the number.</p>
  </div>
  <div class="${v.c}-foot"><code data-out>decay 8 → 0px · 0.46s</code><button type="button" data-reset>Reset ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-card{padding:11px 12px;border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 10%,transparent);will-change:transform}
.${v.c}-card.is-shake{animation:mx-shake .46s cubic-bezier(.36,.07,.19,.97) both}
.${v.c}-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-lbl{font-family:${MONO};font-size:8px;letter-spacing:.13em;text-transform:uppercase;opacity:.5}
.${v.c}-brand{font-family:${MONO};font-size:8px;font-weight:700;letter-spacing:.16em;opacity:.6}
.${v.c}-line{display:flex;gap:6px;margin-top:7px}
.${v.c}-input{flex:1 1 auto;min-width:0;background:color-mix(in srgb,#fff 7%,transparent);
  border:1px solid color-mix(in srgb,#fff 14%,transparent);border-radius:7px;color:inherit;
  font:inherit;font-family:${MONO};font-size:10.5px;letter-spacing:.04em;padding:6px 8px}
.${v.c}-card.is-bad .${v.c}-input{border-color:#f87171;box-shadow:0 0 0 3px rgba(248,113,113,.18)}
.${v.c}-pay{flex:none;border:1px solid var(--accent);background:var(--accent);color:var(--accent-ink);
  border-radius:7px;padding:6px 10px;font:inherit;font-size:10.5px;font-weight:600;cursor:pointer;
  transition:transform .12s ${SPRING}}
.${v.c}-pay:active{transform:scale(.95)}
.${v.c}-pay:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-err{display:none;margin:8px 0 0;font-size:10.5px;line-height:1.35;color:#fca5a5}
.${v.c}-err.is-on{display:block}
@keyframes mx-shake{
  0%,100%{transform:translateX(0) rotate(0)}
  12%{transform:translateX(-8px) rotate(-.6deg)}
  24%{transform:translateX(7px) rotate(.5deg)}
  38%{transform:translateX(-5px) rotate(-.35deg)}
  52%{transform:translateX(3px) rotate(.2deg)}
  68%{transform:translateX(-2px) rotate(-.1deg)}
  84%{transform:translateX(1px) rotate(0)}
}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-card.is-shake{animation-duration:.01s}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var card = box.querySelector("[data-card]");
var err = box.querySelector("[data-err]");
var out = box.querySelector("[data-out]");
var pay = box.querySelector("[data-act]");
var reset = box.querySelector("[data-reset]");
var timer = null;
function hit() {
  card.classList.remove("is-shake");
  void card.offsetWidth;
  card.classList.add("is-shake");
  card.classList.add("is-bad");
  err.hidden = false;
  err.classList.add("is-on");
  var n = Number(box.dataset.attempts || 0) + 1;
  box.dataset.attempts = String(n);
  out.textContent = "decay 8 → 0px · 0.46s · " + n + " attempt" + (n === 1 ? "" : "s");
  clearTimeout(timer);
  timer = setTimeout(function () {
    if (card.isConnected) card.classList.remove("is-shake");
  }, 520);
}
function clear() {
  card.classList.remove("is-shake", "is-bad");
  err.hidden = true;
  err.classList.remove("is-on");
  box.dataset.attempts = "0";
  out.textContent = "decay 8 → 0px · 0.46s";
}
pay.addEventListener("click", hit);
reset.addEventListener("click", clear);
card.addEventListener("animationend", function () { card.classList.remove("is-shake"); });`
});


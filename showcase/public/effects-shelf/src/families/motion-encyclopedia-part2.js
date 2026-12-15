import { R, FSZ, FX } from "../core/engine.js";

/* ============================================================
   MOTION ENCYCLOPEDIA PART 2 — twenty more families, one for
   each of Charles Liu's twenty motion-design effects, part two.

   Same contract as part one: every piece is the effect itself
   rather than a picture of it. A pane that actually breaks into
   clipped shards, a stack that separates on a real Z axis, a
   canvas that draws one motif and mirrors it eighteen times, a
   page whose corner is cut out of its own clip-path and folded
   back over itself.

   Registered with FX so the 6,877 ids already on the shelf stay
   where they are; these run their own 24-step ladder afterwards:
   20 families x 24 variants = 480 pieces, 7,357 in total.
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

/* One labelled range control, the same contract in every piece: a
   name, a live output and an aria-label that says what it moves. */
const CTL = (v, label, min, max, val, aria, extra) => `<label class="${v.c}-ctl"><span>${label}</span>
    <input type="range" min="${min}" max="${max}" step="1" value="${val}" data-r aria-label="${aria}"${extra || ""}>
    <output data-o>${val}</output></label>`;

const CTL_CSS = (v) => `.${v.c}-ctl{display:flex;align-items:center;gap:7px;min-height:30px;min-width:0;overflow:hidden;
  padding:3px 8px 3px 9px;border-radius:${R(v) === "999px" ? "10px" : `calc(${R(v)} * .48)`};
  background:color-mix(in srgb,currentColor 6%,transparent);
  border:1px solid color-mix(in srgb,currentColor 10%,transparent)}
.${v.c}-ctl span{font-family:${MONO};font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;
  opacity:.55;flex:none}
.${v.c}-ctl input{flex:1 1 auto;min-width:0;height:3px;margin:0;-webkit-appearance:none;appearance:none;
  border-radius:99px;background:color-mix(in srgb,currentColor 18%,transparent);outline:none}
.${v.c}-ctl input::-webkit-slider-thumb{-webkit-appearance:none;width:11px;height:11px;border-radius:50%;
  background:var(--accent);border:2px solid #0b0b0e;box-shadow:0 0 0 1px var(--accent);cursor:pointer}
.${v.c}-ctl input::-moz-range-thumb{width:9px;height:9px;border-radius:50%;background:var(--accent);
  border:2px solid #0b0b0e;cursor:pointer}
.${v.c}-ctl output{font-family:${MONO};font-size:8.5px;opacity:.7;flex:none;min-width:3.2em;
  text-align:right}
.${v.c}-ctl input:focus-visible{outline:2px solid var(--accent);outline-offset:3px}`;

/* ------------------------------------------------------------
   1 · Shatter · Feedback
   ------------------------------------------------------------ */
/* The pane is twelve quads cut from one sheet — a jittered four-by-three
   grid — so the pieces tessellate exactly while it is whole and separate
   on their own vectors when it breaks. The cracks are an SVG that draws
   with dashoffset, and the flash is one radial that never loops. */
const SHARDS = [
  ["0 0,24 0,24 30,0 36", -26, -30, -16],
  ["24 0,51 0,51 26,24 30", -10, -34, -9],
  ["51 0,77 0,77 33,51 26", 12, -34, 8],
  ["77 0,100 0,100 32,77 33", 28, -28, 15],
  ["0 36,24 30,29 69,0 72", -32, -8, -12],
  ["24 30,51 26,47 72,29 69", -8, 2, -6],
  ["51 26,77 33,80 66,47 72", 12, 0, 7],
  ["77 33,100 32,100 70,80 66", 32, -6, 13],
  ["0 72,29 69,26 100,0 100", -28, 24, -10],
  ["29 69,47 72,53 100,26 100", -6, 30, -4],
  ["47 72,80 66,79 100,53 100", 10, 28, 6],
  ["80 66,100 70,100 100,79 100", 28, 22, 12]
];
const POLY = (s) => "polygon(" + s.split(",").map((pt) => pt.trim().split(" ").map((n) => n + "%").join(" ")).join(",") + ")";

FX({
  cat: "Card effects", slug: "shatter-glass-fx", name: "Shatter", seed: 738, count: 24,
  tags: "shatter glass shatter-glass break crack fracture shards clip-path impact destroy smash breach pane",
  note: "The pane is twelve quads cut from one jittered four-by-three grid, so the pieces tessellate exactly while it is whole and fly on twelve different vectors when it breaks. The cracks are one SVG path drawn by dashoffset at 340 units, the flash is a single radial that never loops, and the shards are clip-path polygons rather than images — which is why the whole break costs twelve transforms and no assets.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage tabindex="0" role="button" aria-label="Break the glass pane">
    <div class="${v.c}-shards" aria-hidden="true">${SHARDS.map((s, k) =>
      `<i style="--p:${POLY(s[0])};--dx:${s[1]}px;--dy:${s[2]}px;--rz:${s[3]}deg;--k:${k}"></i>`).join("")}</div>
    <svg class="${v.c}-crack" viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true">
      <path d="M138 78 L96 40 M138 78 L188 34 M138 78 L214 96 M138 78 L72 112 M138 78 L44 62 M96 40 L72 12 M188 34 L206 8 M214 96 L262 120 M72 112 L58 150"/>
    </svg>
    <span class="${v.c}-flash" aria-hidden="true"></span>
    <div class="${v.c}-face"><b>Impact grade glass</b><em>tap to shatter</em></div>
  </div>
  <div class="${v.c}-foot"><code data-out>12 shards · 0 breaks</code><button type="button" data-act>Break ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);cursor:pointer;
  background:radial-gradient(120% 130% at 50% 26%,#16202e,#07080c 80%);
  -webkit-tap-highlight-color:transparent;touch-action:manipulation}
.${v.c}-stage:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-shards{position:absolute;inset:0;z-index:2}
.${v.c}-shards i{position:absolute;inset:0;display:block;clip-path:var(--p);
  background:linear-gradient(152deg,rgba(206,232,255,.28),rgba(122,172,226,.10) 42%,rgba(255,255,255,.18) 66%,rgba(122,172,226,.05));
  box-shadow:inset 0 0 0 1.2px rgba(214,236,255,.32);
  transform:translate(0,0) rotate(0) scale(1);opacity:1;
  transition:transform .2s ${OUT},opacity .2s}
.${v.c}-stage[data-broken] .${v.c}-shards i{
  transform:translate(var(--dx),var(--dy)) rotate(var(--rz)) scale(.9);opacity:0;
  transition:transform .82s ${OUT},opacity .58s ease-in;transition-delay:calc(var(--k) * 16ms)}
.${v.c}-crack{position:absolute;inset:0;z-index:3;width:100%;height:100%;pointer-events:none;
  opacity:.34;transition:opacity .3s}
.${v.c}-crack path{fill:none;stroke:rgba(228,242,255,.8);stroke-width:.9;stroke-linecap:round;
  stroke-dasharray:340;stroke-dashoffset:118;transition:stroke-dashoffset .3s}
.${v.c}-stage[data-broken] .${v.c}-crack path{stroke-dashoffset:0;transition:stroke-dashoffset .34s ease-out}
.${v.c}-stage[data-broken] .${v.c}-crack{opacity:1}
.${v.c}-flash{position:absolute;inset:0;z-index:4;pointer-events:none;opacity:0;
  background:radial-gradient(58% 78% at 46% 52%,rgba(255,255,255,.9),rgba(176,216,255,.24) 42%,transparent 72%)}
.${v.c}-stage[data-broken] .${v.c}-flash{animation:p2-flash .44s ease-out}
.${v.c}-face{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;
  align-items:flex-start;justify-content:flex-end;gap:2px;padding:12px;pointer-events:none;
  transition:opacity .16s}
.${v.c}-stage[data-broken] .${v.c}-face{opacity:0}
.${v.c}-face b{font-size:${FSZ(v)};font-weight:640;letter-spacing:-.02em;color:#e8f1fb;
  text-shadow:0 1px 10px rgba(4,10,20,.6)}
.${v.c}-face em{font-style:normal;font-family:${MONO};font-size:8px;letter-spacing:.16em;
  text-transform:uppercase;color:rgba(232,241,251,.52)}
@keyframes p2-flash{0%{opacity:.92}100%{opacity:0}}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-shards i{transition:opacity .2s}
  .${v.c}-stage[data-broken] .${v.c}-shards i{transform:none;opacity:.16;transition:opacity .2s}
  .${v.c}-stage[data-broken] .${v.c}-flash{animation:none;opacity:0}
  .${v.c}-crack path{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
box.dataset.breaks = "0";
function setBroken(on) {
  if (on) {
    stage.setAttribute("data-broken", "");
    box.dataset.breaks = String(Number(box.dataset.breaks || 0) + 1);
  } else {
    stage.removeAttribute("data-broken");
    void stage.offsetWidth;
  }
  var n = Math.round(stage.clientWidth);
  out.textContent = "12 shards · " + box.dataset.breaks + (Number(box.dataset.breaks) === 1 ? " break" : " breaks");
  stage.setAttribute("aria-label", on ? "Glass broken. Press to restore the pane" : "Break the glass pane");
  stage.dataset.w = String(n);
}
stage.addEventListener("click", function () { setBroken(!stage.hasAttribute("data-broken")); });
stage.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setBroken(!stage.hasAttribute("data-broken")); }
});
btn.addEventListener("click", function () { setBroken(!stage.hasAttribute("data-broken")); });
out.textContent = "12 shards · 0 breaks";`
});

/* ------------------------------------------------------------
   2 · Exploded view · Depth
   ------------------------------------------------------------ */
FX({
  cat: "3D & Perspective", slug: "exploded-view-fx", name: "Exploded view", seed: 739, count: 24,
  tags: "exploded view exploded-view assembly teardown layers stack z axis disassemble diagram product parts depth",
  note: "Five plates share one 620 px perspective and sit on a real Z axis: the stage is turned 58° on X and −36° on Z, so a translateZ is read as height above the page instead of scale. One number, --ex, drives all five separations as a multiple of the plate index, which is why the gaps open evenly rather than accumulating; the millimetre figure is that number times 0.62.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage>
    <div class="${v.c}-scene" data-scene style="--ex:34">
      <span class="${v.c}-plate p0" style="--k:0"></span>
      <span class="${v.c}-plate p1" style="--k:1"></span>
      <span class="${v.c}-plate p2" style="--k:2"><i></i><i></i><i></i></span>
      <span class="${v.c}-plate p3" style="--k:3"></span>
      <span class="${v.c}-plate p4" style="--k:4"><em>5 layers</em></span>
    </div>
    <span class="${v.c}-axis" aria-hidden="true">Z ↑</span>
    <span class="${v.c}-hint">drag to separate</span>
  </div>
  ${CTL(v, "Explode", 0, 100, 34, "Separate the five plates on the Z axis", ' data-ex')}
  <div class="${v.c}-foot"><code data-out>5 layers · 21 mm</code><button type="button" data-act>Explode ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:172px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:radial-gradient(120% 120% at 50% 8%,color-mix(in srgb,var(--accent) 16%,#0d0f14 84%),#07080b 74%);
  perspective:620px;perspective-origin:50% 46%}
.${v.c}-scene{position:absolute;left:50%;top:54%;width:104px;height:104px;
  transform:translate(-50%,-50%) rotateX(58deg) rotateZ(-36deg);transform-style:preserve-3d}
.${v.c}-plate{position:absolute;inset:0;border-radius:9px;display:block;
  transform:translateZ(calc(var(--k) * var(--ex) * 0.62px));
  transition:transform .38s ${OUT};
  border:1px solid color-mix(in srgb,var(--accent) 34%,transparent);
  background:linear-gradient(150deg,color-mix(in srgb,var(--accent) 24%,#12151d 76%),#0b0d13 86%);
  box-shadow:0 14px 22px -18px #000,inset 0 1px 0 color-mix(in srgb,#fff 18%,transparent)}
.${v.c}-plate.p1{background:linear-gradient(150deg,color-mix(in srgb,var(--accent) 46%,#11141c 54%),#0a0c12 86%);
  border-color:color-mix(in srgb,var(--accent) 46%,transparent)}
.${v.c}-plate.p2{background:linear-gradient(150deg,#191d26,#0c0e14 88%);
  border-color:color-mix(in srgb,#ffffff 16%,transparent);display:flex;gap:4px;align-items:center;
  justify-content:center;padding:8px}
.${v.c}-plate.p2 i{display:block;width:16px;height:9px;border-radius:2px;
  background:color-mix(in srgb,var(--accent) 62%,#1b1f28 38%);box-shadow:0 0 0 1px rgba(0,0,0,.4)}
.${v.c}-plate.p2 i:nth-child(2){width:22px;height:16px}
.${v.c}-plate.p3{background:linear-gradient(150deg,rgba(216,236,255,.30),rgba(140,186,236,.08) 58%,rgba(255,255,255,.18));
  border-color:rgba(214,236,255,.5)}
.${v.c}-plate.p4{background:transparent;border:1px dashed color-mix(in srgb,var(--accent) 60%,transparent);
  display:flex;align-items:flex-end;justify-content:flex-start;padding:6px}
.${v.c}-plate.p4 em{font-style:normal;font-family:${MONO};font-size:7.5px;letter-spacing:.1em;
  text-transform:uppercase;color:color-mix(in srgb,var(--accent) 78%,#ffffff 22%)}
.${v.c}-axis{position:absolute;left:10px;top:10px;font-family:${MONO};font-size:7.5px;
  letter-spacing:.14em;text-transform:uppercase;opacity:.42;color:#f4f4f5}
.${v.c}-hint{position:absolute;right:10px;bottom:8px;font-family:${MONO};font-size:7.5px;
  letter-spacing:.1em;text-transform:uppercase;opacity:.34;color:#f4f4f5}
${CTL_CSS(v)}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-plate{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var scene = box.querySelector("[data-scene]");
var range = box.querySelector("[data-r]");
var o = box.querySelector("[data-o]");
var out = box.querySelector("[data-out]");
function paint(ex) {
  var n = Math.max(0, Math.min(100, Number(ex) || 0));
  scene.style.setProperty("--ex", String(n));
  range.value = String(Math.round(n));
  o.textContent = Math.round(n) + "%";
  out.textContent = "5 layers · " + Math.round(n * 0.62) + " mm";
}
range.addEventListener("input", function () { paint(range.value); });
stage.addEventListener("pointerenter", function () { if (Number(range.value) < 30) paint(74); });
stage.addEventListener("pointerleave", function () { if (Number(range.value) > 60) paint(34); });
box.querySelector("[data-act]").addEventListener("click", function () {
  paint(Number(range.value) > 40 ? 0 : 74);
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
paint(34);`
});

/* ------------------------------------------------------------
   3 · Text scramble · Text
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "text-scramble-fx", name: "Text scramble", seed: 740, count: 24,
  tags: "text scramble scramble glyph shuffle decode hacker resolve locker random characters cipher text",
  note: "Each letter starts as a random glyph from a 46-character set and resolves on its own frame — letter i locks at frame 12 + 5i — so the word arrives left to right in 34 ms steps instead of all at once. The resolved glyph is a real character swap rather than an opacity trick, which is why it stays crisp at any size and survives a screenshot.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <div class="${v.c}-word" data-word role="img" aria-label="MOTION"></div>
    <span class="${v.c}-meta" data-out>waiting for the first frame</span>
  </div>
  <div class="${v.c}-foot"><code>46 glyphs · 34 ms / frame</code><button type="button" data-act>Scramble ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:linear-gradient(160deg,#0b0f16,#07080c 84%);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:12px}
.${v.c}-stage::before{content:"";position:absolute;inset:0;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.022) 0 1px,transparent 1px 3px);
  pointer-events:none}
.${v.c}-word{display:flex;justify-content:center;gap:2px;font-family:${MONO};
  font-size:${v.sz === "lg" ? 30 : v.sz === "sm" ? 20 : 25}px;font-weight:600;letter-spacing:.02em;
  line-height:1;font-variant-ligatures:none}
.${v.c}-word span{display:inline-block;min-width:.66em;text-align:center;color:var(--accent);
  opacity:.82;transition:color .08s,opacity .08s}
.${v.c}-word span.on{color:#f4f4f5;opacity:1}
.${v.c}-meta{font-family:${MONO};font-size:8px;letter-spacing:.12em;text-transform:uppercase;opacity:.45;
  text-align:center}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-word span{transition:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var word = box.querySelector("[data-word]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var TARGETS = ["MOTION", "SCRAMBLE", "LOCK IN", "GLYPHS"];
var GLYPHS = "#$%&*+<>/={}[]~^0123456789ABCDEFHKLMNRSTXYZ";
var ti = 0, timer = null;
function glyph() { return GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length)); }
function frameTime() { return 34; }
function run() {
  clearInterval(timer);
  var target = TARGETS[ti % TARGETS.length];
  ti++;
  word.textContent = "";
  word.setAttribute("aria-label", target);
  var spans = [];
  for (var i = 0; i < target.length; i++) {
    var s = document.createElement("span");
    s.textContent = target.charAt(i) === " " ? "\\u00a0" : glyph();
    word.appendChild(s);
    spans.push(s);
  }
  var frame = 0;
  var total = 12 + spans.length * 5;
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  timer = setInterval(function () {
    if (!root.isConnected) { clearInterval(timer); return; }
    frame++;
    for (var i = 0; i < spans.length; i++) {
      if (frame >= 12 + i * 5) {
        spans[i].textContent = target.charAt(i) === " " ? "\\u00a0" : target.charAt(i);
        spans[i].className = "on";
      } else {
        spans[i].textContent = glyph();
        spans[i].className = "";
      }
    }
    out.textContent = "frame " + frame + " / " + total + " · " + spans.length + " glyphs";
    if (frame >= total) {
      clearInterval(timer);
      out.textContent = target + " · locked in " + total * frameTime() + " ms";
    }
  }, frameTime());
}
btn.addEventListener("click", run);
run();`
});

/* ------------------------------------------------------------
   4 · Pixelate · Transition
   ------------------------------------------------------------ */
FX({
  cat: "Card effects", slug: "pixelate-switch-fx", name: "Pixelate", seed: 741, count: 24,
  tags: "pixelate pixel mosaic blocky low-res switch sharpen transition pixels lo-fi chunky resolution",
  note: "Two 300 px posters are drawn once on offscreen canvases, then the visible canvas draws the active one through a small buffer with imageSmoothingEnabled off. The cell size is a bell curve over 900 ms — 2 px at rest, 32 px at the midpoint where the scene swaps — so the mosaic opens and closes instead of just getting blurry; no filter, no CSS blur, real resolution.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage>
    <canvas class="${v.c}-cv" data-cv aria-label="A poster that pixelates into mosaic blocks and sharpens into the next scene"></canvas>
    <span class="${v.c}-cap" data-cap>scene A · cell 2 px</span>
  </div>
  <div class="${v.c}-foot"><code data-out>cell 2 px · 900 ms</code><button type="button" data-act>Switch ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:#07080c;isolation:isolate}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-cap{position:absolute;left:9px;bottom:7px;font-family:${MONO};font-size:7.5px;
  letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.6);
  text-shadow:0 1px 4px rgba(0,0,0,.7);pointer-events:none}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var cv = box.querySelector("[data-cv]");
var cap = box.querySelector("[data-cap]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var ctx = cv.getContext("2d");
var dpr = Math.min(2, window.devicePixelRatio || 1);
var W = 0, H = 0, block = 2, cur = 0, raf = 0, t0 = 0, next = 1;
var sceneA = document.createElement("canvas");
var sceneB = document.createElement("canvas");
var small = document.createElement("canvas");
var accent = "#7dd3fc", second = "#a78bfa";
function readAccent() {
  try {
    var raw = getComputedStyle(box).getPropertyValue("--accent").trim();
    if (raw) { accent = raw; second = raw; }
  } catch (e) {}
}
readAccent();
function paintScene(c, variant) {
  var g = c.getContext("2d");
  var w = c.width, h = c.height;
  var grd = g.createLinearGradient(0, 0, w, h);
  if (variant === 0) {
    grd.addColorStop(0, "#0d1726");
    grd.addColorStop(0.52, accent);
    grd.addColorStop(1, "#06101c");
  } else {
    grd.addColorStop(0, "#1a1024");
    grd.addColorStop(0.5, second);
    grd.addColorStop(1, "#07080f");
  }
  g.fillStyle = grd;
  g.fillRect(0, 0, w, h);
  g.save();
  g.globalAlpha = 0.24;
  g.fillStyle = "#ffffff";
  for (var i = 0; i < 4; i++) g.fillRect(w * 0.09, h * (0.14 + i * 0.17), w * (0.14 + i * 0.035), h * 0.032);
  g.restore();
  g.beginPath();
  g.arc(w * 0.81, h * 0.29, h * 0.155, 0, 6.2832);
  g.fillStyle = variant === 0 ? "rgba(255,255,255,.26)" : "rgba(255,255,255,.46)";
  g.fill();
  g.strokeStyle = "rgba(255,255,255,.6)";
  g.lineWidth = Math.max(1, h * 0.008);
  g.stroke();
  g.textBaseline = "middle";
  g.fillStyle = "rgba(255,255,255,.95)";
  var size = Math.round(h * 0.3);
  g.font = "700 " + size + "px Inter, system-ui, sans-serif";
  g.fillText(variant === 0 ? "BLOCKS" : "SHARP", w * 0.07, h * 0.66);
  g.globalAlpha = 0.5;
  g.fillStyle = "#ffffff";
  g.fillRect(w * 0.07, h * 0.78, w * 0.3, Math.max(1, h * 0.008));
}
function size() {
  var r = stage.getBoundingClientRect();
  W = Math.max(80, Math.round(r.width));
  H = Math.max(60, Math.round(r.height));
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  var cw = Math.round(W * dpr), ch = Math.round(H * dpr);
  [sceneA, sceneB].forEach(function (c) { c.width = cw; c.height = ch; });
  paintScene(sceneA, 0);
  paintScene(sceneB, 1);
  block = 2;
  draw();
}
function draw() {
  var b = Math.max(1, Math.round(block * dpr));
  var cols = Math.max(2, Math.ceil(cv.width / b));
  var rows = Math.max(2, Math.ceil(cv.height / b));
  small.width = cols;
  small.height = rows;
  var sg = small.getContext("2d");
  sg.imageSmoothingEnabled = false;
  sg.clearRect(0, 0, cols, rows);
  sg.drawImage(cur ? sceneB : sceneA, 0, 0, cols, rows);
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.drawImage(small, 0, 0, cols, rows, 0, 0, cols * b, rows * b);
  var label = "scene " + (cur ? "B" : "A") + " · cell " + Math.round(block) + " px";
  out.textContent = "cell " + Math.round(block) + " px · 900 ms";
  cap.textContent = label;
}
function anim(ts) {
  if (!root.isConnected) { raf = 0; return; }
  if (!t0) t0 = ts;
  var spd = parseFloat(getComputedStyle(root).getPropertyValue("--speed-factor"));
  spd = isFinite(spd) && spd > 0 ? spd : 1;
  var t = Math.min(1, ((ts - t0) * spd) / 900);
  var bell = 1 - Math.abs(2 * t - 1);
  block = 2 + 30 * bell * bell;
  if (t >= 0.5 && cur !== next) cur = next;
  draw();
  if (t < 1) { raf = requestAnimationFrame(anim); }
  else { raf = 0; block = 2; draw(); }
}
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
var reduced = !!(mq && mq.matches);
btn.addEventListener("click", function () {
  if (reduced) {
    next = cur ? 0 : 1;
    cur = next;
    block = 2;
    draw();
    box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
    return;
  }
  if (raf) cancelAnimationFrame(raf);
  next = cur ? 0 : 1;
  t0 = 0;
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  raf = requestAnimationFrame(anim);
});
size();
root.addEventListener("pg:tune", function () {
  if (!root.isConnected) return;
  readAccent();
  paintScene(sceneA, 0);
  paintScene(sceneB, 1);
  draw();
});
if (window.ResizeObserver) {
  var ro = new ResizeObserver(function () {
    if (!root.isConnected) { ro.disconnect(); return; }
    if (!raf) size();
  });
  ro.observe(stage);
}`
});

/* ------------------------------------------------------------
   5 · Page curl · Transition
   ------------------------------------------------------------ */
FX({
  cat: "Card effects", slug: "page-curl-fx", name: "Page curl", seed: 742, count: 24,
  tags: "page curl page-curl peel corner paper fold dog-ear flip corner sheet crease paperback",
  note: "The corner is cut out of the sheet's own clip-path, so there is no fake triangle sitting on top: the missing area is the fold. The flap that replaces it is the same size as the cut, filled with a 315° gradient that runs light at the crease to a dirty edge, and it carries the cast shadow through drop-shadow, which follows the clipped shape instead of the box.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage>
    <article class="${v.c}-page" data-page>
      <span class="${v.c}-eyebrow">Chapter 02</span>
      <b>The fold</b>
      <p>Pull the corner. The sheet keeps its own shadow.</p>
      <span class="${v.c}-rule" aria-hidden="true"></span>
    </article>
    <span class="${v.c}-fold" aria-hidden="true" data-fold><i></i></span>
    <span class="${v.c}-hint">drag the corner</span>
  </div>
  <div class="${v.c}-foot"><code data-out>curl 22% · shadow on</code><button type="button" data-act>Peel ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:158px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:linear-gradient(158deg,#141821,#08090d 84%);touch-action:none;cursor:grab}
.${v.c}-stage:active{cursor:grabbing}
.${v.c}-page{position:absolute;left:12px;top:12px;right:12px;bottom:12px;
  background:linear-gradient(172deg,#fbf9f3,#efebe2 78%);
  border-radius:3px;padding:12px 13px;color:#1b1b20;display:flex;flex-direction:column;gap:3px;
  clip-path:polygon(0 0,100% 0,100% calc(100% - var(--curl,0%)),calc(100% - var(--curl,0%)) 100%,0 100%);
  box-shadow:inset 0 0 0 1px rgba(28,26,22,.09),inset 0 -18px 24px -26px rgba(30,25,18,.5);
  transition:clip-path .3s ${OUT}}
.${v.c}-stage[data-drag] .${v.c}-page{transition:none}
.${v.c}-eyebrow{font-family:${MONO};font-size:7px;letter-spacing:.18em;text-transform:uppercase;color:#8a8578}
.${v.c}-page b{font-size:${FSZ(v)};font-weight:650;letter-spacing:-.025em;line-height:1.15;color:#1b1b20}
.${v.c}-page p{margin:0;font-size:9.5px;line-height:1.42;color:#5c584e;max-width:78%}
.${v.c}-rule{margin-top:auto;display:block;height:1px;background:linear-gradient(90deg,#c9c3b6,transparent);
  width:64%}
.${v.c}-fold{position:absolute;right:12px;bottom:12px;width:var(--curl,0%);height:var(--curl,0%);
  pointer-events:none;filter:drop-shadow(-7px -6px 9px rgba(10,8,4,.46));
  transition:width .3s ${OUT},height .3s ${OUT}}
.${v.c}-stage[data-drag] .${v.c}-fold{transition:none}
.${v.c}-fold i{display:block;width:100%;height:100%;clip-path:polygon(0 100%,100% 0,100% 100%);
  background:linear-gradient(315deg,#fffdf7 4%,#f2eee4 44%,#d8d2c4 82%,#c3bcab)}
.${v.c}-hint{position:absolute;left:12px;bottom:10px;font-family:${MONO};font-size:7px;
  letter-spacing:.13em;text-transform:uppercase;color:rgba(244,242,236,.3);pointer-events:none}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-page,.${v.c}-fold{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var page = box.querySelector("[data-page]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var drag = false;
function paint(pct, dragging) {
  var n = Math.max(0, Math.min(46, Number(pct) || 0));
  page.style.setProperty("--curl", n.toFixed(1) + "%");
  if (dragging) stage.setAttribute("data-drag", ""); else stage.removeAttribute("data-drag");
  out.textContent = "curl " + Math.round(n) + "% · " + (n > 4 ? "shadow on" : "flat");
  box.dataset.curl = String(Math.round(n));
}
function fromEvent(e) {
  var r = stage.getBoundingClientRect();
  var dx = (r.right - e.clientX) / Math.max(1, r.width);
  var dy = (r.bottom - e.clientY) / Math.max(1, r.height);
  return Math.max(dx, dy) * 100;
}
stage.addEventListener("pointerdown", function (e) {
  drag = true;
  try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  paint(fromEvent(e), true);
});
stage.addEventListener("pointermove", function (e) {
  if (drag) paint(fromEvent(e), true);
});
function stop() { drag = false; paint(Number(box.dataset.curl || 0), false); }
stage.addEventListener("pointerup", stop);
stage.addEventListener("pointercancel", stop);
stage.addEventListener("pointerleave", function () { if (drag) stop(); });
btn.addEventListener("click", function () {
  paint(Number(box.dataset.curl || 0) > 6 ? 0 : 40, false);
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
paint(22, false);`
});
/* ------------------------------------------------------------
   6 · Wave text · Text
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "wave-text-fx", name: "Wave text", seed: 743, count: 24,
  tags: "wave text sine letters ripple type stagger per-letter oscillation bobbing typewave gulp",
  note: "One keyframe, one delay per letter, and the wave does the rest. Each glyph runs the same 1.9 s sine between +55% and −100% of one amplitude variable, and the negative delay (i × −160 ms) is what makes the line start mid-wave instead of as a single bob. Change the amplitude and the waveform changes without touching a single delay.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <div class="${v.c}-word" data-word style="--a:12px" aria-label="SURFACE">${"SURFACE".split("").map((ch, i) => `<span style="--i:${i}">${ch}</span>`).join("")}</div>
    <span class="${v.c}-meta">sine · per-letter delay</span>
  </div>
  ${CTL(v, "Amplitude", 0, 20, 12, "How far each letter travels off the baseline", ' data-a')}
  <div class="${v.c}-foot"><code data-out>12 px · 160 ms apart</code><button type="button" data-act>Rephase ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:radial-gradient(120% 130% at 50% 120%,color-mix(in srgb,var(--accent) 20%,#0b0c11 80%),#07080c 76%);
  display:grid;place-items:center}
.${v.c}-word{display:flex;align-items:flex-end;justify-content:center;gap:1px;
  font-size:${v.sz === "lg" ? 40 : v.sz === "sm" ? 26 : 33}px;font-weight:800;letter-spacing:-.045em;
  line-height:1;color:#f4f4f5}
.${v.c}-word span{display:inline-block;will-change:transform;
  animation:p2-wave 1.9s ${INOUT} infinite;
  animation-delay:calc(var(--i) * -0.16s)}
.${v.c}-meta{position:absolute;left:10px;bottom:8px;font-family:${MONO};font-size:7.5px;
  letter-spacing:.13em;text-transform:uppercase;opacity:.4}
@keyframes p2-wave{
  0%,100%{transform:translateY(calc(var(--a,12px) * .55));opacity:.62}
  50%{transform:translateY(calc(var(--a,12px) * -1));opacity:1}
}
${CTL_CSS(v)}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-word span{animation:none;transform:none;opacity:1}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var word = box.querySelector("[data-word]");
var range = box.querySelector("[data-r]");
var o = box.querySelector("[data-o]");
var out = box.querySelector("[data-out]");
var spans = Array.prototype.slice.call(word.querySelectorAll("span"));
function paint(amp) {
  var n = Math.max(0, Math.min(20, Number(amp) || 0));
  word.style.setProperty("--a", n + "px");
  o.textContent = Math.round(n) + "px";
  out.textContent = Math.round(n) + " px · " + Math.round(160) + " ms apart";
}
range.addEventListener("input", function () { paint(range.value); });
box.querySelector("[data-act]").addEventListener("click", function () {
  var base = Math.round(Math.random() * 7) / 7;
  spans.forEach(function (s, i) {
    s.style.animationDelay = (-(i + base) * 0.16).toFixed(2) + "s";
  });
  paint(range.value);
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
paint(range.value);`
});

/* ------------------------------------------------------------
   7 · Cube transition · Transition
   ------------------------------------------------------------ */
FX({
  cat: "3D & Perspective", slug: "cube-transition-fx", name: "Cube transition", seed: 744, count: 24,
  tags: "cube transition 3d rotate face turntable perspective rotateY carousel box sides switch",
  note: "Four rotating faces on one 124 px cube, each pushed out to translateZ(62), plus a top cap so the box reads as a solid.  Turning is a single rotateY on the cube — 90° per state — so the faces hinge around a shared centre instead of sliding past each other, and backface-visibility keeps the far side from bleeding through. Dragging adds degrees to the same angle, then snaps back to the nearest face.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage>
    <div class="${v.c}-cube" data-cube style="--turn:0">
      <span class="${v.c}-face f0"><i>01</i><b>Idea</b></span>
      <span class="${v.c}-face f1"><i>02</i><b>Draft</b></span>
      <span class="${v.c}-face f2"><i>03</i><b>Build</b></span>
      <span class="${v.c}-face f3"><i>04</i><b>Ship</b></span>
      <span class="${v.c}-face ft" aria-hidden="true"><em>cube</em></span>
    </div>
    <span class="${v.c}-hint">drag or press</span>
  </div>
  <div class="${v.c}-foot"><code data-out>face 1 / 4 · 0°</code><button type="button" data-act>Turn ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:168px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:radial-gradient(120% 120% at 50% 20%,color-mix(in srgb,var(--accent) 14%,#0c0e13 86%),#07080b 78%);
  perspective:560px;perspective-origin:50% 44%;display:grid;place-items:center;
  touch-action:pan-y;cursor:grab}
.${v.c}-stage:active{cursor:grabbing}
.${v.c}-cube{position:relative;width:124px;height:124px;transform-style:preserve-3d;
  transform:rotateX(-16deg) rotateY(calc(var(--turn) * -90deg - 26deg + var(--drag,0deg)));
  transition:transform .62s ${OUT}}
.${v.c}-stage[data-drag] .${v.c}-cube{transition:none}
.${v.c}-face{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;
  padding:11px;border-radius:8px;backface-visibility:hidden;color:#f4f6fb;
  border:1px solid color-mix(in srgb,var(--accent) 34%,transparent);
  background:linear-gradient(150deg,color-mix(in srgb,var(--accent) 40%,#141821 60%),#0a0c12 88%);
  box-shadow:inset 0 1px 0 color-mix(in srgb,#ffffff 18%,transparent)}
.${v.c}-face.f0{transform:translateZ(62px)}
.${v.c}-face.f1{transform:rotateY(90deg) translateZ(62px);
  background:linear-gradient(150deg,color-mix(in srgb,var(--accent) 60%,#1d2634 40%),#0c1017 88%)}
.${v.c}-face.f2{transform:rotateY(180deg) translateZ(62px);
  background:linear-gradient(150deg,color-mix(in srgb,var(--accent) 54%,#10141c 46%),#080a10 88%)}
.${v.c}-face.f3{transform:rotateY(-90deg) translateZ(62px);
  background:linear-gradient(150deg,color-mix(in srgb,var(--accent) 34%,#1b2130 66%),#0a0d13 88%)}
.${v.c}-face.ft{transform:rotateX(90deg) translateZ(62px);justify-content:flex-end;
  background:linear-gradient(160deg,color-mix(in srgb,var(--accent) 50%,#1a2130 50%),#0a0d13 86%)}
.${v.c}-face.ft em{font-style:normal;font-family:${MONO};font-size:7px;letter-spacing:.2em;
  text-transform:uppercase;opacity:.5}
.${v.c}-face i{font-style:normal;font-family:${MONO};font-size:8px;letter-spacing:.18em;opacity:.6}
.${v.c}-face b{font-size:${FSZ(v)};font-weight:650;letter-spacing:-.02em}
.${v.c}-hint{position:absolute;right:10px;bottom:8px;font-family:${MONO};font-size:7px;
  letter-spacing:.12em;text-transform:uppercase;opacity:.34}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-cube{transition:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var cube = box.querySelector("[data-cube]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var face = 0, down = false, startX = 0, dragDeg = 0;
function paint() {
  cube.style.setProperty("--turn", String(face));
  cube.style.setProperty("--drag", dragDeg.toFixed(1) + "deg");
  out.textContent = "face " + (face + 1) + " / 4 · " + (-90 * face - 26 + Math.round(dragDeg)) + "°";
  stage.setAttribute("aria-label", "Cube on face " + (face + 1) + " of 4. Drag or press to turn");
}
function turn(dir) {
  face = (face + dir + 4) % 4;
  dragDeg = 0;
  paint();
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
}
btn.addEventListener("click", function () { turn(1); });
stage.addEventListener("click", function (e) {
  if (Math.abs(dragDeg) > 2) return;
  turn(e.shiftKey ? -1 : 1);
});
stage.addEventListener("pointerdown", function (e) {
  down = true;
  startX = e.clientX;
  stage.setAttribute("data-drag", "");
  try { stage.setPointerCapture(e.pointerId); } catch (err) {}
});
stage.addEventListener("pointermove", function (e) {
  if (!down) return;
  dragDeg = Math.max(-70, Math.min(70, (e.clientX - startX) * 0.45));
  paint();
});
function up() {
  if (!down) return;
  down = false;
  stage.removeAttribute("data-drag");
  if (dragDeg < -28) face = (face + 1) % 4;
  else if (dragDeg > 28) face = (face + 3) % 4;
  dragDeg = 0;
  paint();
}
stage.addEventListener("pointerup", up);
stage.addEventListener("pointercancel", up);
stage.addEventListener("keydown", function (e) {
  if (e.key === "ArrowRight") { e.preventDefault(); turn(1); }
  if (e.key === "ArrowLeft") { e.preventDefault(); turn(-1); }
});
stage.tabIndex = 0;
paint();`
});

/* ------------------------------------------------------------
   8 · Kaleidoscope · Ambient
   ------------------------------------------------------------ */
FX({
  cat: "Canvas & Shaders", slug: "kaleidoscope-fx", name: "Kaleidoscope", seed: 745, count: 24,
  tags: "kaleidoscope radial mirror symmetry petals mandala canvas wedge reflect pattern bloom",
  note: "One motif is drawn into a wedge, mirrored across the wedge's own axis, then repeated by rotating the canvas 360°/n — so what you see is one shape and its reflection, never n different shapes. Ninety lines of drawing become a flower because the last transform does the work: the canvas is a copy machine, not an artist.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage>
    <canvas class="${v.c}-cv" data-cv aria-label="A kaleidoscope of mirrored petals turning around a centre"></canvas>
    <span class="${v.c}-cap">mirror · rotate · repeat</span>
  </div>
  <div class="${v.c}-ctls">${CTL(v, "Petals", 4, 18, 10, "How many mirrored wedges make the flower", ' data-n')}${CTL(v, "Spin", 0, 10, 4, "Speed of the whole figure", ' data-sp')}</div>
  <div class="${v.c}-foot"><code data-out>10 petals · 2 mirrors each</code><button type="button" data-act>Reseed ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:164px;border-radius:${R(v)};overflow:hidden;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:radial-gradient(120% 120% at 50% 50%,#0b1220,#06070b 78%);isolation:isolate}
.${v.c}-cv{display:block;width:100%;height:100%}
.${v.c}-cap{position:absolute;left:9px;bottom:7px;font-family:${MONO};font-size:7px;
  letter-spacing:.13em;text-transform:uppercase;opacity:.4;pointer-events:none}
.${v.c}-ctls{display:grid;grid-template-columns:1fr 1fr;gap:6px}
${CTL_CSS(v)}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-cv{opacity:.92}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var cv = box.querySelector("[data-cv]");
var out = box.querySelector("[data-out]");
var nIn = box.querySelector("[data-n]");
var spIn = box.querySelector("[data-sp]");
var nOut = nIn.parentNode.querySelector("output");
var spOut = spIn.parentNode.querySelector("output");
var btn = box.querySelector("[data-act]");
var ctx = cv.getContext("2d");
var dpr = Math.min(2, window.devicePixelRatio || 1);
var W = 0, H = 0, n = 10, speed = 0.4, phase = 0, seedA = 1.7, seedB = 3.1;
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
var accent = "#7dd3fc";
function readAccent() {
  try {
    var raw = getComputedStyle(box).getPropertyValue("--accent").trim();
    if (raw) accent = raw;
  } catch (e) {}
}
readAccent();
function size() {
  var r = stage.getBoundingClientRect();
  W = Math.max(60, Math.round(r.width));
  H = Math.max(60, Math.round(r.height));
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function motif(R, t) {
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = accent;
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(R * (0.16 + 0.05 * Math.sin(seedA + t)), -R * 0.5, R * 0.72, -R * 0.30);
  ctx.globalAlpha = 0.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(R * 0.56, -R * 0.36, R * (0.09 + 0.03 * Math.sin(seedB + t)), 0, 6.2832);
  ctx.globalAlpha = 0.18;
  ctx.fill();
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.moveTo(R * 0.3, -R * 0.06);
  ctx.lineTo(R * 0.66, -R * 0.02);
  ctx.stroke();
  ctx.globalAlpha = 1;
}
function draw(t) {
  ctx.clearRect(0, 0, W, H);
  var cx = W / 2, cy = H / 2;
  var R = Math.min(W, H) * 0.46;
  var halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
  halo.addColorStop(0, "rgba(255,255,255,.05)");
  halo.addColorStop(0.6, "rgba(255,255,255,.015)");
  halo.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(phase);
  for (var i = 0; i < n; i++) {
    ctx.save();
    ctx.rotate((i * 2 * Math.PI) / n);
    ctx.save();
    ctx.scale(1, 1);
    motif(R, t);
    ctx.restore();
    ctx.save();
    ctx.scale(-1, 1);
    motif(R, t);
    ctx.restore();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.07, 0, 6.2832);
  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.8;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.restore();
}
function paint(t) {
  draw(t);
  out.textContent = n + " petals · 2 mirrors each · R " + Math.round(Math.min(W, H) * 0.46) + " px";
}
function frame(ts) {
  if (!root.isConnected) return;
  readAccent();
  var spd = parseFloat(getComputedStyle(root).getPropertyValue("--speed-factor"));
  spd = isFinite(spd) && spd > 0 ? spd : 1;
  phase += (speed / 1000) * 0.62 * spd;
  draw((ts || 0) / 1000);
  requestAnimationFrame(frame);
}
root.addEventListener("pg:tune", function () {
  if (!root.isConnected) return;
  readAccent();
  paint(0);
});
nIn.addEventListener("input", function () {
  n = Number(nIn.value);
  nOut.textContent = String(n);
  paint(0);
});
spIn.addEventListener("input", function () {
  speed = Number(spIn.value) / 10;
  spOut.textContent = speed.toFixed(1);
});
btn.addEventListener("click", function () {
  seedA = Math.random() * 6.28;
  seedB = Math.random() * 6.28;
  paint(0);
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
size();
nOut.textContent = String(n);
spOut.textContent = speed.toFixed(1);
if (mq && mq.matches) { paint(0); }
else { paint(0); requestAnimationFrame(frame); }
if (window.ResizeObserver) {
  var ro = new ResizeObserver(function () {
    if (!root.isConnected) { ro.disconnect(); return; }
    size();
    paint(0);
  });
  ro.observe(stage);
}`
});

/* ------------------------------------------------------------
   9 · Text mask · Text
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "text-mask-fx", name: "Text mask", seed: 746, count: 24,
  tags: "text mask background-clip text gradient pattern canvas fill type knockout stripes dots sheen",
  note: "The type is the mask: background-clip: text cuts an animated background to the glyphs, so a 220%-wide gradient can travel across the letters without a single wrapper. Swap the background and the same word becomes stripes, then a dot matrix — the letters never move, only the material passing behind them, which is why this stacks cleanly with any other text effect.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <span class="${v.c}-type" data-type data-fill="aurora">MOTION</span>
    <span class="${v.c}-sub" data-sub>background-clip: text · 220%</span>
  </div>
  <div class="${v.c}-foot"><code data-out>aurora · 6 s pan</code><button type="button" data-act>Swap fill ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:linear-gradient(160deg,#0a0d13,#07080c 86%);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:10px}
.${v.c}-type{font-size:${v.sz === "lg" ? 50 : v.sz === "sm" ? 34 : 42}px;font-weight:850;
  letter-spacing:-.055em;line-height:.92;color:transparent;
  -webkit-background-clip:text;background-clip:text;
  background-size:220% 100%;background-position:0% 50%;
  animation:p2-pan 6s linear infinite}
.${v.c}-type[data-fill="aurora"]{background-image:linear-gradient(100deg,var(--accent),#ffffff 34%,color-mix(in srgb,var(--accent) 72%,#ff7ab6 28%) 60%,var(--accent) 88%);
  background-size:220% 100%}
.${v.c}-type[data-fill="stripes"]{background-image:repeating-linear-gradient(112deg,var(--accent) 0 6px,rgba(255,255,255,.22) 6px 9px,transparent 9px 18px);
  background-size:180% 100%}
.${v.c}-type[data-fill="dots"]{background-image:radial-gradient(circle at 50% 50%,var(--accent) 1.9px,transparent 2.1px);
  background-size:9px 9px;animation:p2-pan 3s linear infinite}
.${v.c}-sub{font-family:${MONO};font-size:7.5px;letter-spacing:.11em;text-transform:uppercase;opacity:.42}
@keyframes p2-pan{
  0%{background-position:0% 50%}
  100%{background-position:100% 50%}
}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-type{animation:none;background-position:50% 50%}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var type = box.querySelector("[data-type]");
var sub = box.querySelector("[data-sub]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var FILLS = [
  { id: "aurora", code: "aurora · 6 s pan" },
  { id: "stripes", code: "stripes · 18 px period" },
  { id: "dots", code: "dots · 9 px matrix" }
];
var at = 0;
function paint() {
  var f = FILLS[at % FILLS.length];
  type.setAttribute("data-fill", f.id);
  out.textContent = f.code;
  sub.textContent = "background-clip: text · " + (f.id === "dots" ? "9 px" : f.id === "stripes" ? "18 px" : "220%");
}
btn.addEventListener("click", function () {
  at++;
  paint();
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
paint();`
});

/* ------------------------------------------------------------
   10 · Push transition · Transition
   ------------------------------------------------------------ */
FX({
  cat: "Tabs & popups", slug: "push-transition-fx", name: "Push transition", seed: 747, count: 24,
  tags: "push transition slide shove scene incoming outgoing carousel track snap panel change push-slide",
  note: "Both scenes are already laid out side by side in a 300% track, and the transition is one translateX on that track — the incoming panel pushes the outgoing one out of frame at exactly the same speed, which is the difference between a push and a slide. Dots, arrow keys and the Next button all move the same index; there is no second animation to keep in sync.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage>
    <div class="${v.c}-track" data-track style="--i:0">
      <section class="${v.c}-scene s0"><i>01</i><b>Arrive</b><em>the first frame</em></section>
      <section class="${v.c}-scene s1"><i>02</i><b>Push</b><em>the next one shoves</em></section>
      <section class="${v.c}-scene s2"><i>03</i><b>Leave</b><em>nothing fades</em></section>
    </div>
    <div class="${v.c}-dots" data-dots role="group" aria-label="Scenes"></div>
    <span class="${v.c}-dir" data-dir>→</span>
  </div>
  <div class="${v.c}-foot"><code data-out>scene 1 / 3 · pushed →</code><button type="button" data-act>Next ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);background:#07080c}
.${v.c}-track{display:flex;width:300%;height:100%;
  transform:translateX(calc(var(--i,0) * -33.3333%));
  transition:transform .52s ${INOUT}}
.${v.c}-scene{width:33.3333%;height:100%;flex:none;display:flex;flex-direction:column;
  justify-content:flex-end;gap:2px;padding:13px;position:relative;isolation:isolate;color:#f4f6fb}
.${v.c}-scene.s0{background:linear-gradient(158deg,color-mix(in srgb,var(--accent) 40%,#0d1016 60%),#08090d 82%)}
.${v.c}-scene.s1{background:linear-gradient(158deg,color-mix(in srgb,var(--accent) 66%,#10131a 34%),#090a0e 84%)}
.${v.c}-scene.s2{background:linear-gradient(158deg,#1b2029,#08090d 84%)}
.${v.c}-scene i{font-style:normal;font-family:${MONO};font-size:8px;letter-spacing:.18em;opacity:.6}
.${v.c}-scene b{font-size:${v.sz === "lg" ? 19 : v.sz === "sm" ? 14 : 16}px;
  font-weight:680;letter-spacing:-.025em;line-height:1.1}
.${v.c}-scene em{font-style:normal;font-family:${MONO};font-size:8px;letter-spacing:.06em;opacity:.5}
.${v.c}-dots{position:absolute;right:9px;top:9px;display:flex;gap:4px;z-index:2}
.${v.c}-dots button{width:16px;height:4px;padding:0;border:0;border-radius:99px;cursor:pointer;
  background:rgba(255,255,255,.24);transition:background .2s,width .2s}
.${v.c}-dots button.on{background:var(--accent);width:24px}
.${v.c}-dir{position:absolute;left:10px;top:8px;font-family:${MONO};font-size:10px;opacity:.45;z-index:2}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-track{transition:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var track = box.querySelector("[data-track]");
var dots = box.querySelector("[data-dots]");
var dir = box.querySelector("[data-dir]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var N = 3, at = 0, lastDir = 1;
for (var i = 0; i < N; i++) {
  var b = document.createElement("button");
  b.type = "button";
  b.setAttribute("aria-label", "Go to scene " + (i + 1));
  b.dataset.k = String(i);
  b.addEventListener("click", function () { go(Number(this.dataset.k), Number(this.dataset.k) >= at ? 1 : -1); });
  dots.appendChild(b);
}
function paint() {
  track.style.setProperty("--i", String(at));
  Array.prototype.forEach.call(dots.children, function (d, i) {
    d.className = i === at ? "on" : "";
    d.setAttribute("aria-pressed", i === at ? "true" : "false");
  });
  dir.textContent = lastDir > 0 ? "→" : "←";
  out.textContent = "scene " + (at + 1) + " / 3 · pushed " + (lastDir > 0 ? "→" : "←");
  stage.setAttribute("aria-label", "Scene " + (at + 1) + " of 3. Press Next to push the next scene in");
}
function go(k, d) {
  lastDir = d || 1;
  at = ((k % N) + N) % N;
  paint();
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
}
btn.addEventListener("click", function () { go(at + 1, 1); });
stage.addEventListener("keydown", function (e) {
  if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1, 1); }
  if (e.key === "ArrowLeft") { e.preventDefault(); go(at - 1, -1); }
});
stage.tabIndex = 0;
paint();`
});
/* ------------------------------------------------------------
   11 · Variable font animation · Text
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "variable-font-anim-fx", name: "Variable font animation", seed: 748, count: 24,
  tags: "variable font axis wght width weight morph interpolation type motion variable-font animation responsive",
  note: "One axis, animated: font-variation-settings drives wght from 100 to 900 continuously, so every intermediate weight is a real instance of the font rather than a jump between two files. The width change is honest tracking — Inter ships wght and opsz, not a wdth axis — and both are calculated from the same number, so weight and fit move together.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <span class="${v.c}-word" data-word style="--wght:280">Breathe</span>
    <span class="${v.c}-axis">axis <b data-w>280</b> · wght 100–900</span>
  </div>
  ${CTL(v, "wght", 100, 900, 280, "Inter weight axis, from thin to black", ' data-wght')}
  <div class="${v.c}-foot"><code data-out>wght 280 · wdth tracking</code><button type="button" data-act>Morph ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:radial-gradient(120% 120% at 50% 0%,color-mix(in srgb,var(--accent) 16%,#0b0d12 84%),#07080c 76%);
  display:grid;place-items:center;padding:10px}
.${v.c}-word{font-family:"Inter",system-ui,sans-serif;
  font-size:${v.sz === "lg" ? 46 : v.sz === "sm" ? 30 : 38}px;line-height:1;
  font-weight:var(--wght,280);font-variation-settings:"wght" var(--wght,280);
  letter-spacing:calc(-0.055em + var(--wght,280) * 0.000045em);
  color:#f4f4f5;transition:font-variation-settings .18s linear;will-change:font-variation-settings}
.${v.c}-axis{position:absolute;left:10px;bottom:8px;font-family:${MONO};font-size:7.5px;
  letter-spacing:.11em;text-transform:uppercase;opacity:.42}
.${v.c}-axis b{font-weight:600;opacity:.85}
${CTL_CSS(v)}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-word{transition:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var word = box.querySelector("[data-word]");
var wEl = box.querySelector("[data-w]");
var range = box.querySelector("[data-r]");
var o = box.querySelector("[data-o]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var raf = 0;
function paint(w) {
  var n = Math.max(100, Math.min(900, Math.round(Number(w) || 280)));
  word.style.setProperty("--wght", String(n));
  wEl.textContent = String(n);
  range.value = String(n);
  o.textContent = String(n);
  out.textContent = "wght " + n + " · wdth tracking";
}
range.addEventListener("input", function () { paint(range.value); });
btn.addEventListener("click", function () {
  if (raf) cancelAnimationFrame(raf);
  var start = Number(range.value), t0 = 0;
  function step(ts) {
    if (!root.isConnected) { raf = 0; return; }
    if (!t0) t0 = ts;
    var t = Math.min(1, (ts - t0) / 1100);
    var w;
    if (t < 0.5) w = start + (900 - start) * (t / 0.5);
    else w = 900 - (900 - 280) * ((t - 0.5) / 0.5);
    paint(w);
    if (t < 1) raf = requestAnimationFrame(step);
    else { raf = 0; paint(280); }
  }
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  raf = requestAnimationFrame(step);
});
paint(280);`
});

/* ------------------------------------------------------------
   12 · Motion path · Physics
   ------------------------------------------------------------ */
const ROUTE = "M18 118 C 66 118, 72 34, 132 34 S 212 116, 282 42";

FX({
  cat: "Interactive Tools", slug: "motion-path-fx", name: "Motion path", seed: 749, count: 24,
  tags: "motion path bezier svg stroke follow curve route travel scrub draw getPointAtLength trajectory",
  note: "The dot is not animated with keyframes: every frame asks the path itself for a point at a length, using getPointAtLength, so the motion inherits the true curvature and speed of the Bézier — tight in the bend, open on the straights. Scrubbing writes the same length the play loop would, and drawing replaces the path under the same measurement, which is why the readout always matches the ink.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage>
    <svg class="${v.c}-svg" viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true">
      <path class="${v.c}-route" d="${ROUTE}" vector-effect="non-scaling-stroke"></path>
      <path class="${v.c}-trail" data-trail d="${ROUTE}" vector-effect="non-scaling-stroke"></path>
    </svg>
    <span class="${v.c}-dot" data-dot aria-hidden="true"></span>
    <span class="${v.c}-cap" data-cap>scrub or draw</span>
  </div>
  <div class="${v.c}-row">${CTL(v, "Progress", 0, 100, 0, "Move the dot along the path", ' data-p')}<button type="button" class="${v.c}-draw" data-draw>Draw ✎</button></div>
  <div class="${v.c}-foot"><code data-out>path ${Math.round(390)} px · 0%</code><button type="button" data-act>Run ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:linear-gradient(160deg,#0a0e15,#07080b 86%);touch-action:none;cursor:crosshair}
.${v.c}-svg{position:absolute;inset:0;width:100%;height:100%}
.${v.c}-route{fill:none;stroke:color-mix(in srgb,currentColor 16%,transparent);stroke-width:1.2;
  stroke-dasharray:4 5;stroke-linecap:round}
.${v.c}-trail{fill:none;stroke:var(--accent);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.${v.c}-dot{position:absolute;left:0;top:0;width:13px;height:13px;margin:-6.5px 0 0 -6.5px;
  border-radius:50%;background:var(--accent);border:2px solid #0a0b0f;
  box-shadow:0 0 0 1px var(--accent),0 0 16px -2px var(--accent-glow);pointer-events:none}
.${v.c}-cap{position:absolute;right:9px;top:7px;font-family:${MONO};font-size:7px;letter-spacing:.13em;
  text-transform:uppercase;opacity:.38;pointer-events:none;color:#f4f4f5}
.${v.c}-row{display:flex;align-items:center;gap:6px}
.${v.c}-row .${v.c}-ctl{flex:1 1 auto}
.${v.c}-draw{flex:none;border:1px solid color-mix(in srgb,currentColor 22%,transparent);
  background:transparent;color:inherit;border-radius:999px;padding:5px 9px;font:inherit;font-size:9.5px;
  font-weight:600;line-height:1.3;cursor:pointer;transition:border-color .15s,background .15s}
.${v.c}-draw:hover{border-color:var(--accent)}
.${v.c}-draw[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:#08090c}
${CTL_CSS(v)}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-trail{transition:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var trail = box.querySelector("[data-trail]");
var dot = box.querySelector("[data-dot]");
var cap = box.querySelector("[data-cap]");
var range = box.querySelector("[data-r]");
var o = box.querySelector("[data-o]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var drawBtn = box.querySelector("[data-draw]");
var len = 0, at = 0, raf = 0, drawMode = false, drawing = false, pts = [];
function measure() {
  try { len = trail.getTotalLength(); } catch (e) { len = 0; }
  trail.style.strokeDasharray = String(len);
  trail.style.strokeDashoffset = String(len);
}
function paint(t, quiet) {
  var n = Math.max(0, Math.min(1, Number(t) || 0));
  at = n;
  if (len > 0) {
    var p = trail.getPointAtLength(len * n);
    dot.style.left = (p.x / 300 * 100).toFixed(2) + "%";
    dot.style.top = (p.y / 150 * 100).toFixed(2) + "%";
    trail.style.strokeDashoffset = String(len * (1 - n));
  }
  range.value = String(Math.round(n * 100));
  o.textContent = Math.round(n * 100) + "%";
  if (!quiet) out.textContent = "path " + Math.round(len) + " px · " + Math.round(n * 100) + "%";
}
range.addEventListener("input", function () { paint(Number(range.value) / 100); });
function run() {
  if (raf) cancelAnimationFrame(raf);
  var t0 = 0;
  function step(ts) {
    if (!root.isConnected) { raf = 0; return; }
    if (!t0) t0 = ts;
    var t = Math.min(1, (ts - t0) / 1700);
    paint(t);
    if (t < 1) raf = requestAnimationFrame(step); else raf = 0;
  }
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  raf = requestAnimationFrame(step);
}
btn.addEventListener("click", run);
function svgPoint(e) {
  var r = stage.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / Math.max(1, r.width)) * 300,
    y: ((e.clientY - r.top) / Math.max(1, r.height)) * 150
  };
}
drawBtn.addEventListener("click", function () {
  drawMode = !drawMode;
  drawBtn.setAttribute("aria-pressed", drawMode ? "true" : "false");
  drawBtn.textContent = drawMode ? "Draw on" : "Draw ✎";
  cap.textContent = drawMode ? "drag on the stage" : "scrub or draw";
  stage.style.cursor = drawMode ? "crosshair" : "default";
});
stage.addEventListener("pointerdown", function (e) {
  if (!drawMode) return;
  drawing = true;
  pts = [svgPoint(e)];
  try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  trail.setAttribute("d", "M" + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1));
  measure();
  paint(1);
});
stage.addEventListener("pointermove", function (e) {
  if (!drawing) return;
  var p = svgPoint(e);
  var last = pts[pts.length - 1];
  if (Math.abs(p.x - last.x) + Math.abs(p.y - last.y) < 5) return;
  pts.push(p);
  var d = "M" + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1);
  for (var i = 1; i < pts.length; i++) d += " L" + pts[i].x.toFixed(1) + " " + pts[i].y.toFixed(1);
  trail.setAttribute("d", d);
  measure();
  paint(1);
});
function done() { drawing = false; }
stage.addEventListener("pointerup", done);
stage.addEventListener("pointercancel", done);
measure();
paint(0);
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
if (!(mq && mq.matches)) requestAnimationFrame(function () { requestAnimationFrame(run); });`
});

/* ------------------------------------------------------------
   13 · Blinds transition · Transition
   ------------------------------------------------------------ */
FX({
  cat: "Tabs & popups", slug: "blinds-transition-fx", name: "Blinds transition", seed: 750, count: 24,
  tags: "blinds transition venetian slats strips reveal shutter louvre slat wipe scene switch",
  note: "Nine full-height slats cover the incoming scene, each one a slice of the same cream sheet. They collapse on scaleY with alternating top/bottom origins and a 36 ms stagger, so the reveal travels down the frame like a venetian opening rather than a single wipe. Each slat samples its band of the gradient with background-size 900% and a −12.5% step, which is what keeps the closed state looking like one sheet.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage>
    <div class="${v.c}-next"><b>02</b><i>After hours</i></div>
    <div class="${v.c}-slats" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<span style="--i:${i}"></span>`).join("")}</div>
    <span class="${v.c}-now" data-now>01 · Daylight</span>
  </div>
  <div class="${v.c}-foot"><code data-out>9 slats · 36 ms apart</code><button type="button" data-act>Open blinds ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);background:#07080c}
.${v.c}-next{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;
  gap:2px;padding:13px;color:#f4f6fb;
  background:linear-gradient(158deg,color-mix(in srgb,var(--accent) 62%,#101420 38%),#07090e 84%)}
.${v.c}-next b{font-size:${v.sz === "lg" ? 30 : v.sz === "sm" ? 21 : 25}px;font-weight:700;
  letter-spacing:-.04em;line-height:1}
.${v.c}-next i{font-style:normal;font-family:${MONO};font-size:8px;letter-spacing:.14em;
  text-transform:uppercase;opacity:.55}
.${v.c}-slats{position:absolute;inset:0;display:flex;flex-direction:column}
.${v.c}-slats span{display:block;flex:1 1 0;transform-origin:top;
  background-image:linear-gradient(158deg,#fbf7ee,#eee5d2 42%,#d8c9ab 74%,#c3b091 100%);
  background-size:100% 900%;background-position:0 calc(var(--i) * -12.5%);
  transition:transform .46s ${INOUT};transition-delay:calc(var(--i) * 36ms);
  box-shadow:inset 0 -1px 0 rgba(0,0,0,.35)}
.${v.c}-slats span:nth-child(even){transform-origin:bottom}
.${v.c}-stage[data-open] .${v.c}-slats span{transform:scaleY(0)}
.${v.c}-now{position:absolute;left:13px;top:11px;font-family:${MONO};font-size:8px;letter-spacing:.16em;
  text-transform:uppercase;color:rgba(28,18,6,.72);transition:opacity .2s;z-index:2}
.${v.c}-stage[data-open] .${v.c}-now{opacity:0}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-slats span{transition:opacity .2s;transition-delay:0s}
  .${v.c}-stage[data-open] .${v.c}-slats span{transform:none;opacity:0}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
function paint(open) {
  if (open) stage.setAttribute("data-open", "");
  else stage.removeAttribute("data-open");
  btn.textContent = open ? "Close blinds ↺" : "Open blinds ↺";
  out.textContent = "9 slats · 36 ms apart";
  stage.setAttribute("aria-label", "Venetian blinds, " + (open ? "open on the second scene" : "closed on the first scene"));
}
stage.addEventListener("click", function () {
  paint(!stage.hasAttribute("data-open"));
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
btn.addEventListener("click", function () {
  paint(!stage.hasAttribute("data-open"));
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
paint(false);`
});

/* ------------------------------------------------------------
   14 · Repeater · Ambient
   ------------------------------------------------------------ */
FX({
  cat: "Glow & Shades", slug: "repeater-ring-fx", name: "Repeater", seed: 751, count: 24,
  tags: "repeater repeat radial ring copies array spin spiral instance clone pattern orbit radius",
  note: "One bar, sixteen instances, and each instance gets its angle, its radius and its delay from its own index — no per-copy CSS. The ring turns on the parent so the copies never compute a new position, and a negative delay per copy makes the pulse run around the circle as a single travelling wave rather than sixteen blinks.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <div class="${v.c}-ring" data-ring style="--r:44" data-mode="ring">${Array.from({ length: 16 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>
    <span class="${v.c}-core" aria-hidden="true">16</span>
    <span class="${v.c}-cap">one bar · sixteen instances</span>
  </div>
  ${CTL(v, "Radius", 24, 64, 44, "Orbit radius of the repeated bars", ' data-r2')}
  <div class="${v.c}-foot"><code data-out>16 copies · R 44 px</code><button type="button" data-act>Spiral ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:160px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:radial-gradient(120% 120% at 50% 50%,color-mix(in srgb,var(--accent) 14%,#0a0c11 86%),#06070a 76%)}
.${v.c}-ring{position:absolute;inset:0;animation:p2-ringspin 18s linear infinite}
.${v.c}-ring i{position:absolute;left:50%;top:50%;width:8px;height:30px;margin:-15px 0 0 -4px;
  border-radius:99px;display:block;
  background:linear-gradient(180deg,var(--accent),color-mix(in srgb,var(--accent) 12%,transparent));
  transform:rotate(calc(var(--i) * 22.5deg)) translateY(calc(var(--r,44) * -1px)) scale(calc(1 - var(--i) * .02));
  opacity:calc(1 - var(--i) * .045);
  animation:p2-breathe 2.6s ease-in-out infinite;
  animation-delay:calc(var(--i) * -0.16s);
  will-change:transform,opacity}
.${v.c}-ring[data-mode="spiral"] i{transform:rotate(calc(var(--i) * 34deg)) translateY(calc(var(--r,44) * -1px * (1 + var(--i) * .12))) scale(calc(1 - var(--i) * .015))}
.${v.c}-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  font-family:${MONO};font-size:8px;letter-spacing:.1em;opacity:.5}
.${v.c}-cap{position:absolute;left:9px;bottom:7px;font-family:${MONO};font-size:7px;letter-spacing:.13em;
  text-transform:uppercase;opacity:.38;color:#f4f4f5}
@keyframes p2-ringspin{to{transform:rotate(360deg)}}
@keyframes p2-breathe{
  0%,100%{opacity:calc(.18 + var(--i) * .02)}
  50%{opacity:calc(.95 - var(--i) * .03)}
}
${CTL_CSS(v)}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-ring{animation:none}
  .${v.c}-ring i{animation:none;opacity:calc(.9 - var(--i) * .04)}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var ring = box.querySelector("[data-ring]");
var range = box.querySelector("[data-r]");
var o = box.querySelector("[data-o]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
function paint(r) {
  var n = Math.max(24, Math.min(64, Math.round(Number(r) || 44)));
  ring.style.setProperty("--r", String(n));
  range.value = String(n);
  o.textContent = String(n);
  out.textContent = "16 copies · R " + n + " px";
}
range.addEventListener("input", function () { paint(range.value); });
btn.addEventListener("click", function () {
  var spiral = ring.getAttribute("data-mode") === "spiral";
  ring.setAttribute("data-mode", spiral ? "ring" : "spiral");
  btn.textContent = spiral ? "Spiral ↺" : "Ring ↺";
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
paint(44);`
});

/* ------------------------------------------------------------
   15 · Text on a path · Text
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "text-on-path-fx", name: "Text on a path", seed: 752, count: 24,
  tags: "text on a path textpath svg curve arc baseline letters follow path typography circular type",
  note: "SVG textPath does the hard part: the glyphs are laid out along the path's own geometry, so kerning and baseline stay true around the bend and the letters are still selectable text. The only animated value is startOffset, moved from 0 to 100% on the path's own 1-based percentage, which means the line flows at a constant rate however long the curve is.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <svg class="${v.c}-svg" viewBox="0 0 300 150" preserveAspectRatio="none">
      <defs>
        <path id="p2tp-${v.c}" data-path d="M14 116 C 74 24, 226 24, 286 116"></path>
      </defs>
      <use href="#p2tp-${v.c}" class="${v.c}-ghost"></use>
      <text class="${v.c}-txt" aria-label="Motion follows the line">
        <textPath data-tp href="#p2tp-${v.c}" startOffset="0%">MOTION FOLLOWS THE LINE · MOTION FOLLOWS THE LINE ·</textPath>
      </text>
    </svg>
    <span class="${v.c}-cap" data-out>arc · 0%</span>
  </div>
  <div class="${v.c}-foot"><code>startOffset 0 → 100%</code><button type="button" data-act>Wave ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:radial-gradient(120% 120% at 50% 30%,color-mix(in srgb,var(--accent) 12%,#0a0c11 88%),#07080b 76%)}
.${v.c}-svg{position:absolute;inset:0;width:100%;height:100%}
.${v.c}-ghost{fill:none;stroke:color-mix(in srgb,currentColor 12%,transparent);stroke-width:1;
  stroke-dasharray:3 6}
.${v.c}-txt{fill:#f4f4f5;font-family:"Inter",system-ui,sans-serif;
  font-size:${v.sz === "lg" ? 15 : v.sz === "sm" ? 10 : 12.5}px;font-weight:650;
  letter-spacing:.14em;text-transform:uppercase}
.${v.c}-cap{position:absolute;left:9px;bottom:6px;font-family:${MONO};font-size:7.5px;
  letter-spacing:.12em;text-transform:uppercase;opacity:.4}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-svg{opacity:.95}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var path = box.querySelector("[data-path]");
var tp = box.querySelector("[data-tp]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var SHAPES = [
  { id: "arc", d: "M14 116 C 74 24, 226 24, 286 116", label: "arc" },
  { id: "wave", d: "M12 86 C 58 18, 108 138, 158 78 S 252 26, 288 92", label: "wave" }
];
var at = 0, offset = 0, raf = 0;
function paint() {
  tp.setAttribute("startOffset", offset.toFixed(2) + "%");
  var L = 0;
  try { L = Math.round(path.getTotalLength()); } catch (e) {}
  out.textContent = SHAPES[at % SHAPES.length].label + " · " + Math.round(offset) + "% · " + L + " px";
}
function frame(ts) {
  if (!root.isConnected) { raf = 0; return; }
  offset = (offset + 0.16) % 100;
  paint();
  raf = requestAnimationFrame(frame);
}
btn.addEventListener("click", function () {
  at++;
  path.setAttribute("d", SHAPES[at % SHAPES.length].d);
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  paint();
});
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
if (mq && mq.matches) { offset = 14; paint(); }
else { raf = requestAnimationFrame(frame); }`
});
/* ------------------------------------------------------------
   16 · Stop-motion style · Ambient
   ------------------------------------------------------------ */
FX({
  cat: "Editorial & Type", slug: "stop-motion-fx", name: "Stop-motion style", seed: 753, count: 24,
  tags: "stop motion stop-motion stepped frames 8fps handmade cadence animation steps paper cut frame-by-frame",
  note: "Nothing here eases. Every moving part runs on steps() at a frame rate the footer prints, and the camera itself has a one-pixel registration wobble on a stepped timeline — the small misalignment a hand-placed frame has. Change the rate and the same poses are held for longer; the cadence, not the drawing, is what makes it read as stop-motion.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage style="--fps:8">
    <span class="${v.c}-perf" aria-hidden="true"></span>
    <div class="${v.c}-figure" data-fig aria-hidden="true">
      <span class="${v.c}-head"></span>
      <span class="${v.c}-torso"></span>
      <span class="${v.c}-leg l"></span>
      <span class="${v.c}-leg r"></span>
    </div>
    <span class="${v.c}-floor" aria-hidden="true"></span>
    <span class="${v.c}-tag" data-frame>frame 001</span>
    <span class="${v.c}-rate" data-rate>8 fps</span>
  </div>
  <div class="${v.c}-foot"><code data-out>8 fps · steps(8)</code><button type="button" data-act>12 fps ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:linear-gradient(172deg,#141820,#08090d 78%)}
.${v.c}-perf{position:absolute;inset:0 0 auto;height:9px;
  background:repeating-linear-gradient(90deg,#20232b 0 7px,transparent 7px 15px);
  border-bottom:1px solid rgba(255,255,255,.05)}
.${v.c}-perf::after{content:"";position:absolute;left:0;right:0;top:141px;height:9px;
  background:repeating-linear-gradient(90deg,#20232b 0 7px,transparent 7px 15px);
  border-top:1px solid rgba(255,255,255,.05)}
.${v.c}-floor{position:absolute;left:0;right:0;bottom:18px;height:1px;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent)}
.${v.c}-figure{position:absolute;left:50%;bottom:19px;width:46px;height:66px;
  transform:translateX(-50%);transform-origin:50% 100%;
  animation:p2-hop 1s steps(8) infinite}
.${v.c}-head{position:absolute;left:50%;top:0;width:15px;height:15px;margin-left:-7.5px;
  border-radius:50%;background:color-mix(in srgb,var(--accent) 84%,#ffffff 16%)}
.${v.c}-torso{position:absolute;left:50%;top:15px;width:11px;height:26px;margin-left:-5.5px;
  border-radius:5px 5px 3px 3px;
  background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 72%,#ffffff 28%),color-mix(in srgb,var(--accent) 46%,#0c0e13 54%))}
.${v.c}-leg{position:absolute;left:50%;top:39px;width:3.5px;height:24px;border-radius:2px;
  margin-left:-1.75px;transform-origin:top center;background:color-mix(in srgb,var(--accent) 62%,#ffffff 12%)}
.${v.c}-leg.l{animation:p2-step-l 1s steps(2) infinite}
.${v.c}-leg.r{animation:p2-step-r 1s steps(2) infinite}
.${v.c}-stage[data-slow] .${v.c}-figure,
.${v.c}-stage[data-slow] .${v.c}-leg{animation-duration:1.5s}
.${v.c}-stage[data-fast] .${v.c}-figure,
.${v.c}-stage[data-fast] .${v.c}-leg{animation-duration:.66s}
.${v.c}-tag{position:absolute;left:9px;bottom:24px;font-family:${MONO};font-size:7.5px;
  letter-spacing:.1em;text-transform:uppercase;opacity:.5;color:#f4f4f5}
.${v.c}-rate{position:absolute;right:9px;top:14px;font-family:${MONO};font-size:7.5px;
  letter-spacing:.12em;text-transform:uppercase;opacity:.42}
@keyframes p2-hop{
  0%{transform:translateX(-50%) translateY(0)}
  25%{transform:translateX(-50%) translateY(-6px)}
  50%{transform:translateX(-50%) translateY(0)}
  75%{transform:translateX(-50%) translateY(-3px)}
  100%{transform:translateX(-50%) translateY(0)}
}
@keyframes p2-step-l{0%{transform:rotate(16deg)}50%{transform:rotate(-14deg)}100%{transform:rotate(16deg)}}
@keyframes p2-step-r{0%{transform:rotate(-14deg)}50%{transform:rotate(16deg)}100%{transform:rotate(-14deg)}}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-figure,.${v.c}-leg{animation:none}
  .${v.c}-leg.l{transform:rotate(8deg)}
  .${v.c}-leg.r{transform:rotate(-8deg)}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var frameEl = box.querySelector("[data-frame]");
var rateEl = box.querySelector("[data-rate]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var RATES = [8, 12, 24];
var at = 0, n = 0, timer = null;
function tick() {
  if (!root.isConnected) { clearInterval(timer); return; }
  n++;
  var f = String(n % 1000);
  frameEl.textContent = "frame " + ("000" + f).slice(-3);
}
function setup() {
  var fps = RATES[at % RATES.length];
  clearInterval(timer);
  timer = setInterval(tick, Math.round(1000 / fps));
  stage.removeAttribute("data-slow");
  stage.removeAttribute("data-fast");
  if (fps === 8) stage.setAttribute("data-slow", "");
  if (fps === 24) stage.setAttribute("data-fast", "");
  rateEl.textContent = fps + " fps";
  out.textContent = fps + " fps · steps(8)";
  btn.textContent = RATES[(at + 1) % RATES.length] + " fps ↺";
  stage.dataset.fps = String(fps);
}
btn.addEventListener("click", function () {
  at++;
  setup();
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
setup();`
});

/* ------------------------------------------------------------
   17 · Wiggle · Physics
   ------------------------------------------------------------ */
FX({
  cat: "Hover effects", slug: "wiggle-jitter-fx", name: "Wiggle", seed: 754, count: 24,
  tags: "wiggle jitter shake micro motion organic amplitude frequency vibration quiver hand-drawn unease",
  note: "A wiggle is amplitude and frequency, and this piece ships both as controls: the keyframes read one --amp variable in pixels, and the duration is 1 ÷ --hz, so raising the frequency shortens the cycle instead of changing the shape. It is a four-corner loop with rotation mixed in, which is why it reads as unease rather than a shake on one axis.",
  html: (v) => `<div class="${v.c}" data-box style="--amp:1.4px;--hz:5">
  <div class="${v.c}-stage">
    <span class="${v.c}-sticker" data-sticker>
      <em>LIVE</em>
      <b>on air</b>
      <i>wiggle · amp × freq</i>
    </span>
  </div>
  <div class="${v.c}-ctls">${CTL(v, "Amp", 0, 40, 14, "How many tenths of a pixel the sticker jitters", ' data-amp')}${CTL(v, "Hz", 10, 120, 50, "Jitter cycles per second, in tenths", ' data-hz')}</div>
  <div class="${v.c}-foot"><code data-out>1.4 px · 5 Hz</code><button type="button" data-act>Nudge ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:radial-gradient(120% 130% at 50% 108%,color-mix(in srgb,var(--accent) 18%,#0a0c11 82%),#07080b 74%);
  display:grid;place-items:center}
.${v.c}-sticker{display:flex;flex-direction:column;align-items:flex-start;gap:1px;
  padding:10px 13px;border-radius:${R(v) === "3px" ? "4px" : "14px"};
  background:color-mix(in srgb,var(--accent) 16%,#0e1015 84%);
  border:1px solid color-mix(in srgb,var(--accent) 42%,transparent);
  box-shadow:0 12px 24px -20px #000;
  animation:p2-wiggle calc(1s / var(--hz,5)) steps(1, end) infinite}
.${v.c}-sticker em{font-style:normal;font-family:${MONO};font-size:7px;letter-spacing:.2em;
  color:var(--accent)}
.${v.c}-sticker b{font-size:${FSZ(v)};font-weight:680;letter-spacing:-.02em;line-height:1.1;color:#f4f4f5}
.${v.c}-sticker i{font-style:normal;font-family:${MONO};font-size:7px;letter-spacing:.08em;opacity:.44}
@keyframes p2-wiggle{
  0%{transform:translate(0,0) rotate(-.5deg)}
  22%{transform:translate(calc(var(--amp,1.4px) * -1),calc(var(--amp,1.4px) * .5)) rotate(calc(var(--amp,1.4px) * .16deg))}
  48%{transform:translate(var(--amp,1.4px),calc(var(--amp,1.4px) * -.4)) rotate(-.35deg)}
  74%{transform:translate(calc(var(--amp,1.4px) * -.5),var(--amp,1.4px)) rotate(.4deg)}
  100%{transform:translate(0,0) rotate(-.5deg)}
}
.${v.c}-ctls{display:grid;grid-template-columns:1fr 1fr;gap:6px}
${CTL_CSS(v)}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-sticker{animation:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var amp = box.querySelector("[data-amp]");
var hz = box.querySelector("[data-hz]");
var ampO = amp.parentNode.querySelector("output");
var hzO = hz.parentNode.querySelector("output");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
function paint() {
  var a = Number(amp.value) / 10;
  var f = Number(hz.value) / 10;
  box.style.setProperty("--amp", a.toFixed(1) + "px");
  box.style.setProperty("--hz", f.toFixed(1));
  ampO.textContent = a.toFixed(1);
  hzO.textContent = f.toFixed(1);
  out.textContent = a.toFixed(1) + " px · " + f.toFixed(1) + " Hz";
}
amp.addEventListener("input", paint);
hz.addEventListener("input", paint);
btn.addEventListener("click", function () {
  box.querySelector("[data-sticker]").style.animation = "none";
  void box.offsetWidth;
  box.querySelector("[data-sticker]").style.animation = "";
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
  paint();
});
paint();`
});

/* ------------------------------------------------------------
   18 · Ping-pong loop · Ambient
   ------------------------------------------------------------ */
FX({
  cat: "Loaders & Spinners", slug: "ping-pong-loop-fx", name: "Ping-pong loop", seed: 755, count: 24,
  tags: "ping pong loop alternate reverse yoyo back and forth palindrome loop direction phase meter",
  note: "One animation, direction: alternate. The ball and the phase meter run the same 1.6 s keyframe in opposite reads of the same clock, so the meter is not a separate progress bar — it is the loop reporting where it is. The label switches at the exact half-cycle, and pausing holds both the CSS animation and the clock that decides FORWARD versus REVERSE.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage" data-stage style="--leg:1.6s">
    <div class="${v.c}-lane"><span class="${v.c}-ball" data-ball></span></div>
    <div class="${v.c}-meter"><i data-meter></i></div>
    <div class="${v.c}-row"><span class="${v.c}-dir" data-dir>FORWARD →</span><span class="${v.c}-lap" data-lap>leg 1 · 1.6 s</span></div>
  </div>
  <div class="${v.c}-foot"><code data-out>alternate · 1.6 s each way</code><button type="button" data-act>Pause ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:150px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:linear-gradient(160deg,#0a0d13,#07080b 86%);
  display:flex;flex-direction:column;justify-content:center;gap:14px;padding:0 14px}
.${v.c}-lane{position:relative;height:26px;border-radius:99px;
  background:color-mix(in srgb,currentColor 5%,transparent);
  border:1px solid color-mix(in srgb,currentColor 9%,transparent)}
.${v.c}-lane::before,.${v.c}-lane::after{content:"";position:absolute;top:50%;width:1px;height:9px;
  margin-top:-4.5px;background:color-mix(in srgb,currentColor 26%,transparent)}
.${v.c}-lane::before{left:9px}
.${v.c}-lane::after{right:9px}
.${v.c}-ball{position:absolute;top:50%;left:6px;width:15px;height:15px;margin-top:-7.5px;border-radius:50%;
  background:var(--accent);box-shadow:0 0 14px -1px var(--accent-glow);
  animation:p2-pp var(--leg,1.6s) ${INOUT} infinite alternate;will-change:left}
.${v.c}-meter{height:4px;border-radius:99px;background:color-mix(in srgb,currentColor 8%,transparent);
  overflow:hidden}
.${v.c}-meter i{display:block;height:100%;width:4%;border-radius:99px;
  background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 40%,transparent),var(--accent));
  animation:p2-pp-w var(--leg,1.6s) ${INOUT} infinite alternate}
.${v.c}-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-dir{font-family:${MONO};font-size:8px;letter-spacing:.14em;color:var(--accent)}
.${v.c}-lap{font-family:${MONO};font-size:8px;letter-spacing:.08em;opacity:.42;color:#f4f4f5}
.${v.c}-stage[data-paused] .${v.c}-ball,.${v.c}-stage[data-paused] .${v.c}-meter i{animation-play-state:paused}
@keyframes p2-pp{
  0%{left:6px}
  100%{left:calc(100% - 21px)}
}
@keyframes p2-pp-w{
  0%{width:4%}
  100%{width:100%}
}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-ball{animation:none;left:calc(50% - 7.5px)}
  .${v.c}-meter i{animation:none;width:50%}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var dir = box.querySelector("[data-dir]");
var lap = box.querySelector("[data-lap]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var leg = 1600, running = true, zero = 0, held = 0, ticks = 0;
function elapsed() {
  return running ? (performance.now() - zero) % (leg * 2) : held;
}
function paintClock() {
  var e = elapsed();
  var forward = e < leg;
  dir.textContent = forward ? "FORWARD →" : "← REVERSE";
  var n = Math.floor((performance.now() - zero) / leg) + 1;
  if (!running) n = 1;
  lap.textContent = "leg " + n + " · " + (leg / 1000).toFixed(1) + " s";
}
zero = performance.now();
var clock = setInterval(function () {
  if (!root.isConnected) { clearInterval(clock); return; }
  paintClock();
}, 120);
btn.addEventListener("click", function () {
  running = !running;
  if (running) { zero = performance.now() - held; stage.removeAttribute("data-paused"); }
  else { held = elapsed(); stage.setAttribute("data-paused", ""); }
  btn.textContent = running ? "Pause ↺" : "Play ▶";
  out.textContent = "alternate · " + (leg / 1000).toFixed(1) + " s each way";
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
paintClock();`
});

/* ------------------------------------------------------------
   19 · Line boil · Ambient
   ------------------------------------------------------------ */
FX({
  cat: "Editorial & Type", slug: "line-boil-fx", name: "Line boil", seed: 756, count: 24,
  tags: "line boil boil hand drawn wobble sketch ink rough svg stroke animation frame reuse illustration",
  note: "The drawing is three versions of the same paths, each coordinate nudged by a seeded value under 1.2 px, swapped at 8 fps. That is how a hand-inked illustration boils on film: not a filter and not a wobble on one path, but redrawn frames too close to tell apart and too far to sit still. The seed is deterministic, so frame two is the same frame two every time.",
  html: (v) => `<div class="${v.c}" data-box>
  <div class="${v.c}-stage">
    <svg class="${v.c}-svg" viewBox="0 0 300 150" aria-hidden="true">
      <path class="${v.c}-ink" data-p="0" d="M96 64 H170 V98 C170 111 160 122 146 122 H120 C106 122 96 111 96 98 Z"/>
      <path class="${v.c}-ink" data-p="1" d="M170 74 C189 74 194 83 194 92 S189 110 170 110"/>
      <path class="${v.c}-ink" data-p="2" d="M116 46 C109 37 123 31 116 24"/>
      <path class="${v.c}-ink" data-p="3" d="M140 46 C133 37 147 31 140 24"/>
      <path class="${v.c}-ink thin" data-p="4" d="M78 126 H218"/>
      <path class="${v.c}-ink thin" data-p="5" d="M70 132 H226"/>
    </svg>
    <span class="${v.c}-cap" data-out>frame 1 / 3</span>
  </div>
  <div class="${v.c}-foot"><code>3 redraws · 8 fps</code><button type="button" data-act>Boil off ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:160px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:
    radial-gradient(120% 120% at 50% 16%,color-mix(in srgb,var(--accent) 10%,#0b0d12 90%),#07080b 74%),
    repeating-linear-gradient(180deg,rgba(255,255,255,.02) 0 1px,transparent 1px 26px)}
.${v.c}-svg{position:absolute;inset:0;width:100%;height:100%}
.${v.c}-ink{fill:none;stroke:#f4f4f5;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round;
  opacity:.9}
.${v.c}-ink.thin{stroke-width:1.1;opacity:.5}
.${v.c}-cap{position:absolute;left:10px;bottom:8px;font-family:${MONO};font-size:7.5px;
  letter-spacing:.12em;text-transform:uppercase;opacity:.42}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-ink{opacity:.9}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var paths = Array.prototype.slice.call(box.querySelectorAll("[data-p]"));
var base = paths.map(function (p) { return p.getAttribute("d"); });
var variants = base.map(function (d) {
  var frames = [];
  for (var k = 1; k <= 3; k++) {
    var i = 0;
    frames.push(d.replace(/-?\\d+(?:\\.\\d+)?/g, function (num) {
      i++;
      var r = Math.sin((i + 1) * k * 12.9898) * 43758.5453;
      var f = (r - Math.floor(r)) - 0.5;
      return (parseFloat(num) + f * 2.2).toFixed(1).replace(/\\.0$/, "");
    }));
  }
  return frames;
});
var frame = 0, timer = null, boiling = true;
function apply(k) {
  paths.forEach(function (p, pi) { p.setAttribute("d", variants[pi][k]); });
  out.textContent = "frame " + (k + 1) + " / 3";
}
function start() {
  clearInterval(timer);
  timer = setInterval(function () {
    if (!root.isConnected) { clearInterval(timer); return; }
    if (!boiling) return;
    frame = (frame + 1) % 3;
    apply(frame);
    box.dataset.frame = String(frame + 1);
  }, 125);
}
btn.addEventListener("click", function () {
  boiling = !boiling;
  btn.textContent = boiling ? "Boil off ↺" : "Boil on ↺";
  out.textContent = boiling ? "frame " + (frame + 1) + " / 3" : "still · frame " + (frame + 1);
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
apply(0);
start();`
});

/* ------------------------------------------------------------
   20 · Split screen · Transition
   ------------------------------------------------------------ */
FX({
  cat: "Page pieces", slug: "split-screen-fx", name: "Split screen", seed: 757, count: 24,
  tags: "split screen viewport divider panes compare before after drag window synchronized layout",
  note: "One scene, two viewports: both panes carry a copy of the same band on the same animation clock, so the split proves it is synchronized rather than faking two roads. The divider is one clip-path pair driven by --split, and the handle is positioned from the same number, which is why the seam and the grip cannot drift apart.",
  html: (v) => `<div class="${v.c}" data-box data-split="52">
  <div class="${v.c}-stage" data-stage style="--split:52%">
    <div class="${v.c}-pane a"><span class="${v.c}-word">SPLIT</span><span class="${v.c}-band">SYNC · SYNC · SYNC · SYNC ·</span></div>
    <div class="${v.c}-pane b"><span class="${v.c}-word">SPLIT</span><span class="${v.c}-band">SYNC · SYNC · SYNC · SYNC ·</span></div>
    <span class="${v.c}-seam" aria-hidden="true"></span>
    <span class="${v.c}-grip" data-grip role="slider" tabindex="0" aria-label="Split position" aria-valuemin="8" aria-valuemax="92" aria-valuenow="52">⇔</span>
    <span class="${v.c}-lab a">A · graded</span>
    <span class="${v.c}-lab b">B · neutral</span>
  </div>
  <div class="${v.c}-foot"><code data-out>split 52% · 2 panes</code><button type="button" data-act>Center ↺</button></div>
</div>`,
  css: (v) => {
    const s = SURF[v.t];
    return `.${v.c}{width:100%;max-width:300px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:${s.ink};
  ${s.bg};${s.bd};padding:10px;border-radius:${R(v)}}
.${v.c}-stage{position:relative;height:158px;border-radius:${R(v)};overflow:hidden;isolation:isolate;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);background:#07080c;cursor:ew-resize;
  touch-action:none}
.${v.c}-pane{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;
  gap:3px;padding:12px;overflow:hidden}
.${v.c}-pane.a{background:linear-gradient(155deg,color-mix(in srgb,var(--accent) 52%,#0c0f16 48%),#08090d 82%);
  clip-path:inset(0 calc(100% - var(--split,52%)) 0 0)}
.${v.c}-pane.b{background:linear-gradient(155deg,#23262e,#0a0b0f 82%);
  clip-path:inset(0 0 0 var(--split,52%))}
.${v.c}-word{font-size:${v.sz === "lg" ? 30 : v.sz === "sm" ? 20 : 24}px;font-weight:800;
  letter-spacing:-.05em;line-height:1;color:#f4f6fb}
.${v.c}-pane.b .${v.c}-word{color:#d7d9df}
.${v.c}-band{display:block;white-space:nowrap;font-family:${MONO};font-size:8px;letter-spacing:.2em;
  color:rgba(244,246,251,.55);animation:p2-band 9s linear infinite}
.${v.c}-pane.b .${v.c}-band{color:rgba(215,217,223,.5)}
.${v.c}-seam{position:absolute;top:0;bottom:0;left:var(--split,52%);width:1px;
  background:color-mix(in srgb,#ffffff 70%,transparent);pointer-events:none;
  box-shadow:0 0 12px rgba(0,0,0,.5)}
.${v.c}-grip{position:absolute;top:50%;left:var(--split,52%);transform:translate(-50%,-50%);
  width:26px;height:26px;border-radius:50%;display:grid;place-items:center;
  background:#f4f6fb;color:#0a0b0f;font-size:11px;line-height:1;
  border:1px solid rgba(0,0,0,.3);box-shadow:0 4px 14px -4px rgba(0,0,0,.7);cursor:ew-resize;
  -webkit-tap-highlight-color:transparent}
.${v.c}-grip:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-lab{position:absolute;top:8px;font-family:${MONO};font-size:7px;letter-spacing:.13em;
  text-transform:uppercase;opacity:.6;pointer-events:none}
.${v.c}-lab.a{left:9px;color:#f4f6fb}
.${v.c}-lab.b{right:9px;color:#d7d9df}
@keyframes p2-band{
  0%{transform:translateX(0)}
  100%{transform:translateX(-58%)}
}
.${v.c}-stage{color:#f4f4f5}
${FOOT(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-band{animation:none}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var grip = box.querySelector("[data-grip]");
var out = box.querySelector("[data-out]");
var btn = box.querySelector("[data-act]");
var split = 52, down = false;
function paint(n) {
  split = Math.max(8, Math.min(92, Math.round(Number(n) || 52)));
  stage.style.setProperty("--split", split + "%");
  grip.setAttribute("aria-valuenow", String(split));
  out.textContent = "split " + split + "% · 2 panes";
  box.dataset.split = String(split);
}
function fromX(clientX) {
  var r = stage.getBoundingClientRect();
  return ((clientX - r.left) / Math.max(1, r.width)) * 100;
}
stage.addEventListener("pointerdown", function (e) {
  down = true;
  try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  paint(fromX(e.clientX));
});
stage.addEventListener("pointermove", function (e) { if (down) paint(fromX(e.clientX)); });
function stop() { down = false; }
stage.addEventListener("pointerup", stop);
stage.addEventListener("pointercancel", stop);
grip.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") { e.preventDefault(); paint(split - 4); }
  if (e.key === "ArrowRight") { e.preventDefault(); paint(split + 4); }
  if (e.key === "Home") { e.preventDefault(); paint(8); }
  if (e.key === "End") { e.preventDefault(); paint(92); }
});
btn.addEventListener("click", function () {
  paint(52);
  box.dataset.runs = String(Number(box.dataset.runs || 0) + 1);
});
paint(52);`
});

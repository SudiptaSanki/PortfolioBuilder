import { R, EZ, DR, FX } from "../core/engine.js";

/* ============================================================
   EDITORIAL COLLAGE — five families cut from the three newest
   builds: Kora Darkroom, Alder Flight and Soren Sato.

   The rules these pieces put on the shelf:
     · a torn edge is a polygon, so it stays sharp at any width
     · tape holds a corner and lets go of it one corner at a time
     · a stamp's perforation is a mask, not a picture of one
     · depth is four planes moving at four rates
     · a seal counts what you picked, and it turns when you pick

   Registered with FX so the 5,845 ids already on the shelf do not
   move; these run their own 24-step ladder afterwards:
   5 families x 24 variants = 120 pieces, 5,965 in total.
   ============================================================ */

export const OUT = "cubic-bezier(.16,1,.3,1)";

/* ------------------------------------------------------------
   Paper recipes, shared by the divider and the stamp. Every tone
   is either warm paper or the accent, so the piece reads on the
   dark stage without a light chrome behind it.
   ------------------------------------------------------------ */
const PAPER = {
  solid: {
    bg: "linear-gradient(180deg,#f8f1e2,#e7d8bb)", ink: "#2b2419", sub: "#6f6350",
    line: "rgba(43,36,25,.14)", chipBg: "var(--accent)", chipInk: "var(--accent-ink)",
    edge: "", drop: "drop-shadow(0 16px 26px rgba(0,0,0,.55))", frost: false
  },
  soft: {
    bg: "linear-gradient(180deg,var(--accent-soft),#efe4cd)", ink: "#241f16", sub: "#6b6250",
    line: "rgba(36,31,22,.14)", chipBg: "#101014", chipInk: "#f4ead6",
    edge: "", drop: "drop-shadow(0 16px 26px rgba(0,0,0,.55))", frost: false
  },
  outline: {
    bg: "linear-gradient(180deg,#f6eedd,#e9dcc4)", ink: "#2b2419", sub: "#6f6350",
    line: "var(--accent)", chipBg: "transparent", chipInk: "var(--accent)",
    edge: "inset 0 0 0 1px var(--accent)", drop: "drop-shadow(0 16px 26px rgba(0,0,0,.55))", frost: false
  },
  gradient: {
    bg: "linear-gradient(112deg,#f8f0e1,#ecdec2 48%,var(--accent-soft))", ink: "#2b2419", sub: "#6f6350",
    line: "rgba(43,36,25,.14)", chipBg: "#101014", chipInk: "#f4ead6",
    edge: "", drop: "drop-shadow(0 16px 26px rgba(0,0,0,.55))", frost: false
  },
  glow: {
    bg: "linear-gradient(180deg,#f8f1e2,#e6d6b8)", ink: "#2b2419", sub: "#6f6350",
    line: "rgba(43,36,25,.14)", chipBg: "var(--accent)", chipInk: "var(--accent-ink)",
    edge: "", drop: "drop-shadow(0 18px 30px var(--accent-glow))", frost: false
  },
  duotone: {
    bg: "linear-gradient(126deg,var(--accent-soft),#f8f0e1 56%,#e3d3b4)", ink: "#2b2419", sub: "#6f6350",
    line: "rgba(43,36,25,.14)", chipBg: "var(--accent)", chipInk: "var(--accent-ink)",
    edge: "", drop: "drop-shadow(0 16px 26px rgba(0,0,0,.55))", frost: false
  },
  rim: {
    bg: "linear-gradient(180deg,#1d1d24,#131318)", ink: "#f2ecdf", sub: "rgba(242,236,223,.62)",
    line: "color-mix(in srgb,var(--accent) 45%,transparent)", chipBg: "var(--accent)", chipInk: "var(--accent-ink)",
    edge: "inset 0 0 0 1px color-mix(in srgb,var(--accent) 34%,transparent)",
    drop: "drop-shadow(0 16px 26px rgba(0,0,0,.7))", frost: false
  },
  ghost: {
    bg: "color-mix(in srgb,#f2e8d4 9%,transparent)", ink: "#f4f4f5", sub: "rgba(244,244,245,.55)",
    line: "color-mix(in srgb,currentColor 26%,transparent)", chipBg: "transparent", chipInk: "#f4f4f5",
    edge: "inset 0 0 0 1px color-mix(in srgb,currentColor 20%,transparent)",
    drop: "drop-shadow(0 12px 22px rgba(0,0,0,.35))", frost: false
  },
  ink: {
    bg: "linear-gradient(180deg,#ffffff,#f1f1f3)", ink: "#09090b", sub: "#52525b",
    line: "rgba(9,9,11,.14)", chipBg: "#09090b", chipInk: "#f4f4f5",
    edge: "", drop: "drop-shadow(0 16px 26px rgba(0,0,0,.6))", frost: false
  },
  frost: {
    bg: "color-mix(in srgb,#f4ead6 20%,transparent)", ink: "#f4f4f5", sub: "rgba(244,244,245,.6)",
    line: "rgba(255,255,255,.2)", chipBg: "color-mix(in srgb,#0b0b0f 55%,transparent)", chipInk: "#f4ead6",
    edge: "inset 0 0 0 1px rgba(255,255,255,.2)", drop: "drop-shadow(0 16px 26px rgba(0,0,0,.4))", frost: true
  }
};

/* One fixed tear, used before the script draws its own and by any copy
   that ships without the wiring. Forty-six points, generated once. */
const TEAR_FALLBACK =
  "polygon(0% 6%,2.6% 1%,5.2% 7%,7.8% 2%,10.4% 9%,13% 3%,15.6% 8%,18.2% 1%,20.8% 6%,23.4% 2%,26% 9%,28.6% 4%,31.2% 8%,33.8% 1%,36.4% 7%,39% 3%,41.6% 9%,44.2% 2%,46.8% 6%,49.4% 1%,52% 8%,54.6% 3%,57.2% 9%,59.8% 2%,62.4% 7%,65% 1%,67.6% 8%,70.2% 3%,72.8% 9%,75.4% 2%,78% 6%,80.6% 1%,83.2% 8%,85.8% 3%,88.4% 9%,91% 2%,93.6% 7%,96.2% 1%,98.8% 6%,100% 3%,100% 95%,97.4% 99%,94.8% 93%,92.2% 98%,89.6% 92%,87% 99%,84.4% 94%,81.8% 100%,79.2% 93%,76.6% 98%,74% 92%,71.4% 97%,68.8% 93%,66.2% 99%,63.6% 92%,61% 98%,58.4% 94%,55.8% 100%,53.2% 93%,50.6% 97%,48% 92%,45.4% 99%,42.8% 94%,40.2% 98%,37.6% 93%,35% 100%,32.4% 94%,29.8% 98%,27.2% 92%,24.6% 99%,22% 93%,19.4% 97%,16.8% 92%,14.2% 98%,11.6% 94%,9% 100%,6.4% 93%,3.8% 99%,1.2% 94%,0% 97%)";

/* ------------------------------------------------------------
   1 · Torn-paper edge divider · Editorial & Type
   ------------------------------------------------------------ */
FX({
  cat: "Editorial & Type", slug: "tear-divider", name: "Torn-paper edge divider", seed: 701, count: 24,
  tags: "torn paper edge divider clip-path polygon zine journal collage kora darkroom print cream",
  note: "The tear is one clip-path polygon of about a hundred and eighty uneven points, rebuilt every time you press Re-tear. No image, no SVG, so the edge stays crisp at any width. Two dark labels sit above and below it, the way Kora Darkroom sets a cream sheet between charcoal pages.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-strip"><span>Journal · no. 19</span><span>sheet 03</span></div>
  <div class="${v.c}-tear">
    <span class="${v.c}-cap"><i aria-hidden="true"></i>Frame notes, plate 14</span>
  </div>
  <div class="${v.c}-strip"><span>Darkroom log</span><span data-no>tear 01</span></div>
  <div class="${v.c}-foot">
    <code class="${v.c}-code" data-code>clip-path · ${TEAR_FALLBACK.split(",").length} points</code>
    <button class="${v.c}-re" type="button" data-retear>Re-tear</button>
  </div>
</div>`,
  css: (v) => {
    const p = PAPER[v.t];
    const h = v.sz === "lg" ? 78 : v.sz === "sm" ? 54 : 64;
    const cap = v.sz === "lg" ? 10 : v.sz === "sm" ? 8.5 : 9;
    return `.${v.c}{--tear:${TEAR_FALLBACK};width:100%;max-width:320px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-strip{display:flex;align-items:baseline;justify-content:space-between;gap:10px;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.46}
.${v.c}-tear{position:relative;height:${h}px;display:flex;align-items:center;justify-content:center;
  padding:0 16px;background:${p.bg};color:${p.ink};clip-path:var(--tear);
  box-shadow:${p.edge || "none"};${p.frost ? "backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);" : ""}
  filter:${p.drop};animation:${v.c}-drop 460ms ${EZ(v)} both}
.${v.c}-tear::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(0,0,0,.12),transparent 26%,transparent 74%,rgba(0,0,0,.16));
  opacity:.5}
.${v.c}-cap{position:relative;z-index:1;display:inline-flex;align-items:center;gap:6px;
  padding:4px 9px;border-radius:${R(v)};background:${p.chipBg};color:${p.chipInk};
  border:1px solid ${p.chipBg === "transparent" ? p.line : p.chipBg};
  font-family:var(--mono,ui-monospace);font-size:${cap}px;letter-spacing:.15em;text-transform:uppercase;
  white-space:nowrap;transition:background ${DR(v)} linear,color ${DR(v)} linear}
.${v.c}-cap i{width:4px;height:4px;border-radius:50%;background:currentColor;opacity:.75}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-code{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.01em;opacity:.38;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:210px}
.${v.c}-re{padding:4px 9px;border-radius:999px;border:1px solid color-mix(in srgb,currentColor 20%,transparent);
  background:transparent;color:inherit;font-family:inherit;font-size:9px;font-weight:600;
  letter-spacing:.1em;text-transform:uppercase;line-height:1.3;cursor:pointer;
  touch-action:manipulation;transition:border-color ${DR(v)} linear,color ${DR(v)} linear}
.${v.c}-re:hover{border-color:var(--accent);color:var(--accent)}
.${v.c}-re:active{transform:scale(.97)}
.${v.c}-re:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@keyframes ${v.c}-drop{from{opacity:0;transform:translateY(-9px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  .${v.c}-tear{animation:none}
  .${v.c}-cap{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var band = box.querySelector(".${v.c}-tear");
var code = box.querySelector("[data-code]");
var no = box.querySelector("[data-no]");
var btn = box.querySelector("[data-retear]");
var turns = 0;
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h;}
var seed = hash(".${v.c}");
function rand(){seed = (seed * 1664525 + 1013904223) >>> 0;return seed / 4294967296;}
var lastW = 0;
function fibre(amp){
  var y = rand() * amp * 0.8;
  if (rand() < 0.09) y = y * (rand() < 0.5 ? 2.1 : 0.15);
  return Math.max(0, Math.min(amp * 1.3, y));
}
function tear(){
  var w = band.clientWidth || 300;
  var h = band.clientHeight || 64;
  var amp = Math.max(3.5, Math.min(7, h * 0.09));
  var step = 3.5, pts = [], x;
  for (x = 0; x <= w + 0.01; x += step) pts.push(Math.min(w, Math.round(x)) + "px " + fibre(amp).toFixed(1) + "px");
  pts.push(w + "px " + (h - rand() * amp).toFixed(1) + "px");
  for (x = w; x >= -0.01; x -= step) pts.push(Math.max(0, Math.round(x)) + "px " + (h - fibre(amp)).toFixed(1) + "px");
  lastW = w;
  var poly = "polygon(" + pts.join(",") + ")";
  band.style.setProperty("--tear", poly);
  turns += 1;
  if (no) no.textContent = "tear " + (turns < 10 ? "0" + turns : turns);
  if (code) code.textContent = "clip-path · " + pts.length + " points · " + Math.round(band.getBoundingClientRect().height) + " px";
}
tear();
if (btn) btn.addEventListener("click", function(e){e.preventDefault();e.stopPropagation();tear();});
function onResize(){
  if (!band.isConnected) { window.removeEventListener("resize", onResize); return; }
  if (Math.abs((band.clientWidth || 0) - lastW) > 10) tear();
}
window.addEventListener("resize", onResize);`,
  tw: (v) => `<div class="flex w-full max-w-[320px] flex-col gap-2">
  <div class="flex items-baseline justify-between font-mono text-[8.5px] uppercase tracking-[.14em] text-zinc-500"><span>Journal · no. 19</span><span>sheet 03</span></div>
  <div class="flex h-[64px] items-center justify-center bg-[linear-gradient(180deg,#f8f1e2,#e7d8bb)] px-4 text-[#2b2419] [clip-path:polygon(0%_6%,2.6%_1%,7.8%_2%,13%_3%,18.2%_1%,23.4%_2%,28.6%_4%,33.8%_1%,39%_3%,44.2%_2%,49.4%_1%,54.6%_3%,62.4%_7%,67.6%_8%,72.8%_9%,78%_6%,83.2%_8%,88.4%_9%,93.6%_7%,98.8%_6%,100%_3%,100%_95%,94.8%_93%,89.6%_92%,84.4%_94%,79.2%_93%,74%_92%,68.8%_93%,63.6%_92%,58.4%_94%,53.2%_93%,48%_92%,42.8%_94%,37.6%_93%,32.4%_94%,27.2%_92%,22%_93%,16.8%_92%,11.6%_94%,6.4%_93%,1.2%_94%,0%_97%)]">
    <span class="inline-flex items-center gap-1.5 rounded-full bg-[#1d4ed8] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.15em] text-white">Frame notes, plate 14</span>
  </div>
  <div class="flex items-baseline justify-between font-mono text-[8.5px] uppercase tracking-[.14em] text-zinc-500"><span>Darkroom log</span><span>tear 01</span></div>
</div>`
});

/* ------------------------------------------------------------
   2 · Masking-taped note card · Card effects
   ------------------------------------------------------------ */
const NOTE = {
  solid: {
    bg: "linear-gradient(168deg,#f8f0df,#eaddc2)", ink: "#2b2419", sub: "#6f6350",
    line: "rgba(43,36,25,.15)", tape: "linear-gradient(100deg,rgba(226,210,168,.92),rgba(245,236,208,.68) 45%,rgba(220,202,160,.9))",
    clip: "#a49b8a", edge: "", drop: "0 20px 32px -22px rgba(0,0,0,.9)", frost: false
  },
  soft: {
    bg: "linear-gradient(168deg,var(--accent-soft),#efe4cd)", ink: "#241f16", sub: "#6b6250",
    line: "rgba(36,31,22,.15)", tape: "linear-gradient(100deg,rgba(226,210,168,.9),rgba(245,236,208,.62))",
    clip: "#a49b8a", edge: "", drop: "0 20px 32px -22px rgba(0,0,0,.9)", frost: false
  },
  outline: {
    bg: "linear-gradient(168deg,#f6eedd,#e9dcc2)", ink: "#2b2419", sub: "#6f6350",
    line: "rgba(43,36,25,.15)", tape: "linear-gradient(100deg,rgba(226,210,168,.9),rgba(245,236,208,.62))",
    clip: "#b3a992", edge: "inset 0 0 0 1px var(--accent)", drop: "0 20px 32px -22px rgba(0,0,0,.9)", frost: false
  },
  gradient: {
    bg: "linear-gradient(150deg,#f8f0df,#e9dbc0 52%,var(--accent-soft))", ink: "#2b2419", sub: "#6f6350",
    line: "rgba(43,36,25,.15)", tape: "linear-gradient(100deg,rgba(226,210,168,.9),rgba(245,236,208,.62))",
    clip: "#a49b8a", edge: "", drop: "0 20px 32px -22px rgba(0,0,0,.9)", frost: false
  },
  glow: {
    bg: "linear-gradient(168deg,#f8f0df,#e6d6b8)", ink: "#2b2419", sub: "#6f6350",
    line: "rgba(43,36,25,.15)", tape: "linear-gradient(100deg,rgba(226,210,168,.92),rgba(245,236,208,.68))",
    clip: "#a49b8a", edge: "", drop: "0 22px 40px -20px var(--accent-glow)", frost: false
  },
  duotone: {
    bg: "linear-gradient(126deg,var(--accent-soft),#f8f0df 58%,#e3d3b4)", ink: "#2b2419", sub: "#6f6350",
    line: "rgba(43,36,25,.15)", tape: "linear-gradient(100deg,rgba(226,210,168,.9),rgba(245,236,208,.62))",
    clip: "#a49b8a", edge: "", drop: "0 20px 32px -22px rgba(0,0,0,.9)", frost: false
  },
  rim: {
    bg: "linear-gradient(168deg,#1e1e26,#141419)", ink: "#f2ecdf", sub: "rgba(242,236,223,.6)",
    line: "rgba(255,255,255,.14)", tape: "linear-gradient(100deg,rgba(226,210,168,.5),rgba(245,236,208,.26))",
    clip: "#b3a992", edge: "inset 0 0 0 1px color-mix(in srgb,var(--accent) 40%,transparent)",
    drop: "0 22px 36px -22px rgba(0,0,0,1)", frost: false
  },
  ghost: {
    bg: "color-mix(in srgb,#f2e8d4 9%,transparent)", ink: "#f4f4f5", sub: "rgba(244,244,245,.55)",
    line: "rgba(255,255,255,.16)", tape: "rgba(242,232,212,.16)",
    clip: "#ded6c6", edge: "inset 0 0 0 1px color-mix(in srgb,currentColor 22%,transparent)",
    drop: "0 16px 26px -20px rgba(0,0,0,.7)", frost: false
  },
  ink: {
    bg: "linear-gradient(168deg,#ffffff,#f0f0f2)", ink: "#09090b", sub: "#52525b",
    line: "rgba(9,9,11,.14)", tape: "linear-gradient(100deg,rgba(226,210,168,.95),rgba(245,236,208,.7))",
    clip: "#9c9484", edge: "", drop: "0 20px 32px -22px rgba(0,0,0,.85)", frost: false
  },
  frost: {
    bg: "color-mix(in srgb,#f4ead6 22%,transparent)", ink: "#f4f4f5", sub: "rgba(244,244,245,.6)",
    line: "rgba(255,255,255,.2)", tape: "rgba(242,232,212,.24)",
    clip: "#ded6c6", edge: "inset 0 0 0 1px rgba(255,255,255,.18)",
    drop: "0 18px 30px -20px rgba(0,0,0,.7)", frost: true
  }
};

const CLIP_SVG = `<svg viewBox="0 0 28 40" fill="none" aria-hidden="true"><path d="M7 13h14l1.6 20.4a3 3 0 0 1-3 3.2H8.4a3 3 0 0 1-3-3.2z" fill="currentColor"/><path d="M9.4 13V7.2a4.6 4.6 0 0 1 9.2 0V13" stroke="currentColor" stroke-width="2.2"/><rect x="7.4" y="17.8" width="13.2" height="2.6" rx="1.3" fill="#000" opacity=".3"/></svg>`;

FX({
  cat: "Card effects", slug: "tape-note", name: "Masking-taped note card", seed: 702, count: 24,
  tags: "tape masking note card paper clip binder pinboard collage sticky kora darkroom cream peel",
  note: "Two strips of tape and one binder clip hold a cream note to the board. Press a strip and that corner lifts; press both and the card swings down, uncovering the line written on the board under it. The tape is a striped gradient with a torn clip edge.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-board">
    <span class="${v.c}-under">next roll: Portra 400, boxed</span>
    <div class="${v.c}-card" data-card>
      <button class="${v.c}-tape ${v.c}-tl" type="button" data-tape="tl" aria-pressed="true" aria-label="Top-left strip of tape"></button>
      <button class="${v.c}-tape ${v.c}-br" type="button" data-tape="br" aria-pressed="true" aria-label="Bottom-right strip of tape"></button>
      <span class="${v.c}-clip" aria-hidden="true">${CLIP_SVG}</span>
      <span class="${v.c}-k">Note to self</span>
      <b class="${v.c}-title">Two frames left</b>
      <p class="${v.c}-body">Develop before Friday. The fixer is nearly spent, so mix a new batch at 20&nbsp;°C.</p>
      <span class="${v.c}-meta">24 Nov · D-76 1:1 · 9 min</span>
    </div>
  </div>
  <div class="${v.c}-foot"><span data-state>taped at two corners</span><span class="${v.c}-hint" aria-hidden="true">·</span><span>press a strip</span></div>
</div>`,
  css: (v) => {
    const n = NOTE[v.t];
    const rot = v.sh === "sharp" ? "-0.6deg" : v.sh === "squircle" ? "-2.2deg" : "-1.4deg";
    return `.${v.c}{width:100%;max-width:318px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-board{position:relative;display:flex;align-items:center;justify-content:center;
  height:${v.sz === "lg" ? 236 : v.sz === "sm" ? 196 : 214}px;border-radius:${R(v)};
  background:radial-gradient(120% 90% at 24% 0%,color-mix(in srgb,currentColor 7%,transparent),transparent 62%),
    repeating-linear-gradient(0deg,color-mix(in srgb,currentColor 5%,transparent) 0 1px,transparent 1px 18px),
    repeating-linear-gradient(90deg,color-mix(in srgb,currentColor 5%,transparent) 0 1px,transparent 1px 18px);
  border:1px solid color-mix(in srgb,currentColor 10%,transparent);overflow:hidden}
.${v.c}-under{position:absolute;left:0;right:0;top:16px;text-align:center;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 62%,transparent);opacity:0;transform:translateY(-3px);
  transition:opacity 260ms linear,transform 260ms ${OUT}}
.${v.c}-card{position:relative;width:${v.sz === "lg" ? 224 : v.sz === "sm" ? 186 : 204}px;
  padding:16px 16px 14px;background:${n.bg};color:${n.ink};border-radius:${R(v)};
  box-shadow:${n.edge ? n.edge + "," : ""}${n.drop};
  ${n.frost ? "backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);" : ""}
  transform:rotate(${rot});transition:transform 380ms ${OUT},box-shadow 320ms linear;
  display:flex;flex-direction:column;gap:4px}
.${v.c}-card.is-loose{transform:rotate(2.4deg) translateY(8px);box-shadow:${n.drop},0 2px 0 rgba(0,0,0,.4)}
.${v.c}-board:has(.is-loose) .${v.c}-under,
.${v.c}-board .is-loose ~ .${v.c}-under{opacity:1;transform:none}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.16em;text-transform:uppercase;
  color:${n.sub}}
.${v.c}-title{font-size:${v.sz === "lg" ? 17 : v.sz === "sm" ? 13.5 : 15}px;font-weight:600;
  letter-spacing:-.022em;line-height:1.2}
.${v.c}-body{margin:2px 0 0;font-size:${v.sz === "lg" ? 11.5 : 10.5}px;line-height:1.45;color:${n.sub};
  display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.${v.c}-meta{margin-top:auto;padding-top:8px;border-top:1px solid ${n.line};
  font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.06em;color:${n.sub}}
.${v.c}-tape{position:absolute;z-index:3;width:64px;height:22px;padding:0;border:0;cursor:pointer;
  background:repeating-linear-gradient(90deg,rgba(255,255,255,.16) 0 2px,transparent 2px 5px),${n.tape};
  clip-path:polygon(1% 0,99% 3%,100% 32%,98% 100%,2% 96%,0 64%);
  box-shadow:0 1px 3px rgba(20,14,8,.3);opacity:.94;touch-action:manipulation;
  transition:transform 300ms ${OUT},opacity 220ms linear}
.${v.c}-tl{top:-11px;left:-19px;transform:rotate(-38deg)}
.${v.c}-br{bottom:-9px;right:-19px;transform:rotate(-34deg)}
.${v.c}-tape:hover{opacity:1}
.${v.c}-tape:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.${v.c}-tl.is-off{transform:rotate(-58deg) translate(-10px,-16px);opacity:.38}
.${v.c}-br.is-off{transform:rotate(-14deg) translate(10px,16px);opacity:.38}
.${v.c}-clip{position:absolute;top:-18px;left:50%;width:22px;height:34px;margin-left:-11px;
  color:${n.clip};filter:drop-shadow(0 3px 3px rgba(20,14,8,.4));transform:rotate(3deg);z-index:4}
.${v.c}-clip svg{display:block;width:100%;height:100%}
.${v.c}-foot{display:flex;align-items:center;gap:6px;min-width:0;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.06em;opacity:.55;
  white-space:nowrap}
.${v.c}-foot [data-state]{overflow:hidden;text-overflow:ellipsis}
.${v.c}-hint{opacity:.6}
@media (prefers-reduced-motion:reduce){
  .${v.c}-card,.${v.c}-tape,.${v.c}-under{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var card = box.querySelector("[data-card]");
var state = box.querySelector("[data-state]");
var tapes = Array.prototype.slice.call(box.querySelectorAll(".${v.c}-tape"));
var TIP = ["taped at two corners","one corner and the clip","loose, the clip holds it"];
function sync(){
  var off = 0;
  for (var i = 0; i < tapes.length; i++) if (tapes[i].getAttribute("aria-pressed") === "false") off++;
  if (card) card.classList.toggle("is-loose", off >= 2);
  if (state) state.textContent = TIP[off] || TIP[0];
}
tapes.forEach(function(t){
  t.addEventListener("click", function(e){
    e.preventDefault();
    e.stopPropagation();
    var on = t.getAttribute("aria-pressed") === "true";
    t.setAttribute("aria-pressed", on ? "false" : "true");
    t.classList.toggle("is-off", on);
    sync();
  });
});
sync();`,
  tw: (v) => `<div class="flex w-full max-w-[318px] flex-col gap-2">
  <div class="relative flex h-[214px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(120%_90%_at_24%_0%,rgba(255,255,255,.07),transparent_62%)]">
    <div class="relative w-[204px] rotate-[-1.4deg] rounded-xl bg-[linear-gradient(168deg,#f8f0df,#eaddc2)] p-4 text-[#2b2419] shadow-[0_20px_32px_-22px_rgba(0,0,0,.9)]">
      <span class="absolute -left-4 -top-3 h-[22px] w-16 -rotate-[38deg] bg-[linear-gradient(100deg,rgba(226,210,168,.92),rgba(245,236,208,.68))] opacity-95"></span>
      <span class="absolute -bottom-2 -right-4 h-[22px] w-16 -rotate-[34deg] bg-[linear-gradient(100deg,rgba(226,210,168,.92),rgba(245,236,208,.68))] opacity-95"></span>
      <span class="block font-mono text-[8px] uppercase tracking-[.16em] text-[#6f6350]">Note to self</span>
      <b class="block text-[15px] font-semibold tracking-tight">Two frames left</b>
      <p class="mt-1 text-[10.5px] leading-relaxed text-[#6f6350]">Develop before Friday. The fixer is nearly spent, so mix a new batch.</p>
      <span class="mt-2 block border-t border-black/10 pt-2 font-mono text-[8px] tracking-wide text-[#6f6350]">24 Nov · D-76 1:1 · 9 min</span>
    </div>
  </div>
  <div class="flex items-center justify-between font-mono text-[8.5px] text-zinc-500"><span>taped at two corners</span><span>press the tape</span></div>
</div>`
});

/* ------------------------------------------------------------
   3 · Clothesline postage-stamp quote · Editorial & Type
   ------------------------------------------------------------ */
const QUOTES = [
  { q: "A print is a promise you can hold.", by: "Ines Marlow", role: "darkroom, 14 years", no: "04" },
  { q: "The fixer waits for nobody.", by: "Tomas Reyes", role: "printer, Lisbon", no: "11" },
  { q: "I shoot the walk home.", by: "Noor Haddad", role: "series 03, coast", no: "17" }
];

FX({
  cat: "Editorial & Type", slug: "stamp-line", name: "Clothesline postage-stamp quote", seed: 703, count: 24, tall: true,
  tags: "postage stamp perforation mask clothesline peg rope quote card pull quote kora darkroom zine",
  note: "Four repeating radial-gradient masks intersected give the stamp its perforated edge, so the card stays sharp when it changes width. It hangs from a rope by a wooden peg, and the arrows change the quote while the paper swings on the line.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-line">
    <svg class="${v.c}-rope" viewBox="0 0 320 56" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 16 Q160 50 320 16"/><path class="thin" d="M0 16 Q160 50 320 16"/>
    </svg>
    <div class="${v.c}-hang">
      <span class="${v.c}-stamp">
        <span class="${v.c}-top"><span data-no>KORA · 04</span><span>2026</span></span>
        <span class="${v.c}-mid">
          <span class="${v.c}-quote" data-quote aria-live="polite">“A print is a promise you can hold.”</span>
          <span class="${v.c}-note" data-note>coast series · print 4 of 12</span>
        </span>
        <span class="${v.c}-by"><span data-by>Ines Marlow</span><span data-role>darkroom, 14 years</span></span>
        <svg class="${v.c}-mark" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3"/>
          <circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" stroke-width="1"/>
          <path d="M13 39c9 2.5 29 2.5 38 0" fill="none" stroke="currentColor" stroke-width="1"/>
          <text x="32" y="30" text-anchor="middle" font-size="7" letter-spacing="1.4" fill="currentColor">KORA</text>
          <text x="32" y="38" text-anchor="middle" font-size="5" letter-spacing="1" fill="currentColor">DARKROOM</text>
        </svg>
      </span>
      <svg class="${v.c}-peg" viewBox="0 0 26 42" aria-hidden="true">
        <path d="M8.4 2.6h4.2v36.8H8.4z" fill="currentColor"/>
        <path d="M13.6 2.6h4.2l1.2 36.8h-4.2z" fill="currentColor" opacity=".74"/>
        <path d="M8.4 2.6h9.4v4.6H8.4z" fill="currentColor"/>
        <rect x="9" y="13.4" width="7.8" height="2.3" rx="1.1" fill="#3a2f22" opacity=".5"/>
        <circle cx="12.8" cy="9" r="1.5" fill="#3a2f22" opacity=".75"/>
      </svg>
    </div>
  </div>
  <div class="${v.c}-foot">
    <button class="${v.c}-nav" type="button" data-prev aria-label="Previous stamp">←</button>
    <span class="${v.c}-count" data-count>01 / 03</span>
    <button class="${v.c}-nav" type="button" data-next aria-label="Next stamp">→</button>
  </div>
</div>`,
  css: (v) => {
    const p = PAPER[v.t];
    const w = v.sz === "lg" ? 214 : v.sz === "sm" ? 186 : 200;
    const q = v.sz === "lg" ? 14 : v.sz === "sm" ? 11.5 : 12.5;
    return `.${v.c}{width:100%;max-width:320px;display:flex;flex-direction:column;gap:6px;
  font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-line{position:relative;padding-top:30px}
.${v.c}-rope{position:absolute;top:0;left:0;width:100%;height:44px;overflow:visible}
.${v.c}-rope path{fill:none;stroke:#6a563c;stroke-width:2.1;stroke-linecap:round}
.${v.c}-rope path.thin{stroke:#a08860;stroke-width:1;stroke-dasharray:3 5;opacity:.6}
.${v.c}-hang{position:relative;width:${w}px;margin:0 auto;filter:${p.drop};
  transform-origin:50% 6px;transition:transform 420ms ${OUT}}
.${v.c}-hang.is-swing{animation:${v.c}-swing 620ms ${OUT}}
@keyframes ${v.c}-swing{
  0%{transform:rotate(0)}
  22%{transform:rotate(-2.4deg)}
  54%{transform:rotate(1.6deg)}
  78%{transform:rotate(-.7deg)}
  100%{transform:rotate(0)}
}
.${v.c}-stamp{position:relative;display:flex;flex-direction:column;gap:8px;width:100%;
  padding:24px 20px 20px;aspect-ratio:620/827;background:${p.bg};color:${p.ink};
  ${p.frost ? "backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);" : ""}
  box-shadow:${p.edge || "none"};
  -webkit-mask-image:
    radial-gradient(circle at 50% 0,transparent 5px,#000 5.4px),
    radial-gradient(circle at 50% 100%,transparent 5px,#000 5.4px),
    radial-gradient(circle at 0 50%,transparent 5px,#000 5.4px),
    radial-gradient(circle at 100% 50%,transparent 5px,#000 5.4px);
  -webkit-mask-size:14px 100%,14px 100%,100% 14px,100% 14px;
  -webkit-mask-position:0 0,0 100%,0 0,100% 0;
  -webkit-mask-repeat:repeat-x,repeat-x,repeat-y,repeat-y;
  -webkit-mask-composite:source-in;
  mask-image:
    radial-gradient(circle at 50% 0,transparent 5px,#000 5.4px),
    radial-gradient(circle at 50% 100%,transparent 5px,#000 5.4px),
    radial-gradient(circle at 0 50%,transparent 5px,#000 5.4px),
    radial-gradient(circle at 100% 50%,transparent 5px,#000 5.4px);
  mask-size:14px 100%,14px 100%,100% 14px,100% 14px;
  mask-position:0 0,0 100%,0 0,100% 0;
  mask-repeat:repeat-x,repeat-x,repeat-y,repeat-y;
  mask-composite:intersect}
.${v.c}-stamp::after{content:"";position:absolute;inset:14px;border:1px solid ${p.line};pointer-events:none}
.${v.c}-top{display:flex;align-items:baseline;justify-content:space-between;gap:8px;
  font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.16em;text-transform:uppercase;
  color:${p.sub}}
.${v.c}-top span:first-child{color:var(--accent)}
.${v.c}-mid{flex:1 1 auto;display:flex;flex-direction:column;justify-content:center;gap:9px;min-height:0}
.${v.c}-quote{display:block;font-family:Georgia,"Iowan Old Style",serif;font-style:italic;
  font-size:${q}px;line-height:1.38;padding-right:6px}
.${v.c}-note{display:block;font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.14em;
  text-transform:uppercase;color:${p.sub}}
.${v.c}-by{display:flex;flex-direction:column;gap:1px;margin-top:auto;padding-top:8px;
  border-top:1px solid ${p.line};
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.08em;text-transform:uppercase}
.${v.c}-by span:last-child{font-size:8px;letter-spacing:.04em;text-transform:none;color:${p.sub}}
.${v.c}-mark{position:absolute;right:10px;top:46px;width:62px;height:62px;color:var(--accent);
  opacity:.4;transform:rotate(-12deg);pointer-events:none}
.${v.c}-peg{position:absolute;top:-24px;left:50%;width:17px;height:30px;margin-left:-8px;
  color:#b08b58;filter:drop-shadow(0 3px 2px rgba(20,14,8,.4));z-index:2}
.${v.c}-foot{display:flex;align-items:center;justify-content:center;gap:10px;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.12em;opacity:.55}
.${v.c}-nav{width:22px;height:22px;display:grid;place-items:center;padding:0;border-radius:999px;
  border:1px solid color-mix(in srgb,currentColor 22%,transparent);background:transparent;color:inherit;
  font-family:inherit;font-size:11px;line-height:1;cursor:pointer;touch-action:manipulation;
  transition:border-color ${DR(v)} linear,color ${DR(v)} linear}
.${v.c}-nav:hover{border-color:var(--accent);color:var(--accent)}
.${v.c}-nav:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (prefers-reduced-motion:reduce){
  .${v.c}-hang{transition:none}
  .${v.c}-hang.is-swing{animation:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var hang = box.querySelector(".${v.c}-hang");
var quote = box.querySelector("[data-quote]");
var by = box.querySelector("[data-by]");
var role = box.querySelector("[data-role]");
var no = box.querySelector("[data-no]");
var note = box.querySelector("[data-note]");
var count = box.querySelector("[data-count]");
var prev = box.querySelector("[data-prev]");
var next = box.querySelector("[data-next]");
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
var DATA = [
  ["A print is a promise you can hold.","coast series · print 4 of 12","Ines Marlow","darkroom, 14 years","04"],
  ["The fixer waits for nobody.","platinum · edition of 6","Tomas Reyes","printer, Lisbon","11"],
  ["I shoot the walk home.","series 03 · three frames","Noor Haddad","series 03, coast","17"]
];
var i = 0;
function pad(n){return (n < 10 ? "0" : "") + n;}
function show(n, swing){
  i = (n + DATA.length) % DATA.length;
  var d = DATA[i];
  quote.textContent = "\\u201C" + d[0] + "\\u201D";
  if (note) note.textContent = d[1];
  by.textContent = d[2];
  role.textContent = d[3];
  no.textContent = "KORA · " + d[4];
  count.textContent = pad(i + 1) + " / " + pad(DATA.length);
  if (swing && hang && !(mq && mq.matches)) {
    hang.classList.remove("is-swing");
    void hang.offsetWidth;
    hang.classList.add("is-swing");
  }
}
if (prev) prev.addEventListener("click", function(e){e.preventDefault();e.stopPropagation();show(i - 1, true);});
if (next) next.addEventListener("click", function(e){e.preventDefault();e.stopPropagation();show(i + 1, true);});
show(0, false);`,
  tw: (v) => `<div class="flex w-full max-w-[320px] flex-col items-center gap-2">
  <div class="relative flex w-full justify-center pt-8">
    <svg class="absolute left-0 top-0 h-11 w-full" viewBox="0 0 320 56" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16 Q160 50 320 16" fill="none" stroke="#6a563c" stroke-width="2" stroke-linecap="round"/></svg>
    <div class="w-[200px] drop-shadow-[0_14px_22px_rgba(0,0,0,.45)] [mask:radial-gradient(circle_at_50%_0,transparent_5px,#000_5.4px)_0_0/14px_100%_repeat-x,radial-gradient(circle_at_50%_100%,transparent_5px,#000_5.4px)_0_100%/14px_100%_repeat-x,radial-gradient(circle_at_0_50%,transparent_5px,#000_5.4px)_0_0/100%_14px_repeat-y,radial-gradient(circle_at_100%_50%,transparent_5px,#000_5.4px)_100%_0/100%_14px_repeat-y]">
      <div class="flex aspect-[620/827] flex-col gap-2 bg-[linear-gradient(180deg,#f8f1e2,#e7d8bb)] px-5 pb-5 pt-6 text-[#2b2419]">
        <div class="flex items-baseline justify-between font-mono text-[8px] uppercase tracking-[.16em] text-[#6f6350]"><span class="text-[#1d4ed8]">KORA · 04</span><span>2026</span></div>
        <p class="mt-auto font-serif text-[12.5px] italic leading-snug">“A print is a promise you can hold.”</p>
        <div class="mt-auto font-mono text-[8.5px] uppercase tracking-wider">Ines Marlow<span class="mt-0.5 block text-[8px] normal-case tracking-normal text-[#6f6350]">darkroom, 14 years</span></div>
      </div>
    </div>
  </div>
  <div class="flex items-center gap-2.5 font-mono text-[8.5px] tracking-widest text-zinc-500"><span>←</span><span>01 / 03</span><span>→</span></div>
</div>`
});

/* ------------------------------------------------------------
   Sky recipes for the depth stage. One stage, ten weathers: the
   planes never move, only the light on them.
   ------------------------------------------------------------ */
const SKY = {
  solid: {
    sky: "linear-gradient(180deg,#0d1f33 0%,#1d445f 32%,#3a708d 60%,#c99672 88%,#efd2ad 100%)",
    far: "linear-gradient(180deg,#4a6d88,#2c4a62 72%,#20374a)",
    near: "linear-gradient(180deg,#22374a,#101f2c 64%,#0a1620)",
    rim: "rgba(240,246,252,.16)", fore: "255,255,255", plane: "#f4f7fb",
    ink: "#f4f7fb", shadow: "rgba(6,14,24,.7)", path: "rgba(255,255,255,.7)", frost: false
  },
  soft: {
    sky: "linear-gradient(180deg,#c9dae6 0%,#dde8ef 44%,#f2e6d2 86%,#f8efdf 100%)",
    far: "linear-gradient(180deg,#9db4c4,#7f97a8 72%,#69839a)",
    near: "linear-gradient(180deg,#6a8497,#465e73 66%,#374c60)",
    rim: "rgba(255,255,255,.5)", fore: "255,255,255", plane: "#22384a",
    ink: "#16242f", shadow: "rgba(255,255,255,.6)", path: "rgba(22,36,47,.32)", frost: false
  },
  outline: {
    sky: "linear-gradient(180deg,#08080c 0%,#0d0d14 62%,#12121b 100%)",
    far: "repeating-linear-gradient(135deg,color-mix(in srgb,var(--accent) 26%,transparent) 0 1.5px,transparent 1.5px 8px)",
    near: "repeating-linear-gradient(135deg,color-mix(in srgb,var(--accent) 46%,transparent) 0 1.5px,transparent 1.5px 6px)",
    rim: "var(--accent)", fore: "120,140,170", plane: "#f4f4f5",
    ink: "#f4f4f5", shadow: "rgba(0,0,0,.85)", path: "color-mix(in srgb,var(--accent) 62%,transparent)", frost: false
  },
  gradient: {
    sky: "linear-gradient(180deg,#141a4d 0%,#3d2f70 32%,#8d4070 60%,#e08a5f 86%,#f6d2a6 100%)",
    far: "linear-gradient(180deg,#6b5a86,#4a3f66 70%,#3a3252)",
    near: "linear-gradient(180deg,#332a48,#1c1730 66%,#120f22)",
    rim: "rgba(255,220,200,.26)", fore: "255,235,220", plane: "#fdf6ee",
    ink: "#fbf6ff", shadow: "rgba(10,6,26,.75)", path: "rgba(255,228,206,.62)", frost: false
  },
  glow: {
    sky: "radial-gradient(120% 92% at 74% 94%,var(--accent-glow),transparent 62%),linear-gradient(180deg,#101a2a,#20364c 46%,#8a6a52 88%,#dcb88d 100%)",
    far: "linear-gradient(180deg,#4a6d88,#2c4a62 72%,#20374a)",
    near: "linear-gradient(180deg,#22374a,#0f1c28 64%,#0a1620)",
    rim: "color-mix(in srgb,var(--accent) 55%,transparent)", fore: "255,236,220", plane: "#fff4e6",
    ink: "#fdf6ff", shadow: "rgba(8,10,20,.8)", path: "rgba(255,240,225,.66)", frost: false
  },
  duotone: {
    sky: "linear-gradient(180deg,color-mix(in srgb,var(--accent) 22%,#0b0b10) 0%,var(--accent-soft) 66%,#f8f4ea 100%)",
    far: "linear-gradient(180deg,color-mix(in srgb,var(--accent) 34%,#101018),color-mix(in srgb,var(--accent) 20%,#0b0b10))",
    near: "linear-gradient(180deg,color-mix(in srgb,var(--accent) 58%,#111117),color-mix(in srgb,var(--accent) 26%,#0b0b10))",
    rim: "rgba(255,255,255,.3)", fore: "255,255,255", plane: "#101014",
    ink: "#12121a", shadow: "rgba(255,255,255,.55)", path: "rgba(20,20,28,.32)", frost: false
  },
  rim: {
    sky: "linear-gradient(180deg,#04060b 0%,#091120 52%,#13202e 84%,#1b2a3a 100%)",
    far: "linear-gradient(180deg,color-mix(in srgb,var(--accent) 30%,#12202e),#0a121c)",
    near: "linear-gradient(180deg,color-mix(in srgb,var(--accent) 46%,#142434),#080d14)",
    rim: "color-mix(in srgb,var(--accent) 78%,transparent)", fore: "150,190,230", plane: "#eef4ff",
    ink: "#eef4ff", shadow: "rgba(0,0,0,.9)", path: "color-mix(in srgb,var(--accent) 52%,transparent)", frost: false
  },
  ghost: {
    sky: "color-mix(in srgb,currentColor 6%,transparent)",
    far: "repeating-linear-gradient(135deg,color-mix(in srgb,currentColor 12%,transparent) 0 1px,transparent 1px 7px)",
    near: "repeating-linear-gradient(135deg,color-mix(in srgb,currentColor 20%,transparent) 0 1px,transparent 1px 5px)",
    rim: "color-mix(in srgb,currentColor 30%,transparent)", fore: "200,210,225", plane: "currentColor",
    ink: "currentColor", shadow: "rgba(0,0,0,.5)", path: "color-mix(in srgb,currentColor 45%,transparent)", frost: false
  },
  ink: {
    sky: "linear-gradient(180deg,#eef6fc 0%,#dcebf7 46%,#f7eddd 88%,#fbf3e6 100%)",
    far: "linear-gradient(180deg,#b9cdda,#95adbe 70%,#7d97aa)",
    near: "linear-gradient(180deg,#4d6a7e,#2c4354 66%,#1f3242)",
    rim: "rgba(255,255,255,.7)", fore: "255,255,255", plane: "#0f2130",
    ink: "#0a1620", shadow: "rgba(255,255,255,.65)", path: "rgba(10,22,32,.28)", frost: false
  },
  frost: {
    sky: "color-mix(in srgb,#dbe8f2 26%,transparent)",
    far: "color-mix(in srgb,#9db4c6 20%,transparent)",
    near: "color-mix(in srgb,#5f7889 32%,transparent)",
    rim: "rgba(255,255,255,.4)", fore: "255,255,255", plane: "#f4f8fc",
    ink: "#f4f8fc", shadow: "rgba(0,0,0,.6)", path: "rgba(255,255,255,.5)", frost: true
  }
};

/* ------------------------------------------------------------
   4 · Multi-layer depth stage · 3D & Perspective
   ------------------------------------------------------------ */
FX({
  cat: "3D & Perspective", slug: "depth-stage", name: "Multi-layer depth stage", seed: 704, count: 24, tall: true,
  tags: "parallax depth layers sticky stage altitude flight scroll pointer ridge clouds aircraft alder flight",
  note: "Five planes move at five rates: sky 0.10×, back ridge 0.18×, front ridge 0.25×, cloud deck 0.50×, foreground 1.15×. Move the pointer and they separate; drag the altitude rail to climb from 2,400 to 36,000 ft while the aircraft banks across the stage.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-stage" data-stage>
    <span class="${v.c}-sky" aria-hidden="true"></span>
    <span class="${v.c}-ridge2" aria-hidden="true"></span>
    <span class="${v.c}-ridge" aria-hidden="true"></span>
    <span class="${v.c}-deck" aria-hidden="true"></span>
    <span class="${v.c}-fore" aria-hidden="true"></span>
    <span class="${v.c}-path" aria-hidden="true"></span>
    <span class="${v.c}-plane" aria-hidden="true">
      <svg viewBox="0 0 92 30" fill="currentColor">
        <path d="M4 15.4c0-2.2 1.7-3.6 4.2-3.8l60-2.4c3.3-.1 6.4.6 8.5 2.1l2 1.4-2 1.4c-2.1 1.5-5.2 2.2-8.5 2.1l-60-2.4C5.7 19 4 17.6 4 15.4z"/>
        <path d="M8.4 12.2 11.6 4l5.4.4 2.8 7.4z"/>
        <path d="M36 17.4 22 25.2h7l12.6-7z"/>
        <path d="M46 12.6 52 8h4.6l-6.2 4.6z" opacity=".65"/>
        <circle cx="68.5" cy="14.6" r="1.05" fill="#0a1420" opacity=".45"/>
        <circle cx="72.5" cy="14.6" r="1.05" fill="#0a1420" opacity=".45"/>
      </svg>
    </span>
    <span class="${v.c}-hud"><b data-alt>2,400 ft</b><span data-phase>climb</span></span>
    <span class="${v.c}-rates" aria-hidden="true">.10× · .18× · .25× · .50× · 1.15×</span>
  </div>
  <div class="${v.c}-rail">
    <label class="${v.c}-lab" for="${v.c}-p">Altitude</label>
    <input id="${v.c}-p" type="range" min="0" max="100" step="1" value="0" data-p aria-label="Climb the aircraft">
    <output class="${v.c}-pct" data-pct>0%</output>
  </div>
</div>`,
  css: (v) => {
    const h = v.sz === "lg" ? 236 : v.sz === "sm" ? 178 : 206;
    const k = SKY[v.t];
    return `.${v.c}{width:100%;max-width:320px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-stage{--p:0;--mx:0;--my:0;position:relative;width:100%;height:${h}px;border-radius:${R(v)};
  overflow:hidden;isolation:isolate;background:${v.t === "ink" ? "#dfeaf3" : v.t === "soft" ? "#cfdde7" : "#0a1420"};
  ${k.frost ? "backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);" : ""}
  box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 16%,transparent),0 18px 30px -26px rgba(0,0,0,.9)}
.${v.c}-sky{position:absolute;inset:-10% -6%;will-change:transform;
  background:${k.sky};
  transform:translate3d(calc(var(--mx) * 4px),calc(var(--p) * -16px),0) scale(calc(1.05 + var(--p) * .07))}
.${v.c}-ridge2{position:absolute;left:-6%;right:-6%;bottom:16%;height:42%;will-change:transform;
  background:${k.far};
  clip-path:polygon(0 58%,7% 44%,13% 50%,19% 34%,25% 46%,31% 30%,37% 42%,43% 32%,49% 46%,55% 28%,61% 44%,67% 36%,73% 48%,79% 34%,85% 46%,91% 38%,97% 50%,100% 42%,100% 100%,0 100%);
  transform:translate3d(calc(var(--mx) * 7px),calc(var(--p) * 10px),0);
  opacity:calc(.58 - var(--p) * .3)}
.${v.c}-ridge{position:absolute;left:-6%;right:-6%;bottom:0;height:54%;will-change:transform;
  background:${k.near};
  clip-path:polygon(0 70%,6% 55%,11% 62%,17% 40%,22% 52%,27% 46%,33% 28%,38% 44%,43% 36%,48% 50%,54% 34%,59% 46%,64% 30%,70% 44%,75% 38%,80% 52%,86% 42%,91% 58%,96% 48%,100% 56%,100% 100%,0 100%);
  filter:drop-shadow(0 -1.5px 0 ${k.rim});
  transform:translate3d(calc(var(--mx) * 9px),calc(var(--p) * 14px),0);
  opacity:calc(.96 - var(--p) * .34)}
.${v.c}-deck{position:absolute;left:-14%;right:-14%;top:34%;height:50%;will-change:transform;
  background:
    radial-gradient(58% 100% at 22% 74%,rgba(${k.fore},.5),transparent 70%),
    radial-gradient(46% 92% at 60% 62%,rgba(${k.fore},.34),transparent 72%),
    radial-gradient(42% 84% at 88% 78%,rgba(${k.fore},.24),transparent 74%);
  filter:blur(7px);transform:translate3d(calc(var(--mx) * -14px),calc(var(--p) * 44px),0);
  opacity:calc(.92 - var(--p) * .64)}
.${v.c}-fore{position:absolute;left:-20%;right:-20%;bottom:-18%;height:46%;will-change:transform;
  background:
    radial-gradient(52% 100% at 30% 100%,rgba(${k.fore},.3),transparent 72%),
    radial-gradient(46% 90% at 72% 100%,rgba(${k.fore},.2),transparent 74%);
  filter:blur(9px);transform:translate3d(calc(var(--mx) * 22px),calc(var(--p) * -58px),0);
  opacity:calc(.16 + var(--p) * .16)}
.${v.c}-path{position:absolute;left:8%;right:8%;bottom:24%;height:1px;opacity:.4;
  background:repeating-linear-gradient(90deg,${k.path} 0 5px,transparent 5px 12px);
  transform:rotate(-8deg)}
.${v.c}-plane{position:absolute;left:calc(2% + var(--p) * 60%);bottom:calc(16% + var(--p) * 46%);
  width:${v.sz === "lg" ? 70 : v.sz === "sm" ? 50 : 60}px;color:${k.plane};will-change:left,bottom,transform;
  transform:rotate(calc(-7deg + var(--p) * 16deg));
  filter:drop-shadow(0 8px 14px ${k.shadow})}
.${v.c}-plane svg{display:block;width:100%;height:auto}
.${v.c}-hud{position:absolute;left:11px;top:10px;display:flex;flex-direction:column;gap:1px;
  font-family:var(--mono,ui-monospace);color:${k.ink};text-shadow:0 1px 10px ${k.shadow}}
.${v.c}-hud b{font-size:${v.sz === "lg" ? 15 : 13}px;font-weight:600;letter-spacing:.02em;
  font-variant-numeric:tabular-nums}
.${v.c}-hud span{font-size:8px;letter-spacing:.18em;text-transform:uppercase;opacity:.72}
.${v.c}-rates{position:absolute;right:11px;bottom:9px;font-family:var(--mono,ui-monospace);
  font-size:7.5px;letter-spacing:.1em;color:${k.ink};opacity:.62}
.${v.c}-rail{display:flex;align-items:center;gap:8px;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.1em;text-transform:uppercase}
.${v.c}-lab{opacity:.5;white-space:nowrap}
.${v.c}-rail input{-webkit-appearance:none;appearance:none;flex:1 1 auto;min-width:0;height:2px;
  border-radius:999px;background:color-mix(in srgb,currentColor 24%,transparent);outline:none}
.${v.c}-rail input::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:11px;height:11px;
  border:0;border-radius:50%;background:#f4f7fb;cursor:ew-resize;
  box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 42%,transparent)}
.${v.c}-rail input::-moz-range-thumb{width:11px;height:11px;border:0;border-radius:50%;
  background:#f4f7fb;cursor:ew-resize;box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 42%,transparent)}
.${v.c}-rail input:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.${v.c}-pct{min-width:30px;text-align:right;opacity:.55;font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){
  .${v.c}-plane{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var rail = box.querySelector("[data-p]");
var alt = box.querySelector("[data-alt]");
var phase = box.querySelector("[data-phase]");
var pct = box.querySelector("[data-pct]");
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
var p = 0, auto = true, raf = 0;
function commas(n){return Math.round(n).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, ",");}
function paint(){
  if (stage) stage.style.setProperty("--p", p.toFixed(4));
  if (rail) rail.value = String(Math.round(p * 100));
  if (alt) alt.textContent = commas(2400 + p * 33600) + " ft";
  if (phase) phase.textContent = p < 0.33 ? "climb" : p < 0.66 ? "cruise" : "high cruise";
  if (pct) pct.textContent = Math.round(p * 100) + "%";
}
function stopAuto(){auto = false;if (raf) cancelAnimationFrame(raf);raf = 0;}
function setP(n){p = Math.max(0, Math.min(1, n));paint();}
if (rail) {
  rail.addEventListener("input", function(){stopAuto();setP(parseFloat(rail.value) / 100);});
  rail.addEventListener("pointerdown", stopAuto);
  rail.addEventListener("keydown", stopAuto);
}
if (stage) {
  stage.addEventListener("pointermove", function(e){
    var r = stage.getBoundingClientRect();
    if (!r.width || !r.height) return;
    stage.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    stage.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  });
  stage.addEventListener("pointerleave", function(){
    stage.style.setProperty("--mx", 0);
    stage.style.setProperty("--my", 0);
  });
}
function intro(){
  if (!auto) return;
  var t0 = 0;
  function tick(now){
    if (!stage || !stage.isConnected) {raf = 0;auto = false;return;}
    if (!t0) t0 = now;
    var k = Math.min(1, (now - t0) / 2300);
    setP(1 - Math.pow(1 - k, 3));
    if (k < 1 && auto) raf = requestAnimationFrame(tick);
    else {raf = 0;auto = false;}
  }
  raf = requestAnimationFrame(tick);
}
if (mq && mq.matches) {
  auto = false;
  setP(0.44);
} else if ("IntersectionObserver" in window && stage) {
  var io = new IntersectionObserver(function(es){
    if (es[0].isIntersecting) {io.disconnect();intro();}
  }, {threshold: 0.35});
  io.observe(stage);
} else {
  setP(0.4);
}`,
  tw: (v) => `<div class="flex w-full max-w-[320px] flex-col gap-2">
  <div class="relative h-[206px] overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#122a44_0%,#2b5878_42%,#c99f7c_84%,#f0d6b8_100%)] ring-1 ring-inset ring-white/15">
    <span class="absolute inset-x-[-6%] bottom-0 h-[54%] bg-[linear-gradient(180deg,#33506a,#16273a_62%,#0f1c2a)] opacity-90 [clip-path:polygon(0_66%,8%_44%,16%_58%,25%_32%,33%_50%,42%_24%,51%_46%,60%_28%,69%_48%,78%_36%,87%_54%,94%_42%,100%_48%,100%_100%,0_100%)]"></span>
    <span class="absolute inset-x-[-14%] top-[34%] h-1/2 bg-[radial-gradient(58%_100%_at_22%_74%,rgba(255,255,255,.62),transparent_70%)] blur-[7px]"></span>
    <span class="absolute left-[2%] bottom-[16%] w-14 text-[#f4f7fb] drop-shadow"><svg viewBox="0 0 72 26" fill="currentColor"><path d="M3 14.4c0-1.9 1.5-3.2 3.8-3.4l40-3c3.1-.2 6.2.6 8.1 2.1l2.4 1.9-2.4 1.9c-1.9 1.5-5 2.3-8.1 2.1l-40-3C4.5 17.6 3 16.3 3 14.4z"/><path d="M24 11.6 36 4.4h5.6l-9.2 7.6z"/></svg></span>
    <span class="absolute left-3 top-2.5 font-mono text-[13px] text-white/90">2,400 ft</span>
    <span class="absolute bottom-2 right-3 font-mono text-[7.5px] tracking-widest text-white/60">.10× · .18× · .25× · .50× · 1.15×</span>
  </div>
  <div class="flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-widest text-zinc-500"><span>Altitude</span><span class="h-0.5 flex-1 rounded-full bg-white/25"></span><span>0%</span></div>
</div>`
});

/* ------------------------------------------------------------
   5 · Warm paper & saffron reel badge · Badges & Chips
   ------------------------------------------------------------ */
const FILM_PILL = (cls) => `<span class="${cls}"></span>`;

/* The card behind the seal takes the same ten paper treatments as the rest
   of the pack, so the ladder is visible before anyone opens it. */
const SEALCARD = {
  solid: {
    bg: "linear-gradient(166deg,#f6f4ef,#eae5da)", ink: "#111111", sub: "#6b6559",
    line: "rgba(17,17,17,.1)", edge: "inset 0 0 0 1px rgba(17,17,17,.08)",
    shadow: "0 22px 34px -28px rgba(0,0,0,.9)", frost: false
  },
  soft: {
    bg: "linear-gradient(166deg,var(--accent-soft),#f0ece2)", ink: "#241f16", sub: "#6f6657",
    line: "rgba(36,31,22,.12)", edge: "inset 0 0 0 1px rgba(17,17,17,.06)",
    shadow: "0 22px 34px -28px rgba(0,0,0,.9)", frost: false
  },
  outline: {
    bg: "linear-gradient(166deg,#f6f4ef,#eae5da)", ink: "#111111", sub: "#6b6559",
    line: "rgba(17,17,17,.1)", edge: "inset 0 0 0 1px var(--accent)",
    shadow: "0 22px 34px -28px rgba(0,0,0,.9)", frost: false
  },
  gradient: {
    bg: "linear-gradient(138deg,#f8f6f1,#e9e3d6 50%,var(--accent-soft))", ink: "#111111", sub: "#6b6559",
    line: "rgba(17,17,17,.1)", edge: "inset 0 0 0 1px rgba(17,17,17,.07)",
    shadow: "0 22px 34px -28px rgba(0,0,0,.9)", frost: false
  },
  glow: {
    bg: "linear-gradient(166deg,#f7f5f0,#eae4d9)", ink: "#111111", sub: "#6b6559",
    line: "rgba(17,17,17,.1)", edge: "inset 0 0 0 1px rgba(17,17,17,.07)",
    shadow: "0 24px 40px -22px var(--accent-glow)", frost: false
  },
  duotone: {
    bg: "linear-gradient(124deg,var(--accent-soft),#f8f6f1 56%,#e7dfcf)", ink: "#111111", sub: "#6b6559",
    line: "rgba(17,17,17,.1)", edge: "inset 0 0 0 1px rgba(17,17,17,.07)",
    shadow: "0 22px 34px -28px rgba(0,0,0,.9)", frost: false
  },
  rim: {
    bg: "linear-gradient(166deg,#1e1e26,#141419)", ink: "#f2ecdf", sub: "rgba(242,236,223,.6)",
    line: "rgba(255,255,255,.14)", edge: "inset 0 0 0 1px color-mix(in srgb,var(--accent) 40%,transparent)",
    shadow: "0 24px 36px -24px rgba(0,0,0,1)", frost: false
  },
  ghost: {
    bg: "color-mix(in srgb,#f4efe2 9%,transparent)", ink: "#f4f4f5", sub: "rgba(244,244,245,.55)",
    line: "rgba(255,255,255,.16)", edge: "inset 0 0 0 1px color-mix(in srgb,currentColor 20%,transparent)",
    shadow: "0 18px 28px -24px rgba(0,0,0,.8)", frost: false
  },
  ink: {
    bg: "linear-gradient(166deg,#ffffff,#f1f1f3)", ink: "#09090b", sub: "#52525b",
    line: "rgba(9,9,11,.12)", edge: "inset 0 0 0 1px rgba(9,9,11,.06)",
    shadow: "0 22px 34px -28px rgba(0,0,0,.85)", frost: false
  },
  frost: {
    bg: "color-mix(in srgb,#f4efe2 22%,transparent)", ink: "#f4f4f5", sub: "rgba(244,244,245,.6)",
    line: "rgba(255,255,255,.2)", edge: "inset 0 0 0 1px rgba(255,255,255,.18)",
    shadow: "0 20px 30px -24px rgba(0,0,0,.8)", frost: true
  }
};

FX({
  cat: "Badges & Chips", slug: "reel-badge", name: "Warm paper & saffron reel badge", seed: 705, count: 24,
  tags: "badge seal reel film count saffron warm paper pill thumb soren sato director 16mm",
  note: "A cream card, a saffron seal and two reel pills. Press a pill and the seal counts it: number, title, gauge and runtime all change, and the dashed ring turns a quarter step. The paper keeps the warm tone the piece came from; the disc follows the colour you pick.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-card">
    <span class="${v.c}-seal">
      <svg class="${v.c}-ring" viewBox="0 0 76 76" aria-hidden="true">
        <circle cx="38" cy="38" r="35" fill="none" stroke="currentColor" stroke-width="1" opacity=".4"/>
        <circle class="${v.c}-dash" cx="38" cy="38" r="30" fill="none" stroke="currentColor"
          stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7"/>
      </svg>
      <b data-num>01</b><span>reel</span>
    </span>
    <span class="${v.c}-k">Selected reels · 2026</span>
    <b class="${v.c}-title" data-title>Hikari, Passing</b>
    <span class="${v.c}-meta" data-meta>16mm · 12 min · colour</span>
    <span class="${v.c}-count"><b data-total>06</b> reels in the drawer</span>
  </div>
  <div class="${v.c}-pills">
    <button class="${v.c}-pill" type="button" data-i="0" aria-pressed="true">
      <span class="${v.c}-thumb" aria-hidden="true">${FILM_PILL(v.c + "-sp")}</span>
      <span class="${v.c}-pill-t">Hikari, Passing<small>reel 01 · 12 min</small></span>
    </button>
    <button class="${v.c}-pill" type="button" data-i="1" aria-pressed="false">
      <span class="${v.c}-thumb ${v.c}-thumb-b" aria-hidden="true">${FILM_PILL(v.c + "-sp")}</span>
      <span class="${v.c}-pill-t">Tungsten, 3 A.M.<small>reel 02 · 9 min</small></span>
    </button>
  </div>
</div>`,
  css: (v) => {
    const p = v.sh === "pill" ? "999px" : v.sh === "sharp" ? "3px" : v.sh === "squircle" ? "20px" : "12px";
    const card = v.sh === "pill" ? "22px" : p;
    const sc = SEALCARD[v.t];
    return `.${v.c}{width:100%;max-width:318px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-card{position:relative;padding:16px 16px 15px;border-radius:${card};
  background:${sc.bg};color:${sc.ink};
  box-shadow:${sc.edge},${sc.shadow};
  ${sc.frost ? "backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);" : ""}
  display:flex;flex-direction:column;gap:3px}
.${v.c}-card::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;
  border-radius:0 0 ${card} ${card};
  background:linear-gradient(90deg,#f5a623,rgba(245,166,35,.25));opacity:.85}
.${v.c}-seal{position:absolute;top:-17px;right:15px;width:74px;height:74px;border-radius:50%;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;
  background:var(--accent);color:var(--accent-ink);
  transform:rotate(-7deg);box-shadow:0 14px 26px -18px rgba(0,0,0,.85),0 0 0 1px rgba(245,166,35,.35);
  transition:transform 360ms ${OUT}}
.${v.c}-card:hover .${v.c}-seal{transform:rotate(-2deg)}
.${v.c}-ring{position:absolute;inset:7px;color:currentColor;opacity:.8;pointer-events:none}
.${v.c}-dash{transform-box:fill-box;transform-origin:center;transition:transform 520ms ${EZ(v)}}
.${v.c}-seal b{font-family:"Inter",system-ui,sans-serif;font-size:23px;font-weight:600;
  letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;text-indent:.02em}
.${v.c}-seal span{font-family:var(--mono,ui-monospace);font-size:6.5px;letter-spacing:.2em;
  text-transform:uppercase;opacity:.82;line-height:1;text-indent:.2em}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.16em;text-transform:uppercase;
  color:${sc.sub};max-width:60%}
.${v.c}-title{margin-top:12px;font-size:${v.sz === "lg" ? 18 : v.sz === "sm" ? 14 : 15.5}px;font-weight:600;
  letter-spacing:-.025em;line-height:1.15;max-width:calc(100% - 76px);
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:opacity 180ms linear}
.${v.c}-meta{font-size:10px;letter-spacing:.02em;color:${sc.sub};white-space:nowrap;overflow:hidden;
  text-overflow:ellipsis;transition:opacity 180ms linear}
.${v.c}-count{margin-top:11px;padding-top:9px;border-top:1px solid ${sc.line};
  font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.1em;text-transform:uppercase;color:${sc.sub}}
.${v.c}-count b{font-weight:700;color:${sc.ink};letter-spacing:.04em}
.${v.c}-pills{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.${v.c}-pill{display:inline-flex;align-items:center;gap:8px;max-width:100%;
  padding:5px 13px 5px 5px;border-radius:999px;border:1px solid transparent;
  background:#f6f4ef;color:#111111;cursor:pointer;touch-action:manipulation;
  box-shadow:0 12px 24px -22px rgba(0,0,0,.9);
  transition:transform ${DR(v)} ${EZ(v)},border-color ${DR(v)} linear,background ${DR(v)} linear}
.${v.c}-pill:hover{transform:translateX(-3px)}
.${v.c}-pill:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-pill[aria-pressed="true"]{border-color:#f5a623;background:#fffdf8}
.${v.c}-thumb{position:relative;flex:none;width:28px;height:28px;border-radius:50%;overflow:hidden;
  background:#0c0c0d;display:block}
.${v.c}-thumb-b{background:#171310}
.${v.c}-sp{position:absolute;inset:0;display:block;
  background:
    repeating-linear-gradient(0deg,rgba(245,166,35,.9) 0 2px,transparent 2px 6px) 0 0/3px 100% no-repeat,
    repeating-linear-gradient(0deg,rgba(245,166,35,.9) 0 2px,transparent 2px 6px) 100% 0/3px 100% no-repeat,
    radial-gradient(circle at 50% 50%,#f5a623 0 3px,transparent 3.4px),
    radial-gradient(circle at 50% 50%,#111111 0 9px,#0c0c0d 9.5px)}
.${v.c}-pill-t{display:flex;flex-direction:column;gap:1px;font-size:${v.sz === "lg" ? 12 : 10.5}px;
  font-weight:560;letter-spacing:-.01em;line-height:1.15;text-align:left;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-pill-t small{font-family:var(--mono,ui-monospace);font-size:7.5px;font-weight:400;
  letter-spacing:.08em;text-transform:uppercase;color:#6b6559}
@media (prefers-reduced-motion:reduce){
  .${v.c}-seal,.${v.c}-pill,.${v.c}-dash,.${v.c}-title,.${v.c}-meta{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var dash = box.querySelector(".${v.c}-dash");
var num = box.querySelector("[data-num]");
var title = box.querySelector("[data-title]");
var meta = box.querySelector("[data-meta]");
var pills = Array.prototype.slice.call(box.querySelectorAll(".${v.c}-pill"));
var DATA = [
  ["01","Hikari, Passing","16mm · 12 min · colour"],
  ["02","Tungsten, 3 A.M.","16mm · 9 min · push +1"]
];
var turn = 0;
function pick(i){
  var d = DATA[i] || DATA[0];
  if (num) num.textContent = d[0];
  if (title) title.textContent = d[1];
  if (meta) meta.textContent = d[2];
  turn += 1;
  if (dash) dash.style.transform = "rotate(" + (turn * 96 + 40) + "deg)";
  pills.forEach(function(p, k){
    p.setAttribute("aria-pressed", k === i ? "true" : "false");
  });
}
pills.forEach(function(p, k){
  p.addEventListener("click", function(e){
    e.preventDefault();
    e.stopPropagation();
    pick(k);
  });
});`,
  tw: (v) => `<div class="flex w-full max-w-[318px] flex-col gap-2">
  <div class="relative overflow-hidden rounded-[12px] bg-[linear-gradient(166deg,#f6f4ef,#eae5da)] p-4 pb-4 text-[#111] shadow-[0_22px_34px_-28px_rgba(0,0,0,.9)]">
    <span class="absolute -top-4 right-3.5 grid size-[76px] -rotate-[7deg] place-items-center rounded-full bg-[#1d4ed8] text-white shadow-[0_14px_26px_-18px_rgba(0,0,0,.85)]">
      <b class="text-[22px] font-semibold leading-none">01</b>
      <span class="mt-0.5 font-mono text-[7px] uppercase tracking-[.24em] opacity-80">reel</span>
    </span>
    <span class="block max-w-[60%] font-mono text-[8px] uppercase tracking-[.16em] text-[#6b6559]">Selected reels · 2026</span>
    <b class="mt-3 block max-w-[calc(100%-76px)] truncate text-[15.5px] font-semibold tracking-tight">Hikari, Passing</b>
    <span class="block truncate text-[10px] text-[#6b6559]">16mm · 12 min · colour</span>
    <span class="mt-3 block border-t border-black/10 pt-2 font-mono text-[8px] uppercase tracking-widest text-[#6b6559]"><b class="text-[#111]">06</b> reels in the drawer</span>
    <span class="absolute inset-x-0 bottom-0 h-[3px] bg-[linear-gradient(90deg,#f5a623,rgba(245,166,35,.25))]"></span>
  </div>
  <div class="flex flex-col items-end gap-1.5">
    <button class="inline-flex max-w-full items-center gap-2 rounded-full border border-[#f5a623] bg-[#fffdf8] py-1 pl-1 pr-3">
      <span class="size-7 rounded-full bg-[#0c0c0d] bg-[radial-gradient(circle_at_50%_50%,#111_0_9px,#0c0c0d_9.5px)] ring-1 ring-[#f5a623]/60"></span>
      <span class="text-[10.5px] font-medium">Hikari, Passing<small class="block font-mono text-[7.5px] uppercase tracking-widest text-[#6b6559]">reel 01 · 12 min</small></span>
    </button>
  </div>
</div>`
});

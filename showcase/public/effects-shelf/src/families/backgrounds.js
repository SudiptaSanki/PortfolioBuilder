import { F, R, EZ, DR } from "../core/engine.js";

/* ===================== BACKGROUNDS & MESHES =====================
   Ten full-bleed surfaces: mesh gradients, beam grids, dot and line
   matrices, grain, SVG waves and contours, perspective horizons.
   Each one is a self-contained panel with its own palette so it can
   drop straight into a hero or a section background.
   ============================================================ */

const BG_INK = "#17191f", BG_SURF = "#fffdf6", BG_LINE = "#e8dcc3", BG_MUTED = "#6b6355";

function bgBox(v, extra) {
  return "position:relative;width:100%;max-width:480px;aspect-ratio:16/10;overflow:hidden;isolation:isolate;" +
    "border:1px solid " + BG_LINE + ";border-radius:" + R(v) + ";background:" + BG_SURF + ";" +
    "font-family:\"Inter\",system-ui,sans-serif;" + (extra || "");
}
function bgCap(v, text) {
  return `<span class="${v.c}-cap">${text}</span>`;
}
function bgCapCss(v) {
  return `.${v.c}-cap{position:absolute;left:14px;bottom:12px;z-index:3;font-size:9px;font-weight:700;letter-spacing:.16em;
  text-transform:uppercase;color:${BG_MUTED};padding:4px 8px;border-radius:999px;background:rgba(255,253,246,.78);
  border:1px solid ${BG_LINE};backdrop-filter:blur(6px)}`;
}

/* 1 · mesh gradient blobs */
F({
  cat: "Backgrounds & Meshes", slug: "bg-mesh", name: "Mesh gradient blobs", seed: 121,
  note: "Four blurred colour blobs drift across the canvas on long, offset orbits, which reads as a soft mesh gradient.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-b ${v.c}-b1"></i><i class="${v.c}-b ${v.c}-b2"></i>
  <i class="${v.c}-b ${v.c}-b3"></i><i class="${v.c}-b ${v.c}-b4"></i>
  <span class="${v.c}-grain"></span>
  ${bgCap(v, "Mesh · 4 blobs")}
</div>`,
  css: (v) => `.${v.c}{${bgBox(v)};background:#0b0f16}
.${v.c}-b{position:absolute;width:70%;aspect-ratio:1/1;border-radius:50%;filter:blur(38px);opacity:.85}
.${v.c}-b1{left:-12%;top:-18%;background:var(--accent);animation:${v.c}-x1 ${DR(v) === ".34s" ? "18s" : "22s"} ease-in-out infinite alternate}
.${v.c}-b2{right:-16%;top:-8%;background:var(--accent-dark);animation:${v.c}-x2 26s ease-in-out infinite alternate}
.${v.c}-b3{left:8%;bottom:-24%;background:var(--accent-soft);animation:${v.c}-x3 30s ease-in-out infinite alternate}
.${v.c}-b4{right:6%;bottom:-30%;background:var(--accent-glow);animation:${v.c}-x4 20s ease-in-out infinite alternate}
@keyframes ${v.c}-x1{to{transform:translate3d(22%,14%,0) scale(1.18)}}
@keyframes ${v.c}-x2{to{transform:translate3d(-18%,22%,0) scale(1.1)}}
@keyframes ${v.c}-x3{to{transform:translate3d(16%,-18%,0) scale(1.22)}}
@keyframes ${v.c}-x4{to{transform:translate3d(-14%,-12%,0) scale(1.14)}}
.${v.c}-grain{position:absolute;inset:0;opacity:.16;mix-blend-mode:overlay;
  background-image:radial-gradient(rgba(255,255,255,.5) .5px,transparent .6px);background-size:3px 3px}
${bgCapCss(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-b{animation:none}}`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#0b0f16]">
  <div class="absolute -left-[12%] -top-[18%] aspect-square w-[70%] rounded-full bg-[#1d4ed8] opacity-85 blur-[38px]"></div>
  <div class="absolute -right-[16%] -top-[8%] aspect-square w-[70%] rounded-full bg-[#0b1220] opacity-85 blur-[38px]"></div>
  <div class="absolute bottom-[-24%] left-[8%] aspect-square w-[70%] rounded-full bg-[#cfe0ff] opacity-85 blur-[38px]"></div>
  <span class="absolute bottom-3 left-3.5 rounded-full border border-[#e8dcc3] bg-[#fffdf6]/80 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#6b6355]">Mesh · 4 blobs</span>
</div>`
});

/* 2 · beam grid */
F({
  cat: "Backgrounds & Meshes", slug: "bg-beams", name: "Beam grid backdrop", seed: 122,
  note: "Vertical light beams sweep behind a fine technical grid, fading out toward the edges.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-grid"></i>
  <span class="${v.c}-beams"><i></i><i></i><i></i><i></i><i></i></span>
  <i class="${v.c}-fade"></i>
  ${bgCap(v, "Beams · grid")}
</div>`,
  css: (v) => `.${v.c}{${bgBox(v)};background:#080b12}
.${v.c}-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),
  linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:34px 34px;
  mask-image:radial-gradient(ellipse at 50% 45%,#000 35%,transparent 78%);
  -webkit-mask-image:radial-gradient(ellipse at 50% 45%,#000 35%,transparent 78%)}
.${v.c}-beams{position:absolute;inset:-10% 0;display:flex;justify-content:space-around;align-items:stretch;filter:blur(1px)}
.${v.c}-beams i{width:8%;border-radius:999px;background:linear-gradient(to bottom,transparent,var(--accent),transparent);
  opacity:.55;transform:skewX(-8deg);animation:${v.c}-sway ${DR(v) === ".34s" ? "7s" : "9s"} ease-in-out infinite alternate}
.${v.c}-beams i:nth-child(2){animation-delay:-2s;width:14%;opacity:.4}
.${v.c}-beams i:nth-child(3){animation-delay:-4s;width:6%}
.${v.c}-beams i:nth-child(4){animation-delay:-1s;width:11%;opacity:.35}
.${v.c}-beams i:nth-child(5){animation-delay:-3s;width:5%;opacity:.6}
@keyframes ${v.c}-sway{to{transform:skewX(8deg) translateX(18px);opacity:.85}}
.${v.c}-fade{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 40%,rgba(8,11,18,.86) 100%)}
${bgCapCss(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-beams i{animation:none}}`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#080b12]">
  <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:34px_34px]"></div>
  <div class="absolute inset-y-0 left-[30%] w-[10%] -skew-x-6 rounded-full bg-gradient-to-b from-transparent via-[#1d4ed8] to-transparent opacity-50 blur-[1px]"></div>
  <div class="absolute inset-y-0 right-[28%] w-[7%] skew-x-6 rounded-full bg-gradient-to-b from-transparent via-[#1d4ed8] to-transparent opacity-40 blur-[1px]"></div>
  <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(8,11,18,0.86))]"></div>
  <span class="absolute bottom-3 left-3.5 rounded-full border border-[#e8dcc3] bg-[#fffdf6]/80 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#6b6355]">Beams · grid</span>
</div>`
});

/* 3 · dot matrix */
F({
  cat: "Backgrounds & Meshes", slug: "bg-dots", name: "Dot matrix field", seed: 123,
  note: "A regular dot matrix breathes in a slow radial wave, brightest under the pointer.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-dots"></i>
  <i class="${v.c}-glow"></i>
  ${bgCap(v, "Dots · matrix")}
</div>`,
  css: (v) => `.${v.c}{${bgBox(v)};background:#0a0d14}
.${v.c}-dots{position:absolute;inset:-20px;background-image:radial-gradient(var(--accent) 1.3px,transparent 1.6px);
  background-size:16px 16px;opacity:.55;animation:${v.c}-pulse ${DR(v) === ".34s" ? "4s" : "6s"} ease-in-out infinite}
@keyframes ${v.c}-pulse{0%,100%{opacity:.35;background-size:16px 16px}50%{opacity:.8;background-size:18px 18px}}
.${v.c}-glow{position:absolute;inset:0;background:radial-gradient(circle at 32% 34%,var(--accent-glow),transparent 55%)}
${bgCapCss(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-dots{animation:none}}`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#0a0d14]">
  <div class="absolute -inset-5 bg-[radial-gradient(#1d4ed8_1.3px,transparent_1.6px)] bg-[size:16px_16px] opacity-55"></div>
  <div class="absolute inset-0 bg-[radial-gradient(circle_at_32%_34%,rgba(29,78,216,0.35),transparent_55%)]"></div>
  <span class="absolute bottom-3 left-3.5 rounded-full border border-[#e8dcc3] bg-[#fffdf6]/80 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#6b6355]">Dots · matrix</span>
</div>`
});

/* 4 · line weave */
F({
  cat: "Backgrounds & Meshes", slug: "bg-lines", name: "Line weave backdrop", seed: 124,
  note: "Two crossing line families weave a moiré cloth that shifts as the panel resizes.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-l ${v.c}-l1"></i><i class="${v.c}-l ${v.c}-l2"></i><i class="${v.c}-l ${v.c}-l3"></i>
  ${bgCap(v, "Lines · weave")}
</div>`,
  css: (v) => `.${v.c}{${bgBox(v)};background:#07090f}
.${v.c}-l{position:absolute;inset:-40%;background-repeat:repeat;opacity:.5}
.${v.c}-l1{background-image:repeating-linear-gradient(45deg,var(--accent) 0 1px,transparent 1px 12px);
  animation:${v.c}-drift 18s linear infinite}
.${v.c}-l2{background-image:repeating-linear-gradient(-45deg,rgba(255,253,246,.35) 0 1px,transparent 1px 14px);
  animation:${v.c}-drift 24s linear infinite reverse}
.${v.c}-l3{background:radial-gradient(ellipse at 50% 50%,transparent 30%,#07090f 78%)}
@keyframes ${v.c}-drift{to{transform:translate3d(24px,24px,0)}}
${bgCapCss(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-l{animation:none}}`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#07090f]">
  <div class="absolute -inset-[40%] bg-[repeating-linear-gradient(45deg,#1d4ed8_0_1px,transparent_1px_12px)] opacity-50"></div>
  <div class="absolute -inset-[40%] bg-[repeating-linear-gradient(-45deg,rgba(255,253,246,0.35)_0_1px,transparent_1px_14px)] opacity-50"></div>
  <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#07090f_78%)]"></div>
  <span class="absolute bottom-3 left-3.5 rounded-full border border-[#e8dcc3] bg-[#fffdf6]/80 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#6b6355]">Lines · weave</span>
</div>`
});

/* 5 · spotlight mesh */
F({
  cat: "Backgrounds & Meshes", slug: "bg-spotlight", name: "Spotlight mesh", seed: 125,
  note: "Three independent spotlights wash a dark stage, each on its own slow sweep.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-s ${v.c}-s1"></i><i class="${v.c}-s ${v.c}-s2"></i><i class="${v.c}-s ${v.c}-s3"></i>
  ${bgCap(v, "Spotlight · mesh")}
</div>`,
  css: (v) => `.${v.c}{${bgBox(v)};background:#06080d}
.${v.c}-s{position:absolute;width:70%;aspect-ratio:1/1;border-radius:50%;filter:blur(26px);mix-blend-mode:screen;opacity:.75}
.${v.c}-s1{left:4%;top:8%;background:radial-gradient(circle,var(--accent),transparent 66%);animation:${v.c}-a 12s ease-in-out infinite alternate}
.${v.c}-s2{right:6%;top:18%;background:radial-gradient(circle,var(--accent-dark),transparent 66%);animation:${v.c}-b 15s ease-in-out infinite alternate}
.${v.c}-s3{left:26%;bottom:-14%;background:radial-gradient(circle,var(--accent-soft),transparent 66%);animation:${v.c}-c 10s ease-in-out infinite alternate}
@keyframes ${v.c}-a{to{transform:translate3d(16%,10%,0)}}
@keyframes ${v.c}-b{to{transform:translate3d(-14%,16%,0)}}
@keyframes ${v.c}-c{to{transform:translate3d(10%,-12%,0)}}
${bgCapCss(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-s{animation:none}}`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#06080d]">
  <div class="absolute left-[4%] top-[8%] aspect-square w-[70%] rounded-full bg-[radial-gradient(circle,#1d4ed8,transparent_66%)] opacity-75 blur-[26px]"></div>
  <div class="absolute right-[6%] top-[18%] aspect-square w-[60%] rounded-full bg-[radial-gradient(circle,#0b1220,transparent_66%)] opacity-75 blur-[26px]"></div>
  <span class="absolute bottom-3 left-3.5 rounded-full border border-[#e8dcc3] bg-[#fffdf6]/80 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#6b6355]">Spotlight · mesh</span>
</div>`
});

/* 6 · grain surface */
F({
  cat: "Backgrounds & Meshes", slug: "bg-grain", name: "Grain surface", seed: 126,
  note: "Turbulence grain over a warm wash: a printed-paper surface that never tiles visibly.",
  html: (v) => `<div class="${v.c}">
  <svg class="${v.c}-noise" aria-hidden="true" focusable="false"><filter id="${v.c}-n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#${v.c}-n)"/></svg>
  <i class="${v.c}-wash"></i>
  ${bgCap(v, "Grain · turbulence")}
</div>`,
  css: (v) => `.${v.c}{${bgBox(v)};background:linear-gradient(140deg,var(--accent-soft),${BG_SURF} 55%)}
.${v.c}-noise{position:absolute;inset:0;width:100%;height:100%;opacity:.22;mix-blend-mode:multiply}
.${v.c}-wash{position:absolute;inset:0;background:radial-gradient(ellipse at 70% 20%,var(--accent-glow),transparent 62%)}
${bgCapCss(v)}`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-br from-[#cfe0ff] to-[#fffdf6]">
  <div class="absolute inset-0 opacity-20 [background-image:radial-gradient(#17191f_0.6px,transparent_0.7px)] [background-size:3px_3px]"></div>
  <span class="absolute bottom-3 left-3.5 rounded-full border border-[#e8dcc3] bg-[#fffdf6]/80 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#6b6355]">Grain · turbulence</span>
</div>`
});

/* 7 · SVG waves */
F({
  cat: "Backgrounds & Meshes", slug: "bg-waves", name: "Layered wave backdrop", seed: 127,
  note: "Four wave paths slide at different speeds, each a step darker than the one behind it.",
  html: (v) => `<div class="${v.c}">
  <svg class="${v.c}-svg" viewBox="0 0 480 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path class="${v.c}-w ${v.c}-w1" d="M0 210 C 90 170 150 250 240 220 S 400 170 480 205 L480 300 L0 300 Z"/>
    <path class="${v.c}-w ${v.c}-w2" d="M0 240 C 100 205 160 275 250 245 S 410 205 480 240 L480 300 L0 300 Z"/>
    <path class="${v.c}-w ${v.c}-w3" d="M0 265 C 110 235 170 295 260 270 S 420 240 480 268 L480 300 L0 300 Z"/>
  </svg>
  ${bgCap(v, "Waves · layered")}
</div>`,
  css: (v) => `.${v.c}{${bgBox(v)};background:linear-gradient(to bottom,var(--accent-dark),var(--accent) 52%,var(--accent-soft))}
.${v.c}-svg{position:absolute;inset:0;width:100%;height:100%}
.${v.c}-w{animation:${v.c}-slide 12s ease-in-out infinite alternate}
.${v.c}-w1{fill:var(--accent-dark);opacity:.55;animation-duration:14s}
.${v.c}-w2{fill:${BG_SURF};opacity:.32;animation-duration:11s}
.${v.c}-w3{fill:${BG_SURF};opacity:.16;animation-duration:9s}
@keyframes ${v.c}-slide{to{transform:translate3d(-22px,-6px,0) scaleY(1.06)}}
${bgCapCss(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-w{animation:none}}`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-b from-[#0b1220] via-[#1d4ed8] to-[#cfe0ff]">
  <svg class="absolute inset-0 h-full w-full" viewBox="0 0 480 300" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 240 C 100 205 160 275 250 245 S 410 205 480 240 L480 300 L0 300 Z" fill="#fffdf6" opacity="0.32"/>
    <path d="M0 265 C 110 235 170 295 260 270 S 420 240 480 268 L480 300 L0 300 Z" fill="#fffdf6" opacity="0.16"/>
  </svg>
  <span class="absolute bottom-3 left-3.5 rounded-full border border-[#e8dcc3] bg-[#fffdf6]/80 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#6b6355]">Waves · layered</span>
</div>`
});

/* 8 · SVG contours */
F({
  cat: "Backgrounds & Meshes", slug: "bg-contours", name: "Contour map backdrop", seed: 128,
  note: "Nested contour rings read like a survey map, drawn once and slowly drifting apart.",
  html: (v) => `<div class="${v.c}">
  <svg class="${v.c}-svg" viewBox="0 0 480 300" aria-hidden="true" focusable="false">
    <g class="${v.c}-g">
      <ellipse cx="240" cy="150" rx="60" ry="44"/><ellipse cx="232" cy="156" rx="96" ry="70"/>
      <ellipse cx="248" cy="144" rx="132" ry="98"/><ellipse cx="238" cy="152" rx="170" ry="126"/>
      <ellipse cx="244" cy="148" rx="208" ry="154"/><ellipse cx="236" cy="154" rx="246" ry="182"/>
    </g>
  </svg>
  ${bgCap(v, "Contours · map")}
</div>`,
  css: (v) => `.${v.c}{${bgBox(v)};background:${BG_SURF}}
.${v.c}-svg{position:absolute;inset:0;width:100%;height:100%}
.${v.c}-g{fill:none;stroke:var(--accent);stroke-width:1.2;opacity:.55;animation:${v.c}-breathe 9s ease-in-out infinite alternate}
.${v.c}-g ellipse:nth-child(2n){stroke-dasharray:5 4;opacity:.7}
@keyframes ${v.c}-breathe{to{transform:scale(1.05);opacity:.3}}
${bgCapCss(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-g{animation:none}}`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <svg class="absolute inset-0 h-full w-full" viewBox="0 0 480 300" aria-hidden="true">
    <g fill="none" stroke="#1d4ed8" stroke-width="1.2" opacity="0.55">
      <ellipse cx="240" cy="150" rx="96" ry="70"/><ellipse cx="238" cy="152" rx="170" ry="126"/><ellipse cx="236" cy="154" rx="246" ry="182"/>
    </g>
  </svg>
  <span class="absolute bottom-3 left-3.5 rounded-full border border-[#e8dcc3] bg-[#fffdf6]/80 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#6b6355]">Contours · map</span>
</div>`
});

/* 9 · perspective horizon */
F({
  cat: "Backgrounds & Meshes", slug: "bg-horizon", name: "Perspective horizon", seed: 129,
  note: "A neon floor grid runs to a glowing horizon line, with a slow scan pulse on top.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-floor"></i>
  <i class="${v.c}-sun"></i>
  <b class="${v.c}-line"></b>
  ${bgCap(v, "Grid · horizon")}
</div>`,
  css: (v) => `.${v.c}{${bgBox(v)};background:linear-gradient(to bottom,#07060f 0%,#160b23 46%,#07060f 100%)}
.${v.c}-floor{position:absolute;left:-30%;right:-30%;bottom:-40%;height:78%;
  background-image:linear-gradient(var(--accent) 1px,transparent 1px),linear-gradient(90deg,var(--accent) 1px,transparent 1px);
  background-size:44px 32px;opacity:.5;transform:perspective(220px) rotateX(64deg);transform-origin:bottom center;
  animation:${v.c}-run 6s linear infinite}
@keyframes ${v.c}-run{to{background-position:0 32px,0 0}}
.${v.c}-sun{position:absolute;left:50%;top:44%;width:60%;aspect-ratio:1/0.6;transform:translate(-50%,-50%);
  background:radial-gradient(ellipse at 50% 100%,var(--accent),transparent 68%);opacity:.7;filter:blur(6px)}
.${v.c}-line{position:absolute;left:0;right:0;top:46%;height:2px;background:var(--accent);box-shadow:0 0 18px 2px var(--accent-glow)}
${bgCapCss(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-floor{animation:none}}`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-b from-[#07060f] via-[#160b23] to-[#07060f]">
  <div class="absolute -left-[30%] -right-[30%] bottom-[-40%] h-[78%] bg-[linear-gradient(#1d4ed8_1px,transparent_1px),linear-gradient(90deg,#1d4ed8_1px,transparent_1px)] bg-[size:44px_32px] opacity-50 [transform:perspective(220px)_rotateX(64deg)] [transform-origin:bottom_center]"></div>
  <div class="absolute left-0 right-0 top-[46%] h-0.5 bg-[#1d4ed8]"></div>
  <span class="absolute bottom-3 left-3.5 rounded-full border border-[#e8dcc3] bg-[#fffdf6]/80 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#6b6355]">Grid · horizon</span>
</div>`
});

/* 10 · floating blobs with mask */
F({
  cat: "Backgrounds & Meshes", slug: "bg-aurora", name: "Aurora wash backdrop", seed: 130,
  note: "A tall aurora wash with a soft top glow and vignette, built from layered conic gradients.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-sky"></i><i class="${v.c}-ribbon"></i><i class="${v.c}-vig"></i>
  ${bgCap(v, "Aurora · wash")}
</div>`,
  css: (v) => `.${v.c}{${bgBox(v)};background:#050810}
.${v.c}-sky{position:absolute;inset:0;background:
  conic-gradient(from 210deg at 20% 0%,transparent,var(--accent),transparent 45%),
  conic-gradient(from 30deg at 78% 8%,transparent,var(--accent-soft),transparent 40%);
  filter:blur(18px);opacity:.85;animation:${v.c}-turn 26s linear infinite}
.${v.c}-ribbon{position:absolute;inset:0;background:repeating-linear-gradient(96deg,rgba(255,255,255,.05) 0 2px,transparent 2px 9px);
  mask-image:linear-gradient(to bottom,#000,transparent 72%);-webkit-mask-image:linear-gradient(to bottom,#000,transparent 72%)}
.${v.c}-vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,transparent 45%,rgba(5,8,16,.9))}
@keyframes ${v.c}-turn{to{transform:rotate(8deg) scale(1.08)}}
${bgCapCss(v)}
@media (prefers-reduced-motion:reduce){.${v.c}-sky{animation:none}}`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#050810]">
  <div class="absolute inset-0 bg-[conic-gradient(from_210deg_at_20%_0%,transparent,#1d4ed8,transparent_45%)] opacity-85 blur-[18px]"></div>
  <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_45%,rgba(5,8,16,0.9))]"></div>
  <span class="absolute bottom-3 left-3.5 rounded-full border border-[#e8dcc3] bg-[#fffdf6]/80 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#6b6355]">Aurora · wash</span>
</div>`
});

import { R, EZ, DR, fill, F } from "../core/engine.js";

/* ===================== TIMELINES & HOW IT WORKS =====================
   Process pieces: a progress spine, a stepper, a drawn S-curve, an
   alternating rail, a tappable three-step and an arch. Every piece is
   a compact process block sized for a card, reads its copy from the
   family template, replays on hover, and respects reduced motion.
   ==================================================================== */

const HIW_INK = "#17191f", HIW_SURF = "#fffdf6", HIW_LINE = "#e8dcc3", HIW_MUTED = "#6b6355";

function hiwBox(v, extra) {
  var skin = v.bare
    ? "padding:0;border:0;background:none;box-shadow:none;max-width:min(100%,760px);"
    : "padding:16px 18px 17px;border:1px solid " + HIW_LINE + ";background:" + HIW_SURF +
      ";border-radius:" + R(v) + ";box-shadow:0 2px 6px rgba(23,25,31,.05);max-width:520px;";
  return "position:relative;width:100%;" + skin +
    "font-family:\"Inter\",system-ui,sans-serif;overflow:hidden;" + (extra || "");
}
/* Kicker line, or nothing when the piece is dropped in bare. */
function hiwKick(v) {
  return (v.bare ? "display:none;" : "display:block;") +
    "font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);margin:0 0 10px";
}
/* Motion-aware duration, same ladder as the text families. */
function HIWD(v, base) {
  var f = v.mo === "swift" ? 0.74 : v.mo === "spring" ? 1.18 : 1;
  return (Math.round(base * f * 100) / 100) + "s";
}

var HIW_STEPS = [
  { n: "01", t: "Brief", s: "Scope it", d: "What you are shipping, and who is reading it." },
  { n: "02", t: "Compose", s: "Seven slots", d: "Drop pieces into seven slots and theme them 60-30-10." },
  { n: "03", t: "Ship", s: "Deploy", d: "Copy the HTML, CSS or a React / Next.js component." },
  { n: "04", t: "Tune", s: "One palette", d: "Re-theme the whole page from a single 60-30-10 palette." }
];

/* 1 — Straight vertical timeline ------------------------------------- */
F({
  cat: "Timelines & How It Works", slug: "hiw-spine", name: "Vertical timeline spine", seed: 91, tall: true,
  note: "A glowing progress spine draws down the rail while the step cards settle in behind it.",
  html: (v) => {
    var rows = HIW_STEPS.map(function (s, i) {
      return `<li class="${v.c}-item">
      <span class="${v.c}-dot" style="animation-delay:${(0.18 + i * 0.24).toFixed(2)}s"></span>
      <div class="${v.c}-card"><b>${s.n}</b><div><strong>${s.t}</strong><span>${s.d}</span></div></div>
    </li>`;
    }).join("\n    ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">How it works</span>
  <ol class="${v.c}-list">
    ${rows}
  </ol>
</div>`;
  },
  css: (v) => `.${v.c}{${hiwBox(v)}}
.${v.c}-kick{${hiwKick(v)}}
.${v.c}-list{list-style:none;margin:0;padding:0 0 0 26px;position:relative}
.${v.c}-list::before{content:"";position:absolute;left:5px;top:7px;bottom:7px;width:2px;border-radius:2px;background:${HIW_LINE}}
.${v.c}-list::after{content:"";position:absolute;left:5px;top:7px;bottom:7px;width:2px;border-radius:2px;background:var(--accent);
  transform-origin:top center;transform:scaleY(0);animation:${v.c}-draw ${HIWD(v, 1.3)} ${EZ(v)} .1s forwards}
@keyframes ${v.c}-draw{to{transform:scaleY(1)}}
.${v.c}-item{position:relative;margin-bottom:9px}
.${v.c}-item:last-child{margin-bottom:0}
.${v.c}-dot{position:absolute;left:-26px;top:8px;width:11px;height:11px;margin-left:1px;border-radius:50%;
  background:${HIW_SURF};border:2px solid var(--accent);transform:scale(0);
  animation:${v.c}-pop .5s ${EZ(v)} both,${v.c}-halo 2.4s ease-out infinite}
@keyframes ${v.c}-pop{0%{transform:scale(0)}70%{transform:scale(1.18)}100%{transform:scale(1)}}
@keyframes ${v.c}-halo{0%{box-shadow:0 0 0 0 var(--accent-glow)}70%{box-shadow:0 0 0 7px transparent}100%{box-shadow:0 0 0 0 transparent}}
.${v.c}-card{display:flex;gap:9px;align-items:flex-start;border:1px solid ${HIW_LINE};background:${HIW_SURF};
  border-radius:${R(v)};padding:7px 9px 8px;opacity:0;transform:translateX(-6px);
  animation:${v.c}-in ${HIWD(v, .6)} ${EZ(v)} both}
.${v.c}-item:nth-child(1) .${v.c}-card{animation-delay:.14s}
.${v.c}-item:nth-child(2) .${v.c}-card{animation-delay:.38s}
.${v.c}-item:nth-child(3) .${v.c}-card{animation-delay:.62s}
@keyframes ${v.c}-in{to{opacity:1;transform:none}}
.${v.c}-card b{font-size:9px;font-weight:800;letter-spacing:.1em;color:var(--accent);line-height:1.7}
.${v.c}-card strong{display:block;font-size:11.5px;font-weight:700;letter-spacing:-.01em;color:${HIW_INK};line-height:1.3}
.${v.c}-card span{display:block;font-size:10px;color:${HIW_MUTED};line-height:1.42;margin-top:1px}
@media (prefers-reduced-motion:reduce){.${v.c}-list::after{transform:none;animation:none}
  .${v.c}-dot,.${v.c}-card{transform:none;opacity:1;animation:none}}
@media (max-width:420px){.${v.c}{padding:14px 15px 15px}.${v.c}-card span{font-size:9.5px}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}-list");
box.addEventListener("mouseenter", function(){
  box.style.animation = "none"; void box.offsetWidth; box.style.animation = "";
  box.querySelectorAll(".${v.c}-card").forEach(function(el){ el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
});`,
  tw: (v) => `<div class="relative w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-5 py-4 shadow-sm">
  <span class="mb-2.5 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">How it works</span>
  <ol class="relative list-none space-y-2 pl-6">
    <li class="relative"><span class="absolute -left-[22px] top-2 h-3 w-3 rounded-full border-2 border-[#1d4ed8] bg-[#fffdf6]"></span>
      <div class="flex gap-2.5 rounded-xl border border-[#e8dcc3] px-2.5 py-2"><b class="text-[9px] font-extrabold text-[#1d4ed8]">01</b><div><strong class="block text-[11.5px] text-[#17191f]">Brief</strong><span class="block text-[10px] text-[#6b6355]">What you are shipping, and who is reading it.</span></div></div></li>
    <li class="relative"><span class="absolute -left-[22px] top-2 h-3 w-3 rounded-full border-2 border-[#1d4ed8] bg-[#fffdf6]"></span>
      <div class="flex gap-2.5 rounded-xl border border-[#e8dcc3] px-2.5 py-2"><b class="text-[9px] font-extrabold text-[#1d4ed8]">02</b><div><strong class="block text-[11.5px] text-[#17191f]">Compose</strong><span class="block text-[10px] text-[#6b6355]">Drop pieces into seven slots and theme them 60-30-10.</span></div></div></li>
    <li class="relative"><span class="absolute -left-[22px] top-2 h-3 w-3 rounded-full border-2 border-[#1d4ed8] bg-[#fffdf6]"></span>
      <div class="flex gap-2.5 rounded-xl border border-[#e8dcc3] px-2.5 py-2"><b class="text-[9px] font-extrabold text-[#1d4ed8]">03</b><div><strong class="block text-[11.5px] text-[#17191f]">Ship</strong><span class="block text-[10px] text-[#6b6355]">Copy the HTML, CSS or a React / Next.js component.</span></div></div></li>
  </ol>
</div>`
});

/* 2 — Horizontal stepper --------------------------------------------- */
F({
  cat: "Timelines & How It Works", slug: "hiw-stepper", name: "Horizontal stepper flow", seed: 92, tall: true,
  note: "Three steps across a connector bar that fills left to right, each node lighting as it reaches it.",
  html: (v) => {
    var n = v.sz === "lg" ? 4 : 3;
    var steps = HIW_STEPS.slice(0, n).map(function (s, i) {
      return `<li${i === n - 1 ? ` class="${v.c}-on"` : ""}><span class="${v.c}-dot" style="animation-delay:${(0.2 + i * 0.3).toFixed(2)}s"></span>
      <b>${s.n}</b><strong>${s.t}</strong><span class="${v.c}-sub">${s.s}</span></li>`;
    }).join("\n    ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">How it works</span>
  <div class="${v.c}-track">
    <span class="${v.c}-rail" style="left:${(50 / n).toFixed(2)}%;right:${(50 / n).toFixed(2)}%" aria-hidden="true"><i></i></span>
    <ol class="${v.c}-steps">
    ${steps}
    </ol>
  </div>
</div>`;
  },
  css: (v) => `.${v.c}{${hiwBox(v)}}
.${v.c}-kick{${hiwKick(v)}}
.${v.c}-track{position:relative;padding-top:4px}
.${v.c}-rail{position:absolute;left:16.66%;right:16.66%;top:10px;height:2px;border-radius:2px;background:${HIW_LINE};overflow:hidden}
.${v.c}-rail i{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,var(--accent),var(--accent-dark));
  transform-origin:left center;transform:scaleX(0);animation:${v.c}-fill ${HIWD(v, 1.35)} ${EZ(v)} .12s forwards}
@keyframes ${v.c}-fill{to{transform:scaleX(1)}}
.${v.c}-steps{display:flex;margin:0;padding:0;list-style:none;position:relative}
.${v.c}-steps li{flex:1 1 0;display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px}
.${v.c}-dot{width:12px;height:12px;border-radius:50%;background:${HIW_SURF};border:2px solid ${HIW_LINE};position:relative;z-index:2;
  animation:${v.c}-dot 1.5s ${EZ(v)} both,m}
@keyframes ${v.c}-dot{0%,20%{border-color:${HIW_LINE};background:${HIW_SURF};box-shadow:none}
  45%,100%{border-color:var(--accent);background:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)}}
@keyframes ${v.c}-dotpulse{0%,100%{box-shadow:0 0 0 4px var(--accent-soft)}50%{box-shadow:0 0 0 7px transparent}}
.${v.c}-steps b{font-size:8.5px;font-weight:800;letter-spacing:.14em;color:var(--accent);margin-top:6px}
.${v.c}-steps strong{font-size:11px;font-weight:700;letter-spacing:-.01em;color:${HIW_INK};line-height:1.3}
.${v.c}-sub{font-size:9px;color:${HIW_MUTED};line-height:1.3}
.${v.c}-on strong{color:var(--accent)}
.${v.c}-on .${v.c}-dot::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:1.5px solid var(--accent);opacity:.5}
@media (prefers-reduced-motion:reduce){.${v.c}-rail i{transform:none;animation:none}
  .${v.c}-dot{animation:none;border-color:var(--accent);background:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
function again(){
  box.querySelectorAll(".${v.c}-rail i, .${v.c}-dot").forEach(function(el){
    el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
  });
}
box.addEventListener("mouseenter", again);
box.addEventListener("click", again);`,
  tw: (v) => `<div class="relative w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-5 py-4 shadow-sm">
  <span class="mb-3 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">How it works</span>
  <ol class="relative flex list-none items-start justify-between">
    <span class="absolute left-[16.6%] right-[16.6%] top-[7px] h-0.5 rounded bg-[#e8dcc3]"></span>
    <li class="flex flex-1 flex-col items-center gap-1 text-center"><span class="z-10 h-3 w-3 rounded-full border-2 border-[#1d4ed8] bg-[#1d4ed8]"></span><b class="text-[8.5px] font-extrabold tracking-[0.14em] text-[#1d4ed8]">01</b><strong class="text-[11px] font-bold text-[#17191f]">Brief</strong></li>
    <li class="flex flex-1 flex-col items-center gap-1 text-center"><span class="z-10 h-3 w-3 rounded-full border-2 border-[#1d4ed8] bg-[#1d4ed8]"></span><b class="text-[8.5px] font-extrabold tracking-[0.14em] text-[#1d4ed8]">02</b><strong class="text-[11px] font-bold text-[#17191f]">Compose</strong></li>
    <li class="flex flex-1 flex-col items-center gap-1 text-center"><span class="z-10 h-3 w-3 rounded-full border-2 border-[#1d4ed8] bg-[#1d4ed8]"></span><b class="text-[8.5px] font-extrabold tracking-[0.14em] text-[#1d4ed8]">03</b><strong class="text-[11px] font-bold text-[#17191f]">Ship</strong></li>
  </ol>
</div>`
});

/* 3 — S-curve SVG timeline ------------------------------------------- */
F({
  cat: "Timelines & How It Works", slug: "hiw-scurve", name: "S-curve SVG timeline", seed: 93, tall: true,
  note: "A bezier path draws itself across the panel and three milestones pop on as the line reaches them.",
  html: (v) => {
    var d = "M26 158 C104 158 104 96 160 96 S216 34 294 34";
    return `<div class="${v.c}">
  <span class="${v.c}-kick">How it works · winding</span>
  <div class="${v.c}-plot">
    <svg class="${v.c}-svg" viewBox="0 0 320 196" aria-hidden="true" focusable="false">
      <path class="${v.c}-track" d="${d}" pathLength="1" fill="none" stroke-width="2" stroke-linecap="round"/>
      <path class="${v.c}-path" d="${d}" pathLength="1" fill="none" stroke-width="2" stroke-linecap="round"/>
      <g class="${v.c}-g"><circle class="${v.c}-node" cx="26" cy="158" r="4.5" style="animation-delay:.05s"/>
        <text class="${v.c}-n" x="26" y="176" text-anchor="middle" style="animation-delay:.1s">01</text></g>
      <g class="${v.c}-g"><circle class="${v.c}-node" cx="160" cy="96" r="4.5" style="animation-delay:.62s"/>
        <text class="${v.c}-n" x="160" y="114" text-anchor="middle" style="animation-delay:.68s">02</text></g>
      <g class="${v.c}-g"><circle class="${v.c}-node ${v.c}-last" cx="294" cy="34" r="4.5" style="animation-delay:1.2s"/>
        <text class="${v.c}-n" x="294" y="52" text-anchor="middle" style="animation-delay:1.26s">03</text></g>
      <text class="${v.c}-lab" x="26" y="146">Brief</text>
      <text class="${v.c}-lab" x="160" y="82" text-anchor="middle">Compose</text>
      <text class="${v.c}-lab" x="294" y="20" text-anchor="middle">Ship</text>
    </svg>
  </div>
</div>`;
  },
  css: (v) => `.${v.c}{${hiwBox(v)}}
.${v.c}-kick{${hiwKick(v)}}
.${v.c}-plot{position:relative}
.${v.c}-svg{display:block;width:100%;height:auto;overflow:visible}
.${v.c}-track{stroke:${HIW_LINE};stroke-dasharray:1;stroke-dashoffset:0}
.${v.c}-path{stroke:var(--accent);stroke-dasharray:1;stroke-dashoffset:1;
  filter:drop-shadow(0 0 6px var(--accent-glow));
  animation:${v.c}-dash ${HIWD(v, 1.5)} ${EZ(v)} .1s forwards}
@keyframes ${v.c}-dash{to{stroke-dashoffset:0}}
.${v.c}-g{opacity:0;animation:${v.c}-on .1s linear both}
@keyframes ${v.c}-on{to{opacity:1}}
.${v.c}-node{fill:${HIW_SURF};stroke:var(--accent);stroke-width:2;transform-box:fill-box;transform-origin:center;
  transform:scale(0);animation:${v.c}-node .54s ${EZ(v)} both}
@keyframes ${v.c}-node{0%{transform:scale(0)}70%{transform:scale(1.3)}100%{transform:scale(1)}}
.${v.c}-last{fill:var(--accent);animation:${v.c}-node .54s ${EZ(v)} both,${v.c}-beat 2.2s ease-in-out infinite}
@keyframes ${v.c}-beat{0%,100%{stroke-width:2}50%{stroke-width:5}}
.${v.c}-n{fill:var(--accent);font-family:"Inter",system-ui,sans-serif;font-size:8.5px;font-weight:800;letter-spacing:.12em;
  opacity:0;animation:${v.c}-fade .4s ${EZ(v)} both}
@keyframes ${v.c}-fade{to{opacity:1}}
.${v.c}-lab{fill:${HIW_INK};font-family:"Inter",system-ui,sans-serif;font-size:11px;font-weight:700;letter-spacing:-.01em}
@media (prefers-reduced-motion:reduce){.${v.c}-path{stroke-dashoffset:0;animation:none;filter:none}
  .${v.c}-node,.${v.c}-last,.${v.c}-n,.${v.c}-g{transform:none;opacity:1;animation:none}}
@media (max-width:420px){.${v.c}-lab{font-size:12px}.${v.c}-n{font-size:10px}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
function again(){
  box.querySelectorAll(".${v.c}-path, .${v.c}-node, .${v.c}-n, .${v.c}-g").forEach(function(el){
    el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
  });
}
box.addEventListener("mouseenter", again);
box.addEventListener("click", again);`,
  tw: (v) => `<div class="relative w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-5 py-4 shadow-sm">
  <span class="mb-2 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">How it works · winding</span>
  <svg class="block w-full" viewBox="0 0 320 196" fill="none" aria-hidden="true">
    <path d="M26 158 C104 158 104 96 160 96 S216 34 294 34" stroke="#e8dcc3" stroke-width="2" stroke-linecap="round"/>
    <path d="M26 158 C104 158 104 96 160 96 S216 34 294 34" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/>
    <circle cx="26" cy="158" r="4.5" fill="#fffdf6" stroke="#1d4ed8" stroke-width="2"/>
    <circle cx="160" cy="96" r="4.5" fill="#fffdf6" stroke="#1d4ed8" stroke-width="2"/>
    <circle cx="294" cy="34" r="4.5" fill="#1d4ed8" stroke="#1d4ed8" stroke-width="2"/>
    <text x="6" y="52" fill="#17191f" font-size="11" font-weight="700">Brief</text>
    <text x="160" y="130" fill="#17191f" font-size="11" font-weight="700" text-anchor="middle">Compose</text>
    <text x="314" y="22" fill="#17191f" font-size="11" font-weight="700" text-anchor="end">Ship</text>
  </svg>
</div>`
});

/* 4 — Alternating split timeline ------------------------------------- */
F({
  cat: "Timelines & How It Works", slug: "hiw-alternate", name: "Alternating split timeline", seed: 94, tall: true,
  note: "Milestones alternate either side of a central rail, each card sliding in from its own edge.",
  html: (v) => {
    var rows = HIW_STEPS.map(function (s, i) {
      var side = i % 2 === 0 ? "l" : "r";
      return `<div class="${v.c}-row ${v.c}-${side}" style="animation-delay:${(0.12 + i * 0.2).toFixed(2)}s">
      <span class="${v.c}-dot" style="animation-delay:${(0.16 + i * 0.2).toFixed(2)}s"></span>
      <div class="${v.c}-card"><b>${s.n}</b><strong>${s.t}</strong><span>${s.d}</span></div>
    </div>`;
    }).join("\n    ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">How it works · rail</span>
  <div class="${v.c}-rail">
    <i class="${v.c}-spine" aria-hidden="true"></i>
    ${rows}
  </div>
</div>`;
  },
  css: (v) => `.${v.c}{${hiwBox(v)}}
.${v.c}-kick{${hiwKick(v)}}
.${v.c}-rail{position:relative;padding:2px 0}
.${v.c}-spine{position:absolute;left:50%;top:4px;bottom:4px;width:2px;margin-left:-1px;border-radius:2px;background:${HIW_LINE}}
.${v.c}-spine::after{content:"";position:absolute;left:0;right:0;top:0;bottom:0;border-radius:2px;background:var(--accent);
  transform-origin:top center;transform:scaleY(0);animation:${v.c}-draw ${HIWD(v, 1.25)} ${EZ(v)} .1s forwards}
@keyframes ${v.c}-draw{to{transform:scaleY(1)}}
.${v.c}-row{position:relative;display:flex;align-items:center;min-height:34px;margin-bottom:6px;opacity:0;animation:${v.c}-in ${HIWD(v, .58)} ${EZ(v)} both}
.${v.c}-row:last-child{margin-bottom:0}
.${v.c}-l{justify-content:flex-start;transform:translateX(-10px)}
.${v.c}-r{justify-content:flex-end;transform:translateX(10px)}
.${v.c}-l.${v.c}-row{--from:-10px}
@keyframes ${v.c}-in{to{opacity:1;transform:none}}
.${v.c}-row.${v.c}-l{animation-name:${v.c}-inl}
.${v.c}-row.${v.c}-r{animation-name:${v.c}-inr}
@keyframes ${v.c}-inl{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:none}}
@keyframes ${v.c}-inr{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}
.${v.c}-dot{position:absolute;left:50%;top:11px;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;
  background:${HIW_SURF};border:2px solid var(--accent);transform:scale(0);z-index:2;
  animation:${v.c}-pop .46s ${EZ(v)} both}
@keyframes ${v.c}-pop{0%{transform:scale(0)}70%{transform:scale(1.25)}100%{transform:scale(1)}}
.${v.c}-card{width:calc(50% - 16px);border:1px solid ${HIW_LINE};background:${HIW_SURF};border-radius:${R(v)};
  padding:5px 7px 6px}
.${v.c}-l .${v.c}-card{text-align:right}
.${v.c}-card b{display:block;font-size:8.5px;font-weight:800;letter-spacing:.12em;color:var(--accent)}
.${v.c}-card strong{display:block;font-size:11px;font-weight:700;letter-spacing:-.01em;color:${HIW_INK};line-height:1.3}
.${v.c}-card span{display:block;font-size:9px;color:${HIW_MUTED};line-height:1.35;margin-top:1px}
@media (prefers-reduced-motion:reduce){.${v.c}-spine::after{transform:none;animation:none}
  .${v.c}-row,.${v.c}-dot{opacity:1;transform:none;animation:none}}
@media (max-width:420px){.${v.c}-card span{font-size:9px}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}-rail");
box.addEventListener("mouseenter", function(){
  box.querySelectorAll(".${v.c}-row, .${v.c}-dot").forEach(function(el){
    el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
  });
});`,
  tw: (v) => `<div class="relative w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-5 py-4 shadow-sm">
  <span class="mb-2.5 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">How it works · rail</span>
  <div class="relative space-y-2">
    <span class="absolute left-1/2 top-1 bottom-1 w-0.5 -translate-x-1/2 bg-[#e8dcc3]"></span>
    <div class="relative flex"><div class="w-[46%] rounded-xl border border-[#e8dcc3] px-2 py-1.5 text-right"><b class="block text-[8.5px] font-extrabold tracking-[0.12em] text-[#1d4ed8]">01</b><strong class="block text-[11px] text-[#17191f]">Brief</strong><span class="block text-[9.5px] text-[#6b6355]">What you are shipping.</span></div></div>
    <div class="relative flex justify-end"><div class="w-[46%] rounded-xl border border-[#e8dcc3] px-2 py-1.5"><b class="block text-[8.5px] font-extrabold tracking-[0.12em] text-[#1d4ed8]">02</b><strong class="block text-[11px] text-[#17191f]">Compose</strong><span class="block text-[9.5px] text-[#6b6355]">Seven slots, one palette.</span></div></div>
    <div class="relative flex"><div class="w-[46%] rounded-xl border border-[#e8dcc3] px-2 py-1.5 text-right"><b class="block text-[8.5px] font-extrabold tracking-[0.12em] text-[#1d4ed8]">03</b><strong class="block text-[11px] text-[#17191f]">Ship</strong><span class="block text-[9.5px] text-[#6b6355]">Copy HTML or a component.</span></div></div>
  </div>
</div>`
});

/* 5 — Interactive clickable how-it-works ------------------------------ */
F({
  cat: "Timelines & How It Works", slug: "hiw-click", name: "Clickable how-it-works", seed: 95, tall: true,
  note: "Three step pills steer a connector and swap the detail panel. The reader picks the step.",
  html: (v) => {
    var pills = HIW_STEPS.map(function (s, i) {
      return `<button type="button" class="${v.c}-pill${i === 0 ? " is-on" : ""}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" data-i="${i}"><b>${s.n}</b><span>${s.t}</span></button>`;
    }).join("\n    ");
    var panels = HIW_STEPS.map(function (s, i) {
      return `<div class="${v.c}-panel${i === 0 ? " is-on" : ""}" role="tabpanel"><strong>${s.t}</strong><span>${s.d}</span></div>`;
    }).join("\n    ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">How it works · tap a step</span>
  <div class="${v.c}-pills" role="tablist" aria-label="Steps">
    ${pills}
  </div>
  <div class="${v.c}-track"><i class="${v.c}-fill" aria-hidden="true"></i></div>
  <div class="${v.c}-panels">
    ${panels}
  </div>
</div>`;
  },
  css: (v) => `.${v.c}{${hiwBox(v)}}
.${v.c}-kick{${hiwKick(v)}}
.${v.c}-pills{display:flex;gap:5px}
.${v.c}-pill{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;
  border:1px solid ${HIW_LINE};background:${HIW_SURF};border-radius:${R(v)};padding:6px 4px 7px;cursor:pointer;
  font-family:inherit;color:${HIW_INK};transition:background .24s,border-color .24s,color .24s,transform .24s,box-shadow .24s}
.${v.c}-pill b{font-size:8.5px;font-weight:800;letter-spacing:.12em;color:var(--accent);transition:color .24s}
.${v.c}-pill span{font-size:10.5px;font-weight:700;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.${v.c}-pill:hover{transform:translateY(-1px);border-color:var(--accent)}
.${v.c}-pill.is-on{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);box-shadow:0 6px 16px -8px var(--accent-glow)}
.${v.c}-pill.is-on b{color:var(--accent-ink);opacity:.72}
.${v.c}-pill:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-track{height:2px;border-radius:2px;background:${HIW_LINE};margin:8px 0 9px;overflow:hidden}
.${v.c}-fill{display:block;height:100%;border-radius:2px;background:var(--accent);transform-origin:left center;
  transform:scaleX(.3333);transition:transform .42s ${EZ(v)};animation:${v.c}-in ${HIWD(v, .7)} ${EZ(v)} both}
@keyframes ${v.c}-in{from{opacity:0}to{opacity:1}}
.${v.c}-panels{position:relative;min-height:56px}
.${v.c}-panel{position:absolute;inset:0;border:1px solid ${HIW_LINE};background:${HIW_SURF};border-radius:${R(v)};
  padding:8px 10px;opacity:0;transform:translateY(4px);pointer-events:none;transition:opacity .28s,transform .28s}
.${v.c}-panel.is-on{opacity:1;transform:none;pointer-events:auto}
.${v.c}-panel strong{display:block;font-size:11.5px;font-weight:700;letter-spacing:-.01em;color:${HIW_INK};margin-bottom:2px}
.${v.c}-panel span{display:block;font-size:10px;line-height:1.45;color:${HIW_MUTED}}
@media (prefers-reduced-motion:reduce){.${v.c}-pill,.${v.c}-fill,.${v.c}-panel{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var pills = box.querySelectorAll(".${v.c}-pill");
var panels = box.querySelectorAll(".${v.c}-panel");
var fill = box.querySelector(".${v.c}-fill");
pills.forEach(function(p, i){
  p.addEventListener("click", function(e){
    e.preventDefault(); e.stopPropagation();
    pills.forEach(function(q){ q.classList.remove("is-on"); q.setAttribute("aria-selected", "false"); });
    panels.forEach(function(q){ q.classList.remove("is-on"); });
    p.classList.add("is-on"); p.setAttribute("aria-selected", "true");
    if(panels[i]) panels[i].classList.add("is-on");
    if(fill) fill.style.transform = "scaleX(" + (((i + 1) / pills.length).toFixed(4)) + ")";
  });
  p.addEventListener("mouseenter", function(){ if(fill) fill.style.transform = "scaleX(" + (((i + 1) / pills.length).toFixed(4)) + ")"; });
});`,
  tw: (v) => `<div class="relative w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-5 py-4 shadow-sm">
  <span class="mb-2.5 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">How it works · tap a step</span>
  <div class="flex gap-1.5" role="tablist">
    <button type="button" class="flex-1 rounded-xl bg-[#1d4ed8] px-1 py-1.5 text-[#fffdf6]" role="tab" aria-selected="true"><b class="block text-[8.5px] font-extrabold opacity-70">01</b><span class="block text-[10.5px] font-bold">Brief</span></button>
    <button type="button" class="flex-1 rounded-xl border border-[#e8dcc3] px-1 py-1.5 text-[#17191f]" role="tab" aria-selected="false"><b class="block text-[8.5px] font-extrabold text-[#1d4ed8]">02</b><span class="block text-[10.5px] font-bold">Compose</span></button>
    <button type="button" class="flex-1 rounded-xl border border-[#e8dcc3] px-1 py-1.5 text-[#17191f]" role="tab" aria-selected="false"><b class="block text-[8.5px] font-extrabold text-[#1d4ed8]">03</b><span class="block text-[10.5px] font-bold">Ship</span></button>
  </div>
  <div class="my-2 h-0.5 rounded bg-[#e8dcc3]"><span class="block h-0.5 w-1/3 rounded bg-[#1d4ed8]"></span></div>
  <div class="rounded-xl border border-[#e8dcc3] px-2.5 py-2"><strong class="block text-[11.5px] text-[#17191f]">Brief</strong><span class="block text-[10px] text-[#6b6355]">What you are shipping, and who is reading it.</span></div>
</div>`
});

/* 6 — Arch / arc timeline -------------------------------------------- */
F({
  cat: "Timelines & How It Works", slug: "hiw-arch", name: "Arch timeline", seed: 96, tall: true,
  note: "An arc draws from one side to the other, milestones blooming along it and a halo on the live one.",
  html: (v) => {
    var d = "M26 146 A 134 134 0 0 1 294 146";
    return `<div class="${v.c}">
  <span class="${v.c}-kick">How it works · arch</span>
  <div class="${v.c}-plot">
    <svg class="${v.c}-svg" viewBox="0 0 320 170" aria-hidden="true" focusable="false">
      <path class="${v.c}-track" d="${d}" pathLength="1" fill="none" stroke-width="2" stroke-linecap="round"/>
      <path class="${v.c}-path" d="${d}" pathLength="1" fill="none" stroke-width="2" stroke-linecap="round"/>
      <circle class="${v.c}-cap" cx="26" cy="146" r="2.5"/>
      <circle class="${v.c}-cap" cx="294" cy="146" r="2.5"/>
      <circle class="${v.c}-halo" cx="254.8" cy="51.2" r="9"/>
      <circle class="${v.c}-node" cx="65.2" cy="51.2" r="4.5" style="animation-delay:.55s"/>
      <circle class="${v.c}-node" cx="160" cy="12" r="4.5" style="animation-delay:1s"/>
      <circle class="${v.c}-node ${v.c}-last" cx="254.8" cy="51.2" r="4.5" style="animation-delay:1.45s"/>
      <text class="${v.c}-lab" x="92" y="74" text-anchor="middle">Brief</text>
      <text class="${v.c}-lab" x="160" y="33" text-anchor="middle">Compose</text>
      <text class="${v.c}-lab" x="228" y="74" text-anchor="middle">Ship</text>
    </svg>
  </div>
</div>`;
  },
  css: (v) => `.${v.c}{${hiwBox(v)}}
.${v.c}-kick{${hiwKick(v)}}
.${v.c}-plot{position:relative}
.${v.c}-svg{display:block;width:100%;height:auto;overflow:visible}
.${v.c}-track{stroke:${HIW_LINE}}
.${v.c}-path{stroke:var(--accent);stroke-dasharray:1;stroke-dashoffset:1;filter:drop-shadow(0 0 6px var(--accent-glow));
  animation:${v.c}-dash ${HIWD(v, 1.5)} ${EZ(v)} .1s forwards}
@keyframes ${v.c}-dash{to{stroke-dashoffset:0}}
.${v.c}-node{fill:${HIW_SURF};stroke:var(--accent);stroke-width:2;transform-box:fill-box;transform-origin:center;transform:scale(0);
  animation:${v.c}-node .5s ${EZ(v)} both}
@keyframes ${v.c}-node{0%{transform:scale(0)}70%{transform:scale(1.28)}100%{transform:scale(1)}}
.${v.c}-last{fill:var(--accent)}
.${v.c}-cap{fill:${HIW_SURF};stroke:var(--accent);stroke-width:2;transform-box:fill-box;transform-origin:center;
  animation:${v.c}-node .4s ${EZ(v)} both}
.${v.c}-halo{fill:var(--accent-glow);stroke:none;transform-box:fill-box;transform-origin:center;opacity:0;
  animation:${v.c}-halo 2.4s ease-out 1.1s infinite}
@keyframes ${v.c}-halo{0%{opacity:.55;transform:scale(.6)}70%{opacity:0;transform:scale(1.9)}100%{opacity:0;transform:scale(1.9)}}
.${v.c}-lab{fill:${HIW_INK};font-family:"Inter",system-ui,sans-serif;font-size:11px;font-weight:700;letter-spacing:-.01em}
@media (prefers-reduced-motion:reduce){.${v.c}-path{stroke-dashoffset:0;animation:none;filter:none}
  .${v.c}-node{transform:none;animation:none}.${v.c}-halo{display:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
function again(){
  box.querySelectorAll(".${v.c}-path, .${v.c}-node").forEach(function(el){
    el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
  });
}
box.addEventListener("mouseenter", again);
box.addEventListener("click", again);`,
  tw: (v) => `<div class="relative w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-5 py-4 shadow-sm">
  <span class="mb-2 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">How it works · arch</span>
  <svg class="block w-full" viewBox="0 0 320 170" fill="none" aria-hidden="true">
    <path d="M26 146 A 134 134 0 0 1 294 146" stroke="#e8dcc3" stroke-width="2" stroke-linecap="round"/>
    <path d="M26 146 A 134 134 0 0 1 294 146" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/>
    <circle cx="65.2" cy="51.2" r="4.5" fill="#fffdf6" stroke="#1d4ed8" stroke-width="2"/>
    <circle cx="160" cy="12" r="4.5" fill="#fffdf6" stroke="#1d4ed8" stroke-width="2"/>
    <circle cx="254.8" cy="51.2" r="4.5" fill="#1d4ed8" stroke="#1d4ed8" stroke-width="2"/>
    <text x="65.2" y="72" fill="#17191f" font-size="11" font-weight="700" text-anchor="middle">Brief</text>
    <text x="160" y="35" fill="#17191f" font-size="11" font-weight="700" text-anchor="middle">Compose</text>
    <text x="254.8" y="72" fill="#17191f" font-size="11" font-weight="700" text-anchor="middle">Ship</text>
  </svg>
</div>`
});

/* ====================================================================
   Process layouts, round two — chevrons, dot rails, numbered cards and
   a dated milestone list. Same box, same copy source.
   ==================================================================== */

/* 7 — chevron process */
F({
  cat: "Timelines & How It Works", slug: "hiw-chevron", name: "Chevron process flow", seed: 97, tall: true,
  note: "Four chevrons interlock into one arrow-shaped flow, each lighting as the line advances.",
  html: (v) => {
    var labels = ["Brief", "Build", "Test", "Ship"];
    var cells = labels.map(function (l, i) {
      return `<li class="${i === 0 ? "is-on" : ""}" style="animation-delay:${(0.15 + i * 0.16).toFixed(2)}s"><b>${"0" + (i + 1)}</b><span>${l}</span></li>`;
    }).join("\n    ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Process · chevrons</span>
  <ol class="${v.c}-flow">
    ${cells}
  </ol>
</div>`;
  },
  css: (v) => `.${v.c}{${hiwBox(v)}}
.${v.c}-kick{${hiwKick(v)}}
.${v.c}-flow{display:flex;list-style:none;margin:0;padding:0}
.${v.c}-flow li{position:relative;flex:1 1 0;display:flex;flex-direction:column;justify-content:center;gap:1px;
  padding:9px 20px 9px 18px;background:#f7efdd;border:1px solid ${HIW_LINE};border-left:0;
  clip-path:polygon(0 0,calc(100% - 9px) 0,100% 50%,calc(100% - 9px) 100%,0 100%,9px 50%);
  opacity:0;animation:${v.c}-in ${DR(v) === ".2s" ? ".4s" : ".62s"} ${EZ(v)} both}
.${v.c}-flow li:first-child{padding-left:14px;clip-path:polygon(0 0,calc(100% - 9px) 0,100% 50%,calc(100% - 9px) 100%,0 100%);border-left:1px solid ${HIW_LINE}}
@keyframes ${v.c}-in{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
.${v.c}-flow li.is-on{background:var(--accent)}
.${v.c}-flow li.is-on b,.${v.c}-flow li.is-on span{color:var(--accent-ink)}
.${v.c}-flow li:nth-child(3).is-on{background:var(--accent-dark)}
.${v.c}-flow b{font-size:8px;font-weight:800;letter-spacing:.14em;color:var(--accent)}
.${v.c}-flow span{font-size:10px;font-weight:700;letter-spacing:-.01em;color:${HIW_INK};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (prefers-reduced-motion:reduce){.${v.c}-flow li{opacity:1;animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}-flow");
var items = box.querySelectorAll("li");
var i = 0;
function step() {
  items.forEach(function (el, k) { el.classList.toggle("is-on", k <= i); });
  i = (i + 1) % (items.length + 2);
}
step();
var timer = window.setInterval(step, 1200);
box.addEventListener("mouseenter", step);`,
  tw: (v) => `<div class="relative w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <span class="mb-2.5 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">Process · chevrons</span>
  <ol class="flex list-none p-0">
    <li class="flex-1 bg-[#1d4ed8] px-2 py-2 text-[#fffdf6]"><b class="block text-[8px] font-extrabold tracking-[0.14em] opacity-70">01</b><span class="text-[10.5px] font-bold">Brief</span></li>
    <li class="flex-1 border-y border-r border-[#e8dcc3] bg-[#f7efdd] px-2 py-2"><b class="block text-[8px] font-extrabold tracking-[0.14em] text-[#1d4ed8]">02</b><span class="text-[10.5px] font-bold text-[#17191f]">Compose</span></li>
    <li class="flex-1 border-y border-r border-[#e8dcc3] bg-[#f7efdd] px-2 py-2"><b class="block text-[8px] font-extrabold tracking-[0.14em] text-[#1d4ed8]">03</b><span class="text-[10.5px] font-bold text-[#17191f]">Review</span></li>
    <li class="flex-1 border-y border-r border-[#e8dcc3] bg-[#f7efdd] px-2 py-2"><b class="block text-[8px] font-extrabold tracking-[0.14em] text-[#1d4ed8]">04</b><span class="text-[10.5px] font-bold text-[#17191f]">Ship</span></li>
  </ol>
</div>`
});

/* 8 — dot rail */
F({
  cat: "Timelines & How It Works", slug: "hiw-dotrail", name: "Dot rail timeline", seed: 98, tall: true,
  note: "A single rail of dots with the live one enlarged and labelled; the rest wait as markers.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-kick">Rail · dots</span>
  <div class="${v.c}-rail">
    <i class="${v.c}-line"><b></b></i>
    <span class="${v.c}-d" style="left:0%"></span>
    <span class="${v.c}-d" style="left:33.3%"></span>
    <span class="${v.c}-d is-on" style="left:66.6%"></span>
    <span class="${v.c}-d" style="left:100%"></span>
    <span class="${v.c}-tag" style="left:66.6%"><b>Review</b><em>step 3 of 4</em></span>
  </div>
  <div class="${v.c}-lbl"><span>Brief</span><span>Compose</span><span>Review</span><span>Ship</span></div>
</div>`,
  css: (v) => `.${v.c}{${hiwBox(v)};padding-bottom:22px}
.${v.c}-kick{${hiwKick(v)}}
.${v.c}-rail{position:relative;height:34px;margin:12px 8px 0}
.${v.c}-line{position:absolute;left:0;right:0;top:9px;height:2px;border-radius:2px;background:${HIW_LINE};display:block}
.${v.c}-line b{display:block;height:100%;width:66.6%;border-radius:2px;background:var(--accent);transform-origin:left;
  animation:${v.c}-fill ${DR(v) === ".2s" ? ".7s" : "1.1s"} ${EZ(v)} .15s both}
@keyframes ${v.c}-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.${v.c}-d{position:absolute;top:4px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:${HIW_SURF};
  border:2px solid var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.${v.c}-d.is-on{width:16px;height:16px;top:2px;margin-left:-8px;background:var(--accent);
  box-shadow:0 0 0 5px var(--accent-soft),0 0 18px var(--accent-glow)}
.${v.c}-tag{position:absolute;top:-12px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:0;
  padding:3px 8px;background:${HIW_INK};border-radius:7px;white-space:nowrap}
.${v.c}-tag b{font-size:9.5px;font-weight:700;color:${HIW_SURF}}
.${v.c}-tag em{font-style:normal;font-size:8px;color:${HIW_SURF};opacity:.6}
.${v.c}-lbl{display:flex;justify-content:space-between;margin:22px 0 0;padding:0 2px;font-size:9px;font-weight:700;
  letter-spacing:.06em;text-transform:uppercase;color:${HIW_MUTED}}
.${v.c}-lbl span{width:25%;text-align:center}
.${v.c}-lbl span:first-child{text-align:left}
.${v.c}-lbl span:last-child{text-align:right}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("mouseenter", function () {
  var f = box.querySelector(".${v.c}-line b"); if (!f) return;
  f.style.animation = "none"; void f.offsetWidth; f.style.animation = "";
});`,
  tw: (v) => `<div class="relative w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 pb-5 shadow-sm">
  <span class="mb-2.5 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">Rail · dots</span>
  <div class="relative mx-2 mt-4 h-4">
    <span class="absolute inset-x-0 top-2 h-0.5 rounded bg-[#e8dcc3]"></span>
    <span class="absolute left-0 top-2 h-0.5 w-2/3 rounded bg-[#1d4ed8]"></span>
    <span class="absolute left-0 top-1 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-[#1d4ed8] bg-[#fffdf6]"></span>
    <span class="absolute left-[33.3%] top-1 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-[#1d4ed8] bg-[#fffdf6]"></span>
    <span class="absolute left-[66.6%] top-0 h-4 w-4 -translate-x-1/2 rounded-full bg-[#1d4ed8]"></span>
    <span class="absolute right-0 top-1 h-2.5 w-2.5 translate-x-1/2 rounded-full border-2 border-[#1d4ed8] bg-[#fffdf6]"></span>
  </div>
  <div class="mt-4 flex justify-between text-[9px] font-bold uppercase tracking-[0.06em] text-[#6b6355]"><span>Brief</span><span>Compose</span><span>Review</span><span>Ship</span></div>
</div>`
});

/* 9 — numbered cards */
F({
  cat: "Timelines & How It Works", slug: "hiw-numbered", name: "Numbered process cards", seed: 99, tall: true,
  note: "Oversized step numbers anchor three cards on a vertical rail, past, live and next.",
  html: (v) => {
    var rows = HIW_STEPS.slice(0, 3).map(function (s, i) {
      return `<div class="row${i === 1 ? " is-on" : ""}" style="animation-delay:${(0.1 + i * 0.14).toFixed(2)}s">
      <b>${s.n}</b><div><strong>${s.t}</strong><span>${s.d}</span></div></div>`;
    }).join("\n    ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Process · numbered</span>
    ${rows}
</div>`;
  },
  css: (v) => `.${v.c}{${hiwBox(v)};display:flex;flex-direction:column;gap:7px}
.${v.c}-kick{${hiwKick(v)};margin-bottom:2px}
.${v.c} .row{display:grid;grid-template-columns:auto 1fr;align-items:start;gap:10px;border:1px solid ${HIW_LINE};
  border-radius:${R(v)};padding:8px 10px;background:${HIW_SURF};opacity:0;animation:${v.c}-in ${DR(v) === ".2s" ? ".34s" : ".55s"} ${EZ(v)} both}
.${v.c} .row.is-on{background:linear-gradient(160deg,var(--accent-soft),${HIW_SURF} 70%);border-color:var(--accent)}
@keyframes ${v.c}-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.${v.c} .row b{font-size:20px;font-weight:800;letter-spacing:-.05em;color:var(--accent);line-height:1;opacity:.85}
.${v.c} .row strong{display:block;font-size:11.5px;font-weight:700;color:${HIW_INK};line-height:1.3}
.${v.c} .row span{display:block;font-size:10px;color:${HIW_MUTED};line-height:1.4}
@media (prefers-reduced-motion:reduce){.${v.c} .row{opacity:1;animation:none}}`,
  tw: (v) => `<div class="relative flex w-full max-w-[520px] flex-col gap-2 overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <span class="text-[9px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">Process · numbered</span>
  <div class="grid grid-cols-[auto_1fr] gap-2.5 rounded-xl border border-[#e8dcc3] px-2.5 py-2"><b class="text-[20px] font-extrabold leading-none text-[#1d4ed8]">01</b><div><strong class="block text-[11.5px]">Brief</strong><span class="block text-[10px] text-[#6b6355]">What you are shipping.</span></div></div>
  <div class="grid grid-cols-[auto_1fr] gap-2.5 rounded-xl border border-[#1d4ed8] bg-gradient-to-br from-[#cfe0ff] to-[#fffdf6] px-2.5 py-2"><b class="text-[20px] font-extrabold leading-none text-[#1d4ed8]">02</b><div><strong class="block text-[11.5px]">Compose</strong><span class="block text-[10px] text-[#6b6355]">Seven slots, one palette.</span></div></div>
  <div class="grid grid-cols-[auto_1fr] gap-2.5 rounded-xl border border-[#e8dcc3] px-2.5 py-2"><b class="text-[20px] font-extrabold leading-none text-[#1d4ed8]">03</b><div><strong class="block text-[11.5px]">Ship</strong><span class="block text-[10px] text-[#6b6355]">Copy the code.</span></div></div>
</div>`
});

/* 10 — dated milestones */
F({
  cat: "Timelines & How It Works", slug: "hiw-milestones", name: "Dated milestone list", seed: 100, tall: true,
  note: "Dated entries on a hairline rail, each with a one-line note and a live end marker.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-kick">History · milestones</span>
  <ul class="${v.c}-ul">
    <li><time>Mar</time><div><b>First release</b><span>Seven slots, one file.</span></div></li>
    <li><time>Jun</time><div><b>Page Lab</b><span>128 palettes, five exports.</span></div></li>
    <li class="now"><time>Sep</time><div><b>Shaders & timelines</b><span>Twelve GPU surfaces.</span></div></li>
  </ul>
</div>`,
  css: (v) => `.${v.c}{${hiwBox(v)}}
.${v.c}-kick{${hiwKick(v)}}
.${v.c}-ul{list-style:none;margin:0;padding:0;position:relative}
.${v.c}-ul::before{content:"";position:absolute;left:44px;top:6px;bottom:6px;width:1px;background:${HIW_LINE}}
.${v.c}-ul li{position:relative;display:grid;grid-template-columns:36px 1fr;gap:16px;padding:5px 0 7px}
.${v.c}-ul time{font-size:8.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${HIW_MUTED};padding-top:2px}
.${v.c}-ul li::before{content:"";position:absolute;left:41px;top:9px;width:7px;height:7px;border-radius:50%;background:${HIW_SURF};
  border:1.5px solid var(--accent)}
.${v.c}-ul li.now::before{background:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)}
.${v.c}-ul b{display:block;font-size:11px;font-weight:700;color:${HIW_INK};line-height:1.3}
.${v.c}-ul span{display:block;font-size:9.5px;color:${HIW_MUTED};line-height:1.35}
.${v.c}-ul li.now b{color:var(--accent-dark)}`,
  tw: (v) => `<div class="relative w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <span class="mb-2.5 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">History · milestones</span>
  <ul class="relative m-0 list-none border-l border-[#e8dcc3] pl-4">
    <li class="relative pb-3"><span class="absolute -left-[21px] top-1 h-2 w-2 rounded-full border-2 border-[#1d4ed8] bg-[#fffdf6]"></span><b class="block text-[11px]">First release</b><span class="block text-[9.5px] text-[#6b6355]">Seven slots, one file.</span></li>
    <li class="relative"><span class="absolute -left-[21px] top-1 h-2 w-2 rounded-full bg-[#1d4ed8]"></span><b class="block text-[11px] text-[#0b1220]">Shaders & timelines</b><span class="block text-[9.5px] text-[#6b6355]">Twelve GPU surfaces.</span></li>
  </ul>
</div>`
});

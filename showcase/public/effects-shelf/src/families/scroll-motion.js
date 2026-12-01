import { F, R, EZ, DR } from "../core/engine.js";

/* ===================== SCROLL & PARALLAX =====================
   Nine pieces that react to scrolling or to entering the viewport:
   progress bars and rings, sticky stacks, parallax layers, reveal
   sections, count-ups and directional marquees. Each one runs inside
   its own scroll box, so it works on a card and in a page.
   ============================================================ */

const SM_INK = "#17191f", SM_SURF = "#fffdf6", SM_LINE = "#e8dcc3", SM_MUTED = "#6b6355";

function smBox(v, extra) {
  return "position:relative;width:100%;max-width:460px;border:1px solid " + SM_LINE + ";background:" + SM_SURF +
    ";border-radius:" + R(v) + ";font-family:\"Inter\",system-ui,sans-serif;overflow:hidden;" + (extra || "");
}
function smKick(v) {
  return `font-size:8.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)`;
}
function smScroll() {
  return "height:196px;overflow:auto;scrollbar-width:thin;padding:12px 14px;" +
    "background:linear-gradient(180deg,#fbf6e9,#fffdf6)";
}

/* 1 · reading progress */
F({
  cat: "Scroll & Parallax", slug: "sm-progress", name: "Reading progress bar", seed: 181,
  note: "A hairline progress bar tracks the scroll position of the article beneath it.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-top"><span class="${v.c}-k">Reading</span><b class="${v.c}-pct">0%</b></div>
  <div class="${v.c}-track"><i class="${v.c}-fill"></i></div>
  <div class="${v.c}-scroll">
    <h4>Designing with a shelf</h4>
    <p>Every piece on the shelf is a finished fragment: markup, styles and wiring that already know how they want to behave.</p>
    <p>Scroll this panel. The bar above tracks how much of the article is behind you, and it is the same element a long-form page would pin to the top edge.</p>
    <p>Because the bar reads scrollTop against scrollHeight, it survives resizes, font loading and content that arrives late.</p>
    <p>The percentage label is not decoration: it is the accessible name of the bar for anyone using a screen reader.</p>
  </div>
</div>`,
  css: (v) => `.${v.c}{${smBox(v)}}
.${v.c}-top{display:flex;align-items:center;justify-content:space-between;padding:10px 14px 8px}
.${v.c}-k{${smKick(v)}}
.${v.c}-pct{font-size:10px;font-weight:800;color:${SM_INK};font-variant-numeric:tabular-nums}
.${v.c}-track{height:3px;background:#efe3c6;position:relative}
.${v.c}-fill{display:block;height:100%;width:0%;background:linear-gradient(90deg,var(--accent),var(--accent-dark));transition:width .1s linear}
.${v.c}-scroll{${smScroll()}}
.${v.c}-scroll h4{margin:0 0 6px;font-size:12px;font-weight:800;letter-spacing:-.01em;color:${SM_INK}}
.${v.c}-scroll p{margin:0 0 9px;font-size:10.5px;line-height:1.55;color:${SM_MUTED}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var sc = box.querySelector(".${v.c}-scroll"), fill = box.querySelector(".${v.c}-fill"), pct = box.querySelector(".${v.c}-pct");
function upd() {
  var max = sc.scrollHeight - sc.clientHeight;
  var p = max > 0 ? Math.min(100, Math.max(0, sc.scrollTop / max * 100)) : 0;
  fill.style.width = p.toFixed(1) + "%";
  pct.textContent = Math.round(p) + "%";
}
sc.addEventListener("scroll", upd, { passive: true });
upd();`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <div class="flex items-center justify-between px-3.5 pb-2 pt-2.5"><span class="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Reading</span><b class="text-[10px] font-extrabold">0%</b></div>
  <div class="h-[3px] bg-[#efe3c6]"><span class="block h-full w-0 bg-gradient-to-r from-[#1d4ed8] to-[#0b1220]"></span></div>
  <div class="h-[196px] overflow-auto p-3.5 text-[10.5px] leading-relaxed text-[#6b6355]"><b class="mb-1.5 block text-[12px] text-[#17191f]">Designing with a shelf</b>Every piece on the shelf is a finished fragment: markup, styles and wiring that already know how they want to behave.</div>
</div>`
});

/* 2 · sticky stack */
F({
  cat: "Scroll & Parallax", slug: "sm-sticky-stack", name: "Sticky stack cards", seed: 182,
  note: "Three cards stack on top of each other as the panel scrolls, each sticking at the same line.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-sc">
    <article class="${v.c}-c ${v.c}-c1"><b>01 · Brief</b><span>Name the job in one sentence.</span></article>
    <article class="${v.c}-c ${v.c}-c2"><b>02 · Compose</b><span>Pick seven pieces, theme them once.</span></article>
    <article class="${v.c}-c ${v.c}-c3"><b>03 · Ship</b><span>Copy code, deploy, done.</span></article>
    <div class="${v.c}-pad"></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${smBox(v)}}
.${v.c}-sc{height:220px;overflow:auto;padding:12px 12px 0;background:linear-gradient(180deg,#fbf6e9,#fffdf6);scrollbar-width:thin}
.${v.c}-c{position:sticky;top:8px;display:flex;flex-direction:column;gap:2px;border:1px solid ${SM_LINE};border-radius:11px;
  background:${SM_SURF};padding:11px 13px;margin-bottom:10px;box-shadow:0 14px 26px -22px rgba(23,25,31,.55)}
.${v.c}-c b{font-size:11px;font-weight:800;color:var(--accent);letter-spacing:-.01em}
.${v.c}-c span{font-size:10px;color:${SM_MUTED};line-height:1.4}
.${v.c}-c2{top:22px}
.${v.c}-c3{top:36px}
.${v.c}-c1{background:linear-gradient(160deg,var(--accent-soft),${SM_SURF} 70%)}
.${v.c}-c3{background:linear-gradient(160deg,var(--accent),var(--accent-dark));border-color:var(--accent-dark)}
.${v.c}-c3 b,.${v.c}-c3 span{color:var(--accent-ink)}
.${v.c}-pad{height:120px}`,
  tw: (v) => `<div class="relative h-[220px] w-full max-w-[460px] overflow-auto rounded-2xl border border-[#e8dcc3] bg-gradient-to-b from-[#fbf6e9] to-[#fffdf6] p-3">
  <article class="sticky top-2 mb-2.5 rounded-xl border border-[#e8dcc3] bg-gradient-to-br from-[#cfe0ff] to-[#fffdf6] px-3 py-2.5"><b class="text-[11px] font-extrabold text-[#1d4ed8]">01 · Brief</b><span class="block text-[10px] text-[#6b6355]">Name the job in one sentence.</span></article>
  <article class="sticky top-[22px] mb-2.5 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3 py-2.5"><b class="text-[11px] font-extrabold text-[#1d4ed8]">02 · Compose</b><span class="block text-[10px] text-[#6b6355]">Pick seven pieces, theme them once.</span></article>
  <article class="sticky top-[36px] rounded-xl bg-gradient-to-br from-[#1d4ed8] to-[#0b1220] px-3 py-2.5 text-[#fffdf6]"><b class="text-[11px] font-extrabold">03 · Ship</b><span class="block text-[10px] opacity-80">Copy code, deploy, done.</span></article>
  <div class="h-[120px]"></div>
</div>`
});

/* 3 · parallax layers */
F({
  cat: "Scroll & Parallax", slug: "sm-parallax", name: "Pointer parallax layers", seed: 183,
  note: "Three depth layers shift at different rates under the pointer, like looking into a box.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-l ${v.c}-l1"></i>
  <i class="${v.c}-l ${v.c}-l2"></i>
  <i class="${v.c}-l ${v.c}-l3"></i>
  <span class="${v.c}-k">Parallax · 3 layers</span>
</div>`,
  css: (v) => `.${v.c}{${smBox(v)};height:220px;background:#0a0d14;overflow:hidden}
.${v.c}-l{position:absolute;inset:-8%;transition:transform .28s ${EZ(v)};will-change:transform}
.${v.c}-l1{background:radial-gradient(circle at 30% 30%,var(--accent),transparent 55%)}
.${v.c}-l2{background:radial-gradient(circle at 72% 62%,var(--accent-dark),transparent 52%)}
.${v.c}-l3{background:repeating-linear-gradient(115deg,rgba(255,255,255,.06) 0 1px,transparent 1px 11px)}
.${v.c}-k{position:absolute;left:12px;bottom:11px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.7);background:rgba(11,15,22,.45);padding:4px 8px;border-radius:999px}
@media (prefers-reduced-motion:reduce){.${v.c}-l{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var ls = box.querySelectorAll(".${v.c}-l");
box.addEventListener("pointermove", function (e) {
  var r = box.getBoundingClientRect();
  var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  ls[0].style.transform = "translate3d(" + (x * -18) + "px," + (y * -14) + "px,0)";
  ls[1].style.transform = "translate3d(" + (x * 26) + "px," + (y * 20) + "px,0)";
  ls[2].style.transform = "translate3d(" + (x * 10) + "px," + (y * 8) + "px,0)";
});
box.addEventListener("pointerleave", function () {
  ls.forEach(function (el) { el.style.transform = ""; });
});`,
  tw: (v) => `<div class="relative h-[220px] w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#0a0d14]">
  <div class="absolute -inset-2 bg-[radial-gradient(circle_at_30%_30%,#1d4ed8,transparent_55%)]"></div>
  <div class="absolute -inset-2 bg-[radial-gradient(circle_at_72%_62%,#0b1220,transparent_52%)]"></div>
  <span class="absolute bottom-3 left-3 rounded-full bg-[#0b0f16]/50 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#fffdf6]/70">Parallax · 3 layers</span>
</div>`
});

/* 4 · reveal on enter */
F({
  cat: "Scroll & Parallax", slug: "sm-reveal", name: "Reveal-on-enter section", seed: 184,
  note: "Headline, body and button lift into place the first time the section is seen.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-in">
    <span class="${v.c}-k">New release</span>
    <h4>One shelf, every surface</h4>
    <p>Navbars, cards, shaders and timelines that already agree with each other.</p>
    <button type="button">Browse the shelf</button>
  </div>
</div>`,
  css: (v) => `.${v.c}{${smBox(v)};padding:20px 18px;min-height:200px;display:flex;align-items:center}
.${v.c}-in{max-width:330px}
.${v.c}-k{${smKick(v)};display:block;margin-bottom:8px}
.${v.c}-in h4{margin:0 0 8px;font-size:20px;line-height:1.15;letter-spacing:-.03em;font-weight:800;color:${SM_INK}}
.${v.c}-in p{margin:0 0 14px;font-size:11px;line-height:1.55;color:${SM_MUTED}}
.${v.c}-in button{font:inherit;font-size:11px;font-weight:700;padding:8px 14px;border-radius:8px;border:1px solid var(--accent);
  background:var(--accent);color:var(--accent-ink);cursor:pointer}
.${v.c}-in > *{opacity:0;transform:translateY(14px);transition:opacity .6s ${EZ(v)},transform .6s ${EZ(v)}}
.${v.c}-in > *:nth-child(2){transition-delay:.08s}
.${v.c}-in > *:nth-child(3){transition-delay:.16s}
.${v.c}-in > *:nth-child(4){transition-delay:.24s}
.${v.c}.is-in .${v.c}-in > *{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.${v.c}-in > *{opacity:1;transform:none;transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
function show() { box.classList.add("is-in"); }
if (window.IntersectionObserver) {
  var io = new window.IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { show(); io.disconnect(); } });
  }, { threshold: 0.25 });
  io.observe(box);
} else { show(); }
box.addEventListener("click", function () { box.classList.remove("is-in"); void box.offsetWidth; show(); });`,
  tw: (v) => `<div class="relative flex min-h-[200px] w-full max-w-[460px] items-center overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-5">
  <div class="max-w-[330px]"><span class="mb-2 block text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">New release</span><h4 class="mb-2 text-[20px] font-extrabold leading-tight tracking-[-0.03em] text-[#17191f]">One shelf, every surface</h4><p class="mb-3.5 text-[11px] leading-relaxed text-[#6b6355]">Navbars, cards, shaders and timelines that already agree with each other.</p><button type="button" class="rounded-lg bg-[#1d4ed8] px-3.5 py-2 text-[11px] font-bold text-[#fffdf6]">Browse the shelf</button></div>
</div>`
});

/* 5 · count up */
F({
  cat: "Scroll & Parallax", slug: "sm-count", name: "Count-up statistics", seed: 185,
  note: "Three figures count from zero the moment the block enters the viewport.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-r">
    <div><b data-to="284" data-suf="k">0</b><span>sessions</span></div>
    <div><b data-to="97" data-suf="%">0</b><span>uptime</span></div>
    <div><b data-to="12" data-suf="×">0</b><span>faster</span></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${smBox(v)};padding:20px 16px;background:linear-gradient(160deg,var(--accent),var(--accent-dark));border-color:var(--accent-dark)}
.${v.c}-r{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}
.${v.c}-r b{display:block;font-size:24px;font-weight:800;letter-spacing:-.04em;color:var(--accent-ink);font-variant-numeric:tabular-nums}
.${v.c}-r span{display:block;font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent-ink);opacity:.72;margin-top:2px}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var nums = box.querySelectorAll("b[data-to]");
function run() {
  nums.forEach(function (el) {
    var to = parseFloat(el.getAttribute("data-to")), suf = el.getAttribute("data-suf") || "";
    var t0 = (window.performance || Date).now();
    (function step() {
      var p = Math.min(1, ((window.performance || Date).now() - t0) / 900);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e) + (p === 1 ? suf : "");
      if (p < 1) window.requestAnimationFrame(step);
    })();
  });
}
if (window.IntersectionObserver) {
  var io = new window.IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { run(); io.disconnect(); } });
  }, { threshold: 0.3 });
  io.observe(box);
} else { run(); }
box.addEventListener("click", run);`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#1d4ed8] to-[#0b1220] p-5">
  <div class="grid grid-cols-3 gap-2 text-center">
    <div><b class="block text-[24px] font-extrabold tracking-[-0.04em] text-[#fffdf6]">284k</b><span class="block text-[9px] font-bold uppercase tracking-[0.14em] text-[#fffdf6]/70">sessions</span></div>
    <div><b class="block text-[24px] font-extrabold tracking-[-0.04em] text-[#fffdf6]">97%</b><span class="block text-[9px] font-bold uppercase tracking-[0.14em] text-[#fffdf6]/70">uptime</span></div>
    <div><b class="block text-[24px] font-extrabold tracking-[-0.04em] text-[#fffdf6]">12×</b><span class="block text-[9px] font-bold uppercase tracking-[0.14em] text-[#fffdf6]/70">faster</span></div>
  </div>
</div>`
});

/* 6 · dual marquee */
F({
  cat: "Scroll & Parallax", slug: "sm-marquee", name: "Dual-direction marquee", seed: 186,
  note: "Two bands of type run in opposite directions, the upper one slower than the lower.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-band ${v.c}-up"><span>DESIGN · BUILD · SHIP · </span><span aria-hidden="true">DESIGN · BUILD · SHIP · </span></div>
  <div class="${v.c}-band ${v.c}-dn"><span>REVIEW · DEPLOY · ITERATE · </span><span aria-hidden="true">REVIEW · DEPLOY · ITERATE · </span></div>
</div>`,
  css: (v) => `.${v.c}{${smBox(v)};padding:0;display:flex;flex-direction:column;justify-content:center;gap:0;min-height:170px;background:${SM_INK}}
.${v.c}-band{display:flex;white-space:nowrap;width:max-content;padding:16px 0;font-size:26px;font-weight:800;letter-spacing:-.02em;text-transform:uppercase}
.${v.c}-up{color:${SM_SURF};animation:${v.c}-l 18s linear infinite}
.${v.c}-dn{color:var(--accent);animation:${v.c}-r 13s linear infinite;border-top:1px solid rgba(255,253,246,.14)}
.${v.c}-band span{padding-right:.4em}
@keyframes ${v.c}-l{to{transform:translateX(-50%)}}
@keyframes ${v.c}-r{from{transform:translateX(-50%)}to{transform:translateX(0)}}
@media (prefers-reduced-motion:reduce){.${v.c}-band{animation:none}}`,
  tw: (v) => `<div class="relative flex min-h-[170px] w-full max-w-[460px] flex-col justify-center overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#17191f]">
  <div class="whitespace-nowrap px-0 py-4 text-[26px] font-extrabold uppercase tracking-[-0.02em] text-[#fffdf6]">DESIGN · BUILD · SHIP ·</div>
  <div class="whitespace-nowrap border-t border-white/10 py-4 text-[26px] font-extrabold uppercase tracking-[-0.02em] text-[#1d4ed8]">REVIEW · DEPLOY · ITERATE ·</div>
</div>`
});

/* 7 · progress ring */
F({
  cat: "Scroll & Parallax", slug: "sm-ring", name: "Circular progress ring", seed: 187,
  note: "An SVG ring fills to the reading position, with the percentage locked to its centre.",
  html: (v) => `<div class="${v.c}">
  <svg class="${v.c}-svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <circle class="${v.c}-bg" cx="50" cy="50" r="40"/>
    <circle class="${v.c}-fg" cx="50" cy="50" r="40"/>
  </svg>
  <div class="${v.c}-mid"><b class="${v.c}-pct">0%</b><span>read</span></div>
  <span class="${v.c}-k">Scroll the panel</span>
</div>`,
  css: (v) => `.${v.c}{${smBox(v)};height:210px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;
  background:linear-gradient(160deg,#fbf6e9,#fffdf6)}
.${v.c}-svg{width:104px;height:104px;transform:rotate(-90deg)}
.${v.c}-bg{fill:none;stroke:#efe3c6;stroke-width:8}
.${v.c}-fg{fill:none;stroke:var(--accent);stroke-width:8;stroke-linecap:round;stroke-dasharray:251.2;stroke-dashoffset:251.2;
  transition:stroke-dashoffset .12s linear}
.${v.c}-mid{margin-top:-64px;text-align:center;margin-bottom:22px}
.${v.c}-pct{display:block;font-size:18px;font-weight:800;letter-spacing:-.03em;color:${SM_INK};font-variant-numeric:tabular-nums}
.${v.c}-mid span{font-size:8.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${SM_MUTED}}
.${v.c}-k{font-size:8.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var ring = box.querySelector(".${v.c}-fg"), pct = box.querySelector(".${v.c}-pct");
var p = 0, dir = 1;
function tick() {
  if (!box.isConnected) return;
  p += dir * 0.6;
  if (p >= 100) { p = 100; dir = -1; } else if (p <= 0) { p = 0; dir = 1; }
  ring.style.strokeDashoffset = (251.2 * (1 - p / 100)).toFixed(1);
  pct.textContent = Math.round(p) + "%";
  window.requestAnimationFrame(tick);
}
window.requestAnimationFrame(tick);`,
  tw: (v) => `<div class="relative flex h-[210px] w-full max-w-[460px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-br from-[#fbf6e9] to-[#fffdf6]">
  <svg class="h-[104px] w-[104px] -rotate-90" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#efe3c6" stroke-width="8"/><circle cx="50" cy="50" r="40" fill="none" stroke="#1d4ed8" stroke-width="8" stroke-linecap="round" stroke-dasharray="251.2" stroke-dashoffset="75"/></svg>
  <div class="-mt-16 mb-5 text-center"><b class="block text-[18px] font-extrabold text-[#17191f]">70%</b><span class="text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#6b6355]">read</span></div>
</div>`
});

/* 8 · sticky title */
F({
  cat: "Scroll & Parallax", slug: "sm-sticky-title", name: "Sticky section title", seed: 188,
  note: "A section label pins to the top of its panel while the content scrolls underneath.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-sc">
    <header class="${v.c}-hd"><b>Changelog</b><span>v4.2</span></header>
    <div class="${v.c}-body">
      <p><strong>Faster shelf.</strong> The grid now renders 24 cards in a single pass.</p>
      <p><strong>Page Lab.</strong> Seven slots, one palette, five code flavours.</p>
      <p><strong>Shaders.</strong> Twelve GPU surfaces with a 2D fallback.</p>
      <p><strong>Timelines.</strong> Six process layouts, straight and curved.</p>
      <p><strong>Text reveals.</strong> Twenty-two families and counting.</p>
    </div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${smBox(v)}}
.${v.c}-sc{height:210px;overflow:auto;scrollbar-width:thin;background:#fffdf6}
.${v.c}-hd{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;
  padding:9px 14px;background:${SM_SURF};border-bottom:1px solid ${SM_LINE};backdrop-filter:blur(8px)}
.${v.c}-hd b{font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
.${v.c}-hd span{font-size:9px;font-weight:700;color:${SM_MUTED}}
.${v.c}-body{padding:10px 14px 16px}
.${v.c}-body p{margin:0 0 9px;font-size:10.5px;line-height:1.55;color:${SM_MUTED}}
.${v.c}-body strong{color:${SM_INK};font-weight:700}`,
  tw: (v) => `<div class="relative h-[210px] w-full max-w-[460px] overflow-auto rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <header class="sticky top-0 z-10 flex items-center justify-between border-b border-[#e8dcc3] bg-[#fffdf6] px-3.5 py-2"><b class="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#1d4ed8]">Changelog</b><span class="text-[9px] font-bold text-[#6b6355]">v4.2</span></header>
  <div class="p-3.5 text-[10.5px] leading-relaxed text-[#6b6355]"><p class="mb-2"><strong class="text-[#17191f]">Faster shelf.</strong> The grid now renders 24 cards in a single pass.</p><p><strong class="text-[#17191f]">Page Lab.</strong> Seven slots, one palette, five code flavours.</p></div>
</div>`
});

/* 9 · reveal grid */
F({
  cat: "Scroll & Parallax", slug: "sm-reveal-grid", name: "Staggered reveal grid", seed: 189,
  note: "Six tiles land one after another as the block enters, each on its own beat.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-g">
    <i></i><i></i><i></i><i></i><i></i><i></i>
  </div>
</div>`,
  css: (v) => `.${v.c}{${smBox(v)};padding:16px;min-height:200px;display:flex;align-items:center}
.${v.c}-g{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;width:100%}
.${v.c}-g i{aspect-ratio:1/1;border-radius:9px;background:linear-gradient(150deg,var(--accent-soft),var(--accent) 130%);
  border:1px solid var(--accent-glow);opacity:0;transform:translateY(16px) scale(.94);
  transition:opacity .5s ${EZ(v)},transform .5s ${EZ(v)}}
.${v.c}.is-in .${v.c}-g i{opacity:1;transform:none}
.${v.c}.is-in .${v.c}-g i:nth-child(2){transition-delay:.06s}
.${v.c}.is-in .${v.c}-g i:nth-child(3){transition-delay:.12s}
.${v.c}.is-in .${v.c}-g i:nth-child(4){transition-delay:.18s}
.${v.c}.is-in .${v.c}-g i:nth-child(5){transition-delay:.24s}
.${v.c}.is-in .${v.c}-g i:nth-child(6){transition-delay:.3s}
@media (prefers-reduced-motion:reduce){.${v.c}-g i{opacity:1;transform:none;transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
function show() { box.classList.add("is-in"); }
if (window.IntersectionObserver) {
  var io = new window.IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { show(); io.disconnect(); } });
  }, { threshold: 0.25 });
  io.observe(box);
} else { show(); }
box.addEventListener("click", function () { box.classList.remove("is-in"); void box.offsetWidth; show(); });`,
  tw: (v) => `<div class="relative flex min-h-[200px] w-full max-w-[460px] items-center overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4">
  <div class="grid w-full grid-cols-3 gap-2">
    <i class="aspect-square rounded-[9px] bg-gradient-to-br from-[#cfe0ff] to-[#1d4ed8]"></i><i class="aspect-square rounded-[9px] bg-gradient-to-br from-[#cfe0ff] to-[#1d4ed8]"></i><i class="aspect-square rounded-[9px] bg-gradient-to-br from-[#cfe0ff] to-[#1d4ed8]"></i>
    <i class="aspect-square rounded-[9px] bg-gradient-to-br from-[#cfe0ff] to-[#1d4ed8]"></i><i class="aspect-square rounded-[9px] bg-gradient-to-br from-[#cfe0ff] to-[#1d4ed8]"></i><i class="aspect-square rounded-[9px] bg-gradient-to-br from-[#cfe0ff] to-[#1d4ed8]"></i>
  </div>
</div>`
});

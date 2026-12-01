import { F, R, EZ, DR, FSZ } from "../core/engine.js";

/* ===================== BENTO & PRICING =====================
   Ten commercial layout archetypes: asymmetric bento grids, KPI
   cards with sparklines, tiered pricing with a billing toggle,
   comparison tables and usage meters. Every figure animates in and
   the interactive ones really work.
   ============================================================ */

const BP_INK = "#17191f", BP_SURF = "#fffdf6", BP_LINE = "#e8dcc3", BP_MUTED = "#6b6355";

function bpBox(v, extra) {
  return "position:relative;width:100%;max-width:460px;padding:16px;border:1px solid " + BP_LINE + ";background:" + BP_SURF +
    ";border-radius:" + R(v) + ";box-shadow:0 2px 6px rgba(23,25,31,.05);font-family:\"Inter\",system-ui,sans-serif;overflow:hidden;" + (extra || "");
}
function bpTile() {
  return "border:1px solid " + BP_LINE + ";border-radius:10px;background:linear-gradient(160deg,#fffdf6,#fbf6e9);padding:10px 11px;min-width:0";
}
function bpKick(v) {
  return `font-size:8.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)`;
}

/* 1 · asymmetric bento */
F({
  cat: "Bento & Pricing", slug: "bp-bento", name: "Asymmetric bento grid", seed: 141,
  note: "A wide lead tile over two small ones: the classic bento rhythm, with a live stat and a sparkline.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-grid">
    <div class="${v.c}-lead">
      <span class="${v.c}-k">This month</span>
      <strong class="${v.c}-big">$48.2k</strong>
      <span class="${v.c}-delta">↑ 12.4% vs last</span>
      <svg class="${v.c}-spark" viewBox="0 0 120 30" aria-hidden="true" focusable="false"><polyline points="0,24 18,18 34,21 52,12 70,15 90,6 120,9"/></svg>
    </div>
    <div class="${v.c}-t"><span class="${v.c}-k">Active seats</span><strong class="${v.c}-n">248</strong></div>
    <div class="${v.c}-t"><span class="${v.c}-k">Churn</span><strong class="${v.c}-n">1.9%</strong></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${bpBox(v)}}
.${v.c}-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.${v.c}-lead{grid-column:span 2;${bpTile()};display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto auto;
  align-items:center;gap:0 10px;position:relative}
.${v.c}-t{${bpTile()}}
.${v.c}-k{display:block;grid-column:1;${bpKick(v)}}
.${v.c}-big{grid-column:1;grid-row:2;font-size:26px;font-weight:800;letter-spacing:-.03em;color:${BP_INK};line-height:1.1}
.${v.c}-delta{grid-column:1;grid-row:3;font-size:10px;font-weight:700;color:var(--accent);margin-top:2px}
.${v.c}-spark{grid-row:1 / span 3;grid-column:2;width:96px;height:34px;align-self:center}
.${v.c}-spark polyline{fill:none;stroke:var(--accent);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;
  stroke-dasharray:200;stroke-dashoffset:200;animation:${v.c}-draw ${DR(v) === ".2s" ? "1.1s" : "1.6s"} ${EZ(v)} .1s forwards}
@keyframes ${v.c}-draw{to{stroke-dashoffset:0}}
.${v.c}-n{display:block;font-size:17px;font-weight:800;letter-spacing:-.02em;color:${BP_INK};margin-top:2px}
@media (prefers-reduced-motion:reduce){.${v.c}-spark polyline{stroke-dashoffset:0;animation:none}}`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <div class="grid grid-cols-2 gap-2">
    <div class="col-span-2 flex items-end justify-between rounded-[10px] border border-[#e8dcc3] bg-gradient-to-br from-[#fffdf6] to-[#fbf6e9] p-2.5">
      <div><span class="block text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">This month</span><strong class="text-[26px] font-extrabold tracking-[-0.03em] text-[#17191f]">$48.2k</strong><span class="block text-[10px] font-bold text-[#1d4ed8]">↑ 12.4% vs last</span></div>
      <svg class="h-[34px] w-[96px]" viewBox="0 0 120 30" fill="none"><polyline points="0,24 18,18 34,21 52,12 70,15 90,6 120,9" stroke="#1d4ed8" stroke-width="2" stroke-linejoin="round"/></svg>
    </div>
    <div class="rounded-[10px] border border-[#e8dcc3] p-2.5"><span class="block text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Active seats</span><strong class="text-[17px] font-extrabold text-[#17191f]">248</strong></div>
    <div class="rounded-[10px] border border-[#e8dcc3] p-2.5"><span class="block text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Churn</span><strong class="text-[17px] font-extrabold text-[#17191f]">1.9%</strong></div>
  </div>
</div>`
});

/* 2 · KPI card with sparkline */
F({
  cat: "Bento & Pricing", slug: "bp-kpi", name: "KPI card with sparkline", seed: 142,
  note: "A number, its trend and a sparkline, in the smallest card that still says something.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-k">Weekly revenue</span>
  <strong class="${v.c}-n">$12,840</strong>
  <span class="${v.c}-d">+8.2% week over week</span>
  <svg class="${v.c}-s" viewBox="0 0 200 48" aria-hidden="true" focusable="false">
    <polyline points="0,38 22,30 44,34 66,22 88,26 110,14 132,18 154,8 176,12 200,4"/>
    <circle cx="200" cy="4" r="3"/>
  </svg>
</div>`,
  css: (v) => `.${v.c}{${bpBox(v)}}
.${v.c}-k{display:block;grid-column:1;${bpKick(v)}}
.${v.c}-n{display:block;font-size:30px;font-weight:800;letter-spacing:-.035em;color:${BP_INK};line-height:1.1;margin-top:4px}
.${v.c}-d{display:inline-block;font-size:10.5px;font-weight:700;color:var(--accent);background:var(--accent-soft);padding:2px 7px;border-radius:999px;margin-top:6px}
.${v.c}-s{display:block;width:100%;height:52px;margin-top:10px;overflow:visible}
.${v.c}-s polyline{fill:none;stroke:var(--accent);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;
  stroke-dasharray:260;stroke-dashoffset:260;animation:${v.c}-d ${DR(v) === ".2s" ? "1s" : "1.5s"} ${EZ(v)} .1s forwards}
.${v.c}-s circle{fill:var(--accent);opacity:0;animation:${v.c}-f .4s ease 1.3s forwards}
@keyframes ${v.c}-d{to{stroke-dashoffset:0}}
@keyframes ${v.c}-f{to{opacity:1}}
@media (prefers-reduced-motion:reduce){.${v.c}-s polyline{stroke-dashoffset:0;animation:none}.${v.c}-s circle{opacity:1;animation:none}}`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <span class="block text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Weekly revenue</span>
  <strong class="block text-[30px] font-extrabold tracking-[-0.035em] text-[#17191f]">$12,840</strong>
  <span class="mt-1 inline-block rounded-full bg-[#cfe0ff] px-2 py-0.5 text-[10.5px] font-bold text-[#1d4ed8]">+8.2% week over week</span>
  <svg class="mt-2.5 h-[52px] w-full" viewBox="0 0 200 48" fill="none"><polyline points="0,38 22,30 44,34 66,22 88,26 110,14 132,18 154,8 176,12 200,4" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/></svg>
</div>`
});

/* 3 · pricing with billing toggle */
F({
  cat: "Bento & Pricing", slug: "bp-pricing-toggle", name: "Pricing with billing toggle", seed: 143,
  note: "Three tiers switch between monthly and annual, the saving label riding the toggle.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head">
    <span class="${v.c}-k">Pricing</span>
    <div class="${v.c}-toggle" role="group" aria-label="Billing period">
      <button type="button" class="is-on" data-p="m">Monthly</button>
      <button type="button" data-p="y">Annual <em>−20%</em></button>
    </div>
  </div>
  <div class="${v.c}-tiers">
    <div class="${v.c}-tier"><span>Starter</span><strong data-m="$0" data-y="$0">$0</strong><small>1 project</small></div>
    <div class="${v.c}-tier ${v.c}-hot"><span>Studio</span><strong data-m="$24" data-y="$19">$24</strong><small>10 projects</small></div>
    <div class="${v.c}-tier"><span>Scale</span><strong data-m="$64" data-y="$51">$64</strong><small>Unlimited</small></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${bpBox(v)}}
.${v.c}-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.${v.c}-k{${bpKick(v)}}
.${v.c}-toggle{display:flex;gap:2px;padding:2px;background:#f1e7cb;border-radius:999px}
.${v.c}-toggle button{border:0;background:transparent;font-family:inherit;font-size:10px;font-weight:700;color:${BP_MUTED};
  padding:4px 9px;border-radius:999px;cursor:pointer;transition:background .2s,color .2s}
.${v.c}-toggle button.is-on{background:${BP_INK};color:${BP_SURF}}
.${v.c}-toggle em{font-style:normal;color:var(--accent);font-weight:800}
.${v.c}-toggle button.is-on em{color:var(--accent-soft)}
.${v.c}-tiers{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.${v.c}-tier{border:1px solid ${BP_LINE};border-radius:10px;padding:9px 8px;display:flex;flex-direction:column;gap:2px;background:${BP_SURF}}
.${v.c}-tier span{font-size:9.5px;font-weight:700;color:${BP_MUTED}}
.${v.c}-tier strong{font-size:19px;font-weight:800;letter-spacing:-.03em;color:${BP_INK};transition:opacity .2s}
.${v.c}-tier small{font-size:9px;color:${BP_MUTED}}
.${v.c}-hot{background:linear-gradient(165deg,var(--accent-soft),${BP_SURF});border-color:var(--accent);box-shadow:0 8px 20px -14px var(--accent-glow)}
.${v.c}-hot strong{color:var(--accent-dark)}
@media (prefers-reduced-motion:reduce){.${v.c}-toggle button,.${v.c}-tier strong{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var btns = box.querySelectorAll(".${v.c}-toggle button");
var prices = box.querySelectorAll(".${v.c}-tier strong");
function set(p) {
  btns.forEach(function (b) { b.classList.toggle("is-on", b.dataset.p === p); });
  prices.forEach(function (el) {
    el.style.opacity = "0";
    setTimeout(function () { el.textContent = el.getAttribute("data-" + p); el.style.opacity = "1"; }, 120);
  });
}
btns.forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); set(b.dataset.p); }); });`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <div class="mb-3 flex items-center justify-between">
    <span class="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Pricing</span>
    <div class="flex gap-0.5 rounded-full bg-[#f1e7cb] p-0.5 text-[10px] font-bold">
      <button type="button" class="rounded-full bg-[#17191f] px-2 py-1 text-[#fffdf6]">Monthly</button>
      <button type="button" class="rounded-full px-2 py-1 text-[#6b6355]">Annual <em class="not-italic text-[#1d4ed8]">−20%</em></button>
    </div>
  </div>
  <div class="grid grid-cols-3 gap-2">
    <div class="rounded-[10px] border border-[#e8dcc3] p-2"><span class="block text-[9.5px] font-bold text-[#6b6355]">Starter</span><strong class="text-[19px] font-extrabold text-[#17191f]">$0</strong><small class="block text-[9px] text-[#6b6355]">1 project</small></div>
    <div class="rounded-[10px] border border-[#1d4ed8] bg-gradient-to-br from-[#cfe0ff] to-[#fffdf6] p-2"><span class="block text-[9.5px] font-bold text-[#6b6355]">Studio</span><strong class="text-[19px] font-extrabold text-[#0b1220]">$24</strong><small class="block text-[9px] text-[#6b6355]">10 projects</small></div>
    <div class="rounded-[10px] border border-[#e8dcc3] p-2"><span class="block text-[9.5px] font-bold text-[#6b6355]">Scale</span><strong class="text-[19px] font-extrabold text-[#17191f]">$64</strong><small class="block text-[9px] text-[#6b6355]">Unlimited</small></div>
  </div>
</div>`
});

/* 4 · comparison table */
F({
  cat: "Bento & Pricing", slug: "bp-compare", name: "Feature comparison table", seed: 144,
  note: "Three plans, four rows, with tick marks and one highlighted column.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-row ${v.c}-head"><span></span><b>Free</b><b class="${v.c}-hot">Pro</b><b>Team</b></div>
  <div class="${v.c}-row"><span>Projects</span><i>3</i><i>∞</i><i>∞</i></div>
  <div class="${v.c}-row"><span>Custom domain</span><i>—</i><i>✓</i><i>✓</i></div>
  <div class="${v.c}-row"><span>Reviews</span><i>—</i><i>✓</i><i>✓</i></div>
  <div class="${v.c}-row"><span>SSO</span><i>—</i><i>—</i><i>✓</i></div>
</div>`,
  css: (v) => `.${v.c}{${bpBox(v)};padding:14px 14px 12px}
.${v.c}-row{display:grid;grid-template-columns:1.6fr repeat(3,.7fr);align-items:center;gap:4px;padding:7px 6px;border-radius:8px;font-size:11px;color:${BP_INK}}
.${v.c}-row+.${v.c}-row{border-top:1px solid #f1e7cb}
.${v.c}-head{font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:${BP_MUTED};border-top:0}
.${v.c}-head b{text-align:center;font-weight:800}
.${v.c}-row i{font-style:normal;text-align:center;font-weight:700;color:${BP_MUTED}}
.${v.c}-row i:not(:empty){font-variant-numeric:tabular-nums}
.${v.c}-hot{color:var(--accent)!important}
.${v.c}-row span{padding-left:2px}
.${v.c}-row:nth-child(2) i:nth-child(3),.${v.c}-row:nth-child(2) i:nth-child(4){color:var(--accent);font-weight:800}`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-3.5 shadow-sm">
  <div class="grid grid-cols-[1.6fr_repeat(3,0.7fr)] gap-1 border-b border-[#f1e7cb] px-1.5 py-2 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#6b6355]"><span></span><b class="text-center">Free</b><b class="text-center text-[#1d4ed8]">Pro</b><b class="text-center">Team</b></div>
  <div class="grid grid-cols-[1.6fr_repeat(3,0.7fr)] gap-1 border-b border-[#f1e7cb] px-1.5 py-2 text-[11px]"><span>Projects</span><i class="text-center not-italic">3</i><i class="text-center not-italic font-extrabold text-[#1d4ed8]">∞</i><i class="text-center not-italic">∞</i></div>
  <div class="grid grid-cols-[1.6fr_repeat(3,0.7fr)] gap-1 px-1.5 py-2 text-[11px]"><span>SSO</span><i class="text-center not-italic text-[#6b6355]">—</i><i class="text-center not-italic text-[#6b6355]">—</i><i class="text-center not-italic">✓</i></div>
</div>`
});

/* 5 · bento stats */
F({
  cat: "Bento & Pricing", slug: "bp-bento-stats", name: "Bento stat wall", seed: 145,
  note: "A 2×3 bento of one hero statistic and four supporting facts, each with its own label.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-g">
    <div class="${v.c}-hero"><span class="${v.c}-k">Uptime</span><strong>99.98%</strong><small>last 90 days</small></div>
    <div class="${v.c}-m"><span class="${v.c}-k">p95</span><b>142ms</b></div>
    <div class="${v.c}-m"><span class="${v.c}-k">Regions</span><b>14</b></div>
    <div class="${v.c}-m"><span class="${v.c}-k">Builds</span><b>8.4k</b></div>
    <div class="${v.c}-m"><span class="${v.c}-k">Team</span><b>32</b></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${bpBox(v)}}
.${v.c}-g{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.${v.c}-hero{grid-row:span 2;display:flex;flex-direction:column;justify-content:center;gap:2px;border-radius:12px;padding:12px;
  background:linear-gradient(165deg,var(--accent),var(--accent-dark));color:var(--accent-ink);box-shadow:0 10px 24px -16px var(--accent-glow)}
.${v.c}-hero .${v.c}-k{color:var(--accent-ink);opacity:.72}
.${v.c}-hero strong{font-size:24px;font-weight:800;letter-spacing:-.035em;line-height:1.05}
.${v.c}-hero small{font-size:9.5px;opacity:.75}
.${v.c}-m{${bpTile()};display:flex;flex-direction:column;gap:2px;justify-content:center}
.${v.c}-m b{font-size:15px;font-weight:800;letter-spacing:-.02em;color:${BP_INK}}
.${v.c}-g > .${v.c}-m:nth-child(2),.${v.c}-g > .${v.c}-m:nth-child(5){grid-column:span 2}
.${v.c}-k{${bpKick(v)}}`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <div class="grid grid-cols-3 gap-2">
    <div class="row-span-2 flex flex-col justify-center rounded-xl bg-gradient-to-br from-[#1d4ed8] to-[#0b1220] p-3 text-[#fffdf6]"><span class="text-[8.5px] font-extrabold uppercase tracking-[0.16em] opacity-70">Uptime</span><strong class="text-[24px] font-extrabold tracking-[-0.035em]">99.98%</strong><small class="text-[9.5px] opacity-75">last 90 days</small></div>
    <div class="col-span-2 rounded-[10px] border border-[#e8dcc3] p-2.5"><span class="block text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">p95</span><b class="text-[15px] font-extrabold text-[#17191f]">142ms</b></div>
    <div class="rounded-[10px] border border-[#e8dcc3] p-2.5"><span class="block text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Regions</span><b class="text-[15px] font-extrabold text-[#17191f]">14</b></div>
    <div class="col-span-2 rounded-[10px] border border-[#e8dcc3] p-2.5"><span class="block text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Team</span><b class="text-[15px] font-extrabold text-[#17191f]">32</b></div>
  </div>
</div>`
});

/* 6 · single plan card */
F({
  cat: "Bento & Pricing", slug: "bp-plan", name: "Single plan card", seed: 146,
  note: "One plan, its feature list and a single action, for a pricing page with nothing to compare.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-top"><span class="${v.c}-k">Studio plan</span><strong>$24<small>/mo</small></strong></div>
  <ul class="${v.c}-ul">
    <li>Unlimited projects</li><li>10 team seats</li><li>Custom domains</li>
    <li>Usage analytics</li><li>Priority support</li><li>60-day history</li>
  </ul>
  <button type="button" class="${v.c}-cta">Start free trial</button>
</div>`,
  css: (v) => `.${v.c}{${bpBox(v)}}
.${v.c}-top{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin-bottom:10px}
.${v.c}-k{${bpKick(v)}}
.${v.c}-top strong{font-size:28px;font-weight:800;letter-spacing:-.04em;color:${BP_INK};line-height:1}
.${v.c}-top small{font-size:12px;font-weight:600;color:${BP_MUTED};letter-spacing:0}
.${v.c}-ul{list-style:none;margin:0 0 12px;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:5px 10px}
.${v.c}-ul li{position:relative;padding-left:14px;font-size:10.5px;color:${BP_MUTED};line-height:1.4}
.${v.c}-ul li::before{content:"";position:absolute;left:0;top:5px;width:7px;height:7px;border-radius:2px;background:var(--accent-soft);border:1.5px solid var(--accent)}
.${v.c}-cta{width:100%;border:1px solid var(--accent);background:var(--accent);color:var(--accent-ink);font:inherit;font-size:12px;
  font-weight:700;padding:9px;border-radius:9px;cursor:pointer;transition:transform .2s ${EZ(v)},background .2s}
.${v.c}-cta:hover{transform:translateY(-1px);background:var(--accent-dark)}`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <div class="mb-2.5 flex items-end justify-between"><span class="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Studio plan</span><strong class="text-[28px] font-extrabold tracking-[-0.04em] text-[#17191f]">$24<small class="text-[12px] font-semibold text-[#6b6355]">/mo</small></strong></div>
  <ul class="mb-3 grid list-none grid-cols-2 gap-x-2.5 gap-y-1 p-0 text-[10.5px] text-[#6b6355]">
    <li class="pl-3.5">Unlimited projects</li><li class="pl-3.5">10 team seats</li><li class="pl-3.5">Custom domains</li><li class="pl-3.5">Usage analytics</li>
  </ul>
  <button type="button" class="w-full rounded-[9px] bg-[#1d4ed8] py-2.5 text-[12px] font-bold text-[#fffdf6]">Start free trial</button>
</div>`
});

/* 7 · tier ladder */
F({
  cat: "Bento & Pricing", slug: "bp-tiers", name: "Tier ladder", seed: 147,
  note: "Three stacked tiers climb a subtle ladder; the middle one takes the accent and the lift.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-t"><b>Free</b><span>For a first project</span><strong>$0</strong></div>
  <div class="${v.c}-t ${v.c}-mid"><b>Pro</b><span>For working designers</span><strong>$24</strong><em>Popular</em></div>
  <div class="${v.c}-t"><b>Team</b><span>For studios</span><strong>$64</strong></div>
</div>`,
  css: (v) => `.${v.c}{${bpBox(v)};display:flex;flex-direction:column;gap:7px}
.${v.c}-t{position:relative;display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 10px;padding:9px 11px;
  border:1px solid ${BP_LINE};border-radius:10px;background:${BP_SURF}}
.${v.c}-t b{font-size:12.5px;font-weight:800;color:${BP_INK};letter-spacing:-.01em}
.${v.c}-t span{font-size:9.5px;color:${BP_MUTED};grid-column:1}
.${v.c}-t strong{grid-row:1 / span 2;grid-column:2;font-size:18px;font-weight:800;letter-spacing:-.03em;color:${BP_INK}}
.${v.c}-mid{background:linear-gradient(160deg,var(--accent),var(--accent-dark));border-color:var(--accent);transform:scale(1.02);
  box-shadow:0 12px 26px -18px var(--accent-glow)}
.${v.c}-mid b,.${v.c}-mid strong{color:var(--accent-ink)}
.${v.c}-mid span{color:var(--accent-ink);opacity:.75}
.${v.c}-mid em{position:absolute;right:10px;top:-7px;font-style:normal;font-size:8px;font-weight:800;letter-spacing:.12em;
  text-transform:uppercase;background:${BP_SURF};color:var(--accent-dark);padding:2px 6px;border-radius:999px;border:1px solid var(--accent)}`,
  tw: (v) => `<div class="relative flex w-full max-w-[460px] flex-col gap-2 overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <div class="flex items-center justify-between rounded-[10px] border border-[#e8dcc3] px-3 py-2"><div><b class="text-[12.5px] font-extrabold text-[#17191f]">Free</b><span class="block text-[9.5px] text-[#6b6355]">For a first project</span></div><strong class="text-[18px] font-extrabold text-[#17191f]">$0</strong></div>
  <div class="relative flex items-center justify-between rounded-[10px] bg-gradient-to-br from-[#1d4ed8] to-[#0b1220] px-3 py-2 text-[#fffdf6]"><div><b class="text-[12.5px] font-extrabold">Pro</b><span class="block text-[9.5px] opacity-75">For working designers</span></div><strong class="text-[18px] font-extrabold">$24</strong></div>
  <div class="flex items-center justify-between rounded-[10px] border border-[#e8dcc3] px-3 py-2"><div><b class="text-[12.5px] font-extrabold text-[#17191f]">Team</b><span class="block text-[9.5px] text-[#6b6355]">For studios</span></div><strong class="text-[18px] font-extrabold text-[#17191f]">$64</strong></div>
</div>`
});

/* 8 · bento quote */
F({
  cat: "Bento & Pricing", slug: "bp-bento-quote", name: "Bento quote tile", seed: 148,
  note: "A quote tile beside two proof tiles, in the same bento rhythm as the rest of the shelf.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-g">
    <blockquote class="${v.c}-q">“We replaced three tools with this. The shelf paid for itself in a week.”</blockquote>
    <div class="${v.c}-a"><span class="av"></span><b>Priya Raman</b><small>Design lead, Northwind</small></div>
    <div class="${v.c}-m"><b>4.9</b><span>★ average</span></div>
    <div class="${v.c}-m"><b>1,200+</b><span>teams</span></div>
    <div class="${v.c}-m"><b>3×</b><span>faster</span></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${bpBox(v)}}
.${v.c}-g{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:7px}
.${v.c}-q{grid-column:span 3;margin:0;font-size:13px;line-height:1.45;font-weight:600;letter-spacing:-.01em;color:${BP_INK};
  ${bpTile()};padding:12px}
.${v.c}-a{grid-column:span 3;display:flex;align-items:center;gap:8px;padding:2px 4px}
.${v.c}-a .av{width:22px;height:22px;border-radius:50%;background:linear-gradient(140deg,var(--accent),var(--accent-dark))}
.${v.c}-a b{font-size:11px;font-weight:700;color:${BP_INK}}
.${v.c}-a small{font-size:9.5px;color:${BP_MUTED}}
.${v.c}-m{${bpTile()};display:flex;flex-direction:column;gap:0}
.${v.c}-m b{font-size:15px;font-weight:800;letter-spacing:-.02em;color:var(--accent)}
.${v.c}-m span{font-size:9px;color:${BP_MUTED}}`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <blockquote class="m-0 rounded-[10px] border border-[#e8dcc3] bg-gradient-to-br from-[#fffdf6] to-[#fbf6e9] p-3 text-[13px] font-semibold leading-snug text-[#17191f]">“We replaced three tools with this. The shelf paid for itself in a week.”</blockquote>
  <div class="mt-2 flex items-center gap-2"><span class="h-[22px] w-[22px] rounded-full bg-gradient-to-br from-[#1d4ed8] to-[#0b1220]"></span><b class="text-[11px]">Priya Raman</b><small class="text-[9.5px] text-[#6b6355]">Design lead, Northwind</small></div>
  <div class="mt-2 grid grid-cols-3 gap-2">
    <div class="rounded-[10px] border border-[#e8dcc3] p-2"><b class="block text-[15px] font-extrabold text-[#1d4ed8]">4.9</b><span class="text-[9px] text-[#6b6355]">★ average</span></div>
    <div class="rounded-[10px] border border-[#e8dcc3] p-2"><b class="block text-[15px] font-extrabold text-[#1d4ed8]">1,200+</b><span class="text-[9px] text-[#6b6355]">teams</span></div>
    <div class="rounded-[10px] border border-[#e8dcc3] p-2"><b class="block text-[15px] font-extrabold text-[#1d4ed8]">3×</b><span class="text-[9px] text-[#6b6355]">faster</span></div>
  </div>
</div>`
});

/* 9 · KPI row */
F({
  cat: "Bento & Pricing", slug: "bp-kpi-row", name: "KPI row with sparklines", seed: 149,
  note: "Three metrics in a row, each with a tiny trend line and delta chip.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-r">
    <div class="${v.c}-c"><span class="${v.c}-k">Sessions</span><b>18.4k</b><em>+6.1%</em><svg viewBox="0 0 60 18" aria-hidden="true" focusable="false"><polyline points="0,14 12,10 24,12 36,6 48,8 60,3"/></svg></div>
    <div class="${v.c}-c"><span class="${v.c}-k">Signups</span><b>1,284</b><em>+2.8%</em><svg viewBox="0 0 60 18" aria-hidden="true" focusable="false"><polyline points="0,12 12,13 24,9 36,10 48,5 60,6"/></svg></div>
    <div class="${v.c}-c"><span class="${v.c}-k">Revenue</span><b>$42k</b><em>+11%</em><svg viewBox="0 0 60 18" aria-hidden="true" focusable="false"><polyline points="0,16 12,12 24,13 36,8 48,4 60,2"/></svg></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${bpBox(v)}}
.${v.c}-r{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.${v.c}-c{${bpTile()};display:flex;flex-direction:column;gap:1px}
.${v.c}-k{${bpKick(v)};font-size:8px}
.${v.c}-c b{font-size:16px;font-weight:800;letter-spacing:-.03em;color:${BP_INK}}
.${v.c}-c em{font-style:normal;font-size:9px;font-weight:700;color:var(--accent)}
.${v.c}-c svg{width:100%;height:18px;margin-top:4px}
.${v.c}-c polyline{fill:none;stroke:var(--accent);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.8}`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <div class="grid grid-cols-3 gap-2">
    <div class="rounded-[10px] border border-[#e8dcc3] p-2"><span class="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Sessions</span><b class="text-[16px] font-extrabold text-[#17191f]">18.4k</b><em class="block text-[9px] font-bold not-italic text-[#1d4ed8]">+6.1%</em></div>
    <div class="rounded-[10px] border border-[#e8dcc3] p-2"><span class="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Signups</span><b class="text-[16px] font-extrabold text-[#17191f]">1,284</b><em class="block text-[9px] font-bold not-italic text-[#1d4ed8]">+2.8%</em></div>
    <div class="rounded-[10px] border border-[#e8dcc3] p-2"><span class="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Revenue</span><b class="text-[16px] font-extrabold text-[#17191f]">$42k</b><em class="block text-[9px] font-bold not-italic text-[#1d4ed8]">+11%</em></div>
  </div>
</div>`
});

/* 10 · usage pricing */
F({
  cat: "Bento & Pricing", slug: "bp-usage", name: "Usage-based price meter", seed: 150,
  note: "Drag the seat slider and the monthly total recalculates on a real usage curve.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-k">Usage-based</span>
  <div class="${v.c}-row"><strong class="${v.c}-total">$29</strong><small>/month</small></div>
  <input class="${v.c}-rng" type="range" min="1" max="50" value="5" aria-label="Seats">
  <div class="${v.c}-meta"><span class="${v.c}-seats">5 seats</span><span>+$4 per seat after 3</span></div>
</div>`,
  css: (v) => `.${v.c}{${bpBox(v)}}
.${v.c}-k{${bpKick(v)}}
.${v.c}-row{display:flex;align-items:baseline;gap:5px;margin:2px 0 8px}
.${v.c}-total{font-size:30px;font-weight:800;letter-spacing:-.04em;color:${BP_INK}}
.${v.c}-row small{font-size:11px;color:${BP_MUTED};font-weight:600}
.${v.c}-rng{width:100%;appearance:none;-webkit-appearance:none;height:4px;border-radius:999px;background:linear-gradient(90deg,var(--accent) 8%,#e6d8b6 8%);outline:none;cursor:pointer}
.${v.c}-rng::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:var(--accent);
  border:2px solid ${BP_SURF};box-shadow:0 2px 6px var(--accent-glow)}
.${v.c}-rng::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:var(--accent);border:2px solid ${BP_SURF}}
.${v.c}-meta{display:flex;justify-content:space-between;font-size:9.5px;color:${BP_MUTED};margin-top:7px}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var rng = box.querySelector(".${v.c}-rng"), total = box.querySelector(".${v.c}-total"), seats = box.querySelector(".${v.c}-seats");
function calc() {
  var n = parseInt(rng.value, 10);
  var price = 9 + n * 4;
  total.textContent = "$" + price;
  seats.textContent = n + (n === 1 ? " seat" : " seats");
  var pct = ((n - 1) / 49 * 100).toFixed(1) + "%";
  rng.style.background = "linear-gradient(90deg,var(--accent) " + pct + ",#e6d8b6 " + pct + ")";
}
rng.addEventListener("input", function (e) { e.stopPropagation(); calc(); });
calc();`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <span class="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Usage-based</span>
  <div class="flex items-baseline gap-1.5"><strong class="text-[30px] font-extrabold tracking-[-0.04em] text-[#17191f]">$29</strong><small class="text-[11px] font-semibold text-[#6b6355]">/month</small></div>
  <input type="range" min="1" max="50" value="5" class="mt-1 h-1 w-full appearance-none rounded-full bg-[#e6d8b6]" aria-label="Seats">
  <div class="mt-2 flex justify-between text-[9.5px] text-[#6b6355]"><span>5 seats</span><span>+$4 per seat after 3</span></div>
</div>`
});

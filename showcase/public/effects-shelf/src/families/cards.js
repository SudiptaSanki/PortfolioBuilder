import { R, FSZ, EZ, DR, fill, fillHover, F } from "../core/engine.js";

/* ===================== CARD EFFECTS ===================== */

F({
  cat: "Card effects", slug: "card-lift", name: "Lift card", seed: 1,
  note: "The whole card rises, its shadow deepens and the inner content eases up a few pixels.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-media"><span></span></div>
  <div class="${v.c}-body">
    <em>Field notes</em>
    <h4>What a slow studio taught us</h4>
    <p>Six weeks, one client, no account managers — and the work that came out of it.</p>
    <a href="#">Read the entry <i>→</i></a>
  </div>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};overflow:hidden;
  font-family:"Inter",system-ui,sans-serif;box-shadow:0 2px 6px rgba(23,25,31,.06);cursor:pointer;
  transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)} ${EZ(v)},border-color ${DR(v)}}
.${v.c}-media{height:118px;overflow:hidden;position:relative;background:#efe3c6}
.${v.c}-media span{position:absolute;inset:-20%;background:
  radial-gradient(circle at 30% 30%,var(--accent-glow),transparent 55%),linear-gradient(120deg,var(--accent-soft),#efe3c6);
  transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-body{padding:14px 16px 16px;transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-body em{font-style:normal;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.${v.c}-body h4{margin:5px 0 6px;font-size:15px;letter-spacing:-.02em;color:#17191f;line-height:1.3}
.${v.c}-body p{margin:0 0 10px;font-size:12.5px;line-height:1.55;color:#6b6355}
.${v.c}-body a{font-size:12px;font-weight:600;color:var(--accent-dark);text-decoration:none}
.${v.c}-body a i{font-style:normal;display:inline-block;transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}:hover{transform:translateY(-6px);box-shadow:0 24px 44px -22px rgba(23,25,31,.42);border-color:var(--accent)}
.${v.c}:hover .${v.c}-media span{transform:scale(1.08)}
.${v.c}:hover .${v.c}-body a i{transform:translateX(4px)}`,
  tw: (v) => `<article class="w-full max-w-[340px] cursor-pointer overflow-hidden rounded-${v.sh === "pill" ? "2xl" : "xl"} border border-[#e8dcc3] bg-[#fffdf6] shadow-sm transition hover:-translate-y-1.5 hover:border-[#1d4ed8] hover:shadow-2xl">
  <div class="h-[118px] bg-[radial-gradient(circle_at_30%_30%,rgba(29,78,216,.42),transparent_55%),linear-gradient(120deg,#e6ebfb,#efe3c6)]"></div>
  <div class="px-4 pb-4 pt-3.5">
    <em class="text-[10px] font-bold uppercase not-italic tracking-[0.1em] text-[#1d4ed8]">Field notes</em>
    <h4 class="mb-1.5 mt-1 text-[15px] font-semibold leading-snug">What a slow studio taught us</h4>
    <p class="mb-2.5 text-xs leading-relaxed text-[#6b6355]">Six weeks, one client, no account managers.</p>
    <a href="#" class="text-xs font-semibold text-[#173f9e] no-underline">Read the entry →</a>
  </div>
</article>`
});

F({
  cat: "Card effects", slug: "card-tilt", name: "Cursor tilt card", seed: 2,
  note: "The card turns in 3D toward the pointer with a soft glare sliding across its face.",
  html: (v) => `<article class="${v.c}">
  <span class="${v.c}-glare"></span>
  <em>Case study</em>
  <h4>Northwind · 2025</h4>
  <p>Booking flow, rebuilt around one question: what does the guest actually need at 11pm?</p>
  <div class="${v.c}-foot"><span>Product design</span><span>9 weeks</span></div>
</article>`,
  css: (v) => `.${v.c}{--rx:0deg;--ry:0deg;--gx:50%;--gy:50%;position:relative;width:100%;max-width:320px;padding:18px;border-radius:${R(v)};
  background:linear-gradient(150deg,#fffdf6,#f6eeda);border:1px solid #e8dcc3;font-family:"Inter",system-ui,sans-serif;
  transform:perspective(800px) rotateX(var(--rx)) rotateY(var(--ry));transform-style:preserve-3d;
  transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)};box-shadow:0 10px 30px -22px rgba(23,25,31,.5);overflow:hidden;cursor:pointer}
.${v.c}-glare{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity ${DR(v)};
  background:radial-gradient(240px circle at var(--gx) var(--gy),rgba(255,255,255,.75),transparent 62%)}
.${v.c}:hover .${v.c}-glare{opacity:1}
.${v.c}:hover{box-shadow:0 30px 50px -28px rgba(23,25,31,.55)}
.${v.c} em{position:relative;font-style:normal;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);transform:translateZ(24px);display:block}
.${v.c} h4{position:relative;margin:6px 0 7px;font-size:16px;letter-spacing:-.02em;transform:translateZ(18px)}
.${v.c} p{position:relative;margin:0 0 14px;font-size:12.5px;line-height:1.58;color:#6b6355;transform:translateZ(10px)}
.${v.c}-foot{position:relative;display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid #e8dcc3;
  font-size:10.5px;letter-spacing:.04em;color:#a99c83;transform:translateZ(8px)}`,
  wire: (v) => `var card = root.querySelector(".${v.c}");
card.addEventListener("mousemove", function(e){
  var r = card.getBoundingClientRect();
  var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
  card.style.setProperty("--ry", ((px - .5) * 16).toFixed(2) + "deg");
  card.style.setProperty("--rx", ((.5 - py) * 16).toFixed(2) + "deg");
  card.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
  card.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
});
card.addEventListener("mouseleave", function(){
  card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg");
});`,
  tw: (v) => `<article class="relative w-full max-w-[320px] cursor-pointer overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[linear-gradient(150deg,#fffdf6,#f6eeda)] p-4 shadow-xl transition hover:shadow-2xl">
  <em class="text-[10px] font-bold uppercase not-italic tracking-[0.12em] text-[#1d4ed8]">Case study</em>
  <h4 class="mb-1.5 mt-1.5 text-base font-semibold">Northwind · 2025</h4>
  <p class="mb-3.5 text-xs leading-relaxed text-[#6b6355]">Booking flow, rebuilt around one question.</p>
  <div class="flex justify-between border-t border-[#e8dcc3] pt-2.5 text-[10.5px] text-[#a99c83]"><span>Product design</span><span>9 weeks</span></div>
</article>`
});

F({
  cat: "Card effects", slug: "card-flip", name: "Flip dossier card", seed: 3,
  note: "Click to turn the card over: the front is the summary, the back holds the detail and actions.",
  html: (v) => `<div class="${v.c}" tabindex="0">
  <div class="${v.c}-inner">
    <div class="${v.c}-face ${v.c}-front">
      <em>Dossier 04</em><h4>Harbour regeneration</h4><p>Tap to flip.</p>
      <span class="${v.c}-hint">↻</span>
    </div>
    <div class="${v.c}-face ${v.c}-back">
      <h4>What we found</h4>
      <ul><li>Footfall up 34%</li><li>Two new tenants</li><li>Flood plan approved</li></ul>
      <button type="button">Open file</button>
    </div>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;height:200px;perspective:1000px;cursor:pointer;font-family:"Inter",system-ui,sans-serif;outline:none}
.${v.c}-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}.flip .${v.c}-inner{transform:rotateY(180deg)}
.${v.c}-face{position:absolute;inset:0;border-radius:${R(v)};padding:16px;backface-visibility:hidden;-webkit-backface-visibility:hidden;
  display:flex;flex-direction:column;border:1px solid #e8dcc3}
.${v.c}-front{background:linear-gradient(150deg,#fffdf6,#f4ead4)}
.${v.c}-front em{font-style:normal;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
.${v.c}-front h4{margin:6px 0 4px;font-size:16px;letter-spacing:-.02em}
.${v.c}-front p{margin:0;font-size:12px;color:#8d8170}
.${v.c}-hint{margin:auto 0 0 auto;width:26px;height:26px;border-radius:50%;background:var(--accent-soft);color:var(--accent-dark);
  display:grid;place-items:center;font-size:13px;transition:transform ${DR(v)}}
.${v.c}:hover .${v.c}-hint{transform:rotate(-40deg)}
.${v.c}-back{transform:rotateY(180deg);background:#17191f;color:#fffdf6;border-color:#17191f}
.${v.c}-back h4{margin:0 0 8px;font-size:14px}
.${v.c}-back ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:5px;font-size:11.5px}
.${v.c}-back li{padding-left:14px;position:relative;color:#cfd6e4}
.${v.c}-back li::before{content:"";position:absolute;left:0;top:6px;width:6px;height:6px;border-radius:50%;background:var(--accent)}
.${v.c}-back button{margin:auto 0 0;align-self:flex-start;border:0;border-radius:${R(v)};padding:7px 12px;font:inherit;font-size:11.5px;
  font-weight:600;background:var(--accent);color:var(--accent-ink);cursor:pointer}`,
  wire: (v) => `var card = root.querySelector(".${v.c}");
function flip(){ card.classList.toggle("flip"); }
card.addEventListener("click", flip);
card.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); flip(); } });`,
  tw: (v) => `<div class="h-[200px] w-full max-w-[300px] cursor-pointer [perspective:1000px]">
  <div class="relative h-full w-full rounded-2xl border border-[#e8dcc3] bg-[linear-gradient(150deg,#fffdf6,#f4ead4)] p-4">
    <em class="text-[10px] font-bold uppercase not-italic tracking-[0.12em] text-[#1d4ed8]">Dossier 04</em>
    <h4 class="mb-1 mt-1.5 text-base font-semibold">Harbour regeneration</h4>
    <p class="text-xs text-[#8d8170]">Tap to flip.</p>
  </div>
</div>`
});

F({
  cat: "Card effects", slug: "card-iso", name: "Isometric stack card", seed: 4,
  note: "Three plates sit in an isometric stack; hovering fans them apart like a small deck.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-plate ${v.c}-p3"></span>
  <span class="${v.c}-plate ${v.c}-p2"></span>
  <article class="${v.c}-top">
    <em>Deck</em><h4>Three plates, one idea</h4>
    <p>Hover to fan the stack.</p>
  </article>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:300px;height:190px;font-family:"Inter",system-ui,sans-serif;transform-style:preserve-3d}
.${v.c}-plate,.${v.c}-top{position:absolute;inset:0;border-radius:${R(v)};border:1px solid #e8dcc3;transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)}}
.${v.c}-plate{background:#f3ead4;transform:translate(0,0) rotate(0deg)}
.${v.c}-p2{background:#efe3c6;transform:translate(6px,6px) rotate(1.5deg)}
.${v.c}-p3{background:var(--accent-soft);transform:translate(12px,12px) rotate(3deg)}
.${v.c}-top{background:linear-gradient(150deg,#fffdf6,#f7efdc);padding:16px;display:flex;flex-direction:column;box-shadow:0 14px 30px -24px rgba(23,25,31,.6)}
.${v.c}-top em{font-style:normal;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
.${v.c}-top h4{margin:6px 0 5px;font-size:16px;letter-spacing:-.02em;line-height:1.3}
.${v.c}-top p{margin:0;font-size:12px;color:#8d8170}
.${v.c}:hover .${v.c}-top{transform:translate(-6px,-6px) rotate(-2deg)}
.${v.c}:hover .${v.c}-p2{transform:translate(10px,10px) rotate(3deg)}
.${v.c}:hover .${v.c}-p3{transform:translate(20px,20px) rotate(6deg)}`,
  tw: (v) => `<div class="group relative h-[190px] w-full max-w-[300px]">
  <span class="absolute inset-0 rounded-xl border border-[#e8dcc3] bg-[#e6ebfb] transition-transform duration-300 group-hover:translate-x-5 group-hover:translate-y-5 group-hover:rotate-6"></span>
  <span class="absolute inset-0 rounded-xl border border-[#e8dcc3] bg-[#efe3c6] transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-2.5 group-hover:rotate-3"></span>
  <article class="absolute inset-0 flex flex-col rounded-xl border border-[#e8dcc3] bg-[linear-gradient(150deg,#fffdf6,#f7efdc)] p-4 transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:-translate-y-1.5">
    <em class="text-[10px] font-bold uppercase not-italic tracking-[0.12em] text-[#1d4ed8]">Deck</em>
    <h4 class="mb-1 mt-1.5 text-base font-semibold">Three plates, one idea</h4>
    <p class="text-xs text-[#8d8170]">Hover to fan the stack.</p>
  </article>
</div>`
});

F({
  cat: "Card effects", slug: "card-spot", name: "Spotlight border card", seed: 5,
  note: "A bright segment of the border tracks the pointer around the card's edge.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-in">
    <em>Integration</em>
    <h4>Ship to your own stack</h4>
    <p>Plain CSS, no build step. Drop the file in and the component works.</p>
    <span class="${v.c}-tag">v4.2</span>
  </div>
</article>`,
  css: (v) => `.${v.c}{--mx:50%;--my:0%;position:relative;width:100%;max-width:310px;padding:1.5px;border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif;background:#e8dcc3;isolation:isolate}
.${v.c}::before{content:"";position:absolute;inset:0;border-radius:inherit;z-index:-1;padding:1.5px;
  background:radial-gradient(140px 140px at var(--mx) var(--my),var(--accent),transparent 70%);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  mask-composite:exclude;opacity:0;transition:opacity ${DR(v)}}
.${v.c}:hover::before{opacity:1}
.${v.c}-in{background:linear-gradient(150deg,#fffdf6,#f8f0dd);border-radius:calc(${R(v)} - 1.5px);padding:16px;position:relative}
.${v.c}-in em{font-style:normal;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
.${v.c}-in h4{margin:6px 0 6px;font-size:15.5px;letter-spacing:-.02em}
.${v.c}-in p{margin:0;font-size:12.5px;line-height:1.55;color:#6b6355}
.${v.c}-tag{position:absolute;top:14px;right:14px;font-family:ui-monospace,monospace;font-size:10px;color:var(--accent-dark);
  background:var(--accent-soft);border-radius:5px;padding:2px 6px}`,
  wire: (v) => `var card = root.querySelector(".${v.c}");
card.addEventListener("mousemove", function(e){
  var r = card.getBoundingClientRect();
  card.style.setProperty("--mx", (e.clientX - r.left) + "px");
  card.style.setProperty("--my", (e.clientY - r.top) + "px");
});`,
  tw: (v) => `<article class="w-full max-w-[310px] rounded-xl bg-[#e8dcc3] p-px">
  <div class="relative rounded-[11px] bg-[linear-gradient(150deg,#fffdf6,#f8f0dd)] p-4">
    <em class="text-[10px] font-bold uppercase not-italic tracking-[0.12em] text-[#1d4ed8]">Integration</em>
    <h4 class="mb-1.5 mt-1.5 text-[15.5px] font-semibold">Ship to your own stack</h4>
    <p class="text-xs leading-relaxed text-[#6b6355]">Plain CSS, no build step.</p>
    <span class="absolute right-3.5 top-3.5 rounded bg-[#e6ebfb] px-1.5 py-0.5 font-mono text-[10px] text-[#173f9e]">v4.2</span>
  </div>
</article>`
});

F({
  cat: "Card effects", slug: "card-price", name: "Pricing card", seed: 6,
  note: "A plan card with a raised header, per-month figure and a checklist that tints on hover.",
  html: (v) => `<article class="${v.c}">
  <header class="${v.c}-head"><span>Team</span><em>Most picked</em></header>
  <div class="${v.c}-price"><b>£24</b><span>/ seat / month</span></div>
  <ul><li>Unlimited projects</li><li>Version history</li><li>Priority support</li></ul>
  <button type="button">Start 14-day trial</button>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:280px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};overflow:hidden;
  font-family:"Inter",system-ui,sans-serif;transition:border-color ${DR(v)},box-shadow ${DR(v)}}
.${v.c}-head{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;${fill(v)};font-size:12.5px;font-weight:600}
.${v.c}-head em{font-style:normal;font-size:9.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;
  background:rgba(255,255,255,.22);border-radius:999px;padding:2px 7px}
.${v.c}-price{padding:16px 16px 10px;display:flex;align-items:baseline;gap:5px}
.${v.c}-price b{font-size:32px;letter-spacing:-.04em;line-height:1;color:#17191f}
.${v.c}-price span{font-size:11px;color:#8d8170}
.${v.c} ul{list-style:none;margin:0;padding:0 16px 14px;display:flex;flex-direction:column;gap:7px}
.${v.c} li{font-size:12.5px;color:#4a4438;padding-left:20px;position:relative}
.${v.c} li::before{content:"✓";position:absolute;left:0;top:-1px;color:var(--accent);font-size:11px;font-weight:700}
.${v.c} button{margin:0 16px 16px;width:calc(100% - 32px);border:0;border-radius:${R(v)};padding:10px;font:inherit;font-size:${FSZ(v)};
  font-weight:600;${fill(v)};cursor:pointer;transition:${DR(v)} ${EZ(v)}}
.${v.c} button:hover{${fillHover(v)}}
.${v.c}:hover{border-color:var(--accent);box-shadow:0 20px 40px -30px var(--accent-glow)}`,
  tw: (v) => `<article class="w-full max-w-[280px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] transition hover:border-[#1d4ed8]">
  <header class="flex items-center justify-between bg-[#1d4ed8] px-4 py-3 text-xs font-semibold text-white">
    <span>Team</span><em class="rounded-full bg-white/20 px-2 py-0.5 text-[9.5px] not-italic uppercase tracking-widest">Most picked</em>
  </header>
  <div class="flex items-baseline gap-1 px-4 pb-2.5 pt-4"><b class="text-[32px] leading-none tracking-tight">£24</b><span class="text-[11px] text-[#8d8170]">/ seat / month</span></div>
  <ul class="flex flex-col gap-1.5 px-4 pb-3.5 text-xs text-[#4a4438]">
    <li class="pl-5 before:text-[#1d4ed8] before:content-['✓']">Unlimited projects</li>
    <li class="pl-5 before:text-[#1d4ed8] before:content-['✓']">Version history</li>
  </ul>
  <button class="mx-4 mb-4 w-[calc(100%-2rem)] rounded-xl bg-[#1d4ed8] py-2.5 text-sm font-semibold text-white">Start 14-day trial</button>
</article>`
});

F({
  cat: "Card effects", slug: "card-stat", name: "Stat card with sparkline", seed: 7,
  note: "A metric card: big figure, delta chip and a drawn sparkline that animates in.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-top"><span>Weekly revenue</span><em class="${v.c}-up">+12.4%</em></div>
  <b class="${v.c}-num">£18,420</b>
  <svg class="${v.c}-spark" viewBox="0 0 220 54" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 44 L26 38 L52 41 L78 28 L104 31 L130 18 L156 22 L182 11 L208 6 L220 9" fill="none" stroke-width="2" stroke-linecap="round"/>
    <path d="M0 44 L26 38 L52 41 L78 28 L104 31 L130 18 L156 22 L182 11 L208 6 L220 9 L220 54 L0 54 Z" class="${v.c}-fill" stroke="none"/>
  </svg>
  <div class="${v.c}-foot"><span>vs £16,386 last week</span><span>14 days</span></div>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:15px 16px;
  font-family:"Inter",system-ui,sans-serif;transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)}}
.${v.c}-top{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:#8d8170}
.${v.c}-up{font-style:normal;font-size:10.5px;font-weight:700;color:var(--accent-dark);background:var(--accent-soft);border-radius:999px;padding:2px 7px}
.${v.c}-num{display:block;margin:8px 0 10px;font-size:26px;letter-spacing:-.035em;line-height:1}
.${v.c}-spark{display:block;width:100%;height:54px}
.${v.c}-spark path:first-child{stroke:var(--accent);stroke-dasharray:340;stroke-dashoffset:340;animation:${v.c}-draw 1.6s ${EZ(v)} forwards}
.${v.c}-fill{fill:var(--accent);opacity:.12}
@keyframes ${v.c}-draw{to{stroke-dashoffset:0}}
.${v.c}-foot{display:flex;justify-content:space-between;margin-top:8px;font-size:10.5px;color:#a99c83}
.${v.c}:hover{transform:translateY(-3px);box-shadow:0 20px 36px -28px rgba(23,25,31,.5)}`,
  tw: (v) => `<article class="w-full max-w-[300px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-4 py-3.5">
  <div class="flex items-center justify-between text-[11.5px] text-[#8d8170]"><span>Weekly revenue</span><em class="rounded-full bg-[#e6ebfb] px-2 py-0.5 text-[10.5px] font-bold not-italic text-[#173f9e]">+12.4%</em></div>
  <b class="my-2.5 block text-[26px] leading-none tracking-tight">£18,420</b>
  <svg viewBox="0 0 220 54" class="block h-14 w-full"><path d="M0 44 L26 38 L52 41 L78 28 L104 31 L130 18 L156 22 L182 11 L208 6 L220 9" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/></svg>
</article>`
});

F({
  cat: "Card effects", slug: "card-profile", name: "Profile card", seed: 8,
  note: "Avatar, role and a pair of actions — the pattern every directory and team page needs.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-cover"></div>
  <div class="${v.c}-body">
    <span class="${v.c}-ava">AK</span>
    <h4>Amara Kone</h4>
    <em>Design lead · Lisbon</em>
    <p>Interfaces for public services, mostly. Ten years of forms, timetables and tickets.</p>
    <div class="${v.c}-acts"><button type="button" class="${v.c}-follow">Follow</button><button type="button">Message</button></div>
  </div>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:290px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};overflow:hidden;
  font-family:"Inter",system-ui,sans-serif;transition:box-shadow ${DR(v)},transform ${DR(v)} ${EZ(v)}}
.${v.c}-cover{height:64px;background:linear-gradient(120deg,var(--accent),var(--accent-dark))}
.${v.c}-body{padding:0 16px 16px;text-align:center}
.${v.c}-ava{display:grid;place-items:center;width:52px;height:52px;border-radius:${v.sh === "pill" ? "50%" : "14px"};margin:-26px auto 8px;
  background:#fffdf6;border:2px solid #fffdf6;box-shadow:0 6px 16px -10px rgba(23,25,31,.6);
  font-size:14px;font-weight:700;color:var(--accent-dark);letter-spacing:.02em}
.${v.c}-body h4{margin:0;font-size:15px;letter-spacing:-.02em}
.${v.c}-body em{font-style:normal;font-size:11px;color:#8d8170}
.${v.c}-body p{margin:9px 0 13px;font-size:12px;line-height:1.55;color:#6b6355}
.${v.c}-acts{display:flex;gap:7px}
.${v.c}-acts button{flex:1;border:1px solid #e0d3b4;background:#fffdf6;border-radius:${R(v)};padding:8px;font:inherit;font-size:12px;
  font-weight:600;color:#4a4438;cursor:pointer;transition:${DR(v)}}
.${v.c}-acts button:hover{border-color:var(--accent);color:var(--accent)}
.${v.c}-follow{${fill(v)};border-radius:${R(v)}}
.${v.c}-follow:hover{${fillHover(v)}}
.${v.c}:hover{transform:translateY(-3px);box-shadow:0 22px 40px -30px rgba(23,25,31,.55)}`,
  tw: (v) => `<article class="w-full max-w-[290px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] text-center">
  <div class="h-16 bg-[linear-gradient(120deg,#1d4ed8,#173f9e)]"></div>
  <div class="px-4 pb-4">
    <span class="-mt-6 mb-2 grid size-[52px] place-items-center rounded-xl border-2 border-[#fffdf6] bg-[#fffdf6] text-sm font-bold text-[#173f9e] shadow-lg">AK</span>
    <h4 class="text-[15px] font-semibold">Amara Kone</h4>
    <em class="text-[11px] not-italic text-[#8d8170]">Design lead · Lisbon</em>
    <p class="my-2.5 text-xs leading-relaxed text-[#6b6355]">Interfaces for public services, mostly.</p>
    <div class="flex gap-1.5 text-xs font-semibold">
      <button class="flex-1 rounded-lg bg-[#1d4ed8] py-2 text-white">Follow</button>
      <button class="flex-1 rounded-lg border border-[#e0d3b4] py-2 text-[#4a4438]">Message</button>
    </div>
  </div>
</article>`
});

F({
  cat: "Card effects", slug: "card-bento", name: "Bento cluster", seed: 9,
  note: "A small bento grid where each tile carries one idea; the middle tile holds the accent.",
  html: (v) => `<div class="${v.c}">
  <article class="${v.c}-t ${v.c}-wide"><em>01</em><strong>Fast by default</strong><span>No runtime, no JS unless it earns it.</span></article>
  <article class="${v.c}-t"><em>02</em><strong>Copy-first</strong><span>Exact code, your colour.</span></article>
  <article class="${v.c}-t"><em>03</em><strong>Accessible</strong><span>Focus rings and real labels.</span></article>
  <article class="${v.c}-t ${v.c}-accent"><em>04</em><strong>1 file</strong><span>Drop it anywhere.</span></article>
</div>`,
  css: (v) => `.${v.c}{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:360px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-t{background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:11px 12px;display:flex;flex-direction:column;gap:3px;
  transition:border-color ${DR(v)},transform ${DR(v)} ${EZ(v)}}
.${v.c}-t em{font-style:normal;font-family:ui-monospace,monospace;font-size:9.5px;color:#a99c83}
.${v.c}-t strong{font-size:12px;letter-spacing:-.01em;color:#17191f}
.${v.c}-t span{font-size:10.5px;line-height:1.45;color:#8d8170}
.${v.c}-wide{grid-column:span 3;flex-direction:row;align-items:center;gap:10px}
.${v.c}-wide strong{font-size:13px}
.${v.c}-wide span{margin-left:auto;text-align:right;max-width:52%}
.${v.c}-accent{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
.${v.c}-accent em{color:rgba(255,255,255,.6)}
.${v.c}-accent strong{color:var(--accent-ink)}
.${v.c}-accent span{color:rgba(255,255,255,.72)}
.${v.c}-t:hover{transform:translateY(-2px);border-color:var(--accent)}
.${v.c}-accent:hover{border-color:var(--accent-dark)}`,
  tw: (v) => `<div class="grid w-full max-w-[360px] grid-cols-3 gap-2">
  <article class="col-span-3 flex items-center gap-2.5 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3 py-2.5"><strong class="text-[13px]">Fast by default</strong><span class="ml-auto text-right text-[10.5px] text-[#8d8170]">No runtime.</span></article>
  <article class="rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3 py-2.5"><strong class="block text-xs">Copy-first</strong><span class="text-[10.5px] text-[#8d8170]">Exact code.</span></article>
  <article class="rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3 py-2.5"><strong class="block text-xs">Accessible</strong><span class="text-[10.5px] text-[#8d8170]">Real labels.</span></article>
  <article class="rounded-xl bg-[#1d4ed8] px-3 py-2.5 text-white"><strong class="block text-xs">1 file</strong><span class="text-[10.5px] text-white/70">Drop it anywhere.</span></article>
</div>`
});

F({
  cat: "Card effects", slug: "card-media", name: "Media card with caption reveal", seed: 10,
  note: "An image tile where the caption panel slides up from the bottom edge on hover.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-img"></div>
  <div class="${v.c}-cap"><em>Series 04</em><h4>Coastal light</h4><p>Twelve frames, shot at dusk.</p><a href="#">Open gallery →</a></div>
</article>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:320px;height:196px;border-radius:${R(v)};overflow:hidden;cursor:pointer;
  font-family:"Inter",system-ui,sans-serif;border:1px solid #e8dcc3}
.${v.c}-img{position:absolute;inset:0;transition:transform ${DR(v)} ${EZ(v)},filter ${DR(v)};
  background:
   radial-gradient(circle at 25% 20%,var(--accent-glow),transparent 55%),
   linear-gradient(160deg,#2a3140,#0b0f16 65%)}
.${v.c}-cap{position:absolute;left:0;right:0;bottom:0;padding:14px;transform:translateY(calc(100% - 42px));
  background:linear-gradient(180deg,rgba(11,15,22,0),rgba(11,15,22,.92) 28%);color:#fffdf6;
  transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-cap em{font-style:normal;font-size:9.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
.${v.c}-cap h4{margin:4px 0 3px;font-size:15px;letter-spacing:-.02em}
.${v.c}-cap p{margin:0 0 8px;font-size:11.5px;color:rgba(255,253,246,.65);opacity:0;transition:opacity ${DR(v)}}
.${v.c}-cap a{font-size:11px;font-weight:600;color:var(--accent);text-decoration:none;opacity:0;transition:opacity ${DR(v)}}
.${v.c}:hover .${v.c}-cap{transform:none}
.${v.c}:hover .${v.c}-cap p,.${v.c}:hover .${v.c}-cap a{opacity:1}
.${v.c}:hover .${v.c}-img{transform:scale(1.06);filter:saturate(1.1)}`,
  tw: (v) => `<article class="group relative h-[196px] w-full max-w-[320px] overflow-hidden rounded-2xl border border-[#e8dcc3]">
  <div class="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(29,78,216,.42),transparent_55%),linear-gradient(160deg,#2a3140,#0b0f16_65%)] transition group-hover:scale-105"></div>
  <div class="absolute inset-x-0 bottom-0 translate-y-[calc(100%-42px)] bg-[linear-gradient(180deg,transparent,rgba(11,15,22,.92)_28%)] p-3.5 text-[#fffdf6] transition-transform duration-300 group-hover:translate-y-0">
    <em class="text-[9.5px] font-bold uppercase not-italic tracking-[0.12em] text-[#1d4ed8]">Series 04</em>
    <h4 class="my-1 text-[15px] font-semibold">Coastal light</h4>
    <a href="#" class="text-[11px] font-semibold text-[#1d4ed8] no-underline">Open gallery →</a>
  </div>
</article>`
});

F({
  cat: "Card effects", slug: "card-glass", name: "Glass glare card", seed: 11,
  note: "A frosted pane over a colour field with a hard, narrow glare that sweeps across on hover.",
  html: (v) => `<div class="${v.c}-field">
  <article class="${v.c}">
    <span class="${v.c}-sheen"></span>
    <em>Glass</em><h4>Frosted panel</h4><p>Readable over anything, as long as the backdrop is doing some work.</p>
  </article>
</div>`,
  css: (v) => `.${v.c}-field{width:100%;max-width:340px;padding:22px;border-radius:${R(v)};display:grid;place-items:center;
  background:radial-gradient(circle at 20% 20%,var(--accent-glow),transparent 60%),radial-gradient(circle at 80% 80%,#ffffff,transparent 55%),#17191f;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}{position:relative;width:100%;padding:16px;border-radius:${R(v)};overflow:hidden;
  background:rgba(255,255,255,.12);backdrop-filter:blur(14px) saturate(1.3);-webkit-backdrop-filter:blur(14px) saturate(1.3);
  border:1px solid rgba(255,255,255,.28);color:#fffdf6}
.${v.c}-sheen{position:absolute;top:-60%;left:-120%;width:70%;height:220%;transform:rotate(18deg);
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent);transition:left ${DR(v)} ${EZ(v)}}
.${v.c}:hover .${v.c}-sheen{left:150%}
.${v.c} em{font-style:normal;font-size:9.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.8)}
.${v.c} h4{margin:5px 0 5px;font-size:15px;letter-spacing:-.02em}
.${v.c} p{margin:0;font-size:12px;line-height:1.55;color:rgba(255,253,246,.75)}`,
  tw: (v) => `<div class="grid w-full max-w-[340px] place-items-center rounded-2xl bg-[radial-gradient(circle_at_20%_20%,rgba(29,78,216,.42),transparent_60%),radial-gradient(circle_at_80%_80%,#fff,transparent_55%),#17191f] p-5">
  <article class="group relative w-full overflow-hidden rounded-xl border border-white/30 bg-white/10 p-4 text-[#fffdf6] backdrop-blur-xl">
    <em class="text-[9.5px] font-bold uppercase not-italic tracking-[0.12em] text-white/80">Glass</em>
    <h4 class="my-1 text-[15px] font-semibold">Frosted panel</h4>
    <p class="text-xs leading-relaxed text-white/75">Readable over anything.</p>
  </article>
</div>`
});

/* ====================================================================
   Card archetypes, round two — tilt, image reveal, stat badge, stacked
   and beam-border. Each is a complete card: media, copy and one action.
   ==================================================================== */

F({
  cat: "Card effects", slug: "card-tilt-glow", name: "Tilt and glow card", seed: 211,
  note: "The card tilts in 3D toward the pointer while a soft accent light follows it.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-c">
    <span class="${v.c}-glow"></span>
    <b>Depth on hover</b>
    <p>rotateX and rotateY from the pointer position, clamped to six degrees.</p>
    <span class="${v.c}-tag">3D · tilt</span>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:360px;perspective:800px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-c{position:relative;padding:18px;border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;overflow:hidden;
  transform-style:preserve-3d;transition:transform .18s ${EZ(v)},box-shadow .3s;box-shadow:0 10px 30px -26px rgba(23,25,31,.5)}
.${v.c}-c:hover{box-shadow:0 26px 50px -30px rgba(23,25,31,.55)}
.${v.c}-glow{position:absolute;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,var(--accent-glow),transparent 68%);
  left:50%;top:50%;transform:translate(-50%,-50%);opacity:0;transition:opacity .25s;pointer-events:none}
.${v.c}-c b{position:relative;display:block;font-size:${FSZ(v)};font-weight:800;letter-spacing:-.02em;color:#17191f}
.${v.c}-c p{position:relative;margin:6px 0 12px;font-size:11.5px;line-height:1.5;color:#6b6355}
.${v.c}-tag{position:relative;font-size:9px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var card = box.querySelector(".${v.c}-c"), glow = box.querySelector(".${v.c}-glow");
card.addEventListener("pointermove", function (e) {
  var r = card.getBoundingClientRect();
  var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  card.style.transform = "rotateX(" + ((0.5 - y) * 10).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 10).toFixed(2) + "deg)";
  glow.style.left = (x * 100).toFixed(1) + "%";
  glow.style.top = (y * 100).toFixed(1) + "%";
  glow.style.opacity = "1";
});
card.addEventListener("pointerleave", function () { card.style.transform = ""; glow.style.opacity = "0"; });`,
  tw: (v) => `<div class="relative w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <b class="block text-[13.5px] font-extrabold tracking-[-0.02em]">Depth on hover</b>
  <p class="mb-3 mt-1.5 text-[11.5px] leading-relaxed text-[#6b6355]">rotateX and rotateY from the pointer position, clamped to six degrees.</p>
  <span class="text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#1d4ed8]">3D · tilt</span>
</div>`
});

F({
  cat: "Card effects", slug: "card-media-reveal", name: "Media reveal card", seed: 212,
  note: "A colour block slides back to uncover the media behind it, then the title lifts.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-m"><span class="${v.c}-veil"></span><i class="${v.c}-ph"></i></div>
  <div class="${v.c}-b"><b>Field notes</b><span>12 pieces · 4 min read</span></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;overflow:hidden;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-m{position:relative;aspect-ratio:16/9;overflow:hidden}
.${v.c}-ph{position:absolute;inset:0;background:
  radial-gradient(circle at 30% 30%,var(--accent),transparent 55%),
  radial-gradient(circle at 72% 66%,var(--accent-dark),transparent 58%),#0b0f16;
  transition:transform .5s ${EZ(v)}}
.${v.c}-veil{position:absolute;inset:0;z-index:2;background:linear-gradient(160deg,var(--accent-soft),#f6eeda);
  transform-origin:right center;transition:transform .55s ${EZ(v)}}
.${v.c}:hover .${v.c}-veil{transform:scaleX(0)}
.${v.c}:hover .${v.c}-ph{transform:scale(1.06)}
.${v.c}-b{padding:12px 14px;display:flex;flex-direction:column;gap:2px}
.${v.c}-b b{font-size:${FSZ(v)};font-weight:800;letter-spacing:-.02em;color:#17191f;transition:transform .3s ${EZ(v)}}
.${v.c}:hover .${v.c}-b b{transform:translateX(3px)}
.${v.c}-b span{font-size:10.5px;color:#6b6355}`,
  tw: (v) => `<div class="group relative w-full max-w-[340px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <div class="relative aspect-video overflow-hidden"><div class="absolute inset-0 bg-gradient-to-br from-[#1d4ed8] via-[#0b1220] to-[#17191f] transition-transform duration-500 group-hover:scale-105"></div></div>
  <div class="px-3.5 py-3"><b class="block text-[13.5px] font-extrabold">Field notes</b><span class="text-[10.5px] text-[#6b6355]">12 pieces · 4 min read</span></div>
</div>`
});

F({
  cat: "Card effects", slug: "card-stat-badge", name: "Card with stat badge", seed: 213,
  note: "A floating statistic sits on the corner of the card, half out of its own frame.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-badge"><b>+38%</b><i>conversion</i></span>
  <div class="${v.c}-c">
    <span class="${v.c}-k">Case study</span>
    <b>Checkout, rebuilt</b>
    <p>Three screens down to one, with the same payment rails underneath.</p>
  </div>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:340px;padding-top:16px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-c{border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;padding:16px 16px 18px}
.${v.c}-k{font-size:8.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}
.${v.c}-c b{display:block;margin:6px 0 5px;font-size:${FSZ(v)};font-weight:800;letter-spacing:-.02em;color:#17191f}
.${v.c}-c p{margin:0;font-size:11px;line-height:1.5;color:#6b6355}
.${v.c}-badge{position:absolute;right:12px;top:0;z-index:2;display:flex;flex-direction:column;align-items:center;
  padding:7px 11px;border-radius:10px;background:var(--accent);color:var(--accent-ink);box-shadow:0 12px 24px -14px var(--accent-glow)}
.${v.c}-badge b{font-size:15px;font-weight:800;letter-spacing:-.03em;line-height:1}
.${v.c}-badge i{font-style:normal;font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;opacity:.72}`,
  tw: (v) => `<div class="relative w-full max-w-[340px] pt-4">
  <span class="absolute right-3 top-0 z-10 flex flex-col items-center rounded-[10px] bg-[#1d4ed8] px-2.5 py-1.5 text-[#fffdf6]"><b class="text-[15px] font-extrabold leading-none">+38%</b><i class="text-[7.5px] uppercase not-italic tracking-[0.12em] opacity-70">conversion</i></span>
  <div class="rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4"><span class="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Case study</span><b class="mb-1.5 mt-1.5 block text-[13.5px] font-extrabold">Checkout, rebuilt</b><p class="m-0 text-[11px] leading-relaxed text-[#6b6355]">Three screens down to one, with the same payment rails underneath.</p></div>
</div>`
});

F({
  cat: "Card effects", slug: "card-stack", name: "Stacked deck hover", seed: 214,
  note: "Three cards sit in a deck and fan apart on hover, each with its own offset and tilt.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-d ${v.c}-d1"></i>
  <i class="${v.c}-d ${v.c}-d2"></i>
  <div class="${v.c}-d ${v.c}-d3"><b>Deck card</b><span>Fan the stack</span></div>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:320px;height:180px;font-family:"Inter",system-ui,sans-serif;
  display:flex;align-items:center;justify-content:center}
.${v.c}-d{position:absolute;width:100%;border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;
  padding:14px 16px;box-shadow:0 16px 34px -30px rgba(23,25,31,.6);
  transition:transform .42s ${EZ(v)},opacity .3s}
.${v.c}-d1{height:120px;transform:translateY(-12px) scale(.9)}
.${v.c}-d2{height:140px;transform:translateY(0) scale(.95);background:#fbf6e9}
.${v.c}-d3{height:150px;display:flex;flex-direction:column;justify-content:flex-end}
.${v.c}:hover .${v.c}-d1{transform:translate(-14px,-20px) rotate(-5deg) scale(.9)}
.${v.c}:hover .${v.c}-d2{transform:translate(14px,-6px) rotate(4deg) scale(.95)}
.${v.c}-d3 b{font-size:${FSZ(v)};font-weight:800;letter-spacing:-.02em;color:#17191f}
.${v.c}-d3 span{font-size:10.5px;color:#6b6355}`,
  tw: (v) => `<div class="relative flex h-[180px] w-full max-w-[320px] items-center justify-center">
  <div class="absolute h-[120px] w-full -translate-y-3 scale-90 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]"></div>
  <div class="absolute h-[140px] w-full scale-95 rounded-2xl border border-[#e8dcc3] bg-[#fbf6e9]"></div>
  <div class="absolute flex h-[150px] w-full flex-col justify-end rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-4 py-3.5"><b class="text-[13.5px] font-extrabold">Deck card</b><span class="text-[10.5px] text-[#6b6355]">Fan the stack</span></div>
</div>`
});

F({
  cat: "Card effects", slug: "card-beam", name: "Beam-border card", seed: 215,
  note: "A conic gradient runs around the border like a light beam, masking the card's fill.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-c">
    <b>Always-on beam</b>
    <p>A rotating conic gradient shows through a one-pixel border mask.</p>
    <span class="${v.c}-pill">Live</span>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-c{position:relative;padding:16px;border-radius:${R(v)};background:#fffdf6;overflow:hidden;isolation:isolate;
  border:1px solid transparent}
.${v.c}-c::before{content:"";position:absolute;inset:-40%;z-index:-2;
  background:conic-gradient(from 0deg,transparent 0 55%,var(--accent) 72%,transparent 86%);
  animation:${v.c}-spin ${DR(v) === ".2s" ? "4s" : "6s"} linear infinite}
.${v.c}-c::after{content:"";position:absolute;inset:1.5px;z-index:-1;border-radius:inherit;background:#fffdf6}
@keyframes ${v.c}-spin{to{transform:rotate(1turn)}}
.${v.c}-c b{display:block;font-size:${FSZ(v)};font-weight:800;letter-spacing:-.02em;color:#17191f}
.${v.c}-c p{margin:6px 0 12px;font-size:11px;line-height:1.5;color:#6b6355}
.${v.c}-pill{display:inline-block;font-size:8.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;
  color:var(--accent-dark);background:var(--accent-soft);padding:3px 8px;border-radius:999px}
@media (prefers-reduced-motion:reduce){.${v.c}-c::before{animation:none}}`,
  tw: (v) => `<div class="relative w-full max-w-[340px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4 shadow-sm">
  <b class="block text-[13.5px] font-extrabold tracking-[-0.02em]">Always-on beam</b>
  <p class="mb-3 mt-1.5 text-[11px] leading-relaxed text-[#6b6355]">A rotating conic gradient shows through a one-pixel border mask.</p>
  <span class="inline-block rounded-full bg-[#cfe0ff] px-2 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#0b1220]">Live</span>
</div>`
});

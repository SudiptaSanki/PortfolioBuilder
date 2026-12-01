import { R, P, FSZ, EZ, DR, fill, fillHover, F } from "../core/engine.js";

/* ===================== PAGE PIECES ===================== */

F({
  cat: "Page pieces", slug: "pg-hero", name: "Split hero", seed: 1,
  note: "Eyebrow, headline, two calls to action and a proof row — the whole opening screen.",
  html: (v) => `<section class="${v.c}">
  <span class="${v.c}-eyebrow">New · Version 4</span>
  <h3>Interfaces that hold up <em>under real use</em></h3>
  <p>Forty components, one accent colour, no build step. Paste it in and the thing works.</p>
  <div class="${v.c}-acts"><a href="#" class="${v.c}-a">Start building</a><a href="#" class="${v.c}-b">See the shelf →</a></div>
  <div class="${v.c}-proof"><span>★ 4.9</span><span>·</span><span>2,048 pieces</span><span>·</span><span>Free to use</span></div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:400px;font-family:"Inter",system-ui,sans-serif;padding:4px}
.${v.c}-eyebrow{display:inline-block;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  color:var(--accent-dark);background:var(--accent-soft);border-radius:999px;padding:3px 9px;margin-bottom:10px}
.${v.c} h3{margin:0 0 8px;font-size:25px;line-height:1.12;letter-spacing:-.035em;color:#17191f}
.${v.c} h3 em{font-style:normal;color:var(--accent)}
.${v.c} p{margin:0 0 15px;font-size:12.5px;line-height:1.6;color:#6b6355;max-width:36ch}
.${v.c}-acts{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.${v.c}-a{${fill(v)};text-decoration:none;padding:${P(v)};border-radius:${R(v)};font-size:${FSZ(v)};font-weight:600;transition:${DR(v)} ${EZ(v)}}
.${v.c}-a:hover{${fillHover(v)}}
.${v.c}-b{display:inline-flex;align-items:center;text-decoration:none;color:#4a4438;font-size:${FSZ(v)};font-weight:500;padding:${P(v)};border-radius:${R(v)};border:1px solid #e0d3b4;transition:${DR(v)}}
.${v.c}-b:hover{border-color:var(--accent);color:var(--accent)}
.${v.c}-proof{display:flex;gap:7px;align-items:center;font-size:10.5px;color:#a99c83}`,
  tw: (v) => `<section class="w-full max-w-[400px]">
  <span class="mb-2.5 inline-block rounded-full bg-[#e6ebfb] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#173f9e]">New · Version 4</span>
  <h3 class="mb-2 text-[25px] font-semibold leading-[1.12] tracking-tight">Interfaces that hold up <em class="not-italic text-[#1d4ed8]">under real use</em></h3>
  <p class="mb-4 max-w-[36ch] text-xs leading-relaxed text-[#6b6355]">Forty components, one accent colour, no build step.</p>
  <div class="mb-3.5 flex flex-wrap gap-2">
    <a href="#" class="rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white no-underline">Start building</a>
    <a href="#" class="rounded-xl border border-[#e0d3b4] px-5 py-2.5 text-sm no-underline">See the shelf →</a>
  </div>
</section>`
});

F({
  cat: "Page pieces", slug: "pg-pricing", name: "Three-tier pricing", seed: 2,
  note: "Three plans side by side with the middle one raised, and a monthly/yearly toggle.",
  tall: true,
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-toggle"><button type="button" class="on">Monthly</button><button type="button">Yearly −20%</button></div>
  <div class="${v.c}-grid">
    <article><span>Solo</span><b>£9</b><ul><li>1 project</li><li>Community</li></ul><button type="button">Choose</button></article>
    <article class="feat"><span>Studio</span><b>£24</b><ul><li>Unlimited</li><li>Priority</li></ul><button type="button">Choose</button></article>
    <article><span>Agency</span><b>£59</b><ul><li>5 seats</li><li>SSO</li></ul><button type="button">Choose</button></article>
  </div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:400px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-toggle{display:flex;gap:3px;background:#f1e7cb;border:1px solid #e5d8b8;border-radius:999px;padding:3px;width:max-content;margin:0 auto 10px}
.${v.c}-toggle button{border:0;background:none;border-radius:999px;padding:4px 11px;font:inherit;font-size:10.5px;font-weight:600;color:#6b6355;cursor:pointer}
.${v.c}-toggle button.on{background:#fffdf6;color:var(--accent-dark);box-shadow:0 1px 3px rgba(23,25,31,.12)}
.${v.c}-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;align-items:start}
.${v.c}-grid article{background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:10px 9px;display:flex;flex-direction:column;gap:2px}
.${v.c}-grid .feat{border-color:var(--accent);box-shadow:0 12px 26px -20px var(--accent-glow);transform:translateY(-4px)}
.${v.c}-grid span{font-size:9.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#a99c83}
.${v.c}-grid b{font-size:21px;letter-spacing:-.04em;line-height:1.1}
.${v.c}-grid .feat b{color:var(--accent)}
.${v.c}-grid ul{list-style:none;margin:4px 0 8px;padding:0;display:flex;flex-direction:column;gap:2px}
.${v.c}-grid li{font-size:10px;color:#6b6355}
.${v.c}-grid button{border:1px solid #e0d3b4;background:#fffdf6;border-radius:${R(v)};padding:6px;font:inherit;font-size:10.5px;
  font-weight:600;color:#4a4438;cursor:pointer;transition:${DR(v)};margin-top:auto}
.${v.c}-grid button:hover{border-color:var(--accent);color:var(--accent)}
.${v.c}-grid .feat button{${fill(v)};border-radius:${R(v)}}
.${v.c}-grid .feat button:hover{${fillHover(v)}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var btns = [].slice.call(box.querySelectorAll(".${v.c}-toggle button"));
btns.forEach(function(b, i){
  b.addEventListener("click", function(){
    btns.forEach(function(x, n){ x.classList.toggle("on", n === i); });
    var factor = i === 0 ? 1 : 0.8;
    box.querySelectorAll(".${v.c}-grid article").forEach(function(card, k){
      var base = [9, 24, 59][k];
      card.querySelector("b").textContent = "£" + (i === 0 ? base : Math.round(base * 12 * factor));
    });
  });
});`,
  tw: (v) => `<section class="w-full max-w-[400px]">
  <div class="mx-auto mb-2.5 flex w-max gap-1 rounded-full border border-[#e5d8b8] bg-[#f1e7cb] p-1 text-[10.5px] font-semibold">
    <button class="rounded-full bg-[#fffdf6] px-3 py-1 text-[#173f9e] shadow-sm">Monthly</button>
    <button class="rounded-full px-3 py-1 text-[#6b6355]">Yearly −20%</button>
  </div>
  <div class="grid grid-cols-3 items-start gap-1.5 text-center">
    <article class="rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-2.5"><span class="text-[9.5px] uppercase tracking-widest text-[#a99c83]">Solo</span><b class="block text-xl">£9</b></article>
    <article class="-translate-y-1 rounded-xl border border-[#1d4ed8] bg-[#fffdf6] p-2.5 shadow-xl"><span class="text-[9.5px] uppercase tracking-widest text-[#a99c83]">Studio</span><b class="block text-xl text-[#1d4ed8]">£24</b></article>
    <article class="rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-2.5"><span class="text-[9.5px] uppercase tracking-widest text-[#a99c83]">Agency</span><b class="block text-xl">£59</b></article>
  </div>
</section>`
});

F({
  cat: "Page pieces", slug: "pg-faq", name: "FAQ accordion", seed: 3,
  note: "Native details elements restyled — one open at a time, chevron rotates, answer eases open.",
  html: (v) => `<div class="${v.c}">
  <h4>Questions</h4>
  <details open><summary>Can I use these in client work?<i></i></summary><div>Yes. Copy any piece into any project, commercial included.</div></details>
  <details><summary>Do I need a build step?<i></i></summary><div>No. It is HTML, CSS and vanilla JS — paste and open.</div></details>
  <details><summary>What about browsers?<i></i></summary><div>Anything from 2023 onwards. The few modern features degrade quietly.</div></details>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:360px;font-family:"Inter",system-ui,sans-serif}
.${v.c} h4{margin:0 0 8px;font-size:11px;letter-spacing:.11em;text-transform:uppercase;color:#a99c83;font-weight:700}
.${v.c} details{border-bottom:1px solid #e8dcc3}
.${v.c} summary{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 2px;cursor:pointer;
  font-size:${FSZ(v)};font-weight:600;color:#17191f;list-style:none}
.${v.c} summary::-webkit-details-marker{display:none}
.${v.c} summary i{position:relative;width:11px;height:11px;flex:none;transition:transform ${DR(v)} ${EZ(v)}}
.${v.c} summary i::before,.${v.c} summary i::after{content:"";position:absolute;background:var(--accent);border-radius:1px}
.${v.c} summary i::before{left:0;right:0;top:5px;height:1.5px}
.${v.c} summary i::after{top:0;bottom:0;left:5px;width:1.5px;transition:opacity ${DR(v)}}
.${v.c} details[open] summary i{transform:rotate(180deg)}
.${v.c} details[open] summary i::after{opacity:0}
.${v.c} details div{padding:0 2px 12px;font-size:12px;line-height:1.6;color:#6b6355}
.${v.c} details[open] div{animation:${v.c}-faq .24s ease-out}
@keyframes ${v.c}-faq{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}`,
  wire: (v) => `var details = root.querySelectorAll(".${v.c} details");
details.forEach(function(d){
  d.addEventListener("toggle", function(){
    if(d.open) details.forEach(function(o){ if(o !== d) o.open = false; });
  });
});`,
  tw: (v) => `<div class="w-full max-w-[360px] text-sm">
  <h4 class="mb-2 text-[11px] font-bold uppercase tracking-widest text-[#a99c83]">Questions</h4>
  <details open class="border-b border-[#e8dcc3]"><summary class="cursor-pointer py-2.5 font-semibold">Can I use these in client work?</summary><div class="pb-3 text-xs text-[#6b6355]">Yes — commercial included.</div></details>
  <details class="border-b border-[#e8dcc3]"><summary class="cursor-pointer py-2.5 font-semibold">Do I need a build step?</summary></details>
</div>`
});

F({
  cat: "Page pieces", slug: "pg-footer", name: "Footer with newsletter", seed: 4,
  note: "Four link columns, a newsletter field and a legal line — the whole page footer.",
  tall: true,
  html: (v) => `<footer class="${v.c}">
  <div class="${v.c}-top">
    <div class="${v.c}-brand"><strong>Northline</strong><p>Interfaces for public services.</p></div>
    <form class="${v.c}-form" onsubmit="return false"><input type="email" placeholder="Email address" aria-label="Email address"><button type="submit">Subscribe</button></form>
  </div>
  <div class="${v.c}-cols">
    <div><b>Product</b><a href="#">Overview</a><a href="#">Changelog</a></div>
    <div><b>Company</b><a href="#">About</a><a href="#">Careers</a></div>
    <div><b>Legal</b><a href="#">Privacy</a><a href="#">Terms</a></div>
  </div>
  <div class="${v.c}-legal"><span>© 2026 Northline</span><span>Made in Lisbon</span></div>
</footer>`,
  css: (v) => `.${v.c}{width:100%;max-width:400px;font-family:"Inter",system-ui,sans-serif;background:#17191f;color:#fffdf6;
  border-radius:${R(v)};padding:16px;display:flex;flex-direction:column;gap:14px}
.${v.c}-top{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:flex-start}
.${v.c}-brand strong{font-size:15px;letter-spacing:-.02em;display:block}
.${v.c}-brand p{margin:3px 0 0;font-size:10.5px;color:rgba(255,253,246,.5);max-width:16ch}
.${v.c}-form{display:flex;gap:0;border:1px solid rgba(255,255,255,.2);border-radius:${R(v)};overflow:hidden;background:rgba(255,255,255,.05)}
.${v.c}-form input{border:0;background:none;color:#fffdf6;font:inherit;font-size:11.5px;padding:8px 10px;width:130px;outline:none}
.${v.c}-form input::placeholder{color:rgba(255,253,246,.4)}
.${v.c}-form button{border:0;${fill(v)};border-radius:0;font:inherit;font-size:11px;font-weight:600;padding:0 11px;cursor:pointer;transition:${DR(v)}}
.${v.c}-form button:hover{${fillHover(v)}}
.${v.c}-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding-top:12px;border-top:1px solid rgba(255,255,255,.12)}
.${v.c}-cols div{display:flex;flex-direction:column;gap:3px}
.${v.c}-cols b{font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,253,246,.45);margin-bottom:2px}
.${v.c}-cols a{color:rgba(255,253,246,.8);text-decoration:none;font-size:11px}
.${v.c}-cols a:hover{color:var(--accent)}
.${v.c}-legal{display:flex;justify-content:space-between;font-size:9.5px;color:rgba(255,253,246,.35);padding-top:10px;border-top:1px solid rgba(255,255,255,.12)}`,
  tw: (v) => `<footer class="flex w-full max-w-[400px] flex-col gap-3.5 rounded-2xl bg-[#17191f] p-4 text-[#fffdf6]">
  <div class="flex flex-wrap items-start justify-between gap-3.5">
    <div><strong class="block text-[15px]">Northline</strong><p class="text-[10.5px] text-white/50">Interfaces for public services.</p></div>
    <form class="flex overflow-hidden rounded-xl border border-white/20 bg-white/5"><input placeholder="Email" class="w-32 bg-transparent px-2.5 py-2 text-[11.5px] outline-none"><button class="bg-[#1d4ed8] px-3 text-[11px] font-semibold">Subscribe</button></form>
  </div>
  <div class="grid grid-cols-3 gap-2.5 border-t border-white/10 pt-3 text-[11px] text-white/80"><div>Product</div><div>Company</div><div>Legal</div></div>
</footer>`
});

F({
  cat: "Page pieces", slug: "pg-quote", name: "Testimonial quote", seed: 5,
  note: "A pull quote with an oversized accent mark, attribution and a small rating row.",
  html: (v) => `<figure class="${v.c}">
  <span class="${v.c}-mark">“</span>
  <blockquote>They rebuilt our booking flow in nine weeks and support calls dropped by half. The thing simply stopped being confusing.</blockquote>
  <figcaption><span class="${v.c}-ava">RN</span><div><strong>Rosa Nunes</strong><em>Operations, Harbour Hotel</em></div>
  <span class="${v.c}-stars">★★★★★</span></figcaption>
</figure>`,
  css: (v) => `.${v.c}{margin:0;width:100%;max-width:340px;font-family:"Inter",system-ui,sans-serif;position:relative;
  background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:18px 16px 14px}
.${v.c}-mark{position:absolute;top:-6px;left:10px;font-family:Georgia,serif;font-size:52px;line-height:1;color:var(--accent);opacity:.22}
.${v.c} blockquote{margin:0 0 14px;font-size:${FSZ(v)};line-height:1.6;color:#332e25;letter-spacing:-.005em}
.${v.c} figcaption{display:flex;align-items:center;gap:9px;padding-top:11px;border-top:1px solid #f1e8d2}
.${v.c}-ava{width:30px;height:30px;border-radius:${v.sh === "pill" ? "50%" : "9px"};background:var(--accent-soft);color:var(--accent-dark);
  display:grid;place-items:center;font-size:10.5px;font-weight:700;flex:none}
.${v.c} figcaption div{flex:1;min-width:0}
.${v.c} figcaption strong{display:block;font-size:11.5px}
.${v.c} figcaption em{font-style:normal;font-size:10px;color:#a99c83}
.${v.c}-stars{font-size:10px;letter-spacing:1px;color:var(--accent)}`,
  tw: (v) => `<figure class="relative w-full max-w-[340px] rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-4">
  <span class="absolute -top-1.5 left-2.5 font-serif text-5xl leading-none text-[#1d4ed8]/20">“</span>
  <blockquote class="mb-3.5 text-sm leading-relaxed text-[#332e25]">They rebuilt our booking flow in nine weeks.</blockquote>
  <figcaption class="flex items-center gap-2.5 border-t border-[#f1e8d2] pt-3 text-[11.5px]"><span class="grid size-[30px] place-items-center rounded-lg bg-[#e6ebfb] text-[10.5px] font-bold text-[#173f9e]">RN</span><strong>Rosa Nunes</strong></figcaption>
</figure>`
});

F({
  cat: "Page pieces", slug: "pg-cta", name: "Gradient CTA band", seed: 6,
  note: "A full-width band with a gradient wash, a short line of copy and one high-contrast action.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-txt"><strong>Start with the shelf</strong><span>2,048 pieces, one file, no signup.</span></div>
  <a href="#" class="${v.c}-go">Open it →</a>
</section>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:400px;border-radius:${R(v)};padding:18px 16px;overflow:hidden;
  background:linear-gradient(120deg,var(--accent),var(--accent-dark));color:var(--accent-ink);font-family:"Inter",system-ui,sans-serif;
  display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;isolation:isolate}
.${v.c}::after{content:"";position:absolute;right:-40px;top:-50px;width:180px;height:180px;border-radius:50%;
  background:radial-gradient(circle,rgba(255,255,255,.34),transparent 68%);z-index:-1}
.${v.c}-txt{display:flex;flex-direction:column;gap:3px;min-width:0}
.${v.c}-txt strong{font-size:15px;letter-spacing:-.02em}
.${v.c}-txt span{font-size:11px;opacity:.8}
.${v.c}-go{flex:none;text-decoration:none;background:var(--accent-ink);color:var(--accent-dark);border-radius:${R(v)};
  padding:9px 15px;font-size:${FSZ(v)};font-weight:700;transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)}}
.${v.c}-go:hover{transform:translateY(-1px);box-shadow:0 10px 22px -12px rgba(0,0,0,.6)}`,
  tw: (v) => `<section class="relative isolate flex w-full max-w-[400px] flex-wrap items-center justify-between gap-3.5 overflow-hidden rounded-2xl bg-[linear-gradient(120deg,#1d4ed8,#173f9e)] p-4 text-white">
  <div><strong class="block text-[15px]">Start with the shelf</strong><span class="text-[11px] text-white/80">2,048 pieces, one file.</span></div>
  <a href="#" class="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#173f9e] no-underline">Open it →</a>
</section>`
});

F({
  cat: "Page pieces", slug: "pg-feature", name: "Feature trio", seed: 7,
  note: "Three features with small icon plates; hovering one lifts it and warms its border.",
  html: (v) => `<div class="${v.c}">
  <article><span>◈</span><strong>Composable</strong><p>Every piece is standalone — mix them without collisions.</p></article>
  <article><span>◱</span><strong>Reversible</strong><p>Colours live in four variables; swap them once.</p></article>
  <article><span>⟳</span><strong>Fast</strong><p>No runtime, no fonts to fetch, no layout shift.</p></article>
</div>`,
  css: (v) => `.${v.c}{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:400px;font-family:"Inter",system-ui,sans-serif}
.${v.c} article{background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:12px 11px;display:flex;flex-direction:column;gap:4px;
  transition:transform ${DR(v)} ${EZ(v)},border-color ${DR(v)},box-shadow ${DR(v)}}
.${v.c} article:hover{transform:translateY(-3px);border-color:var(--accent);box-shadow:0 14px 26px -22px var(--accent-glow)}
.${v.c} span{width:26px;height:26px;border-radius:${v.sh === "pill" ? "50%" : "8px"};display:grid;place-items:center;font-size:12px;
  background:var(--accent-soft);color:var(--accent-dark);margin-bottom:3px}
.${v.c} strong{font-size:11.5px;letter-spacing:-.01em}
.${v.c} p{margin:0;font-size:10.5px;line-height:1.5;color:#8d8170}`,
  tw: (v) => `<div class="grid w-full max-w-[400px] grid-cols-3 gap-2">
  <article class="rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-3 transition hover:-translate-y-1 hover:border-[#1d4ed8]"><span class="grid size-[26px] place-items-center rounded-lg bg-[#e6ebfb] text-[#173f9e]">◈</span><strong class="mt-1 block text-[11.5px]">Composable</strong><p class="text-[10.5px] text-[#8d8170]">Standalone pieces.</p></article>
  <article class="rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-3"><span class="grid size-[26px] place-items-center rounded-lg bg-[#e6ebfb] text-[#173f9e]">◱</span><strong class="mt-1 block text-[11.5px]">Reversible</strong></article>
  <article class="rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-3"><span class="grid size-[26px] place-items-center rounded-lg bg-[#e6ebfb] text-[#173f9e]">⟳</span><strong class="mt-1 block text-[11.5px]">Fast</strong></article>
</div>`
});

F({
  cat: "Page pieces", slug: "pg-stats", name: "Stats band", seed: 8,
  note: "Three figures that count up when they scroll into view, separated by hairlines.",
  html: (v) => `<div class="${v.c}">
  <div><b data-to="2480">0</b><span>components shipped</span></div>
  <div><b data-to="96">0</b><span>lighthouse score</span></div>
  <div><b data-to="14">0</b><span>kB of CSS</span></div>
</div>`,
  css: (v) => `.${v.c}{display:grid;grid-template-columns:repeat(3,1fr);width:100%;max-width:400px;font-family:"Inter",system-ui,sans-serif;
  border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;padding:14px 4px}
.${v.c} div{text-align:center;padding:0 8px;border-right:1px solid #f1e8d2}
.${v.c} div:last-child{border-right:0}
.${v.c} b{display:block;font-size:24px;letter-spacing:-.04em;line-height:1.1;color:var(--accent-dark);font-variant-numeric:tabular-nums}
.${v.c} span{display:block;margin-top:3px;font-size:9.5px;letter-spacing:.06em;text-transform:uppercase;color:#a99c83}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), nums = [].slice.call(box.querySelectorAll("b"));
var done = false;
function run(){
  if(done) return; done = true;
  nums.forEach(function(el){
    var to = Number(el.dataset.to), t0 = performance.now();
    function tick(now){
      var k = Math.min(1, (now - t0) / 900);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 2))).toLocaleString("en-GB");
      if(k < 1 && el.isConnected) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}
if("IntersectionObserver" in window){
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ run(); io.disconnect(); } }); }, { threshold: .4 });
  io.observe(box);
} else { run(); }`,
  tw: (v) => `<div class="grid w-full max-w-[400px] grid-cols-3 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-1 py-3.5 text-center">
  <div><b class="block text-2xl tracking-tight text-[#173f9e]">2,480</b><span class="text-[9.5px] uppercase tracking-wider text-[#a99c83]">shipped</span></div>
  <div class="border-x border-[#f1e8d2]"><b class="block text-2xl tracking-tight text-[#173f9e]">96</b><span class="text-[9.5px] uppercase tracking-wider text-[#a99c83]">score</span></div>
  <div><b class="block text-2xl tracking-tight text-[#173f9e]">14</b><span class="text-[9.5px] uppercase tracking-wider text-[#a99c83]">kB</span></div>
</div>`
});

/* ===================== 3D & PERSPECTIVE ===================== */

F({
  cat: "3D & Perspective", slug: "t3-layers", name: "Parallax layer scene", seed: 1,
  note: "Four planes sit at different depths and slide against the pointer — real parallax, no library.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-l1"></span><span class="${v.c}-l2"></span>
  <span class="${v.c}-l3"></span><span class="${v.c}-l4"></span>
  <b class="${v.c}-txt">Depth</b>
</div>`,
  css: (v) => `.${v.c}{--mx:0;--my:0;position:relative;width:100%;height:190px;border-radius:${R(v)};overflow:hidden;
  background:linear-gradient(180deg,#0b0f16,#1a2130);isolation:isolate;font-family:"Inter",system-ui,sans-serif}
.${v.c} span{position:absolute;border-radius:50%;transition:transform .18s ease-out}
.${v.c}-l1{width:190px;height:190px;left:-30px;top:-40px;background:radial-gradient(circle,var(--accent),transparent 68%);opacity:.75;
  transform:translate(calc(var(--mx) * 14px),calc(var(--my) * 14px));filter:blur(4px)}
.${v.c}-l2{width:130px;height:130px;right:-10px;top:30px;background:radial-gradient(circle,var(--accent-dark),transparent 70%);opacity:.6;
  transform:translate(calc(var(--mx) * -22px),calc(var(--my) * -18px));filter:blur(8px)}
.${v.c}-l3{left:0;right:0;bottom:0;height:78px;border-radius:0;background:linear-gradient(180deg,transparent,#0b0f16);
  transform:translate(calc(var(--mx) * 6px),0)}
.${v.c}-l4{left:0;right:0;bottom:26px;height:1px;border-radius:0;background:rgba(255,255,255,.16);
  box-shadow:0 14px 0 rgba(255,255,255,.1),0 28px 0 rgba(255,255,255,.06);transform:translate(calc(var(--mx) * -10px),calc(var(--my) * 3px))}
.${v.c}-txt{position:absolute;left:16px;bottom:16px;font-size:26px;letter-spacing:-.04em;color:#f4f7ff;
  transform:translate(calc(var(--mx) * 30px),calc(var(--my) * 18px)) translateZ(0);transition:transform .18s ease-out}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  box.style.setProperty("--mx", ((e.clientX - r.left) / r.width - .5).toFixed(3));
  box.style.setProperty("--my", ((e.clientY - r.top) / r.height - .5).toFixed(3));
});
box.addEventListener("mouseleave", function(){
  box.style.setProperty("--mx", 0); box.style.setProperty("--my", 0);
});`,
  tw: (v) => `<div class="relative h-[190px] w-full overflow-hidden rounded-xl bg-[linear-gradient(180deg,#0b0f16,#1a2130)]">
  <span class="absolute -left-7 -top-10 size-48 rounded-full bg-[radial-gradient(circle,#1d4ed8,transparent_68%)] opacity-75 blur-sm"></span>
  <span class="absolute -right-2 top-7 size-32 rounded-full bg-[radial-gradient(circle,#173f9e,transparent_70%)] opacity-60 blur-md"></span>
  <b class="absolute bottom-4 left-4 text-[26px] tracking-tight text-[#f4f7ff]">Depth</b>
</div>`
});

F({
  cat: "3D & Perspective", slug: "t3-carousel", name: "3D carousel", seed: 2,
  note: "Five cards arranged on a turn-table; the arrows rotate the whole ring in 3D.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-stage"><div class="${v.c}-ring">
    <article style="--i:0">01</article><article style="--i:1">02</article><article style="--i:2">03</article>
    <article style="--i:3">04</article><article style="--i:4">05</article>
  </div></div>
  <div class="${v.c}-nav"><button type="button" data-d="-1" aria-label="Rotate left">←</button><button type="button" data-d="1" aria-label="Rotate right">→</button></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;gap:8px}
.${v.c}-stage{width:100%;height:170px;perspective:900px;display:grid;place-items:center}
.${v.c}-ring{position:relative;width:110px;height:150px;transform-style:preserve-3d;transition:transform .6s ${EZ(v)}}
.${v.c}-ring article{position:absolute;inset:0;border-radius:${R(v)};border:1px solid var(--accent);
  background:linear-gradient(150deg,#fffdf6,#efe6d0);display:grid;place-items:center;font-family:ui-monospace,monospace;
  font-size:13px;color:var(--accent-dark);box-shadow:0 10px 30px -22px rgba(23,25,31,.7);
  transform:rotateY(calc(var(--i) * 72deg)) translateZ(96px);backface-visibility:hidden}
.${v.c}-nav{display:flex;gap:6px}
.${v.c}-nav button{width:28px;height:28px;border-radius:50%;border:1px solid #e0d3b4;background:#fffdf6;font-size:12px;color:#4a4438;cursor:pointer;transition:${DR(v)}}
.${v.c}-nav button:hover{border-color:var(--accent);color:var(--accent)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), ring = box.querySelector(".${v.c}-ring");
var angle = 0, step = 72;
box.querySelectorAll("[data-d]").forEach(function(b){
  b.addEventListener("click", function(){
    angle += Number(b.dataset.d) * step;
    ring.style.transform = "rotateY(" + angle + "deg)";
  });
});`,
  tw: (v) => `<div class="flex w-full max-w-[320px] flex-col items-center gap-2">
  <div class="grid h-[170px] w-full place-items-center [perspective:900px]">
    <div class="relative size-[110px] [transform-style:preserve-3d]">
      <article class="absolute inset-0 grid place-items-center rounded-xl border border-[#1d4ed8] bg-[linear-gradient(150deg,#fffdf6,#efe6d0)] text-[#173f9e]">01</article>
    </div>
  </div>
  <div class="flex gap-1.5"><button class="size-7 rounded-full border border-[#e0d3b4] bg-[#fffdf6] text-xs">←</button><button class="size-7 rounded-full border border-[#e0d3b4] bg-[#fffdf6] text-xs">→</button></div>
</div>`
});

F({
  cat: "3D & Perspective", slug: "t3-iso", name: "Isometric tile grid", seed: 3,
  note: "A floor of isometric tiles that lift on hover, one row at a time, like a keyboard.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-floor">
    <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;display:grid;place-items:center;height:180px;font-family:"Inter",system-ui,sans-serif;
  background:radial-gradient(circle at 50% 110%,#fffdf6,#efe6d0 80%)}
.${v.c}-floor{display:grid;grid-template-columns:repeat(3,34px);gap:6px;transform:rotateX(56deg) rotateZ(45deg);transform-style:preserve-3d}
.${v.c}-floor i{width:34px;height:34px;border-radius:5px;background:#fffdf6;border:1px solid #e0d3b4;
  box-shadow:0 6px 0 #e8dcc3;transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)} ${EZ(v)},background ${DR(v)}}
.${v.c}-floor i:hover{transform:translateZ(14px);background:var(--accent);border-color:var(--accent);
  box-shadow:0 14px 0 var(--accent-dark),0 24px 26px -14px var(--accent-glow)}`,
  tw: (v) => `<div class="grid h-[180px] w-full place-items-center rounded-xl bg-[radial-gradient(circle_at_50%_110%,#fffdf6,#efe6d0_80%)]">
  <div class="grid grid-cols-3 gap-1.5 [transform:rotateX(56deg)_rotateZ(45deg)] [transform-style:preserve-3d]">
    <i class="size-[34px] rounded border border-[#e0d3b4] bg-[#fffdf6] shadow-[0_6px_0_#e8dcc3] transition hover:-translate-y-2 hover:bg-[#1d4ed8]"></i>
    <i class="size-[34px] rounded border border-[#e0d3b4] bg-[#fffdf6] shadow-[0_6px_0_#e8dcc3]"></i>
    <i class="size-[34px] rounded border border-[#e0d3b4] bg-[#fffdf6] shadow-[0_6px_0_#e8dcc3]"></i>
  </div>
</div>`
});

F({
  cat: "3D & Perspective", slug: "t3-extrude", name: "Extruded type", seed: 4,
  note: "Headline letters built from stacked shadows, turning a few degrees with the pointer.",
  html: (v) => `<div class="${v.c}"><span data-txt="STACK">STACK</span></div>`,
  css: (v) => `.${v.c}{--rx:0deg;--ry:0deg;display:grid;place-items:center;width:100%;height:170px;perspective:600px;font-family:"Inter",system-ui,sans-serif;
  background:radial-gradient(circle at 50% 50%,#fffdf6,#f1e7cb)}
.${v.c} span{font-size:44px;font-weight:700;letter-spacing:-.03em;color:#17191f;position:relative;
  transform:rotateX(var(--rx)) rotateY(var(--ry));transform-style:preserve-3d;transition:transform .2s ease-out;
  text-shadow:1px 1px 0 var(--accent-dark),2px 2px 0 var(--accent-dark),3px 3px 0 var(--accent-dark),
    4px 4px 0 var(--accent-dark),5px 5px 0 var(--accent),6px 6px 0 var(--accent),8px 8px 22px rgba(23,25,31,.28)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  box.style.setProperty("--ry", (((e.clientX - r.left) / r.width - .5) * 22).toFixed(1) + "deg");
  box.style.setProperty("--rx", (((e.clientY - r.top) / r.height - .5) * -18).toFixed(1) + "deg");
});
box.addEventListener("mouseleave", function(){
  box.style.setProperty("--rx", "0deg"); box.style.setProperty("--ry", "0deg");
});`,
  tw: (v) => `<div class="grid h-[170px] w-full place-items-center rounded-xl bg-[radial-gradient(circle_at_50%_50%,#fffdf6,#f1e7cb)] [perspective:600px]">
  <span class="text-[44px] font-bold tracking-tight [text-shadow:1px_1px_0_#173f9e,2px_2px_0_#173f9e,3px_3px_0_#173f9e,5px_5px_0_#1d4ed8,8px_8px_22px_rgba(23,25,31,.28)]">STACK</span>
</div>`
});

F({
  cat: "3D & Perspective", slug: "t3-flipcard", name: "Two-face flip tile", seed: 5,
  note: "A card that turns on its Y axis when focused or hovered, keeping both faces real DOM.",
  html: (v) => `<div class="${v.c}" tabindex="0">
  <div class="${v.c}-in">
    <div class="${v.c}-a"><em>Front</em><strong>Hover or focus</strong></div>
    <div class="${v.c}-b"><em>Back</em><strong>Both faces are real</strong></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:240px;height:150px;perspective:800px;outline:none;font-family:"Inter",system-ui,sans-serif}
.${v.c}-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .6s ${EZ(v)}}
.${v.c}:hover .${v.c}-in,.${v.c}:focus-visible .${v.c}-in{transform:rotateY(180deg)}
.${v.c}-a,.${v.c}-b{position:absolute;inset:0;border-radius:${R(v)};padding:14px;display:flex;flex-direction:column;justify-content:flex-end;
  backface-visibility:hidden;-webkit-backface-visibility:hidden;border:1px solid #e8dcc3}
.${v.c}-a{background:linear-gradient(150deg,#fffdf6,#f1e7cb)}
.${v.c}-b{background:linear-gradient(150deg,var(--accent),var(--accent-dark));color:var(--accent-ink);transform:rotateY(180deg);border-color:var(--accent)}
.${v.c} em{font-style:normal;font-size:9.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;opacity:.65}
.${v.c} strong{font-size:14px;letter-spacing:-.01em;margin-top:3px}
.${v.c}:focus-visible{box-shadow:0 0 0 2px var(--accent);border-radius:${R(v)}}`,
  tw: (v) => `<div class="h-[150px] w-full max-w-[240px] [perspective:800px]">
  <div class="group relative h-full w-full rounded-xl border border-[#e8dcc3] bg-[linear-gradient(150deg,#fffdf6,#f1e7cb)] p-3.5 transition-transform duration-500 [transform-style:preserve-3d] hover:[transform:rotateY(180deg)]">
    <em class="text-[9.5px] font-bold uppercase not-italic tracking-widest opacity-65">Front</em>
    <strong class="block text-sm">Hover or focus</strong>
  </div>
</div>`
});

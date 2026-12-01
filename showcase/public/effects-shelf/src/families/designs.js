import { R, FSZ, EZ, DR, F } from "../core/engine.js";

/* ============================================================
   2026 DESIGN SET: twenty families across the five categories
   people actually compose pages from: page pieces, customer
   proof, bento and pricing, editorial, and card effects.

   Every piece paints with currentColor and the accent variables,
   so it reads on the cream shelf, on a dark stage, and inside a
   Page Lab theme. Copy stays plain: what the piece is and what
   it does.
   ============================================================ */

/* ---------------- Page pieces ---------------- */

F({
  cat: "Page pieces", slug: "pg-metric-hero", name: "Metric hero", seed: 11, tall: true,
  note: "A product hero with one claim, a line of proof and three numbers under a hairline rule.",
  html: (v) => `<section class="${v.c}">
  <span class="${v.c}-eyebrow"><i></i>Revenue operations</span>
  <h3>Every number your team argues about, in one place.</h3>
  <p>Pipeline, forecasts and renewals read from the same ledger, so the Monday call starts from one set of figures.</p>
  <div class="${v.c}-stats">
    <div><b>+38%</b><span>win rate</span></div>
    <div><b>4.2d</b><span>to close</span></div>
    <div><b>97%</b><span>forecast hit</span></div>
  </div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:470px;padding:24px 22px 20px;font-family:"Inter",system-ui,sans-serif;color:inherit;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 16%,transparent);
  background:linear-gradient(165deg,color-mix(in srgb,currentColor 7%,transparent),transparent 62%)}
.${v.c}-eyebrow{display:inline-flex;align-items:center;gap:7px;font-size:10.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
.${v.c}-eyebrow i{width:6px;height:6px;border-radius:50%;background:var(--accent);display:block}
.${v.c} h3{margin:10px 0 8px;font-size:${FSZ(v) === "12.5px" ? "23px" : FSZ(v) === "15px" ? "31px" : "27px"};line-height:1.12;letter-spacing:-.035em;font-weight:700;max-width:17ch}
.${v.c} p{margin:0 0 18px;font-size:12.5px;line-height:1.6;opacity:.7;max-width:44ch}
.${v.c}-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;border-top:1px solid color-mix(in srgb,currentColor 14%,transparent);padding-top:14px}
.${v.c}-stats div{display:flex;flex-direction:column;gap:2px;padding-right:8px}
.${v.c}-stats div+div{border-left:1px solid color-mix(in srgb,currentColor 10%,transparent);padding-left:12px}
.${v.c}-stats b{font-size:20px;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:var(--accent)}
.${v.c}-stats span{font-size:10.5px;letter-spacing:.04em;opacity:.6}
`,
  tw: (v) => `<section class="w-full max-w-[470px] rounded-2xl border border-black/10 bg-[linear-gradient(165deg,rgba(0,0,0,0.05),transparent_62%)] p-6">
  <span class="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#1d4ed8]">Revenue operations</span>
  <h3 class="mt-2.5 mb-2 text-[27px] font-bold leading-[1.12] tracking-tight">Every number your team argues about, in one place.</h3>
  <p class="mb-4 text-xs leading-relaxed opacity-70">Pipeline, forecasts and renewals read from the same ledger.</p>
  <div class="grid grid-cols-3 gap-2 border-t border-black/10 pt-3.5">
    <div class="flex flex-col"><b class="text-xl text-[#1d4ed8]">+38%</b><span class="text-[10.5px] opacity-60">win rate</span></div>
    <div class="flex flex-col border-l border-black/10 pl-3"><b class="text-xl text-[#1d4ed8]">4.2d</b><span class="text-[10.5px] opacity-60">to close</span></div>
    <div class="flex flex-col border-l border-black/10 pl-3"><b class="text-xl text-[#1d4ed8]">97%</b><span class="text-[10.5px] opacity-60">forecast hit</span></div>
  </div>
</section>`
});

F({
  cat: "Page pieces", slug: "pg-lookbook", name: "Agency lookbook", seed: 12, tall: true,
  note: "A studio lookbook spread: a numbered index down one side, a figure and caption on the other.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-side">
    <span class="${v.c}-mark">Atelier Nord</span>
    <ol>
      <li><i>01</i> Identity</li>
      <li><i>02</i> Campaign</li>
      <li><i>03</i> Spaces</li>
    </ol>
  </div>
  <div class="${v.c}-main">
    <div class="${v.c}-plate"><span></span></div>
    <div class="${v.c}-cap"><b>Sable House</b><em>Printed matter, 2026</em></div>
    <p>Three rooms, one paper stock. The identity follows the building and not the other way round.</p>
  </div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:470px;display:grid;grid-template-columns:88px minmax(0,1fr);gap:16px;font-family:"Inter",system-ui,sans-serif;color:inherit;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 15%,transparent);padding:14px;background:color-mix(in srgb,currentColor 3%,transparent)}
.${v.c}-side{display:flex;flex-direction:column;justify-content:space-between;border-right:1px solid color-mix(in srgb,currentColor 13%,transparent);padding-right:12px}
.${v.c}-mark{font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);line-height:1.4}
.${v.c}-side ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}
.${v.c}-side li{font-size:10.5px;letter-spacing:.04em;opacity:.72;display:flex;gap:6px}
.${v.c}-side li i{font-style:normal;font-family:var(--mono,ui-monospace);opacity:.5}
.${v.c}-main{min-width:0}
.${v.c}-plate{position:relative;overflow:hidden;border-radius:calc(${R(v)} * .6);aspect-ratio:16/10;background:
  radial-gradient(120% 90% at 20% 15%,var(--accent-soft),transparent 60%),
  linear-gradient(150deg,color-mix(in srgb,currentColor 12%,transparent),color-mix(in srgb,currentColor 4%,transparent))}
.${v.c}-plate span{position:absolute;inset:14% 24% -30% 24%;background:var(--accent);opacity:.16;border-radius:50% 50% 0 0;
  transition:transform ${DR(v)} ${EZ(v)},opacity ${DR(v)}}
.${v.c}:hover .${v.c}-plate span{transform:translateY(-6%) scale(1.04);opacity:.28}
.${v.c}-cap{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:8px 0 6px}
.${v.c}-cap b{font-size:12px;font-weight:600;letter-spacing:-.01em}
.${v.c}-cap em{font-style:normal;font-size:10px;opacity:.55;white-space:nowrap}
.${v.c}-main p{margin:0;font-size:11.5px;line-height:1.55;opacity:.68}`,
  tw: (v) => `<section class="grid w-full max-w-[470px] grid-cols-[88px_1fr] gap-4 rounded-2xl border border-black/10 bg-black/[0.03] p-3.5">
  <div class="flex flex-col justify-between border-r border-black/10 pr-3">
    <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Atelier Nord</span>
    <ol class="flex flex-col gap-2 text-[10.5px] opacity-70"><li>01 Identity</li><li>02 Campaign</li><li>03 Spaces</li></ol>
  </div>
  <div>
    <div class="aspect-[16/10] rounded-lg bg-[radial-gradient(120%_90%_at_20%_15%,#e6ebfb,transparent_60%)]"></div>
    <div class="mt-2 mb-1.5 flex justify-between text-xs"><b>Sable House</b><em class="text-[10px] not-italic opacity-55">Printed matter, 2026</em></div>
    <p class="text-[11.5px] leading-relaxed opacity-70">Three rooms, one paper stock.</p>
  </div>
</section>`
});

F({
  cat: "Page pieces", slug: "pg-editorial-split", name: "Split spread", seed: 13, tall: true,
  note: "An editorial spread: oversized headline on one half, a standfirst and byline on the other.",
  html: (v) => `<article class="${v.c}">
  <header><span>Issue 14</span><span>Long read</span></header>
  <div class="${v.c}-grid">
    <h3>The city that<br>learned to<br><em>wait</em></h3>
    <div class="${v.c}-right">
      <p>Twelve months of roadworks turned a through-route into a square. The shops that survived did it by slowing down.</p>
      <div class="${v.c}-by"><b>Marta Vogel</b><span>Photographs by Ines Roth</span></div>
    </div>
  </div>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:480px;font-family:"Inter",system-ui,sans-serif;color:inherit;padding:16px 18px 18px;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 14%,transparent)}
.${v.c} header{display:flex;justify-content:space-between;font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;opacity:.55;padding-bottom:10px;border-bottom:1px solid color-mix(in srgb,currentColor 12%,transparent)}
.${v.c}-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:16px;padding-top:14px;align-items:start}
.${v.c} h3{margin:0;font-size:${FSZ(v) === "15px" ? "30px" : FSZ(v) === "12.5px" ? "24px" : "27px"};line-height:.98;letter-spacing:-.045em;font-weight:700}
.${v.c} h3 em{font-style:italic;color:var(--accent)}
.${v.c}-right{display:flex;flex-direction:column;justify-content:space-between;gap:14px;border-left:1px solid color-mix(in srgb,currentColor 12%,transparent);padding-left:14px;min-height:100%}
.${v.c}-right p{margin:0;font-size:11.5px;line-height:1.62;opacity:.72}
.${v.c}-by{display:flex;flex-direction:column;gap:1px}
.${v.c}-by b{font-size:10.5px;font-weight:700;letter-spacing:.02em;color:var(--accent)}
.${v.c}-by span{font-size:9.5px;opacity:.5}`,
  tw: (v) => `<article class="w-full max-w-[480px] rounded-2xl border border-black/10 p-4 font-sans">
  <header class="flex justify-between border-b border-black/10 pb-2.5 text-[9.5px] uppercase tracking-[0.16em] opacity-55"><span>Issue 14</span><span>Long read</span></header>
  <div class="grid grid-cols-2 gap-4 pt-3.5">
    <h3 class="text-[27px] font-bold leading-[0.98] tracking-tighter">The city that learned to <em class="text-[#1d4ed8]">wait</em></h3>
    <div class="border-l border-black/10 pl-3.5"><p class="text-[11.5px] leading-relaxed opacity-70">Twelve months of roadworks turned a through-route into a square.</p></div>
  </div>
</article>`
});

F({
  cat: "Page pieces", slug: "pg-showcase-shelf", name: "Product shelf", seed: 14, tall: true,
  note: "A product shelf: three items with price, finish and a quick add control.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-head"><b>New this week</b><span>Free shipping over $80</span></div>
  <div class="${v.c}-row">
    <article><div class="${v.c}-ph"></div><h4>Linen tote</h4><span>$48</span></article>
    <article><div class="${v.c}-ph b"></div><h4>Canvas cap</h4><span>$36</span></article>
    <article><div class="${v.c}-ph c"></div><h4>Wool scarf</h4><span>$74</span></article>
  </div>
  <button type="button" class="${v.c}-btn">Add all three</button>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:470px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}
.${v.c}-head b{font-size:14px;font-weight:700;letter-spacing:-.02em}
.${v.c}-head span{font-size:10px;opacity:.55}
.${v.c}-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.${v.c}-row article{border:1px solid color-mix(in srgb,currentColor 13%,transparent);border-radius:calc(${R(v)} * .7);padding:7px;background:color-mix(in srgb,currentColor 3%,transparent);
  transition:transform ${DR(v)} ${EZ(v)},border-color ${DR(v)}}
.${v.c}-row article:hover{transform:translateY(-3px);border-color:var(--accent)}
.${v.c}-ph{aspect-ratio:1;border-radius:calc(${R(v)} * .5);background:
  radial-gradient(circle at 32% 28%,var(--accent-soft),transparent 66%),color-mix(in srgb,currentColor 8%,transparent)}
.${v.c}-ph.b{background:radial-gradient(circle at 70% 30%,var(--accent-soft),transparent 60%),var(--accent);opacity:.85}
.${v.c}-ph.c{background:linear-gradient(140deg,var(--accent-soft),color-mix(in srgb,currentColor 10%,transparent))}
.${v.c}-row h4{margin:7px 0 1px;font-size:11px;font-weight:600;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-row span{font-size:10.5px;opacity:.6;font-variant-numeric:tabular-nums}
.${v.c}-btn{width:100%;margin-top:9px;padding:9px;border:0;border-radius:calc(${R(v)} * .6);background:var(--accent);color:var(--accent-ink);
  font-size:11.5px;font-weight:600;font-family:inherit;cursor:pointer;transition:transform ${DR(v)} ${EZ(v)},opacity ${DR(v)}}
.${v.c}-btn:hover{transform:translateY(-1px);opacity:.92}`,
  tw: (v) => `<section class="w-full max-w-[470px]">
  <div class="mb-2.5 flex items-baseline justify-between"><b class="text-sm font-bold">New this week</b><span class="text-[10px] opacity-55">Free shipping over $80</span></div>
  <div class="grid grid-cols-3 gap-2">
    <article class="rounded-xl border border-black/10 p-2"><div class="aspect-square rounded-lg bg-[radial-gradient(circle_at_32%_28%,#e6ebfb,transparent_66%)]"></div><h4 class="mt-2 text-[11px] font-semibold">Linen tote</h4><span class="text-[10.5px] opacity-60">$48</span></article>
    <article class="rounded-xl border border-black/10 p-2"><div class="aspect-square rounded-lg bg-[#1d4ed8]/80"></div><h4 class="mt-2 text-[11px] font-semibold">Canvas cap</h4><span class="text-[10.5px] opacity-60">$36</span></article>
    <article class="rounded-xl border border-black/10 p-2"><div class="aspect-square rounded-lg bg-[#e6ebfb]"></div><h4 class="mt-2 text-[11px] font-semibold">Wool scarf</h4><span class="text-[10.5px] opacity-60">$74</span></article>
  </div>
  <button class="mt-2.5 w-full rounded-lg bg-[#1d4ed8] py-2.5 text-[11.5px] font-semibold text-white">Add all three</button>
</section>`
});

/* ---------------- Customer Designs ---------------- */

F({
  cat: "Customer Designs", slug: "cs-quote-wall", name: "Quote wall", seed: 15, tall: true,
  note: "A wall of short customer quotes in staggered columns, each with a name and a role.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-col">
    <blockquote><p>"We stopped rebuilding the same report every Monday."</p><cite>Priya N. <span>Ops lead</span></cite></blockquote>
    <blockquote><p>"Four hours a week back, and nobody asked for a new tool."</p><cite>Tom R. <span>Studio manager</span></cite></blockquote>
  </div>
  <div class="${v.c}-col up">
    <blockquote><p>"The invoices finally match the hours."</p><cite>Ana L. <span>Finance</span></cite></blockquote>
    <blockquote><p>"Onboarding took one call."</p><cite>Dev S. <span>Founder</span></cite></blockquote>
    <blockquote><p>"Our clients noticed before we announced it."</p><cite>Kai M. <span>Partner</span></cite></blockquote>
  </div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:470px;display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-col{display:flex;flex-direction:column;gap:8px}
.${v.c}-col.up{margin-top:-16px}
.${v.c} blockquote{margin:0;padding:11px 12px;border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:color-mix(in srgb,currentColor 3.5%,transparent);transition:border-color ${DR(v)} ${EZ(v)},transform ${DR(v)} ${EZ(v)}}
.${v.c} blockquote:hover{border-color:var(--accent);transform:translateY(-2px)}
.${v.c} p{margin:0 0 8px;font-size:11.5px;line-height:1.5;letter-spacing:-.005em}
.${v.c} cite{font-style:normal;display:flex;flex-direction:column;gap:1px;font-size:10px;font-weight:600;color:var(--accent)}
.${v.c} cite span{font-weight:400;opacity:.55}`,
  tw: (v) => `<section class="grid w-full max-w-[470px] grid-cols-2 gap-2">
  <div class="flex flex-col gap-2">
    <blockquote class="rounded-xl border border-black/10 bg-black/[0.035] p-3 text-[11.5px] leading-snug">"We stopped rebuilding the same report every Monday."<cite class="mt-2 block text-[10px] font-semibold not-italic text-[#1d4ed8]">Priya N.</cite></blockquote>
    <blockquote class="rounded-xl border border-black/10 bg-black/[0.035] p-3 text-[11.5px] leading-snug">"Four hours a week back."<cite class="mt-2 block text-[10px] font-semibold not-italic text-[#1d4ed8]">Tom R.</cite></blockquote>
  </div>
  <div class="flex -translate-y-2 flex-col gap-2">
    <blockquote class="rounded-xl border border-black/10 bg-black/[0.035] p-3 text-[11.5px] leading-snug">"The invoices finally match the hours."<cite class="mt-2 block text-[10px] font-semibold not-italic text-[#1d4ed8]">Ana L.</cite></blockquote>
    <blockquote class="rounded-xl border border-black/10 bg-black/[0.035] p-3 text-[11.5px] leading-snug">"Onboarding took one call."<cite class="mt-2 block text-[10px] font-semibold not-italic text-[#1d4ed8]">Dev S.</cite></blockquote>
  </div>
</section>`
});

F({
  cat: "Customer Designs", slug: "cs-logo-strip", name: "Logo strip", seed: 16,
  note: "A trusted-by strip of drawn wordmarks that drift on hover, with a quiet label.",
  html: (v) => `<section class="${v.c}">
  <p>Working with teams at</p>
  <div class="${v.c}-row">
    <span class="${v.c}-l1">NORTHWIND</span>
    <span class="${v.c}-l2">Kite ◇ Co</span>
    <span class="${v.c}-l3">har·bor</span>
    <span class="${v.c}-l4">PAXTON</span>
    <span class="${v.c}-l5">Fieldnote</span>
  </div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:470px;font-family:"Inter",system-ui,sans-serif;color:inherit;padding:14px 16px;border-radius:${R(v)};
  border:1px dashed color-mix(in srgb,currentColor 18%,transparent)}
.${v.c} p{margin:0 0 10px;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;opacity:.5}
.${v.c}-row{display:flex;flex-wrap:wrap;align-items:center;gap:14px 18px}
.${v.c}-row span{opacity:.62;transition:opacity ${DR(v)},transform ${DR(v)} ${EZ(v)},color ${DR(v)};cursor:default}
.${v.c}-row span:hover{opacity:1;color:var(--accent);transform:translateY(-1px)}
.${v.c}-l1{font-size:12px;font-weight:800;letter-spacing:.14em}
.${v.c}-l2{font-size:13px;font-weight:500;font-style:italic}
.${v.c}-l3{font-size:14px;font-weight:600;letter-spacing:-.03em}
.${v.c}-l4{font-size:11px;font-weight:700;letter-spacing:.24em}
.${v.c}-l5{font-size:13px;font-family:Georgia,serif}`,
  tw: (v) => `<section class="w-full max-w-[470px] rounded-2xl border border-dashed border-black/20 p-4">
  <p class="mb-2.5 text-[9.5px] uppercase tracking-[0.18em] opacity-50">Working with teams at</p>
  <div class="flex flex-wrap items-center gap-x-4 gap-y-3.5 opacity-60">
    <span class="text-xs font-extrabold tracking-[0.14em]">NORTHWIND</span>
    <span class="text-[13px] italic">Kite ◇ Co</span>
    <span class="text-sm font-semibold tracking-tight">har·bor</span>
    <span class="text-[11px] font-bold tracking-[0.24em]">PAXTON</span>
  </div>
</section>`
});

F({
  cat: "Customer Designs", slug: "cs-case-outcome", name: "Case outcome card", seed: 17,
  note: "A studio case card that leads with the client, the work, and the outcome in numbers.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-top"><span class="${v.c}-tag">Case</span><span>2026</span></div>
  <h4>Halden Freight</h4>
  <p>Dispatch rebuilt around one screen, from quote to signed manifest.</p>
  <dl>
    <div><dt>Bookings</dt><dd>+62%</dd></div>
    <div><dt>Support</dt><dd>−41%</dd></div>
  </dl>
  <a href="#">Read the case <i>→</i></a>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:360px;font-family:"Inter",system-ui,sans-serif;color:inherit;padding:16px 17px;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 14%,transparent);background:color-mix(in srgb,currentColor 3%,transparent);
  transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)},border-color ${DR(v)}}
.${v.c}:hover{transform:translateY(-3px);border-color:var(--accent);box-shadow:0 18px 34px -26px color-mix(in srgb,currentColor 70%,transparent)}
.${v.c}-top{display:flex;justify-content:space-between;align-items:center;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;opacity:.55}
.${v.c}-tag{color:var(--accent);opacity:1;font-weight:700}
.${v.c} h4{margin:8px 0 5px;font-size:15px;font-weight:700;letter-spacing:-.025em}
.${v.c} p{margin:0 0 12px;font-size:11.5px;line-height:1.55;opacity:.68}
.${v.c} dl{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px;padding-top:10px;border-top:1px solid color-mix(in srgb,currentColor 12%,transparent)}
.${v.c} dl div{display:flex;flex-direction:column;gap:1px}
.${v.c} dt{font-size:9.5px;text-transform:uppercase;letter-spacing:.1em;opacity:.5}
.${v.c} dd{margin:0;font-size:17px;font-weight:600;letter-spacing:-.03em;color:var(--accent);font-variant-numeric:tabular-nums}
.${v.c} a{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:inherit;text-decoration:none;border-bottom:1px solid var(--accent);padding-bottom:1px}
.${v.c} a i{font-style:normal;transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}:hover a i{transform:translateX(3px)}`,
  tw: (v) => `<article class="w-full max-w-[360px] rounded-2xl border border-black/10 bg-black/[0.03] p-4">
  <div class="flex items-center justify-between text-[9.5px] uppercase tracking-[0.12em] opacity-55"><span class="font-bold text-[#1d4ed8] opacity-100">Case</span><span>2026</span></div>
  <h4 class="mb-1.5 mt-2 text-[15px] font-bold tracking-tight">Halden Freight</h4>
  <p class="mb-3 text-[11.5px] leading-relaxed opacity-70">Dispatch rebuilt around one screen.</p>
  <dl class="grid grid-cols-2 gap-2 border-t border-black/10 pt-2.5">
    <div><dt class="text-[9.5px] uppercase tracking-widest opacity-50">Bookings</dt><dd class="text-[17px] font-semibold text-[#1d4ed8]">+62%</dd></div>
    <div><dt class="text-[9.5px] uppercase tracking-widest opacity-50">Support</dt><dd class="text-[17px] font-semibold text-[#1d4ed8]">−41%</dd></div>
  </dl>
  <a href="#" class="text-[11px] font-semibold underline decoration-[#1d4ed8] underline-offset-2">Read the case →</a>
</article>`
});

F({
  cat: "Customer Designs", slug: "cs-review-row", name: "Review row", seed: 18,
  note: "A verified review row with stars, a short body and a rating summary on the right.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-score"><b>4.9</b><span>out of 5</span></div>
  <div class="${v.c}-body">
    <div class="${v.c}-stars" aria-label="5 out of 5">★★★★★</div>
    <p>"Ordered on Thursday, wearing it on Saturday. The fit notes on the product page were right."</p>
    <div class="${v.c}-who"><b>Lena Ortiz</b><span>Verified buyer</span></div>
  </div>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:470px;display:grid;grid-template-columns:74px minmax(0,1fr);gap:14px;font-family:"Inter",system-ui,sans-serif;color:inherit;
  padding:14px;border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 13%,transparent)}
.${v.c}-score{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;border-right:1px solid color-mix(in srgb,currentColor 12%,transparent);padding-right:12px}
.${v.c}-score b{font-size:24px;font-weight:700;letter-spacing:-.04em;color:var(--accent);line-height:1;font-variant-numeric:tabular-nums}
.${v.c}-score span{font-size:9px;text-transform:uppercase;letter-spacing:.08em;opacity:.5}
.${v.c}-stars{color:var(--accent);font-size:12px;letter-spacing:2px;line-height:1}
.${v.c}-body p{margin:6px 0 9px;font-size:11.5px;line-height:1.55;opacity:.75}
.${v.c}-who{display:flex;gap:7px;align-items:baseline;font-size:10px}
.${v.c}-who b{font-weight:600}
.${v.c}-who span{opacity:.5}
.${v.c}:hover .${v.c}-stars{color:var(--accent)}`,
  tw: (v) => `<article class="grid w-full max-w-[470px] grid-cols-[74px_1fr] gap-3.5 rounded-2xl border border-black/10 p-3.5">
  <div class="flex flex-col items-center justify-center border-r border-black/10 pr-3"><b class="text-2xl font-bold leading-none text-[#1d4ed8]">4.9</b><span class="text-[9px] uppercase tracking-wider opacity-50">out of 5</span></div>
  <div><div class="text-xs tracking-[2px] text-[#1d4ed8]">★★★★★</div><p class="my-1.5 text-[11.5px] leading-relaxed opacity-75">"Ordered on Thursday, wearing it on Saturday."</p><div class="text-[10px]"><b>Lena Ortiz</b> <span class="opacity-50">Verified buyer</span></div></div>
</article>`
});

/* ---------------- Bento & Pricing ---------------- */

F({
  cat: "Bento & Pricing", slug: "bp-bento-hero", name: "Bento hero", seed: 19, tall: true,
  note: "A bento hero: one wide tile with a claim, four small tiles with proof points.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-big"><span>Ops platform</span><h4>One board, every job.</h4><div class="${v.c}-meter"><i></i></div></div>
  <div><b>12k</b><span>jobs a week</span></div>
  <div><b>4.8</b><span>crew rating</span></div>
  <div><b>0</b><span>double bookings</span></div>
  <div class="${v.c}-acc"><b>99.9%</b><span>uptime</span></div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:460px;display:grid;grid-template-columns:repeat(4,1fr);gap:7px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}>div{border:1px solid color-mix(in srgb,currentColor 13%,transparent);border-radius:calc(${R(v)} * .8);padding:10px 11px;background:color-mix(in srgb,currentColor 3%,transparent);
  display:flex;flex-direction:column;justify-content:flex-end;min-height:64px;transition:border-color ${DR(v)},transform ${DR(v)} ${EZ(v)}}
.${v.c}>div:hover{border-color:var(--accent);transform:translateY(-2px)}
.${v.c}-big{grid-column:1 / -1;min-height:120px;justify-content:space-between!important;background:
  linear-gradient(160deg,color-mix(in srgb,var(--accent) 22%,transparent),transparent 70%),color-mix(in srgb,currentColor 4%,transparent)!important}
.${v.c}-big span{font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}
.${v.c}-big h4{margin:6px 0 0;font-size:21px;line-height:1.1;letter-spacing:-.035em;font-weight:700;max-width:12ch}
.${v.c}-meter{height:4px;border-radius:2px;background:color-mix(in srgb,currentColor 12%,transparent);margin-top:12px;overflow:hidden}
.${v.c}-meter i{display:block;height:100%;width:68%;background:var(--accent);border-radius:2px}
.${v.c} b{font-size:17px;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.${v.c} span{font-size:9.5px;opacity:.55;letter-spacing:.02em}
.${v.c}-acc b{color:var(--accent)}`,
  tw: (v) => `<section class="grid w-full max-w-[460px] grid-cols-4 gap-2">
  <div class="col-span-4 rounded-2xl border border-black/10 bg-[linear-gradient(160deg,rgba(29,78,216,0.18),transparent_70%)] p-3.5">
    <span class="text-[9.5px] uppercase tracking-[0.16em] text-[#1d4ed8]">Ops platform</span>
    <h4 class="mt-1.5 text-[21px] font-bold leading-tight tracking-tight">One board, every job.</h4>
  </div>
  <div class="rounded-xl border border-black/10 p-2.5"><b class="text-[17px] font-bold">12k</b><span class="text-[9.5px] opacity-55">jobs a week</span></div>
  <div class="rounded-xl border border-black/10 p-2.5"><b class="text-[17px] font-bold">4.8</b><span class="text-[9.5px] opacity-55">crew rating</span></div>
  <div class="rounded-xl border border-black/10 p-2.5"><b class="text-[17px] font-bold">0</b><span class="text-[9.5px] opacity-55">double bookings</span></div>
  <div class="rounded-xl border border-black/10 p-2.5"><b class="text-[17px] font-bold text-[#1d4ed8]">99.9%</b><span class="text-[9.5px] opacity-55">uptime</span></div>
</section>`
});

F({
  cat: "Bento & Pricing", slug: "bp-plan-toggle", name: "Plan with toggle", seed: 20, tall: true,
  note: "A single plan card with a monthly and yearly switch that rewrites the price and the note.",
  html: (v) => `<article class="${v.c}">
  <header><b>Studio</b><span class="${v.c}-save">Save 20% yearly</span></header>
  <div class="${v.c}-price"><em>$</em><b data-price>29</b><span data-per>/month</span></div>
  <p data-note>Billed monthly, cancel any time.</p>
  <div class="${v.c}-toggle" role="group" aria-label="Billing period">
    <button type="button" data-plan="month" class="on">Monthly</button>
    <button type="button" data-plan="year">Yearly</button>
  </div>
  <ul><li>Unlimited projects</li><li>Two editors</li><li>Export to code</li></ul>
  <button type="button" class="${v.c}-cta">Start the trial</button>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif;color:inherit;padding:17px 16px;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 15%,transparent);background:color-mix(in srgb,currentColor 3.5%,transparent)}
.${v.c} header{display:flex;justify-content:space-between;align-items:center;gap:8px}
.${v.c} header b{font-size:13px;font-weight:700}
.${v.c}-save{font-size:9px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);border:1px solid color-mix(in srgb,var(--accent) 40%,transparent);border-radius:4px;padding:2px 5px}
.${v.c}-price{display:flex;align-items:baseline;gap:2px;margin:10px 0 2px}
.${v.c}-price em{font-style:normal;font-size:16px;opacity:.6}
.${v.c}-price b{font-size:38px;font-weight:700;letter-spacing:-.05em;line-height:1;font-variant-numeric:tabular-nums}
.${v.c}-price span{font-size:11px;opacity:.55}
.${v.c}>p{margin:0 0 12px;font-size:10.5px;opacity:.6}
.${v.c}-toggle{display:flex;background:color-mix(in srgb,currentColor 7%,transparent);border-radius:999px;padding:2px;margin-bottom:12px}
.${v.c}-toggle button{flex:1;border:0;background:transparent;border-radius:999px;padding:6px 8px;font:inherit;font-size:10.5px;font-weight:600;color:inherit;opacity:.6;cursor:pointer;transition:background ${DR(v)},opacity ${DR(v)}}
.${v.c}-toggle button.on{background:var(--accent);color:var(--accent-ink);opacity:1}
.${v.c} ul{list-style:none;margin:0 0 14px;padding:0;display:flex;flex-direction:column;gap:6px}
.${v.c} li{font-size:11px;opacity:.72;padding-left:16px;position:relative}
.${v.c} li::before{content:"✓";position:absolute;left:0;color:var(--accent);font-size:10px}
.${v.c}-cta{width:100%;padding:10px;border:0;border-radius:calc(${R(v)} * .55);background:var(--accent);color:var(--accent-ink);font:inherit;font-size:11.5px;font-weight:600;cursor:pointer;transition:opacity ${DR(v)}}
.${v.c}-cta:hover{opacity:.9}`,
  wire: (v) => `var card = root.querySelector(".${v.c}");
var price = card.querySelector("[data-price]");
var per = card.querySelector("[data-per]");
var note = card.querySelector("[data-note]");
var btns = card.querySelectorAll(".${v.c}-toggle button");
var plans = { month: { p: "29", per: "/month", note: "Billed monthly, cancel any time." },
  year: { p: "278", per: "/year", note: "Billed once a year. Two months free." } };
btns.forEach(function (b) {
  b.addEventListener("click", function () {
    btns.forEach(function (x) { x.classList.toggle("on", x === b); });
    var d = plans[b.dataset.plan];
    price.textContent = d.p; per.textContent = d.per; note.textContent = d.note;
  });
});`,
  tw: (v) => `<article class="w-full max-w-[330px] rounded-2xl border border-black/10 bg-black/[0.035] p-4">
  <header class="flex items-center justify-between"><b class="text-[13px] font-bold">Studio</b><span class="rounded border border-[#1d4ed8]/40 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#1d4ed8]">Save 20% yearly</span></header>
  <div class="mt-2.5 flex items-baseline gap-0.5"><em class="text-base not-italic opacity-60">$</em><b class="text-[38px] font-bold leading-none tracking-tighter">29</b><span class="text-[11px] opacity-55">/month</span></div>
  <p class="mb-3 mt-0.5 text-[10.5px] opacity-60">Billed monthly, cancel any time.</p>
  <div class="mb-3 flex rounded-full bg-black/5 p-0.5"><button class="flex-1 rounded-full bg-[#1d4ed8] py-1.5 text-[10.5px] font-semibold text-white">Monthly</button><button class="flex-1 py-1.5 text-[10.5px] font-semibold opacity-60">Yearly</button></div>
  <ul class="mb-3.5 space-y-1.5 text-[11px] opacity-70"><li>Unlimited projects</li><li>Two editors</li><li>Export to code</li></ul>
  <button class="w-full rounded-lg bg-[#1d4ed8] py-2.5 text-[11.5px] font-semibold text-white">Start the trial</button>
</article>`
});

F({
  cat: "Bento & Pricing", slug: "bp-usage-meter", name: "Usage meter", seed: 21,
  note: "A quota card with three meters, each showing what is used and what is left.",
  html: (v) => `<article class="${v.c}">
  <header><b>Workspace usage</b><span>Renews 1 Dec</span></header>
  <div class="${v.c}-m"><div><span>Seats</span><em>12 of 20</em></div><div class="${v.c}-bar"><i style="width:60%"></i></div></div>
  <div class="${v.c}-m"><div><span>Builds</span><em>840 of 1,000</em></div><div class="${v.c}-bar"><i style="width:84%" class="hot"></i></div></div>
  <div class="${v.c}-m"><div><span>Storage</span><em>18 of 50 GB</em></div><div class="${v.c}-bar"><i style="width:36%"></i></div></div>
  <button type="button" class="${v.c}-cta">Add seats</button>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;font-family:"Inter",system-ui,sans-serif;color:inherit;padding:15px 16px;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 14%,transparent)}
.${v.c} header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px}
.${v.c} header b{font-size:12.5px;font-weight:700}
.${v.c} header span{font-size:9.5px;opacity:.5}
.${v.c}-m{margin-bottom:10px}
.${v.c}-m div:first-child{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px;font-size:10.5px}
.${v.c}-m span{opacity:.62}
.${v.c}-m em{font-style:normal;font-variant-numeric:tabular-nums;font-size:10px;font-weight:600}
.${v.c}-bar{height:5px;border-radius:3px;background:color-mix(in srgb,currentColor 10%,transparent);overflow:hidden}
.${v.c}-bar i{display:block;height:100%;background:var(--accent);border-radius:3px;transition:width ${DR(v)} ${EZ(v)}}
.${v.c}-bar i.hot{opacity:.9}
.${v.c}-cta{width:100%;margin-top:4px;padding:8px;border:1px solid color-mix(in srgb,currentColor 20%,transparent);border-radius:calc(${R(v)} * .55);background:transparent;color:inherit;
  font:inherit;font-size:11px;font-weight:600;cursor:pointer;transition:border-color ${DR(v)},background ${DR(v)}}
.${v.c}-cta:hover{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 10%,transparent)}`,
  tw: (v) => `<article class="w-full max-w-[340px] rounded-2xl border border-black/10 p-4">
  <header class="mb-3 flex justify-between text-xs"><b class="font-bold">Workspace usage</b><span class="text-[9.5px] opacity-50">Renews 1 Dec</span></header>
  <div class="mb-2.5 text-[10.5px]"><div class="mb-1 flex justify-between opacity-70"><span>Seats</span><em class="not-italic">12 of 20</em></div><div class="h-1.5 rounded bg-black/10"><div class="h-full w-3/5 rounded bg-[#1d4ed8]"></div></div></div>
  <div class="mb-2.5 text-[10.5px]"><div class="mb-1 flex justify-between opacity-70"><span>Builds</span><em class="not-italic">840 of 1,000</em></div><div class="h-1.5 rounded bg-black/10"><div class="h-full w-[84%] rounded bg-[#1d4ed8]"></div></div></div>
  <button class="mt-1 w-full rounded-lg border border-black/20 py-2 text-[11px] font-semibold">Add seats</button>
</article>`
});

F({
  cat: "Bento & Pricing", slug: "bp-compare-row", name: "Plan compare", seed: 22, tall: true,
  note: "Three plans in a comparison table with a highlighted middle column and row ticks.",
  html: (v) => `<div class="${v.c}">
  <table>
    <thead><tr><th></th><th>Solo</th><th class="pick">Team</th><th>Firm</th></tr></thead>
    <tbody>
      <tr><th>Projects</th><td>3</td><td class="pick">Unlimited</td><td>Unlimited</td></tr>
      <tr><th>Editors</th><td>1</td><td class="pick">10</td><td>50</td></tr>
      <tr><th>SSO</th><td>·</td><td class="pick">·</td><td>✓</td></tr>
      <tr><th>Price</th><td>$9</td><td class="pick">$29</td><td>$79</td></tr>
    </tbody>
  </table>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:460px;font-family:"Inter",system-ui,sans-serif;color:inherit;border:1px solid color-mix(in srgb,currentColor 14%,transparent);border-radius:${R(v)};overflow:hidden}
.${v.c} table{width:100%;border-collapse:collapse;font-size:11px}
.${v.c} th,.${v.c} td{padding:8px 9px;text-align:center;border-bottom:1px solid color-mix(in srgb,currentColor 9%,transparent);font-variant-numeric:tabular-nums}
.${v.c} thead th{font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;opacity:.6;font-weight:700;padding-top:10px}
.${v.c} tbody th{text-align:left;font-weight:500;opacity:.7;font-size:10.5px}
.${v.c} tbody tr:last-child th,.${v.c} tbody tr:last-child td{border-bottom:0}
.${v.c} td.pick{background:color-mix(in srgb,var(--accent) 9%,transparent);font-weight:600}
.${v.c} thead th.pick{background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent);opacity:1}
.${v.c} tbody tr:hover td{background:color-mix(in srgb,currentColor 4%,transparent)}
.${v.c} tbody tr:hover td.pick{background:color-mix(in srgb,var(--accent) 14%,transparent)}`,
  tw: (v) => `<div class="w-full max-w-[460px] overflow-hidden rounded-2xl border border-black/10">
  <table class="w-full border-collapse text-[11px] text-center">
    <thead><tr class="text-[9.5px] uppercase tracking-widest opacity-60"><th></th><th class="py-2.5">Solo</th><th class="bg-[#1d4ed8]/15 py-2.5 text-[#1d4ed8]">Team</th><th>Firm</th></tr></thead>
    <tbody>
      <tr><th class="py-2 text-left opacity-70">Projects</th><td>3</td><td class="bg-[#1d4ed8]/10 font-semibold">Unlimited</td><td>Unlimited</td></tr>
      <tr><th class="py-2 text-left opacity-70">Editors</th><td>1</td><td class="bg-[#1d4ed8]/10 font-semibold">10</td><td>50</td></tr>
      <tr><th class="py-2 text-left opacity-70">Price</th><td>$9</td><td class="bg-[#1d4ed8]/10 font-semibold">$29</td><td>$79</td></tr>
    </tbody>
  </table>
</div>`
});

/* ---------------- Editorial & Type ---------------- */

F({
  cat: "Editorial & Type", slug: "ed-dropcap-feature", name: "Drop cap feature", seed: 23, tall: true,
  note: "A feature opener with a raised drop cap, a standfirst and a rule that holds the column.",
  html: (v) => `<article class="${v.c}">
  <span class="${v.c}-kick">Field report</span>
  <h3>A quiet year in the<br>workshop</h3>
  <p class="${v.c}-stand">Twelve months, four benches, and one rule nobody wrote down.</p>
  <p class="${v.c}-body">T<span>he</span> first thing you notice is the noise, or the lack of it. Saws stop at four. The radio goes on after that, and the last hour is for the things that never get invoiced.</p>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:440px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-kick{font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:700}
.${v.c} h3{margin:8px 0 8px;font-size:${FSZ(v) === "15px" ? "28px" : FSZ(v) === "12.5px" ? "21px" : "25px"};line-height:1.06;letter-spacing:-.04em;font-weight:700}
.${v.c}-stand{margin:0 0 12px;padding-bottom:12px;border-bottom:1px solid color-mix(in srgb,currentColor 14%,transparent);font-size:12.5px;line-height:1.5;opacity:.72}
.${v.c}-body{margin:0;font-size:11.5px;line-height:1.7;opacity:.82}
.${v.c}-body>span{float:left;font-size:34px;line-height:.8;font-weight:700;margin:2px 4px 0 0;color:var(--accent);letter-spacing:-.04em}
.${v.c}-body>span::first-letter{text-transform:uppercase}`,
  tw: (v) => `<article class="w-full max-w-[440px] font-sans">
  <span class="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">Field report</span>
  <h3 class="mb-2 mt-2 text-[25px] font-bold leading-tight tracking-tight">A quiet year in the workshop</h3>
  <p class="mb-3 border-b border-black/10 pb-3 text-[12.5px] leading-snug opacity-70">Twelve months, four benches, one rule nobody wrote down.</p>
  <p class="text-[11.5px] leading-relaxed opacity-80"><span class="float-left mr-1 text-[34px] font-bold leading-[0.8] text-[#1d4ed8]">T</span>he first thing you notice is the noise.</p>
</article>`
});

F({
  cat: "Editorial & Type", slug: "ed-index-ledger", name: "Index ledger", seed: 24,
  note: "A contents list with dotted leaders, page numbers and a current-entry marker.",
  html: (v) => `<nav class="${v.c}" aria-label="Contents">
  <p>Contents</p>
  <ol>
    <li><a href="#"><span>01</span> The room before the meeting <i></i><b>04</b></a></li>
    <li class="now"><a href="#"><span>02</span> Notes on a slow build <i></i><b>11</b></a></li>
    <li><a href="#"><span>03</span> What the ledger said <i></i><b>23</b></a></li>
    <li><a href="#"><span>04</span> Nine months of returns <i></i><b>38</b></a></li>
  </ol>
</nav>`,
  css: (v) => `.${v.c}{width:100%;max-width:420px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}>p{margin:0 0 8px;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;opacity:.5}
.${v.c} ol{list-style:none;margin:0;padding:0;border-top:1px solid color-mix(in srgb,currentColor 14%,transparent)}
.${v.c} li{border-bottom:1px solid color-mix(in srgb,currentColor 10%,transparent)}
.${v.c} a{display:flex;align-items:baseline;gap:9px;padding:9px 2px;text-decoration:none;color:inherit;font-size:12px;transition:color ${DR(v)},padding-left ${DR(v)} ${EZ(v)}}
.${v.c} a:hover{color:var(--accent);padding-left:6px}
.${v.c} a span{font-family:ui-monospace,monospace;font-size:9.5px;opacity:.45;flex:none}
.${v.c} a i{flex:1;border-bottom:1px dotted color-mix(in srgb,currentColor 30%,transparent);transform:translateY(-3px)}
.${v.c} a b{font-weight:600;font-variant-numeric:tabular-nums;opacity:.7;flex:none}
.${v.c} li.now a{color:var(--accent);font-weight:600}
.${v.c} li.now a span,.${v.c} li.now a b{opacity:1}`,
  tw: (v) => `<nav class="w-full max-w-[420px] text-xs">
  <p class="mb-2 text-[9.5px] uppercase tracking-[0.18em] opacity-50">Contents</p>
  <ol class="border-t border-black/10">
    <li class="border-b border-black/10"><a class="flex items-baseline gap-2 py-2 text-[#1d4ed8]" href="#">01 The room before the meeting</a></li>
    <li class="border-b border-black/10"><a class="flex items-baseline gap-2 py-2" href="#">02 Notes on a slow build</a></li>
    <li class="border-b border-black/10"><a class="flex items-baseline gap-2 py-2" href="#">03 What the ledger said</a></li>
  </ol>
</nav>`
});

F({
  cat: "Editorial & Type", slug: "ed-pull-quote", name: "Pull quote", seed: 25,
  note: "A pull quote set against a heavy rule, with the attribution under it.",
  html: (v) => `<figure class="${v.c}">
  <blockquote>We spent the first month<br>doing nothing but<br><em>listening</em>.</blockquote>
  <figcaption><b>Ruth Achterberg</b><span>Founder, Halden</span></figcaption>
</figure>`,
  css: (v) => `.${v.c}{margin:0;width:100%;max-width:430px;font-family:"Inter",system-ui,sans-serif;color:inherit;padding-left:16px;border-left:3px solid var(--accent)}
.${v.c} blockquote{margin:0 0 12px;font-size:${FSZ(v) === "15px" ? "26px" : FSZ(v) === "12.5px" ? "19px" : "22px"};line-height:1.18;letter-spacing:-.035em;font-weight:600}
.${v.c} blockquote em{font-style:italic;color:var(--accent)}
.${v.c} figcaption{display:flex;flex-direction:column;gap:1px}
.${v.c} figcaption b{font-size:11px;font-weight:700}
.${v.c} figcaption span{font-size:10px;opacity:.55}
.${v.c}:hover blockquote{transition:color ${DR(v)}}`,
  tw: (v) => `<figure class="w-full max-w-[430px] border-l-[3px] border-[#1d4ed8] pl-4">
  <blockquote class="mb-3 text-[22px] font-semibold leading-tight tracking-tight">We spent the first month doing nothing but <em class="text-[#1d4ed8]">listening</em>.</blockquote>
  <figcaption class="text-[11px]"><b>Ruth Achterberg</b><span class="block text-[10px] opacity-55">Founder, Halden</span></figcaption>
</figure>`
});

F({
  cat: "Editorial & Type", slug: "ed-caption-grid", name: "Caption grid", seed: 26, tall: true,
  note: "A four-figure plate grid with numbers, captions and a shared note at the foot.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-cells">
    <figure><div></div><figcaption><b>01</b> Bench, north wall</figcaption></figure>
    <figure><div class="b"></div><figcaption><b>02</b> Clamp rack</figcaption></figure>
    <figure><div class="c"></div><figcaption><b>03</b> Offcut shelf</figcaption></figure>
    <figure><div class="d"></div><figcaption><b>04</b> Glue pot</figcaption></figure>
  </div>
  <p>Plates 01 to 04, shot on a Thursday afternoon in the workshop.</p>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:440px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-cells{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.${v.c} figure{margin:0;min-width:0}
.${v.c} figure>div{aspect-ratio:4/3;border-radius:calc(${R(v)} * .5);background:
  linear-gradient(150deg,color-mix(in srgb,currentColor 12%,transparent),color-mix(in srgb,currentColor 3%,transparent))}
.${v.c} figure>div.b{background:radial-gradient(circle at 40% 40%,var(--accent-soft),transparent 62%),color-mix(in srgb,currentColor 8%,transparent)}
.${v.c} figure>div.c{background:linear-gradient(20deg,var(--accent),transparent 70%);opacity:.75}
.${v.c} figure>div.d{background:conic-gradient(from 210deg,var(--accent-soft),transparent 40%,color-mix(in srgb,currentColor 10%,transparent))}
.${v.c} figcaption{display:flex;gap:5px;margin-top:4px;font-size:9.5px;opacity:.65;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c} figcaption b{font-family:ui-monospace,monospace;font-weight:500;opacity:.6}
.${v.c}>p{margin:8px 0 0;font-size:9.5px;opacity:.45;letter-spacing:.01em}`,
  tw: (v) => `<section class="w-full max-w-[440px]">
  <div class="grid grid-cols-2 gap-1.5">
    <figure><div class="aspect-[4/3] rounded-lg bg-black/10"></div><figcaption class="mt-1 text-[9.5px] opacity-65">01 Bench, north wall</figcaption></figure>
    <figure><div class="aspect-[4/3] rounded-lg bg-[#e6ebfb]"></div><figcaption class="mt-1 text-[9.5px] opacity-65">02 Clamp rack</figcaption></figure>
  </div>
</section>`
});

/* ---------------- Card effects ---------------- */

F({
  cat: "Card effects", slug: "card-analytics", name: "Analytics card", seed: 27,
  note: "A fintech card with a figure, a delta, and a bar chart drawn in the accent.",
  html: (v) => `<article class="${v.c}">
  <header><span>Net revenue</span><em>Last 30 days</em></header>
  <div class="${v.c}-fig"><b>$84,120</b><span>+12.4%</span></div>
  <div class="${v.c}-chart">
    <i style="height:34%"></i><i style="height:48%"></i><i style="height:41%"></i><i style="height:62%"></i>
    <i style="height:55%"></i><i style="height:74%"></i><i style="height:68%"></i><i style="height:88%"></i>
    <i style="height:79%"></i><i style="height:96%"></i>
  </div>
  <footer><span>Jan</span><span>Mar</span><span>May</span></footer>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;color:inherit;padding:15px 16px 12px;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 14%,transparent);background:color-mix(in srgb,currentColor 3%,transparent)}
.${v.c} header{display:flex;justify-content:space-between;align-items:baseline}
.${v.c} header span{font-size:10px;letter-spacing:.1em;text-transform:uppercase;opacity:.55}
.${v.c} header em{font-style:normal;font-size:9.5px;opacity:.4}
.${v.c}-fig{display:flex;align-items:baseline;gap:8px;margin:6px 0 12px}
.${v.c}-fig b{font-size:26px;font-weight:700;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.${v.c}-fig span{font-size:10.5px;font-weight:700;color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,transparent);padding:2px 5px;border-radius:4px}
.${v.c}-chart{display:flex;align-items:flex-end;gap:4px;height:64px}
.${v.c}-chart i{flex:1;background:var(--accent);opacity:.28;border-radius:2px 2px 0 0;transition:opacity ${DR(v)},height ${DR(v)} ${EZ(v)}}
.${v.c}-chart i:nth-child(n+7){opacity:.55}
.${v.c}-chart i:last-child{opacity:.95}
.${v.c}:hover .${v.c}-chart i{opacity:.7}
.${v.c} footer{display:flex;justify-content:space-between;margin-top:5px;font-size:9px;opacity:.4}`,
  tw: (v) => `<article class="w-full max-w-[320px] rounded-2xl border border-black/10 bg-black/[0.03] p-4">
  <header class="flex justify-between text-[10px] uppercase tracking-widest opacity-55"><span>Net revenue</span><em class="not-italic opacity-70">30 days</em></header>
  <div class="mb-3 mt-1.5 flex items-baseline gap-2"><b class="text-[26px] font-bold tracking-tight">$84,120</b><span class="rounded bg-[#1d4ed8]/15 px-1.5 py-0.5 text-[10.5px] font-bold text-[#1d4ed8]">+12.4%</span></div>
  <div class="flex h-16 items-end gap-1">
    <i class="h-[34%] flex-1 rounded-t bg-[#1d4ed8]/30"></i><i class="h-[48%] flex-1 rounded-t bg-[#1d4ed8]/30"></i><i class="h-[62%] flex-1 rounded-t bg-[#1d4ed8]/30"></i><i class="h-[74%] flex-1 rounded-t bg-[#1d4ed8]/60"></i><i class="h-[88%] flex-1 rounded-t bg-[#1d4ed8]/60"></i><i class="h-[96%] flex-1 rounded-t bg-[#1d4ed8]"></i>
  </div>
</article>`
});

F({
  cat: "Card effects", slug: "card-stack-peel", name: "Stacked card peel", seed: 28,
  note: "Three stacked cards: the top one peels away on hover to show the pair beneath.",
  html: (v) => `<div class="${v.c}">
  <article class="${v.c}-c third"></article>
  <article class="${v.c}-c second"></article>
  <article class="${v.c}-c top">
    <span>Next up</span>
    <h4>Client review</h4>
    <p>Thursday, 14:30 · with Halden</p>
  </article>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:290px;height:172px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-c{position:absolute;inset:0;border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  background:color-mix(in srgb,currentColor 4%,transparent);transition:transform ${DR(v)} ${EZ(v)},opacity ${DR(v)}}
.${v.c}-third{transform:translateY(-14px) scale(.9);opacity:.4}
.${v.c}-second{transform:translateY(-7px) scale(.95);opacity:.7}
.${v.c}-top{padding:14px 15px;display:flex;flex-direction:column;justify-content:flex-end;
  background:linear-gradient(160deg,color-mix(in srgb,currentColor 7%,transparent),transparent 70%),color-mix(in srgb,currentColor 3%,transparent);
  box-shadow:0 14px 30px -24px color-mix(in srgb,currentColor 80%,transparent)}
.${v.c}-top span{font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}
.${v.c}-top h4{margin:5px 0 3px;font-size:15px;font-weight:700;letter-spacing:-.025em}
.${v.c}-top p{margin:0;font-size:10.5px;opacity:.6}
.${v.c}:hover .${v.c}-top{transform:translateY(-6px) rotate(-1.2deg)}
.${v.c}:hover .${v.c}-second{transform:translateY(-3px) scale(.97)}
.${v.c}:hover .${v.c}-third{transform:translateY(-10px) scale(.92);opacity:.55}`,
  tw: (v) => `<div class="relative h-[172px] w-full max-w-[290px]">
  <article class="absolute inset-0 -translate-y-3.5 scale-90 rounded-2xl border border-black/10 bg-black/5"></article>
  <article class="absolute inset-0 -translate-y-2 scale-95 rounded-2xl border border-black/10 bg-black/5"></article>
  <article class="absolute inset-0 flex flex-col justify-end rounded-2xl border border-black/10 bg-white/80 p-4 shadow-xl">
    <span class="text-[9px] uppercase tracking-[0.16em] text-[#1d4ed8]">Next up</span>
    <h4 class="my-1 text-[15px] font-bold">Client review</h4>
    <p class="text-[10.5px] opacity-60">Thursday, 14:30</p>
  </article>
</div>`
});

F({
  cat: "Card effects", slug: "card-spot-edge", name: "Spotlight border", seed: 29,
  note: "A card whose border lights up under the pointer and fades out behind it.",
  html: (v) => `<article class="${v.c}">
  <span class="${v.c}-glow"></span>
  <span class="${v.c}-tag">Infrastructure</span>
  <h4>Edge regions</h4>
  <p>Serve from twelve points of presence with one config file and no cold starts.</p>
  <a href="#">See the regions →</a>
</article>`,
  css: (v) => `.${v.c}{--mx:50%;--my:0%;position:relative;width:100%;max-width:330px;padding:16px 17px;border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif;color:inherit;overflow:hidden;
  border:1px solid color-mix(in srgb,currentColor 14%,transparent);background:color-mix(in srgb,currentColor 3%,transparent)}
.${v.c}-glow{position:absolute;inset:-1px;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity ${DR(v)};
  background:radial-gradient(190px circle at var(--mx) var(--my),color-mix(in srgb,var(--accent) 55%,transparent),transparent 62%);
  mask:linear-gradient(#000,#000) content-box,linear-gradient(#000,#000);
  mask-composite:exclude;-webkit-mask-composite:xor;padding:1px}
.${v.c}:hover .${v.c}-glow{opacity:1}
.${v.c}-tag{position:relative;font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-weight:700}
.${v.c} h4{position:relative;margin:6px 0 5px;font-size:15px;font-weight:700;letter-spacing:-.025em}
.${v.c} p{position:relative;margin:0 0 11px;font-size:11.5px;line-height:1.55;opacity:.68}
.${v.c} a{position:relative;font-size:11px;font-weight:600;color:var(--accent);text-decoration:none}`,
  wire: (v) => `var card = root.querySelector(".${v.c}");
card.addEventListener("pointermove", function (e) {
  var r = card.getBoundingClientRect();
  card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
  card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
});
card.addEventListener("pointerleave", function () {
  card.style.setProperty("--mx", "50%"); card.style.setProperty("--my", "0%");
});`,
  tw: (v) => `<article class="relative w-full max-w-[330px] overflow-hidden rounded-2xl border border-black/10 bg-black/[0.03] p-4">
  <span class="text-[9px] font-bold uppercase tracking-[0.14em] text-[#1d4ed8]">Infrastructure</span>
  <h4 class="mb-1.5 mt-1.5 text-[15px] font-bold">Edge regions</h4>
  <p class="mb-2.5 text-[11.5px] leading-relaxed opacity-70">Serve from twelve points of presence.</p>
  <a href="#" class="text-[11px] font-semibold text-[#1d4ed8]">See the regions →</a>
</article>`
});

F({
  cat: "Card effects", slug: "card-frost-panel", name: "Frosted panel", seed: 30,
  note: "A frosted glass panel over a colour wash, with a header row and two rows of detail.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-wash"></span>
  <div class="${v.c}-glass">
    <header><b>Build 214</b><span>Passing</span></header>
    <div class="${v.c}-row"><span>tests</span><b>412</b></div>
    <div class="${v.c}-row"><span>duration</span><b>3m 08s</b></div>
    <div class="${v.c}-row"><span>branch</span><b>main</b></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:320px;padding:9px;border-radius:${R(v)};overflow:hidden;
  font-family:"Inter",system-ui,sans-serif;color:inherit;border:1px solid color-mix(in srgb,currentColor 12%,transparent)}
.${v.c}-wash{position:absolute;inset:0;background:
  radial-gradient(120% 90% at 15% 10%,color-mix(in srgb,var(--accent) 55%,transparent),transparent 62%),
  radial-gradient(90% 80% at 90% 90%,color-mix(in srgb,var(--accent) 30%,transparent),transparent 60%),
  color-mix(in srgb,currentColor 6%,transparent);
  filter:blur(14px);opacity:.85}
.${v.c}-glass{position:relative;border-radius:calc(${R(v)} * .75);padding:12px 13px;
  background:color-mix(in srgb,currentColor 8%,transparent);
  backdrop-filter:blur(10px) saturate(1.1);-webkit-backdrop-filter:blur(10px) saturate(1.1);
  border:1px solid color-mix(in srgb,currentColor 18%,transparent)}
.${v.c} header{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:8px;margin-bottom:6px;border-bottom:1px solid color-mix(in srgb,currentColor 12%,transparent)}
.${v.c} header b{font-size:12px;font-weight:700}
.${v.c} header span{font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.${v.c}-row{display:flex;justify-content:space-between;align-items:baseline;padding:4px 0;font-size:10.5px}
.${v.c}-row span{opacity:.6}
.${v.c}-row b{font-weight:600;font-variant-numeric:tabular-nums}
.${v.c}:hover .${v.c}-wash{opacity:1}`,
  tw: (v) => `<div class="relative w-full max-w-[320px] overflow-hidden rounded-2xl border border-black/10 p-2.5">
  <span class="absolute inset-0 bg-[radial-gradient(120%_90%_at_15%_10%,rgba(29,78,216,0.55),transparent_62%)] blur-xl"></span>
  <div class="relative rounded-xl border border-white/40 bg-white/40 p-3 backdrop-blur-md">
    <header class="mb-1.5 flex justify-between border-b border-black/10 pb-2 text-xs"><b>Build 214</b><span class="text-[9px] uppercase tracking-widest text-[#1d4ed8]">Passing</span></header>
    <div class="flex justify-between py-1 text-[10.5px]"><span class="opacity-60">tests</span><b>412</b></div>
    <div class="flex justify-between py-1 text-[10.5px]"><span class="opacity-60">duration</span><b>3m 08s</b></div>
  </div>
</div>`
});

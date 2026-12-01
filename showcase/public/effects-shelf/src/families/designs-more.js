import { R, P, FSZ, EZ, DR, fill, fillHover, FX } from "../core/engine.js";

/* ============================================================
   DESIGN SET II: sixteen families that fill the gaps a real page
   leaves open. Product features, release notes, status, pricing,
   proof, people, editorial openers, footers, a floating nav and
   two controls. Forty families in the 2026 set now, all original,
   all painted with currentColor and the accent variables so they
   read on the cream shelf, a dark stage and a Page Lab theme.

   Registered with FX so the original 4,477 ids stay exactly where
   they were; these run on their own 24-step ladder afterwards.
   ============================================================ */

/* ------------------------------------------------------------
   1 · Split feature showcase · Page pieces
   ------------------------------------------------------------ */
FX({
  cat: "Page pieces", slug: "split-feature", name: "Split feature showcase", seed: 301, tall: true, count: 24,
  note: "Two columns: the promise and its proof on the left, a product mock with a live chart on the right.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-copy">
    <span class="${v.c}-kick">Routing rules</span>
    <h3>Ship the change without the downtime.</h3>
    <p>New rules run in shadow first. When the traffic agrees, promote them in one click.</p>
    <ul>
      <li>Shadow traffic on every rule</li>
      <li>Promote or roll back in seconds</li>
      <li>An audit line for each change</li>
    </ul>
    <a class="${v.c}-link" href="#">Read the routing guide <span aria-hidden="true">→</span></a>
  </div>
  <div class="${v.c}-mock" aria-hidden="true">
    <div class="${v.c}-bar"><i></i><i></i><i></i><span>rules / live</span></div>
    <div class="${v.c}-chart"><i></i><i></i><i></i><i></i><i class="on"></i><i></i><i></i><i class="on"></i><i></i><i></i></div>
    <div class="${v.c}-chip"><b>+12.4%</b><span>checks passed</span></div>
    <div class="${v.c}-rows">
      <div><i></i>GET /v1/orders<b>204</b></div>
      <div><i></i>POST /v1/quotes<b>201</b></div>
    </div>
  </div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:520px;display:grid;grid-template-columns:1.04fr .96fr;gap:14px;color:inherit;
  font-family:"Inter",system-ui,sans-serif;border-radius:${R(v)};
  padding:${v.sz === "lg" ? "20px" : v.sz === "sm" ? "14px" : "17px"};
  border:1px solid color-mix(in srgb,currentColor 15%,transparent);
  background:linear-gradient(155deg,color-mix(in srgb,var(--accent) 8%,transparent),transparent 66%)}
.${v.c}-copy{display:flex;flex-direction:column;min-width:0}
.${v.c}-kick{font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}
.${v.c} h3{margin:7px 0 7px;font-size:${v.sz === "lg" ? "23px" : v.sz === "sm" ? "17px" : "20px"};line-height:1.13;letter-spacing:-.035em;font-weight:700;max-width:15ch}
.${v.c} p{margin:0 0 11px;font-size:${v.sz === "lg" ? "12.5px" : "11.5px"};line-height:1.55;opacity:.68}
.${v.c} ul{list-style:none;margin:0 0 12px;padding:0;display:flex;flex-direction:column;gap:6px}
.${v.c} li{display:flex;align-items:flex-start;gap:7px;font-size:10.5px;line-height:1.35;opacity:.82}
.${v.c} li::before{content:"✓";flex:none;display:grid;place-items:center;width:12px;height:12px;margin-top:1px;
  border-radius:50%;background:var(--accent-soft);color:var(--accent);font-size:7.5px;font-weight:700}
.${v.c}-link{margin-top:auto;display:inline-flex;align-items:center;gap:5px;width:max-content;font-size:11px;font-weight:600;
  color:var(--accent);text-decoration:none;border-bottom:1px solid color-mix(in srgb,var(--accent) 38%,transparent);padding-bottom:1px}
.${v.c}-link span{transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-link:hover span{transform:translateX(3px)}
.${v.c}-mock{position:relative;display:flex;flex-direction:column;gap:8px;min-width:0;padding:9px;
  border-radius:calc(${R(v)} * .68);overflow:hidden;
  border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:linear-gradient(180deg,color-mix(in srgb,currentColor 7%,transparent),color-mix(in srgb,currentColor 2%,transparent))}
.${v.c}-bar{display:flex;align-items:center;gap:3px;font-family:var(--mono,ui-monospace);font-size:7px;letter-spacing:.12em;text-transform:uppercase;opacity:.5}
.${v.c}-bar i{display:block;width:4px;height:4px;border-radius:50%;background:currentColor}
.${v.c}-bar span{margin-left:auto;letter-spacing:.08em}
.${v.c}-chart{display:flex;align-items:flex-end;gap:3px;height:54px;padding-bottom:1px;
  border-bottom:1px solid color-mix(in srgb,currentColor 13%,transparent)}
.${v.c}-chart i{flex:1;border-radius:2px 2px 0 0;background:color-mix(in srgb,currentColor 16%,transparent)}
.${v.c}-chart i:nth-child(1){height:34%}.${v.c}-chart i:nth-child(2){height:52%}
.${v.c}-chart i:nth-child(3){height:41%}.${v.c}-chart i:nth-child(4){height:66%}
.${v.c}-chart i:nth-child(5){height:88%}.${v.c}-chart i:nth-child(6){height:61%}
.${v.c}-chart i:nth-child(7){height:74%}.${v.c}-chart i:nth-child(8){height:96%}
.${v.c}-chart i:nth-child(9){height:58%}.${v.c}-chart i:nth-child(10){height:80%}
.${v.c}-chart i.on{background:var(--accent)}
.${v.c}-chip{display:flex;align-items:baseline;gap:5px;padding:4px 7px;border-radius:999px;align-self:flex-start;
  background:var(--accent-soft);color:var(--accent-dark)}
.${v.c}-chip b{font-size:12px;letter-spacing:-.02em}
.${v.c}-chip span{font-size:7.5px;letter-spacing:.04em;opacity:.75}
.${v.c}-rows{display:flex;flex-direction:column;gap:3px;font-family:var(--mono,ui-monospace);font-size:7.5px}
.${v.c}-rows div{display:flex;align-items:center;gap:5px;padding:3px 5px;border-radius:3px;background:color-mix(in srgb,currentColor 5%,transparent);opacity:.82}
.${v.c}-rows i{width:4px;height:4px;border-radius:50%;background:var(--accent);flex:none}
.${v.c}-rows b{margin-left:auto;font-weight:500;color:var(--accent)}`,
  tw: (v) => `<section class="grid w-full max-w-[520px] grid-cols-2 gap-3.5 rounded-2xl border border-black/10 bg-[linear-gradient(155deg,#e6ebfb,transparent_66%)] p-[17px]">
  <div class="flex min-w-0 flex-col">
    <span class="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Routing rules</span>
    <h3 class="mb-2 mt-2 max-w-[15ch] text-[20px] font-bold leading-[1.13] tracking-tight">Ship the change without the downtime.</h3>
    <p class="mb-3 text-[11.5px] leading-relaxed opacity-70">New rules run in shadow first.</p>
    <ul class="mb-3 flex list-none flex-col gap-1.5 p-0 text-[10.5px] opacity-80"><li>Shadow traffic on every rule</li><li>Promote or roll back in seconds</li><li>An audit line for each change</li></ul>
    <a href="#" class="mt-auto w-max border-b border-[#1d4ed8]/40 pb-px text-[11px] font-semibold text-[#1d4ed8] no-underline">Read the routing guide →</a>
  </div>
  <div class="flex min-w-0 flex-col gap-2 rounded-xl border border-black/10 bg-black/[0.04] p-2.5">
    <div class="flex items-center gap-1 font-mono text-[7px] uppercase tracking-widest opacity-50"><i class="size-1 rounded-full bg-black"></i><i class="size-1 rounded-full bg-black"></i><i class="size-1 rounded-full bg-black"></i><span class="ml-auto">rules / live</span></div>
    <div class="flex h-14 items-end gap-1 border-b border-black/10"><i class="h-[34%] flex-1 rounded-t bg-black/15"></i><i class="h-[52%] flex-1 rounded-t bg-black/15"></i><i class="h-[41%] flex-1 rounded-t bg-black/15"></i><i class="h-[66%] flex-1 rounded-t bg-black/15"></i><i class="h-[88%] flex-1 rounded-t bg-[#1d4ed8]"></i><i class="h-[61%] flex-1 rounded-t bg-black/15"></i><i class="h-[74%] flex-1 rounded-t bg-black/15"></i><i class="h-[96%] flex-1 rounded-t bg-[#1d4ed8]"></i><i class="h-[58%] flex-1 rounded-t bg-black/15"></i><i class="h-[80%] flex-1 rounded-t bg-black/15"></i></div>
    <div class="flex w-max items-baseline gap-1 rounded-full bg-[#e6ebfb] px-2 py-1"><b class="text-xs text-[#173f9e]">+12.4%</b><span class="text-[7.5px] text-[#173f9e]/75">checks passed</span></div>
  </div>
</section>`
});

/* ------------------------------------------------------------
   2 · Changelog feed · Page pieces
   ------------------------------------------------------------ */
FX({
  cat: "Page pieces", slug: "changelog", name: "Release feed", seed: 302, tall: true, count: 24,
  note: "A dated release feed with version tags, short entries and a rail that marks each drop.",
  html: (v) => `<section class="${v.c}">
  <header>
    <div><span class="${v.c}-kick">Changelog</span><h3>What shipped</h3></div>
    <a class="${v.c}-rss" href="#">RSS</a>
  </header>
  <ol>
    <li>
      <div class="${v.c}-meta"><span class="${v.c}-ver">v2.14</span><time>Nov 26</time></div>
      <h4>Saved views</h4>
      <p>Save any filter set, then pin it to the sidebar for the whole team.</p>
      <div class="${v.c}-tags"><em>New</em><em>Faster</em></div>
    </li>
    <li>
      <div class="${v.c}-meta"><span class="${v.c}-ver">v2.13</span><time>Nov 19</time></div>
      <h4>CSV export</h4>
      <p>Every table now exports with its column order intact.</p>
      <div class="${v.c}-tags"><em>Improved</em></div>
    </li>
    <li>
      <div class="${v.c}-meta"><span class="${v.c}-ver">v2.12</span><time>Nov 11</time></div>
      <h4>Quiet mode</h4>
      <p>Muted digests between 18:00 and 08:00 in your own time zone.</p>
      <div class="${v.c}-tags"><em>Fixed</em></div>
    </li>
  </ol>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:420px;color:inherit;font-family:"Inter",system-ui,sans-serif;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  padding:${v.sz === "lg" ? "18px 18px 4px" : v.sz === "sm" ? "13px 13px 3px" : "15px 15px 3px"};
  background:color-mix(in srgb,currentColor 2%,transparent)}
.${v.c} header{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-bottom:10px;
  border-bottom:1px solid color-mix(in srgb,currentColor 13%,transparent)}
.${v.c}-kick{display:block;font-size:9px;font-weight:700;letter-spacing:.17em;text-transform:uppercase;opacity:.5;margin-bottom:3px}
.${v.c} h3{margin:0;font-size:${v.sz === "lg" ? "20px" : v.sz === "sm" ? "16px" : "18px"};letter-spacing:-.035em;font-weight:700}
.${v.c}-rss{font-size:9.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);text-decoration:none;
  padding:3px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--accent) 40%,transparent)}
.${v.c}-rss:hover{background:var(--accent-soft)}
.${v.c} ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.${v.c} li{position:relative;padding:10px 0 11px 16px;border-bottom:1px solid color-mix(in srgb,currentColor 10%,transparent)}
.${v.c} li:last-child{border-bottom:0}
.${v.c} li::before{content:"";position:absolute;left:0;top:15px;width:6px;height:6px;border-radius:50%;
  background:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.${v.c}-meta{display:flex;align-items:center;gap:7px;margin-bottom:2px}
.${v.c}-ver{font-family:var(--mono,ui-monospace);font-size:9px;font-weight:500;letter-spacing:.03em;color:var(--accent);
  padding:1px 5px;border-radius:4px;background:var(--accent-soft)}
.${v.c}-meta time{font-size:9px;letter-spacing:.05em;text-transform:uppercase;opacity:.48}
.${v.c} h4{margin:2px 0 1px;font-size:11.5px;font-weight:600;letter-spacing:-.01em}
.${v.c} p{margin:0;font-size:10.5px;line-height:1.5;opacity:.66}
.${v.c}-tags{display:flex;gap:4px;margin-top:5px}
.${v.c}-tags em{font-style:normal;font-size:8px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;
  padding:1.5px 5px;border-radius:3px;border:1px solid color-mix(in srgb,currentColor 16%,transparent);opacity:.66}`,
  tw: (v) => `<section class="w-full max-w-[420px] rounded-xl border border-black/10 bg-black/[0.02] p-4 text-sans">
  <header class="flex items-start justify-between border-b border-black/10 pb-2.5"><div><span class="mb-0.5 block text-[9px] font-bold uppercase tracking-[0.17em] opacity-50">Changelog</span><h3 class="m-0 text-lg font-bold tracking-tight">What shipped</h3></div><a href="#" class="rounded-full border border-[#1d4ed8]/40 px-2 py-1 text-[9.5px] font-semibold uppercase text-[#1d4ed8] no-underline">RSS</a></header>
  <ol class="m-0 flex list-none flex-col p-0">
    <li class="relative border-b border-black/10 py-2.5 pl-4"><div class="mb-0.5 flex items-center gap-2"><span class="rounded bg-[#e6ebfb] px-1.5 py-0.5 font-mono text-[9px] text-[#1d4ed8]">v2.14</span><time class="text-[9px] uppercase tracking-wide opacity-50">Nov 26</time></div><h4 class="m-0 text-[11.5px] font-semibold">Saved views</h4><p class="m-0 text-[10.5px] leading-relaxed opacity-65">Save any filter set, then pin it.</p></li>
    <li class="relative py-2.5 pl-4"><div class="mb-0.5 flex items-center gap-2"><span class="rounded bg-[#e6ebfb] px-1.5 py-0.5 font-mono text-[9px] text-[#1d4ed8]">v2.13</span><time class="text-[9px] uppercase tracking-wide opacity-50">Nov 19</time></div><h4 class="m-0 text-[11.5px] font-semibold">CSV export</h4><p class="m-0 text-[10.5px] leading-relaxed opacity-65">Every table exports with its column order intact.</p></li>
  </ol>
</section>`
});

/* ------------------------------------------------------------
   3 · Status banner · Page pieces
   ------------------------------------------------------------ */
FX({
  cat: "Page pieces", slug: "status-strip", name: "Uptime status", seed: 303, count: 24,
  note: "A service status panel: one line of health, a ninety-day bar strip and the last check time.",
  html: (v) => {
    var bars = "";
    for (var i = 0; i < 90; i++) {
      var warn = i === 61 || i === 62 || i === 78;
      var off = i === 77;
      bars += '<i class="' + (off ? "off" : warn ? "warn" : "") + '"></i>';
    }
    return `<section class="${v.c}">
  <div class="${v.c}-top">
    <span class="${v.c}-dot" aria-hidden="true"></span>
    <b>All systems operational</b>
    <span class="${v.c}-pct">99.98%</span>
  </div>
  <div class="${v.c}-strip" aria-hidden="true">${bars}</div>
  <div class="${v.c}-foot"><span>90 days · checked 2 min ago</span><a href="#">Status page <span aria-hidden="true">→</span></a></div>
</section>`;
  },
  css: (v) => `.${v.c}{width:100%;max-width:430px;color:inherit;font-family:"Inter",system-ui,sans-serif;
  padding:${v.sz === "lg" ? "16px 17px" : v.sz === "sm" ? "11px 12px" : "13px 14px"};
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  background:linear-gradient(180deg,color-mix(in srgb,currentColor 4%,transparent),transparent)}
.${v.c}-top{display:flex;align-items:center;gap:7px;margin-bottom:10px}
.${v.c}-dot{width:7px;height:7px;border-radius:50%;background:#15803d;box-shadow:0 0 0 3px rgba(21,128,61,.16);flex:none;
  animation:${v.c}-pulse 2.4s ${EZ(v)} infinite}
@keyframes ${v.c}-pulse{0%,100%{box-shadow:0 0 0 3px rgba(21,128,61,.16)}50%{box-shadow:0 0 0 6px rgba(21,128,61,.04)}}
.${v.c}-top b{font-size:12px;font-weight:600;letter-spacing:-.01em}
.${v.c}-pct{margin-left:auto;font-family:var(--mono,ui-monospace);font-size:11px;color:var(--accent);font-variant-numeric:tabular-nums}
.${v.c}-strip{display:flex;align-items:stretch;gap:1.5px;height:${v.sz === "lg" ? "30px" : v.sz === "sm" ? "20px" : "25px"};margin-bottom:8px}
.${v.c}-strip i{flex:1;border-radius:1px;background:var(--accent);opacity:.62;transition:opacity ${DR(v)} ${EZ(v)},transform ${DR(v)} ${EZ(v)}}
.${v.c}-strip i:hover{opacity:1;transform:scaleY(1.12)}
.${v.c}-strip i.warn{background:#b45309;opacity:.8}
.${v.c}-strip i.off{background:#b91c1c;opacity:.8}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:9.5px;opacity:.62}
.${v.c}-foot a{color:var(--accent);text-decoration:none;font-weight:600;opacity:.95;white-space:nowrap}
.${v.c}-link{display:inline-flex;gap:3px}
@media (prefers-reduced-motion:reduce){.${v.c}-dot{animation:none}}`,
  tw: (v) => `<section class="w-full max-w-[430px] rounded-xl border border-black/10 bg-[linear-gradient(180deg,rgba(0,0,0,0.035),transparent)] px-3.5 py-3">
  <div class="mb-2.5 flex items-center gap-2"><span class="size-[7px] rounded-full bg-green-700 ring-[3px] ring-green-700/15"></span><b class="text-xs font-semibold">All systems operational</b><span class="ml-auto font-mono text-[11px] text-[#1d4ed8]">99.98%</span></div>
  <div class="mb-2 flex h-6 gap-px"><i class="flex-1 rounded-sm bg-[#1d4ed8]/60"></i><i class="flex-1 rounded-sm bg-[#1d4ed8]/60"></i><i class="flex-1 rounded-sm bg-[#1d4ed8]/60"></i><i class="flex-1 rounded-sm bg-amber-700/80"></i><i class="flex-1 rounded-sm bg-[#1d4ed8]/60"></i><i class="flex-1 rounded-sm bg-[#1d4ed8]/60"></i><i class="flex-1 rounded-sm bg-[#1d4ed8]/60"></i><i class="flex-1 rounded-sm bg-red-700/80"></i><i class="flex-1 rounded-sm bg-[#1d4ed8]/60"></i></div>
  <div class="flex justify-between text-[9.5px] opacity-60"><span>90 days · checked 2 min ago</span><a href="#" class="font-semibold text-[#1d4ed8] no-underline">Status page →</a></div>
</section>`
});

/* ------------------------------------------------------------
   4 · Pricing matrix · Bento & Pricing
   ------------------------------------------------------------ */
FX({
  cat: "Bento & Pricing", slug: "pricing-matrix", name: "Plan comparison matrix", seed: 304, tall: true, count: 24,
  note: "Three plans compared row by row, with the middle column held open for the one most people pick.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-head">
    <div class="${v.c}-cell ${v.c}-feat"><span>Compare plans</span><small>Billed yearly</small></div>
    <div class="${v.c}-cell"><b>Free</b><em>$0</em></div>
    <div class="${v.c}-cell pick"><b>Team</b><em>$18</em><i>Popular</i></div>
    <div class="${v.c}-cell"><b>Scale</b><em>$49</em></div>
  </div>
  <div class="${v.c}-row"><span>Projects</span><span>3</span><span>25</span><span>Unlimited</span></div>
  <div class="${v.c}-row"><span>Seats</span><span>1</span><span>10</span><span>40</span></div>
  <div class="${v.c}-row"><span>Version history</span><span>7 days</span><span>1 year</span><span>5 years</span></div>
  <div class="${v.c}-row"><span>Audit log</span><span class="${v.c}-no">·</span><span class="${v.c}-yes">✓</span><span class="${v.c}-yes">✓</span></div>
  <div class="${v.c}-row"><span>SSO and SCIM</span><span class="${v.c}-no">·</span><span class="${v.c}-no">·</span><span class="${v.c}-yes">✓</span></div>
  <div class="${v.c}-row"><span>Priority support</span><span class="${v.c}-no">·</span><span class="${v.c}-no">·</span><span class="${v.c}-yes">✓</span></div>
  <div class="${v.c}-foot">
    <span>Every plan includes the API and 30 days of backups.</span>
    <a href="#" class="${v.c}-btn">Pick Team <span aria-hidden="true">→</span></a>
  </div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:530px;color:inherit;font-family:"Inter",system-ui,sans-serif;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 15%,transparent);overflow:hidden;
  background:color-mix(in srgb,currentColor 2%,transparent)}
.${v.c}-head,.${v.c}-row{display:grid;grid-template-columns:1.5fr .8fr .95fr .95fr;align-items:stretch}
.${v.c}-head{border-bottom:1px solid color-mix(in srgb,currentColor 14%,transparent)}
.${v.c}-cell{padding:10px 10px 9px;text-align:center;border-left:1px solid color-mix(in srgb,currentColor 8%,transparent);min-width:0}
.${v.c}-cell b{display:block;font-size:10.5px;font-weight:600;letter-spacing:.02em}
.${v.c}-cell em{display:block;font-style:normal;font-size:${v.sz === "lg" ? "21px" : "18px"};font-weight:700;letter-spacing:-.04em;margin-top:1px}
.${v.c}-cell small{display:block;font-size:8.5px;letter-spacing:.1em;text-transform:uppercase;opacity:.5;margin-top:2px}
.${v.c}-feat{text-align:left;border-left:0;display:flex;flex-direction:column;justify-content:flex-end}
.${v.c}-feat span{font-size:11.5px;font-weight:600}
.${v.c}-cell.pick{background:var(--accent-soft);position:relative;box-shadow:inset 0 3px 0 var(--accent)}
.${v.c}-cell.pick em{color:var(--accent-dark)}
.${v.c}-cell i{display:inline-block;font-style:normal;font-size:7.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;
  margin-top:3px;padding:1px 5px;border-radius:999px;background:var(--accent);color:var(--accent-ink)}
.${v.c}-row{border-bottom:1px solid color-mix(in srgb,currentColor 8%,transparent)}
.${v.c}-row>span{padding:7px 10px;font-size:10.5px;text-align:center;border-left:1px solid color-mix(in srgb,currentColor 7%,transparent);
  display:flex;align-items:center;justify-content:center;min-width:0}
.${v.c}-row>span:first-child{justify-content:flex-start;border-left:0;opacity:.74;font-size:10px}
.${v.c}-row>span:nth-child(3){background:color-mix(in srgb,var(--accent) 7%,transparent);font-weight:600}
.${v.c}-yes{color:var(--accent);font-weight:700}
.${v.c}-no{opacity:.34}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;background:color-mix(in srgb,currentColor 3%,transparent)}
.${v.c}-foot span{font-size:9px;line-height:1.4;opacity:.6;max-width:26ch}
.${v.c}-btn{flex:none;display:inline-flex;align-items:center;gap:5px;padding:7px 12px;border-radius:${v.sh === "sharp" ? "4px" : v.sh === "squircle" ? "12px" : "8px"};
  background:var(--accent);color:var(--accent-ink);font-size:10.5px;font-weight:600;text-decoration:none;
  transition:transform ${DR(v)} ${EZ(v)},filter ${DR(v)}}
.${v.c}-btn:hover{transform:translateY(-1px);filter:brightness(1.06)}`,
  tw: (v) => `<section class="w-full max-w-[530px] overflow-hidden rounded-xl border border-black/10">
  <div class="grid grid-cols-[1.5fr_.8fr_.95fr_.95fr] border-b border-black/10">
    <div class="flex flex-col justify-end px-2.5 py-2.5"><span class="text-[11.5px] font-semibold">Compare plans</span><small class="mt-0.5 text-[8.5px] uppercase tracking-widest opacity-50">Billed yearly</small></div>
    <div class="border-l border-black/10 px-2 py-2.5 text-center"><b class="block text-[10.5px] font-semibold">Free</b><em class="block text-lg font-bold not-italic tracking-tight">$0</em></div>
    <div class="border-l border-black/10 bg-[#e6ebfb] px-2 py-2.5 text-center shadow-[inset_0_3px_0_#1d4ed8]"><b class="block text-[10.5px] font-semibold">Team</b><em class="block text-lg font-bold not-italic tracking-tight text-[#173f9e]">$18</em><i class="mt-1 inline-block rounded-full bg-[#1d4ed8] px-1.5 py-0.5 text-[7.5px] font-bold uppercase not-italic text-white">Popular</i></div>
    <div class="border-l border-black/10 px-2 py-2.5 text-center"><b class="block text-[10.5px] font-semibold">Scale</b><em class="block text-lg font-bold not-italic tracking-tight">$49</em></div>
  </div>
  <div class="grid grid-cols-[1.5fr_.8fr_.95fr_.95fr] border-b border-black/[0.08] text-[10.5px]"><span class="px-2.5 py-1.5 text-[10px] opacity-75">Projects</span><span class="border-l border-black/[0.07] text-center">3</span><span class="border-l border-black/[0.07] bg-[#1d4ed8]/[0.07] text-center font-semibold">25</span><span class="border-l border-black/[0.07] text-center">Unlimited</span></div>
  <div class="grid grid-cols-[1.5fr_.8fr_.95fr_.95fr] border-b border-black/[0.08] text-[10.5px]"><span class="px-2.5 py-1.5 text-[10px] opacity-75">Audit log</span><span class="border-l border-black/[0.07] text-center opacity-30">·</span><span class="border-l border-black/[0.07] bg-[#1d4ed8]/[0.07] text-center font-bold text-[#1d4ed8]">✓</span><span class="border-l border-black/[0.07] text-center font-bold text-[#1d4ed8]">✓</span></div>
  <div class="flex items-center justify-between gap-3 bg-black/[0.03] px-3 py-2.5"><span class="max-w-[26ch] text-[9px] leading-snug opacity-60">Every plan includes the API and 30 days of backups.</span><a href="#" class="rounded-lg bg-[#1d4ed8] px-3 py-1.5 text-[10.5px] font-semibold text-white no-underline">Pick Team →</a></div>
</section>`
});

/* ------------------------------------------------------------
   5 · Seat pricing meter · Bento & Pricing (interactive)
   ------------------------------------------------------------ */
FX({
  cat: "Bento & Pricing", slug: "price-meter", name: "Seat price meter", seed: 305, count: 24,
  note: "A usage price that moves with a seat slider, with the monthly total and a short breakdown.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-head"><div><span>Team plan</span><h4>What will this cost?</h4></div><div class="${v.c}-total"><b data-price>$180</b><span>/ month</span></div></div>
  <label class="${v.c}-slide">
    <input type="range" min="3" max="60" step="1" value="12" aria-label="Number of seats">
    <i class="${v.c}-fill" aria-hidden="true"></i>
  </label>
  <div class="${v.c}-scale"><span>3 seats</span><span>60 seats</span></div>
  <div class="${v.c}-line"><b data-seats>12</b> seats × $15 <span>Billed monthly, cancel any time</span></div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:390px;color:inherit;font-family:"Inter",system-ui,sans-serif;
  padding:${v.sz === "lg" ? "18px" : v.sz === "sm" ? "12px" : "15px"};
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  background:linear-gradient(160deg,color-mix(in srgb,var(--accent) 9%,transparent),transparent 70%)}
.${v.c}-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:14px}
.${v.c}-head span{display:block;font-size:9px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:var(--accent);margin-bottom:2px}
.${v.c} h4{margin:0;font-size:${v.sz === "lg" ? "16px" : "14px"};letter-spacing:-.025em;font-weight:600}
.${v.c}-total{display:flex;align-items:baseline;gap:4px}
.${v.c}-total b{font-size:${v.sz === "lg" ? "26px" : "23px"};font-weight:700;letter-spacing:-.05em;font-variant-numeric:tabular-nums;color:var(--accent)}
.${v.c}-total span{font-size:9.5px;opacity:.55;white-space:nowrap}
.${v.c}-slide{position:relative;display:block;margin-bottom:5px}
.${v.c}-slide input{position:relative;z-index:2;width:100%;height:20px;margin:0;background:transparent;-webkit-appearance:none;appearance:none;cursor:pointer}
.${v.c}-slide input::-webkit-slider-runnable-track{height:5px;border-radius:999px;background:color-mix(in srgb,currentColor 14%,transparent)}
.${v.c}-slide input::-moz-range-track{height:5px;border-radius:999px;background:color-mix(in srgb,currentColor 14%,transparent)}
.${v.c}-slide input::-webkit-slider-thumb{-webkit-appearance:none;width:15px;height:15px;margin-top:-5px;border-radius:50%;
  background:var(--accent);border:2px solid #fffdf6;box-shadow:0 2px 7px -2px var(--accent-glow)}
.${v.c}-slide input::-moz-range-thumb{width:15px;height:15px;border:2px solid #fffdf6;border-radius:50%;background:var(--accent)}
.${v.c}-slide input:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:6px}
.${v.c}-fill{position:absolute;left:0;top:50%;height:5px;width:var(--p,16%);transform:translateY(-50%);border-radius:999px;background:var(--accent);pointer-events:none}
.${v.c}-scale{display:flex;justify-content:space-between;font-size:8.5px;letter-spacing:.06em;text-transform:uppercase;opacity:.45;margin-bottom:12px}
.${v.c}-line{display:flex;align-items:baseline;gap:4px;font-size:10.5px;padding-top:10px;border-top:1px solid color-mix(in srgb,currentColor 12%,transparent)}
.${v.c}-line b{font-family:var(--mono,ui-monospace);font-size:12px;color:var(--accent)}
.${v.c}-line span{margin-left:auto;font-size:8.5px;opacity:.45}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var input = box.querySelector("input"), out = box.querySelector("[data-price]"), seats = box.querySelector("[data-seats]"), fill = box.querySelector(".${v.c}-fill");
function paint(){
  var n = +input.value, pct = (n - 3) / 57 * 100;
  out.textContent = "$" + (n * 15);
  seats.textContent = n;
  fill.style.setProperty("--p", pct.toFixed(1) + "%");
}
input.addEventListener("input", paint);
paint();`,
  tw: (v) => `<section class="w-full max-w-[390px] rounded-xl border border-black/10 bg-[linear-gradient(160deg,#e6ebfb,transparent_70%)] p-4">
  <div class="mb-3.5 flex items-start justify-between gap-2"><div><span class="mb-0.5 block text-[9px] font-bold uppercase tracking-[0.15em] text-[#1d4ed8]">Team plan</span><h4 class="m-0 text-sm font-semibold tracking-tight">What will this cost?</h4></div><div class="flex items-baseline gap-1"><b class="text-2xl font-bold tracking-tight text-[#1d4ed8]">$180</b><span class="text-[9.5px] opacity-55">/ month</span></div></div>
  <input type="range" min="3" max="60" value="12" class="mb-1.5 w-full accent-[#1d4ed8]" aria-label="Number of seats">
  <div class="mb-3 flex justify-between text-[8.5px] uppercase tracking-wide opacity-45"><span>3 seats</span><span>60 seats</span></div>
  <div class="flex items-baseline gap-1 border-t border-black/10 pt-2.5 text-[10.5px]"><b class="font-mono text-xs text-[#1d4ed8]">12</b> seats × $15 <span class="ml-auto text-[8.5px] opacity-45">Billed monthly</span></div>
</section>`
});

/* ------------------------------------------------------------
   6 · FAQ accordion · Bento & Pricing (interactive)
   ------------------------------------------------------------ */
FX({
  cat: "Bento & Pricing", slug: "faq-accordion", name: "FAQ accordion", seed: 306, count: 24,
  note: "Four questions that open in place, one at a time, with a hairline rule and a turning plus sign.",
  html: (v) => `<section class="${v.c}">
  <h4>Settle it before you start</h4>
  <div class="${v.c}-list">
    <div class="${v.c}-item is-open">
      <button type="button" class="${v.c}-q" aria-expanded="true">Can I move my data in?<i aria-hidden="true"></i></button>
      <div class="${v.c}-a"><p>Yes. Import CSV, Notion or a Postgres table. The first 5,000 rows map themselves.</p></div>
    </div>
    <div class="${v.c}-item">
      <button type="button" class="${v.c}-q" aria-expanded="false">What happens after the trial?<i aria-hidden="true"></i></button>
      <div class="${v.c}-a"><p>Your workspace stays readable. Nothing is deleted for 30 days, and one click keeps it paid.</p></div>
    </div>
    <div class="${v.c}-item">
      <button type="button" class="${v.c}-q" aria-expanded="false">Do you offer invoicing?<i aria-hidden="true"></i></button>
      <div class="${v.c}-a"><p>Yearly plans can pay by invoice or purchase order, with net 30 terms.</p></div>
    </div>
    <div class="${v.c}-item">
      <button type="button" class="${v.c}-q" aria-expanded="false">Is there a discount for students?<i aria-hidden="true"></i></button>
      <div class="${v.c}-a"><p>50% off the Team plan with any school address, renewed each year.</p></div>
    </div>
  </div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:410px;color:inherit;font-family:"Inter",system-ui,sans-serif}
.${v.c} h4{margin:0 0 8px;font-size:${v.sz === "lg" ? "17px" : "15px"};letter-spacing:-.03em;font-weight:700}
.${v.c}-list{border-top:1px solid color-mix(in srgb,currentColor 16%,transparent)}
.${v.c}-item{border-bottom:1px solid color-mix(in srgb,currentColor 12%,transparent)}
.${v.c}-q{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:${v.sz === "lg" ? "12px 2px" : "10px 2px"};
  border:0;background:transparent;color:inherit;font:inherit;font-size:11px;font-weight:600;letter-spacing:-.005em;text-align:left;cursor:pointer}
.${v.c}-q:hover{color:var(--accent)}
.${v.c}-q i{position:relative;flex:none;width:13px;height:13px;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 26%,transparent);
  transition:transform ${DR(v)} ${EZ(v)},background ${DR(v)},border-color ${DR(v)}}
.${v.c}-q i::before,.${v.c}-q i::after{content:"";position:absolute;left:50%;top:50%;background:currentColor;transform:translate(-50%,-50%)}
.${v.c}-q i::before{width:7px;height:1px}
.${v.c}-q i::after{width:1px;height:7px;transition:opacity ${DR(v)}}
.${v.c}-item.is-open .${v.c}-q i{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);transform:rotate(180deg)}
.${v.c}-item.is-open .${v.c}-q i::after{opacity:0}
.${v.c}-a{overflow:hidden;max-height:0;transition:max-height ${DR(v)} ${EZ(v)}}
.${v.c}-item.is-open .${v.c}-a{max-height:120px}
.${v.c}-a p{margin:0;padding:0 20px 10px 2px;font-size:10.5px;line-height:1.55;opacity:.66}
.${v.c}-q:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:4px}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.querySelectorAll(".${v.c}-q").forEach(function(btn){
  btn.addEventListener("click", function(){
    var item = btn.closest(".${v.c}-item");
    var open = item.classList.contains("is-open");
    box.querySelectorAll(".${v.c}-item").forEach(function(row){
      row.classList.remove("is-open");
      row.querySelector(".${v.c}-q").setAttribute("aria-expanded", "false");
    });
    if(!open){ item.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
  });
});`,
  tw: (v) => `<section class="w-full max-w-[410px]">
  <h4 class="mb-2 text-[15px] font-bold tracking-tight">Settle it before you start</h4>
  <div class="border-t border-black/15">
    <div class="border-b border-black/10"><button class="flex w-full items-center justify-between gap-3 bg-transparent py-2.5 text-left text-[11px] font-semibold">Can I move my data in?<i class="grid size-3.5 place-items-center rounded-full border border-black/25 text-[9px]">−</i></button><p class="m-0 pb-2.5 pr-5 text-[10.5px] leading-relaxed opacity-65">Yes. Import CSV, Notion or a Postgres table.</p></div>
    <div class="border-b border-black/10"><button class="flex w-full items-center justify-between gap-3 bg-transparent py-2.5 text-left text-[11px] font-semibold">What happens after the trial?<i class="grid size-3.5 place-items-center rounded-full border border-black/25 text-[9px]">+</i></button></div>
    <div class="border-b border-black/10"><button class="flex w-full items-center justify-between gap-3 bg-transparent py-2.5 text-left text-[11px] font-semibold">Do you offer invoicing?<i class="grid size-3.5 place-items-center rounded-full border border-black/25 text-[9px]">+</i></button></div>
  </div>
</section>`
});

/* ------------------------------------------------------------
   7 · Bento feature grid · Bento & Pricing
   ------------------------------------------------------------ */
FX({
  cat: "Bento & Pricing", slug: "bento-features", name: "Feature bento", seed: 307, tall: true, count: 24,
  note: "A five-tile bento: one large claim, one number, one list, one crew and one solid accent tile.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-t a">
    <span class="${v.c}-kick">Throughput</span>
    <b>1.4M</b>
    <span class="${v.c}-sub">requests a minute, steady</span>
    <div class="${v.c}-spark" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  </div>
  <div class="${v.c}-t b"><span class="${v.c}-kick">P95</span><b>48<small>ms</small></b><span class="${v.c}-sub">last 24 hours</span></div>
  <div class="${v.c}-t c">
    <span class="${v.c}-kick">Included</span>
    <ul><li>Edge cache</li><li>Rolling deploys</li><li>Region pinning</li></ul>
  </div>
  <div class="${v.c}-t d"><span class="${v.c}-kick">On call</span><div class="${v.c}-crew"><i>AK</i><i>JL</i><i>MR</i><b>+4</b></div><span class="${v.c}-sub">Follows the sun</span></div>
  <div class="${v.c}-t e"><span class="${v.c}-kick">Uptime</span><b>99.99%</b><a href="#">SLA <span aria-hidden="true">→</span></a></div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:480px;display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:1fr;gap:7px;
  color:inherit;font-family:"Inter",system-ui,sans-serif}
.${v.c}-t{position:relative;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;padding:10px;min-height:78px;overflow:hidden;
  border-radius:calc(${R(v)} * .72);border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:color-mix(in srgb,currentColor 3%,transparent);transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-t:hover{transform:translateY(-2px)}
.${v.c}-t.a{grid-column:span 4;grid-row:span 2;justify-content:flex-start;background:
  radial-gradient(120% 100% at 82% 0%,var(--accent-soft),transparent 62%),color-mix(in srgb,currentColor 3%,transparent)}
.${v.c}-t.b{grid-column:span 2}
.${v.c}-t.c{grid-column:span 2}
.${v.c}-t.d{grid-column:span 2}
.${v.c}-t.e{grid-column:span 4;flex-direction:row;align-items:flex-end;justify-content:space-between;gap:10px;
  background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}
.${v.c}-kick{font-size:8px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;opacity:.55}
.${v.c}-t.a .${v.c}-kick{margin-bottom:6px}
.${v.c}-t b{font-size:${v.sz === "lg" ? "30px" : v.sz === "sm" ? "21px" : "26px"};line-height:1;letter-spacing:-.05em;font-weight:700;font-variant-numeric:tabular-nums}
.${v.c}-t.a b{font-size:${v.sz === "lg" ? "48px" : v.sz === "sm" ? "36px" : "42px"};color:var(--accent)}
.${v.c}-t b small{font-size:.45em;letter-spacing:-.02em;margin-left:1px;opacity:.6}
.${v.c}-sub{font-size:9px;opacity:.5;letter-spacing:.01em}
.${v.c}-spark{position:absolute;left:10px;right:10px;bottom:8px;display:flex;align-items:flex-end;gap:3px;height:26px;opacity:.5}
.${v.c}-spark i{flex:1;border-radius:1px;background:var(--accent)}
.${v.c}-spark i:nth-child(1){height:30%}.${v.c}-spark i:nth-child(2){height:46%}
.${v.c}-spark i:nth-child(3){height:38%}.${v.c}-spark i:nth-child(4){height:64%}
.${v.c}-spark i:nth-child(5){height:52%}.${v.c}-spark i:nth-child(6){height:78%}
.${v.c}-spark i:nth-child(7){height:66%}.${v.c}-spark i:nth-child(8){height:94%}
.${v.c}-t.c ul{list-style:none;margin:3px 0 0;padding:0;display:flex;flex-direction:column;gap:2px}
.${v.c}-t.c li{font-size:9.5px;opacity:.72;display:flex;align-items:center;gap:5px}
.${v.c}-t.c li::before{content:"";width:3px;height:3px;border-radius:50%;background:var(--accent);flex:none}
.${v.c}-crew{display:flex;align-items:center;margin:5px 0 3px}
.${v.c}-crew i{display:grid;place-items:center;width:19px;height:19px;border-radius:50%;font-style:normal;font-size:7.5px;font-weight:700;
  background:var(--accent-soft);color:var(--accent-dark);border:1.5px solid color-mix(in srgb,currentColor 6%,#fffdf6);margin-left:-5px}
.${v.c}-crew i:first-child{margin-left:0}
.${v.c}-crew b{font-size:8.5px;font-weight:600;margin-left:4px;opacity:.6}
.${v.c}-t.e b{color:var(--accent-ink)}
.${v.c}-t.e .${v.c}-kick{opacity:.7;color:var(--accent-ink)}
.${v.c}-t.e a{color:var(--accent-ink);font-size:9px;font-weight:600;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.45);padding-bottom:1px;white-space:nowrap}`,
  tw: (v) => `<section class="grid w-full max-w-[480px] grid-cols-6 gap-2">
  <div class="col-span-4 row-span-2 flex min-h-[170px] flex-col rounded-xl border border-black/10 bg-[radial-gradient(120%_100%_at_82%_0%,#e6ebfb,transparent_62%)] p-2.5">
    <span class="mb-1.5 text-[8px] font-bold uppercase tracking-[0.16em] opacity-55">Throughput</span>
    <b class="text-[42px] font-bold leading-none tracking-tighter text-[#1d4ed8]">1.4M</b>
    <span class="text-[9px] opacity-50">requests a minute, steady</span>
  </div>
  <div class="col-span-2 flex min-h-[78px] flex-col justify-end rounded-xl border border-black/10 bg-black/[0.03] p-2.5"><span class="text-[8px] font-bold uppercase tracking-[0.16em] opacity-55">P95</span><b class="text-[26px] font-bold leading-none tracking-tighter">48<small class="text-[11px] opacity-60">ms</small></b></div>
  <div class="col-span-2 flex min-h-[78px] flex-col justify-end rounded-xl border border-black/10 bg-black/[0.03] p-2.5"><span class="text-[8px] font-bold uppercase tracking-[0.16em] opacity-55">Included</span><ul class="m-0 list-none p-0 text-[9.5px] opacity-70"><li>Edge cache</li><li>Rolling deploys</li></ul></div>
  <div class="col-span-4 flex min-h-[78px] items-end justify-between rounded-xl bg-[#1d4ed8] p-3 text-white"><div><span class="block text-[8px] font-bold uppercase tracking-[0.16em] opacity-70">Uptime</span><b class="text-[26px] font-bold tracking-tighter">99.99%</b></div><a href="#" class="text-[9px] font-semibold text-white no-underline">SLA →</a></div>
</section>`
});

/* ------------------------------------------------------------
   8 · Customer story spotlight · Customer Designs
   ------------------------------------------------------------ */
FX({
  cat: "Customer Designs", slug: "story-spotlight", name: "Customer story spotlight", seed: 308, tall: true, count: 24,
  note: "One customer, quoted at size, with their name, their company and three numbers that back the claim.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-top">
    <span class="${v.c}-av" aria-hidden="true">HL</span>
    <div><b>Hana Lindqvist</b><span>Head of ops, Northwind Freight</span></div>
    <span class="${v.c}-logo" aria-hidden="true">N/F</span>
  </div>
  <blockquote>“We closed the month in two days instead of nine. The finance team stopped asking for spreadsheets.”</blockquote>
  <div class="${v.c}-metrics">
    <div><b>-77%</b><span>close time</span></div>
    <div><b>6×</b><span>faster payouts</span></div>
    <div><b>2019</b><span>customer since</span></div>
  </div>
  <a class="${v.c}-cta" href="#">Read the story <span aria-hidden="true">→</span></a>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:440px;color:inherit;font-family:"Inter",system-ui,sans-serif;overflow:hidden;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 15%,transparent);
  background:linear-gradient(170deg,color-mix(in srgb,currentColor 4%,transparent),transparent 60%)}
.${v.c}-top{display:flex;align-items:center;gap:9px;padding:12px 14px;border-bottom:1px solid color-mix(in srgb,currentColor 11%,transparent)}
.${v.c}-av{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;font-size:9.5px;font-weight:700;
  background:var(--accent-soft);color:var(--accent-dark);letter-spacing:.02em}
.${v.c}-top b{display:block;font-size:10.5px;font-weight:600;line-height:1.3}
.${v.c}-top span{display:block;font-size:8.5px;opacity:.5;line-height:1.3}
.${v.c}-logo{margin-left:auto;font-family:var(--mono,ui-monospace);font-size:9px;font-weight:500;letter-spacing:.1em;
  padding:3px 6px;border:1px solid color-mix(in srgb,currentColor 18%,transparent);border-radius:4px;opacity:.55}
.${v.c} blockquote{margin:0;padding:${v.sz === "lg" ? "18px 16px 16px" : v.sz === "sm" ? "13px 13px 11px" : "15px 14px 13px"};
  font-size:${v.sz === "lg" ? "19px" : v.sz === "sm" ? "14.5px" : "16.5px"};line-height:1.32;letter-spacing:-.025em;font-weight:500;
  text-wrap:pretty}
.${v.c} blockquote::first-letter{color:var(--accent)}
.${v.c}-metrics{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid color-mix(in srgb,currentColor 11%,transparent);
  border-bottom:1px solid color-mix(in srgb,currentColor 11%,transparent)}
.${v.c}-metrics div{padding:9px 12px}
.${v.c}-metrics div+div{border-left:1px solid color-mix(in srgb,currentColor 9%,transparent)}
.${v.c}-metrics b{display:block;font-size:${v.sz === "lg" ? "18px" : "16px"};letter-spacing:-.04em;font-weight:700;color:var(--accent);font-variant-numeric:tabular-nums}
.${v.c}-metrics span{display:block;font-size:8.5px;letter-spacing:.05em;text-transform:uppercase;opacity:.48;margin-top:1px}
.${v.c}-cta{display:flex;align-items:center;gap:5px;padding:10px 14px;font-size:10.5px;font-weight:600;color:var(--accent);text-decoration:none}
.${v.c}-cta span{transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-cta:hover span{transform:translateX(4px)}`,
  tw: (v) => `<section class="w-full max-w-[440px] overflow-hidden rounded-xl border border-black/10 bg-[linear-gradient(170deg,rgba(0,0,0,0.035),transparent_60%)]">
  <div class="flex items-center gap-2 border-b border-black/10 px-3.5 py-3"><span class="grid size-7 place-items-center rounded-full bg-[#e6ebfb] text-[9.5px] font-bold text-[#173f9e]">HL</span><div><b class="block text-[10.5px] font-semibold">Hana Lindqvist</b><span class="block text-[8.5px] opacity-50">Head of ops, Northwind Freight</span></div><span class="ml-auto rounded border border-black/20 px-1.5 py-1 font-mono text-[9px] opacity-55">N/F</span></div>
  <blockquote class="m-0 px-3.5 py-4 text-[16.5px] font-medium leading-snug tracking-tight">“We closed the month in two days instead of nine. The finance team stopped asking for spreadsheets.”</blockquote>
  <div class="grid grid-cols-3 border-y border-black/10"><div class="p-2.5"><b class="block text-base font-bold tracking-tight text-[#1d4ed8]">-77%</b><span class="block text-[8.5px] uppercase tracking-wide opacity-50">close time</span></div><div class="border-l border-black/10 p-2.5"><b class="block text-base font-bold tracking-tight text-[#1d4ed8]">6×</b><span class="block text-[8.5px] uppercase tracking-wide opacity-50">faster payouts</span></div><div class="border-l border-black/10 p-2.5"><b class="block text-base font-bold tracking-tight text-[#1d4ed8]">2019</b><span class="block text-[8.5px] uppercase tracking-wide opacity-50">since</span></div></div>
  <a href="#" class="block px-3.5 py-2.5 text-[10.5px] font-semibold text-[#1d4ed8] no-underline">Read the story →</a>
</section>`
});

/* ------------------------------------------------------------
   9 · Testimonial masonry · Customer Designs
   ------------------------------------------------------------ */
FX({
  cat: "Customer Designs", slug: "quote-masonry", name: "Testimonial masonry", seed: 309, tall: true, count: 24,
  note: "Four short quotes in two staggered columns, each with a name, a role and a star row.",
  html: (v) => `<section class="${v.c}">
  <div class="${v.c}-col">
    <article class="${v.c}-q">
      <div class="${v.c}-stars" aria-label="5 out of 5">★★★★★</div>
      <p>“Set up took an afternoon. The first report paid for the year.”</p>
      <div class="${v.c}-who"><i>TS</i><span><b>Tomas Sera</b><em>Founder, Kite</em></span></div>
    </article>
    <article class="${v.c}-q t">
      <div class="${v.c}-stars" aria-label="5 out of 5">★★★★★</div>
      <p>“Our ops lead stopped keeping a shadow spreadsheet. That alone was the win.”</p>
      <div class="${v.c}-who"><i>RN</i><span><b>Rae Nkemelu</b><em>COO, Fieldline</em></span></div>
    </article>
  </div>
  <div class="${v.c}-col off">
    <article class="${v.c}-q">
      <div class="${v.c}-stars" aria-label="5 out of 5">★★★★★</div>
      <p>“The audit log settled an argument with our accountant in one screenshot.”</p>
      <div class="${v.c}-who"><i>MJ</i><span><b>Mira Joshi</b><em>Finance, Alto</em></span></div>
    </article>
    <article class="${v.c}-q t">
      <div class="${v.c}-stars" aria-label="5 out of 5">★★★★★</div>
      <p>“Support answers with a fix, not a link to a help centre.”</p>
      <div class="${v.c}-who"><i>PB</i><span><b>Piet Botha</b><em>CTO, Lumen</em></span></div>
    </article>
  </div>
</section>`,
  css: (v) => `.${v.c}{width:100%;max-width:460px;display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start;
  color:inherit;font-family:"Inter",system-ui,sans-serif}
.${v.c}-col{display:flex;flex-direction:column;gap:8px;min-width:0}
.${v.c}-col.off{padding-top:16px}
.${v.c}-q{margin:0;padding:11px;border-radius:calc(${R(v)} * .7);border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:color-mix(in srgb,currentColor 3%,transparent);transition:border-color ${DR(v)},transform ${DR(v)} ${EZ(v)}}
.${v.c}-q:hover{border-color:color-mix(in srgb,var(--accent) 55%,transparent);transform:translateY(-2px)}
.${v.c}-q.t{background:linear-gradient(165deg,var(--accent-soft),color-mix(in srgb,currentColor 3%,transparent) 70%)}
.${v.c}-stars{font-size:8px;letter-spacing:.14em;color:var(--accent);margin-bottom:6px}
.${v.c}-q p{margin:0 0 9px;font-size:${v.sz === "lg" ? "11.5px" : v.sz === "sm" ? "9.5px" : "10.5px"};line-height:1.5;letter-spacing:-.005em}
.${v.c}-who{display:flex;align-items:center;gap:6px;padding-top:7px;border-top:1px solid color-mix(in srgb,currentColor 10%,transparent)}
.${v.c}-who i{display:grid;place-items:center;flex:none;width:18px;height:18px;border-radius:50%;font-style:normal;font-size:7px;font-weight:700;
  background:var(--accent-soft);color:var(--accent-dark)}
.${v.c}-who span{display:flex;flex-direction:column;min-width:0;line-height:1.25}
.${v.c}-who b{font-size:8.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-who em{font-style:normal;font-size:7.5px;opacity:.45;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`,
  tw: (v) => `<section class="grid w-full max-w-[460px] grid-cols-2 items-start gap-2">
  <div class="flex flex-col gap-2">
    <article class="rounded-xl border border-black/10 bg-black/[0.03] p-2.5"><div class="mb-1.5 text-[8px] tracking-[0.14em] text-[#1d4ed8]">★★★★★</div><p class="m-0 text-[10.5px] leading-relaxed">“Set up took an afternoon. The first report paid for the year.”</p><div class="mt-2 flex items-center gap-1.5 border-t border-black/10 pt-2"><i class="grid size-[18px] place-items-center rounded-full bg-[#e6ebfb] text-[7px] font-bold not-italic text-[#173f9e]">TS</i><span class="text-[8.5px] font-semibold">Tomas Sera</span></div></article>
    <article class="rounded-xl border border-black/10 bg-[linear-gradient(165deg,#e6ebfb,rgba(0,0,0,0.03)_70%)] p-2.5"><div class="mb-1.5 text-[8px] tracking-[0.14em] text-[#1d4ed8]">★★★★★</div><p class="m-0 text-[10.5px] leading-relaxed">“Our ops lead stopped keeping a shadow spreadsheet.”</p></article>
  </div>
  <div class="flex flex-col gap-2 pt-4">
    <article class="rounded-xl border border-black/10 bg-black/[0.03] p-2.5"><div class="mb-1.5 text-[8px] tracking-[0.14em] text-[#1d4ed8]">★★★★★</div><p class="m-0 text-[10.5px] leading-relaxed">“The audit log settled an argument with our accountant.”</p></article>
    <article class="rounded-xl border border-black/10 bg-black/[0.03] p-2.5"><div class="mb-1.5 text-[8px] tracking-[0.14em] text-[#1d4ed8]">★★★★★</div><p class="m-0 text-[10.5px] leading-relaxed">“Support answers with a fix, not a link.”</p></article>
  </div>
</section>`
});

/* ------------------------------------------------------------
   10 · Team bio card · Card effects
   ------------------------------------------------------------ */
FX({
  cat: "Card effects", slug: "bio-card", name: "Team bio card", seed: 310, tall: true, count: 24,
  note: "A person at work: portrait block, name, role, one line of bio, two skills and three links.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-portrait" aria-hidden="true"><b>AK</b><i></i><span class="${v.c}-tag">Design</span></div>
  <div class="${v.c}-body">
    <h4>Ada Kessler</h4>
    <span class="${v.c}-role">Principal designer · Berlin</span>
    <p>Builds the parts of a product nobody notices until they stop working.</p>
    <div class="${v.c}-chips"><em>Systems</em><em>Motion</em></div>
    <div class="${v.c}-links">
      <a href="#" aria-label="Ada Kessler on X">X</a>
      <a href="#" aria-label="Ada Kessler on LinkedIn">in</a>
      <a href="#" aria-label="Ada Kessler's site">↗</a>
    </div>
  </div>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:250px;color:inherit;font-family:"Inter",system-ui,sans-serif;overflow:hidden;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  background:color-mix(in srgb,currentColor 3%,transparent);transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)}}
.${v.c}:hover{transform:translateY(-3px);box-shadow:0 18px 30px -24px color-mix(in srgb,currentColor 60%,transparent)}
.${v.c}-portrait{position:relative;aspect-ratio:5/4;display:grid;place-items:center;overflow:hidden;
  background:radial-gradient(90% 80% at 30% 20%,var(--accent-soft),transparent 70%),color-mix(in srgb,currentColor 7%,transparent)}
.${v.c}-portrait b{font-size:${v.sz === "lg" ? "44px" : v.sz === "sm" ? "32px" : "38px"};letter-spacing:-.07em;font-weight:700;color:var(--accent);opacity:.9}
.${v.c}-portrait i{position:absolute;inset:auto 0 0;height:46%;background:linear-gradient(transparent,color-mix(in srgb,currentColor 10%,transparent))}
.${v.c}-portrait::after{content:"";position:absolute;inset:0;
  background:linear-gradient(90deg,color-mix(in srgb,currentColor 10%,transparent) 1px,transparent 1px) 0 0/14px 100%;
  opacity:.4;-webkit-mask-image:linear-gradient(180deg,transparent,#000);mask-image:linear-gradient(180deg,transparent,#000)}
.${v.c}-tag{position:absolute;left:8px;top:8px;z-index:2;font-size:7px;font-weight:700;letter-spacing:.13em;text-transform:uppercase;
  padding:2px 6px;border-radius:999px;background:#fffdf6;color:var(--accent-dark);box-shadow:0 2px 6px -3px rgba(0,0,0,.4)}
.${v.c}-body{padding:11px 12px 12px}
.${v.c}-body h4{margin:0;font-size:${v.sz === "lg" ? "15px" : "13.5px"};font-weight:700;letter-spacing:-.025em}
.${v.c}-role{display:block;font-size:8.5px;letter-spacing:.02em;opacity:.5;margin-top:1px}
.${v.c}-body p{margin:7px 0 9px;font-size:10px;line-height:1.5;opacity:.7}
.${v.c}-chips{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:10px}
.${v.c}-chips em{font-style:normal;font-size:8px;font-weight:600;letter-spacing:.04em;padding:2px 6px;border-radius:999px;
  background:var(--accent-soft);color:var(--accent-dark)}
.${v.c}-links{display:flex;gap:5px;padding-top:8px;border-top:1px solid color-mix(in srgb,currentColor 10%,transparent)}
.${v.c}-links a{display:grid;place-items:center;width:20px;height:20px;border-radius:6px;font-size:8.5px;font-weight:600;
  text-decoration:none;color:inherit;border:1px solid color-mix(in srgb,currentColor 15%,transparent);opacity:.7;
  transition:opacity ${DR(v)},background ${DR(v)},color ${DR(v)}}
.${v.c}-links a:hover{opacity:1;background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}`,
  tw: (v) => `<article class="w-full max-w-[250px] overflow-hidden rounded-xl border border-black/10 bg-black/[0.03]">
  <div class="relative grid aspect-[5/4] place-items-center overflow-hidden bg-[radial-gradient(90%_80%_at_30%_20%,#e6ebfb,transparent_70%)]"><b class="text-[38px] font-bold tracking-tighter text-[#1d4ed8] opacity-90">AK</b><span class="absolute left-2 top-2 rounded-full bg-white px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-widest text-[#173f9e]">Design</span></div>
  <div class="p-3"><h4 class="m-0 text-[13.5px] font-bold tracking-tight">Ada Kessler</h4><span class="mt-0.5 block text-[8.5px] opacity-50">Principal designer · Berlin</span><p class="my-2 text-[10px] leading-relaxed opacity-70">Builds the parts of a product nobody notices until they stop working.</p><div class="mb-2.5 flex gap-1"><em class="rounded-full bg-[#e6ebfb] px-1.5 py-0.5 text-[8px] font-semibold not-italic text-[#173f9e]">Systems</em><em class="rounded-full bg-[#e6ebfb] px-1.5 py-0.5 text-[8px] font-semibold not-italic text-[#173f9e]">Motion</em></div><div class="flex gap-1 border-t border-black/10 pt-2 text-[8.5px] font-semibold"><a href="#" class="grid size-5 place-items-center rounded-md border border-black/15 no-underline">X</a><a href="#" class="grid size-5 place-items-center rounded-md border border-black/15 no-underline">in</a></div></div>
</article>`
});

/* ------------------------------------------------------------
   11 · Pull quote · Editorial & Type
   ------------------------------------------------------------ */
FX({
  cat: "Editorial & Type", slug: "pull-quote", name: "Editorial pull quote", seed: 311, count: 24,
  note: "A single sentence set large between two hairlines, with the issue, the page and the source beneath.",
  html: (v) => `<figure class="${v.c}">
  <div class="${v.c}-meta"><span>Field notes</span><span>No. 14 · p. 62</span></div>
  <blockquote>“A good interface is a promise kept quietly, again and again, until nobody thinks to check.”</blockquote>
  <figcaption><b>Elena Sokolova</b><span>Design lead, Marlowe Studio</span></figcaption>
  <div class="${v.c}-mark" aria-hidden="true">❖</div>
</figure>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:420px;margin:0;color:inherit;
  font-family:"Iowan Old Style","Palatino Linotype",Georgia,serif;
  padding:${v.sz === "lg" ? "20px 4px 18px" : v.sz === "sm" ? "14px 4px 13px" : "17px 4px 15px"};
  border-top:2px solid var(--accent);border-bottom:1px solid color-mix(in srgb,currentColor 16%,transparent);
  background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 5%,transparent),transparent 55%)}
.${v.c}-meta{display:flex;justify-content:space-between;gap:12px;font-family:"Inter",system-ui,sans-serif;
  font-size:8.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;opacity:.5;margin-bottom:12px}
.${v.c} blockquote{margin:0;font-size:${v.sz === "lg" ? "28px" : v.sz === "sm" ? "20px" : "24px"};line-height:1.16;
  letter-spacing:-.03em;text-wrap:balance}
.${v.c} blockquote::before{content:"“";display:block;font-size:52px;line-height:.55;color:var(--accent);margin-bottom:2px}
.${v.c} figcaption{display:flex;align-items:baseline;gap:8px;font-family:"Inter",system-ui,sans-serif;margin-top:14px}
.${v.c} figcaption b{font-size:9.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase}
.${v.c} figcaption span{font-size:9px;opacity:.5}
.${v.c}-mark{position:absolute;right:6px;bottom:10px;font-size:11px;color:var(--accent);opacity:.5}`,
  tw: (v) => `<figure class="m-0 w-full max-w-[420px] border-t-2 border-[#1d4ed8] border-b border-black/15 bg-[linear-gradient(180deg,rgba(29,78,216,0.05),transparent_55%)] px-1 py-4 font-serif">
  <div class="mb-3 flex justify-between font-sans text-[8.5px] font-semibold uppercase tracking-[0.16em] opacity-50"><span>Field notes</span><span>No. 14 · p. 62</span></div>
  <blockquote class="m-0 text-[24px] leading-tight tracking-tight">“A good interface is a promise kept quietly, again and again, until nobody thinks to check.”</blockquote>
  <figcaption class="mt-3.5 flex items-baseline gap-2 font-sans"><b class="text-[9.5px] font-bold uppercase tracking-wide">Elena Sokolova</b><span class="text-[9px] opacity-50">Design lead, Marlowe Studio</span></figcaption>
</figure>`
});

/* ------------------------------------------------------------
   12 · Drop cap feature · Editorial & Type
   ------------------------------------------------------------ */
FX({
  cat: "Editorial & Type", slug: "drop-cap", name: "Drop cap opener", seed: 312, tall: true, count: 24,
  note: "An article opener with a drop cap, a margin note and a byline rule, set like a printed page.",
  html: (v) => `<article class="${v.c}">
  <header>
    <span class="${v.c}-rub">Essay</span>
    <h3>The quiet cost of<br>a fast release</h3>
    <div class="${v.c}-by"><span>Words by Ivar Lund</span><span>6 min read</span></div>
  </header>
  <div class="${v.c}-body">
    <p class="${v.c}-lead">Teams ship faster than ever and still feel slower. The bottleneck moved out of the build and into the handover, where context dies between people.</p>
    <aside class="${v.c}-note"><b>On the numbers</b><span>Forty-one teams, three quarters, one shared build system.</span></aside>
    <p>None of this is a tooling problem. It is a reading problem: nobody has time to read the note that would have saved the meeting.</p>
    <span class="${v.c}-end" aria-hidden="true">◆</span>
  </div>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:450px;color:inherit;font-family:"Inter",system-ui,sans-serif;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  padding:${v.sz === "lg" ? "18px" : v.sz === "sm" ? "12px" : "15px"};background:color-mix(in srgb,currentColor 2%,transparent)}
.${v.c} header{padding-bottom:11px;border-bottom:1px solid color-mix(in srgb,currentColor 16%,transparent)}
.${v.c}-rub{font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--accent)}
.${v.c} h3{margin:6px 0 8px;font-family:"Iowan Old Style","Palatino Linotype",Georgia,serif;font-size:${v.sz === "lg" ? "27px" : v.sz === "sm" ? "20px" : "24px"};line-height:1.02;letter-spacing:-.035em;font-weight:600}
.${v.c}-by{display:flex;justify-content:space-between;gap:10px;font-size:8.5px;letter-spacing:.05em;text-transform:uppercase;opacity:.46}
.${v.c}-body{padding-top:11px;font-family:"Iowan Old Style","Palatino Linotype",Georgia,serif;font-size:11.5px;line-height:1.62}
.${v.c}-lead{margin:0 0 9px}
.${v.c}-lead::first-letter{float:left;font-size:38px;line-height:.82;padding:2px 5px 0 0;color:var(--accent);font-weight:700}
.${v.c} p{margin:0 0 9px;opacity:.82}
.${v.c}-note{display:grid;gap:2px;margin:0 0 9px;padding:8px 10px;border-left:2px solid var(--accent);
  background:color-mix(in srgb,var(--accent) 6%,transparent);font-family:"Inter",system-ui,sans-serif}
.${v.c}-note b{font-size:8.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.${v.c}-note span{font-size:9.5px;line-height:1.45;opacity:.6}
.${v.c}-end{display:block;text-align:center;font-size:8px;color:var(--accent);opacity:.6;margin-top:2px}`,
  tw: (v) => `<article class="w-full max-w-[450px] rounded-xl border border-black/10 bg-black/[0.02] p-4">
  <header class="border-b border-black/15 pb-3"><span class="text-[9px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">Essay</span><h3 class="my-2 font-serif text-2xl font-semibold leading-none tracking-tight">The quiet cost of a fast release</h3><div class="flex justify-between text-[8.5px] uppercase tracking-wide opacity-45"><span>Words by Ivar Lund</span><span>6 min read</span></div></header>
  <div class="pt-3 font-serif text-[11.5px] leading-relaxed"><p class="m-0 mb-2">Teams ship faster than ever and still feel slower.</p><aside class="mb-2 border-l-2 border-[#1d4ed8] bg-[#1d4ed8]/[0.06] px-2.5 py-2 font-sans"><b class="block text-[8.5px] uppercase tracking-wide text-[#1d4ed8]">On the numbers</b><span class="text-[9.5px] leading-snug opacity-60">Forty-one teams, three quarters.</span></aside><p class="m-0 opacity-80">None of this is a tooling problem.</p></div>
</article>`
});

/* ------------------------------------------------------------
   13 · Slim footer · Nav bars
   ------------------------------------------------------------ */
FX({
  cat: "Nav bars", slug: "footer-slim", name: "Slim footer", seed: 313, tall: true, count: 24,
  note: "A footer that still fits a phone: brand and sign-up on top, three link columns, then the legal line.",
  html: (v) => `<footer class="${v.c}">
  <div class="${v.c}-top">
    <div class="${v.c}-brand">
      <span class="${v.c}-mark" aria-hidden="true"></span>
      <div><b>Effects Shelf</b><span>Interface pieces, free to use.</span></div>
    </div>
    <form class="${v.c}-form" onsubmit="return false">
      <input type="email" placeholder="you@studio.com" autocomplete="off" aria-label="Email address">
      <button type="submit">Join</button>
    </form>
  </div>
  <nav class="${v.c}-cols" aria-label="Footer">
    <div><b>Browse</b><a href="#">Components</a><a href="#">Page Lab</a><a href="#">Symbols</a></div>
    <div><b>Build</b><a href="#">Tailwind</a><a href="#">React</a><a href="#">Next.js</a></div>
    <div><b>Studio</b><a href="#">About</a><a href="#">Licence</a><a href="#">Contact</a></div>
  </nav>
  <div class="${v.c}-legal">
    <span>© 2026 Effects Shelf</span>
    <span class="${v.c}-set">Free for personal and commercial work</span>
    <a href="#">Top ↑</a>
  </div>
</footer>`,
  css: (v) => `.${v.c}{width:100%;max-width:520px;color:inherit;font-family:"Inter",system-ui,sans-serif;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  padding:${v.sz === "lg" ? "16px 16px 12px" : v.sz === "sm" ? "11px 12px 9px" : "13px 14px 10px"};
  background:linear-gradient(180deg,color-mix(in srgb,currentColor 4%,transparent),transparent)}
.${v.c}-top{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding-bottom:12px;
  border-bottom:1px solid color-mix(in srgb,currentColor 12%,transparent)}
.${v.c}-brand{display:flex;align-items:center;gap:8px;min-width:0}
.${v.c}-mark{position:relative;flex:none;width:24px;height:24px;border-radius:7px;background:var(--accent)}
.${v.c}-mark::after{content:"";position:absolute;left:5px;right:5px;top:10px;height:3px;border-radius:2px;background:var(--accent-ink)}
.${v.c}-brand b{display:block;font-size:12px;font-weight:700;letter-spacing:-.02em}
.${v.c}-brand span{display:block;font-size:8.5px;opacity:.5;margin-top:1px}
.${v.c}-form{display:flex;align-items:center;gap:5px;flex:1 1 190px;max-width:230px;min-width:0}
.${v.c}-form input{flex:1 1 auto;width:100%;min-width:0;padding:6px 9px;font:inherit;font-size:10px;color:inherit;background:color-mix(in srgb,currentColor 4%,transparent);
  border:1px solid color-mix(in srgb,currentColor 16%,transparent);border-radius:6px}
.${v.c}-form input::placeholder{color:currentColor;opacity:.4}
.${v.c}-form input:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 2px var(--accent-soft)}
.${v.c}-form button{padding:6px 11px;border:0;border-radius:6px;background:var(--accent);color:var(--accent-ink);
  font:inherit;font-size:10px;font-weight:600;cursor:pointer;transition:filter ${DR(v)}}
.${v.c}-form button:hover{filter:brightness(1.08)}
.${v.c}-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:12px 0}
.${v.c}-cols div{display:flex;flex-direction:column;gap:4px;min-width:0}
.${v.c}-cols b{font-size:8px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;opacity:.45;margin-bottom:1px}
.${v.c}-cols a{font-size:10px;color:inherit;text-decoration:none;opacity:.72;width:max-content;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${v.c}-cols a:hover{opacity:1;color:var(--accent)}
.${v.c}-legal{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding-top:9px;border-top:1px solid color-mix(in srgb,currentColor 11%,transparent);
  font-size:8px;letter-spacing:.03em;opacity:.5}
.${v.c}-set{padding:1px 5px;border-radius:999px;border:1px solid color-mix(in srgb,currentColor 18%,transparent)}
.${v.c}-legal a{margin-left:auto;color:var(--accent);text-decoration:none;font-weight:600;opacity:.9;white-space:nowrap}`,
  tw: (v) => `<footer class="w-full max-w-[520px] rounded-xl border border-black/10 bg-[linear-gradient(180deg,rgba(0,0,0,0.035),transparent)] px-3.5 py-3">
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-3">
    <div class="flex items-center gap-2"><span class="size-6 rounded-md bg-[#1d4ed8]"></span><div><b class="block text-xs font-bold tracking-tight">Effects Shelf</b><span class="block text-[8.5px] opacity-50">Interface pieces, free to use.</span></div></div>
    <form class="flex items-center gap-1.5" onsubmit="return false"><input type="email" placeholder="you@studio.com" class="w-32 rounded-md border border-black/15 bg-black/[0.04] px-2 py-1.5 text-[10px]"><button class="rounded-md bg-[#1d4ed8] px-2.5 py-1.5 text-[10px] font-semibold text-white">Join</button></form>
  </div>
  <div class="grid grid-cols-3 gap-3 py-3 text-[10px]"><div class="flex flex-col gap-1"><b class="text-[8px] uppercase tracking-widest opacity-45">Browse</b><a href="#" class="text-inherit no-underline opacity-70">Components</a><a href="#" class="text-inherit no-underline opacity-70">Symbols</a></div><div class="flex flex-col gap-1"><b class="text-[8px] uppercase tracking-widest opacity-45">Build</b><a href="#" class="text-inherit no-underline opacity-70">React</a><a href="#" class="text-inherit no-underline opacity-70">Next.js</a></div><div class="flex flex-col gap-1"><b class="text-[8px] uppercase tracking-widest opacity-45">Studio</b><a href="#" class="text-inherit no-underline opacity-70">About</a><a href="#" class="text-inherit no-underline opacity-70">Licence</a></div></div>
  <div class="flex flex-wrap items-center gap-2.5 border-t border-black/10 pt-2.5 text-[8px] opacity-50"><span>© 2026 Effects Shelf</span><span class="rounded-full border border-black/20 px-1.5 py-0.5">Free for commercial work</span><a href="#" class="ml-auto font-semibold text-[#1d4ed8] no-underline">Top ↑</a></div>
</footer>`
});

/* ------------------------------------------------------------
   14 · Floating pill nav · Nav bars
   ------------------------------------------------------------ */
FX({
  cat: "Nav bars", slug: "nav-float", name: "Floating pill nav", seed: 314, count: 24,
  note: "A nav bar that floats off the edge of the page: mark, four links, a light CTA and one account dot.",
  html: (v) => `<nav class="${v.c}" aria-label="Primary">
  <a class="${v.c}-brand" href="#"><span aria-hidden="true"></span>Marlowe</a>
  <div class="${v.c}-links">
    <a href="#" class="on">Work</a>
    <a href="#">Studio</a>
    <a href="#">Notes</a>
    <a href="#">Contact</a>
  </div>
  <a class="${v.c}-cta" href="#">Start a project <span aria-hidden="true">↗</span></a>
  <a class="${v.c}-acc" href="#" aria-label="Account">AK</a>
</nav>`,
  css: (v) => `.${v.c}{display:flex;align-items:center;gap:${v.sz === "lg" ? "14px" : "11px"};width:100%;max-width:520px;color:inherit;
  font-family:"Inter",system-ui,sans-serif;padding:${v.sz === "lg" ? "10px 12px 10px 16px" : v.sz === "sm" ? "7px 8px 7px 12px" : "8px 10px 8px 14px"};
  border-radius:${v.sh === "sharp" ? "8px" : v.sh === "round" ? "14px" : v.sh === "squircle" ? "22px" : "999px"};
  border:1px solid color-mix(in srgb,currentColor 15%,transparent);
  background:color-mix(in srgb,currentColor 4%,transparent);
  box-shadow:0 14px 30px -26px color-mix(in srgb,currentColor 80%,transparent);
  -webkit-backdrop-filter:blur(9px);backdrop-filter:blur(9px)}
.${v.c}-brand{display:inline-flex;align-items:center;gap:7px;font-size:${v.sz === "lg" ? "14px" : "12.5px"};font-weight:700;letter-spacing:-.03em;
  color:inherit;text-decoration:none;flex:none}
.${v.c}-brand span{position:relative;width:18px;height:18px;border-radius:50%;background:var(--accent);flex:none}
.${v.c}-brand span::after{content:"";position:absolute;inset:5px 4px;border-radius:50%;border:1.5px solid var(--accent-ink);border-right-color:transparent}
.${v.c}-links{display:flex;align-items:center;gap:${v.sz === "lg" ? "4px" : "2px"};margin-left:auto;min-width:0}
.${v.c}-links a{position:relative;font-size:10.5px;font-weight:500;letter-spacing:-.005em;color:inherit;text-decoration:none;opacity:.64;
  padding:5px 7px;border-radius:999px;transition:opacity ${DR(v)},background ${DR(v)}}
.${v.c}-links a:hover{opacity:1;background:color-mix(in srgb,currentColor 8%,transparent)}
.${v.c}-links a.on{opacity:1;font-weight:600;background:var(--accent-soft);color:var(--accent-dark)}
.${v.c}-cta{flex:none;display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:999px;
  background:var(--accent);color:var(--accent-ink);font-size:10px;font-weight:600;text-decoration:none;white-space:nowrap;
  transition:transform ${DR(v)} ${EZ(v)},filter ${DR(v)}}
.${v.c}-cta:hover{transform:translateY(-1px);filter:brightness(1.08)}
.${v.c}-cta span{font-size:9px}
.${v.c}-acc{display:grid;place-items:center;flex:none;width:23px;height:23px;border-radius:50%;font-size:8px;font-weight:700;
  text-decoration:none;color:var(--accent-dark);background:var(--accent-soft);border:1px solid color-mix(in srgb,var(--accent) 30%,transparent)}
.${v.c}-acc:hover{background:var(--accent);color:var(--accent-ink)}`,
  tw: (v) => `<nav class="flex w-full max-w-[520px] items-center gap-3 rounded-full border border-black/15 bg-black/[0.04] px-4 py-2 shadow-[0_14px_30px_-26px_rgba(0,0,0,0.8)] backdrop-blur">
  <a href="#" class="inline-flex items-center gap-1.5 text-[12.5px] font-bold tracking-tight text-inherit no-underline"><span class="size-[18px] rounded-full bg-[#1d4ed8]"></span>Marlowe</a>
  <div class="ml-auto flex items-center gap-0.5 text-[10.5px]"><a href="#" class="rounded-full bg-[#e6ebfb] px-2 py-1 font-semibold text-[#173f9e] no-underline">Work</a><a href="#" class="px-2 py-1 text-inherit no-underline opacity-65">Studio</a><a href="#" class="px-2 py-1 text-inherit no-underline opacity-65">Notes</a></div>
  <a href="#" class="rounded-full bg-[#1d4ed8] px-2.5 py-1.5 text-[10px] font-semibold whitespace-nowrap text-white no-underline">Start a project ↗</a>
  <a href="#" class="grid size-[23px] place-items-center rounded-full bg-[#e6ebfb] text-[8px] font-bold text-[#173f9e] no-underline">AK</a>
</nav>`
});

/* ------------------------------------------------------------
   15 · Split CTA button · Buttons
   ------------------------------------------------------------ */
FX({
  cat: "Buttons", slug: "split-cta", name: "Split CTA button", seed: 315, count: 24,
  note: "A button in two halves: the label, then an arrow cell that slides on hover and keeps its own edge.",
  html: (v) => `<a class="${v.c}" href="#" role="button">
  <span class="${v.c}-lbl">Start a free trial</span>
  <span class="${v.c}-cell" aria-hidden="true"><i>→</i></span>
</a>`,
  css: (v) => `.${v.c}{position:relative;display:inline-flex;align-items:stretch;overflow:hidden;text-decoration:none;
  font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};font-weight:600;letter-spacing:-.01em;
  border-radius:${R(v)};${fill(v)};
  transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)},background ${DR(v)},color ${DR(v)},border-color ${DR(v)}}
.${v.c}-lbl{padding:${P(v)};display:flex;align-items:center;white-space:nowrap}
.${v.c}-cell{display:grid;place-items:center;width:${v.sz === "lg" ? "40px" : v.sz === "sm" ? "30px" : "35px"};
  border-left:1px solid color-mix(in srgb,currentColor 28%,transparent);overflow:hidden}
.${v.c}-cell i{font-style:normal;font-size:${v.sz === "lg" ? "15px" : "13px"};transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}:hover{${fillHover(v)};transform:translateY(-1px)}
.${v.c}:hover .${v.c}-cell i{transform:translateX(3px)}
.${v.c}:active{transform:translateY(0) scale(.99)}
.${v.c}:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.${v.c}-lbl,.${v.c}-cell{transition:background ${DR(v)},color ${DR(v)}}
.${v.c}[class]:hover .${v.c}-cell{border-left-color:color-mix(in srgb,currentColor 40%,transparent)}`,
  tw: (v) => `<a href="#" class="inline-flex items-stretch overflow-hidden rounded-lg bg-[#1d4ed8] text-[13.5px] font-semibold text-white no-underline"><span class="flex items-center px-5 py-3">Start a free trial</span><span class="grid w-9 place-items-center border-l border-white/30">→</span></a>`
});

/* ------------------------------------------------------------
   16 · Action cluster · Buttons
   ------------------------------------------------------------ */
FX({
  cat: "Buttons", slug: "action-cluster", name: "Action cluster", seed: 316, count: 24,
  note: "Three related actions in one joined control, each with a small mark and a count where it earns one.",
  html: (v) => `<div class="${v.c}" role="group" aria-label="Document actions">
  <button type="button" class="${v.c}-b">
    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.2 2.6 13.4 4.8 5.6 12.6 2.4 13.6l1-3.2Z"/></svg>
    <span>Edit</span>
  </button>
  <button type="button" class="${v.c}-b">
    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.4 3.2H3.2v9.6h9.6V9.6"/><path d="M9.2 2.4h4.4v4.4"/><path d="M8.2 7.8 13.4 2.6"/></svg>
    <span>Share</span>
  </button>
  <button type="button" class="${v.c}-b">
    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.2 6.2 11.4 13 4.6"/></svg>
    <span>Save</span>
    <b>12</b>
  </button>
</div>`,
  css: (v) => `.${v.c}{display:inline-flex;align-items:stretch;overflow:hidden;font-family:"Inter",system-ui,sans-serif;
  border-radius:${R(v)};${fill(v)};
  transition:box-shadow ${DR(v)},background ${DR(v)},color ${DR(v)},border-color ${DR(v)}}
.${v.c}-b{display:inline-flex;align-items:center;gap:6px;padding:${v.sz === "lg" ? "9px 14px" : v.sz === "sm" ? "6px 10px" : "7px 12px"};
  border:0;background:transparent;color:inherit;font:inherit;font-size:${FSZ(v)};font-weight:600;letter-spacing:-.01em;cursor:pointer;white-space:nowrap;
  transition:background ${DR(v)}}
.${v.c}-b+.${v.c}-b{border-left:1px solid color-mix(in srgb,currentColor 26%,transparent)}
.${v.c}-b svg{opacity:.8;flex:none}
.${v.c}-b:hover{background:color-mix(in srgb,currentColor 12%,transparent)}
.${v.c}-b:active{background:color-mix(in srgb,currentColor 20%,transparent)}
.${v.c}-b:focus-visible{outline:2px solid var(--accent);outline-offset:-3px}
.${v.c}-b b{font-size:8.5px;font-weight:700;padding:1px 5px;border-radius:999px;background:color-mix(in srgb,currentColor 16%,transparent)}
.${v.c}-b:hover b{background:color-mix(in srgb,currentColor 24%,transparent)}
.${v.c}:hover{${fillHover(v)}}`,
  tw: (v) => `<div class="inline-flex items-stretch overflow-hidden rounded-lg bg-[#1d4ed8] text-[13.5px] font-semibold text-white">
  <button class="inline-flex items-center gap-1.5 border-0 bg-transparent px-3 py-2 text-inherit">Edit</button>
  <button class="inline-flex items-center gap-1.5 border-0 border-l border-white/30 bg-transparent px-3 py-2 text-inherit">Share</button>
  <button class="inline-flex items-center gap-1.5 border-0 border-l border-white/30 bg-transparent px-3 py-2 text-inherit">Save<b class="rounded-full bg-white/20 px-1.5 py-0.5 text-[8.5px]">12</b></button>
</div>`
});

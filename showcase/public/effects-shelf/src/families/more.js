import { R, EZ, DR, fill, fillHover, F } from "../core/engine.js";

/* ===================== MORE PIECES =====================
   The catch-all shelf: the page furniture that never gets its own
   category — empty states, cookie bars, alerts, newsletter blocks,
   404 panels, breadcrumbs, FAQ lists and announcement bars.
   ============================================================ */

F({
  cat: "More pieces", slug: "mp-empty", name: "Empty state panel", seed: 111,
  note: "The screen after a filter returns nothing: a mark, one honest sentence and the way back.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-mark" aria-hidden="true"><i></i></span>
  <b>No projects yet</b>
  <p>Anything you create lands here. Start with a template or open a blank canvas.</p>
  <div class="${v.c}-row"><button type="button" class="${v.c}-b1">New project</button><button type="button" class="${v.c}-b2">Browse templates</button></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:380px;padding:26px 24px 24px;text-align:center;border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;font-family:"Inter",system-ui,sans-serif;box-shadow:0 2px 8px rgba(23,25,31,.04)}
.${v.c}-mark{width:46px;height:46px;border-radius:${R(v)};margin:0 auto 14px;display:grid;place-items:center;background:var(--accent-soft);border:1px solid rgba(23,25,31,.06)}
.${v.c}-mark i{width:18px;height:14px;border:1.6px dashed var(--accent);border-radius:3px;display:block}
.${v.c} b{display:block;font-size:15px;letter-spacing:-.015em}
.${v.c} p{margin:6px auto 16px;max-width:30ch;font-size:12px;line-height:1.55;color:#6b6355}
.${v.c}-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.${v.c}-b1,.${v.c}-b2{border-radius:${v.sh === "pill" ? "999px" : v.sh === "sharp" ? "3px" : "9px"};padding:9px 16px;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;transition:all ${DR(v)} ${EZ(v)}}
.${v.c}-b1{${fill(v)}}
.${v.c}-b1:hover{${fillHover(v)}}
.${v.c}-b2{background:transparent;border:1px solid #e8dcc3;color:#17191f}
.${v.c}-b2:hover{border-color:var(--accent);color:var(--accent)}`,
  tw: (v) => `<div class="w-full max-w-[380px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 pb-6 pt-7 text-center shadow-sm">
  <span class="mx-auto mb-3.5 grid h-[46px] w-[46px] place-items-center rounded-xl bg-[#e6ebfb]"><i class="block h-3.5 w-[18px] rounded border border-dashed border-[#1d4ed8]"></i></span>
  <b class="block text-[15px] tracking-[-0.015em]">No projects yet</b>
  <p class="mx-auto mb-4 mt-1.5 max-w-[30ch] text-xs leading-relaxed text-[#6b6355]">Anything you create lands here. Start with a template or open a blank canvas.</p>
  <div class="flex flex-wrap justify-center gap-2"><button class="rounded-lg bg-[#1d4ed8] px-4 py-2 text-[12.5px] font-semibold text-white">New project</button><button class="rounded-lg border border-[#e8dcc3] px-4 py-2 text-[12.5px] font-semibold">Browse templates</button></div>
</div>`
});

F({
  cat: "More pieces", slug: "mp-cookie", name: "Cookie consent bar", seed: 112,
  note: "A bottom bar that asks once: what it stores, two clear choices, and a link to the policy.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-ico" aria-hidden="true">◐</span>
  <p>We use two cookies: one to keep you signed in, one to count visits. No ad trackers. <a href="#">Cookie policy</a></p>
  <div class="${v.c}-row"><button type="button" class="${v.c}-no">Essential only</button><button type="button" class="${v.c}-yes">Accept all</button></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:440px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:13px 16px;border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;box-shadow:0 14px 34px -22px rgba(23,25,31,.5);font-family:"Inter",system-ui,sans-serif}
.${v.c}-ico{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent);font-size:14px;flex:none}
.${v.c} p{margin:0;flex:1 1 190px;min-width:0;font-size:11.5px;line-height:1.5;color:#474136}
.${v.c} p a{color:var(--accent);text-underline-offset:2px}
.${v.c}-row{display:flex;gap:6px;flex:none}
.${v.c}-no,.${v.c}-yes{font:inherit;font-size:11.5px;font-weight:600;padding:7px 12px;border-radius:${v.sh === "pill" ? "999px" : "8px"};cursor:pointer;transition:all ${DR(v)} ${EZ(v)};white-space:nowrap}
.${v.c}-no{background:transparent;border:1px solid #e8dcc3;color:#474136}
.${v.c}-no:hover{border-color:var(--accent);color:var(--accent)}
.${v.c}-yes{${fill(v)}}
.${v.c}-yes:hover{${fillHover(v)}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.querySelectorAll(".${v.c}-no,.${v.c}-yes").forEach(function(b){
  b.addEventListener("click", function(){ box.style.transition = "opacity .3s,transform .3s"; box.style.opacity = "0"; box.style.transform = "translateY(10px)"; setTimeout(function(){ box.style.display = "none"; }, 320); });
});`,
  tw: (v) => `<div class="flex w-full max-w-[440px] flex-wrap items-center gap-3 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-4 py-3 shadow-xl">
  <span class="grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-[#e6ebfb] text-[14px] text-[#1d4ed8]">◐</span>
  <p class="m-0 min-w-0 flex-1 text-[11.5px] leading-snug text-[#474136]">We use two cookies: one to keep you signed in, one to count visits. <a class="text-[#1d4ed8] underline underline-offset-2" href="#">Cookie policy</a></p>
  <div class="flex gap-1.5"><button class="rounded-lg border border-[#e8dcc3] px-3 py-1.5 text-[11.5px] font-semibold">Essential only</button><button class="rounded-lg bg-[#1d4ed8] px-3 py-1.5 text-[11.5px] font-semibold text-white">Accept all</button></div>
</div>`
});

F({
  cat: "More pieces", slug: "mp-alert", name: "Inline alert banner", seed: 113,
  note: "A single-row alert with a status mark, a message and a dismiss — coloured by the accent.",
  html: (v) => `<div class="${v.c}" role="status">
  <span class="${v.c}-ico" aria-hidden="true">!</span>
  <div class="${v.c}-txt"><b>Payment failed</b><span>Your card was declined by the issuer. Try another method.</span></div>
  <button type="button" class="${v.c}-x" aria-label="Dismiss">✕</button>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:420px;display:flex;align-items:flex-start;gap:10px;padding:11px 13px;border-radius:${R(v)};
  background:var(--accent-soft);border:1px solid var(--accent-glow);border-left:3px solid var(--accent);font-family:"Inter",system-ui,sans-serif}
.${v.c}-ico{width:20px;height:20px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font-size:11px;font-weight:800;flex:none;margin-top:1px}
.${v.c}-txt b{display:block;font-size:12px;font-weight:700;color:#17191f;letter-spacing:-.01em}
.${v.c}-txt span{display:block;margin-top:2px;font-size:11px;line-height:1.45;color:#474136}
.${v.c}-x{margin-left:auto;border:0;background:transparent;color:#6b6355;font-size:11px;cursor:pointer;padding:0 2px;line-height:1.6}
.${v.c}-x:hover{color:#17191f}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.querySelector(".${v.c}-x").addEventListener("click", function(){ box.style.transition = "opacity .25s"; box.style.opacity = "0"; setTimeout(function(){ box.remove(); }, 260); });`,
  tw: (v) => `<div role="status" class="flex w-full max-w-[420px] items-start gap-2.5 rounded-xl border border-[#1d4ed8]/20 border-l-[3px] border-l-[#1d4ed8] bg-[#e6ebfb] px-3 py-2.5">
  <span class="grid h-5 w-5 flex-none place-items-center rounded-full bg-[#1d4ed8] text-[11px] font-extrabold text-white">!</span>
  <div><b class="block text-xs font-bold tracking-[-0.01em]">Payment failed</b><span class="mt-0.5 block text-[11px] leading-snug text-[#474136]">Your card was declined by the issuer. Try another method.</span></div>
  <button class="ml-auto border-0 bg-transparent text-[11px] text-[#6b6355]">✕</button>
</div>`
});

F({
  cat: "More pieces", slug: "mp-newsletter", name: "Newsletter signup block", seed: 114,
  note: "A one-field signup with promise, input and button — the block every site needs once.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-kick">Once a month</span>
  <b>Field notes from the studio</b>
  <p>One email with what we built, what broke, and what we learned. No promotions.</p>
  <form class="${v.c}-f" onsubmit="return false">
    <input type="email" placeholder="you@studio.com" aria-label="Email address">
    <button type="submit" class="${v.c}-go">Subscribe</button>
  </form>
  <span class="${v.c}-fine">Unsubscribe in one click.</span>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:380px;padding:20px 22px;border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;font-family:"Inter",system-ui,sans-serif;box-shadow:0 2px 10px -4px rgba(23,25,31,.12)}
.${v.c}-kick{display:inline-block;font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:7px}
.${v.c} b{display:block;font-size:16px;letter-spacing:-.02em;line-height:1.25}
.${v.c} p{margin:5px 0 14px;font-size:11.5px;line-height:1.5;color:#6b6355}
.${v.c}-f{display:flex;gap:6px}
.${v.c}-f input{flex:1;min-width:0;padding:9px 11px;border:1px solid #e8dcc3;border-radius:${v.sh === "pill" ? "999px" : "8px"};font:inherit;font-size:12px;background:#fbf5e6;color:#17191f}
.${v.c}-f input:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-glow)}
.${v.c}-go{${fill(v)};font:inherit;font-size:12px;font-weight:600;padding:9px 15px;border-radius:${v.sh === "pill" ? "999px" : "8px"};cursor:pointer;transition:all ${DR(v)} ${EZ(v)}}
.${v.c}-go:hover{${fillHover(v)}}
.${v.c}-fine{display:block;margin-top:8px;font-size:9.5px;color:#a99c83}`,
  tw: (v) => `<div class="w-full max-w-[380px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-[22px] py-5 shadow-sm">
  <span class="mb-1.5 inline-block text-[9px] font-bold uppercase tracking-[0.14em] text-[#1d4ed8]">Once a month</span>
  <b class="block text-base leading-tight tracking-[-0.02em]">Field notes from the studio</b>
  <p class="mb-3.5 mt-1 text-[11.5px] leading-relaxed text-[#6b6355]">One email with what we built, what broke, and what we learned. No promotions.</p>
  <form class="flex gap-1.5"><input class="min-w-0 flex-1 rounded-lg border border-[#e8dcc3] bg-[#fbf5e6] px-3 py-2 text-xs" placeholder="you@studio.com"><button class="rounded-lg bg-[#1d4ed8] px-4 py-2 text-xs font-semibold text-white">Subscribe</button></form>
  <span class="mt-2 block text-[9.5px] text-[#a99c83]">Unsubscribe in one click.</span>
</div>`
});

F({
  cat: "More pieces", slug: "mp-404", name: "404 panel", seed: 115,
  note: "A wrong turn handled with grace: oversized figure, plain explanation, one route back.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-n">404</span>
  <b>This page moved on</b>
  <p>The link is out of date. The homepage still works, and search is one click away.</p>
  <div class="${v.c}-row"><button type="button" class="${v.c}-go">Back to home</button><a href="#">Search the docs</a></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:380px;text-align:center;padding:24px 24px 22px;border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;font-family:"Inter",system-ui,sans-serif}
.${v.c}-n{display:block;font-size:64px;line-height:.9;font-weight:800;letter-spacing:-.06em;
  background:linear-gradient(150deg,var(--accent),var(--accent-dark));-webkit-background-clip:text;background-clip:text;color:transparent}
.${v.c} b{display:block;margin-top:8px;font-size:15px;letter-spacing:-.02em}
.${v.c} p{margin:5px auto 16px;max-width:32ch;font-size:11.5px;line-height:1.55;color:#6b6355}
.${v.c}-row{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap}
.${v.c}-go{${fill(v)};font:inherit;font-size:12px;font-weight:600;padding:9px 16px;border-radius:${v.sh === "pill" ? "999px" : "8px"};cursor:pointer;transition:all ${DR(v)} ${EZ(v)}}
.${v.c}-go:hover{${fillHover(v)}}
.${v.c}-row a{font-size:11.5px;font-weight:600;color:var(--accent);text-underline-offset:3px}`,
  tw: (v) => `<div class="w-full max-w-[380px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 pb-5 pt-6 text-center">
  <span class="block bg-[linear-gradient(150deg,#1d4ed8,#173f9e)] bg-clip-text text-[64px] font-extrabold leading-none tracking-[-0.06em] text-transparent">404</span>
  <b class="mt-2 block text-[15px] tracking-[-0.02em]">This page moved on</b>
  <p class="mx-auto mb-4 mt-1 max-w-[32ch] text-[11.5px] leading-relaxed text-[#6b6355]">The link is out of date. The homepage still works, and search is one click away.</p>
  <div class="flex flex-wrap items-center justify-center gap-3"><button class="rounded-lg bg-[#1d4ed8] px-4 py-2 text-xs font-semibold text-white">Back to home</button><a class="text-[11.5px] font-semibold text-[#1d4ed8] underline underline-offset-2" href="#">Search the docs</a></div>
</div>`
});

F({
  cat: "More pieces", slug: "mp-crumb", name: "Breadcrumb trail", seed: 116,
  note: "The quiet line that tells you where you are: parent pages, separators, current page.",
  html: (v) => `<nav class="${v.c}" aria-label="Breadcrumb">
  <a href="#">Workspace</a><i>/</i><a href="#">Projects</a><i>/</i><a href="#">Northwind</a><i>/</i><span aria-current="page">Settings</span>
</nav>`,
  css: (v) => `.${v.c}{display:inline-flex;align-items:center;gap:4px;flex-wrap:wrap;padding:8px 13px;border:1px solid #e8dcc3;border-radius:${v.sh === "pill" ? "999px" : R(v)};background:#fffdf6;font-family:"Inter",system-ui,sans-serif;max-width:100%}
.${v.c} a,.${v.c} span{font-size:${v.sz === "lg" ? "12.5px" : "11.5px"};text-decoration:none;padding:2px 4px;border-radius:5px;transition:background .15s,color .15s}
.${v.c} a{color:#6b6355}
.${v.c} a:hover{color:var(--accent);background:var(--accent-soft)}
.${v.c} i{font-style:normal;color:#c2b69a;font-size:10px}
.${v.c} span{color:#17191f;font-weight:600;background:var(--accent-soft)}
.${v.c} span::before{content:"";display:none}`,
  tw: (v) => `<nav aria-label="Breadcrumb" class="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3 py-2 text-[11.5px]">
  <a class="rounded px-1 py-0.5 text-[#6b6355] hover:text-[#1d4ed8]" href="#">Workspace</a><i class="text-[10px] not-italic text-[#c2b69a]">/</i>
  <a class="rounded px-1 py-0.5 text-[#6b6355] hover:text-[#1d4ed8]" href="#">Projects</a><i class="text-[10px] not-italic text-[#c2b69a]">/</i>
  <a class="rounded px-1 py-0.5 text-[#6b6355] hover:text-[#1d4ed8]" href="#">Northwind</a><i class="text-[10px] not-italic text-[#c2b69a]">/</i>
  <span class="rounded bg-[#e6ebfb] px-1 py-0.5 font-semibold">Settings</span>
</nav>`
});

F({
  cat: "More pieces", slug: "mp-faq", name: "FAQ accordion", seed: 117,
  note: "Three questions that open in place, one at a time, with a rotating plus mark.",
  html: (v) => `<div class="${v.c}">
  ${[["Can I cancel any time?", "Yes — cancel from settings and the plan stops at the end of the period you paid for."],
     ["Do you offer an invoice?", "Every payment produces a VAT invoice, downloadable from the billing page."],
     ["Is my data exported with me?", "You can export everything as CSV or JSON whenever you like, at no cost."]]
    .map(function (q, i) {
      return `<div class="${v.c}-q${i === 0 ? " open" : ""}"><button type="button"><span>${q[0]}</span><i aria-hidden="true"></i></button><div class="${v.c}-a"><p>${q[1]}</p></div></div>`;
    }).join("")}
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:400px;border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;overflow:hidden;font-family:"Inter",system-ui,sans-serif}
.${v.c}-q{border-top:1px solid #efe3c6}
.${v.c}-q:first-child{border-top:0}
.${v.c}-q button{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 15px;border:0;background:transparent;font:inherit;font-size:12px;font-weight:600;color:#17191f;text-align:left;cursor:pointer}
.${v.c}-q button:hover{background:#fbf5e6}
.${v.c}-q i{position:relative;width:11px;height:11px;flex:none}
.${v.c}-q i::before,.${v.c}-q i::after{content:"";position:absolute;left:50%;top:50%;background:var(--accent);border-radius:2px;transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-q i::before{width:11px;height:1.6px;transform:translate(-50%,-50%)}
.${v.c}-q i::after{width:1.6px;height:11px;transform:translate(-50%,-50%)}
.${v.c}-q.open i::after{transform:translate(-50%,-50%) rotate(90deg);opacity:0}
.${v.c}-a{max-height:0;overflow:hidden;transition:max-height ${DR(v)} ${EZ(v)}}
.${v.c}-q.open .${v.c}-a{max-height:90px}
.${v.c}-a p{margin:0;padding:0 15px 13px;font-size:11.5px;line-height:1.55;color:#6b6355}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.querySelectorAll(".${v.c}-q button").forEach(function(b){
  b.addEventListener("click", function(){
    var q = b.parentNode, open = q.classList.contains("open");
    box.querySelectorAll(".${v.c}-q").forEach(function(n){ n.classList.remove("open"); });
    if (!open) q.classList.add("open");
  });
});`,
  tw: (v) => `<div class="w-full max-w-[400px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <div class="border-t border-[#efe3c6] first:border-t-0"><button class="flex w-full items-center justify-between px-[15px] py-3 text-left text-xs font-semibold">Can I cancel any time?<span class="text-[#1d4ed8]">−</span></button><p class="m-0 px-[15px] pb-3 text-[11.5px] leading-snug text-[#6b6355]">Yes — cancel from settings and the plan stops at the end of the period you paid for.</p></div>
  <div class="border-t border-[#efe3c6]"><button class="flex w-full items-center justify-between px-[15px] py-3 text-left text-xs font-semibold">Do you offer an invoice?<span class="text-[#1d4ed8]">+</span></button></div>
</div>`
});

F({
  cat: "More pieces", slug: "mp-announce", name: "Announcement bar", seed: 118,
  note: "A slim strip for one sentence and one link, with a dismiss that respects a reader's attention.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-dot" aria-hidden="true"></span>
  <p><b>New:</b> the 2.4 release ships shared workspaces. <a href="#">Read the notes →</a></p>
  <button type="button" class="${v.c}-x" aria-label="Dismiss announcement">✕</button>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:440px;display:flex;align-items:center;gap:10px;padding:9px 13px;border-radius:${v.sh === "pill" ? "999px" : R(v)};
  background:linear-gradient(90deg,var(--accent-soft),#fffdf6);border:1px solid var(--accent-glow);font-family:"Inter",system-ui,sans-serif}
.${v.c}-dot{width:6px;height:6px;border-radius:50%;background:var(--accent);flex:none;box-shadow:0 0 0 3px var(--accent-glow)}
.${v.c} p{margin:0;flex:1;min-width:0;font-size:11.5px;line-height:1.4;color:#474136}
.${v.c} p b{color:#17191f}
.${v.c} p a{color:var(--accent);font-weight:600;text-decoration:none;white-space:nowrap}
.${v.c} p a:hover{text-decoration:underline;text-underline-offset:2px}
.${v.c}-x{border:0;background:transparent;color:#6b6355;font-size:10px;cursor:pointer;padding:2px 3px;flex:none}
.${v.c}-x:hover{color:#17191f}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.querySelector(".${v.c}-x").addEventListener("click", function(){ box.style.transition = "opacity .25s,transform .25s"; box.style.opacity = "0"; box.style.transform = "translateY(-6px)"; setTimeout(function(){ box.remove(); }, 280); });`,
  tw: (v) => `<div class="flex w-full max-w-[440px] items-center gap-2.5 rounded-full border border-[#1d4ed8]/20 bg-[linear-gradient(90deg,#e6ebfb,#fffdf6)] px-3.5 py-2">
  <span class="h-1.5 w-1.5 flex-none rounded-full bg-[#1d4ed8]"></span>
  <p class="m-0 flex-1 text-[11.5px] text-[#474136]"><b class="text-[#17191f]">New:</b> the 2.4 release ships shared workspaces. <a class="font-semibold text-[#1d4ed8] no-underline" href="#">Read the notes →</a></p>
  <button class="border-0 bg-transparent text-[10px] text-[#6b6355]">✕</button>
</div>`
});

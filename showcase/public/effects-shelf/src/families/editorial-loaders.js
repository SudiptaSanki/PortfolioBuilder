import { R, FSZ, EZ, DR, F } from "../core/engine.js";

/* ===================== EDITORIAL & TYPE ===================== */

F({
  cat: "Editorial & Type", slug: "ed-split", name: "Split editorial head", seed: 1,
  note: "A kicker, a two-line headline and a rule that separates the standfirst from the body.",
  html: (v) => `<article class="${v.c}">
  <span class="${v.c}-kick">Essay · No. 14</span>
  <h3>Slow tools make<br><em>careful work</em></h3>
  <div class="${v.c}-rule"></div>
  <p>A studio that says no to two thirds of what comes in is not precious — it is calibrated.</p>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:360px;font-family:Georgia,"Times New Roman",serif;color:#17191f}
.${v.c}-kick{display:block;font-family:"Inter",system-ui,sans-serif;font-size:9.5px;font-weight:700;letter-spacing:.16em;
  text-transform:uppercase;color:var(--accent);margin-bottom:8px}
.${v.c} h3{margin:0;font-size:27px;line-height:1.1;letter-spacing:-.025em;font-weight:400}
.${v.c} h3 em{font-style:italic;color:var(--accent-dark)}
.${v.c}-rule{height:1px;background:#d5c69e;margin:12px 0 10px;position:relative}
.${v.c}-rule::before{content:"";position:absolute;left:0;top:-1px;width:34px;height:3px;background:var(--accent)}
.${v.c} p{margin:0;font-size:13px;line-height:1.65;color:#4a4438;max-width:38ch}`,
  tw: (v) => `<article class="w-full max-w-[360px] font-serif text-[#17191f]">
  <span class="mb-2 block font-sans text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Essay · No. 14</span>
  <h3 class="m-0 text-[27px] font-medium leading-[1.1] tracking-tight">Slow tools make<br><em class="text-[#173f9e]">careful work</em></h3>
  <div class="relative my-3 h-px bg-[#d5c69e] before:absolute before:-top-px before:left-0 before:h-[3px] before:w-9 before:bg-[#1d4ed8]"></div>
  <p class="m-0 max-w-[38ch] text-[13px] leading-relaxed text-[#4a4438]">A studio that says no to two thirds of what comes in is calibrated, not precious.</p>
</article>`
});

F({
  cat: "Editorial & Type", slug: "ed-dropcap", name: "Drop cap paragraph", seed: 2,
  note: "A three-line drop cap in the accent colour with old-style numerals and a closing rule.",
  html: (v) => `<article class="${v.c}">
  <p><span class="${v.c}-drop">W</span>hen the shelf was first drawn, it was a list: nineteen pieces, each one copied by hand into a project. Six months later the list had become a library, and the library had become a habit.</p>
  <span class="${v.c}-end">§</span>
</article>`,
  css: (v) => `.${v.c}{width:100%;max-width:350px;font-family:Georgia,"Times New Roman",serif;color:#332e25}
.${v.c} p{margin:0;font-size:12.5px;line-height:1.72;hyphens:auto}
.${v.c}-drop{float:left;font-size:44px;line-height:.82;padding:4px 7px 0 0;color:var(--accent);font-weight:400}
.${v.c}-end{display:block;text-align:right;color:var(--accent);font-size:13px;margin-top:6px}`,
  tw: (v) => `<article class="w-full max-w-[350px] font-serif text-[12.5px] leading-[1.72] text-[#332e25]">
  <p class="m-0"><span class="float-left pr-2 pt-1 text-[44px] leading-[0.82] text-[#1d4ed8]">W</span>hen the shelf was first drawn, it was a list: nineteen pieces, each one copied by hand.</p>
</article>`
});

F({
  cat: "Editorial & Type", slug: "ed-outline", name: "Outline stack", seed: 3,
  note: "Two lines of display type, one solid and one outlined, overlapping by a few pixels.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-a">TYPE</span>
  <span class="${v.c}-b">MATTERS</span>
  <em>no. 03 — set in Inter</em>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;font-family:"Inter",system-ui,sans-serif;line-height:.86;text-align:left;padding:6px 2px}
.${v.c}-a{display:block;font-size:46px;font-weight:700;letter-spacing:-.05em;color:#17191f}
.${v.c}-b{display:block;font-size:46px;font-weight:700;letter-spacing:-.05em;margin-top:-6px;
  color:transparent;-webkit-text-stroke:1.4px var(--accent);text-stroke:1.4px var(--accent)}
.${v.c} em{display:block;margin-top:12px;font-style:normal;font-family:ui-monospace,monospace;font-size:9.5px;
  letter-spacing:.1em;text-transform:uppercase;color:#a99c83}`,
  tw: (v) => `<div class="w-full max-w-[340px] leading-[0.86]">
  <span class="block text-[46px] font-bold tracking-tighter text-[#17191f]">TYPE</span>
  <span class="block text-[46px] font-bold tracking-tighter text-transparent [-webkit-text-stroke:1.4px_#1d4ed8]">MATTERS</span>
</div>`
});

F({
  cat: "Editorial & Type", slug: "ed-index", name: "Numbered index", seed: 4,
  note: "An index list where the number column stays fixed and the row tints as you read it.",
  html: (v) => `<ol class="${v.c}">
  <li><span>01</span><b>On the shelf</b><em>14 pieces</em></li>
  <li><span>02</span><b>On the wall</b><em>6 pieces</em></li>
  <li><span>03</span><b>On the page</b><em>9 pieces</em></li>
  <li><span>04</span><b>On the move</b><em>4 pieces</em></li>
</ol>`,
  css: (v) => `.${v.c}{list-style:none;margin:0;padding:0;width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;
  border-top:1px solid #d5c69e}
.${v.c} li{display:flex;align-items:baseline;gap:12px;padding:9px 4px;border-bottom:1px solid #e8dcc3;transition:background ${DR(v)},padding-left ${DR(v)} ${EZ(v)};cursor:default}
.${v.c} li:hover{background:#fffdf6;padding-left:8px}
.${v.c} li span{font-family:ui-monospace,monospace;font-size:9.5px;color:#b3a68c;width:16px;flex:none}
.${v.c} li b{font-size:${FSZ(v)};font-weight:500;color:#17191f;letter-spacing:-.01em}
.${v.c} li em{margin-left:auto;font-style:normal;font-size:10px;color:#a99c83}
.${v.c} li:hover b{color:var(--accent-dark)}
.${v.c} li:hover span{color:var(--accent)}`,
  tw: (v) => `<ol class="w-full max-w-[320px] list-none border-t border-[#d5c69e] p-0 text-sm">
  <li class="flex items-baseline gap-3 border-b border-[#e8dcc3] px-1 py-2.5 transition hover:bg-[#fffdf6] hover:pl-2"><span class="w-4 font-mono text-[9.5px] text-[#b3a68c]">01</span><b class="font-medium">On the shelf</b><em class="ml-auto text-[10px] not-italic text-[#a99c83]">14</em></li>
  <li class="flex items-baseline gap-3 border-b border-[#e8dcc3] px-1 py-2.5"><span class="w-4 font-mono text-[9.5px] text-[#b3a68c]">02</span><b class="font-medium">On the wall</b></li>
</ol>`
});

F({
  cat: "Editorial & Type", slug: "ed-figure", name: "Figure with credit", seed: 5,
  note: "An image plate, a tight caption and a right-aligned credit in mono type.",
  html: (v) => `<figure class="${v.c}">
  <div class="${v.c}-plate"></div>
  <figcaption><span>Fig. 2 — Concrete stair, cast in one pour.</span><em>Photo: A. Kone</em></figcaption>
</figure>`,
  css: (v) => `.${v.c}{margin:0;width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-plate{height:126px;border-radius:${R(v)};border:1px solid #e8dcc3;position:relative;overflow:hidden;
  background:linear-gradient(160deg,#efe3c6,#cbb994)}
.${v.c}-plate::after{content:"";position:absolute;inset:0;
  background:linear-gradient(115deg,transparent 46%,rgba(255,255,255,.55) 47%,transparent 52%),
    repeating-linear-gradient(90deg,rgba(23,25,31,.06) 0 1px,transparent 1px 22px)}
.${v.c}-plate::before{content:"";position:absolute;left:12%;bottom:0;width:38%;height:62%;
  background:linear-gradient(180deg,var(--accent-soft),transparent)}
.${v.c} figcaption{display:flex;justify-content:space-between;gap:12px;margin-top:7px;padding-top:6px;border-top:1px solid #e8dcc3}
.${v.c} figcaption span{font-size:10.5px;color:#6b6355;line-height:1.5}
.${v.c} figcaption em{font-style:normal;font-family:ui-monospace,monospace;font-size:9px;color:#a99c83;white-space:nowrap}`,
  tw: (v) => `<figure class="w-full max-w-[330px]">
  <div class="h-[126px] rounded-xl border border-[#e8dcc3] bg-[linear-gradient(160deg,#efe3c6,#cbb994)]"></div>
  <figcaption class="mt-1.5 flex justify-between gap-3 border-t border-[#e8dcc3] pt-1.5 text-[10.5px] text-[#6b6355]"><span>Fig. 2 — Concrete stair.</span><em class="font-mono text-[9px] not-italic text-[#a99c83]">A. Kone</em></figcaption>
</figure>`
});

/* ===================== LOADERS & SPINNERS ===================== */

F({
  cat: "Loaders & Spinners", slug: "ld-ring", name: "Conic ring spinner", seed: 1,
  note: "A masked conic gradient spins inside a track ring, with a soft accent bloom.",
  html: (v) => `<div class="${v.c}"><i></i><span>Loading</span></div>`,
  css: (v) => `.${v.c}{display:flex;flex-direction:column;align-items:center;gap:10px;font-family:"Inter",system-ui,sans-serif}
.${v.c} i{width:34px;height:34px;border-radius:50%;position:relative;
  background:conic-gradient(from 0deg,transparent 0 25%,var(--accent));
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));
  mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));
  animation:${v.c}-spin .9s linear infinite;filter:drop-shadow(0 0 6px var(--accent-glow))}
@keyframes ${v.c}-spin{to{transform:rotate(1turn)}}
.${v.c} span{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#a99c83}`,
  tw: (v) => `<div class="flex flex-col items-center gap-2.5">
  <i class="size-[34px] animate-spin rounded-full border-[3px] border-[#e6ebfb] border-t-[#1d4ed8]"></i>
  <span class="text-[10px] uppercase tracking-[0.12em] text-[#a99c83]">Loading</span>
</div>`
});

F({
  cat: "Loaders & Spinners", slug: "ld-dots", name: "Bouncing dots", seed: 2,
  note: "Three dots on a staggered bounce with squash at the floor.",
  html: (v) => `<div class="${v.c}"><i></i><i></i><i></i></div>`,
  css: (v) => `.${v.c}{display:flex;gap:7px;align-items:flex-end;height:34px}
.${v.c} i{width:9px;height:9px;border-radius:50%;background:var(--accent);animation:${v.c}-bounce .9s ${EZ(v)} infinite}
.${v.c} i:nth-child(2){animation-delay:.12s;opacity:.85}
.${v.c} i:nth-child(3){animation-delay:.24s;opacity:.7}
@keyframes ${v.c}-bounce{0%,100%{transform:translateY(0) scaleY(.8);opacity:.6}45%{transform:translateY(-16px) scaleY(1);opacity:1}}`,
  tw: (v) => `<div class="flex items-end gap-1.5">
  <i class="size-2.5 animate-bounce rounded-full bg-[#1d4ed8]"></i>
  <i class="size-2.5 animate-bounce rounded-full bg-[#1d4ed8] [animation-delay:120ms]"></i>
  <i class="size-2.5 animate-bounce rounded-full bg-[#1d4ed8] [animation-delay:240ms]"></i>
</div>`
});

F({
  cat: "Loaders & Spinners", slug: "ld-bars", name: "Equalizer bars", seed: 3,
  note: "Five bars rise and fall at offset speeds — reads as activity, not just waiting.",
  html: (v) => `<div class="${v.c}"><i></i><i></i><i></i><i></i><i></i></div>`,
  css: (v) => `.${v.c}{display:flex;align-items:center;gap:4px;height:36px}
.${v.c} i{width:5px;height:100%;border-radius:3px;background:var(--accent);transform-origin:center;
  animation:${v.c}-eq 1s ${EZ(v)} infinite}
.${v.c} i:nth-child(1){animation-delay:0s;height:40%}
.${v.c} i:nth-child(2){animation-delay:.1s;height:70%}
.${v.c} i:nth-child(3){animation-delay:.2s;height:100%}
.${v.c} i:nth-child(4){animation-delay:.3s;height:65%}
.${v.c} i:nth-child(5){animation-delay:.4s;height:45%}
@keyframes ${v.c}-eq{0%,100%{transform:scaleY(.35);opacity:.55}50%{transform:scaleY(1);opacity:1}}`,
  tw: (v) => `<div class="flex h-9 items-center gap-1">
  <i class="h-1/3 w-1 animate-pulse rounded bg-[#1d4ed8]"></i>
  <i class="h-2/3 w-1 animate-pulse rounded bg-[#1d4ed8]"></i>
  <i class="h-full w-1 animate-pulse rounded bg-[#1d4ed8]"></i>
</div>`
});

F({
  cat: "Loaders & Spinners", slug: "ld-orbit", name: "Orbit loader", seed: 4,
  note: "A small dot orbits a ring while a second one runs the same path a beat behind.",
  html: (v) => `<div class="${v.c}"><i></i><b></b></div>`,
  css: (v) => `.${v.c}{position:relative;width:40px;height:40px;border-radius:50%;border:1px solid #e0d3b4;
  animation:${v.c}-spin 2.4s linear infinite}
.${v.c} i,.${v.c} b{position:absolute;border-radius:50%;background:var(--accent);width:7px;height:7px;top:-3.5px;left:50%;margin-left:-3.5px;
  box-shadow:0 0 8px var(--accent-glow)}
.${v.c} b{top:auto;bottom:-3.5px;background:var(--accent-dark);width:5px;height:5px;margin-left:-2.5px;opacity:.7}
@keyframes ${v.c}-spin{to{transform:rotate(1turn)}}`,
  tw: (v) => `<div class="relative size-10 animate-spin rounded-full border border-[#e0d3b4]">
  <i class="absolute -top-1 left-1/2 size-[7px] -translate-x-1/2 rounded-full bg-[#1d4ed8]"></i>
</div>`
});

F({
  cat: "Loaders & Spinners", slug: "ld-progress", name: "Progress with percentage", seed: 5,
  note: "A determinate bar with a moving highlight, percentage label and a step line beneath.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head"><span>Uploading 3 files</span><b class="${v.c}-pct">0%</b></div>
  <div class="${v.c}-track"><i></i></div>
  <span class="${v.c}-step">Step 2 of 3 · compressing</span>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:280px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-head{display:flex;justify-content:space-between;font-size:11px;color:#6b6355;margin-bottom:6px}
.${v.c}-pct{font-family:ui-monospace,monospace;color:var(--accent-dark);font-weight:500}
.${v.c}-track{height:6px;border-radius:4px;background:#efe6d0;overflow:hidden;position:relative}
.${v.c}-track i{display:block;height:100%;width:0;border-radius:4px;background:var(--accent);
  transition:width .3s ${EZ(v)};position:relative;overflow:hidden}
.${v.c}-track i::after{content:"";position:absolute;inset:0;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);
  animation:${v.c}-sheen 1.1s linear infinite}
@keyframes ${v.c}-sheen{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
.${v.c}-step{display:block;margin-top:6px;font-size:9.5px;letter-spacing:.05em;color:#a99c83}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), bar = box.querySelector(".${v.c}-track i"), pct = box.querySelector(".${v.c}-pct");
var n = 0, timer = setInterval(function(){
  if(!box.isConnected){ clearInterval(timer); return; }
  n = Math.min(100, n + Math.random() * 9);
  bar.style.width = n + "%";
  pct.textContent = Math.round(n) + "%";
  if(n >= 100) clearInterval(timer);
}, 620);`,
  tw: (v) => `<div class="w-full max-w-[280px]">
  <div class="mb-1.5 flex justify-between text-[11px] text-[#6b6355]"><span>Uploading 3 files</span><b class="font-mono text-[#173f9e]">64%</b></div>
  <div class="h-1.5 overflow-hidden rounded bg-[#efe6d0]"><i class="block h-full w-2/3 rounded bg-[#1d4ed8]"></i></div>
</div>`
});

F({
  cat: "Loaders & Spinners", slug: "ld-skeleton", name: "Skeleton card", seed: 6,
  note: "Placeholder blocks with a sheen pass — the loading state that keeps layout stable.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-thumb"></div>
  <div class="${v.c}-lines"><i style="width:78%"></i><i style="width:100%"></i><i style="width:52%"></i></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:270px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:12px}
.${v.c}-thumb{height:76px;border-radius:calc(${R(v)} - 2px);margin-bottom:10px}
.${v.c}-lines{display:flex;flex-direction:column;gap:7px}
.${v.c}-lines i{display:block;height:8px;border-radius:4px}
.${v.c}-thumb,.${v.c}-lines i{background:linear-gradient(90deg,#efe6d0 20%,#f8f1de 40%,#efe6d0 60%);
  background-size:220% 100%;animation:${v.c}-shim 1.4s linear infinite}
@keyframes ${v.c}-shim{from{background-position:120% 0}to{background-position:-120% 0}}
.${v.c}:hover .${v.c}-thumb,.${v.c}:hover .${v.c}-lines i{animation-play-state:paused}`,
  tw: (v) => `<div class="w-full max-w-[270px] animate-pulse rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-3">
  <div class="mb-2.5 h-[76px] rounded-lg bg-[#efe6d0]"></div>
  <div class="space-y-1.5"><i class="block h-2 w-4/5 rounded bg-[#efe6d0]"></i><i class="block h-2 w-full rounded bg-[#efe6d0]"></i><i class="block h-2 w-1/2 rounded bg-[#efe6d0]"></i></div>
</div>`
});

F({
  cat: "Loaders & Spinners", slug: "ld-pulse", name: "Pulse monogram", seed: 7,
  note: "A monogram plate with two rings pulsing outward, the way a voice assistant idles.",
  html: (v) => `<div class="${v.c}"><span>NL</span><i></i><i></i></div>`,
  css: (v) => `.${v.c}{position:relative;display:grid;place-items:center;width:74px;height:74px}
.${v.c} span{position:relative;z-index:2;width:44px;height:44px;border-radius:${v.sh === "pill" ? "50%" : "14px"};background:var(--accent);
  color:var(--accent-ink);display:grid;place-items:center;font-family:"Inter",system-ui,sans-serif;font-size:12px;font-weight:700;
  letter-spacing:.04em;box-shadow:0 8px 20px -10px var(--accent-glow)}
.${v.c} i{position:absolute;inset:8px;border-radius:50%;border:1px solid var(--accent);opacity:0;animation:${v.c}-ring 2.2s ${EZ(v)} infinite}
.${v.c} i:nth-child(3){animation-delay:1.1s}
@keyframes ${v.c}-ring{0%{transform:scale(.7);opacity:.7}100%{transform:scale(1.55);opacity:0}}`,
  tw: (v) => `<div class="relative grid size-[74px] place-items-center">
  <span class="relative z-10 grid size-11 place-items-center rounded-xl bg-[#1d4ed8] text-xs font-bold tracking-wide text-white">NL</span>
</div>`
});

F({
  cat: "Loaders & Spinners", slug: "ld-scan", name: "Scanning line", seed: 8,
  note: "A single accent line sweeps down a text block, as if the document were being read.",
  html: (v) => `<div class="${v.c}"><span>Reading document</span><i></i></div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:250px;height:58px;border-radius:${R(v)};overflow:hidden;
  border:1px solid #e8dcc3;background:#fffdf6;font-family:"Inter",system-ui,sans-serif;display:flex;align-items:center;padding:0 12px}
.${v.c} span{font-size:11px;color:#6b6355;letter-spacing:.02em}
.${v.c} span::after{content:"";display:inline-block;width:6px;height:11px;background:var(--accent);margin-left:3px;
  animation:${v.c}-blink 1s steps(2) infinite;vertical-align:-1px}
@keyframes ${v.c}-blink{50%{opacity:0}}
.${v.c} i{position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--accent),transparent);
  box-shadow:0 0 12px var(--accent-glow);animation:${v.c}-scan 1.8s ${EZ(v)} infinite}
@keyframes ${v.c}-scan{0%{top:-2px}100%{top:100%}}`,
  tw: (v) => `<div class="relative flex h-[58px] w-full max-w-[250px] items-center overflow-hidden rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3 text-[11px] text-[#6b6355]">
  Reading document
  <i class="absolute inset-x-0 top-1/2 h-0.5 animate-pulse bg-[linear-gradient(90deg,transparent,#1d4ed8,transparent)]"></i>
</div>`
});

/* ===================== BADGES & CHIPS ===================== */

F({
  cat: "Badges & Chips", slug: "bd-status", name: "Status pill", seed: 1,
  note: "A dot and a word: live, queued, failed. The dot pulses only for the live state.",
  html: (v) => `<div class="${v.c}">
  <span class="live"><i></i>Live</span>
  <span class="queued"><i></i>Queued</span>
  <span class="fail"><i></i>Failed</span>
</div>`,
  css: (v) => `.${v.c}{display:flex;gap:6px;flex-wrap:wrap;font-family:"Inter",system-ui,sans-serif}
.${v.c} span{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:600;letter-spacing:.02em;
  padding:3px 9px 3px 7px;border-radius:999px;border:1px solid}
.${v.c} i{width:5px;height:5px;border-radius:50%;background:currentColor}
.${v.c} .live{color:var(--accent-dark);background:var(--accent-soft);border-color:var(--accent)}
.${v.c} .live i{box-shadow:0 0 0 0 var(--accent-glow);animation:${v.c}-beat 1.8s infinite}
@keyframes ${v.c}-beat{0%{box-shadow:0 0 0 0 var(--accent-glow)}70%{box-shadow:0 0 0 5px transparent}100%{box-shadow:0 0 0 0 transparent}}
.${v.c} .queued{color:#8a7d64;background:#f4ecd9;border-color:#e0d3b4}
.${v.c} .fail{color:#9f1239;background:#fdeef1;border-color:#f3c6cf}`,
  tw: (v) => `<div class="flex flex-wrap gap-1.5 text-[10.5px] font-semibold">
  <span class="inline-flex items-center gap-1.5 rounded-full border border-[#1d4ed8] bg-[#e6ebfb] px-2.5 py-1 text-[#173f9e]"><i class="size-1.5 rounded-full bg-current"></i>Live</span>
  <span class="inline-flex items-center gap-1.5 rounded-full border border-[#e0d3b4] bg-[#f4ecd9] px-2.5 py-1 text-[#8a7d64]"><i class="size-1.5 rounded-full bg-current"></i>Queued</span>
</div>`
});

F({
  cat: "Badges & Chips", slug: "bd-count", name: "Count on an icon", seed: 2,
  note: "A bell with a count badge pinned to its corner; the badge hides itself at zero.",
  html: (v) => `<div class="${v.c}">
  <button type="button" aria-label="Notifications">⌗<b>3</b></button>
  <button type="button" class="${v.c}-empty" aria-label="Messages">✉<b>0</b></button>
  <span class="${v.c}-note">2 unread</span>
</div>`,
  css: (v) => `.${v.c}{display:flex;align-items:center;gap:10px;font-family:"Inter",system-ui,sans-serif}
.${v.c} button{position:relative;width:34px;height:34px;border-radius:${R(v)};border:1px solid #e0d3b4;background:#fffdf6;
  font-size:14px;color:#4a4438;cursor:pointer;transition:${DR(v)}}
.${v.c} button:hover{border-color:var(--accent);color:var(--accent)}
.${v.c} b{position:absolute;top:-6px;right:-6px;min-width:16px;height:16px;border-radius:999px;background:var(--accent);
  color:var(--accent-ink);font-family:ui-monospace,monospace;font-size:9px;font-weight:600;display:grid;place-items:center;
  padding:0 4px;border:1.5px solid #fffdf6;box-shadow:0 2px 6px -2px var(--accent-glow)}
.${v.c} .${v.c}-empty b{display:none}
.${v.c}-note{font-size:10.5px;color:#a99c83}`,
  tw: (v) => `<div class="flex items-center gap-2.5">
  <button class="relative grid size-[34px] place-items-center rounded-lg border border-[#e0d3b4] bg-[#fffdf6]">
    ⌗<b class="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full border-[1.5px] border-[#fffdf6] bg-[#1d4ed8] px-1 font-mono text-[9px] text-white">3</b>
  </button>
</div>`
});

F({
  cat: "Badges & Chips", slug: "bd-tag", name: "Removable tag", seed: 3,
  note: "A filter chip with a working remove button that collapses the chip and reports the change.",
  html: (v) => `<div class="${v.c}">
  <span>TypeScript<i role="button" tabindex="0" aria-label="Remove TypeScript">×</i></span>
  <span>Tailwind<i role="button" tabindex="0" aria-label="Remove Tailwind">×</i></span>
  <span>Edge<i role="button" tabindex="0" aria-label="Remove Edge">×</i></span>
  <em class="${v.c}-count">3 filters</em>
</div>`,
  css: (v) => `.${v.c}{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-family:"Inter",system-ui,sans-serif}
.${v.c} span{display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:500;color:var(--accent-dark);
  background:var(--accent-soft);border:1px solid transparent;border-radius:999px;padding:3px 4px 3px 10px;
  transition:opacity ${DR(v)},transform ${DR(v)} ${EZ(v)}}
.${v.c} span i{display:grid;place-items:center;width:15px;height:15px;border-radius:50%;background:rgba(255,255,255,.7);
  color:var(--accent-dark);font-style:normal;font-size:11px;line-height:1;cursor:pointer;transition:${DR(v)}}
.${v.c} span i:hover{background:var(--accent);color:var(--accent-ink)}
.${v.c} span.gone{opacity:0;transform:scale(.85)}
.${v.c}-count{font-style:normal;font-size:9.5px;color:#a99c83}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), count = box.querySelector(".${v.c}-count");
function sync(){ var n = box.querySelectorAll("span:not(.gone)").length; count.textContent = n + (n === 1 ? " filter" : " filters"); }
box.querySelectorAll("span i").forEach(function(x){
  function remove(){
    var chip = x.parentElement;
    chip.classList.add("gone");
    setTimeout(function(){ chip.remove(); sync(); }, 220);
  }
  x.addEventListener("click", remove);
  x.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); remove(); } });
});`,
  tw: (v) => `<div class="flex flex-wrap items-center gap-1.5 text-[10.5px] font-medium">
  <span class="inline-flex items-center gap-1.5 rounded-full bg-[#e6ebfb] py-1 pl-2.5 pr-1 text-[#173f9e]">TypeScript<i class="grid size-4 place-items-center rounded-full bg-white/70 not-italic">×</i></span>
  <span class="inline-flex items-center gap-1.5 rounded-full bg-[#e6ebfb] py-1 pl-2.5 pr-1 text-[#173f9e]">Tailwind<i class="grid size-4 place-items-center rounded-full bg-white/70 not-italic">×</i></span>
</div>`
});

F({
  cat: "Badges & Chips", slug: "bd-avatars", name: "Avatar stack", seed: 4,
  note: "Overlapping initial plates that spread apart on hover, with a +N counter at the end.",
  html: (v) => `<div class="${v.c}">
  <span style="--i:0;--bg:var(--accent)">AK</span><span style="--i:1;--bg:#b45309">RN</span>
  <span style="--i:2;--bg:#0f766e">ML</span><span style="--i:3;--bg:#6d28d9">JP</span>
  <em>+12</em>
</div>`,
  css: (v) => `.${v.c}{display:flex;align-items:center;font-family:"Inter",system-ui,sans-serif}
.${v.c} span{width:32px;height:32px;border-radius:${v.sh === "pill" ? "50%" : "10px"};background:var(--bg,var(--accent));color:#fffdf6;
  display:grid;place-items:center;font-size:10px;font-weight:700;letter-spacing:.02em;border:2px solid #fffdf6;
  margin-left:calc(var(--i) * -9px);position:relative;z-index:calc(9 - var(--i));
  transition:margin ${DR(v)} ${EZ(v)},transform ${DR(v)} ${EZ(v)};box-shadow:0 4px 10px -6px rgba(23,25,31,.6)}
.${v.c} span:first-child{margin-left:0}
.${v.c}:hover span{margin-left:-2px}
.${v.c}:hover span:hover{transform:translateY(-3px);z-index:20}
.${v.c} em{font-style:normal;margin-left:7px;font-size:10.5px;font-weight:600;color:var(--accent-dark);
  background:var(--accent-soft);border-radius:999px;padding:3px 8px}`,
  tw: (v) => `<div class="group flex items-center">
  <span class="grid size-8 place-items-center rounded-full border-2 border-[#fffdf6] bg-[#1d4ed8] text-[10px] font-bold text-white">AK</span>
  <span class="-ml-2 grid size-8 place-items-center rounded-full border-2 border-[#fffdf6] bg-[#b45309] text-[10px] font-bold text-white">RN</span>
  <span class="-ml-2 grid size-8 place-items-center rounded-full border-2 border-[#fffdf6] bg-[#0f766e] text-[10px] font-bold text-white">ML</span>
  <em class="ml-2 rounded-full bg-[#e6ebfb] px-2 py-1 text-[10.5px] font-semibold not-italic text-[#173f9e]">+12</em>
</div>`
});

F({
  cat: "Badges & Chips", slug: "bd-ribbon", name: "Corner ribbon", seed: 5,
  note: "A folded ribbon across the corner of a card, with the fold shadow underneath.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-card"><strong>Studio plan</strong><span>Everything, for one seat.</span></div>
  <span class="${v.c}-rib">NEW</span>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:230px;font-family:"Inter",system-ui,sans-serif;overflow:hidden;border-radius:${R(v)}}
.${v.c}-card{background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:16px;display:flex;flex-direction:column;gap:3px}
.${v.c}-card strong{font-size:13px;letter-spacing:-.01em}
.${v.c}-card span{font-size:10.5px;color:#8d8170}
.${v.c}-rib{position:absolute;top:10px;right:-32px;width:112px;text-align:center;transform:rotate(38deg);
  background:var(--accent);color:var(--accent-ink);font-size:8.5px;font-weight:800;letter-spacing:.16em;padding:3px 0;
  box-shadow:0 4px 10px -4px rgba(0,0,0,.5)}
.${v.c}-rib::after{content:"";position:absolute;left:0;bottom:-5px;border:3px solid transparent;border-top-color:var(--accent-dark);border-right-color:var(--accent-dark)}`,
  tw: (v) => `<div class="relative w-full max-w-[230px] overflow-hidden rounded-xl">
  <div class="rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-4"><strong class="block text-[13px]">Studio plan</strong><span class="text-[10.5px] text-[#8d8170]">Everything, for one seat.</span></div>
  <span class="absolute -right-8 top-2.5 w-28 rotate-[38deg] bg-[#1d4ed8] py-1 text-center text-[8.5px] font-extrabold tracking-[0.16em] text-white">NEW</span>
</div>`
});

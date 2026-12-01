import { R, P, FSZ, EZ, DR, fill, fillHover, F } from "../core/engine.js";

/* ===================== NAV BARS ===================== */

F({
  cat: "Nav bars", slug: "nav-mega", name: "Mega-menu nav", seed: 1,
  note: "A wide panel of grouped links expands under the bar when you hover the Products link.",
  html: (v) => `<nav class="${v.c}">
  <a class="${v.c}-logo" href="#">Northline</a>
  <div class="${v.c}-links">
    <button class="${v.c}-link" type="button" aria-expanded="false">Products</button>
    <a class="${v.c}-link" href="#">Pricing</a>
    <a class="${v.c}-link" href="#">Docs</a>
  </div>
  <a class="${v.c}-cta" href="#">Start free</a>
  <div class="${v.c}-panel">
    <div class="${v.c}-col"><span>Platform</span><a href="#">Overview</a><a href="#">Pipelines</a><a href="#">Insights</a></div>
    <div class="${v.c}-col"><span>Teams</span><a href="#">Design</a><a href="#">Engineering</a><a href="#">Ops</a></div>
    <div class="${v.c}-col ${v.c}-feat"><strong>Version 4 is live</strong><p>Faster runs, safer rollbacks.</p></div>
  </div>
</nav>`,
  css: (v) => `.${v.c}{display:flex;flex-wrap:wrap;align-items:center;gap:14px;width:100%;max-width:560px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:10px 14px;font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};color:#17191f;box-sizing:border-box}
.${v.c}-logo{font-weight:700;letter-spacing:-.02em;color:#17191f;text-decoration:none;font-size:15px;margin-right:auto}
.${v.c}-links{display:flex;align-items:center;gap:2px;flex-wrap:wrap}
.${v.c}-link{border:0;background:none;padding:7px 10px;border-radius:7px;font:inherit;color:#4a4438;text-decoration:none;cursor:pointer;transition:color ${DR(v)} ${EZ(v)},background ${DR(v)} ${EZ(v)}}
.${v.c}-link:hover,.${v.c}-link[aria-expanded="true"]{color:var(--accent);background:var(--accent-soft)}
.${v.c}-cta{${fill(v)};text-decoration:none;padding:${P(v)};border-radius:${R(v)};font-weight:600;font-size:${FSZ(v)};transition:all ${DR(v)} ${EZ(v)}}
.${v.c}-cta:hover{${fillHover(v)}}
.${v.c}-panel{flex-basis:100%;order:99;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;
  max-height:0;opacity:0;overflow:hidden;transition:max-height ${DR(v)} ${EZ(v)},opacity ${DR(v)} ${EZ(v)},margin ${DR(v)} ${EZ(v)}}
.${v.c}.open .${v.c}-panel{max-height:200px;opacity:1;margin-top:4px}
.${v.c}-col{display:flex;flex-direction:column;gap:5px}
.${v.c}-col span{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#a99c83}
.${v.c}-col a{color:#4a4438;text-decoration:none;font-size:12.5px;transition:color ${DR(v)} ${EZ(v)}}
.${v.c}-col a:hover{color:var(--accent)}
.${v.c}-feat{border-left:1px solid #e8dcc3;padding-left:14px}
.${v.c}-feat strong{font-size:12.5px}
.${v.c}-feat p{margin:2px 0 0;font-size:11.5px;color:#7d7261;line-height:1.45}`,
  wire: (v) => `var bar = root.querySelector(".${v.c}"), btn = root.querySelector(".${v.c}-link");
function open(on){ bar.classList.toggle("open", on); btn.setAttribute("aria-expanded", on); }
btn.addEventListener("click", function(){ open(!bar.classList.contains("open")); });
bar.addEventListener("mouseleave", function(){ open(false); });
btn.addEventListener("mouseenter", function(){ open(true); });`,
  tw: (v) => `<nav class="flex flex-wrap items-center gap-3.5 w-full max-w-[560px] rounded-${v.sh === "pill" ? "full" : "xl"} border border-[#e8dcc3] bg-[#fffdf6] px-3.5 py-2.5 text-sm text-[#17191f]">
  <a href="#" class="mr-auto text-[15px] font-bold tracking-tight no-underline">Northline</a>
  <div class="flex flex-wrap items-center gap-0.5">
    <button type="button" class="rounded-md px-2.5 py-1.5 text-[#4a4438] transition hover:bg-[#f0e5c8] hover:text-[#1d4ed8]">Products</button>
    <a href="#" class="rounded-md px-2.5 py-1.5 text-[#4a4438] no-underline hover:text-[#1d4ed8]">Pricing</a>
    <a href="#" class="rounded-md px-2.5 py-1.5 text-[#4a4438] no-underline hover:text-[#1d4ed8]">Docs</a>
  </div>
  <a href="#" class="rounded-${v.sh === "pill" ? "full" : "lg"} bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_22px_-6px_rgba(29,78,216,.55)]">Start free</a>
  <div class="grid w-full basis-full grid-cols-3 gap-4"></div>
</nav>`
});

F({
  cat: "Nav bars", slug: "nav-split", name: "Split-action nav", seed: 2,
  note: "Logo on the left, links in the middle, a paired action on the right — the sign-in / sign-up pattern.",
  html: (v) => `<nav class="${v.c}">
  <a class="${v.c}-logo" href="#"><span>◆</span>Quarry</a>
  <ul class="${v.c}-links">
    <li><a href="#">Product</a></li>
    <li><a href="#">Customers</a></li>
    <li><a href="#">Changelog</a></li>
  </ul>
  <div class="${v.c}-acts">
    <a class="${v.c}-ghost" href="#">Sign in</a>
    <a class="${v.c}-solid" href="#">Book a demo</a>
  </div>
</nav>`,
  css: (v) => `.${v.c}{display:flex;align-items:center;gap:18px;flex-wrap:wrap;width:100%;max-width:580px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:10px 16px;font-family:"Inter",system-ui,sans-serif;box-sizing:border-box}
.${v.c}-logo{display:inline-flex;align-items:center;gap:7px;font-weight:700;font-size:15px;letter-spacing:-.02em;color:#17191f;text-decoration:none}
.${v.c}-logo span{color:var(--accent);font-size:13px;transition:color .2s linear}
.${v.c}-links{display:flex;gap:18px;list-style:none;margin:0 auto;padding:0}
.${v.c}-links a{position:relative;color:#4a4438;text-decoration:none;font-size:${FSZ(v)};padding:4px 0}
.${v.c}-links a::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1.5px;background:var(--accent);transform:scaleX(0);transform-origin:left;transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-links a:hover{color:#17191f}
.${v.c}-links a:hover::after{transform:scaleX(1)}
.${v.c}-acts{display:flex;align-items:center;gap:8px}
.${v.c}-ghost{color:#4a4438;text-decoration:none;font-size:${FSZ(v)};padding:7px 10px;border-radius:${R(v)};transition:color ${DR(v)}}
.${v.c}-ghost:hover{color:var(--accent)}
.${v.c}-solid{${fill(v)};text-decoration:none;font-size:${FSZ(v)};font-weight:600;padding:${P(v)};border-radius:${R(v)};transition:all ${DR(v)} ${EZ(v)}}
.${v.c}-solid:hover{${fillHover(v)}}`,
  tw: (v) => `<nav class="flex w-full max-w-[580px] flex-wrap items-center gap-4 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-4 py-2.5">
  <a href="#" class="inline-flex items-center gap-1.5 text-[15px] font-bold tracking-tight no-underline"><span class="text-[#1d4ed8]">◆</span>Quarry</a>
  <ul class="mx-auto flex list-none gap-5 p-0 text-sm">
    <li><a href="#" class="text-[#4a4438] no-underline hover:text-[#17191f]">Product</a></li>
    <li><a href="#" class="text-[#4a4438] no-underline hover:text-[#17191f]">Customers</a></li>
    <li><a href="#" class="text-[#4a4438] no-underline hover:text-[#17191f]">Changelog</a></li>
  </ul>
  <div class="flex items-center gap-2">
    <a href="#" class="rounded-lg px-2.5 py-1.5 text-sm text-[#4a4438] no-underline hover:text-[#1d4ed8]">Sign in</a>
    <a href="#" class="rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white">Book a demo</a>
  </div>
</nav>`
});

F({
  cat: "Nav bars", slug: "nav-shrink", name: "Sticky shrink nav", seed: 3,
  note: "Scroll the panel: the bar tightens its padding and lifts a shadow once the page moves.",
  tall: true,
  html: (v) => `<div class="${v.c}-scroll">
  <nav class="${v.c}">
    <a class="${v.c}-logo" href="#">Meridian</a>
    <div class="${v.c}-links"><a href="#">Studio</a><a href="#">Archive</a><a href="#">Contact</a></div>
    <button class="${v.c}-btn" type="button">Enquire</button>
  </nav>
  <div class="${v.c}-body">
    <h4>A slower way to build</h4>
    <p>We work with one client at a time — six weeks, one team, no account managers. Scroll this panel and watch the bar settle into place.</p>
    <p>Recent work: a reading app for a university press, a booking flow for a coastal hotel, a catalogue for a furniture maker.</p>
  </div>
</div>`,
  css: (v) => `.${v.c}-scroll{width:100%;height:240px;overflow-y:auto;border-radius:${R(v)};border:1px solid #e8dcc3;background:#f0e6cd;font-family:"Inter",system-ui,sans-serif}
.${v.c}{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:14px 16px;background:#fffdf6;border-bottom:1px solid transparent;transition:padding ${DR(v)} ${EZ(v)},box-shadow ${DR(v)} ${EZ(v)},border-color ${DR(v)}}
.${v.c}.tight{padding:7px 16px;box-shadow:0 8px 20px -14px rgba(23,25,31,.45);border-color:#e8dcc3}
.${v.c}-logo{font-weight:700;font-size:15px;letter-spacing:-.03em;color:#17191f;text-decoration:none;margin-right:auto;transition:font-size ${DR(v)}}
.${v.c}.tight .${v.c}-logo{font-size:13.5px;color:var(--accent)}
.${v.c}-links{display:flex;gap:16px}
.${v.c}-links a{color:#4a4438;text-decoration:none;font-size:${FSZ(v)};position:relative}
.${v.c}-links a::after{content:"";position:absolute;left:0;bottom:-3px;height:1.5px;width:0;background:var(--accent);transition:width ${DR(v)} ${EZ(v)}}
.${v.c}-links a:hover::after{width:100%}
.${v.c}-btn{${fill(v)};border-radius:${R(v)};padding:${P(v)};font:inherit;font-size:${FSZ(v)};font-weight:600;transition:all ${DR(v)} ${EZ(v)}}
.${v.c}-btn:hover{${fillHover(v)}}
.${v.c}-body{padding:18px 16px 22px;color:#4a4438}
.${v.c}-body h4{margin:0 0 6px;font-size:15px;color:#17191f}
.${v.c}-body p{margin:0 0 12px;font-size:12.5px;line-height:1.6}`,
  wire: (v) => `var box = root.querySelector(".${v.c}-scroll"), bar = root.querySelector(".${v.c}");
box.addEventListener("scroll", function(){ bar.classList.toggle("tight", box.scrollTop > 18); }, { passive: true });`,
  tw: (v) => `<div class="h-[240px] w-full overflow-y-auto rounded-2xl border border-[#e8dcc3] bg-[#f0e6cd]">
  <nav class="sticky top-0 z-10 flex flex-wrap items-center gap-3.5 border-b border-[#e8dcc3] bg-[#fffdf6] px-4 py-3.5">
    <a href="#" class="mr-auto text-[15px] font-bold tracking-tight no-underline">Meridian</a>
    <a href="#" class="text-sm text-[#4a4438] no-underline hover:text-[#1d4ed8]">Studio</a>
    <a href="#" class="text-sm text-[#4a4438] no-underline hover:text-[#1d4ed8]">Archive</a>
    <button class="rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white">Enquire</button>
  </nav>
  <div class="px-4 py-5 text-[13px] leading-relaxed text-[#4a4438]">…</div>
</div>`
});

F({
  cat: "Nav bars", slug: "nav-neon", name: "Neon line nav", seed: 4,
  note: "A dark bar where a glowing accent line runs under the active link and widens on hover.",
  html: (v) => `<nav class="${v.c}">
  <a class="${v.c}-logo" href="#">NIGHT<span>SHIFT</span></a>
  <div class="${v.c}-links">
    <a class="on" href="#">Live</a><a href="#">Rooms</a><a href="#">Schedule</a><a href="#">Support</a>
  </div>
</nav>`,
  css: (v) => `.${v.c}{display:flex;align-items:center;gap:18px;flex-wrap:wrap;width:100%;max-width:560px;padding:11px 16px;box-sizing:border-box;
  background:#0b0f16;border-radius:${R(v)};border:1px solid rgba(255,255,255,.09);font-family:"Inter",system-ui,sans-serif;
  box-shadow:0 0 0 1px rgba(255,255,255,.02) inset,0 18px 40px -28px rgba(0,0,0,.9)}
.${v.c}-logo{font-size:13px;font-weight:700;letter-spacing:.16em;color:#f2f5fb;text-decoration:none;margin-right:auto}
.${v.c}-logo span{color:var(--accent);font-weight:500;transition:color .2s linear}
.${v.c}-links{display:flex;gap:4px;flex-wrap:wrap}
.${v.c}-links a{position:relative;color:#96a3ba;text-decoration:none;font-size:${FSZ(v)};padding:8px 11px;border-radius:${R(v)};transition:color ${DR(v)} ${EZ(v)}}
.${v.c}-links a::after{content:"";position:absolute;left:11px;right:11px;bottom:3px;height:1.5px;border-radius:2px;
  background:var(--accent);box-shadow:0 0 10px var(--accent-glow),0 0 22px var(--accent-glow);
  transform:scaleX(0);transform-origin:center;transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-links a:hover,.${v.c}-links a.on{color:#fff}
.${v.c}-links a:hover::after,.${v.c}-links a.on::after{transform:scaleX(1)}`,
  tw: (v) => `<nav class="flex w-full max-w-[560px] flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-[#0b0f16] px-4 py-2.5 text-sm shadow-2xl">
  <a href="#" class="mr-auto text-[13px] font-bold tracking-[0.16em] text-[#f2f5fb] no-underline">NIGHT<span class="font-medium text-[#1d4ed8]">SHIFT</span></a>
  <div class="flex flex-wrap gap-1">
    <a href="#" class="rounded-lg px-2.5 py-2 text-[#96a3ba] no-underline hover:text-white">Live</a>
    <a href="#" class="rounded-lg px-2.5 py-2 text-[#96a3ba] no-underline hover:text-white">Rooms</a>
    <a href="#" class="rounded-lg px-2.5 py-2 text-[#96a3ba] no-underline hover:text-white">Schedule</a>
  </div>
</nav>`
});

F({
  cat: "Nav bars", slug: "nav-glass", name: "Frosted glass nav", seed: 5,
  note: "Sits on a blurred pane over a colour field — the bar tints the content sliding beneath it.",
  tall: true,
  html: (v) => `<div class="${v.c}-scene">
  <nav class="${v.c}">
    <a class="${v.c}-logo" href="#">Halo</a>
    <div class="${v.c}-links"><a href="#">Overview</a><a href="#">Pricing</a><a href="#">Login</a></div>
  </nav>
  <div class="${v.c}-body"><strong>Autumn release</strong><p>Twelve new templates, offline drafts and a faster editor. The bar above keeps its blur while this text slides under it — scroll to test it.</p><p>Built for teams that write together. Nothing to install.</p></div>
</div>`,
  css: (v) => `.${v.c}-scene{position:relative;width:100%;height:230px;overflow-y:auto;border-radius:${R(v)};border:1px solid #e8dcc3;font-family:"Inter",system-ui,sans-serif;
  background:radial-gradient(120% 90% at 12% 8%,var(--accent-soft),transparent 60%),radial-gradient(90% 80% at 90% 30%,rgba(23,25,31,.12),transparent 62%),#f6eeda}
.${v.c}{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:12px 16px;
  background:rgba(255,253,246,.55);backdrop-filter:blur(12px) saturate(1.2);-webkit-backdrop-filter:blur(12px) saturate(1.2);
  border-bottom:1px solid rgba(255,255,255,.6);box-shadow:0 1px 0 rgba(23,25,31,.06)}
.${v.c}-logo{font-weight:700;font-size:15px;letter-spacing:-.02em;text-decoration:none;color:#17191f;margin-right:auto}
.${v.c}-links{display:flex;gap:14px}
.${v.c}-links a{color:#3d382d;text-decoration:none;font-size:${FSZ(v)};padding:6px 9px;border-radius:${R(v)};transition:background ${DR(v)} ${EZ(v)},color ${DR(v)}}
.${v.c}-links a:hover{background:var(--accent);color:var(--accent-ink)}
.${v.c}-body{padding:16px;color:#4a4438;font-size:12.5px;line-height:1.6}
.${v.c}-body strong{display:block;color:#17191f;font-size:14px;margin-bottom:4px}
.${v.c}-body p{margin:0 0 10px}`,
  tw: (v) => `<div class="relative h-[230px] w-full overflow-y-auto rounded-2xl border border-[#e8dcc3] bg-[radial-gradient(120%_90%_at_12%_8%,#e6ebfb,transparent_60%),radial-gradient(90%_80%_at_90%_30%,rgba(23,25,31,.12),transparent_62%),#f6eeda]">
  <nav class="sticky top-0 z-10 flex flex-wrap items-center gap-4 border-b border-white/60 bg-[#fffdf6]/55 px-4 py-3 backdrop-blur-xl">
    <a href="#" class="mr-auto text-[15px] font-bold tracking-tight no-underline">Halo</a>
    <a href="#" class="rounded-lg px-2.5 py-1.5 text-sm text-[#3d382d] no-underline hover:bg-[#1d4ed8] hover:text-white">Overview</a>
    <a href="#" class="rounded-lg px-2.5 py-1.5 text-sm text-[#3d382d] no-underline hover:bg-[#1d4ed8] hover:text-white">Pricing</a>
  </nav>
  <div class="p-4 text-[13px] leading-relaxed text-[#4a4438]">…</div>
</div>`
});

F({
  cat: "Nav bars", slug: "nav-segmented", name: "Segmented pill nav", seed: 6,
  note: "A single pill track with a sliding highlight that glides to whichever tab you click.",
  html: (v) => `<nav class="${v.c}">
  <a class="${v.c}-logo" href="#">Weekday</a>
  <div class="${v.c}-track" role="tablist">
    <span class="${v.c}-thumb" aria-hidden="true"></span>
    <button class="on" type="button" role="tab" aria-selected="true">Today</button>
    <button type="button" role="tab" aria-selected="false">Week</button>
    <button type="button" role="tab" aria-selected="false">Month</button>
  </div>
</nav>`,
  css: (v) => `.${v.c}{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;width:100%;max-width:520px;
  background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:9px 12px 9px 16px;box-sizing:border-box;font-family:"Inter",system-ui,sans-serif}
.${v.c}-logo{font-weight:700;font-size:15px;color:#17191f;text-decoration:none;letter-spacing:-.02em}
.${v.c}-track{position:relative;display:flex;background:#f1e7cb;border-radius:${R(v)};padding:3px;border:1px solid #e5d8b8}
.${v.c}-thumb{position:absolute;top:3px;bottom:3px;left:3px;width:70px;border-radius:calc(${R(v)} - 2px);
  background:var(--accent);box-shadow:0 4px 12px -4px var(--accent-glow);
  transition:transform ${DR(v)} ${EZ(v)},width ${DR(v)} ${EZ(v)}}
.${v.c}-track button{position:relative;z-index:1;border:0;background:none;font:inherit;font-size:${FSZ(v)};font-weight:500;
  color:#5c5446;padding:7px 14px;border-radius:calc(${R(v)} - 2px);cursor:pointer;transition:color ${DR(v)} ${EZ(v)}}
.${v.c}-track button.on{color:var(--accent-ink);font-weight:600}`,
  wire: (v) => `var track = root.querySelector(".${v.c}-track"), thumb = root.querySelector(".${v.c}-thumb");
var btns = [].slice.call(track.querySelectorAll("button"));
function move(btn){
  btns.forEach(function(b){ b.classList.toggle("on", b === btn); b.setAttribute("aria-selected", b === btn); });
  thumb.style.width = btn.offsetWidth + "px";
  thumb.style.transform = "translateX(" + (btn.offsetLeft - 3) + "px)";
}
btns.forEach(function(b){ b.addEventListener("click", function(){ move(b); }); });
requestAnimationFrame(function(){ move(btns[0]); });`,
  tw: (v) => `<nav class="flex w-full max-w-[520px] flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-3 py-2 pl-4">
  <a href="#" class="text-[15px] font-bold tracking-tight no-underline">Weekday</a>
  <div class="flex rounded-full border border-[#e5d8b8] bg-[#f1e7cb] p-1 text-sm">
    <button class="rounded-full bg-[#1d4ed8] px-3.5 py-1.5 font-semibold text-white">Today</button>
    <button class="rounded-full px-3.5 py-1.5 text-[#5c5446]">Week</button>
    <button class="rounded-full px-3.5 py-1.5 text-[#5c5446]">Month</button>
  </div>
</nav>`
});

F({
  cat: "Nav bars", slug: "nav-twotier", name: "Two-tier utility nav", seed: 7,
  note: "A thin utility strip above the main bar — the pattern newspapers and marketplaces use.",
  html: (v) => `<nav class="${v.c}">
  <div class="${v.c}-top">
    <span>Free delivery over £40</span>
    <div><a href="#">Help</a><a href="#">Stores</a><a href="#">EN / £</a></div>
  </div>
  <div class="${v.c}-main">
    <a class="${v.c}-logo" href="#">Larder</a>
    <div class="${v.c}-links"><a href="#">Pantry</a><a href="#">Fresh</a><a href="#">Gifts</a><a href="#">Recipes</a></div>
    <button class="${v.c}-bag" type="button">Bag · 2</button>
  </div>
</nav>`,
  css: (v) => `.${v.c}{width:100%;max-width:560px;border:1px solid #e8dcc3;border-radius:${R(v)};overflow:hidden;font-family:"Inter",system-ui,sans-serif;box-sizing:border-box;background:#fffdf6}
.${v.c}-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
  ${fill(v)};padding:6px 14px;font-size:11.5px;letter-spacing:.01em}
.${v.c}-top div{display:flex;gap:12px}
.${v.c}-top a{color:inherit;text-decoration:none;opacity:.82}
.${v.c}-top a:hover{opacity:1;text-decoration:underline}
.${v.c}-main{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:11px 14px}
.${v.c}-logo{font-family:Georgia,"Times New Roman",serif;font-size:19px;letter-spacing:.02em;color:#17191f;text-decoration:none;margin-right:auto}
.${v.c}-links{display:flex;gap:6px;flex-wrap:wrap}
.${v.c}-links a{color:#4a4438;text-decoration:none;font-size:${FSZ(v)};padding:6px 9px;border-radius:${R(v)};transition:background ${DR(v)} ${EZ(v)},color ${DR(v)}}
.${v.c}-links a:hover{background:var(--accent-soft);color:var(--accent-dark)}
.${v.c}-bag{${fill(v)};border-radius:${R(v)};padding:${P(v)};font:inherit;font-size:${FSZ(v)};font-weight:600;transition:all ${DR(v)} ${EZ(v)}}
.${v.c}-bag:hover{${fillHover(v)}}`,
  tw: (v) => `<nav class="w-full max-w-[560px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <div class="flex flex-wrap items-center justify-between gap-3 bg-[#17191f] px-3.5 py-1.5 text-[11.5px] text-white">
    <span>Free delivery over £40</span>
    <div class="flex gap-3"><a href="#" class="text-white/80 no-underline hover:text-white">Help</a><a href="#" class="text-white/80 no-underline hover:text-white">Stores</a></div>
  </div>
  <div class="flex flex-wrap items-center gap-3.5 px-3.5 py-2.5">
    <a href="#" class="mr-auto font-serif text-[19px] no-underline">Larder</a>
    <a href="#" class="rounded-lg px-2 py-1.5 text-sm text-[#4a4438] no-underline hover:bg-[#e6ebfb] hover:text-[#173f9e]">Pantry</a>
    <button class="rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white">Bag · 2</button>
  </div>
</nav>`
});

F({
  cat: "Nav bars", slug: "nav-search", name: "Expanding search nav", seed: 8,
  note: "The search field stays folded to an icon until you click it, then grows to full width.",
  html: (v) => `<nav class="${v.c}">
  <a class="${v.c}-logo" href="#">Index</a>
  <form class="${v.c}-search" role="search" onsubmit="return false">
    <button class="${v.c}-icon" type="button" aria-label="Open search">⌕</button>
    <input type="search" placeholder="Search the index" aria-label="Search">
  </form>
  <div class="${v.c}-links"><a href="#">Library</a><a href="#">Saved</a></div>
</nav>`,
  css: (v) => `.${v.c}{display:flex;align-items:center;gap:12px;flex-wrap:wrap;width:100%;max-width:540px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:9px 14px;font-family:"Inter",system-ui,sans-serif;box-sizing:border-box}
.${v.c}-logo{font-weight:700;font-size:15px;letter-spacing:-.02em;color:#17191f;text-decoration:none;margin-right:auto}
.${v.c}-search{display:flex;align-items:center;gap:0;background:var(--accent-soft);border:1px solid transparent;border-radius:${R(v)};padding:2px;transition:background ${DR(v)} ${EZ(v)},border-color ${DR(v)} ${EZ(v)}}
.${v.c}-search.open{background:#fffdf6;border-color:var(--accent)}
.${v.c}-icon{border:0;background:none;width:30px;height:30px;border-radius:${R(v)};font-size:16px;line-height:1;color:var(--accent-dark);cursor:pointer}
.${v.c}-search input{width:0;padding:0;border:0;background:none;font:inherit;font-size:${FSZ(v)};color:#17191f;outline:none;
  transition:width ${DR(v)} ${EZ(v)},padding ${DR(v)} ${EZ(v)}}
.${v.c}-search.open input{width:170px;padding:0 10px 0 2px}
.${v.c}-search input:focus{outline:none}
.${v.c}-links{display:flex;gap:12px}
.${v.c}-links a{color:#4a4438;text-decoration:none;font-size:${FSZ(v)};border-bottom:1px solid transparent;padding-bottom:1px;transition:border-color ${DR(v)},color ${DR(v)}}
.${v.c}-links a:hover{color:var(--accent);border-color:var(--accent)}`,
  wire: (v) => `var wrap = root.querySelector(".${v.c}-search"), field = wrap.querySelector("input");
root.querySelector(".${v.c}-icon").addEventListener("click", function(){
  wrap.classList.add("open"); field.focus();
});
document.addEventListener("click", function(e){
  if(!wrap.isConnected) return;
  if(!wrap.contains(e.target)) wrap.classList.remove("open");
});`,
  tw: (v) => `<nav class="flex w-full max-w-[540px] flex-wrap items-center gap-3 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-3.5 py-2">
  <a href="#" class="mr-auto text-[15px] font-bold tracking-tight no-underline">Index</a>
  <div class="flex items-center gap-1 rounded-full bg-[#e6ebfb] p-1">
    <button class="grid size-[30px] place-items-center rounded-full text-[#173f9e]">⌕</button>
    <input type="search" placeholder="Search the index" class="w-0 rounded-full bg-transparent text-sm outline-none focus:w-40 focus:px-2.5">
  </div>
  <div class="flex gap-3 text-sm text-[#4a4438]"><a href="#" class="no-underline hover:text-[#1d4ed8]">Library</a><a href="#" class="no-underline hover:text-[#1d4ed8]">Saved</a></div>
</nav>`
});

F({
  cat: "Nav bars", slug: "nav-topline", name: "Topline progress nav", seed: 9,
  note: "A hairline accent rule across the top that fills as you hover each link, plus a live section label.",
  html: (v) => `<nav class="${v.c}">
  <div class="${v.c}-rule"><i></i></div>
  <div class="${v.c}-row">
    <a class="${v.c}-logo" href="#">Fernhill</a>
    <div class="${v.c}-links">
      <a href="#" class="on">Landscape</a><a href="#">Interiors</a><a href="#">Journal</a>
    </div>
    <span class="${v.c}-meta">Est. 1998</span>
  </div>
</nav>`,
  css: (v) => `.${v.c}{width:100%;max-width:540px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};overflow:hidden;font-family:"Inter",system-ui,sans-serif;box-sizing:border-box}
.${v.c}-rule{height:2px;background:#efe6d0}
.${v.c}-rule i{display:block;height:100%;width:34%;background:var(--accent);transition:width ${DR(v)} ${EZ(v)},transform ${DR(v)} ${EZ(v)};box-shadow:0 0 12px var(--accent-glow)}
.${v.c}-row{display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:12px 16px}
.${v.c}-logo{font-family:Georgia,serif;font-size:17px;letter-spacing:.04em;color:#17191f;text-decoration:none;margin-right:auto}
.${v.c}-links{display:flex;gap:16px}
.${v.c}-links a{position:relative;color:#4a4438;text-decoration:none;font-size:${FSZ(v)};padding:3px 0;transition:color ${DR(v)}}
.${v.c}-links a::before{content:"";position:absolute;left:50%;top:-13px;width:5px;height:5px;border-radius:50%;background:var(--accent);transform:translate(-50%,-2px) scale(0);transition:transform ${DR(v)} ${EZ(v)},opacity ${DR(v)}}
.${v.c}-links a:hover,.${v.c}-links a.on{color:#17191f}
.${v.c}-links a:hover::before,.${v.c}-links a.on::before{transform:translate(-50%,0) scale(1);opacity:1}
.${v.c}-meta{font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:#a99c83}`,
  wire: (v) => `var rule = root.querySelector(".${v.c}-rule i"), links = root.querySelectorAll(".${v.c}-links a");
links.forEach(function(a, i){
  a.addEventListener("mouseenter", function(){ rule.style.width = (34 + i * 22) + "%"; });
});
root.querySelector(".${v.c}-links").addEventListener("mouseleave", function(){ rule.style.width = "34%"; });`,
  tw: (v) => `<nav class="w-full max-w-[540px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <div class="h-0.5 bg-[#efe6d0]"><i class="block h-full w-1/3 bg-[#1d4ed8] shadow-[0_0_12px_rgba(29,78,216,.4)]"></i></div>
  <div class="flex flex-wrap items-center gap-4 px-4 py-3">
    <a href="#" class="mr-auto font-serif text-[17px] tracking-wide no-underline">Fernhill</a>
    <a href="#" class="text-sm text-[#4a4438] no-underline hover:text-[#17191f]">Landscape</a>
    <a href="#" class="text-sm text-[#4a4438] no-underline hover:text-[#17191f]">Interiors</a>
    <span class="text-[10.5px] uppercase tracking-[0.12em] text-[#a99c83]">Est. 1998</span>
  </div>
</nav>`
});

/* ====================================================================
   Navigation, round two — mega menu, sliding pill, centred logo and a
   shrink-on-scroll bar. All four are complete bars with real links.
   ==================================================================== */

F({
  cat: "Nav bars", slug: "nv-mega", name: "Mega-menu nav", seed: 251,
  note: "A product link opens a wide panel with two columns of grouped links.",
  html: (v) => `<div class="${v.c}">
  <nav class="${v.c}-bar">
    <b class="${v.c}-logo">Shelf</b>
    <div class="${v.c}-links">
      <span class="${v.c}-has">Product <i aria-hidden="true">▾</i></span>
      <a href="#">Docs</a><a href="#">Pricing</a>
    </div>
    <button type="button" class="${v.c}-cta">Start</button>
  </nav>
  <div class="${v.c}-panel">
    <div><em>Build</em><a href="#">Components</a><a href="#">Page Lab</a></div>
    <div><em>Ship</em><a href="#">Exports</a><a href="#">Deploy</a></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:460px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-bar{display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid #e8dcc3;border-radius:${R(v)};
  background:#fffdf6;box-shadow:0 2px 6px rgba(23,25,31,.05)}
.${v.c}-logo{font-size:13px;font-weight:800;letter-spacing:-.03em;color:#17191f}
.${v.c}-links{display:flex;align-items:center;gap:10px;margin-left:auto}
.${v.c}-links a,.${v.c}-has{font-size:10.5px;font-weight:600;color:#6b6355;text-decoration:none;white-space:nowrap}
.${v.c}-has{color:#17191f;position:relative}
.${v.c}-has i{font-style:normal;color:var(--accent);font-size:8px;margin-left:2px}
.${v.c}-has::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:1.5px;background:var(--accent)}
.${v.c}-cta{border:1px solid var(--accent);background:var(--accent);color:var(--accent-ink);font:inherit;font-size:10px;
  font-weight:700;padding:5px 10px;border-radius:7px;cursor:pointer}
.${v.c}-panel{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:6px;padding:12px;border:1px solid #e8dcc3;
  border-radius:${R(v)};background:#fffdf6;box-shadow:0 18px 36px -28px rgba(23,25,31,.5)}
.${v.c}-panel div{display:flex;flex-direction:column;gap:4px}
.${v.c}-panel em{font-style:normal;font-size:8px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:2px}
.${v.c}-panel a{font-size:10.5px;color:#6b6355;text-decoration:none}
.${v.c}-panel a:hover{color:#17191f}`,
  tw: (v) => `<div class="relative w-full max-w-[460px]">
  <nav class="flex items-center gap-3 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3 py-2.5 shadow-sm"><b class="text-[13px] font-extrabold">Shelf</b><div class="ml-auto flex items-center gap-2.5 text-[10.5px] font-semibold text-[#6b6355]"><span class="border-b border-[#1d4ed8] text-[#17191f]">Product ▾</span><a href="#">Docs</a><a href="#">Pricing</a></div><button type="button" class="rounded-md bg-[#1d4ed8] px-2.5 py-1 text-[10px] font-bold text-[#fffdf6]">Start</button></nav>
  <div class="mt-1.5 grid grid-cols-2 gap-3 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-3 shadow-lg"><div class="flex flex-col gap-1"><em class="text-[8px] font-extrabold uppercase not-italic tracking-[0.16em] text-[#1d4ed8]">Build</em><a class="text-[10.5px] text-[#6b6355]" href="#">Components</a><a class="text-[10.5px] text-[#6b6355]" href="#">Page Lab</a></div><div class="flex flex-col gap-1"><em class="text-[8px] font-extrabold uppercase not-italic tracking-[0.16em] text-[#1d4ed8]">Ship</em><a class="text-[10.5px] text-[#6b6355]" href="#">Exports</a><a class="text-[10.5px] text-[#6b6355]" href="#">Deploy</a></div></div>
</div>`
});

F({
  cat: "Nav bars", slug: "nv-pill", name: "Sliding pill nav", seed: 252,
  note: "A pill indicator slides behind whichever link is hovered, marking the active tab.",
  html: (v) => `<div class="${v.c}">
  <nav class="${v.c}-bar" role="tablist">
    <span class="${v.c}-pill" aria-hidden="true"></span>
    <button type="button" class="is-on" role="tab" aria-selected="true">Overview</button>
    <button type="button" role="tab" aria-selected="false">Activity</button>
    <button type="button" role="tab" aria-selected="false">Settings</button>
  </nav>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:420px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-bar{position:relative;display:flex;gap:2px;padding:4px;border:1px solid #e8dcc3;border-radius:999px;background:#fbf6e9}
.${v.c}-pill{position:absolute;left:4px;top:4px;bottom:4px;width:calc((100% - 8px) / 3);border-radius:999px;background:var(--accent);
  transition:transform .3s ${EZ(v)};pointer-events:none;box-shadow:0 6px 14px -10px var(--accent-glow)}
.${v.c}-bar button{position:relative;z-index:2;flex:1 1 0;border:0;background:none;font:inherit;font-size:10.5px;font-weight:700;
  color:#6b6355;padding:7px 4px;border-radius:999px;cursor:pointer;transition:color .25s}
.${v.c}-bar button.is-on{color:var(--accent-ink)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var bar = box.querySelector(".${v.c}-bar"), pill = box.querySelector(".${v.c}-pill");
var btns = bar.querySelectorAll("button");
function move(i) {
  pill.style.transform = "translateX(" + (i * 100) + "%)";
  btns.forEach(function (b, k) { b.classList.toggle("is-on", k === i); b.setAttribute("aria-selected", k === i ? "true" : "false"); });
}
btns.forEach(function (b, i) {
  b.addEventListener("click", function (e) { e.stopPropagation(); move(i); });
  b.addEventListener("mouseenter", function () { pill.style.transform = "translateX(" + (i * 100) + "%)"; });
});
bar.addEventListener("mouseleave", function () {
  var on = 0; btns.forEach(function (b, k) { if (b.classList.contains("is-on")) on = k; });
  pill.style.transform = "translateX(" + (on * 100) + "%)";
});`,
  tw: (v) => `<div class="relative w-full max-w-[420px]">
  <nav class="relative flex gap-0.5 rounded-full border border-[#e8dcc3] bg-[#fbf6e9] p-1" role="tablist">
    <span class="absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/3)] rounded-full bg-[#1d4ed8]"></span>
    <button type="button" class="relative z-10 flex-1 rounded-full py-1.5 text-[10.5px] font-bold text-[#fffdf6]">Overview</button>
    <button type="button" class="relative z-10 flex-1 rounded-full py-1.5 text-[10.5px] font-bold text-[#6b6355]">Activity</button>
    <button type="button" class="relative z-10 flex-1 rounded-full py-1.5 text-[10.5px] font-bold text-[#6b6355]">Settings</button>
  </nav>
</div>`
});

F({
  cat: "Nav bars", slug: "nv-center-logo", name: "Centred logo nav", seed: 253,
  note: "A symmetrical bar with the mark in the middle and two links on either side.",
  html: (v) => `<div class="${v.c}">
  <nav class="${v.c}-bar">
    <div class="${v.c}-side"><a href="#">Work</a><a href="#">Studio</a></div>
    <b class="${v.c}-logo"><i aria-hidden="true"></i>Shelf</b>
    <div class="${v.c}-side ${v.c}-right"><a href="#">Journal</a><a href="#">Contact</a></div>
  </nav>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:460px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-bar{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;padding:10px 14px;
  border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6}
.${v.c}-side{display:flex;gap:12px}
.${v.c}-right{justify-content:flex-end}
.${v.c}-side a{font-size:10.5px;font-weight:600;color:#6b6355;text-decoration:none;position:relative}
.${v.c}-side a::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:1px;background:var(--accent);
  transform:scaleX(0);transform-origin:left;transition:transform .22s ${EZ(v)}}
.${v.c}-side a:hover{color:#17191f}
.${v.c}-side a:hover::after{transform:scaleX(1)}
.${v.c}-logo{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:800;letter-spacing:-.02em;color:#17191f}
.${v.c}-logo i{width:12px;height:12px;border-radius:3px;background:var(--accent)}`,
  tw: (v) => `<div class="relative w-full max-w-[460px]">
  <nav class="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3.5 py-2.5">
    <div class="flex gap-3 text-[10.5px] font-semibold text-[#6b6355]"><a href="#">Work</a><a href="#">Studio</a></div>
    <b class="flex items-center gap-1.5 text-[12.5px] font-extrabold"><i class="h-3 w-3 rounded-[3px] bg-[#1d4ed8]"></i>Shelf</b>
    <div class="flex justify-end gap-3 text-[10.5px] font-semibold text-[#6b6355]"><a href="#">Journal</a><a href="#">Contact</a></div>
  </nav>
</div>`
});

F({
  cat: "Nav bars", slug: "nv-shrink", name: "Shrink-on-scroll nav", seed: 254,
  note: "Scroll the panel and the bar condenses: the logo shrinks and the bar loses its padding.",
  html: (v) => `<div class="${v.c}">
  <nav class="${v.c}-bar"><b>Shelf</b><a href="#">Docs</a><a href="#">Pricing</a><span class="${v.c}-sp"></span></nav>
  <div class="${v.c}-sc">
    <p>Scroll this panel. The bar above is sticky and shrinks as soon as the content moves.</p>
    <p>Padding drops, the wordmark scales down and the border gains a shadow, which is the whole trick a marketing site uses.</p>
    <p>Keep scrolling — the transition is a single class toggle, so it stays cheap on long pages.</p>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:420px;border:1px solid #e8dcc3;border-radius:${R(v)};overflow:hidden;background:#fffdf6;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-sc{height:150px;overflow:auto;padding:12px 14px}
.${v.c}-sc p{margin:0 0 9px;font-size:10.5px;line-height:1.5;color:#6b6355}
.${v.c}-bar{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:12px;padding:13px 14px;background:#fffdf6;
  border-bottom:1px solid #e8dcc3;transition:padding .25s ${EZ(v)},box-shadow .25s}
.${v.c}-bar b{font-size:14px;font-weight:800;letter-spacing:-.03em;color:#17191f;transition:font-size .25s ${EZ(v)}}
.${v.c}-bar a{font-size:10.5px;font-weight:600;color:#6b6355;text-decoration:none}
.${v.c}-sp{width:8px;height:8px;border-radius:50%;background:var(--accent);margin-left:auto}
.${v.c}-bar.is-small{padding:7px 14px;box-shadow:0 8px 18px -16px rgba(23,25,31,.5)}
.${v.c}-bar.is-small b{font-size:11.5px}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var bar = box.querySelector(".${v.c}-bar"), sc = box.querySelector(".${v.c}-sc");
sc.addEventListener("scroll", function () {
  bar.classList.toggle("is-small", sc.scrollTop > 8);
}, { passive: true });`,
  tw: (v) => `<div class="relative w-full max-w-[420px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <nav class="sticky top-0 z-10 flex items-center gap-3 border-b border-[#e8dcc3] bg-[#fffdf6] px-3.5 py-2.5"><b class="text-[14px] font-extrabold tracking-[-0.03em]">Shelf</b><a class="text-[10.5px] font-semibold text-[#6b6355]" href="#">Docs</a><a class="text-[10.5px] font-semibold text-[#6b6355]" href="#">Pricing</a><span class="ml-auto h-2 w-2 rounded-full bg-[#1d4ed8]"></span></nav>
  <div class="h-[150px] overflow-auto p-3.5 text-[10.5px] leading-relaxed text-[#6b6355]">Scroll this panel. The bar above is sticky and shrinks as soon as the content moves.</div>
</div>`
});

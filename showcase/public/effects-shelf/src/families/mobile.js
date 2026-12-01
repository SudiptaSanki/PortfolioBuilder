import { R, P, FSZ, EZ, DR, fill, fillHover, F } from "../core/engine.js";

/* ===================== MOBILE MENUS ===================== */

F({
  cat: "Mobile menus", slug: "menu-accordion", name: "Accordion drawer menu", seed: 1, phone: true,
  note: "Sections open inside the panel itself, so a deep menu stays one tap from the top level.",
  html: (v) => `<div class="${v.c}">
  <header class="${v.c}-bar">
    <span class="${v.c}-logo">Atlas Supply</span>
    <button class="${v.c}-burger" type="button" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>
  </header>
  <nav class="${v.c}-panel">
    <a href="#">New in</a>
    <div class="${v.c}-group">
      <button type="button" aria-expanded="false">Clothing <span>+</span></button>
      <div class="${v.c}-sub"><a href="#">Jackets</a><a href="#">Knitwear</a><a href="#">Shirts</a></div>
    </div>
    <div class="${v.c}-group">
      <button type="button" aria-expanded="false">Objects <span>+</span></button>
      <div class="${v.c}-sub"><a href="#">Lighting</a><a href="#">Ceramics</a></div>
    </div>
    <a href="#">Sale</a>
  </nav>
  <div class="${v.c}-body">
    <div class="${v.c}-hero"></div>
    <p>Autumn collection — wool, waxed cotton and stoneware, made in small runs.</p>
  </div>
  <div class="${v.c}-scrim"></div>
</div>`,
  css: (v) => `.${v.c}{position:relative;height:100%;display:flex;flex-direction:column;overflow:hidden;font-family:"Inter",system-ui,sans-serif;background:#fbf6e9;color:#17191f}
.${v.c}-bar{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e8dcc3;background:#fffdf6}
.${v.c}-logo{font-weight:700;font-size:14.5px;letter-spacing:-.02em}
.${v.c}-burger{width:36px;height:32px;border:1px solid #e0d3b4;border-radius:${R(v)};background:#fffdf6;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;cursor:pointer}
.${v.c}-burger i{display:block;width:15px;height:1.5px;border-radius:2px;background:var(--accent);transition:transform ${DR(v)} ${EZ(v)},opacity ${DR(v)}}
.${v.c}.open .${v.c}-burger i:nth-child(1){transform:translateY(5.5px) rotate(45deg)}
.${v.c}.open .${v.c}-burger i:nth-child(2){opacity:0}
.${v.c}.open .${v.c}-burger i:nth-child(3){transform:translateY(-5.5px) rotate(-45deg)}
.${v.c}-panel{position:absolute;left:0;right:0;top:61px;z-index:3;background:#fffdf6;border-bottom:1px solid #e8dcc3;
  max-height:0;overflow:hidden;transition:max-height ${DR(v)} ${EZ(v)};box-shadow:0 18px 30px -22px rgba(23,25,31,.5)}
.${v.c}.open .${v.c}-panel{max-height:300px}
.${v.c}-panel>a,.${v.c}-group>button{display:flex;justify-content:space-between;align-items:center;width:100%;padding:11px 16px;font:inherit;font-size:13.5px;
  color:#332e25;text-decoration:none;background:none;border:0;border-top:1px solid #f1e8d2;text-align:left;cursor:pointer}
.${v.c}-panel>a:hover,.${v.c}-group>button:hover{background:var(--accent-soft);color:var(--accent-dark)}
.${v.c}-group>button span{color:var(--accent);font-weight:600;transition:transform ${DR(v)}}
.${v.c}-group.open>button span{transform:rotate(45deg)}
.${v.c}-sub{max-height:0;overflow:hidden;background:#faf3e3;transition:max-height ${DR(v)} ${EZ(v)}}
.${v.c}-group.open .${v.c}-sub{max-height:140px}
.${v.c}-sub a{display:block;padding:9px 26px;font-size:12.5px;color:#5d5648;text-decoration:none;border-top:1px solid #f4ecd9}
.${v.c}-sub a:hover{color:var(--accent)}
.${v.c}-body{flex:1;padding:14px 16px;font-size:12.5px;color:#6b6355}
.${v.c}-hero{height:110px;border-radius:${R(v)};margin-bottom:10px;background:
  linear-gradient(135deg,var(--accent-soft),transparent 70%),radial-gradient(circle at 70% 30%,var(--accent-glow),transparent 55%),#efe3c6}
.${v.c}-body p{margin:0;line-height:1.55}
.${v.c}-scrim{position:absolute;inset:0;z-index:2;background:rgba(23,25,31,.32);opacity:0;pointer-events:none;transition:opacity ${DR(v)}}
.${v.c}.open .${v.c}-scrim{opacity:1;pointer-events:auto}`,
  wire: (v) => `var wrap = root.querySelector(".${v.c}"), burger = wrap.querySelector(".${v.c}-burger");
function shut(){ wrap.classList.remove("open"); burger.setAttribute("aria-expanded","false");
  wrap.querySelectorAll(".${v.c}-group").forEach(function(g){ g.classList.remove("open"); }); }
burger.addEventListener("click", function(){ var on = wrap.classList.toggle("open"); burger.setAttribute("aria-expanded", on); });
wrap.querySelector(".${v.c}-scrim").addEventListener("click", shut);
wrap.querySelectorAll(".${v.c}-group>button").forEach(function(b){
  b.addEventListener("click", function(){
    var g = b.parentElement, on = g.classList.toggle("open");
    b.setAttribute("aria-expanded", on);
  });
});`,
  tw: (v) => `<div class="relative flex h-full flex-col overflow-hidden bg-[#fbf6e9]">
  <header class="flex items-center justify-between border-b border-[#e8dcc3] bg-[#fffdf6] px-4 py-3.5">
    <span class="text-sm font-bold tracking-tight">Atlas Supply</span>
    <button class="flex h-8 w-9 flex-col items-center justify-center gap-1 rounded-lg border border-[#e0d3b4] bg-[#fffdf6]">
      <i class="block h-px w-4 bg-[#1d4ed8]"></i><i class="block h-px w-4 bg-[#1d4ed8]"></i><i class="block h-px w-4 bg-[#1d4ed8]"></i>
    </button>
  </header>
  <div class="flex flex-1 flex-col gap-2 p-4 text-[13px] text-[#6b6355]">
    <div class="h-28 rounded-xl bg-[linear-gradient(135deg,#e6ebfb,transparent_70%),radial-gradient(circle_at_70%_30%,rgba(29,78,216,.4),transparent_55%),#efe3c6]"></div>
    <p>Autumn collection — wool, waxed cotton and stoneware.</p>
  </div>
</div>`
});

F({
  cat: "Mobile menus", slug: "menu-morph", name: "Morphing full-screen menu", seed: 2, phone: true,
  note: "The button unfolds into a full-screen menu of oversized links that stagger in one after another.",
  html: (v) => `<div class="${v.c}">
  <header class="${v.c}-bar">
    <span class="${v.c}-logo">Field</span>
    <button class="${v.c}-open" type="button" aria-label="Open menu"><i></i><i></i></button>
  </header>
  <div class="${v.c}-screen">
    <button class="${v.c}-close" type="button" aria-label="Close menu">×</button>
    <nav>
      <a href="#"><span>01</span>Work</a>
      <a href="#"><span>02</span>Studio</a>
      <a href="#"><span>03</span>Journal</a>
      <a href="#"><span>04</span>Contact</a>
    </nav>
    <p class="${v.c}-foot">Budapest · Lisbon — open for 2027 projects</p>
  </div>
</div>`,
  css: (v) => `.${v.c}{position:relative;height:100%;display:flex;flex-direction:column;background:#fbf6e9;font-family:"Inter",system-ui,sans-serif;overflow:hidden;color:#17191f}
.${v.c}-bar{display:flex;align-items:center;justify-content:space-between;padding:14px 16px}
.${v.c}-logo{font-weight:700;font-size:15px;letter-spacing:-.04em}
.${v.c}-open{width:38px;height:38px;border-radius:${R(v)};border:1px solid var(--accent);background:var(--accent);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer}
.${v.c}-open i{width:14px;height:1.5px;background:var(--accent-ink);display:block}
.${v.c}-screen{position:absolute;inset:0;z-index:4;background:#17191f;color:#fffdf6;padding:18px;display:flex;flex-direction:column;
  clip-path:circle(0% at calc(100% - 34px) 32px);transition:clip-path ${DR(v)} ${EZ(v)}}
.${v.c}.open .${v.c}-screen{clip-path:circle(140% at calc(100% - 34px) 32px)}
.${v.c}-close{position:absolute;top:12px;right:14px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.24);background:none;color:#fffdf6;font-size:19px;line-height:1;cursor:pointer}
.${v.c}-screen nav{margin-top:44px;display:flex;flex-direction:column}
.${v.c}-screen nav a{display:flex;align-items:baseline;gap:10px;padding:10px 0;color:#fffdf6;text-decoration:none;
  font-size:26px;font-weight:600;letter-spacing:-.03em;border-bottom:1px solid rgba(255,255,255,.12);
  opacity:0;transform:translateY(14px);transition:opacity .4s ${EZ(v)},transform .4s ${EZ(v)},color ${DR(v)}}
.${v.c}-screen nav a span{font-size:10px;font-weight:500;color:var(--accent);letter-spacing:.1em}
.${v.c}.open .${v.c}-screen nav a{opacity:1;transform:none}
.${v.c}.open .${v.c}-screen nav a:nth-child(1){transition-delay:.08s}
.${v.c}.open .${v.c}-screen nav a:nth-child(2){transition-delay:.14s}
.${v.c}.open .${v.c}-screen nav a:nth-child(3){transition-delay:.2s}
.${v.c}.open .${v.c}-screen nav a:nth-child(4){transition-delay:.26s}
.${v.c}-screen nav a:hover{color:var(--accent)}
.${v.c}-foot{margin:auto 0 0;font-size:11px;letter-spacing:.04em;color:rgba(255,253,246,.55)}
.${v.c}-body{flex:1}`,
  wire: (v) => `var wrap = root.querySelector(".${v.c}");
wrap.querySelector(".${v.c}-open").addEventListener("click", function(){ wrap.classList.add("open"); });
wrap.querySelector(".${v.c}-close").addEventListener("click", function(){ wrap.classList.remove("open"); });
wrap.querySelectorAll(".${v.c}-screen nav a").forEach(function(a){
  a.addEventListener("click", function(e){ e.preventDefault(); wrap.classList.remove("open"); });
});`,
  tw: (v) => `<div class="relative flex h-full flex-col overflow-hidden bg-[#fbf6e9]">
  <header class="flex items-center justify-between px-4 py-3.5">
    <span class="text-[15px] font-bold tracking-tight">Field</span>
    <button class="grid h-9 w-9 place-items-center rounded-lg bg-[#1d4ed8]"><span class="block h-px w-3.5 bg-white"></span></button>
  </header>
  <div class="flex flex-1 items-center justify-center text-xs text-[#6b6355]">tap the menu</div>
</div>`
});

F({
  cat: "Mobile menus", slug: "menu-fan", name: "Fan-out action menu", seed: 3, phone: true,
  note: "The floating button fans four shortcuts out along an arc — each one lands with its own delay.",
  html: (v) => `<div class="${v.c}">
  <header class="${v.c}-bar"><span>Studio</span><span class="${v.c}-pill">3 files</span></header>
  <div class="${v.c}-body">
    <div class="${v.c}-card"></div><div class="${v.c}-card"></div>
  </div>
  <div class="${v.c}-fan">
    <a href="#" class="${v.c}-act" style="--i:1" aria-label="New note">✎</a>
    <a href="#" class="${v.c}-act" style="--i:2" aria-label="Upload">↑</a>
    <a href="#" class="${v.c}-act" style="--i:3" aria-label="Invite">＋</a>
    <a href="#" class="${v.c}-act" style="--i:4" aria-label="Search">⌕</a>
    <button class="${v.c}-fab" type="button" aria-label="Open actions" aria-expanded="false">＋</button>
  </div>
</div>`,
  css: (v) => `.${v.c}{position:relative;height:100%;display:flex;flex-direction:column;background:#fbf6e9;font-family:"Inter",system-ui,sans-serif;overflow:hidden;color:#17191f}
.${v.c}-bar{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;font-size:13.5px;font-weight:600;border-bottom:1px solid #e8dcc3;background:#fffdf6}
.${v.c}-pill{font-size:10.5px;font-weight:500;color:var(--accent-dark);background:var(--accent-soft);border-radius:999px;padding:3px 9px}
.${v.c}-body{flex:1;padding:14px;display:flex;flex-direction:column;gap:10px}
.${v.c}-card{height:64px;border-radius:${R(v)};background:#fffdf6;border:1px solid #e8dcc3}
.${v.c}-card:last-child{height:96px;background:linear-gradient(120deg,var(--accent-soft),#fffdf6)}
.${v.c}-fan{position:absolute;right:16px;bottom:16px;width:180px;height:180px;pointer-events:none}
.${v.c}-fab{position:absolute;right:0;bottom:0;width:52px;height:52px;border-radius:${R(v)};border:0;background:var(--accent);color:var(--accent-ink);
  font-size:22px;line-height:1;box-shadow:0 12px 24px -8px var(--accent-glow);cursor:pointer;pointer-events:auto;
  transition:transform ${DR(v)} ${EZ(v)},background ${DR(v)}}
.${v.c}.open .${v.c}-fab{transform:rotate(45deg)}
.${v.c}-act{position:absolute;right:2px;bottom:2px;width:44px;height:44px;border-radius:${R(v)};display:grid;place-items:center;
  background:#fffdf6;border:1px solid #e8dcc3;color:var(--accent-dark);text-decoration:none;font-size:17px;pointer-events:auto;
  box-shadow:0 8px 18px -10px rgba(23,25,31,.5);opacity:0;transform:translate(0,0) scale(.6);
  transition:transform ${DR(v)} ${EZ(v)},opacity ${DR(v)} linear}
.${v.c}.open .${v.c}-act{opacity:1;transform:translate(calc(var(--i) * -20px),calc(var(--i) * -34px)) scale(1);transition-delay:calc(var(--i) * .05s)}
.${v.c}-act:hover{background:var(--accent-soft);border-color:var(--accent)}`,
  wire: (v) => `var wrap = root.querySelector(".${v.c}"), fab = wrap.querySelector(".${v.c}-fab");
fab.addEventListener("click", function(){
  var on = wrap.classList.toggle("open");
  fab.setAttribute("aria-expanded", on);
});`,
  tw: (v) => `<div class="relative flex h-full flex-col overflow-hidden bg-[#fbf6e9]">
  <header class="flex items-center justify-between border-b border-[#e8dcc3] bg-[#fffdf6] px-4 py-3.5 text-sm font-semibold">
    <span>Studio</span><span class="rounded-full bg-[#e6ebfb] px-2.5 py-0.5 text-[10.5px] font-medium text-[#173f9e]">3 files</span>
  </header>
  <div class="flex flex-1 flex-col gap-2.5 p-3.5">
    <div class="h-16 rounded-xl border border-[#e8dcc3] bg-[#fffdf6]"></div>
    <div class="h-24 rounded-xl bg-[linear-gradient(120deg,#e6ebfb,#fffdf6)]"></div>
  </div>
  <button class="absolute bottom-4 right-4 grid size-[52px] place-items-center rounded-2xl bg-[#1d4ed8] text-2xl text-white shadow-[0_12px_24px_-8px_rgba(29,78,216,.42)]">＋</button>
</div>`
});

F({
  cat: "Mobile menus", slug: "menu-split", name: "Split-screen menu", seed: 4, phone: true,
  note: "Half art, half navigation: the panel slides in from the left with a tinted block behind the links.",
  html: (v) => `<div class="${v.c}">
  <header class="${v.c}-bar"><span>Vela</span><button type="button" class="${v.c}-btn" aria-label="Menu" aria-expanded="false">Menu</button></header>
  <div class="${v.c}-content"><div class="${v.c}-thumb"></div><p>Spring capsules, cut for warm afternoons.</p></div>
  <aside class="${v.c}-drawer">
    <div class="${v.c}-brand">Vela</div>
    <nav><a href="#">Shop</a><a href="#">Lookbook</a><a href="#">Stockists</a><a href="#">About</a></nav>
    <div class="${v.c}-foot"><span>hello@vela.studio</span><span>Lisbon</span></div>
  </aside>
</div>`,
  css: (v) => `.${v.c}{position:relative;height:100%;display:flex;flex-direction:column;background:#fbf6e9;overflow:hidden;font-family:"Inter",system-ui,sans-serif;color:#17191f}
.${v.c}-bar{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e8dcc3;background:#fffdf6;font-size:14px;font-weight:600}
.${v.c}-btn{border:1px solid var(--accent);background:none;color:var(--accent);border-radius:${R(v)};padding:6px 12px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:background ${DR(v)},color ${DR(v)}}
.${v.c}-btn:hover{background:var(--accent);color:var(--accent-ink)}
.${v.c}-content{flex:1;padding:16px}
.${v.c}-thumb{height:150px;border-radius:${R(v)};background:linear-gradient(150deg,var(--accent-glow),transparent 60%),linear-gradient(30deg,#efe3c6,#fffdf6)}
.${v.c}-content p{font-size:12.5px;color:#6b6355;margin:12px 0 0;line-height:1.55}
.${v.c}-drawer{position:absolute;inset:0 30% 0 0;z-index:3;display:flex;flex-direction:column;padding:18px 16px;
  background:var(--accent);color:var(--accent-ink);transform:translateX(-102%);transition:transform ${DR(v)} ${EZ(v)};
  box-shadow:18px 0 40px -30px rgba(0,0,0,.6)}
.${v.c}.open .${v.c}-drawer{transform:none}
.${v.c}-brand{font-size:17px;font-weight:700;letter-spacing:-.02em}
.${v.c}-drawer nav{margin-top:26px;display:flex;flex-direction:column;gap:2px}
.${v.c}-drawer nav a{color:inherit;text-decoration:none;font-size:15px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.22);opacity:.85}
.${v.c}-drawer nav a:hover{opacity:1;padding-left:4px;transition:padding ${DR(v)}}
.${v.c}-foot{margin:auto 0 0;display:flex;flex-direction:column;gap:3px;font-size:10.5px;opacity:.7}`,
  wire: (v) => `var wrap = root.querySelector(".${v.c}"), btn = wrap.querySelector(".${v.c}-btn");
btn.addEventListener("click", function(){
  var on = wrap.classList.toggle("open");
  btn.setAttribute("aria-expanded", on);
  btn.textContent = on ? "Close" : "Menu";
});`,
  tw: (v) => `<div class="relative flex h-full flex-col overflow-hidden bg-[#fbf6e9]">
  <header class="flex items-center justify-between border-b border-[#e8dcc3] bg-[#fffdf6] px-4 py-3.5 text-sm font-semibold">
    <span>Vela</span><button class="rounded-lg border border-[#1d4ed8] px-3 py-1.5 text-xs font-semibold text-[#1d4ed8]">Menu</button>
  </header>
  <div class="flex-1 p-4">
    <div class="h-36 rounded-xl bg-[linear-gradient(150deg,rgba(29,78,216,.42),transparent_60%),linear-gradient(30deg,#efe3c6,#fffdf6)]"></div>
  </div>
</div>`
});

F({
  cat: "Mobile menus", slug: "menu-search-sheet", name: "Search-first menu sheet", seed: 5, phone: true,
  note: "A sheet that opens with the search field already focused, recent queries and category shortcuts under it.",
  html: (v) => `<div class="${v.c}">
  <header class="${v.c}-bar"><span class="${v.c}-logo">Market</span>
    <button class="${v.c}-open" type="button" aria-label="Search" aria-expanded="false">⌕</button></header>
  <div class="${v.c}-body">
    <div class="${v.c}-row"></div><div class="${v.c}-row short"></div><div class="${v.c}-row"></div>
  </div>
  <div class="${v.c}-sheet">
    <div class="${v.c}-grab"></div>
    <form class="${v.c}-search" onsubmit="return false"><span>⌕</span><input type="search" placeholder="Search products" aria-label="Search products"></form>
    <p class="${v.c}-label">Recent</p>
    <div class="${v.c}-chips"><a href="#">linen shirt</a><a href="#">desk lamp</a><a href="#">gift cards</a></div>
    <p class="${v.c}-label">Browse</p>
    <div class="${v.c}-cats"><a href="#">New</a><a href="#">Home</a><a href="#">Wear</a><a href="#">Sale</a></div>
    <button class="${v.c}-close" type="button">Close</button>
  </div>
</div>`,
  css: (v) => `.${v.c}{position:relative;height:100%;display:flex;flex-direction:column;background:#fbf6e9;overflow:hidden;font-family:"Inter",system-ui,sans-serif;color:#17191f}
.${v.c}-bar{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e8dcc3;background:#fffdf6}
.${v.c}-logo{font-weight:700;font-size:14.5px}
.${v.c}-open{width:34px;height:34px;border-radius:${R(v)};border:1px solid #e0d3b4;background:#fbf6e9;font-size:15px;color:var(--accent);cursor:pointer}
.${v.c}-body{flex:1;padding:14px;display:flex;flex-direction:column;gap:10px}
.${v.c}-row{height:58px;border-radius:${R(v)};background:#fffdf6;border:1px solid #e8dcc3}
.${v.c}-row.short{height:34px;width:70%}
.${v.c}-sheet{position:absolute;left:0;right:0;bottom:0;z-index:4;background:#fffdf6;border-radius:16px 16px 0 0;padding:10px 16px 16px;
  box-shadow:0 -18px 40px -26px rgba(23,25,31,.6);transform:translateY(102%);transition:transform ${DR(v)} ${EZ(v)};border-top:1px solid #e8dcc3}
.${v.c}.open .${v.c}-sheet{transform:none}
.${v.c}-grab{width:38px;height:4px;border-radius:2px;background:#e2d4b2;margin:0 auto 12px}
.${v.c}-search{display:flex;align-items:center;gap:8px;border:1px solid var(--accent);border-radius:${R(v)};padding:0 10px;background:#fbf6e9}
.${v.c}-search span{color:var(--accent);font-size:14px}
.${v.c}-search input{flex:1;border:0;background:none;padding:10px 0;font:inherit;font-size:13px;outline:none;color:#17191f}
.${v.c}-label{font-size:10px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;color:#a99c83;margin:14px 0 6px}
.${v.c}-chips{display:flex;gap:6px;flex-wrap:wrap}
.${v.c}-chips a{font-size:11.5px;color:#5d5648;text-decoration:none;background:#f4ecd9;border-radius:999px;padding:4px 10px}
.${v.c}-chips a:hover{background:var(--accent-soft);color:var(--accent-dark)}
.${v.c}-cats{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.${v.c}-cats a{${fill(v)};text-align:center;text-decoration:none;font-size:12px;font-weight:600;border-radius:${R(v)};padding:9px 0;transition:${DR(v)}}
.${v.c}-cats a:hover{${fillHover(v)}}
.${v.c}-close{margin-top:14px;width:100%;border:0;background:none;color:#a99c83;font:inherit;font-size:12px;padding:6px;cursor:pointer}
.${v.c}-close:hover{color:#17191f}`,
  wire: (v) => `var wrap = root.querySelector(".${v.c}"), open = wrap.querySelector(".${v.c}-open");
function shut(){ wrap.classList.remove("open"); open.setAttribute("aria-expanded","false"); }
open.addEventListener("click", function(){
  var on = wrap.classList.toggle("open");
  open.setAttribute("aria-expanded", on);
  if(on){ setTimeout(function(){ var i = wrap.querySelector("input"); if(i) i.focus(); }, 240); }
});
wrap.querySelector(".${v.c}-close").addEventListener("click", shut);`,
  tw: (v) => `<div class="relative flex h-full flex-col overflow-hidden bg-[#fbf6e9]">
  <header class="flex items-center justify-between border-b border-[#e8dcc3] bg-[#fffdf6] px-4 py-3.5">
    <span class="text-sm font-bold">Market</span>
    <button class="grid size-[34px] place-items-center rounded-lg border border-[#e0d3b4] bg-[#fbf6e9] text-[#1d4ed8]">⌕</button>
  </header>
  <div class="flex flex-1 flex-col gap-2.5 p-3.5">
    <div class="h-14 rounded-xl border border-[#e8dcc3] bg-[#fffdf6]"></div>
    <div class="h-9 w-2/3 rounded-xl border border-[#e8dcc3] bg-[#fffdf6]"></div>
  </div>
  <div class="rounded-t-2xl border-t border-[#e8dcc3] bg-[#fffdf6] p-4">
    <div class="mx-auto mb-3 h-1 w-9 rounded bg-[#e2d4b2]"></div>
    <div class="flex items-center gap-2 rounded-xl border border-[#1d4ed8] bg-[#fbf6e9] px-2.5 py-2 text-sm"><span class="text-[#1d4ed8]">⌕</span><input class="w-full bg-transparent text-[13px] outline-none" placeholder="Search products"></div>
    <div class="mt-3 grid grid-cols-2 gap-1.5 text-center text-xs font-semibold">
      <a href="#" class="rounded-lg bg-[#1d4ed8] py-2 text-white no-underline">New</a>
      <a href="#" class="rounded-lg bg-[#1d4ed8] py-2 text-white no-underline">Home</a>
    </div>
  </div>
</div>`
});

/* ===================== BOTTOM BARS ===================== */

F({
  cat: "Bottom bars", slug: "bar-capsule", name: "Floating capsule tab bar", seed: 1, phone: true,
  note: "A detached, frosted capsule that hovers over the content with a dot under the active tab.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-top"><strong>Today</strong><span>3 tasks</span></div>
  <div class="${v.c}-list">
    <div class="${v.c}-item"><i></i><span>Review the release notes</span></div>
    <div class="${v.c}-item"><i></i><span>Call the framer</span></div>
    <div class="${v.c}-item"><i></i><span>Water the fig tree</span></div>
    <div class="${v.c}-item"><i></i><span>Draft the invoice</span></div>
  </div>
  <nav class="${v.c}-bar">
    <button type="button" class="on" aria-label="Home">◉<em>Home</em></button>
    <button type="button" aria-label="Search">⌕<em>Search</em></button>
    <button type="button" aria-label="Add">＋<em>Add</em></button>
    <button type="button" aria-label="Profile">☺<em>You</em></button>
  </nav>
</div>`,
  css: (v) => `.${v.c}{position:relative;height:100%;display:flex;flex-direction:column;background:#fbf6e9;overflow:hidden;font-family:"Inter",system-ui,sans-serif;color:#17191f}
.${v.c}-top{display:flex;align-items:baseline;justify-content:space-between;padding:16px 16px 8px}
.${v.c}-top strong{font-size:16px;letter-spacing:-.02em}
.${v.c}-top span{font-size:11px;color:#a99c83}
.${v.c}-list{flex:1;padding:0 14px;display:flex;flex-direction:column;gap:7px;overflow:hidden}
.${v.c}-item{display:flex;align-items:center;gap:9px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:10px 12px;font-size:12px;color:#4a4438}
.${v.c}-item i{width:14px;height:14px;border-radius:50%;border:1.5px solid var(--accent);flex:none}
.${v.c}-bar{position:absolute;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-around;align-items:center;
  background:rgba(255,253,246,.82);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  border:1px solid rgba(255,255,255,.7);border-radius:${R(v)};padding:6px;box-shadow:0 14px 30px -18px rgba(23,25,31,.6)}
.${v.c}-bar button{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;background:none;font-size:15px;color:#8d8170;cursor:pointer;padding:5px 10px;border-radius:${R(v)};transition:color ${DR(v)},background ${DR(v)}}
.${v.c}-bar button em{font-style:normal;font-size:9px;letter-spacing:.03em}
.${v.c}-bar button:hover{color:var(--accent)}
.${v.c}-bar button.on{color:var(--accent)}
.${v.c}-bar button.on::after{content:"";width:3px;height:3px;border-radius:50%;background:var(--accent);box-shadow:0 0 8px var(--accent-glow)}`,
  wire: (v) => `var bar = root.querySelector(".${v.c}-bar");
bar.querySelectorAll("button").forEach(function(b){
  b.addEventListener("click", function(){
    bar.querySelectorAll("button").forEach(function(x){ x.classList.remove("on"); });
    b.classList.add("on");
  });
});`,
  tw: (v) => `<div class="relative flex h-full flex-col overflow-hidden bg-[#fbf6e9]">
  <div class="flex items-baseline justify-between px-4 pb-2 pt-4"><strong class="text-base">Today</strong><span class="text-[11px] text-[#a99c83]">3 tasks</span></div>
  <div class="flex flex-1 flex-col gap-2 px-3.5 text-xs">
    <div class="flex items-center gap-2 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3 py-2.5"><i class="size-3.5 rounded-full border-[1.5px] border-[#1d4ed8]"></i>Review the release notes</div>
    <div class="flex items-center gap-2 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3 py-2.5"><i class="size-3.5 rounded-full border-[1.5px] border-[#1d4ed8]"></i>Call the framer</div>
  </div>
  <nav class="absolute inset-x-3 bottom-3 flex justify-around rounded-2xl border border-white/70 bg-[#fffdf6]/80 p-1.5 text-[#8d8170] backdrop-blur-xl">
    <button class="flex flex-col items-center gap-0.5 px-2.5 py-1 text-[#1d4ed8]">◉<em class="text-[9px] not-italic">Home</em></button>
    <button class="flex flex-col items-center gap-0.5 px-2.5 py-1">⌕<em class="text-[9px] not-italic">Search</em></button>
    <button class="flex flex-col items-center gap-0.5 px-2.5 py-1">＋<em class="text-[9px] not-italic">Add</em></button>
  </nav>
</div>`
});

F({
  cat: "Bottom bars", slug: "bar-progress", name: "Progress action bar", seed: 2,
  note: "A reading bar pinned to the bottom: scroll progress fills a hairline, actions sit to the right.",
  tall: true,
  html: (v) => `<div class="${v.c}-scroll">
  <article class="${v.c}-doc">
    <h4>How the shelf is built</h4>
    <p>Every piece on this page is a single file of HTML, CSS and — where it earns its place — a dozen lines of vanilla JS. No bundler, no runtime.</p>
    <p>Scroll this panel. The bar at the bottom tracks how far you have read, and the percentage updates as you go.</p>
    <p>The copy buttons hand over exactly the code that is running in the preview beside them, in the colour you currently have selected.</p>
    <p>That last part matters more than it sounds: a component you cannot paste without rewriting its colours is a screenshot, not a component.</p>
  </article>
  <div class="${v.c}">
    <div class="${v.c}-track"><i></i></div>
    <div class="${v.c}-row">
      <span class="${v.c}-pct">0%</span>
      <div class="${v.c}-acts">
        <button type="button">Save</button>
        <button type="button" class="${v.c}-go">Continue</button>
      </div>
    </div>
  </div>
</div>`,
  css: (v) => `.${v.c}-scroll{position:relative;width:100%;height:240px;border-radius:${R(v)};border:1px solid #e8dcc3;background:#fffdf6;overflow-y:auto;font-family:"Inter",system-ui,sans-serif;box-sizing:border-box}
.${v.c}-doc{padding:18px 18px 82px;color:#4a4438}
.${v.c}-doc h4{margin:0 0 8px;font-size:15px;color:#17191f;letter-spacing:-.01em}
.${v.c}-doc p{margin:0 0 10px;font-size:12.5px;line-height:1.62}
.${v.c}{position:sticky;bottom:0;background:rgba(255,253,246,.94);backdrop-filter:blur(8px);border-top:1px solid #e8dcc3;padding:0 14px 10px;margin-top:-72px}
.${v.c}-track{height:2px;background:#efe6d0;margin:0 -14px 8px}
.${v.c}-track i{display:block;height:100%;width:0;background:var(--accent);box-shadow:0 0 10px var(--accent-glow);transition:width .08s linear}
.${v.c}-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.${v.c}-pct{font-family:ui-monospace,monospace;font-size:11px;color:var(--accent-dark);min-width:34px}
.${v.c}-acts{display:flex;gap:6px}
.${v.c}-acts button{border:1px solid #e0d3b4;background:#fffdf6;border-radius:${R(v)};padding:7px 12px;font:inherit;font-size:12px;font-weight:500;color:#4a4438;cursor:pointer;transition:${DR(v)}}
.${v.c}-acts button:hover{border-color:var(--accent);color:var(--accent)}
.${v.c}-go{${fill(v)};border-radius:${R(v)};font-weight:600}
.${v.c}-go:hover{${fillHover(v)}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}-scroll"), fillEl = root.querySelector(".${v.c}-track i"), pct = root.querySelector(".${v.c}-pct");
box.addEventListener("scroll", function(){
  var max = box.scrollHeight - box.clientHeight;
  var p = max > 0 ? Math.min(100, Math.round(box.scrollTop / max * 100)) : 0;
  fillEl.style.width = p + "%";
  pct.textContent = p + "%";
}, { passive: true });`,
  tw: (v) => `<div class="relative h-[240px] w-full overflow-y-auto rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <article class="p-4 pb-20 text-[13px] leading-relaxed text-[#4a4438]">
    <h4 class="mb-2 text-[15px] font-semibold text-[#17191f]">How the shelf is built</h4>
    <p>Every piece is a single file of HTML, CSS and a little vanilla JS.</p>
  </article>
  <div class="sticky bottom-0 border-t border-[#e8dcc3] bg-[#fffdf6]/95 px-3.5 pb-2.5 backdrop-blur">
    <div class="-mx-3.5 mb-2 h-0.5 bg-[#efe6d0]"><i class="block h-full w-0 bg-[#1d4ed8]"></i></div>
    <div class="flex items-center justify-between">
      <span class="font-mono text-[11px] text-[#173f9e]">0%</span>
      <div class="flex gap-1.5 text-xs"><button class="rounded-lg border border-[#e0d3b4] px-3 py-1.5">Save</button><button class="rounded-lg bg-[#1d4ed8] px-3 py-1.5 font-semibold text-white">Continue</button></div>
    </div>
  </div>
</div>`
});

F({
  cat: "Bottom bars", slug: "bar-player", name: "Mini player bar", seed: 3,
  note: "A compact now-playing bar with a scrubbable progress line and working play / skip controls.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-cover"><span>◍</span></div>
  <div class="${v.c}-meta"><strong>Low Tide</strong><span>Harbour Lights · 4:12</span></div>
  <div class="${v.c}-ctrl">
    <button type="button" class="${v.c}-play" aria-label="Play">▶</button>
    <button type="button" aria-label="Next">⏭</button>
  </div>
  <div class="${v.c}-bar"><i></i></div>
</div>`,
  css: (v) => `.${v.c}{position:relative;display:flex;align-items:center;gap:12px;width:100%;max-width:460px;padding:12px 14px 16px;box-sizing:border-box;
  background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};font-family:"Inter",system-ui,sans-serif;box-shadow:0 16px 30px -26px rgba(23,25,31,.6)}
.${v.c}-cover{width:44px;height:44px;border-radius:${v.sh === "pill" ? "50%" : "10px"};flex:none;display:grid;place-items:center;
  background:linear-gradient(140deg,var(--accent),var(--accent-dark));color:var(--accent-ink);font-size:16px}
.${v.c}-meta{display:flex;flex-direction:column;min-width:0;flex:1}
.${v.c}-meta strong{font-size:13px;letter-spacing:-.01em}
.${v.c}-meta span{font-size:11px;color:#8d8170;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-ctrl{display:flex;gap:4px}
.${v.c}-ctrl button{border:1px solid #e0d3b4;background:#fffdf6;color:#4a4438;border-radius:50%;width:30px;height:30px;font-size:11px;cursor:pointer;transition:${DR(v)}}
.${v.c}-ctrl button:hover{border-color:var(--accent);color:var(--accent)}
.${v.c}-play{${fill(v)};border-radius:50%;color:var(--accent-ink)}
.${v.c}-play:hover{${fillHover(v)}}
.${v.c}-bar{position:absolute;left:14px;right:14px;bottom:7px;height:3px;border-radius:2px;background:#efe6d0;overflow:hidden;cursor:pointer}
.${v.c}-bar i{display:block;height:100%;width:32%;border-radius:2px;background:var(--accent);transition:width .25s ${EZ(v)}}
.${v.c}.playing .${v.c}-bar i{animation:${v.c}-grow 18s linear forwards}
@keyframes ${v.c}-grow{from{width:32%}to{width:100%}}`,
  wire: (v) => `var wrap = root.querySelector(".${v.c}"), play = wrap.querySelector(".${v.c}-play"), bar = wrap.querySelector(".${v.c}-bar");
var on = false;
play.addEventListener("click", function(){
  on = !on;
  wrap.classList.toggle("playing", on);
  play.textContent = on ? "❚❚" : "▶";
  if(!on){ var w = getComputedStyle(bar.firstElementChild).width; bar.firstElementChild.style.animation="none"; bar.firstElementChild.style.width=w; }
  else { bar.firstElementChild.style.animation=""; bar.firstElementChild.style.width=""; }
});
bar.addEventListener("click", function(e){
  var r = bar.getBoundingClientRect();
  var p = Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100));
  bar.firstElementChild.style.animation = "none";
  bar.firstElementChild.style.width = p + "%";
});`,
  tw: (v) => `<div class="relative flex w-full max-w-[460px] items-center gap-3 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-3.5 pb-4 pt-3 shadow-xl">
  <div class="grid size-11 place-items-center rounded-xl bg-[linear-gradient(140deg,#1d4ed8,#173f9e)] text-white">◍</div>
  <div class="min-w-0 flex-1"><strong class="block text-[13px]">Low Tide</strong><span class="block truncate text-[11px] text-[#8d8170]">Harbour Lights · 4:12</span></div>
  <button class="grid size-[30px] place-items-center rounded-full bg-[#1d4ed8] text-[11px] text-white">▶</button>
  <div class="absolute inset-x-3.5 bottom-1.5 h-[3px] overflow-hidden rounded bg-[#efe6d0]"><i class="block h-full w-1/3 rounded bg-[#1d4ed8]"></i></div>
</div>`
});

F({
  cat: "Bottom bars", slug: "bar-cart", name: "Sticky cart bar", seed: 4,
  note: "The basket summary that follows the shopper: item count, running total and a checkout button in one row.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-sum"><span class="${v.c}-badge">2</span><div><strong>£84.00</strong><em>Delivery calculated at checkout</em></div></div>
  <button type="button" class="${v.c}-go">Checkout</button>
</div>`,
  css: (v) => `.${v.c}{display:flex;align-items:center;gap:14px;flex-wrap:wrap;width:100%;max-width:470px;box-sizing:border-box;
  background:#17191f;color:#fffdf6;border-radius:${R(v)};padding:12px 14px;font-family:"Inter",system-ui,sans-serif;
  box-shadow:0 20px 40px -28px rgba(0,0,0,.8)}
.${v.c}-sum{display:flex;align-items:center;gap:10px;flex:1;min-width:0}
.${v.c}-badge{width:28px;height:28px;border-radius:${v.sh === "pill" ? "50%" : "8px"};background:var(--accent);color:var(--accent-ink);
  display:grid;place-items:center;font-size:12px;font-weight:700;flex:none}
.${v.c}-sum strong{display:block;font-size:14px;letter-spacing:-.01em}
.${v.c}-sum em{display:block;font-style:normal;font-size:10.5px;color:rgba(255,253,246,.55)}
.${v.c}-go{${fill(v)};border-radius:${R(v)};padding:${P(v)};font:inherit;font-size:${FSZ(v)};font-weight:600;border:0;cursor:pointer;transition:${DR(v)}}
.${v.c}-go:hover{${fillHover(v)}}`,
  tw: (v) => `<div class="flex w-full max-w-[470px] flex-wrap items-center gap-3.5 rounded-2xl bg-[#17191f] px-3.5 py-3 text-[#fffdf6] shadow-2xl">
  <div class="flex flex-1 items-center gap-2.5">
    <span class="grid size-7 place-items-center rounded-lg bg-[#1d4ed8] text-xs font-bold text-white">2</span>
    <div><strong class="block text-sm">£84.00</strong><em class="block text-[10.5px] not-italic text-white/55">Delivery calculated at checkout</em></div>
  </div>
  <button class="rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white">Checkout</button>
</div>`
});

F({
  cat: "Bottom bars", slug: "bar-underline-tabs", name: "Sliding underline tab bar", seed: 5, phone: true,
  note: "Labels only, with a single accent rule that slides between tabs instead of appearing under each one.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head"><span>Inbox</span><span class="${v.c}-count">12</span></div>
  <div class="${v.c}-feed">
    <div class="${v.c}-msg"><b>A</b><span>Standup notes are in the doc</span></div>
    <div class="${v.c}-msg"><b>R</b><span>Can you review the invoice?</span></div>
    <div class="${v.c}-msg"><b>L</b><span>Shipped — tracking inside</span></div>
    <div class="${v.c}-msg"><b>M</b><span>Lunch on Thursday?</span></div>
  </div>
  <div class="${v.c}-tabs">
    <i class="${v.c}-rule"></i>
    <button type="button" class="on">All</button>
    <button type="button">Unread</button>
    <button type="button">Flagged</button>
    <button type="button">Sent</button>
  </div>
</div>`,
  css: (v) => `.${v.c}{position:relative;height:100%;display:flex;flex-direction:column;overflow:hidden;background:#fbf6e9;font-family:"Inter",system-ui,sans-serif;color:#17191f}
.${v.c}-head{display:flex;align-items:baseline;gap:8px;padding:16px 16px 10px;font-size:16px;font-weight:600;letter-spacing:-.02em;border-bottom:1px solid #e8dcc3;background:#fffdf6}
.${v.c}-count{font-size:10.5px;font-weight:600;color:var(--accent-ink);background:var(--accent);border-radius:999px;padding:1px 7px}
.${v.c}-feed{flex:1;overflow:hidden;padding:10px 14px;display:flex;flex-direction:column;gap:7px}
.${v.c}-msg{display:flex;align-items:center;gap:9px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:9px 11px;font-size:12px;color:#4a4438}
.${v.c}-msg b{width:22px;height:22px;border-radius:50%;background:var(--accent-soft);color:var(--accent-dark);display:grid;place-items:center;font-size:10.5px;flex:none}
.${v.c}-tabs{position:relative;display:flex;border-top:1px solid #e8dcc3;background:#fffdf6;padding:0 4px 4px}
.${v.c}-tabs button{flex:1;border:0;background:none;font:inherit;font-size:11.5px;font-weight:500;color:#8d8170;padding:12px 0 11px;cursor:pointer;transition:color ${DR(v)}}
.${v.c}-tabs button:hover{color:#17191f}
.${v.c}-tabs button.on{color:var(--accent);font-weight:600}
.${v.c}-rule{position:absolute;top:0;left:4px;height:2px;width:25%;background:var(--accent);transform:translateX(0);
  box-shadow:0 0 10px var(--accent-glow);transition:transform ${DR(v)} ${EZ(v)};border-radius:2px}`,
  wire: (v) => `var tabs = root.querySelector(".${v.c}-tabs"), rule = tabs.querySelector(".${v.c}-rule");
var btns = [].slice.call(tabs.querySelectorAll("button"));
function pick(i){
  btns.forEach(function(b, n){ b.classList.toggle("on", n === i); });
  var b = btns[i];
  rule.style.width = b.offsetWidth + "px";
  rule.style.transform = "translateX(" + (b.offsetLeft - 4) + "px)";
}
btns.forEach(function(b, i){ b.addEventListener("click", function(){ pick(i); }); });
requestAnimationFrame(function(){ pick(0); });`,
  tw: (v) => `<div class="relative flex h-full flex-col overflow-hidden bg-[#fbf6e9]">
  <div class="flex items-baseline gap-2 border-b border-[#e8dcc3] bg-[#fffdf6] px-4 pb-2.5 pt-4 text-base font-semibold">
    Inbox<span class="rounded-full bg-[#1d4ed8] px-2 py-0.5 text-[10.5px] text-white">12</span>
  </div>
  <div class="flex flex-1 flex-col gap-2 p-3.5 text-xs">
    <div class="rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3 py-2.5">Standup notes are in the doc</div>
    <div class="rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-3 py-2.5">Can you review the invoice?</div>
  </div>
  <div class="flex border-t border-[#e8dcc3] bg-[#fffdf6] px-1 pb-1 text-[11.5px]">
    <button class="flex-1 border-t-2 border-[#1d4ed8] py-3 font-semibold text-[#1d4ed8]">All</button>
    <button class="flex-1 py-3 text-[#8d8170]">Unread</button>
    <button class="flex-1 py-3 text-[#8d8170]">Sent</button>
  </div>
</div>`
});

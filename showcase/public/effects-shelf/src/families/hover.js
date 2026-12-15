import { R, FSZ, EZ, DR, F, spec } from "../core/engine.js";

/* ===================== HOVER EFFECTS ===================== */

F({
  cat: "Hover effects", slug: "hv-teaser", name: "Zoom teaser tile", seed: 1,
  note: "The image pushes in behind a fixed frame while a corner tag slides into view.",
  html: (v) => `<a class="${v.c}" href="#">
  <span class="${v.c}-img"></span>
  <span class="${v.c}-tag">03 · 24</span>
  <span class="${v.c}-label">Coastline</span>
</a>`,
  css: (v) => `.${v.c}{position:relative;display:block;width:100%;max-width:240px;height:170px;border-radius:${R(v)};overflow:hidden;
  border:1px solid #e8dcc3;font-family:"Inter",system-ui,sans-serif;text-decoration:none;isolation:isolate}
.${v.c}-img{position:absolute;inset:0;transition:transform .5s ${EZ(v)},filter .5s;
  background:radial-gradient(circle at 70% 20%,var(--accent-glow),transparent 55%),linear-gradient(150deg,#efe3c6,#d9c9a4)}
.${v.c}-tag{position:absolute;top:10px;right:10px;padding:2px 7px;border-radius:5px;background:rgba(255,253,246,.82);
  font-family:ui-monospace,monospace;font-size:9.5px;color:#4a4438;opacity:0;transform:translateY(-6px);transition:${DR(v)} ${EZ(v)}}
.${v.c}-label{position:absolute;left:12px;bottom:10px;color:#17191f;font-size:13px;font-weight:600;letter-spacing:-.01em;
  transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}:hover .${v.c}-img{transform:scale(1.12);filter:saturate(1.15)}
.${v.c}:hover .${v.c}-tag{opacity:1;transform:none}
.${v.c}:hover .${v.c}-label{transform:translateY(-2px)}`,
  tw: (v) => `<a href="#" class="group relative block h-[170px] w-full max-w-[240px] overflow-hidden rounded-xl border border-[#e8dcc3] no-underline">
  <span class="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(29,78,216,.42),transparent_55%),linear-gradient(150deg,#efe3c6,#d9c9a4)] transition duration-500 group-hover:scale-110"></span>
  <span class="absolute bottom-2.5 left-3 text-[13px] font-semibold text-[#17191f]">Coastline</span>
</a>`
});

F({
  cat: "Hover effects", slug: "hv-underline", name: "Underline link set", seed: 2,
  note: "A vertical stack of links whose underline grows from different edges and a marker dot follows.",
  html: (v) => `<nav class="${v.c}">
  <a href="#"><span>01</span>Editorial design</a>
  <a href="#"><span>02</span>Brand systems</a>
  <a href="#"><span>03</span>Type & lettering</a>
  <a href="#"><span>04</span>Art direction</a>
</nav>`,
  css: (v) => `.${v.c}{display:flex;flex-direction:column;gap:2px;width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)}}
.${v.c} a{position:relative;display:flex;align-items:baseline;gap:10px;padding:8px 2px;color:#4a4438;text-decoration:none;
  border-bottom:1px solid #e8dcc3;transition:color ${DR(v)} ${EZ(v)},padding-left ${DR(v)} ${EZ(v)}}
.${v.c} a span{font-family:ui-monospace,monospace;font-size:9.5px;color:#b3a68c;transition:color ${DR(v)}}
.${v.c} a::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1.5px;background:var(--accent);
  transform:scaleX(0);transform-origin:right;transition:transform ${DR(v)} ${EZ(v)}}
.${v.c} a:hover{color:#17191f;padding-left:8px}
.${v.c} a:hover span{color:var(--accent)}
.${v.c} a:hover::after{transform:scaleX(1);transform-origin:left}`,
  tw: (v) => `<nav class="flex w-full max-w-[300px] flex-col text-sm">
  <a href="#" class="flex gap-2.5 border-b border-[#e8dcc3] py-2 pl-0.5 text-[#4a4438] no-underline transition-all hover:pl-2 hover:text-[#17191f]"><span class="font-mono text-[9.5px] text-[#b3a68c]">01</span>Editorial design</a>
  <a href="#" class="flex gap-2.5 border-b border-[#e8dcc3] py-2 pl-0.5 text-[#4a4438] no-underline transition-all hover:pl-2 hover:text-[#17191f]"><span class="font-mono text-[9.5px] text-[#b3a68c]">02</span>Brand systems</a>
</nav>`
});

F({
  cat: "Hover effects", slug: "hv-skew", name: "Skew rows", seed: 3,
  note: "Rows lean away and pick up the accent on hover, like a contact sheet being flipped.",
  html: (v) => `<div class="${v.c}">
  <a href="#">Index</a><a href="#">Work</a><a href="#">Studio</a>
</div>`,
  css: (v) => `.${v.c}{display:flex;flex-direction:column;gap:1px;width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif}
.${v.c} a{position:relative;display:block;padding:10px 14px;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};
  color:#17191f;text-decoration:none;font-size:${FSZ(v)};font-weight:600;letter-spacing:-.01em;
  transform-origin:left center;transition:transform ${DR(v)} ${EZ(v)},background ${DR(v)},color ${DR(v)},border-color ${DR(v)}}
.${v.c} a:hover{transform:skewX(-6deg) translateX(6px);background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}
.${v.c} a:hover+ a{transform:skewX(-3deg) translateX(3px)}
.${v.c} a:hover{box-shadow:0 10px 22px -16px var(--accent-glow)}`,
  tw: (v) => `<div class="flex w-full max-w-[320px] flex-col gap-px">
  <a href="#" class="rounded-lg border border-[#e8dcc3] bg-[#fffdf6] px-3.5 py-2.5 text-sm font-semibold text-[#17191f] no-underline transition hover:-skew-x-6 hover:translate-x-1.5 hover:bg-[#1d4ed8] hover:text-white">Index</a>
  <a href="#" class="rounded-lg border border-[#e8dcc3] bg-[#fffdf6] px-3.5 py-2.5 text-sm font-semibold text-[#17191f] no-underline transition hover:-skew-x-6 hover:translate-x-1.5 hover:bg-[#1d4ed8] hover:text-white">Work</a>
</div>`
});

F({
  cat: "Hover effects", slug: "hv-curtain", name: "Curtain reveal", seed: 4,
  note: "Two panels part from the middle on hover, uncovering the second image underneath.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-under"></span>
  <span class="${v.c}-half ${v.c}-l"></span>
  <span class="${v.c}-half ${v.c}-r"></span>
  <span class="${v.c}-txt">Before / after</span>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:320px;height:180px;border-radius:${R(v)};overflow:hidden;border:1px solid #e8dcc3;cursor:pointer}
.${v.c}-under{position:absolute;inset:0;background:radial-gradient(circle at 60% 40%,var(--accent-glow),transparent 55%),linear-gradient(160deg,#2b3140,#0b0f16)}
.${v.c}-half{position:absolute;top:0;bottom:0;width:50.5%;background:linear-gradient(160deg,#efe3c6,#d7c6a1);transition:transform .55s ${EZ(v)}}
.${v.c}-l{left:0;transform-origin:left}
.${v.c}-r{right:0;transform-origin:right}
.${v.c}:hover .${v.c}-l{transform:translateX(-100%)}
.${v.c}:hover .${v.c}-r{transform:translateX(100%)}
.${v.c}-txt{position:absolute;left:12px;bottom:10px;font-family:"Inter",system-ui,sans-serif;font-size:11px;font-weight:600;
  letter-spacing:.06em;text-transform:uppercase;color:#8a7d64;transition:color ${DR(v)}}
.${v.c}:hover .${v.c}-txt{color:#fffdf6}`,
  tw: (v) => `<div class="group relative h-[180px] w-full max-w-[320px] overflow-hidden rounded-xl border border-[#e8dcc3]">
  <span class="absolute inset-0 bg-[linear-gradient(160deg,#2b3140,#0b0f16)]"></span>
  <span class="absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(160deg,#efe3c6,#d7c6a1)] transition-transform duration-500 group-hover:-translate-x-full"></span>
  <span class="absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(160deg,#efe3c6,#d7c6a1)] transition-transform duration-500 group-hover:translate-x-full"></span>
</div>`
});

F({
  cat: "Hover effects", slug: "hv-focus-grid", name: "Desaturate-the-rest grid", seed: 5,
  note: "Hover one tile and every sibling drops to grey — pure CSS, using :has() on the grid.",
  html: (v) => `<div class="${v.c}">
  <span></span><span></span><span></span><span></span><span></span><span></span>
</div>`,
  css: (v) => `.${v.c}{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;max-width:250px}
.${v.c} span{display:block;aspect-ratio:1;border-radius:${R(v)};cursor:pointer;
  transition:filter ${DR(v)} ${EZ(v)},transform ${DR(v)} ${EZ(v)},opacity ${DR(v)}}
.${v.c} span:nth-child(1){background:linear-gradient(140deg,var(--accent),var(--accent-dark))}
.${v.c} span:nth-child(2){background:linear-gradient(140deg,#d9c9a4,#b8a37a)}
.${v.c} span:nth-child(3){background:linear-gradient(140deg,#2b3140,#0b0f16)}
.${v.c} span:nth-child(4){background:linear-gradient(140deg,#f0b7a4,#d98a72)}
.${v.c} span:nth-child(5){background:linear-gradient(140deg,#a9c0b6,#7b9a8c)}
.${v.c} span:nth-child(6){background:linear-gradient(140deg,#c9b6d8,#a086bd)}
.${v.c}:has(span:hover) span{filter:grayscale(1) opacity(.45)}
.${v.c} span:hover{filter:none;transform:scale(1.06);box-shadow:0 10px 20px -14px rgba(23,25,31,.8)}`,
  tw: (v) => `<div class="grid w-full max-w-[250px] grid-cols-3 gap-1.5 [&:has(span:hover)>span]:grayscale [&:has(span:hover)>span]:opacity-45 [&>span:hover]:grayscale-0 [&>span:hover]:opacity-100">
  <span class="aspect-square rounded-lg bg-[linear-gradient(140deg,#1d4ed8,#173f9e)]"></span>
  <span class="aspect-square rounded-lg bg-[linear-gradient(140deg,#d9c9a4,#b8a37a)]"></span>
  <span class="aspect-square rounded-lg bg-[linear-gradient(140deg,#2b3140,#0b0f16)]"></span>
  <span class="aspect-square rounded-lg bg-[linear-gradient(140deg,#f0b7a4,#d98a72)]"></span>
  <span class="aspect-square rounded-lg bg-[linear-gradient(140deg,#a9c0b6,#7b9a8c)]"></span>
  <span class="aspect-square rounded-lg bg-[linear-gradient(140deg,#c9b6d8,#a086bd)]"></span>
</div>`
});

F({
  cat: "Hover effects", slug: "hv-trace", name: "Traced border", seed: 6,
  note: "Four hairlines run around the box in sequence when the cursor arrives.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-t"></span><span class="${v.c}-r"></span><span class="${v.c}-b"></span><span class="${v.c}-l"></span>
  <strong>Trace</strong><em>hover the panel</em>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:300px;height:130px;border-radius:${R(v)};border:1px solid #e8dcc3;
  background:#fffdf6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;
  font-family:"Inter",system-ui,sans-serif;overflow:hidden}
.${v.c} strong{font-size:14px;letter-spacing:-.01em;color:#17191f}
.${v.c} em{font-style:normal;font-size:11px;color:#a99c83}
.${v.c} span{position:absolute;background:var(--accent);box-shadow:0 0 8px var(--accent-glow)}
.${v.c}-t{top:0;left:0;height:1.5px;width:0;transition:width .22s linear}
.${v.c}-r{top:0;right:0;width:1.5px;height:0;transition:height .22s linear .22s}
.${v.c}-b{bottom:0;right:0;height:1.5px;width:0;transition:width .22s linear .44s}
.${v.c}-l{bottom:0;left:0;width:1.5px;height:0;transition:height .22s linear .66s}
.${v.c}:hover .${v.c}-t{width:100%}
.${v.c}:hover .${v.c}-r{height:100%}
.${v.c}:hover .${v.c}-b{width:100%}
.${v.c}:hover .${v.c}-l{height:100%}
.${v.c}:hover{border-color:var(--accent-soft)}`,
  tw: (v) => `<div class="relative flex h-[130px] w-full max-w-[300px] flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border border-[#e8dcc3] bg-[#fffdf6]">
  <strong class="text-sm">Trace</strong><em class="text-[11px] not-italic text-[#a99c83]">hover the panel</em>
</div>`
});

F({
  cat: "Hover effects", slug: "hv-split-reveal", name: "Split image reveal", seed: 7,
  note: "A solid block splits into three strips that shrink away to reveal the image underneath.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-art"></span>
  <i class="${v.c}-s" style="--d:0"></i><i class="${v.c}-s" style="--d:1"></i><i class="${v.c}-s" style="--d:2"></i>
  <b>Reveal</b>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:320px;height:170px;border-radius:${R(v)};overflow:hidden;border:1px solid #e8dcc3}
.${v.c}-art{position:absolute;inset:0;background:
  radial-gradient(circle at 30% 70%,var(--accent-glow),transparent 60%),
  linear-gradient(140deg,#efe3c6,#17191f 120%)}
.${v.c}-s{position:absolute;top:0;bottom:0;width:calc(100% / 3);background:#f6eeda;
  transform:scaleY(1);transform-origin:top;transition:transform .5s ${EZ(v)} calc(var(--d) * 90ms)}
.${v.c}-s:nth-of-type(2){left:0}
.${v.c}-s:nth-of-type(3){left:calc(100% / 3)}
.${v.c}-s:nth-of-type(4){left:calc(200% / 3)}
.${v.c}:hover .${v.c}-s{transform:scaleY(0)}
.${v.c} b{position:absolute;right:12px;bottom:10px;font-family:"Inter",system-ui,sans-serif;font-size:11px;font-weight:600;
  letter-spacing:.08em;text-transform:uppercase;color:#fffdf6;opacity:0;transition:opacity .3s .3s}
.${v.c}:hover b{opacity:1}`,
  tw: (v) => `<div class="group relative h-[170px] w-full max-w-[320px] overflow-hidden rounded-xl border border-[#e8dcc3]">
  <span class="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(29,78,216,.42),transparent_60%),linear-gradient(140deg,#efe3c6,#17191f_120%)]"></span>
  <i class="absolute inset-y-0 left-0 w-1/3 origin-top bg-[#f6eeda] transition-transform duration-500 group-hover:scale-y-0"></i>
  <i class="absolute inset-y-0 left-1/3 w-1/3 origin-top bg-[#f6eeda] transition-transform delay-75 duration-500 group-hover:scale-y-0"></i>
  <i class="absolute inset-y-0 left-2/3 w-1/3 origin-top bg-[#f6eeda] transition-transform delay-150 duration-500 group-hover:scale-y-0"></i>
</div>`
});

F({
  cat: "Hover effects", slug: "hv-spread", name: "Spreading card stack", seed: 8,
  note: "A tidy stack of cards fans out into a row the moment you hover the group.",
  html: (v) => `<div class="${v.c}">
  <article><em>Board</em><strong>Review</strong><span>3 open</span></article>
  <article><em>Research</em><strong>Interviews</strong><span>12 notes</span></article>
  <article><em>Build</em><strong>Components</strong><span>48 done</span></article>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:340px;height:170px;display:flex;align-items:center;justify-content:center;
  font-family:"Inter",system-ui,sans-serif}
.${v.c} article{position:absolute;width:112px;height:140px;padding:11px;border-radius:${R(v)};background:#fffdf6;border:1px solid #e8dcc3;
  display:flex;flex-direction:column;gap:3px;box-shadow:0 12px 24px -20px rgba(23,25,31,.6);
  transition:transform ${DR(v)} ${EZ(v)}}
.${v.c} article:nth-child(1){transform:translateX(-30px) rotate(-7deg)}
.${v.c} article:nth-child(2){transform:translateX(0) rotate(0deg);z-index:2}
.${v.c} article:nth-child(3){transform:translateX(30px) rotate(7deg)}
.${v.c}:hover article:nth-child(1){transform:translateX(-106px) rotate(-4deg)}
.${v.c}:hover article:nth-child(3){transform:translateX(106px) rotate(4deg)}
.${v.c} em{font-style:normal;font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.${v.c} strong{font-size:13px;letter-spacing:-.01em}
.${v.c} span{font-size:10.5px;color:#a99c83;margin-top:auto}
.${v.c} article:nth-child(2){border-color:var(--accent)}`,
  tw: (v) => `<div class="group relative flex h-[170px] w-full max-w-[340px] items-center justify-center">
  <article class="absolute h-[140px] w-28 -translate-x-[106px] -rotate-6 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-3 text-xs transition-transform duration-300 group-hover:-translate-x-24">Board</article>
  <article class="absolute z-10 h-[140px] w-28 rounded-xl border border-[#1d4ed8] bg-[#fffdf6] p-3 text-xs">Research</article>
  <article class="absolute h-[140px] w-28 translate-x-[106px] rotate-6 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-3 text-xs transition-transform duration-300 group-hover:translate-x-24">Build</article>
</div>`
});

F({
  cat: "Hover effects", slug: "hv-expand-row", name: "Expand-on-hover rows", seed: 9,
  note: "Only the hovered row opens to show its detail; the numbers stay aligned in a fixed column.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-row"><span>01</span><div><strong>Discovery</strong><p>Four interviews, one audit, a short brief.</p></div><i>+</i></div>
  <div class="${v.c}-row"><span>02</span><div><strong>Design</strong><p>Two directions, one chosen, built to spec.</p></div><i>+</i></div>
  <div class="${v.c}-row"><span>03</span><div><strong>Handover</strong><p>Tokens, components and a walkthrough.</p></div><i>+</i></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif;border-top:1px solid #e8dcc3}
.${v.c}-row{display:flex;gap:12px;align-items:flex-start;padding:10px 4px;border-bottom:1px solid #e8dcc3;
  transition:background ${DR(v)},padding-left ${DR(v)} ${EZ(v)};cursor:pointer}
.${v.c}-row>span{font-family:ui-monospace,monospace;font-size:10px;color:#b3a68c;padding-top:3px;width:18px;flex:none}
.${v.c}-row>div{flex:1;min-width:0}
.${v.c}-row strong{display:block;font-size:${FSZ(v)};letter-spacing:-.01em;color:#17191f}
.${v.c}-row p{margin:0;max-height:0;overflow:hidden;opacity:0;font-size:11.5px;line-height:1.5;color:#6b6355;
  transition:max-height ${DR(v)} ${EZ(v)},opacity ${DR(v)} ${EZ(v)},margin ${DR(v)}}
.${v.c}-row i{font-style:normal;font-size:14px;color:var(--accent);transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-row:hover{background:#fffdf6;padding-left:8px}
.${v.c}-row:hover p{max-height:44px;opacity:1;margin-top:3px}
.${v.c}-row:hover i{transform:rotate(45deg)}`,
  tw: (v) => `<div class="group/rows w-full max-w-[330px] border-t border-[#e8dcc3] text-sm">
  <div class="flex items-start gap-3 border-b border-[#e8dcc3] py-2.5 transition-all hover:bg-[#fffdf6] hover:pl-2">
    <span class="font-mono text-[10px] text-[#b3a68c]">01</span>
    <div><strong class="block">Discovery</strong><p class="mt-0 max-h-0 overflow-hidden text-[11.5px] text-[#6b6355] opacity-0 transition-all duration-300 hover:mt-1 hover:max-h-12 hover:opacity-100">Four interviews, one audit.</p></div>
  </div>
</div>`
});

/* ===================== CURSOR & TRAILS ===================== */

F({
  cat: "Cursor & Trails", slug: "cur-comet", name: "Comet trail canvas", seed: 1,
  note: "A ribbon of shrinking dots follows the pointer and fades to nothing behind it. Move across the panel.",
  html: (v) => `<div class="${v.c}">
  <canvas class="${v.c}-cv"></canvas>
  <span class="${v.c}-hint">move your cursor</span>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:200px;border-radius:${R(v)};overflow:hidden;border:1px solid #232a36;
  background:radial-gradient(circle at 50% 120%,rgba(255,255,255,.06),transparent 60%),#0b0f16;cursor:crosshair;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.${v.c}-hint{position:absolute;left:12px;bottom:10px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.35);pointer-events:none}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), cv = box.querySelector("canvas"), ctx = cv.getContext("2d");
var pts = [], raf = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
function size(){ cv.width = box.clientWidth * dpr; cv.height = box.clientHeight * dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
size();
function accent(){ return getComputedStyle(root).getPropertyValue("--accent").trim() || getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#1d4ed8"; }
function readSpd(){ var s = parseFloat(getComputedStyle(root).getPropertyValue("--speed-factor")); return isFinite(s) && s > 0 ? s : 1; }
function readGlow(){ var g = parseFloat(getComputedStyle(root).getPropertyValue("--glow-factor")); return isFinite(g) ? Math.max(0.15, Math.min(1.6, g)) : 1; }
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  pts.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
  if(pts.length > 42) pts.shift();
});
function frame(){
  if(!box.isConnected){ cancelAnimationFrame(raf); return; }
  raf = requestAnimationFrame(frame);
  var now = performance.now(), ttl = 900 / readSpd(), gf = readGlow();
  pts = pts.filter(function(p){ return now - p.t < ttl; });
  ctx.clearRect(0, 0, box.clientWidth, box.clientHeight);
  var col = accent();
  for(var i = 0; i < pts.length; i++){
    var p = pts[i], k = i / pts.length;
    var r = 1 + k * 5;
    ctx.globalAlpha = Math.min(1, k * .85 * gf);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
frame();`,
  tw: (v) => `<div class="relative h-[200px] w-full overflow-hidden rounded-xl border border-[#232a36] bg-[#0b0f16]">
  <canvas class="block h-full w-full"></canvas>
  <span class="absolute bottom-2.5 left-3 text-[10px] uppercase tracking-[0.12em] text-white/35">move your cursor</span>
</div>`
});

F({
  cat: "Cursor & Trails", slug: "cur-dot", name: "Dot follower", seed: 2,
  note: "A single dot trails the pointer with a little lag and swells when it sits still.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-dot"></span>
  <div class="${v.c}-grid"><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <span class="${v.c}-hint">dot follower</span>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:190px;border-radius:${R(v)};overflow:hidden;border:1px solid #e8dcc3;
  background:#fffdf6;cursor:none;font-family:"Inter",system-ui,sans-serif}
.${v.c}-dot{position:absolute;left:0;top:0;width:14px;height:14px;border-radius:50%;background:var(--accent);
  box-shadow:0 0 0 6px var(--accent-soft);pointer-events:none;transform:translate(-50%,-50%);
  transition:width .2s,height .2s,box-shadow .2s}
.${v.c}.still .${v.c}-dot{width:22px;height:22px;box-shadow:0 0 0 10px var(--accent-soft)}
.${v.c}-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;position:absolute;inset:0;opacity:.5}
.${v.c}-grid i{background:#f6eeda}
.${v.c}-hint{position:absolute;left:12px;bottom:9px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#b3a68c}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), dot = box.querySelector(".${v.c}-dot");
var x = 60, y = 60, tx = 60, ty = 60, raf = 0, idle = 0;
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  tx = e.clientX - r.left; ty = e.clientY - r.top;
  box.classList.remove("still"); clearTimeout(idle);
  idle = setTimeout(function(){ box.classList.add("still"); }, 600);
});
function frame(){
  raf = requestAnimationFrame(frame);
  if(!box.isConnected){ cancelAnimationFrame(raf); return; }
  x += (tx - x) * .18; y += (ty - y) * .18;
  dot.style.transform = "translate(" + x + "px," + y + "px) translate(-50%,-50%)";
}
frame();`,
  tw: (v) => `<div class="relative h-[190px] w-full cursor-none overflow-hidden rounded-xl border border-[#e8dcc3] bg-[#fffdf6]">
  <span class="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1d4ed8] shadow-[0_0_0_6px_#e6ebfb]"></span>
</div>`
});

F({
  cat: "Cursor & Trails", slug: "cur-reticle", name: "Ring reticle", seed: 3,
  note: "A hollow ring lags behind the pointer and snaps tight around anything marked as a target.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-ring"></span>
  <div class="${v.c}-row"><a href="#" class="${v.c}-target">Projects</a><a href="#" class="${v.c}-target">Studio</a><a href="#" class="${v.c}-target">Contact</a></div>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:180px;border-radius:${R(v)};border:1px solid #232a36;overflow:hidden;
  background:radial-gradient(circle at 50% 0%,rgba(255,255,255,.07),transparent 55%),#0b0f16;cursor:none;
  display:flex;align-items:center;justify-content:center;font-family:"Inter",system-ui,sans-serif}
.${v.c}-ring{position:absolute;left:0;top:0;width:34px;height:34px;border-radius:50%;border:1px solid var(--accent);
  pointer-events:none;transform:translate(-50%,-50%);transition:width .2s ${EZ(v)},height .2s ${EZ(v)},background .2s,border-color .2s;
  box-shadow:0 0 14px var(--accent-glow) inset}
.${v.c}.on .${v.c}-ring{width:56px;height:56px;background:var(--accent-glow);border-color:var(--accent)}
.${v.c}-row{display:flex;gap:16px;position:relative}
.${v.c}-row a{color:#cfd6e4;text-decoration:none;font-size:13px;padding:6px 2px}
.${v.c}-hint{position:absolute;left:12px;bottom:9px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.3)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), ring = box.querySelector(".${v.c}-ring");
var x = 90, y = 90, tx = 90, ty = 90, raf = 0;
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  tx = e.clientX - r.left; ty = e.clientY - r.top;
});
box.querySelectorAll(".${v.c}-target").forEach(function(a){
  a.addEventListener("mouseenter", function(){ box.classList.add("on"); });
  a.addEventListener("mouseleave", function(){ box.classList.remove("on"); });
});
function frame(){
  raf = requestAnimationFrame(frame);
  if(!box.isConnected){ cancelAnimationFrame(raf); return; }
  x += (tx - x) * .14; y += (ty - y) * .14;
  ring.style.transform = "translate(" + x + "px," + y + "px) translate(-50%,-50%)";
}
frame();`,
  tw: (v) => `<div class="relative flex h-[180px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#232a36] bg-[#0b0f16]">
  <div class="flex gap-4 text-[13px] text-[#cfd6e4]"><a href="#" class="no-underline">Projects</a><a href="#" class="no-underline">Studio</a></div>
</div>`
});

F({
  cat: "Cursor & Trails", slug: "cur-crosshair", name: "Coordinate crosshair", seed: 4,
  note: "A full-width crosshair with a live x/y readout, the way a design tool draws a cursor.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-v"></span><span class="${v.c}-h"></span>
  <span class="${v.c}-read">x 0 · y 0</span>
  <div class="${v.c}-art"></div>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:190px;border-radius:${R(v)};border:1px solid #e8dcc3;overflow:hidden;
  background:#fbf6e9;cursor:crosshair;font-family:ui-monospace,monospace}
.${v.c}-v,.${v.c}-h{position:absolute;background:var(--accent);opacity:.42;pointer-events:none}
.${v.c}-v{top:0;bottom:0;width:1px;left:-10px}
.${v.c}-h{left:0;right:0;height:1px;top:-10px}
.${v.c}-read{position:absolute;left:10px;top:9px;font-size:10px;color:var(--accent-dark);background:rgba(255,253,246,.85);
  padding:2px 6px;border-radius:4px;border:1px solid #e8dcc3;pointer-events:none}
.${v.c}-art{position:absolute;left:50%;top:50%;width:110px;height:70px;transform:translate(-50%,-50%);
  border:1px dashed #d5c69e;border-radius:8px;background:
   repeating-linear-gradient(45deg,#f6eeda,#f6eeda 8px,#f1e7cb 8px,#f1e7cb 16px)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), vline = box.querySelector(".${v.c}-v"), hline = box.querySelector(".${v.c}-h"), read = box.querySelector(".${v.c}-read");
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  var x = Math.round(e.clientX - r.left), y = Math.round(e.clientY - r.top);
  vline.style.left = x + "px"; hline.style.top = y + "px";
  read.textContent = "x " + x + " · y " + y;
});
box.addEventListener("mouseleave", function(){
  vline.style.left = "-10px"; hline.style.top = "-10px"; read.textContent = "x 0 · y 0";
});`,
  tw: (v) => `<div class="relative h-[190px] w-full cursor-crosshair overflow-hidden rounded-xl border border-[#e8dcc3] bg-[#fbf6e9]">
  <span class="absolute inset-y-0 left-1/2 w-px bg-[#1d4ed8]/40"></span>
  <span class="absolute inset-x-0 top-1/2 h-px bg-[#1d4ed8]/40"></span>
</div>`
});

F({
  cat: "Cursor & Trails", slug: "cur-sparkle", name: "Sparkle trail", seed: 5,
  note: "Every few pixels of movement drops a star that spins and fades — DOM only, no canvas.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-hint">sparkle trail</span>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:180px;border-radius:${R(v)};border:1px solid #232a36;overflow:hidden;
  background:radial-gradient(circle at 50% 110%,rgba(255,255,255,.08),transparent 60%),#0b0f16;cursor:crosshair;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-hint{position:absolute;left:12px;bottom:9px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.3)}
.${v.c}-sp{position:absolute;pointer-events:none;color:var(--accent);font-size:12px;line-height:1;
  animation:${v.c}-pop .9s ease-out forwards;text-shadow:0 0 8px var(--accent-glow)}
@keyframes ${v.c}-pop{
  0%{opacity:1;transform:translate(-50%,-50%) scale(.4) rotate(0deg)}
  100%{opacity:0;transform:translate(-50%,-50%) scale(1.3) rotate(140deg)}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var px = 0, py = 0, marks = ["✦","✧","✸","·"];
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  var x = e.clientX - r.left, y = e.clientY - r.top;
  if(Math.abs(x - px) + Math.abs(y - py) < 22) return;
  px = x; py = y;
  var s = document.createElement("span");
  s.className = "${v.c}-sp";
  s.textContent = marks[Math.floor(Math.random() * marks.length)];
  s.style.left = x + "px"; s.style.top = y + "px";
  s.style.fontSize = (8 + Math.random() * 10).toFixed(1) + "px";
  box.appendChild(s);
  setTimeout(function(){ s.remove(); }, 950);
});`,
  tw: (v) => `<div class="relative h-[180px] w-full overflow-hidden rounded-xl border border-[#232a36] bg-[#0b0f16]">
  <span class="absolute bottom-2.5 left-3 text-[10px] uppercase tracking-[0.12em] text-white/30">sparkle trail</span>
</div>`
});

F({
  cat: "Cursor & Trails", slug: "cur-orb", name: "Glow orb cursor", seed: 6,
  note: "A wide, soft orb of accent light drifts under the pointer, lighting whatever it passes over.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-orb"></span>
  <div class="${v.c}-copy"><strong>Light follows</strong><span>The orb reads the accent colour.</span></div>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:190px;border-radius:${R(v)};border:1px solid #232a36;overflow:hidden;
  background:#0b0f16;cursor:crosshair;font-family:"Inter",system-ui,sans-serif;isolation:isolate}
.${v.c}-orb{position:absolute;left:0;top:0;width:220px;height:220px;border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,var(--accent-glow),transparent 68%);
  transform:translate(-50%,-50%);opacity:0;transition:opacity .3s;filter:blur(6px)}
.${v.c}.in .${v.c}-orb{opacity:1}
.${v.c}-copy{position:absolute;left:16px;bottom:14px;display:flex;flex-direction:column;gap:3px;pointer-events:none}
.${v.c}-copy strong{font-size:14px;color:#fffdf6;letter-spacing:-.01em}
.${v.c}-copy span{font-size:11px;color:rgba(255,253,246,.45)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), orb = box.querySelector(".${v.c}-orb");
box.addEventListener("mouseenter", function(){ box.classList.add("in"); });
box.addEventListener("mouseleave", function(){ box.classList.remove("in"); });
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  orb.style.left = (e.clientX - r.left) + "px";
  orb.style.top = (e.clientY - r.top) + "px";
});`,
  tw: (v) => `<div class="relative h-[190px] w-full overflow-hidden rounded-xl border border-[#232a36] bg-[#0b0f16]">
  <span class="absolute left-1/2 top-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(29,78,216,.42),transparent_68%)] blur-md"></span>
  <div class="absolute bottom-3.5 left-4 text-sm text-[#fffdf6]">Light follows</div>
</div>`
});

F({
  cat: "Cursor & Trails", slug: "cur-magnet", name: "Magnetic badge", seed: 7,
  note: "The badge is dragged toward the pointer by a spring and escapes back to centre when you leave.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-badge"><span>⌖</span><em>drag me</em></div>
</div>`,
  css: (v) => `.${v.c}{position:relative;display:grid;place-items:center;width:100%;height:180px;border-radius:${R(v)};border:1px solid #e8dcc3;
  background:radial-gradient(circle at 50% 50%,#fffdf6,#f6eeda);overflow:hidden;font-family:"Inter",system-ui,sans-serif}
.${v.c}-badge{width:74px;height:74px;border-radius:50%;background:var(--accent);color:var(--accent-ink);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;
  box-shadow:0 14px 30px -16px var(--accent-glow);transition:transform .45s ${EZ(v)};will-change:transform}
.${v.c}-badge span{font-size:20px;line-height:1}
.${v.c}-badge em{font-style:normal;font-size:8.5px;letter-spacing:.06em;text-transform:uppercase;opacity:.8}
.${v.c}-ring{position:absolute;width:120px;height:120px;border-radius:50%;border:1px dashed #d5c69e}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), badge = box.querySelector(".${v.c}-badge");
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  var dx = (e.clientX - r.left - r.width / 2) * .28;
  var dy = (e.clientY - r.top - r.height / 2) * .28;
  badge.style.transform = "translate(" + dx + "px," + dy + "px)";
  badge.style.transition = "transform .08s linear";
});
box.addEventListener("mouseleave", function(){
  badge.style.transition = "";
  badge.style.transform = "";
});`,
  tw: (v) => `<div class="grid h-[180px] w-full place-items-center rounded-xl border border-[#e8dcc3] bg-[radial-gradient(circle_at_50%_50%,#fffdf6,#f6eeda)]">
  <div class="flex size-[74px] flex-col items-center justify-center rounded-full bg-[#1d4ed8] text-white shadow-[0_14px_30px_-16px_rgba(29,78,216,.6)]">
    <span class="text-xl leading-none">⌖</span><em class="text-[8.5px] not-italic uppercase tracking-widest opacity-80">drag</em>
  </div>
</div>`
});

F({
  cat: "Cursor & Trails", slug: "cur-ripple", name: "Click ripple field", seed: 8,
  note: "Click anywhere in the panel and a ring expands from that point, over the top of everything.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-hint">click anywhere</span>
  <div class="${v.c}-dots"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:180px;border-radius:${R(v)};border:1px solid #e8dcc3;overflow:hidden;
  background:#fffdf6;cursor:pointer;font-family:"Inter",system-ui,sans-serif}
.${v.c}-dots{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);place-items:center;opacity:.5}
.${v.c}-dots i{width:6px;height:6px;border-radius:50%;background:#d9c9a4}
.${v.c}-hint{position:absolute;left:12px;bottom:9px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#b3a68c;z-index:2}
.${v.c}-ring{position:absolute;border-radius:50%;border:2px solid var(--accent);pointer-events:none;
  transform:translate(-50%,-50%);animation:${v.c}-out .8s ease-out forwards}
@keyframes ${v.c}-out{from{width:0;height:0;opacity:.9}to{width:220px;height:220px;opacity:0}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("click", function(e){
  var r = box.getBoundingClientRect();
  var ring = document.createElement("span");
  ring.className = "${v.c}-ring";
  ring.style.left = (e.clientX - r.left) + "px";
  ring.style.top = (e.clientY - r.top) + "px";
  box.appendChild(ring);
  setTimeout(function(){ ring.remove(); }, 850);
});`,
  tw: (v) => `<div class="relative h-[180px] w-full overflow-hidden rounded-xl border border-[#e8dcc3] bg-[#fffdf6]">
  <span class="absolute bottom-2.5 left-3 text-[10px] uppercase tracking-[0.12em] text-[#b3a68c]">click anywhere</span>
</div>`
});

/* ====================================================================
   Hover archetypes, round two — underline sweep, image zoom, row
   highlight and a pointer-following label.
   ==================================================================== */

F({
  cat: "Hover effects", slug: "hv-link", name: "Link underline sweep", seed: 221,
  note: "Three inline links whose underline sweeps in from the left and out to the right.",
  html: (v) => `<div class="${v.c}">
  <a href="#">Documentation</a>
  <a href="#">Changelog</a>
  <a href="#">Pricing</a>
  <p class="${v.c}-note">Two pseudo-elements, one sweep.</p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;padding:18px;border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif;display:flex;flex-direction:column;gap:9px}
.${v.c} a{position:relative;display:inline-block;align-self:flex-start;font-size:${FSZ(v)};font-weight:700;color:#17191f;
  text-decoration:none;padding-bottom:2px}
.${v.c} a::after{content:"";position:absolute;left:0;bottom:0;width:100%;height:1.5px;background:var(--accent);
  transform:scaleX(0);transform-origin:right center;transition:transform .28s ${EZ(v)}}
.${v.c} a:hover{color:var(--accent-dark)}
.${v.c} a:hover::after{transform:scaleX(1);transform-origin:left center}
.${v.c}-note{margin:4px 0 0;font-size:10.5px;color:#6b6355}`,
  tw: (v) => `<div class="relative flex w-full max-w-[340px] flex-col gap-2.5 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4">
  <a class="w-fit border-b border-transparent pb-0.5 text-[13.5px] font-bold text-[#17191f] hover:border-[#1d4ed8] hover:text-[#0b1220]" href="#">Documentation</a>
  <a class="w-fit border-b border-transparent pb-0.5 text-[13.5px] font-bold text-[#17191f] hover:border-[#1d4ed8]" href="#">Changelog</a>
  <a class="w-fit border-b border-transparent pb-0.5 text-[13.5px] font-bold text-[#17191f] hover:border-[#1d4ed8]" href="#">Pricing</a>
</div>`
});

F({
  cat: "Hover effects", slug: "hv-zoom", name: "Image zoom tile", seed: 222,
  note: "A capped image zooms inside its frame while a caption slides up from the floor.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-img"></i>
  <div class="${v.c}-cap"><b>Aurora build</b><span>View project →</span></div>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:340px;aspect-ratio:4/3;overflow:hidden;border:1px solid #e8dcc3;
  border-radius:${R(v)};font-family:"Inter",system-ui,sans-serif}
.${v.c}-img{position:absolute;inset:0;background:
  radial-gradient(circle at 35% 30%,var(--accent),transparent 58%),
  radial-gradient(circle at 70% 72%,var(--accent-dark),transparent 60%),#101623;
  transition:transform .6s ${EZ(v)}}
.${v.c}:hover .${v.c}-img{transform:scale(1.08)}
.${v.c}-cap{position:absolute;left:0;right:0;bottom:0;padding:12px;display:flex;justify-content:space-between;align-items:center;
  background:linear-gradient(to top,rgba(11,15,22,.9),transparent);transform:translateY(100%);transition:transform .36s ${EZ(v)}}
.${v.c}:hover .${v.c}-cap{transform:none}
.${v.c}-cap b{font-size:12px;font-weight:700;color:#fffdf6}
.${v.c}-cap span{font-size:10px;color:rgba(255,253,246,.7)}`,
  tw: (v) => `<div class="group relative aspect-[4/3] w-full max-w-[340px] overflow-hidden rounded-2xl border border-[#e8dcc3]">
  <div class="absolute inset-0 bg-gradient-to-br from-[#1d4ed8] via-[#101623] to-[#0b1220] transition-transform duration-700 group-hover:scale-110"></div>
  <div class="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#0b0f16]/90 to-transparent p-3"><b class="text-[12px] text-[#fffdf6]">Aurora build</b><span class="text-[10px] text-[#fffdf6]/70">View project →</span></div>
</div>`
});

F({
  cat: "Hover effects", slug: "hv-row", name: "Table row highlight", seed: 223,
  note: "Rows light up on hover with an accent edge, and one row carries a status chip.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-r"><span>Aurora</span><em>Deployed</em><b>24s</b></div>
  <div class="${v.c}-r"><span>Beacon</span><em>Building</em><b>—</b></div>
  <div class="${v.c}-r"><span>Cinder</span><em>Deployed</em><b>31s</b></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;overflow:hidden;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-r{display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:8px;padding:9px 12px;
  border-top:1px solid #f1e7cb;font-size:11px;color:#17191f;transition:background .18s,padding-left .18s}
.${v.c}-r:first-child{border-top:0}
.${v.c}-r:hover{background:var(--accent-soft);padding-left:16px;box-shadow:inset 2px 0 0 var(--accent)}
.${v.c}-r em{font-style:normal;font-size:8.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;
  color:var(--accent-dark);background:var(--accent-soft);padding:2px 7px;border-radius:999px}
.${v.c}-r:hover em{background:#fffdf6}
.${v.c}-r b{font-size:10px;font-weight:700;color:#6b6355;font-variant-numeric:tabular-nums}`,
  tw: (v) => `<div class="relative w-full max-w-[340px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <div class="grid grid-cols-[1fr_auto_auto] items-center gap-2 border-b border-[#f1e7cb] px-3 py-2 text-[11px] hover:bg-[#cfe0ff]"><span>Aurora</span><em class="rounded-full bg-[#cfe0ff] px-2 text-[8.5px] font-extrabold uppercase not-italic">Deployed</em><b class="text-[10px] font-bold text-[#6b6355]">24s</b></div>
  <div class="grid grid-cols-[1fr_auto_auto] items-center gap-2 px-3 py-2 text-[11px] hover:bg-[#cfe0ff]"><span>Beacon</span><em class="rounded-full bg-[#cfe0ff] px-2 text-[8.5px] font-extrabold uppercase not-italic">Building</em><b class="text-[10px] font-bold text-[#6b6355]">—</b></div>
</div>`
});

F({
  cat: "Hover effects", slug: "hv-cursor-label", name: "Cursor label hover", seed: 224,
  note: "A label rides the pointer across the tile, replacing the browser's own cursor.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-fill"></i>
  <span class="${v.c}-tag">Drag to explore</span>
  <b class="${v.c}-title">Interactive surface</b>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:340px;aspect-ratio:16/10;overflow:hidden;border:1px solid #e8dcc3;
  border-radius:${R(v)};background:linear-gradient(150deg,#fbf6e9,#fffdf6);font-family:"Inter",system-ui,sans-serif;cursor:none}
.${v.c}-fill{position:absolute;inset:0;background:radial-gradient(circle at 30% 40%,var(--accent-soft),transparent 60%)}
.${v.c}-tag{position:absolute;left:0;top:0;transform:translate(-50%,-50%);padding:5px 10px;border-radius:999px;
  background:var(--accent);color:var(--accent-ink);font-size:9.5px;font-weight:800;letter-spacing:.06em;
  white-space:nowrap;opacity:0;transition:opacity .2s;pointer-events:none;z-index:2}
.${v.c}:hover .${v.c}-tag{opacity:1}
.${v.c}-title{position:absolute;left:14px;bottom:12px;font-size:12px;font-weight:800;color:#17191f;letter-spacing:-.01em}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var tag = box.querySelector(".${v.c}-tag");
box.addEventListener("pointermove", function (e) {
  var r = box.getBoundingClientRect();
  tag.style.left = (e.clientX - r.left) + "px";
  tag.style.top = (e.clientY - r.top) + "px";
});`,
  tw: (v) => `<div class="group relative aspect-[16/10] w-full max-w-[340px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-br from-[#fbf6e9] to-[#fffdf6]">
  <b class="absolute bottom-3 left-3.5 text-[12px] font-extrabold">Interactive surface</b>
</div>`
});

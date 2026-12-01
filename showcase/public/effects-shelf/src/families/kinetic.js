import { R, EZ, DR, fill, fillHover, FX } from "../core/engine.js";

/* ===================== KINETIC SHELF =====================
   Six families that arrived with the studio restyle. Each one is a
   real, isolated piece: own markup, own scoped CSS, own wiring where
   it moves. They join the catalogue after the original 4,477, so the
   old ids, categories and totals never shift.
   ============================================================ */

/* Split a word into letters so a heading can be styled per glyph. */
function glyphs(word, cls) {
  return word.split("").map(function (ch, i) {
    return '<em class="' + cls + (i % 2 ? " " + cls + "--alt" : "") + '">' + ch + "</em>";
  }).join("");
}

/* ------------------------------------------------------------
   1 · Holographic foil tilt card
   The card leans toward the pointer and a rainbow foil layer
   slides under the light with it.
   ------------------------------------------------------------ */
FX({
  cat: "Card effects", slug: "foil", name: "Holographic foil tilt card", seed: 201, count: 24,
  note: "Foil-stamped card that leans into the pointer, with a rainbow sheen that follows the light across the surface.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-tilt">
    <span class="${v.c}-art" aria-hidden="true"><i class="${v.c}-a1"></i><i class="${v.c}-a2"></i><i class="${v.c}-a3"></i></span>
    <span class="${v.c}-foil" aria-hidden="true"></span>
    <span class="${v.c}-glare" aria-hidden="true"></span>
    <div class="${v.c}-body">
      <span class="${v.c}-kick">Edition 014 / 250</span>
      <b class="${v.c}-name">Chromatic Hour</b>
      <p class="${v.c}-sub">Foil-stamped print, 40 × 60 cm.</p>
      <div class="${v.c}-row">
        <span class="${v.c}-price">$48</span>
        <button type="button" class="${v.c}-buy">Add to cart</button>
      </div>
    </div>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;perspective:900px;font-family:"Inter",system-ui,sans-serif;
  --foil-base:${v.t === "glow" ? ".62" : v.t === "gradient" ? ".56" : v.t === "rim" ? ".5" : v.t === "solid" ? ".42" : v.t === "duotone" ? ".4" : v.t === "ink" ? ".34" : v.t === "soft" ? ".3" : v.t === "outline" ? ".26" : v.t === "ghost" ? ".22" : ".46"}}
.${v.c}-tilt{position:relative;display:flex;flex-direction:column;justify-content:flex-end;width:100%;aspect-ratio:5/4;border-radius:${R(v)};overflow:hidden;
  border:1px solid rgba(255,255,255,.16);background:#0a0c12;
  transform:rotateX(calc(var(--rx,0) * 1deg)) rotateY(calc(var(--ry,0) * 1deg));
  transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)} ${EZ(v)};
  box-shadow:0 22px 40px -28px rgba(2,6,23,.85),inset 0 1px 0 rgba(255,255,255,.18)}
.${v.c}-tilt:hover{box-shadow:0 30px 52px -26px rgba(2,6,23,.9),inset 0 1px 0 rgba(255,255,255,.26)}
.${v.c}-art{position:absolute;inset:0;display:block}
.${v.c}-art i{position:absolute;display:block;border-radius:50%;filter:blur(18px);mix-blend-mode:screen}
.${v.c}-a1{width:78%;aspect-ratio:1;left:-16%;top:-26%;background:radial-gradient(circle at 50% 50%,#22d3ee,transparent 68%);opacity:.8}
.${v.c}-a2{width:66%;aspect-ratio:1;right:-14%;top:2%;background:radial-gradient(circle at 50% 50%,#a855f7,transparent 70%);opacity:.7}
.${v.c}-a3{width:88%;height:56%;left:6%;bottom:-24%;border-radius:50%;background:radial-gradient(circle at 50% 50%,#fbbf24,transparent 70%);opacity:.5}
.${v.c}-art::after{content:"";position:absolute;inset:0;
  background:linear-gradient(90deg,rgba(255,255,255,.16) 1px,transparent 1px) 0 0/16px 100%,linear-gradient(rgba(255,255,255,.1) 1px,transparent 1px) 0 0/100% 16px;
  -webkit-mask-image:radial-gradient(70% 70% at 62% 30%,#000 12%,transparent 80%);mask-image:radial-gradient(70% 70% at 62% 30%,#000 12%,transparent 80%);opacity:.5}
.${v.c}-foil{position:absolute;inset:-20%;display:block;pointer-events:none;opacity:var(--foil-base,.4);
  background:conic-gradient(from 210deg at var(--fx,50%) var(--fy,40%),#22d3ee,#a78bfa,#f472b6,#fbbf24,#4ade80,#22d3ee);
  background-size:180% 180%;mix-blend-mode:color-dodge;filter:blur(7px) saturate(1.25);
  transition:opacity ${DR(v)} ${EZ(v)}}
.${v.c}-tilt::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:3;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),inset 0 22px 40px -30px rgba(255,255,255,.9)}
.${v.c}-tilt:hover .${v.c}-foil{opacity:calc(var(--foil-base,.4) + .22)}
.${v.c}-glare{position:absolute;inset:0;display:block;pointer-events:none;
  background:linear-gradient(115deg,transparent 42%,rgba(255,255,255,.34) 50%,transparent 58%);
  transform:translateX(calc((var(--fx, 50) - 50) * 1%));opacity:0;transition:opacity ${DR(v)} ${EZ(v)}}
.${v.c}-tilt:hover .${v.c}-glare{opacity:1}
.${v.c}-body{position:relative;z-index:2;padding:${v.sz === "lg" ? "15px 16px 14px" : v.sz === "sm" ? "11px 12px 11px" : "13px 14px 13px"};
  background:linear-gradient(180deg,rgba(8,10,16,0),rgba(8,10,16,.72) 38%,rgba(8,10,16,.9));color:#f6f4ee}
.${v.c}-kick{display:block;font-family:ui-monospace;font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;color:rgba(246,244,238,.6)}
.${v.c}-name{display:block;margin-top:5px;font-size:${v.sz === "lg" ? "18px" : v.sz === "sm" ? "14.5px" : "16.5px"};letter-spacing:-.025em;line-height:1.1;font-weight:700}
.${v.c}-sub{margin:4px 0 0;font-size:10.5px;line-height:1.4;color:rgba(246,244,238,.6)}
.${v.c}-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:11px}
.${v.c}-price{font-family:ui-monospace;font-size:12.5px;font-weight:500;color:#fff}
/* the card is always dark, so the button keeps its own light fill:
   the accent shows in the focus ring rather than the surface */
.${v.c}-buy{background:rgba(255,253,246,.94);color:#12141a;border:1px solid rgba(255,255,255,.55);
  font:inherit;font-size:11.5px;font-weight:600;padding:${v.sz === "lg" ? "8px 14px" : "7px 11px"};
  border-radius:${v.sh === "pill" ? "999px" : v.sh === "sharp" ? "4px" : "8px"};cursor:pointer;
  box-shadow:0 2px 8px -4px rgba(0,0,0,.6);
  transition:background ${DR(v)} ${EZ(v)},box-shadow ${DR(v)} ${EZ(v)},transform ${DR(v)} ${EZ(v)}}
.${v.c}-buy:hover{background:#fff;transform:translateY(-1px);
  box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 34%,transparent),0 6px 14px -8px rgba(0,0,0,.7)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), tilt = box.querySelector(".${v.c}-tilt"), buy = box.querySelector(".${v.c}-buy");
function move(e){
  var r = tilt.getBoundingClientRect();
  var px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
  var py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
  tilt.style.setProperty("--ry", ((px - .5) * 16).toFixed(2));
  tilt.style.setProperty("--rx", ((.5 - py) * 14).toFixed(2));
  tilt.style.setProperty("--fx", (px * 100).toFixed(1) + "%");
  tilt.style.setProperty("--fy", (py * 100).toFixed(1) + "%");
}
tilt.addEventListener("pointermove", move);
tilt.addEventListener("pointerleave", function(){ tilt.style.setProperty("--rx", 0); tilt.style.setProperty("--ry", 0); });
buy.addEventListener("click", function(){
  var on = buy.dataset.on === "1";
  buy.dataset.on = on ? "0" : "1";
  buy.textContent = on ? "Add to cart" : "Added ✓";
});`,
  tw: (v) => `<div class="w-full max-w-[286px] [perspective:900px]">
  <div class="relative flex aspect-[5/4] w-full flex-col justify-end overflow-hidden rounded-2xl border border-white/15 bg-[#0a0c12] shadow-[0_22px_40px_-28px_rgba(2,6,23,.85)]">
    <span class="absolute -left-[16%] -top-[26%] block aspect-square w-[78%] rounded-full bg-[radial-gradient(circle,#1d4ed8,transparent_68%)] opacity-85 blur-lg"></span>
    <span class="absolute -right-[14%] top-[2%] block aspect-square w-[66%] rounded-full bg-[radial-gradient(circle,#a855f7,transparent_70%)] opacity-70 blur-lg"></span>
    <div class="relative z-[2] bg-[linear-gradient(180deg,transparent,rgba(8,10,16,.72)_38%,rgba(8,10,16,.9))] px-3.5 py-3 text-[#f6f4ee]">
      <span class="block font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/60">Edition 014 / 250</span>
      <b class="mt-1 block text-[16.5px] font-bold leading-none tracking-[-0.025em]">Chromatic Hour</b>
      <p class="m-0 mt-1 text-[10.5px] text-white/60">Foil-stamped print, 40 × 60 cm.</p>
      <div class="mt-3 flex items-center justify-between"><span class="font-mono text-xs font-medium text-white">$48</span><button class="rounded-lg bg-[#1d4ed8] px-3 py-2 text-[11.5px] font-semibold text-white">Add to cart</button></div>
    </div>
  </div>
</div>`
});

/* ------------------------------------------------------------
   2 · Velocity-tilted hover preview
   Rows lean with the speed of the pointer and a preview tile
   trails it.
   ------------------------------------------------------------ */
FX({
  cat: "Hover effects", slug: "velo", name: "Velocity-tilted hover preview", seed: 202, count: 24,
  note: "A list that leans with the pointer's speed, while a small preview tile trails the cursor across the rows.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-frame">
    <span class="${v.c}-head"><i aria-hidden="true"></i>Library<span>03</span></span>
    <ul class="${v.c}-list">
    <li><a href="#" class="${v.c}-row"><span class="${v.c}-n">01</span><b>Aurora field</b><span class="${v.c}-tag">Shader</span></a></li>
    <li><a href="#" class="${v.c}-row"><span class="${v.c}-n">02</span><b>Kinetic type</b><span class="${v.c}-tag">Text</span></a></li>
    <li><a href="#" class="${v.c}-row"><span class="${v.c}-n">03</span><b>Bento grid</b><span class="${v.c}-tag">Layout</span></a></li>
    </ul>
    <span class="${v.c}-hint">Move the pointer across the rows</span>
  </div>
  <span class="${v.c}-peek" aria-hidden="true"><i class="${v.c}-p1"></i><i class="${v.c}-p2"></i><i class="${v.c}-p3"></i></span>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:344px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-frame{display:flex;flex-direction:column;gap:2px;padding:11px 12px 10px;border:1px solid #e8ddc4;border-radius:${R(v)};background:#fffdf6;box-shadow:0 10px 26px -24px rgba(23,25,31,.55)}
.${v.c}-head{display:flex;align-items:center;gap:7px;padding-bottom:8px;font-family:ui-monospace;font-size:8.5px;letter-spacing:.16em;text-transform:uppercase;color:#6f6454}
.${v.c}-head i{width:6px;height:6px;border-radius:50%;background:var(--accent);flex:none}
.${v.c}-head span{margin-left:auto;letter-spacing:.06em}
.${v.c}-hint{display:block;margin-top:8px;font-size:9px;color:#a99c83;letter-spacing:.01em}
.${v.c}-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.${v.c}-row{display:flex;align-items:center;gap:10px;padding:${v.sz === "lg" ? "13px 7px" : "11px 6px"};text-decoration:none;color:#17191f;
  border-bottom:1px solid #efe6d2;border-radius:${v.sh === "sharp" ? "3px" : "8px"};
  transform:skewX(calc(var(--vx,0) * 5deg)) translateX(calc(var(--vx,0) * 8px));
  transition:transform .12s linear,background .2s,color .2s}
.${v.c}-row:hover{background:var(--accent-soft);color:var(--accent-dark,#17191f)}
.${v.c}-n{font-family:ui-monospace;font-size:9.5px;color:#6f6454;letter-spacing:.06em}
.${v.c}-row b{flex:1 1 auto;min-width:0;font-size:${v.sz === "lg" ? "15px" : "13.5px"};font-weight:600;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-tag{flex:none;font-family:ui-monospace;font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;color:#6f6454;
  border:1px solid #d6c8a3;border-radius:999px;padding:2px 7px;transition:border-color .2s,color .2s}
.${v.c}-row:hover .${v.c}-tag{color:var(--accent);border-color:var(--accent)}
.${v.c}-row::after{content:"↗";flex:none;font-size:11px;color:var(--accent);opacity:0;transform:translateX(-4px);transition:opacity .2s,transform .2s}
.${v.c}-row:hover::after{opacity:1;transform:none}
.${v.c}-peek{position:absolute;left:0;top:0;width:104px;aspect-ratio:4/3;border-radius:${R(v)};overflow:hidden;pointer-events:none;
  border:1px solid rgba(255,255,255,.14);box-shadow:0 16px 30px -18px rgba(2,6,23,.6);background:#0b0f16;
  transform:translate3d(calc(var(--px,0px) - 50%),calc(var(--py,0px) - 50%),0) scale(var(--pk,0));opacity:var(--pk,0);
  transition:opacity ${DR(v)} ${EZ(v)},transform .12s ease-out}
.${v.c}-peek i{position:absolute;display:block;border-radius:50%;filter:blur(9px);mix-blend-mode:screen}
.${v.c}-p1{width:86%;aspect-ratio:1;left:-14%;top:-18%;background:radial-gradient(circle,var(--accent),transparent 66%);opacity:.9}
.${v.c}-p2{width:64%;aspect-ratio:1;right:-8%;top:10%;background:radial-gradient(circle,#a855f7,transparent 68%);opacity:.7}
.${v.c}-p3{width:90%;height:54%;left:4%;bottom:-18%;border-radius:50%;background:radial-gradient(circle,#22d3ee,transparent 70%);opacity:.5}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), list = box.querySelector(".${v.c}-list"), peek = box.querySelector(".${v.c}-peek");
var lastX = null, vx = 0, raf = 0, px = 0, py = 0;
function ease(){
  vx *= .86;
  if (Math.abs(vx) < .002) { vx = 0; box.style.setProperty("--vx", "0"); raf = 0; return; }
  box.style.setProperty("--vx", vx.toFixed(3));
  raf = requestAnimationFrame(ease);
}
list.addEventListener("pointermove", function(e){
  var r = box.getBoundingClientRect();
  px = e.clientX - r.left; py = e.clientY - r.top;
  if (lastX !== null) vx = Math.max(-1, Math.min(1, vx + (px - lastX) * .06));
  lastX = px;
  peek.style.setProperty("--px", px.toFixed(0) + "px");
  peek.style.setProperty("--py", py.toFixed(0) + "px");
  peek.style.setProperty("--pk", "1");
  box.style.setProperty("--vx", vx.toFixed(3));
  if (!raf) raf = requestAnimationFrame(ease);
});
list.addEventListener("pointerleave", function(){
  lastX = null; peek.style.setProperty("--pk", "0"); box.style.setProperty("--vx", "0");
});`,
  tw: (v) => `<div class="relative w-full max-w-[360px] py-1.5">
  <ul class="flex flex-col list-none p-0">
    <li class="flex items-center gap-2.5 border-b border-[#e8ddc4] px-1.5 py-2.5"><span class="font-mono text-[9.5px] text-[#6f6454]">01</span><b class="flex-1 text-[13.5px] font-semibold tracking-[-0.02em]">Aurora field</b><span class="rounded-full border border-[#d6c8a3] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#6f6454]">Shader</span></li>
    <li class="flex items-center gap-2.5 border-b border-[#e8ddc4] px-1.5 py-2.5"><span class="font-mono text-[9.5px] text-[#6f6454]">02</span><b class="flex-1 text-[13.5px] font-semibold tracking-[-0.02em]">Kinetic type</b><span class="rounded-full border border-[#d6c8a3] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#6f6454]">Text</span></li>
    <li class="flex items-center gap-2.5 px-1.5 py-2.5"><span class="font-mono text-[9.5px] text-[#6f6454]">03</span><b class="flex-1 text-[13.5px] font-semibold tracking-[-0.02em]">Bento grid</b><span class="rounded-full border border-[#d6c8a3] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#6f6454]">Layout</span></li>
  </ul>
</div>`
});

/* ------------------------------------------------------------
   3 · Wipe page transition
   One click wipes a report over the list with a skewed edge.
   ------------------------------------------------------------ */
FX({
  cat: "Page pieces", slug: "wipe", name: "Wipe page transition", seed: 203, count: 24,
  note: "A page that wipes sideways into a report, with a skewed edge and details that arrive a beat apart.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-frame">
    <div class="${v.c}-view">
      <span class="${v.c}-bar"><i aria-hidden="true"></i>Projects<span>12</span></span>
      <span class="${v.c}-li"><i aria-hidden="true"></i><b>Northwind</b><em>Active</em></span>
      <span class="${v.c}-li"><i aria-hidden="true"></i><b>Halcyon</b><em>Review</em></span>
      <span class="${v.c}-li"><i aria-hidden="true"></i><b>Field Office</b><em>Paused</em></span>
      <span class="${v.c}-li"><i aria-hidden="true"></i><b>Cinder</b><em>Draft</em></span>
      <span class="${v.c}-foot">Updated 2 hours ago</span>
    </div>
    <div class="${v.c}-next" aria-hidden="true">
      <span class="${v.c}-bar"><i aria-hidden="true"></i>Report<span>Oct</span></span>
      <span class="${v.c}-chart"><i></i><i></i><i></i><i></i><i></i></span>
      <span class="${v.c}-stat"><b>+38%</b> completed work vs last month</span>
    </div>
    <span class="${v.c}-edge" aria-hidden="true"></span>
  </div>
  <button type="button" class="${v.c}-go">Open report <span aria-hidden="true">→</span></button>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-frame{position:relative;width:100%;aspect-ratio:16/10;border:1px solid #e8ddc4;border-radius:${R(v)};overflow:hidden;background:#fffdf6;box-shadow:0 12px 30px -22px rgba(23,25,31,.5)}
.${v.c}-view,.${v.c}-next{position:absolute;inset:0;display:flex;flex-direction:column;gap:7px;padding:11px 12px}
.${v.c}-bar{display:flex;align-items:center;gap:7px;font-size:10px;font-weight:700;letter-spacing:-.01em;color:#17191f;padding-bottom:7px;border-bottom:1px solid #e8ddc4}
.${v.c}-bar i{width:7px;height:7px;border-radius:50%;background:var(--accent);flex:none}
.${v.c}-bar span{margin-left:auto;font-family:ui-monospace;font-size:8.5px;font-weight:400;color:#6f6454}
.${v.c}-li{display:flex;align-items:center;gap:8px;padding:6px 7px;border:1px solid #e8ddc4;border-radius:${v.sh === "pill" ? "999px" : "7px"};background:#fbf5e6}
.${v.c}-li i{width:15px;height:15px;border-radius:4px;background:linear-gradient(135deg,var(--accent),var(--accent-dark));flex:none;opacity:.85}
.${v.c}-li b{font-size:9.5px;font-weight:600;letter-spacing:-.01em;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${v.c}-li em{margin-left:auto;font-style:normal;font-family:ui-monospace;font-size:7.5px;letter-spacing:.08em;text-transform:uppercase;color:#6f6454}
.${v.c}-foot{margin-top:auto;padding-top:6px;font-size:8px;color:#a99c83}
.${v.c}-next{background:var(--accent);color:var(--accent-ink);
  clip-path:polygon(0 0,0 0,0 100%,0 100%);transition:clip-path .62s cubic-bezier(.7,0,.2,1)}
.${v.c}-next .${v.c}-bar{color:var(--accent-ink);border-bottom-color:rgba(255,255,255,.22)}
.${v.c}-next .${v.c}-bar i{background:var(--accent-ink)}
.${v.c}-next .${v.c}-bar span{color:var(--accent-ink);opacity:.7}
.${v.c}-chart{display:flex;align-items:flex-end;gap:6px;height:52%;padding-top:4px}
.${v.c}-chart i{flex:1;display:block;border-radius:3px 3px 2px 2px;background:var(--accent-ink);opacity:.24;transform:scaleY(.2);transform-origin:50% 100%;transition:transform .5s cubic-bezier(.2,.9,.2,1)}
.${v.c}-chart i:nth-child(1){height:34%}
.${v.c}-chart i:nth-child(2){height:58%}
.${v.c}-chart i:nth-child(3){height:44%}
.${v.c}-chart i:nth-child(4){height:78%}
.${v.c}-chart i:nth-child(5){height:96%}
.${v.c}-stat{display:flex;align-items:baseline;gap:6px;font-size:8.5px;color:var(--accent-ink);opacity:0;transition:opacity .3s .3s}
.${v.c}-stat b{font-size:13px;font-weight:700;letter-spacing:-.02em;opacity:1}
.${v.c}-edge{position:absolute;top:-20%;bottom:-20%;left:-40%;width:34px;background:linear-gradient(90deg,rgba(255,255,255,.55),rgba(255,255,255,0));
  transform:skewX(-12deg);opacity:0;pointer-events:none}
.${v.c}.is-open .${v.c}-next{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
.${v.c}.is-open .${v.c}-chart i{transform:scaleY(1);opacity:.3}
.${v.c}.is-open .${v.c}-stat{opacity:1}
.${v.c}.is-open .${v.c}-edge{animation:${v.c}-edge .62s cubic-bezier(.7,0,.2,1)}
@keyframes ${v.c}-edge{0%{left:-40%;opacity:.9}100%{left:110%;opacity:0}}
.${v.c}-go{margin-top:9px;display:inline-flex;align-items:center;gap:7px;${fill(v)};font:inherit;font-size:11.5px;font-weight:600;
  padding:${v.sz === "lg" ? "9px 15px" : "7px 12px"};border-radius:${v.sh === "pill" ? "999px" : v.sh === "sharp" ? "4px" : "8px"};cursor:pointer;transition:all ${DR(v)} ${EZ(v)}}
.${v.c}-go:hover{${fillHover(v)}}
.${v.c}-go span{transition:transform .2s}
.${v.c}.is-open .${v.c}-go span{transform:rotate(180deg)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), go = box.querySelector(".${v.c}-go");
go.addEventListener("click", function(){
  var open = box.classList.toggle("is-open");
  go.firstChild.textContent = open ? "Back to projects " : "Open report ";
});`,
  tw: (v) => `<div class="w-full max-w-[330px]">
  <div class="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#e8ddc4] bg-[#fffdf6] shadow-lg">
    <div class="absolute inset-0 flex flex-col gap-1.5 p-3">
      <span class="flex items-center gap-2 border-b border-[#e8ddc4] pb-2 text-[10px] font-bold"><i class="h-2 w-2 rounded-full bg-[#1d4ed8]"></i>Projects<span class="ml-auto font-mono text-[8.5px] font-normal text-[#6f6454]">12</span></span>
      <span class="flex items-center gap-2 rounded-lg border border-[#e8ddc4] bg-[#fbf5e6] px-2 py-1.5"><i class="h-4 w-4 rounded bg-[#1d4ed8]/80"></i><b class="text-[9.5px] font-semibold">Northwind</b><em class="ml-auto font-mono text-[7.5px] not-italic uppercase tracking-[0.08em] text-[#6f6454]">Active</em></span>
      <span class="flex items-center gap-2 rounded-lg border border-[#e8ddc4] bg-[#fbf5e6] px-2 py-1.5"><i class="h-4 w-4 rounded bg-[#1d4ed8]/80"></i><b class="text-[9.5px] font-semibold">Halcyon</b><em class="ml-auto font-mono text-[7.5px] not-italic uppercase tracking-[0.08em] text-[#6f6454]">Review</em></span>
    </div>
  </div>
  <button class="mt-2 rounded-lg bg-[#1d4ed8] px-3 py-2 text-[11.5px] font-semibold text-white">Open report →</button>
</div>`
});

/* ------------------------------------------------------------
   4 · Magnetic cursor label
   A label that leans toward the pointer and snaps home.
   ------------------------------------------------------------ */
FX({
  cat: "Cursor & Trails", slug: "magnet", name: "Magnetic cursor label", seed: 204, count: 24,
  note: "A small label pulled toward the pointer inside a fixed radius, then released back to its centre when the cursor leaves.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-orb" aria-hidden="true"></span>
  <button type="button" class="${v.c}-t">Hover near</button>
  <span class="${v.c}-lbl" aria-hidden="true"><i class="${v.c}-dot"></i>Magnetic</span>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:300px;height:170px;display:grid;place-items:center;border:1px solid #e8ddc4;border-radius:${R(v)};
  background:radial-gradient(circle at 50% 40%,var(--accent-soft),transparent 70%),#fffdf6;overflow:hidden;font-family:"Inter",system-ui,sans-serif;cursor:none}
.${v.c}-orb{position:absolute;width:104px;height:104px;border-radius:50%;border:1px dashed #d6c8a3;animation:${v.c}-spin 14s linear infinite}
@keyframes ${v.c}-spin{to{transform:rotate(360deg)}}
.${v.c}-t{position:relative;padding:${v.sz === "lg" ? "12px 20px" : "10px 16px"};border-radius:${v.sh === "pill" ? "999px" : v.sh === "sharp" ? "4px" : "10px"};
  ${fill(v)};font:inherit;font-size:12.5px;font-weight:600;cursor:none;transition:transform .2s;
  transform:translate3d(var(--ox,0px),var(--oy,0px),0)}
.${v.c}-lbl{position:absolute;left:50%;top:calc(50% + 42px);display:inline-flex;align-items:center;gap:6px;padding:5px 10px 5px 8px;border-radius:999px;
  background:#17191f;color:#fffdf6;font-size:10px;font-weight:600;letter-spacing:.01em;white-space:nowrap;
  transform:translate3d(calc(-50% + var(--lx,0px)),calc(-50% + var(--ly,0px)),0);transition:transform ${DR(v)} ${EZ(v)};
  box-shadow:0 10px 22px -12px rgba(2,6,23,.6);pointer-events:none}
.${v.c}-dot{width:5px;height:5px;border-radius:50%;background:var(--accent);flex:none}
.${v.c}-lbl.is-hot{background:var(--accent);color:var(--accent-ink)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), lbl = box.querySelector(".${v.c}-lbl"), btn = box.querySelector(".${v.c}-t");
var R = 74;
function move(e){
  var r = box.getBoundingClientRect();
  var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
  var d = Math.hypot(dx, dy) || 1, pull = Math.min(1, R / d);
  var lx = dx * pull * .55, ly = dy * pull * .55;
  lbl.style.setProperty("--lx", lx.toFixed(1) + "px");
  lbl.style.setProperty("--ly", ly.toFixed(1) + "px");
  btn.style.setProperty("--ox", (dx * .05).toFixed(1) + "px");
  btn.style.setProperty("--oy", (dy * .05).toFixed(1) + "px");
  var hot = d < 46;
  lbl.classList.toggle("is-hot", hot);
  lbl.lastChild.nodeValue = hot ? "Open ↗" : "Magnetic";
}
box.addEventListener("pointermove", move);
box.addEventListener("pointerleave", function(){
  lbl.style.setProperty("--lx", "0px"); lbl.style.setProperty("--ly", "0px");
  btn.style.setProperty("--ox", "0px"); btn.style.setProperty("--oy", "0px");
  lbl.classList.remove("is-hot"); lbl.lastChild.nodeValue = "Magnetic";
});`,
  tw: (v) => `<div class="relative grid h-[170px] w-full max-w-[300px] place-items-center overflow-hidden rounded-2xl border border-[#e8ddc4] bg-[radial-gradient(circle_at_50%_40%,#e6ebfb,transparent_70%),#fffdf6]">
  <span class="absolute h-[104px] w-[104px] rounded-full border border-dashed border-[#d6c8a3]"></span>
  <button class="relative rounded-lg bg-[#1d4ed8] px-4 py-2.5 text-[12.5px] font-semibold text-white">Hover near</button>
  <span class="absolute inline-flex items-center gap-1.5 rounded-full bg-[#17191f] px-2.5 py-1 text-[10px] font-semibold text-[#fffdf6]"><i class="h-1 w-1 rounded-full bg-[#1d4ed8]"></i>Magnetic</span>
</div>`
});

/* ------------------------------------------------------------
   5 · Kinetic split-text marquee
   Two tracks of split letters crossing in opposite directions.
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "kmarq", name: "Kinetic split-text marquee", seed: 205, count: 24,
  note: "Two marquee tracks of split letters run against each other, alternating solid and outlined glyphs, and slow to a stop under the cursor.",
  html: (v) => {
    var words = ["EFFECTS", "SHELF", "KINETIC", "STUDIO"];
    var row = words.map(function (w, i) {
      return '<span class="' + v.c + '-w">' + glyphs(w, v.c + "-g") + "</span>" +
        '<i class="' + v.c + '-sep" aria-hidden="true">' + (i % 2 ? "◦" : "·") + "</i>";
    }).join("");
    return '<div class="' + v.c + '">' +
      '<div class="' + v.c + '-clip">' +
        '<div class="' + v.c + '-t">' + row + row + "</div>" +
        '<div class="' + v.c + '-t ' + v.c + '-t--b">' + row + row + "</div>" +
      "</div>" +
      '<span class="' + v.c + '-cap">Two tracks · split glyphs</span>' +
    "</div>";
  },
  css: (v) => `.${v.c}{position:relative;width:100%;overflow:hidden;border:1px solid #e8ddc4;border-radius:${R(v)};
  background:#fffdf6;padding:${v.sz === "lg" ? "22px 0 20px" : v.sz === "sm" ? "12px 0 11px" : "16px 0 15px"};font-family:"Inter",system-ui,sans-serif}
.${v.c}-clip{display:flex;flex-direction:column;gap:2px;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);
  mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)}
.${v.c}-t{display:flex;align-items:center;width:max-content;animation:${v.c}-run ${v.mo === "swift" ? "12s" : v.mo === "spring" ? "15s" : "20s"} linear infinite;will-change:transform}
.${v.c}-t--b{animation-direction:reverse;animation-duration:${v.mo === "swift" ? "16s" : v.mo === "spring" ? "20s" : "26s"}}
.${v.c}:hover .${v.c}-t,.${v.c}:focus-within .${v.c}-t{animation-play-state:paused}
@keyframes ${v.c}-run{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.${v.c}-w{display:inline-flex;padding:0 .1em;margin-right:.1em;font-size:${v.sz === "lg" ? "clamp(22px,9cqi,40px)" : v.sz === "sm" ? "clamp(14px,6.4cqi,26px)" : "clamp(18px,7.6cqi,33px)"};
  font-weight:${v.sh === "sharp" ? "800" : "700"};letter-spacing:-.045em;line-height:1;color:var(--accent,#17191f);white-space:nowrap}
.${v.c}-g{font-style:normal;display:inline-block}
.${v.c}-t--b .${v.c}-g{color:transparent;-webkit-text-stroke:1.1px var(--accent,#17191f);opacity:.75}
.${v.c}-sep{font-style:normal;padding:0 .3em;font-size:${v.sz === "sm" ? "13px" : "18px"};color:var(--accent);opacity:.5}
.${v.c}-cap{display:block;margin-top:${v.sz === "sm" ? "9px" : "13px"};padding-left:13px;font-family:ui-monospace;font-size:8.5px;letter-spacing:.16em;text-transform:uppercase;color:#6f6454}`,
  tw: (v) => `<div class="w-full overflow-hidden rounded-2xl border border-[#e8ddc4] bg-[#fffdf6] px-0 py-4">
  <div class="flex w-max gap-0 [animation:marquee_20s_linear_infinite]">
    <span class="px-1 text-[33px] font-bold leading-none tracking-[-0.045em] text-[#1d4ed8]">EFFECTS</span><i class="px-1.5 text-lg not-italic text-[#1d4ed8]/50">·</i>
    <span class="px-1 text-[33px] font-bold leading-none tracking-[-0.045em] text-[#1d4ed8]">SHELF</span><i class="px-1.5 text-lg not-italic text-[#1d4ed8]/50">·</i>
    <span class="px-1 text-[33px] font-bold leading-none tracking-[-0.045em] text-[#1d4ed8]">KINETIC</span><i class="px-1.5 text-lg not-italic text-[#1d4ed8]/50">·</i>
  </div>
  <span class="mt-3 block pl-3 font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#6f6454]">Two tracks · split glyphs</span>
</div>`
});

/* ------------------------------------------------------------
   6 · Aurora mesh ripples
   Layered mesh colour behind a grid, with rings pulsing out.
   ------------------------------------------------------------ */
FX({
  cat: "Canvas & Shaders", slug: "mesh", name: "Aurora mesh ripples", seed: 206, count: 24,
  note: "Four blurred mesh colours drift behind a fine grid while thin rings pulse out from the centre — no image, no canvas.",
  html: (v) => `<div class="${v.c}" aria-hidden="true">
  <span class="${v.c}-b ${v.c}-b1"></span><span class="${v.c}-b ${v.c}-b2"></span>
  <span class="${v.c}-b ${v.c}-b3"></span><span class="${v.c}-b ${v.c}-b4"></span>
  <span class="${v.c}-grid"></span>
  <span class="${v.c}-ring ${v.c}-r1"></span><span class="${v.c}-ring ${v.c}-r2"></span><span class="${v.c}-ring ${v.c}-r3"></span>
  <span class="${v.c}-cap">Mesh · ripple</span>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:180px;overflow:hidden;border-radius:${R(v)};border:1px solid #1b2330;background:#070a11;font-family:ui-monospace}
.${v.c}-b{position:absolute;display:block;border-radius:50%;filter:blur(${v.sz === "sm" ? "20px" : "30px"});mix-blend-mode:screen;animation:${v.c}-float ${v.mo === "swift" ? "11s" : v.mo === "spring" ? "17s" : "22s"} ease-in-out infinite alternate}
.${v.c}-b1{width:70%;aspect-ratio:1;left:-18%;top:-30%;background:radial-gradient(circle at 50% 50%,var(--accent),transparent 66%);opacity:.85}
.${v.c}-b2{width:56%;aspect-ratio:1;right:-12%;top:-16%;background:radial-gradient(circle at 50% 50%,#a855f7,transparent 68%);opacity:.7;animation-delay:-4s}
.${v.c}-b3{width:80%;height:60%;left:14%;bottom:-30%;border-radius:50%;background:radial-gradient(circle at 50% 50%,#fb7185,transparent 68%);opacity:.55;animation-delay:-8s}
.${v.c}-b4{width:40%;aspect-ratio:1;left:34%;top:8%;background:radial-gradient(circle at 50% 50%,#22d3ee,transparent 70%);opacity:.6;animation-delay:-12s}
@keyframes ${v.c}-float{from{transform:translate3d(-3%,-2%,0) scale(1)}to{transform:translate3d(5%,4%,0) scale(1.16)}}
.${v.c}-grid{position:absolute;inset:0;display:block;
  background:linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px) 0 0/38px 100%,linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px) 0 0/100% 38px;
  -webkit-mask-image:radial-gradient(72% 72% at 50% 52%,#000 18%,transparent 86%);
  mask-image:radial-gradient(72% 72% at 50% 52%,#000 18%,transparent 86%)}
.${v.c}-ring{position:absolute;left:50%;top:52%;width:150px;height:150px;margin:-75px 0 0 -75px;border-radius:50%;
  border:1px solid rgba(255,255,255,.34);opacity:0;animation:${v.c}-pulse 6s cubic-bezier(.2,.7,.3,1) infinite}
.${v.c}-r2{animation-delay:-2s;border-color:var(--accent);border-color:color-mix(in srgb,var(--accent) 70%,#ffffff)}
.${v.c}-r3{animation-delay:-4s}
@keyframes ${v.c}-pulse{0%{transform:scale(.24);opacity:0}18%{opacity:.6}100%{transform:scale(2.1);opacity:0}}
.${v.c}-cap{position:absolute;left:12px;bottom:10px;font-size:8.5px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.44)}`,
  tw: (v) => `<div class="relative h-[180px] w-full overflow-hidden rounded-2xl border border-[#1b2330] bg-[#070a11]">
  <span class="absolute -left-[18%] -top-[30%] block aspect-square w-[70%] rounded-full bg-[radial-gradient(circle,#1d4ed8,transparent_66%)] opacity-85 blur-2xl"></span>
  <span class="absolute -right-[12%] -top-[16%] block aspect-square w-[56%] rounded-full bg-[radial-gradient(circle,#a855f7,transparent_68%)] opacity-70 blur-2xl"></span>
  <span class="absolute inset-0 block bg-[linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.055)_1px,transparent_1px)] bg-[length:38px_100%,100%_38px]"></span>
  <span class="absolute bottom-2.5 left-3 font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/45">Mesh · ripple</span>
</div>`
});

import { R, P, FSZ, EZ, DR, fill, fillHover, FX } from "../core/engine.js";

/* ============================================================
   DEVELOPER CRAFT PACKS — wave one of the Effects Shelf upgrade.

   Fifteen families in three packs, registered with FX so the 5,317
   ids already on the shelf do not move:

     Gesture & spring physics    swipe, sheet, pull, FLIP, reorder
     Keyboard & ⌘K command UI    palette, roving menu, focus ring,
                                 reduced motion, keycap tester
     Data & SaaS micro-UI        sparkline, skeleton crossfade,
                                 editable cell, copy block, bar chart

   Every piece is built on currentColor and the accent variables so
   it reads on the dark stage, a neutral stage and a light one. Every
   moving piece carries its wiring; the notes name the technique the
   way a developer would say it out loud.
   ============================================================ */

export const OUT = "cubic-bezier(.16,1,.3,1)";
export const SPRING = "cubic-bezier(.22,1.4,.36,1)";

/* ============================================================
   PACK 1 · GESTURE & SPRING PHYSICS
   ============================================================ */

/* 1 · Swipe-to-dismiss card · Card effects */
FX({
  cat: "Card effects", slug: "gest-swipe", name: "Swipe-to-dismiss card", seed: 501, count: 24, tags: "gesture swipe drag dismiss dismissible swipeable card physics spring pointer touch", tall: true,
  note: "Drag the card sideways and the action behind it names itself. Past 92 px the card commits and flies out; before that it springs back on one overshooting curve. Undo puts it back where it started.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-under" aria-hidden="true">
    <span class="${v.c}-act ${v.c}-act--l">Archive</span>
    <span class="${v.c}-act ${v.c}-act--r">Snooze</span>
  </div>
  <article class="${v.c}-card">
    <span class="${v.c}-ic" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M12 3 2.8 19.4h18.4L12 3Z"/><path d="M12 9.6v4.2"/><path d="M12 16.6v.6"/></svg>
    </span>
    <div class="${v.c}-txt">
      <b>Deploy blocked</b>
      <span>build #4821 failed at the migrate step</span>
    </div>
    <span class="${v.c}-hint" aria-hidden="true">‹ swipe ›</span>
  </article>
  <div class="${v.c}-undo" role="status">
    <span>Archived</span>
    <button class="${v.c}-b" type="button">Undo</button>
  </div>
</div>`,
  css: (v) => `.${v.c}{--dx:0;position:relative;display:grid;width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}>*{grid-area:1/1}
.${v.c}-under{display:flex;align-items:stretch;justify-content:space-between;gap:6px;padding:2px 4px;
  border-radius:${R(v)};overflow:hidden}
.${v.c}-act{display:flex;align-items:center;padding:0 14px;border-radius:calc(${R(v)} * .7);
  font-family:var(--mono,ui-monospace);font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;
  opacity:0;transition:opacity 120ms linear}
.${v.c}-act--l{background:color-mix(in srgb,#ef4444 22%,transparent);color:#fca5a5}
.${v.c}-act--r{background:color-mix(in srgb,var(--accent) 22%,transparent);color:var(--accent)}
.${v.c}.is-left .${v.c}-act--l,.${v.c}.is-right .${v.c}-act--r{opacity:1}
.${v.c}-card{position:relative;z-index:2;display:flex;align-items:center;gap:11px;padding:${P(v)};
  border-radius:${R(v)};color:inherit;cursor:grab;touch-action:pan-y;
  border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  background:linear-gradient(color-mix(in srgb,currentColor 8%,transparent),color-mix(in srgb,currentColor 4%,transparent)),#141418;
  box-shadow:0 16px 30px -26px rgba(0,0,0,.95),inset 0 1px 0 color-mix(in srgb,currentColor 7%,transparent);
  transform:translateX(calc(var(--dx) * 1px)) rotate(calc(var(--dx) * .024deg));
  will-change:transform;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.${v.c}-card.is-drag{cursor:grabbing}
.${v.c}-card.is-spring{transition:transform 420ms ${SPRING}}
.${v.c}-card.is-out{transition:transform 240ms cubic-bezier(.4,0,.9,.4),opacity 200ms linear;opacity:0}
.${v.c}.is-gone .${v.c}-under{visibility:hidden}
.${v.c}-ic{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:calc(${R(v)} * .6);
  background:color-mix(in srgb,#ef4444 16%,transparent);color:#f87171}
.${v.c}-ic svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.${v.c}-txt{display:flex;flex-direction:column;gap:2px;min-width:0;pointer-events:none}
.${v.c}-txt b{font-size:${FSZ(v)};font-weight:600;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-txt span{font-family:var(--mono,ui-monospace);font-size:10px;opacity:.55;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-hint{margin-left:auto;flex:none;font-family:var(--mono,ui-monospace);font-size:8.5px;
  letter-spacing:.1em;text-transform:uppercase;opacity:.34;pointer-events:none}
.${v.c}-undo{display:none;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;
  border-radius:${R(v)};border:1px dashed color-mix(in srgb,currentColor 20%,transparent);
  font-family:var(--mono,ui-monospace);font-size:10.5px;letter-spacing:.04em;opacity:.8}
.${v.c}.is-gone .${v.c}-undo{display:flex}
.${v.c}-b{padding:5px 10px;border-radius:calc(${R(v)} * .55);border:1px solid color-mix(in srgb,currentColor 24%,transparent);
  background:transparent;color:inherit;font-family:inherit;font-size:10px;font-weight:600;letter-spacing:.06em;
  text-transform:uppercase;cursor:pointer;touch-action:manipulation;transition:transform 120ms ${OUT},background-color 120ms linear}
.${v.c}-b:hover{background:color-mix(in srgb,currentColor 10%,transparent)}
.${v.c}-b:active{transform:scale(.97)}
.${v.c}-card:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
@media (prefers-reduced-motion:reduce){
  .${v.c}-card{transform:none}
  .${v.c}-card.is-spring,.${v.c}-card.is-out{transition:opacity 140ms linear}
}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var card = box.querySelector(".${v.c}-card");
var undo = box.querySelector(".${v.c}-b");
var drag = false, sx = 0, dx = 0, pid = null;
function paint(x){
  dx = x;
  box.classList.toggle("is-left", x < -14);
  box.classList.toggle("is-right", x > 14);
}
card.addEventListener("pointerdown", function(e){
  if (e.target.closest("button")) return;
  drag = true; pid = e.pointerId; sx = e.clientX; dx = 0;
  try { card.setPointerCapture(pid); } catch (err) {}
  card.classList.add("is-drag");
  card.classList.remove("is-spring");
  card.style.transition = "none";
});
card.addEventListener("pointermove", function(e){
  if (!drag) return;
  var d = e.clientX - sx;
  paint(d);
  card.style.transform = "translateX(" + d.toFixed(1) + "px) rotate(" + (d * 0.024).toFixed(2) + "deg)";
});
function end(){
  if (!drag) return;
  drag = false;
  card.classList.remove("is-drag");
  card.style.transition = "";
  card.style.transform = "";
  if (Math.abs(dx) > 92) {
    box.classList.add("is-gone");
    card.classList.add("is-out");
    card.style.transform = "translateX(" + (dx > 0 ? 380 : -380) + "px) rotate(" + (dx > 0 ? 9 : -9) + "deg)";
    paint(0);
  } else {
    card.classList.add("is-spring");
    setTimeout(function(){ card.classList.remove("is-spring"); }, 460);
    paint(0);
  }
}
card.addEventListener("pointerup", end);
card.addEventListener("pointercancel", end);
undo.addEventListener("click", function(){
  card.style.transition = "none";
  card.style.transform = "translateX(-26px)";
  card.style.opacity = "1";
  box.classList.remove("is-gone");
  card.classList.remove("is-out");
  void card.offsetWidth;
  card.style.transition = "transform 460ms ${SPRING}";
  card.style.transform = "translateX(0)";
  setTimeout(function(){ card.style.transition = ""; card.style.transform = ""; }, 480);
});`,
  tw: (v) => `<div data-swipe class="relative grid w-full max-w-[330px]">
  <div class="col-start-1 row-start-1 flex items-stretch justify-between gap-1.5 px-1 py-0.5">
    <span data-act="l" class="flex items-center rounded-${v.sh === "pill" ? "full" : "xl"} bg-red-500/20 px-3.5 font-mono text-[9.5px] uppercase tracking-widest text-red-300 opacity-0">Archive</span>
    <span data-act="r" class="flex items-center rounded-${v.sh === "pill" ? "full" : "xl"} bg-blue-500/20 px-3.5 font-mono text-[9.5px] uppercase tracking-widest text-blue-300 opacity-0">Snooze</span>
  </div>
  <article class="col-start-1 row-start-1 flex cursor-grab touch-pan-y items-center gap-3 rounded-${v.sh === "pill" ? "full" : "xl"} border border-white/15 bg-gradient-to-b from-white/[0.07] to-white/[0.04] px-4 py-3 text-zinc-100 shadow-2xl [transform:translateX(0)]">
    <span class="grid size-8 place-items-center rounded-lg bg-red-500/15 text-red-400">
      <svg viewBox="0 0 24 24" class="size-4 fill-none stroke-current stroke-[1.7]"><path d="M12 3 2.8 19.4h18.4L12 3Z"/><path d="M12 9.6v4.2"/></svg>
    </span>
    <span class="flex min-w-0 flex-col gap-0.5"><b class="truncate text-sm font-semibold">Deploy blocked</b><span class="truncate font-mono text-[10px] text-zinc-400">build #4821 failed at the migrate step</span></span>
    <span class="ml-auto font-mono text-[8.5px] uppercase tracking-widest text-zinc-500">‹ swipe ›</span>
  </article>
</div>`
});

/* 2 · Drag-detent bottom sheet · Mobile menus */
FX({
  cat: "Mobile menus", slug: "gest-sheet", name: "Drag-detent bottom sheet", seed: 502, count: 24, tags: "gesture drag detent bottom sheet drawer snap mobile pointer snap-points", tall: true,
  note: "Three detents, dragged by the grabber: peek, half, full. Release anywhere and it snaps to the nearest one instead of stopping mid-air. The chips underneath are the same three states as buttons.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-view">
  <div class="${v.c}-map" aria-hidden="true"><span></span><span></span><span></span></div>
  <div class="${v.c}-sheet">
    <div class="${v.c}-grab" role="separator" aria-label="Drag the sheet"><i></i></div>
    <div class="${v.c}-head">
      <b>Filters</b>
      <span class="${v.c}-count">18 results</span>
    </div>
    <div class="${v.c}-rows">
      <label class="${v.c}-row"><span>In stock only</span><i class="${v.c}-sw is-on" aria-hidden="true"></i></label>
      <label class="${v.c}-row"><span>Free delivery</span><i class="${v.c}-sw" aria-hidden="true"></i></label>
      <label class="${v.c}-row"><span>Under $80</span><i class="${v.c}-sw is-on" aria-hidden="true"></i></label>
    </div>
    <div class="${v.c}-foot"><button class="${v.c}-apply" type="button">Show 18 results</button></div>
  </div>
  </div>
  <div class="${v.c}-dets" role="group" aria-label="Sheet detent">
    <button type="button" data-detent="peek" aria-pressed="false">Peek</button>
    <button type="button" data-detent="half" aria-pressed="true" class="on">Half</button>
    <button type="button" data-detent="full" aria-pressed="false">Full</button>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-view{position:relative;height:268px;overflow:hidden;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 12%,transparent);
  background:radial-gradient(120% 80% at 50% 0%,color-mix(in srgb,var(--accent) 10%,transparent),transparent 62%),#0a0a0d}
.${v.c}-map{position:absolute;inset:0;display:flex;flex-direction:column;gap:7px;padding:14px}
.${v.c}-map span{display:block;height:9px;border-radius:4px;background:color-mix(in srgb,currentColor 5%,transparent)}
.${v.c}-map span:nth-child(1){width:62%}
.${v.c}-map span:nth-child(2){width:82%}
.${v.c}-map span:nth-child(3){width:44%}
.${v.c}-sheet{position:absolute;left:0;right:0;bottom:0;height:88%;display:flex;flex-direction:column;
  border-radius:${R(v)} ${R(v)} 0 0;border-top:1px solid color-mix(in srgb,currentColor 16%,transparent);
  background:linear-gradient(180deg,color-mix(in srgb,currentColor 6%,transparent),transparent 40%),#121216;
  box-shadow:0 -18px 40px -30px rgba(0,0,0,.95);
  transform:translateY(var(--ty,92px));transition:transform 380ms ${SPRING};will-change:transform}
.${v.c}-sheet.is-drag{transition:none}
.${v.c}-grab{flex:none;display:grid;place-items:center;height:18px;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent}
.${v.c}-grab i{display:block;width:34px;height:4px;border-radius:2px;background:color-mix(in srgb,currentColor 24%,transparent)}
.${v.c}-grab:active{cursor:grabbing}
.${v.c}-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:2px 14px 9px}
.${v.c}-head b{font-size:${FSZ(v)};font-weight:600;letter-spacing:-.015em}
.${v.c}-count{font-family:var(--mono,ui-monospace);font-size:9.5px;opacity:.5}
.${v.c}-rows{display:flex;flex-direction:column;gap:1px;padding:0 8px}
.${v.c}-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 7px;
  border-radius:calc(${R(v)} * .5);font-size:11.5px;cursor:pointer;
  transition:background-color 130ms linear}
.${v.c}-row:hover{background:color-mix(in srgb,currentColor 5%,transparent)}
.${v.c}-sw{position:relative;width:26px;height:15px;border-radius:999px;flex:none;
  background:color-mix(in srgb,currentColor 18%,transparent);transition:background-color 160ms linear}
.${v.c}-sw::after{content:"";position:absolute;top:2px;left:2px;width:11px;height:11px;border-radius:50%;
  background:#f4f4f5;transition:transform 180ms ${SPRING}}
.${v.c}-sw.is-on{background:var(--accent)}
.${v.c}-sw.is-on::after{transform:translateX(11px);background:var(--accent-ink)}
.${v.c}-foot{margin-top:auto;padding:10px 12px 12px}
.${v.c}-apply{width:100%;padding:9px 12px;border-radius:calc(${R(v)} * .6);border:0;${fill(v)};
  font-family:inherit;font-size:${FSZ(v)};font-weight:600;line-height:1;cursor:pointer;
  touch-action:manipulation;transition:transform 130ms ${OUT},background-color 130ms linear}
.${v.c}-apply:active{transform:scale(.98)}
@media (hover:hover) and (pointer:fine){.${v.c}-apply:hover{${fillHover(v)}}}
.${v.c}-dets{display:flex;justify-content:center;gap:4px;margin-top:7px}
.${v.c}-dets button{padding:4px 9px;border-radius:999px;border:1px solid color-mix(in srgb,currentColor 18%,transparent);
  background:rgba(10,10,13,.86);color:inherit;font-family:var(--mono,ui-monospace);font-size:8.5px;
  letter-spacing:.1em;text-transform:uppercase;cursor:pointer;opacity:.6;
  transition:opacity 120ms linear,background-color 120ms linear,color 120ms linear}
.${v.c}-dets button.on{opacity:1;background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}
@media (prefers-reduced-motion:reduce){.${v.c}-sheet{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var sheet = box.querySelector(".${v.c}-sheet");
var grab = box.querySelector(".${v.c}-grab");
var chip = box.querySelectorAll(".${v.c}-dets button");
var H = function(){ return sheet.offsetHeight; };
var DET = { peek: 0.58, half: 0.24, full: 0 };
var cur = "half";
function place(name, animate){
  cur = name;
  var y = Math.round(H() * DET[name]);
  if (!animate) sheet.classList.add("is-drag");
  sheet.style.setProperty("--ty", y + "px");
  if (!animate) { void sheet.offsetWidth; sheet.classList.remove("is-drag"); }
  chip.forEach(function(b){
    var on = b.getAttribute("data-detent") === name;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
}
chip.forEach(function(b){ b.addEventListener("click", function(){ place(b.getAttribute("data-detent"), true); }); });
var drag = false, sy = 0, base = 0;
grab.addEventListener("pointerdown", function(e){
  drag = true; sy = e.clientY; base = H() * DET[cur];
  try { grab.setPointerCapture(e.pointerId); } catch (err) {}
  sheet.classList.add("is-drag");
});
grab.addEventListener("pointermove", function(e){
  if (!drag) return;
  var y = Math.max(0, Math.min(H() * 0.66, base + (e.clientY - sy)));
  sheet.style.setProperty("--ty", y + "px");
});
function release(){
  if (!drag) return;
  drag = false;
  sheet.classList.remove("is-drag");
  var y = parseFloat(getComputedStyle(sheet).getPropertyValue("--ty")) || 0;
  var best = "half", dist = 1e9;
  Object.keys(DET).forEach(function(k){
    var d = Math.abs(H() * DET[k] - y);
    if (d < dist) { dist = d; best = k; }
  });
  place(best, true);
}
grab.addEventListener("pointerup", release);
grab.addEventListener("pointercancel", release);
box.querySelectorAll(".${v.c}-row").forEach(function(row){
  row.addEventListener("click", function(){ row.querySelector(".${v.c}-sw").classList.toggle("is-on"); });
});
place("half", true);`,
  tw: (v) => `<div class="relative h-[290px] w-full max-w-[320px] overflow-hidden rounded-${v.sh === "pill" ? "3xl" : "xl"} border border-white/10 bg-[#0a0a0d]">
  <div class="flex flex-col gap-2 p-3.5"><span class="block h-2 w-[62%] rounded bg-white/5"></span><span class="block h-2 w-[82%] rounded bg-white/5"></span><span class="block h-2 w-[44%] rounded bg-white/5"></span></div>
  <div class="absolute inset-x-0 bottom-0 flex h-[88%] translate-y-[92px] flex-col rounded-t-2xl border-t border-white/15 bg-[#121216]">
    <div class="grid h-4 place-items-center"><span class="h-1 w-8 rounded-full bg-white/25"></span></div>
    <div class="flex items-baseline justify-between px-3.5 pb-2"><b class="text-sm font-semibold text-zinc-100">Filters</b><span class="font-mono text-[9.5px] text-zinc-500">18 results</span></div>
    <div class="flex flex-col gap-px px-2">
      <div class="flex items-center justify-between rounded-lg px-2 py-2 text-[11.5px] text-zinc-200"><span>In stock only</span><span class="h-[15px] w-[26px] rounded-full bg-blue-500"></span></div>
      <div class="flex items-center justify-between rounded-lg px-2 py-2 text-[11.5px] text-zinc-200"><span>Free delivery</span><span class="h-[15px] w-[26px] rounded-full bg-white/20"></span></div>
    </div>
    <div class="mt-auto px-3 pb-3"><button type="button" class="w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white">Show 18 results</button></div>
  </div>
</div>`
});

/* 3 · Pull-to-refresh spring · Loaders & Spinners */
FX({
  cat: "Loaders & Spinners", slug: "gest-pull", name: "Pull-to-refresh spring", seed: 503, count: 24, tags: "gesture pull refresh overscroll spring spinner drag pointer touch", tall: true,
  note: "Pull the list past 56 px and the arrow becomes a spinner at the moment of release. Under the threshold it simply returns, so a small accidental drag never starts a request.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-pull" aria-hidden="true">
    <span class="${v.c}-ring"><i></i></span>
    <span class="${v.c}-word">Pull to refresh</span>
  </div>
  <ul class="${v.c}-list">
    <li><span class="${v.c}-dot" aria-hidden="true"></span><b>api-gateway</b><em>v2.14.1</em><small>2 min ago</small></li>
    <li><span class="${v.c}-dot" aria-hidden="true"></span><b>billing-worker</b><em>v1.8.0</em><small>14 min ago</small></li>
    <li><span class="${v.c}-dot" aria-hidden="true"></span><b>search-index</b><em>v4.0.3</em><small>1 h ago</small></li>
  </ul>
  <p class="${v.c}-status" role="status">Pull down to refresh · last sync 14:32</p>
</div>`,
  css: (v) => `.${v.c}{--pull:0;position:relative;width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;color:inherit;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:color-mix(in srgb,currentColor 2.5%,transparent);overflow:hidden}
.${v.c}-pull{display:flex;align-items:center;justify-content:center;gap:8px;height:calc(var(--pull) * 1px);
  overflow:hidden;opacity:calc(var(--pull) / 40);transition:height 200ms ${OUT},opacity 120ms linear}
.${v.c}-ring{display:grid;place-items:center;width:16px;height:16px;border-radius:50%;flex:none;
  border:2px solid color-mix(in srgb,currentColor 22%,transparent);border-top-color:var(--accent);
  transform:rotate(calc(var(--pull) * 3deg))}
.${v.c}-ring i{display:block;width:5px;height:5px;border-radius:50%;background:var(--accent);opacity:0}
.${v.c}.is-loading .${v.c}-ring{animation:${v.c}-spin 700ms linear infinite;border-top-color:var(--accent)}
.${v.c}.is-loading .${v.c}-word{display:none}
.${v.c}.is-done .${v.c}-ring{border-color:var(--accent);transform:none}
.${v.c}.is-done .${v.c}-ring i{opacity:1}
@keyframes ${v.c}-spin{to{transform:rotate(360deg)}}
.${v.c}-word{font-family:var(--mono,ui-monospace);font-size:9px;letter-spacing:.12em;text-transform:uppercase;opacity:.55}
.${v.c}-list{list-style:none;margin:0;padding:2px 4px 0;display:flex;flex-direction:column;gap:2px;
  touch-action:none;cursor:grab}
.${v.c}-list.is-drag{cursor:grabbing}
.${v.c}-list li{display:grid;grid-template-columns:auto 1fr auto;grid-template-areas:"dot name ver" "dot meta meta";
  align-items:center;gap:1px 8px;padding:7px 8px;border-radius:calc(${R(v)} * .5);
  transition:background-color 130ms linear}
.${v.c}-list li:hover{background:color-mix(in srgb,currentColor 4%,transparent)}
.${v.c}-dot{grid-area:dot;width:6px;height:6px;border-radius:50%;background:#34d399;flex:none}
.${v.c}-list b{grid-area:name;font-size:11.5px;font-weight:600;letter-spacing:-.005em;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-list em{grid-area:ver;font-style:normal;font-family:var(--mono,ui-monospace);font-size:9px;opacity:.45}
.${v.c}-list small{grid-area:meta;font-family:var(--mono,ui-monospace);font-size:9px;opacity:.4}
.${v.c}-list li.is-new{animation:${v.c}-in 320ms ${OUT} both}
@keyframes ${v.c}-in{from{opacity:.2;transform:translateY(-4px)}to{opacity:1;transform:none}}
.${v.c}-status{margin:0;padding:7px 12px;border-top:1px solid color-mix(in srgb,currentColor 10%,transparent);
  font-family:var(--mono,ui-monospace);font-size:9px;letter-spacing:.04em;opacity:.5}
@media (prefers-reduced-motion:reduce){
  .${v.c}.is-loading .${v.c}-ring{animation-duration:1.6s}
  .${v.c}-pull{transition:none}
}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var list = box.querySelector(".${v.c}-list");
var status = box.querySelector(".${v.c}-status");
var drag = false, sy = 0, pull = 0, t0 = 0;
function set(p){ pull = p; box.style.setProperty("--pull", p.toFixed(1)); }
list.addEventListener("pointerdown", function(e){
  if (drag) return;
  drag = true; sy = e.clientY; t0 = Date.now();
  try { list.setPointerCapture(e.pointerId); } catch (err) {}
  list.classList.add("is-drag");
});
list.addEventListener("pointermove", function(e){
  if (!drag) return;
  var d = e.clientY - sy;
  if (d < 0) d = 0;
  set(Math.min(84, d * 0.7));
});
function end(){
  if (!drag) return;
  drag = false;
  list.classList.remove("is-drag");
  if (pull > 40) {
    box.classList.add("is-loading");
    set(46);
    status.textContent = "Fetching the latest build…";
    setTimeout(function(){
      box.classList.remove("is-loading");
      box.classList.add("is-done");
      status.textContent = "Synced just now · 3 services";
      var items = list.querySelectorAll("li");
      items.forEach(function(li){ li.classList.add("is-new"); });
      setTimeout(function(){
        box.classList.remove("is-done");
        set(0);
        status.textContent = "Last sync 14:32";
        items.forEach(function(li){ li.classList.remove("is-new"); });
      }, 900);
    }, 1100);
  } else {
    set(0);
  }
}
list.addEventListener("pointerup", end);
list.addEventListener("pointercancel", end);`,
  tw: (v) => `<div class="w-full max-w-[320px] overflow-hidden rounded-${v.sh === "pill" ? "2xl" : "xl"} border border-white/10 bg-white/[0.025]">
  <div class="flex h-6 items-center justify-center gap-2 border-b border-white/5">
    <span class="grid size-4 place-items-center rounded-full border-2 border-white/20 border-t-blue-500"></span>
    <span class="font-mono text-[9px] uppercase tracking-widest text-zinc-500">Pull to refresh</span>
  </div>
  <ul class="list-none p-1">
    <li class="flex items-center gap-2 rounded-lg px-2 py-1.5"><span class="size-1.5 rounded-full bg-emerald-400"></span><b class="text-[11.5px] font-semibold text-zinc-100">api-gateway</b><em class="ml-auto font-mono text-[9px] not-italic text-zinc-500">v2.14.1</em></li>
    <li class="flex items-center gap-2 rounded-lg px-2 py-1.5"><span class="size-1.5 rounded-full bg-emerald-400"></span><b class="text-[11.5px] font-semibold text-zinc-100">billing-worker</b><em class="ml-auto font-mono text-[9px] not-italic text-zinc-500">v1.8.0</em></li>
  </ul>
  <p class="m-0 border-t border-white/10 px-3 py-1.5 font-mono text-[9px] text-zinc-500">Last sync 14:32</p>
</div>`
});

/* 4 · Shared-element FLIP morph card · Card effects */
FX({
  cat: "Card effects", slug: "gest-flip", name: "Shared-element FLIP morph card", seed: 504, count: 24, tags: "gesture flip shared element morph transition layout animation measure", tall: true,
  note: "First, Last, Invert, Play. The card measures both rectangles, starts the detail panel from the card's own box and animates to its real one, so the avatar and the title never move twice. 340 ms, ease-out, and the same curve backwards.",
  html: (v) => `<div class="${v.c}">
  <button class="${v.c}-card" type="button" aria-expanded="false">
    <span class="${v.c}-ava" aria-hidden="true">AK</span>
    <span class="${v.c}-id">
      <b>Ada Kessler</b>
      <small>Platform · Berlin</small>
    </span>
    <span class="${v.c}-chev" aria-hidden="true">↗</span>
  </button>
  <div class="${v.c}-detail" role="group" aria-label="Member details">
    <div class="${v.c}-dhead">
      <span class="${v.c}-ava ${v.c}-ava--lg" aria-hidden="true">AK</span>
      <div><b>Ada Kessler</b><small>Platform · Berlin</small></div>
      <button class="${v.c}-close" type="button" aria-label="Close">✕</button>
    </div>
    <dl class="${v.c}-facts">
      <div><dt>Role</dt><dd>Staff engineer</dd></div>
      <div><dt>On call</dt><dd>Week 48</dd></div>
      <div><dt>Timezone</dt><dd>UTC+1</dd></div>
    </dl>
    <div class="${v.c}-tags"><span>infra</span><span>postgres</span><span>on-call</span></div>
    <button class="${v.c}-msg" type="button">Message Ada</button>
  </div>
</div>`,
  css: (v) => `.${v.c}{position:relative;display:grid;width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}>*{grid-area:1/1}
.${v.c}-card{position:relative;z-index:2;display:flex;align-items:center;gap:10px;padding:${P(v)};
  border-radius:${R(v)};text-align:left;color:inherit;cursor:pointer;
  border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  background:linear-gradient(150deg,color-mix(in srgb,currentColor 6%,transparent),color-mix(in srgb,currentColor 2%,transparent)),#0f0f13;
  transition:opacity 160ms linear,transform 160ms ${OUT},border-color 140ms linear;
  touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.${v.c}-card:hover{border-color:color-mix(in srgb,var(--accent) 46%,transparent)}
.${v.c}-card:active{transform:scale(.99)}
.${v.c}.is-open .${v.c}-card{opacity:0;pointer-events:none}
.${v.c}-ava{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:calc(${R(v)} * .6);
  background:color-mix(in srgb,var(--accent) 20%,transparent);color:var(--accent);
  font-family:var(--mono,ui-monospace);font-size:11px;font-weight:500;letter-spacing:.04em}
.${v.c}-ava--lg{width:54px;height:54px;border-radius:calc(${R(v)} * .7);font-size:15px}
.${v.c}-id{display:flex;flex-direction:column;gap:1px;min-width:0}
.${v.c}-id b{font-size:${FSZ(v)};font-weight:600;letter-spacing:-.015em}
.${v.c}-id small{font-family:var(--mono,ui-monospace);font-size:9.5px;opacity:.5}
.${v.c}-chev{margin-left:auto;font-size:11px;opacity:.4}
.${v.c}-detail{position:relative;z-index:3;display:none;flex-direction:column;gap:11px;
  padding:13px;border-radius:${R(v)};color:inherit;
  border:1px solid color-mix(in srgb,var(--accent) 26%,transparent);
  background:linear-gradient(165deg,color-mix(in srgb,var(--accent) 9%,transparent),transparent 60%),#121216;
  box-shadow:0 26px 50px -34px rgba(0,0,0,1);will-change:transform}
.${v.c}.is-open .${v.c}-detail{display:flex}
.${v.c}-dhead{display:flex;align-items:center;gap:10px}
.${v.c}-dhead div{display:flex;flex-direction:column;gap:1px;min-width:0}
.${v.c}-dhead b{font-size:14px;font-weight:600;letter-spacing:-.02em}
.${v.c}-dhead small{font-family:var(--mono,ui-monospace);font-size:9.5px;opacity:.5}
.${v.c}-close{margin-left:auto;display:grid;place-items:center;width:26px;height:26px;flex:none;
  border-radius:8px;border:1px solid color-mix(in srgb,currentColor 16%,transparent);
  background:transparent;color:inherit;font-size:10px;cursor:pointer;opacity:.6;
  transition:opacity 120ms linear,border-color 120ms linear}
.${v.c}-close:hover{opacity:1;border-color:color-mix(in srgb,currentColor 40%,transparent)}
.${v.c}-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0}
.${v.c}-facts div{padding:6px 7px;border-radius:calc(${R(v)} * .45);
  background:color-mix(in srgb,currentColor 4%,transparent)}
.${v.c}-facts dt{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.1em;text-transform:uppercase;opacity:.45}
.${v.c}-facts dd{margin:2px 0 0;font-size:11px;font-weight:500}
.${v.c}-tags{display:flex;gap:4px;flex-wrap:wrap}
.${v.c}-tags span{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.06em;
  padding:2px 6px;border-radius:4px;border:1px solid color-mix(in srgb,currentColor 16%,transparent);opacity:.65}
.${v.c}-msg{margin-top:2px;padding:8px 12px;border-radius:calc(${R(v)} * .55);border:0;${fill(v)};
  font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;
  transition:transform 130ms ${OUT},background-color 130ms linear}
.${v.c}-msg:active{transform:scale(.98)}
@media (hover:hover) and (pointer:fine){.${v.c}-msg:hover{${fillHover(v)}}}
@media (prefers-reduced-motion:reduce){.${v.c}-card{transition:opacity 120ms linear}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var card = box.querySelector(".${v.c}-card");
var detail = box.querySelector(".${v.c}-detail");
var close = box.querySelector(".${v.c}-close");
var on = false;
function openIt(){
  if (on) return;
  on = true;
  box.classList.add("is-open");
  card.setAttribute("aria-expanded", "true");
  var a = card.getBoundingClientRect();
  var b = detail.getBoundingClientRect();
  if (!b.width || !b.height) return;
  if (detail.animate) {
    var sx = a.width / b.width, sy = a.height / b.height;
    var dx = a.left - b.left, dy = a.top - b.top;
    detail.animate(
      [{ transform: "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ")", opacity: .35 },
       { transform: "none", opacity: 1 }],
      { duration: 340, easing: "cubic-bezier(.16,1,.3,1)", fill: "none" }
    );
  }
  close.focus({ preventScroll: true });
}
function closeIt(){
  if (!on) return;
  on = false;
  var a = card.getBoundingClientRect();
  var b = detail.getBoundingClientRect();
  function finish(){
    box.classList.remove("is-open");
    card.setAttribute("aria-expanded", "false");
    card.focus({ preventScroll: true });
  }
  if (detail.animate && b.width) {
    var sx = a.width / b.width, sy = a.height / b.height;
    var dx = a.left - b.left, dy = a.top - b.top;
    detail.animate(
      [{ transform: "none", opacity: 1 },
       { transform: "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ")", opacity: .3 }],
      { duration: 260, easing: "cubic-bezier(.4,0,.2,1)", fill: "none" }
    ).finished.then(finish, finish);
  } else { finish(); }
}
card.addEventListener("click", openIt);
close.addEventListener("click", closeIt);
box.addEventListener("keydown", function(e){ if (e.key === "Escape" && on) { e.stopPropagation(); closeIt(); } });`,
  tw: (v) => `<div class="grid w-full max-w-[330px]">
  <button type="button" class="col-start-1 row-start-1 flex items-center gap-2.5 rounded-${v.sh === "pill" ? "full" : "xl"} border border-white/15 bg-[#0f0f13] px-4 py-3 text-left text-zinc-100">
    <span class="grid size-9 place-items-center rounded-xl bg-blue-500/20 font-mono text-[11px] text-blue-300">AK</span>
    <span class="flex flex-col"><b class="text-sm font-semibold">Ada Kessler</b><small class="font-mono text-[9.5px] text-zinc-500">Platform · Berlin</small></span>
    <span class="ml-auto text-[11px] text-zinc-500">↗</span>
  </button>
  <div class="col-start-1 row-start-1 rounded-${v.sh === "pill" ? "3xl" : "xl"} border border-blue-500/30 bg-[#121216] p-3.5">
    <div class="flex items-center gap-2.5"><span class="grid size-[54px] place-items-center rounded-xl bg-blue-500/20 font-mono text-[15px] text-blue-300">AK</span><div><b class="block text-sm font-semibold text-zinc-100">Ada Kessler</b><small class="font-mono text-[9.5px] text-zinc-500">Platform · Berlin</small></div></div>
    <dl class="mt-3 grid grid-cols-3 gap-1.5 text-[11px] text-zinc-100"><div class="rounded-lg bg-white/5 p-1.5"><dt class="font-mono text-[8px] uppercase tracking-widest text-zinc-500">Role</dt><dd class="m-0 mt-0.5">Staff engineer</dd></div><div class="rounded-lg bg-white/5 p-1.5"><dt class="font-mono text-[8px] uppercase tracking-widest text-zinc-500">On call</dt><dd class="m-0 mt-0.5">Week 48</dd></div><div class="rounded-lg bg-white/5 p-1.5"><dt class="font-mono text-[8px] uppercase tracking-widest text-zinc-500">Zone</dt><dd class="m-0 mt-0.5">UTC+1</dd></div></dl>
  </div>
</div>`
});

/* 5 · Spring reorder list · Interactive Tools */
FX({
  cat: "Interactive Tools", slug: "gest-reorder", name: "Spring reorder list", seed: 505, count: 24, tags: "gesture drag reorder sortable list spring keyboard a11y pointer", tall: true,
  note: "Grab a row by its handle and the others step aside by one row height each. The lifted row is the only one with a shadow, so the target slot is never a guess. Dropping commits the new order to the DOM.",
  html: (v) => `<div class="${v.c}">
  <p class="${v.c}-cap"><span>Pipeline order</span><em>drag to reorder</em></p>
  <ol class="${v.c}-list">
    <li class="${v.c}-row" data-row><span class="${v.c}-grip" role="button" tabindex="0" aria-label="Reorder row"><i></i><i></i><i></i></span><b>Lint</b><small>12 s</small><span class="${v.c}-n">01</span></li>
    <li class="${v.c}-row" data-row><span class="${v.c}-grip" role="button" tabindex="0" aria-label="Reorder row"><i></i><i></i><i></i></span><b>Test</b><small>2 m 04 s</small><span class="${v.c}-n">02</span></li>
    <li class="${v.c}-row" data-row><span class="${v.c}-grip" role="button" tabindex="0" aria-label="Reorder row"><i></i><i></i><i></i></span><b>Build</b><small>48 s</small><span class="${v.c}-n">03</span></li>
    <li class="${v.c}-row" data-row><span class="${v.c}-grip" role="button" tabindex="0" aria-label="Reorder row"><i></i><i></i><i></i></span><b>Deploy</b><small>31 s</small><span class="${v.c}-n">04</span></li>
  </ol>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-cap{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 2px 7px;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;opacity:.5}
.${v.c}-cap em{font-style:normal;opacity:.7}
.${v.c}-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px;position:relative}
.${v.c}-row{display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:9px;
  padding:${v.sz === "lg" ? "11px 12px" : v.sz === "sm" ? "8px 9px" : "9px 10px"};
  border-radius:calc(${R(v)} * .6);border:1px solid color-mix(in srgb,currentColor 12%,transparent);
  background:color-mix(in srgb,currentColor 3%,transparent);
  transition:transform 240ms ${SPRING},box-shadow 180ms linear,border-color 140ms linear,background-color 140ms linear;
  will-change:transform}
.${v.c}-row.is-lift{z-index:3;border-color:color-mix(in srgb,var(--accent) 44%,transparent);
  background:color-mix(in srgb,var(--accent) 8%,#101014);
  box-shadow:0 16px 32px -20px rgba(0,0,0,1),0 0 0 1px color-mix(in srgb,var(--accent) 18%,transparent);
  cursor:grabbing}
.${v.c}-row.is-shift{transition:transform 200ms ${OUT}}
.${v.c}-grip{display:grid;grid-template-columns:repeat(2,2px);grid-auto-rows:2px;gap:2px;place-content:center;
  width:22px;height:22px;border-radius:6px;cursor:grab;touch-action:none;flex:none;
  background:color-mix(in srgb,currentColor 5%,transparent)}
.${v.c}-grip i{width:2px;height:2px;border-radius:1px;background:color-mix(in srgb,currentColor 42%,transparent)}
.${v.c}-grip:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-row b{font-size:12.5px;font-weight:600;letter-spacing:-.01em}
.${v.c}-row small{font-family:var(--mono,ui-monospace);font-size:9.5px;opacity:.45}
.${v.c}-n{font-family:var(--mono,ui-monospace);font-size:9px;opacity:.35;min-width:14px;text-align:right}
@media (prefers-reduced-motion:reduce){.${v.c}-row,.${v.c}-row.is-shift{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var list = box.querySelector(".${v.c}-list");
var rows = Array.prototype.slice.call(list.querySelectorAll("[data-row]"));
var drag = null, sy = 0, from = 0, step = 0, target = 0;
function heightOf(){
  var a = rows[0].getBoundingClientRect(), b = rows[1] ? rows[1].getBoundingClientRect() : null;
  return b ? (b.top - a.top) : a.height + 4;
}
function reset(){
  rows.forEach(function(r){ r.style.transform = ""; r.classList.remove("is-shift", "is-lift"); });
}
function start(i, y, ev){
  drag = rows[i]; from = i; target = i; sy = y; step = heightOf();
  drag.classList.add("is-lift");
  if (ev && ev.currentTarget && ev.currentTarget.setPointerCapture && ev.pointerId != null) {
    try { ev.currentTarget.setPointerCapture(ev.pointerId); } catch (err) {}
  }
}
function move(y){
  if (!drag) return;
  var dy = y - sy;
  var want = Math.max(0, Math.min(rows.length - 1, from + Math.round(dy / step)));
  drag.style.transform = "translateY(" + dy + "px)";
  rows.forEach(function(r, i){
    if (r === drag) return;
    var shift = 0;
    if (from < want && i > from && i <= want) shift = -step;
    else if (from > want && i >= want && i < from) shift = step;
    r.classList.add("is-shift");
    r.style.transform = shift ? "translateY(" + shift + "px)" : "";
  });
  target = want;
}
function drop(){
  if (!drag) return;
  var node = drag;
  var ref = rows[target];
  if (ref !== node) {
    if (target > from) ref.parentNode.insertBefore(node, ref.nextSibling);
    else ref.parentNode.insertBefore(node, ref);
  }
  reset();
  rows = Array.prototype.slice.call(list.querySelectorAll("[data-row]"));
  rows.forEach(function(r, i){
    var n = r.querySelector(".${v.c}-n");
    if (n) n.textContent = (i < 9 ? "0" : "") + (i + 1);
  });
  drag = null;
}
rows.forEach(function(row, i){
  var grip = row.querySelector(".${v.c}-grip");
  grip.addEventListener("pointerdown", function(e){ e.preventDefault(); start(i, e.clientY, e); });
  grip.addEventListener("pointermove", function(e){ move(e.clientY); });
  grip.addEventListener("pointerup", drop);
  grip.addEventListener("pointercancel", drop);
  grip.addEventListener("keydown", function(e){
    var dir = e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0;
    if (!dir) return;
    e.preventDefault();
    var to = Math.max(0, Math.min(rows.length - 1, i + dir));
    if (to === i) return;
    var node = rows[i], ref = rows[to];
    if (to > i) ref.parentNode.insertBefore(node, ref.nextSibling);
    else ref.parentNode.insertBefore(node, ref);
    rows = Array.prototype.slice.call(list.querySelectorAll("[data-row]"));
    rows.forEach(function(r, k){
      var n = r.querySelector(".${v.c}-n");
      if (n) n.textContent = (k < 9 ? "0" : "") + (k + 1);
    });
    rows[to].querySelector(".${v.c}-grip").focus();
  });
});`,
  tw: (v) => `<div class="w-full max-w-[320px]">
  <p class="mb-2 flex items-baseline justify-between px-0.5 font-mono text-[8.5px] uppercase tracking-widest text-zinc-500"><span>Pipeline order</span><em class="not-italic opacity-70">drag to reorder</em></p>
  <ol class="m-0 flex list-none flex-col gap-1 p-0">
    <li class="grid grid-cols-[auto_1fr_auto_auto] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2.5"><span class="grid size-[22px] place-items-center rounded-md bg-white/5 font-mono text-[9px] text-zinc-500">⠿</span><b class="text-[12.5px] font-semibold text-zinc-100">Lint</b><small class="font-mono text-[9.5px] text-zinc-500">12 s</small><span class="font-mono text-[9px] text-zinc-600">01</span></li>
    <li class="grid grid-cols-[auto_1fr_auto_auto] items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/10 px-2.5 py-2.5"><span class="grid size-[22px] place-items-center rounded-md bg-white/5 font-mono text-[9px] text-zinc-400">⠿</span><b class="text-[12.5px] font-semibold text-zinc-100">Test</b><small class="font-mono text-[9.5px] text-zinc-500">2 m 04 s</small><span class="font-mono text-[9px] text-zinc-600">02</span></li>
    <li class="grid grid-cols-[auto_1fr_auto_auto] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2.5"><span class="grid size-[22px] place-items-center rounded-md bg-white/5 font-mono text-[9px] text-zinc-500">⠿</span><b class="text-[12.5px] font-semibold text-zinc-100">Build</b><small class="font-mono text-[9.5px] text-zinc-500">48 s</small><span class="font-mono text-[9px] text-zinc-600">03</span></li>
  </ol>
</div>`
});

/* ============================================================
   PACK 2 · KEYBOARD & COMMAND UI
   ============================================================ */

/* 6 · ⌘K command palette · Overlays & Command */
FX({
  cat: "Overlays & Command", slug: "cmd-palette", name: "⌘K command palette", seed: 506, count: 24, tags: "command palette cmdk kbar fuzzy search keyboard shortcut modal overlay", tall: true,
  note: "Type and the list filters by subsequence, so “gtd” keeps “Go to dashboard”. Arrow keys move the highlight, Enter runs the row, Escape clears the query. The footer always shows the three keys that work.",
  html: (v) => `<div class="${v.c}" role="dialog" aria-label="Command palette">
  <div class="${v.c}-bar">
    <span class="${v.c}-k" aria-hidden="true">⌘K</span>
    <input class="${v.c}-in" type="text" placeholder="Type a command or search…" aria-label="Search commands" autocomplete="off" spellcheck="false">
    <span class="${v.c}-n">9</span>
  </div>
  <div class="${v.c}-list" role="listbox" aria-label="Commands">
    <p class="${v.c}-grp">Navigate</p>
    <button class="${v.c}-it" type="button" role="option" aria-selected="false" data-label="Go to dashboard"><span class="${v.c}-ic" aria-hidden="true">▤</span><b>Go to dashboard</b><kbd>G D</kbd></button>
    <button class="${v.c}-it" type="button" role="option" aria-selected="false" data-label="Open pull requests"><span class="${v.c}-ic" aria-hidden="true">⑂</span><b>Open pull requests</b><kbd>G P</kbd></button>
    <button class="${v.c}-it" type="button" role="option" aria-selected="false" data-label="Search the docs"><span class="${v.c}-ic" aria-hidden="true">?</span><b>Search the docs</b><kbd>/</kbd></button>
    <p class="${v.c}-grp">Deploy</p>
    <button class="${v.c}-it" type="button" role="option" aria-selected="false" data-label="Redeploy staging"><span class="${v.c}-ic" aria-hidden="true">↻</span><b>Redeploy staging</b><kbd>D S</kbd></button>
    <button class="${v.c}-it" type="button" role="option" aria-selected="false" data-label="Roll back production"><span class="${v.c}-ic" aria-hidden="true">↩</span><b>Roll back production</b><kbd>D R</kbd></button>
    <button class="${v.c}-it" type="button" role="option" aria-selected="false" data-label="Open the build log"><span class="${v.c}-ic" aria-hidden="true">≡</span><b>Open the build log</b><kbd>D L</kbd></button>
    <p class="${v.c}-grp">Account</p>
    <button class="${v.c}-it" type="button" role="option" aria-selected="false" data-label="Invite a teammate"><span class="${v.c}-ic" aria-hidden="true">+</span><b>Invite a teammate</b><kbd>I T</kbd></button>
    <button class="${v.c}-it" type="button" role="option" aria-selected="false" data-label="Manage billing"><span class="${v.c}-ic" aria-hidden="true">$</span><b>Manage billing</b><kbd>B</kbd></button>
    <button class="${v.c}-it" type="button" role="option" aria-selected="false" data-label="Sign out"><span class="${v.c}-ic" aria-hidden="true">⏻</span><b>Sign out</b><kbd>⇧ Q</kbd></button>
  </div>
  <div class="${v.c}-foot">
    <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
    <span><kbd>↵</kbd> run</span>
    <span><kbd>esc</kbd> clear</span>
    <em class="${v.c}-echo" aria-live="polite"></em>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;display:flex;flex-direction:column;overflow:hidden;
  font-family:"Inter",system-ui,sans-serif;color:inherit;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 15%,transparent);
  background:linear-gradient(180deg,color-mix(in srgb,currentColor 5%,transparent),transparent 28%),#0e0e12;
  box-shadow:0 26px 60px -40px rgba(0,0,0,1)}
.${v.c}-bar{display:flex;align-items:center;gap:8px;padding:9px 11px;
  border-bottom:1px solid color-mix(in srgb,currentColor 11%,transparent)}
.${v.c}-k{flex:none;font-family:var(--mono,ui-monospace);font-size:9px;letter-spacing:.05em;opacity:.6;
  padding:2px 5px;border-radius:4px;border:1px solid color-mix(in srgb,currentColor 16%,transparent)}
.${v.c}-in{flex:1 1 auto;min-width:0;border:0;background:none;outline:none;font:inherit;font-size:12px;color:inherit}
.${v.c}-in::placeholder{color:currentColor;opacity:.35}
.${v.c}-bar:focus-within{box-shadow:inset 0 -1px 0 var(--accent)}
.${v.c}-n{flex:none;font-family:var(--mono,ui-monospace);font-size:9px;opacity:.4;font-variant-numeric:tabular-nums}
.${v.c}-list{flex:1 1 auto;min-height:0;overflow:auto;padding:4px;scrollbar-width:thin}
.${v.c}-grp{margin:6px 0 3px;padding:0 7px;font-family:var(--mono,ui-monospace);font-size:8px;
  letter-spacing:.14em;text-transform:uppercase;opacity:.4}
.${v.c}-grp[hidden]{display:none}
.${v.c}-it{display:flex;align-items:center;gap:8px;width:100%;padding:6px 8px;border:0;border-radius:calc(${R(v)} * .45);
  background:transparent;color:inherit;text-align:left;cursor:pointer;font:inherit;
  transition:background-color 110ms linear}
.${v.c}-it[hidden]{display:none}
.${v.c}-it.is-on{background:color-mix(in srgb,var(--accent) 16%,transparent);
  box-shadow:inset 2px 0 0 var(--accent)}
.${v.c}-ic{display:grid;place-items:center;flex:none;width:18px;height:18px;border-radius:5px;
  background:color-mix(in srgb,currentColor 7%,transparent);font-size:9px;opacity:.7}
.${v.c}-it b{font-size:11.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-it kbd{margin-left:auto;flex:none;font-family:var(--mono,ui-monospace);font-size:8.5px;
  letter-spacing:.06em;opacity:.4}
.${v.c}-foot{display:flex;align-items:center;gap:9px;flex-wrap:wrap;padding:7px 10px;
  border-top:1px solid color-mix(in srgb,currentColor 11%,transparent);
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.04em;opacity:.45}
.${v.c}-foot kbd{display:inline-grid;place-items:center;min-width:13px;height:13px;margin-right:2px;
  padding:0 3px;border-radius:3px;border:1px solid color-mix(in srgb,currentColor 22%,transparent);font-size:8px}
.${v.c}-echo{margin-left:auto;font-style:normal;opacity:0;transition:opacity 140ms linear}
.${v.c}-echo.on{opacity:1;color:var(--accent)}
@media (prefers-reduced-motion:reduce){.${v.c}-it,.${v.c}-echo{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var input = box.querySelector(".${v.c}-in");
var items = Array.prototype.slice.call(box.querySelectorAll(".${v.c}-it"));
var groups = Array.prototype.slice.call(box.querySelectorAll(".${v.c}-grp"));
var countEl = box.querySelector(".${v.c}-n");
var echo = box.querySelector(".${v.c}-echo");
var cur = -1;
function visible(){ return items.filter(function(it){ return !it.hidden; }); }
function mark(list, i){
  list.forEach(function(it, k){
    it.classList.toggle("is-on", k === i);
    it.setAttribute("aria-selected", k === i ? "true" : "false");
  });
  cur = i;
  if (i >= 0 && list[i] && list[i].scrollIntoView) list[i].scrollIntoView({ block: "nearest" });
}
function fuzzy(label, q){
  var a = label.toLowerCase(), b = q.toLowerCase(), j = 0;
  for (var i = 0; i < a.length && j < b.length; i++) if (a[i] === b[j]) j++;
  return j === b.length;
}
function filter(){
  var q = input.value.trim();
  items.forEach(function(it){
    it.hidden = q ? !fuzzy(it.getAttribute("data-label"), q) : false;
  });
  groups.forEach(function(g){
    var n = g.nextElementSibling, any = false;
    while (n && !n.classList.contains("${v.c}-grp")) {
      if (n.classList.contains("${v.c}-it") && !n.hidden) any = true;
      n = n.nextElementSibling;
    }
    g.hidden = !any;
  });
  var list = visible();
  countEl.textContent = String(list.length);
  mark(list, list.length ? 0 : -1);
}
input.addEventListener("input", filter);
input.addEventListener("keydown", function(e){
  var list = visible();
  if (e.key === "ArrowDown") { e.preventDefault(); if (list.length) mark(list, (cur + 1) % list.length); }
  else if (e.key === "ArrowUp") { e.preventDefault(); if (list.length) mark(list, (cur - 1 + list.length) % list.length); }
  else if (e.key === "Enter") {
    e.preventDefault();
    var pick = list[cur] || list[0];
    if (pick) run(pick);
  } else if (e.key === "Escape") {
    e.preventDefault();
    input.value = "";
    echo.classList.remove("on");
    filter();
  }
});
function run(it){
  echo.textContent = "Ran · " + it.getAttribute("data-label");
  echo.classList.add("on");
  it.classList.add("is-on");
  setTimeout(function(){ echo.classList.remove("on"); }, 1600);
}
items.forEach(function(it, i){
  it.addEventListener("click", function(){ run(it); });
  it.addEventListener("pointermove", function(){ mark(visible(), visible().indexOf(it)); });
});
filter();`,
  tw: (v) => `<div class="flex w-full max-w-[340px] flex-col overflow-hidden rounded-${v.sh === "pill" ? "2xl" : "xl"} border border-white/15 bg-[#0e0e12] text-zinc-100 shadow-2xl">
  <div class="flex items-center gap-2 border-b border-white/10 px-3 py-2"><span class="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[9px] text-zinc-400">⌘K</span><span class="text-xs text-zinc-500">Type a command or search…</span><span class="ml-auto font-mono text-[9px] text-zinc-600">9</span></div>
  <div class="max-h-56 overflow-auto p-1">
    <p class="m-0 px-2 pb-1 pt-2 font-mono text-[8px] uppercase tracking-widest text-zinc-500">Navigate</p>
    <div class="flex items-center gap-2 rounded-lg bg-blue-500/15 px-2 py-1.5 shadow-[inset_2px_0_0_#3b82f6]"><span class="grid size-[18px] place-items-center rounded bg-white/[0.07] text-[9px]">▤</span><b class="text-[11.5px] font-medium">Go to dashboard</b><kbd class="ml-auto font-mono text-[8.5px] text-zinc-500">G D</kbd></div>
    <div class="flex items-center gap-2 rounded-lg px-2 py-1.5"><span class="grid size-[18px] place-items-center rounded bg-white/[0.07] text-[9px]">⑂</span><b class="text-[11.5px] font-medium">Open pull requests</b><kbd class="ml-auto font-mono text-[8.5px] text-zinc-500">G P</kbd></div>
  </div>
  <div class="flex items-center gap-2 border-t border-white/10 px-3 py-1.5 font-mono text-[8.5px] text-zinc-500"><span><kbd class="rounded border border-white/20 px-1">↑</kbd><kbd class="rounded border border-white/20 px-1">↓</kbd> move</span><span><kbd class="rounded border border-white/20 px-1">↵</kbd> run</span></div>
</div>`
});

/* 7 · Roving-tabindex action menu · Tabs & popups */
FX({
  cat: "Tabs & popups", slug: "cmd-roving", name: "Roving-tabindex action menu", seed: 507, count: 24, tags: "keyboard roving tabindex menu arrows focus a11y accessibility",
  note: "Five actions, one tab stop. The active row is tabindex 0 and every other row is -1; the arrow keys move focus inside, Home and End jump to the ends, Escape hands focus back to the trigger.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-bar">
    <span class="${v.c}-title">pull/4821</span>
    <button class="${v.c}-tr" type="button" aria-haspopup="menu" aria-expanded="true">⋯ More</button>
  </div>
  <div class="${v.c}-menu" role="menu" aria-label="Pull request actions">
    <button class="${v.c}-it" type="button" role="menuitem" tabindex="0" data-i="0"><span class="${v.c}-k" aria-hidden="true">↵</span>Open the diff<kbd>O</kbd></button>
    <button class="${v.c}-it" type="button" role="menuitem" tabindex="-1" data-i="1"><span class="${v.c}-k" aria-hidden="true">⑂</span>Check out locally<kbd>B</kbd></button>
    <button class="${v.c}-it" type="button" role="menuitem" tabindex="-1" data-i="2"><span class="${v.c}-k" aria-hidden="true">✓</span>Approve changes<kbd>A</kbd></button>
    <button class="${v.c}-it" type="button" role="menuitem" tabindex="-1" data-i="3"><span class="${v.c}-k" aria-hidden="true">✎</span>Request changes<kbd>R</kbd></button>
    <div class="${v.c}-sep" role="separator"></div>
    <button class="${v.c}-it" type="button" role="menuitem" tabindex="-1" data-i="4"><span class="${v.c}-k" aria-hidden="true">⏻</span>Close without merge<kbd>X</kbd></button>
  </div>
  <p class="${v.c}-note"><b>1</b> tab stop · <b>↑↓</b> move · <b>esc</b> back to the trigger</p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:310px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 9px;
  border-radius:${R(v)} ${R(v)} 0 0;border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  border-bottom:0;background:color-mix(in srgb,currentColor 3%,transparent)}
.${v.c}-title{font-family:var(--mono,ui-monospace);font-size:10.5px;opacity:.6}
.${v.c}-tr{padding:4px 8px;border-radius:calc(${R(v)} * .45);border:1px solid color-mix(in srgb,currentColor 18%,transparent);
  background:transparent;color:inherit;font:inherit;font-size:10.5px;font-weight:600;cursor:pointer;
  transition:background-color 120ms linear,border-color 120ms linear}
.${v.c}-tr:hover{background:color-mix(in srgb,currentColor 8%,transparent)}
.${v.c}-tr:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-menu{display:flex;flex-direction:column;gap:1px;padding:4px;
  border-radius:0 0 ${R(v)} ${R(v)};border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:#0f0f13;box-shadow:0 20px 40px -34px rgba(0,0,0,1)}
.${v.c}-it{display:flex;align-items:center;gap:8px;width:100%;padding:7px 8px;border:0;border-radius:calc(${R(v)} * .45);
  background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer;
  outline-offset:-2px;transition:background-color 110ms linear}
.${v.c}-it:hover{background:color-mix(in srgb,currentColor 6%,transparent)}
.${v.c}-it:focus-visible{outline:2px solid var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent)}
.${v.c}-it[aria-checked="true"]{color:var(--accent)}
.${v.c}-k{display:grid;place-items:center;flex:none;width:18px;height:18px;border-radius:5px;
  background:color-mix(in srgb,currentColor 6%,transparent);font-size:9px;opacity:.65}
.${v.c}-it{font-size:11.5px;font-weight:500}
.${v.c}-it kbd{margin-left:auto;font-family:var(--mono,ui-monospace);font-size:8.5px;opacity:.35}
.${v.c}-sep{height:1px;margin:3px 4px;background:color-mix(in srgb,currentColor 10%,transparent)}
.${v.c}-note{margin:8px 2px 0;font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.05em;opacity:.4}
.${v.c}-note b{font-weight:500;opacity:1;color:var(--accent)}
@media (prefers-reduced-motion:reduce){.${v.c}-tr,.${v.c}-it{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var trigger = box.querySelector(".${v.c}-tr");
var menu = box.querySelector(".${v.c}-menu");
var items = Array.prototype.slice.call(menu.querySelectorAll('[role="menuitem"]'));
var active = 0;
function setActive(i, focus){
  active = Math.max(0, Math.min(items.length - 1, i));
  items.forEach(function(it, k){ it.setAttribute("tabindex", k === active ? "0" : "-1"); });
  if (focus) items[active].focus();
}
items.forEach(function(it, i){
  it.addEventListener("focus", function(){ setActive(i, false); });
  it.addEventListener("click", function(){
    var on = it.getAttribute("aria-checked") === "true";
    it.setAttribute("aria-checked", on ? "false" : "true");
    it.querySelector(".${v.c}-k").textContent = on ? "✓" : "✓";
  });
});
menu.addEventListener("keydown", function(e){
  if (e.key === "ArrowDown") { e.preventDefault(); setActive((active + 1) % items.length, true); }
  else if (e.key === "ArrowUp") { e.preventDefault(); setActive((active - 1 + items.length) % items.length, true); }
  else if (e.key === "Home") { e.preventDefault(); setActive(0, true); }
  else if (e.key === "End") { e.preventDefault(); setActive(items.length - 1, true); }
  else if (e.key === "Escape") { e.preventDefault(); trigger.focus(); }
});
trigger.addEventListener("click", function(){
  var open = trigger.getAttribute("aria-expanded") === "true";
  trigger.setAttribute("aria-expanded", open ? "false" : "true");
  menu.style.display = open ? "none" : "";
  if (!open) setActive(0, true);
});`,
  tw: (v) => `<div class="w-full max-w-[310px] text-zinc-100">
  <div class="flex items-center justify-between rounded-t-${v.sh === "pill" ? "2xl" : "lg"} border border-b-0 border-white/10 bg-white/[0.03] px-2.5 py-2"><span class="font-mono text-[10.5px] text-zinc-400">pull/4821</span><button type="button" class="rounded-md border border-white/15 px-2 py-1 text-[10.5px] font-semibold">⋯ More</button></div>
  <div class="flex flex-col gap-px rounded-b-${v.sh === "pill" ? "2xl" : "lg"} border border-white/10 bg-[#0f0f13] p-1">
    <button type="button" role="menuitem" class="flex items-center gap-2 rounded-md px-2 py-2 text-left text-[11.5px] focus-visible:bg-blue-500/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"><span class="grid size-[18px] place-items-center rounded bg-white/[0.06] text-[9px]">↵</span>Open the diff<kbd class="ml-auto font-mono text-[8.5px] text-zinc-500">O</kbd></button>
    <button type="button" role="menuitem" class="flex items-center gap-2 rounded-md px-2 py-2 text-left text-[11.5px]"><span class="grid size-[18px] place-items-center rounded bg-white/[0.06] text-[9px]">⑂</span>Check out locally<kbd class="ml-auto font-mono text-[8.5px] text-zinc-500">B</kbd></button>
    <button type="button" role="menuitem" class="flex items-center gap-2 rounded-md px-2 py-2 text-left text-[11.5px]"><span class="grid size-[18px] place-items-center rounded bg-white/[0.06] text-[9px]">✓</span>Approve changes<kbd class="ml-auto font-mono text-[8.5px] text-zinc-500">A</kbd></button>
  </div>
</div>`
});

/* 8 · Focus-ring showcase · Forms */
FX({
  cat: "Forms", slug: "cmd-focus", name: "Focus-ring showcase", seed: 508, count: 24, tags: "focus ring focus-visible keyboard a11y accessibility outline form",
  note: "The ring is :focus-visible, so a mouse press never paints it and a Tab always does. 2 px of accent, 2 px of offset and a dark halo underneath keeps it visible on any surface, including this one.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head">
    <span class="${v.c}-lbl">Keyboard ring</span>
    <button class="${v.c}-peek" type="button" aria-pressed="false">Preview rings</button>
  </div>
  <label class="${v.c}-f"><span>Workspace handle</span><input type="text" value="ada-k" spellcheck="false" aria-label="Workspace handle"><em class="${v.c}-ok" aria-hidden="true">✓</em></label>
  <div class="${v.c}-row">
    <button class="${v.c}-b" type="button">Create workspace</button>
    <a class="${v.c}-a" href="#" >Read the naming rules</a>
  </div>
  <p class="${v.c}-note">Tab through all three · <b>esc</b> leaves the field</p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:9px}
.${v.c}-lbl{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.13em;text-transform:uppercase;opacity:.5}
.${v.c}-peek{padding:4px 8px;border-radius:999px;border:1px solid color-mix(in srgb,currentColor 20%,transparent);
  background:transparent;color:inherit;font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.06em;
  text-transform:uppercase;cursor:pointer;opacity:.7;transition:opacity 120ms linear,border-color 120ms linear}
.${v.c}-peek:hover{opacity:1;border-color:color-mix(in srgb,currentColor 44%,transparent)}
.${v.c}-peek[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent);opacity:1}
.${v.c}-f{position:relative;display:block;margin-bottom:9px}
.${v.c}-f span{display:block;margin-bottom:4px;font-size:10px;font-weight:600;opacity:.6}
.${v.c}-f input{width:100%;padding:8px 30px 8px 10px;border-radius:calc(${R(v)} * .5);
  border:1px solid color-mix(in srgb,currentColor 18%,transparent);background:color-mix(in srgb,currentColor 3%,transparent);
  color:inherit;font:inherit;font-size:12px;outline:none}
.${v.c}-ok{position:absolute;right:9px;bottom:8px;font-size:10px;color:#34d399}
.${v.c}-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.${v.c}-b{padding:8px 12px;border-radius:calc(${R(v)} * .5);border:0;${fill(v)};
  font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;
  transition:transform 130ms ${OUT},background-color 130ms linear}
.${v.c}-b:active{transform:scale(.98)}
@media (hover:hover) and (pointer:fine){.${v.c}-b:hover{${fillHover(v)}}}
.${v.c}-a{font-size:11px;font-weight:500;color:inherit;opacity:.6;text-decoration:none;
  border-bottom:1px solid color-mix(in srgb,currentColor 26%,transparent);padding-bottom:1px}
.${v.c}-a:hover{opacity:1}
.${v.c}-note{margin:10px 0 0;font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.04em;opacity:.35}
.${v.c}-note b{font-weight:500;opacity:1;color:var(--accent)}
/* one ring, three controls, drawn outside the box so a clipping parent cannot hide it */
.${v.c}-f input:focus-visible,.${v.c}-b:focus-visible,.${v.c}-a:focus-visible,.${v.c}-peek:focus-visible{
  outline:2px solid var(--accent);outline-offset:2px;
  box-shadow:0 0 0 5px rgba(9,9,11,.9)}
.${v.c}.is-demo .${v.c}-f input,.${v.c}.is-demo .${v.c}-b,.${v.c}.is-demo .${v.c}-a{
  outline:2px solid var(--accent);outline-offset:2px;box-shadow:0 0 0 5px rgba(9,9,11,.9)}
@media (prefers-reduced-motion:reduce){.${v.c}-b{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var peek = box.querySelector(".${v.c}-peek");
peek.addEventListener("click", function(){
  var on = peek.getAttribute("aria-pressed") === "true";
  peek.setAttribute("aria-pressed", on ? "false" : "true");
  box.classList.toggle("is-demo", !on);
});`,
  tw: (v) => `<div class="w-full max-w-[330px]">
  <div class="mb-2 flex items-center justify-between"><span class="font-mono text-[8.5px] uppercase tracking-widest text-zinc-500">Keyboard ring</span><button type="button" class="rounded-full border border-white/20 px-2 py-1 font-mono text-[8.5px] uppercase tracking-wide text-zinc-400">Preview rings</button></div>
  <label class="block"><span class="mb-1 block text-[10px] font-semibold text-zinc-400">Workspace handle</span><input value="ada-k" class="w-full rounded-lg border border-white/20 bg-white/[0.03] px-2.5 py-2 text-xs text-zinc-100 outline-none focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"></label>
  <div class="mt-2.5 flex flex-wrap items-center gap-2.5"><button type="button" class="rounded-lg bg-blue-600 px-3 py-2 text-[11.5px] font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500">Create workspace</button><a href="#" class="border-b border-white/25 pb-px text-[11px] text-zinc-400 no-underline">Read the naming rules</a></div>
</div>`
});

/* 9 · Reduced-motion transition pair · Hover effects */
FX({
  cat: "Hover effects", slug: "cmd-motion", name: "Reduced-motion transition pair", seed: 509, count: 24, tags: "reduced motion prefers-reduced-motion transition accessibility animation",
  note: "One state change, two timelines. With motion allowed the panel travels 10 px and fades; with motion reduced the travel is gone and only the opacity moves. The badge reads the machine's real preference.",
  html: (v) => `<div class="${v.c} is-open" data-motion="full">
  <div class="${v.c}-head">
    <span class="${v.c}-badge"><i aria-hidden="true"></i><b>motion: full</b></span>
    <button class="${v.c}-tog" type="button" aria-pressed="false">Simulate reduce</button>
  </div>
  <div class="${v.c}-panel">
    <div class="${v.c}-top">
      <span class="${v.c}-mark" aria-hidden="true">◆</span>
      <span class="${v.c}-ttl">Activity<small>3 new events</small></span>
      <button class="${v.c}-open" type="button" aria-expanded="true">Toggle</button>
    </div>
    <div class="${v.c}-body">
      <p>Deploy finished in 48 s.</p>
      <p>Billing worker restarted.</p>
      <p>Search index rebuilt.</p>
    </div>
  </div>
  <p class="${v.c}-note">This machine asks for <b class="${v.c}-pref">no-preference</b></p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;color:inherit;
  --travel:10px;--dur:320ms}
.${v.c}[data-motion="reduce"]{--travel:0px;--dur:1ms}
.${v.c}-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.${v.c}-badge{display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border-radius:999px;
  background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--accent);
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.08em;text-transform:uppercase}
.${v.c}-badge i{width:5px;height:5px;border-radius:50%;background:currentColor}
.${v.c}-badge b{font-weight:500}
.${v.c}-tog{padding:4px 9px;border-radius:999px;border:1px solid color-mix(in srgb,currentColor 20%,transparent);
  background:transparent;color:inherit;font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.06em;
  text-transform:uppercase;cursor:pointer;opacity:.7;transition:opacity 120ms linear}
.${v.c}-tog:hover{opacity:1}
.${v.c}-tog[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent);opacity:1}
.${v.c}-panel{border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  background:color-mix(in srgb,currentColor 3%,transparent);overflow:hidden}
.${v.c}-top{display:flex;align-items:center;gap:9px;padding:${P(v)}}
.${v.c}-mark{display:grid;place-items:center;width:22px;height:22px;border-radius:6px;flex:none;
  background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent);font-size:8px}
.${v.c}-ttl{display:flex;flex-direction:column;gap:1px;font-size:11.5px;font-weight:600;letter-spacing:-.01em}
.${v.c}-ttl small{font-family:var(--mono,ui-monospace);font-size:9px;font-weight:400;opacity:.45}
.${v.c}-open{margin-left:auto;padding:4px 9px;border-radius:calc(${R(v)} * .4);
  border:1px solid color-mix(in srgb,currentColor 18%,transparent);background:transparent;color:inherit;
  font:inherit;font-size:10px;font-weight:600;cursor:pointer}
.${v.c}-body{display:flex;flex-direction:column;gap:1px;padding:0 12px 12px;
  opacity:0;transform:translateY(calc(var(--travel) * -1));
  transition:opacity var(--dur) ${OUT},transform var(--dur) ${OUT}}
.${v.c}.is-open .${v.c}-body{opacity:1;transform:none}
.${v.c}-body p{margin:0;padding:5px 0;font-size:10.5px;opacity:.65;
  border-top:1px solid color-mix(in srgb,currentColor 8%,transparent)}
.${v.c}-note{margin:8px 0 0;font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.04em;opacity:.35}
.${v.c}-note b{font-weight:500;color:var(--accent);opacity:1}
@media (prefers-reduced-motion:reduce){
  .${v.c}{--travel:0px;--dur:1ms}
  .${v.c}-body{transition:opacity 1ms linear}
}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var tog = box.querySelector(".${v.c}-tog");
var open = box.querySelector(".${v.c}-open");
var badge = box.querySelector(".${v.c}-badge b");
var pref = box.querySelector(".${v.c}-pref");
var mq = null;
try { mq = window.matchMedia("(prefers-reduced-motion: reduce)"); } catch (e) {}
if (mq) pref.textContent = mq.matches ? "reduce" : "no-preference";
function mode(name){
  box.setAttribute("data-motion", name);
  badge.textContent = "motion: " + name;
  var reduce = name === "reduce";
  tog.setAttribute("aria-pressed", reduce ? "true" : "false");
  tog.textContent = reduce ? "Restore motion" : "Simulate reduce";
}
tog.addEventListener("click", function(){
  mode(box.getAttribute("data-motion") === "reduce" ? "full" : "reduce");
});
open.addEventListener("click", function(){
  var on = open.getAttribute("aria-expanded") === "true";
  open.setAttribute("aria-expanded", on ? "false" : "true");
  box.classList.toggle("is-open", !on);
});`,
  tw: (v) => `<div class="w-full max-w-[320px] text-zinc-100">
  <div class="mb-2 flex items-center justify-between"><span class="rounded-full bg-blue-500/15 px-2 py-1 font-mono text-[8.5px] uppercase tracking-widest text-blue-300">motion: full</span><button type="button" class="rounded-full border border-white/20 px-2 py-1 font-mono text-[8.5px] uppercase tracking-wide text-zinc-400">Simulate reduce</button></div>
  <div class="overflow-hidden rounded-${v.sh === "pill" ? "2xl" : "xl"} border border-white/15 bg-white/[0.03]">
    <div class="flex items-center gap-2.5 px-3.5 py-3"><span class="grid size-[22px] place-items-center rounded-md bg-blue-500/15 text-[8px] text-blue-300">◆</span><span class="flex flex-col text-[11.5px] font-semibold">Activity<small class="font-mono text-[9px] font-normal text-zinc-500">3 new events</small></span><button type="button" class="ml-auto rounded-md border border-white/20 px-2 py-1 text-[10px] font-semibold">Toggle</button></div>
    <div class="flex flex-col gap-px px-3 pb-3 opacity-100"><p class="m-0 border-t border-white/10 py-1.5 text-[10.5px] text-zinc-400">Deploy finished in 48 s.</p><p class="m-0 border-t border-white/10 py-1.5 text-[10.5px] text-zinc-400">Billing worker restarted.</p></div>
  </div>
</div>`
});

/* 10 · Shortcut keycap tester · Badges & Chips */
FX({
  cat: "Badges & Chips", slug: "cmd-keys", name: "Shortcut keycap tester", seed: 510, count: 24, tags: "keyboard shortcut keycap kbd hints combo keys tester",
  note: "A real key test, not a picture of keys. Focus the tester and press a combo: the keycap depresses 2 px and the line underneath echoes what the browser actually reported.",
  html: (v) => `<div class="${v.c}" tabindex="0" role="group" aria-label="Shortcut tester">
  <div class="${v.c}-keys">
    <button class="${v.c}-key" type="button" data-combo="⌘K"><kbd>⌘</kbd><kbd>K</kbd><span>command menu</span></button>
    <button class="${v.c}-key" type="button" data-combo="⇧⌘P"><kbd>⇧</kbd><kbd>⌘</kbd><kbd>P</kbd><span>palette</span></button>
    <button class="${v.c}-key" type="button" data-combo="⌥↑"><kbd>⌥</kbd><kbd>↑</kbd><span>move line</span></button>
    <button class="${v.c}-key" type="button" data-combo="⏎"><kbd>⏎</kbd><span>run</span></button>
  </div>
  <p class="${v.c}-echo"><span class="${v.c}-hint">Focus here and press a shortcut</span><b aria-live="polite"></b></p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:330px;padding:11px;border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif;color:inherit;cursor:default;
  border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:color-mix(in srgb,currentColor 2.5%,transparent);outline-offset:3px}
.${v.c}:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.${v.c}-keys{display:flex;flex-wrap:wrap;gap:6px}
.${v.c}-key{display:inline-flex;align-items:center;gap:3px;padding:3px 7px 4px;border:0;background:transparent;
  color:inherit;font:inherit;cursor:pointer;border-radius:6px}
.${v.c}-key>span{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.09em;text-transform:uppercase;
  opacity:.38;margin-left:4px}
.${v.c}-key kbd{display:inline-grid;place-items:center;min-width:19px;height:20px;padding:0 4px;
  border-radius:5px;border:1px solid color-mix(in srgb,currentColor 20%,transparent);
  border-bottom-width:2px;background:color-mix(in srgb,currentColor 5%,transparent);
  font-family:var(--mono,ui-monospace);font-size:10px;line-height:1;
  box-shadow:inset 0 1px 0 color-mix(in srgb,currentColor 8%,transparent);
  transition:transform 90ms ${OUT},border-bottom-width 90ms linear,background-color 90ms linear}
.${v.c}-key.is-down kbd{transform:translateY(2px);border-bottom-width:1px;
  background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}
.${v.c}-key:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-echo{display:flex;align-items:baseline;gap:7px;margin:9px 0 0;padding-top:7px;
  border-top:1px solid color-mix(in srgb,currentColor 9%,transparent);
  font-family:var(--mono,ui-monospace);font-size:9px;min-height:18px}
.${v.c}-hint{opacity:.35}
.${v.c}-echo b{font-weight:500;color:var(--accent);letter-spacing:.04em}
.${v.c}-echo.has b{opacity:1}
@media (prefers-reduced-motion:reduce){.${v.c}-key kbd{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var keys = Array.prototype.slice.call(box.querySelectorAll(".${v.c}-key"));
var echo = box.querySelector(".${v.c}-echo");
var out = echo.querySelector("b");
var hint = echo.querySelector(".${v.c}-hint");
function flash(combo){
  var hit = null;
  keys.forEach(function(k){ if (k.getAttribute("data-combo") === combo) hit = k; });
  if (hit) {
    hit.classList.add("is-down");
    setTimeout(function(){ hit.classList.remove("is-down"); }, 220);
  }
  hint.hidden = true;
  echo.classList.add("has");
  out.textContent = combo + (hit ? " · matched" : " · no action");
}
function label(e){
  var mods = (e.metaKey ? "⌘" : "") + (e.ctrlKey ? "⌃" : "") + (e.altKey ? "⌥" : "") + (e.shiftKey ? "⇧" : "");
  var k = e.key;
  if (k === " " || k === "Spacebar") k = "Space";
  if (k.length === 1) k = k.toUpperCase();
  if (k === "Enter") k = "⏎";
  if (k === "ArrowUp") k = "↑";
  if (k === "ArrowDown") k = "↓";
  if (k === "ArrowLeft") k = "←";
  if (k === "ArrowRight") k = "→";
  if (["Meta","Control","Alt","Shift","⌘","⌃","⌥","⇧"].indexOf(e.key) !== -1) return "";
  return mods + k;
}
box.addEventListener("keydown", function(e){
  var combo = label(e);
  if (!combo) return;
  if (e.key === "Enter" || e.key === " ") {
    var on = document.activeElement;
    if (on && on.classList && on.classList.contains("${v.c}-key")) return;
  }
  e.preventDefault();
  flash(combo);
});
keys.forEach(function(k){
  k.addEventListener("click", function(){ flash(k.getAttribute("data-combo")); });
});`,
  tw: (v) => `<div class="w-full max-w-[330px] rounded-${v.sh === "pill" ? "2xl" : "xl"} border border-white/10 bg-white/[0.025] p-3">
  <div class="flex flex-wrap gap-1.5">
    <button type="button" class="inline-flex items-center gap-0.5 rounded-md px-1.5 py-1"><kbd class="grid h-5 min-w-[19px] place-items-center rounded border border-b-2 border-white/20 bg-white/5 font-mono text-[10px]">⌘</kbd><kbd class="grid h-5 min-w-[19px] place-items-center rounded border border-b-2 border-white/20 bg-white/5 font-mono text-[10px]">K</kbd><span class="ml-1 font-mono text-[8px] uppercase tracking-widest text-zinc-500">command menu</span></button>
    <button type="button" class="inline-flex items-center gap-0.5 rounded-md px-1.5 py-1"><kbd class="grid h-5 min-w-[19px] place-items-center rounded border border-b-2 border-white/20 bg-white/5 font-mono text-[10px]">⇧</kbd><kbd class="grid h-5 min-w-[19px] place-items-center rounded border border-b-2 border-white/20 bg-white/5 font-mono text-[10px]">⌘</kbd><kbd class="grid h-5 min-w-[19px] place-items-center rounded border border-b-2 border-white/20 bg-white/5 font-mono text-[10px]">P</kbd><span class="ml-1 font-mono text-[8px] uppercase tracking-widest text-zinc-500">palette</span></button>
  </div>
  <p class="m-0 mt-2.5 border-t border-white/10 pt-2 font-mono text-[9px] text-zinc-500">Focus here and press a shortcut</p>
</div>`
});

/* ============================================================
   PACK 3 · DATA & SAAS MICRO-UI
   ============================================================ */

/* A deterministic 12-point series per variant, so every sparkline and
   bar chart in the family is shaped differently. */
function series(seed, n, base) {
  var out = [];
  var s = (seed + 3) * 7919;
  for (var i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280;
    out.push(base + (s / 233280) * 26 + i * 2.4);
  }
  return out;
}
function linePoints(vals, w, h, pad) {
  var hi = Math.max.apply(null, vals), lo = Math.min.apply(null, vals);
  var span = Math.max(1, hi - lo);
  return vals.map(function (v, i) {
    var x = pad + (i * (w - pad * 2)) / (vals.length - 1);
    var y = h - pad - ((v - lo) / span) * (h - pad * 2);
    return x.toFixed(1) + "," + y.toFixed(1);
  }).join(" ");
}

/* 11 · Hover-scrubbing sparkline · Bento & Pricing */
FX({
  cat: "Bento & Pricing", slug: "data-spark", name: "Hover-scrubbing sparkline", seed: 511, count: 24, tags: "sparkline chart data hover scrub tooltip analytics saas micro-ui",
  note: "Pointer moves over the plot and the readout follows the nearest sample, not the nearest pixel: the dot snaps to the data, so the number and the mark never disagree. Leaving the plot restores the live value.",
  html: (v) => {
    var vals = series(v.i * 3 + 1, 12, 24);
    var pts = linePoints(vals, 100, 56, 3);
    var nums = vals.map(function (x) { return Math.round(1200 + x * 26); });
    var times = ["-55m", "-50m", "-45m", "-40m", "-35m", "-30m", "-25m", "-20m", "-15m", "-10m", "-5m", "now"];
    return `<div class="${v.c}">
  <div class="${v.c}-top">
    <span class="${v.c}-lbl">Requests / min</span>
    <span class="${v.c}-delta">+12.4%</span>
  </div>
  <div class="${v.c}-big"><b data-live>${nums[nums.length - 1].toLocaleString("en-US")}</b><span data-time>now</span></div>
  <div class="${v.c}-plot" data-points="${pts}" data-nums="${nums.join(",")}" data-times="${times.join(",")}">
    <svg viewBox="0 0 100 56" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="${v.c}-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--accent)" stop-opacity=".26"/>
          <stop offset="1" stop-color="var(--accent)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <polygon fill="url(#${v.c}-fill)" points="3,53 ${pts} 97,53"/>
      <polyline fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" points="${pts}"/>
      <line class="${v.c}-cross" x1="0" x2="0" y1="2" y2="54" stroke="currentColor" stroke-opacity=".25" stroke-width=".8" stroke-dasharray="2 2"/>
      <circle class="${v.c}-dot" cx="97" cy="10" r="2.6" fill="var(--accent)" stroke="#0b0b0e" stroke-width="1.2"/>
    </svg>
  </div>
  <p class="${v.c}-foot"><span>last 60 min</span><span>5.2% error budget used</span></p>
</div>`;
  },
  css: (v) => `.${v.c}{width:100%;max-width:320px;padding:${v.sz === "lg" ? "14px" : "11px"};border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif;color:inherit;
  border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:linear-gradient(180deg,color-mix(in srgb,currentColor 4%,transparent),transparent 60%)}
.${v.c}-top{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.${v.c}-lbl{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;opacity:.5}
.${v.c}-delta{font-family:var(--mono,ui-monospace);font-size:9px;padding:1px 5px;border-radius:4px;
  background:color-mix(in srgb,#34d399 16%,transparent);color:#6ee7b7}
.${v.c}-big{display:flex;align-items:baseline;gap:7px;margin:3px 0 2px}
.${v.c}-big b{font-size:${v.sz === "lg" ? "26px" : "22px"};font-weight:600;letter-spacing:-.03em;
  font-variant-numeric:tabular-nums;line-height:1.1}
.${v.c}-big span{font-family:var(--mono,ui-monospace);font-size:9px;opacity:.4}
.${v.c}-plot{position:relative;height:74px;margin:2px -2px 0;cursor:crosshair;touch-action:none}
.${v.c}-plot svg{display:block;width:100%;height:100%;overflow:visible}
.${v.c}-cross,.${v.c}-dot{opacity:0;transition:opacity 90ms linear}
.${v.c}-plot.is-live .${v.c}-cross,.${v.c}-plot.is-live .${v.c}-dot{opacity:1}
.${v.c}-foot{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:4px 0 0;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.03em;opacity:.35}
@media (prefers-reduced-motion:reduce){.${v.c}-cross,.${v.c}-dot{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var plot = box.querySelector(".${v.c}-plot");
var line = box.querySelector(".${v.c}-cross");
var dot = box.querySelector(".${v.c}-dot");
var big = box.querySelector("[data-live]");
var time = box.querySelector("[data-time]");
var pts = plot.getAttribute("data-points").split(" ").map(function(p){ return p.split(",").map(Number); });
var nums = plot.getAttribute("data-nums").split(",");
var times = plot.getAttribute("data-times").split(",");
var rest = { v: big.textContent, t: time.textContent };
function move(e){
  var r = plot.getBoundingClientRect();
  var rel = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
  var i = Math.round(rel * (pts.length - 1));
  var p = pts[i];
  line.setAttribute("x1", p[0]);
  line.setAttribute("x2", p[0]);
  dot.setAttribute("cx", p[0]);
  dot.setAttribute("cy", p[1]);
  plot.classList.add("is-live");
  big.textContent = Number(nums[i]).toLocaleString("en-US");
  time.textContent = times[i];
}
plot.addEventListener("pointermove", move);
plot.addEventListener("pointerdown", move);
plot.addEventListener("pointerleave", function(){
  plot.classList.remove("is-live");
  big.textContent = rest.v;
  time.textContent = rest.t;
  var last = pts[pts.length - 1];
  dot.setAttribute("cx", last[0]);
  dot.setAttribute("cy", last[1]);
});`,
  tw: (v) => `<div class="w-full max-w-[320px] rounded-${v.sh === "pill" ? "2xl" : "xl"} border border-white/15 bg-white/[0.02] p-3">
  <div class="flex items-baseline justify-between"><span class="font-mono text-[8.5px] uppercase tracking-widest text-zinc-500">Requests / min</span><span class="rounded bg-emerald-400/15 px-1.5 py-px font-mono text-[9px] text-emerald-300">+12.4%</span></div>
  <div class="mt-1 flex items-baseline gap-2"><b class="text-[22px] font-semibold leading-none tracking-tight">46,920</b><span class="font-mono text-[9px] text-zinc-500">now</span></div>
  <svg viewBox="0 0 100 56" preserveAspectRatio="none" class="mt-1 h-[74px] w-full"><polygon fill="rgba(59,130,246,.18)" points="3,53 3,38 12,34 21,36 30,28 39,31 48,24 57,27 66,20 75,23 84,16 93,19 97,12 97,53"/><polyline fill="none" stroke="#60a5fa" stroke-width="1.6" points="3,38 12,34 21,36 30,28 39,31 48,24 57,27 66,20 75,23 84,16 93,19 97,12"/></svg>
</div>`
});

/* 12 · Skeleton-to-content blur crossfade · Loaders & Spinners */
FX({
  cat: "Loaders & Spinners", slug: "data-skeleton", name: "Skeleton-to-content blur crossfade", seed: 512, count: 24, tags: "skeleton loading placeholder shimmer crossfade blur async saas", tall: true,
  note: "Skeleton and content share one grid cell, so the card never changes height. Each layer fades through 2 px of blur in 180 ms, and the refetch button disables itself while the request runs.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-top">
    <span class="${v.c}-ttl">Weekly revenue</span>
    <button class="${v.c}-b" type="button">Refetch</button>
  </div>
  <div class="${v.c}-stage">
    <div class="${v.c}-sk" aria-hidden="true">
      <span class="${v.c}-sl w70"></span>
      <span class="${v.c}-sl w44 ${v.c}-sl--big"></span>
      <span class="${v.c}-sl w90"></span>
      <span class="${v.c}-sl w62"></span>
      <div class="${v.c}-srow"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    </div>
    <div class="${v.c}-ct">
      <span class="${v.c}-k">Total this week</span>
      <b class="${v.c}-num" data-num>$48,210</b>
      <span class="${v.c}-sub" data-sub>+8.2% on last week · updated 14:32</span>
      <div class="${v.c}-bars" aria-hidden="true"><i style="--h:38%"></i><i style="--h:56%"></i><i style="--h:47%"></i><i style="--h:72%"></i><i style="--h:64%"></i><i style="--h:88%"></i></div>
    </div>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;color:inherit;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:color-mix(in srgb,currentColor 2.5%,transparent);padding:11px}
.${v.c}-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.${v.c}-ttl{font-size:11.5px;font-weight:600;letter-spacing:-.01em}
.${v.c}-b{padding:4px 9px;border-radius:999px;border:1px solid color-mix(in srgb,currentColor 20%,transparent);
  background:transparent;color:inherit;font:inherit;font-size:9.5px;font-weight:600;cursor:pointer;
  transition:opacity 120ms linear,border-color 120ms linear,transform 120ms ${OUT}}
.${v.c}-b:hover{border-color:color-mix(in srgb,currentColor 44%,transparent)}
.${v.c}-b:active{transform:scale(.97)}
.${v.c}-b:disabled{opacity:.45;cursor:progress}
.${v.c}-stage{position:relative;display:grid;min-height:124px}
.${v.c}-stage>*{grid-area:1/1}
.${v.c}-sk{display:flex;flex-direction:column;gap:7px;justify-content:center;
  opacity:0;filter:blur(2px);transition:opacity 180ms linear,filter 180ms linear}
.${v.c}-sl{display:block;height:8px;border-radius:4px;
  background:linear-gradient(90deg,currentColor 8%,currentColor 14%,currentColor 8%) 0 0/220% 100%;
  color:inherit;opacity:.14;animation:${v.c}-shim 1.2s linear infinite}
.${v.c}-sl--big{height:22px;border-radius:6px}
.${v.c}-sl.w70{width:70%}.${v.c}-sl.w44{width:44%}.${v.c}-sl.w90{width:90%}.${v.c}-sl.w62{width:62%}
@keyframes ${v.c}-shim{to{background-position:-120% 0}}
.${v.c}-srow{display:flex;align-items:flex-end;gap:5px;height:34px;margin-top:3px}
.${v.c}-srow i{flex:1;height:100%;border-radius:3px;background:currentColor;opacity:.1}
.${v.c}-ct{display:flex;flex-direction:column;gap:1px;justify-content:center;
  opacity:1;filter:blur(0);transition:opacity 180ms linear,filter 180ms linear}
.${v.c}.is-loading .${v.c}-sk{opacity:1;filter:blur(0)}
.${v.c}.is-loading .${v.c}-ct{opacity:0;filter:blur(2px)}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;opacity:.45}
.${v.c}-num{font-size:${v.sz === "lg" ? "26px" : "22px"};font-weight:600;letter-spacing:-.035em;
  font-variant-numeric:tabular-nums;line-height:1.15}
.${v.c}-sub{font-family:var(--mono,ui-monospace);font-size:9px;opacity:.45}
.${v.c}-bars{display:flex;align-items:flex-end;gap:5px;height:38px;margin-top:8px}
.${v.c}-bars i{flex:1;height:var(--h);border-radius:3px 3px 1px 1px;
  background:linear-gradient(180deg,var(--accent),color-mix(in srgb,var(--accent) 30%,transparent));
  transform-origin:50% 100%;animation:${v.c}-grow 520ms ${OUT} both}
.${v.c}-bars i:nth-child(2){animation-delay:40ms}
.${v.c}-bars i:nth-child(3){animation-delay:80ms}
.${v.c}-bars i:nth-child(4){animation-delay:120ms}
.${v.c}-bars i:nth-child(5){animation-delay:160ms}
.${v.c}-bars i:nth-child(6){animation-delay:200ms}
@keyframes ${v.c}-grow{from{transform:scaleY(.2);opacity:.3}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){
  .${v.c}-sk,.${v.c}-ct{transition:opacity 1ms linear,filter 1ms linear}
  .${v.c}-sl{animation:none}
  .${v.c}-bars i{animation:none}
}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var btn = box.querySelector(".${v.c}-b");
var num = box.querySelector("[data-num]");
var sub = box.querySelector("[data-sub]");
var runs = 0;
btn.addEventListener("click", function(){
  if (box.classList.contains("is-loading")) return;
  btn.disabled = true;
  box.classList.add("is-loading");
  setTimeout(function(){
    runs++;
    var total = 48210 + runs * 1470;
    num.textContent = "$" + total.toLocaleString("en-US");
    sub.textContent = "+" + (8.2 + runs * 0.4).toFixed(1) + "% on last week · updated just now";
    box.classList.remove("is-loading");
    btn.disabled = false;
  }, 1100);
});`,
  tw: (v) => `<div class="w-full max-w-[320px] rounded-${v.sh === "pill" ? "2xl" : "xl"} border border-white/15 bg-white/[0.02] p-3">
  <div class="mb-2 flex items-center justify-between"><span class="text-[11.5px] font-semibold">Weekly revenue</span><button type="button" class="rounded-full border border-white/20 px-2 py-1 text-[9.5px] font-semibold">Refetch</button></div>
  <div class="grid min-h-[124px]"><div class="col-start-1 row-start-1 flex flex-col justify-center gap-2"><span class="h-2 w-[70%] animate-pulse rounded bg-white/10"></span><span class="h-5 w-[44%] animate-pulse rounded bg-white/10"></span></div><div class="col-start-1 row-start-1 flex flex-col justify-center opacity-0"><b class="text-[22px] font-semibold">$48,210</b><span class="font-mono text-[9px] text-zinc-500">+8.2% on last week</span></div></div>
</div>`
});

/* 13 · Inline click-to-edit cell · Interactive Tools */
FX({
  cat: "Interactive Tools", slug: "data-cell", name: "Inline click-to-edit cell", seed: 513, count: 24, tags: "table cell inline edit editable spreadsheet input saas", tall: true,
  note: "The cell becomes an input sized to its own text, so the row never reflows. Enter commits, Escape puts the old value back, and blur commits the same way a spreadsheet does.",
  html: (v) => `<div class="${v.c}">
  <p class="${v.c}-cap"><span>Seats</span><em>click a number</em></p>
  <table class="${v.c}-t">
    <thead><tr><th scope="col">Team</th><th scope="col">Seats</th><th scope="col">Plan</th></tr></thead>
    <tbody>
      <tr><td>Platform</td><td><button class="${v.c}-cell" type="button" data-val="24" aria-label="Edit seats for Platform">24</button></td><td><span class="${v.c}-tag">Scale</span></td></tr>
      <tr><td>Design</td><td><button class="${v.c}-cell" type="button" data-val="12" aria-label="Edit seats for Design">12</button></td><td><span class="${v.c}-tag">Team</span></td></tr>
      <tr><td>Support</td><td><button class="${v.c}-cell" type="button" data-val="8" aria-label="Edit seats for Support">8</button></td><td><span class="${v.c}-tag">Team</span></td></tr>
    </tbody>
  </table>
  <p class="${v.c}-sum">Total <b data-sum>44</b> seats</p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-cap{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 2px 6px;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;opacity:.5}
.${v.c}-cap em{font-style:normal;opacity:.7}
.${v.c}-t{width:100%;border-collapse:collapse;font-size:11.5px}
.${v.c}-t th{text-align:left;padding:0 6px 5px;font-family:var(--mono,ui-monospace);font-size:8px;
  letter-spacing:.1em;text-transform:uppercase;font-weight:500;opacity:.4;
  border-bottom:1px solid color-mix(in srgb,currentColor 12%,transparent)}
.${v.c}-t td{padding:0;border-bottom:1px solid color-mix(in srgb,currentColor 7%,transparent)}
.${v.c}-t td:first-child{padding:0 6px;font-weight:500}
.${v.c}-t td:nth-child(2){width:74px}
.${v.c}-t td:last-child{padding:0 6px;width:62px}
.${v.c}-t tr:hover td{background:color-mix(in srgb,currentColor 3%,transparent)}
.${v.c}-t tbody tr:last-child td{border-bottom:0}
.${v.c}-cell{position:relative;display:block;width:100%;padding:6px 6px;border:0;border-radius:4px;
  background:transparent;color:inherit;font:inherit;font-variant-numeric:tabular-nums;text-align:left;cursor:text}
.${v.c}-cell::after{content:"";position:absolute;inset:2px;border-radius:4px;
  border:1px dashed transparent;transition:border-color 120ms linear}
.${v.c}-cell:hover::after{border-color:color-mix(in srgb,currentColor 26%,transparent)}
.${v.c}-cell:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.${v.c}-in{width:100%;padding:5px 5px;border-radius:4px;border:1px solid var(--accent);
  background:color-mix(in srgb,var(--accent) 10%,#0b0b0e);color:inherit;font:inherit;
  font-size:11.5px;font-variant-numeric:tabular-nums;outline:none}
.${v.c}-tag{display:inline-block;padding:2px 6px;border-radius:4px;
  border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.04em;opacity:.6}
.${v.c}-sum{margin:7px 2px 0;font-family:var(--mono,ui-monospace);font-size:9px;opacity:.45;text-align:right}
.${v.c}-sum b{font-weight:500;color:var(--accent);opacity:1}
@media (prefers-reduced-motion:reduce){.${v.c}-cell::after{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var sum = box.querySelector("[data-sum]");
var editing = null;
function recount(){
  var n = 0;
  box.querySelectorAll(".${v.c}-cell").forEach(function(c){ n += Number(c.getAttribute("data-val")) || 0; });
  sum.textContent = String(n);
}
function commit(cell, val){
  var n = Math.max(0, Math.min(9999, Math.round(Number(val))));
  if (!isFinite(n)) n = Number(cell.getAttribute("data-val"));
  cell.setAttribute("data-val", String(n));
  cell.textContent = String(n);
  editing = null;
  recount();
}
box.addEventListener("click", function(e){
  var cell = e.target.closest(".${v.c}-cell");
  if (!cell || editing) return;
  editing = cell;
  var old = cell.getAttribute("data-val");
  var input = document.createElement("input");
  input.className = "${v.c}-in";
  input.type = "text";
  input.inputMode = "numeric";
  input.value = old;
  cell.textContent = "";
  cell.appendChild(input);
  input.focus();
  input.select();
  var done = false;
  input.addEventListener("keydown", function(ev){
    if (ev.key === "Enter") { ev.preventDefault(); done = true; commit(cell, input.value); }
    else if (ev.key === "Escape") { ev.preventDefault(); done = true; cell.textContent = old; editing = null; cell.focus(); }
  });
  input.addEventListener("blur", function(){
    if (done) return;
    done = true;
    if (editing === cell) commit(cell, input.value);
  });
});
recount();`,
  tw: (v) => `<div class="w-full max-w-[320px]">
  <p class="mb-1.5 flex justify-between px-0.5 font-mono text-[8.5px] uppercase tracking-widest text-zinc-500"><span>Seats</span><em class="not-italic opacity-70">click a number</em></p>
  <table class="w-full border-collapse text-[11.5px] text-zinc-100">
    <thead><tr><th class="border-b border-white/10 px-1.5 pb-1 text-left font-mono text-[8px] font-medium uppercase tracking-widest text-zinc-500">Team</th><th class="border-b border-white/10 px-1.5 pb-1 text-left font-mono text-[8px] font-medium uppercase tracking-widest text-zinc-500">Seats</th><th class="border-b border-white/10 px-1.5 pb-1 text-left font-mono text-[8px] font-medium uppercase tracking-widest text-zinc-500">Plan</th></tr></thead>
    <tbody>
      <tr class="border-b border-white/[0.07]"><td class="px-1.5 py-1.5 font-medium">Platform</td><td class="px-1.5 py-1.5"><button type="button" class="w-full rounded border border-dashed border-white/0 px-1 py-1 text-left hover:border-white/25">24</button></td><td class="px-1.5 py-1.5"><span class="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[8.5px] text-zinc-400">Scale</span></td></tr>
      <tr><td class="px-1.5 py-1.5 font-medium">Design</td><td class="px-1.5 py-1.5"><button type="button" class="w-full rounded border border-white/20 bg-blue-500/10 px-1 py-1 text-left outline outline-1 outline-blue-500">12</button></td><td class="px-1.5 py-1.5"><span class="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[8.5px] text-zinc-400">Team</span></td></tr>
    </tbody>
  </table>
  <p class="m-0 mt-2 text-right font-mono text-[9px] text-zinc-500">Total <b class="font-medium text-blue-400">44</b> seats</p>
</div>`
});

/* 14 · Copy-with-checkmark code block · Interactive Tools */
FX({
  cat: "Interactive Tools", slug: "data-copy", name: "Copy-with-checkmark code block", seed: 514, count: 24, tags: "copy clipboard code block terminal checkmark copied dev",
  note: "The button becomes the result: ✓ Copied for 1.6 s, then back to Copy. No toast to chase and nothing to dismiss, and the block already has the text the clipboard receives.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-bar">
    <span class="${v.c}-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="${v.c}-file">terminal</span>
    <button class="${v.c}-copy" type="button">Copy</button>
  </div>
  <pre class="${v.c}-pre"><code class="${v.c}-code">npm i @effects/shelf
npx shelf add cmd-palette gest-swipe
npx shelf dev --port 4310</code></pre>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:330px;overflow:hidden;border-radius:${R(v)};
  font-family:var(--mono,ui-monospace);color:inherit;
  border:1px solid color-mix(in srgb,currentColor 15%,transparent);background:#0a0a0e}
.${v.c}-bar{display:flex;align-items:center;gap:8px;padding:7px 9px;
  border-bottom:1px solid color-mix(in srgb,currentColor 10%,transparent);
  background:color-mix(in srgb,currentColor 3%,transparent)}
.${v.c}-dots{display:flex;gap:4px;flex:none}
.${v.c}-dots i{width:7px;height:7px;border-radius:50%;background:currentColor;opacity:.16}
.${v.c}-dots i:first-child{opacity:.3}
.${v.c}-file{font-size:9px;letter-spacing:.06em;opacity:.42}
.${v.c}-copy{margin-left:auto;display:inline-flex;align-items:center;gap:5px;padding:4px 9px;
  border-radius:6px;border:1px solid color-mix(in srgb,currentColor 20%,transparent);
  background:transparent;color:inherit;font:inherit;font-size:9.5px;cursor:pointer;
  transition:background-color 140ms linear,color 140ms linear,border-color 140ms linear,transform 120ms ${OUT}}
.${v.c}-copy:hover{background:color-mix(in srgb,currentColor 8%,transparent)}
.${v.c}-copy:active{transform:scale(.97)}
.${v.c}-copy.is-done{background:#34d399;border-color:#34d399;color:#052e1f}
.${v.c}-pre{margin:0;padding:11px 12px;overflow:auto;font-size:10.5px;line-height:1.75;
  color:color-mix(in srgb,currentColor 78%,transparent);white-space:pre}
.${v.c}-code{font-family:inherit}
.${v.c}-pre::selection{background:var(--accent);color:var(--accent-ink)}
@media (prefers-reduced-motion:reduce){.${v.c}-copy{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var btn = box.querySelector(".${v.c}-copy");
var code = box.querySelector(".${v.c}-code");
var timer = null;
function mark(){
  btn.classList.add("is-done");
  btn.textContent = "✓ Copied";
  clearTimeout(timer);
  timer = setTimeout(function(){
    btn.classList.remove("is-done");
    btn.textContent = "Copy";
  }, 1600);
}
function fallback(text){
  var ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); mark(); } catch (e) { btn.textContent = "Select it"; }
  document.body.removeChild(ta);
}
btn.addEventListener("click", function(){
  var text = code.textContent;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(mark, function(){ fallback(text); });
  } else { fallback(text); }
});`,
  tw: (v) => `<div class="w-full max-w-[330px] overflow-hidden rounded-${v.sh === "pill" ? "2xl" : "xl"} border border-white/15 bg-[#0a0a0e] font-mono text-zinc-200">
  <div class="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-2.5 py-2"><span class="flex gap-1"><i class="size-[7px] rounded-full bg-white/30"></i><i class="size-[7px] rounded-full bg-white/15"></i><i class="size-[7px] rounded-full bg-white/15"></i></span><span class="text-[9px] text-zinc-500">terminal</span><button type="button" class="ml-auto rounded-md border border-white/20 px-2 py-1 text-[9.5px]">Copy</button></div>
  <pre class="m-0 overflow-auto p-3 text-[10.5px] leading-relaxed text-zinc-300"><code>npm i @effects/shelf
npx shelf add cmd-palette gest-swipe
npx shelf dev --port 4310</code></pre>
</div>`
});

/* 15 · Focusable bar chart · Bento & Pricing */
FX({
  cat: "Bento & Pricing", slug: "data-bars", name: "Focusable bar chart", seed: 515, count: 24, tags: "bar chart data keyboard tooltip analytics saas axis", tall: true,
  note: "Every bar is a button with its own label, so the chart is reachable by Tab and the arrow keys move along the week. Hover and focus open the same tooltip, and the readout under the axis follows.",
  html: (v) => {
    var vals = series(v.i * 5 + 2, 7, 18).map(function (x) { return Math.round(x); });
    var days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    var hi = Math.max.apply(null, vals);
    var bars = vals.map(function (n, i) {
      var h = Math.round(18 + (n / hi) * 62);
      return `<button class="${v.c}-bar" type="button" role="listitem" tabindex="${i === 3 ? 0 : -1}" data-day="${days[i]}" data-v="${n}" aria-label="${days[i]}: ${n} deploys"><i style="--h:${h}%"></i></button>`;
    }).join("\n    ");
    return `<div class="${v.c}">
  <div class="${v.c}-head">
    <span class="${v.c}-ttl">Deploys this week</span>
    <span class="${v.c}-tot">${vals.reduce(function (a, b) { return a + b; }, 0)}</span>
  </div>
  <div class="${v.c}-chart" role="list" aria-label="Deploys per day">
    ${bars}
  </div>
  <div class="${v.c}-axis" aria-hidden="true"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
  <p class="${v.c}-read"><span>Thu</span><b>${vals[3]} deploys</b></p>
</div>`;
  },
  css: (v) => `.${v.c}{width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:10px}
.${v.c}-ttl{font-size:11.5px;font-weight:600;letter-spacing:-.01em}
.${v.c}-tot{font-family:var(--mono,ui-monospace);font-size:11px;opacity:.5;font-variant-numeric:tabular-nums}
.${v.c}-chart{position:relative;display:flex;align-items:flex-end;gap:6px;height:104px;
  padding-bottom:1px;border-bottom:1px solid color-mix(in srgb,currentColor 14%,transparent)}
.${v.c}-bar{position:relative;flex:1 1 0;height:100%;display:flex;align-items:flex-end;
  padding:0;border:0;background:transparent;cursor:pointer;border-radius:4px 4px 0 0}
.${v.c}-bar i{display:block;width:100%;height:var(--h);border-radius:4px 4px 1px 1px;
  background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 62%,transparent),color-mix(in srgb,var(--accent) 18%,transparent));
  transform-origin:50% 100%;animation:${v.c}-rise 460ms ${OUT} both;
  transition:filter 140ms linear}
.${v.c}-bar:nth-child(2) i{animation-delay:40ms}
.${v.c}-bar:nth-child(3) i{animation-delay:80ms}
.${v.c}-bar:nth-child(4) i{animation-delay:120ms}
.${v.c}-bar:nth-child(5) i{animation-delay:160ms}
.${v.c}-bar:nth-child(6) i{animation-delay:200ms}
.${v.c}-bar:nth-child(7) i{animation-delay:240ms}
@keyframes ${v.c}-rise{from{transform:scaleY(.16);opacity:.3}to{transform:none;opacity:1}}
.${v.c}-bar::after{content:attr(data-v);position:absolute;left:50%;bottom:calc(var(--h, 40%) + 6px);
  transform:translate(-50%,4px);padding:2px 6px;border-radius:5px;
  background:#f4f4f5;color:#09090b;font-family:var(--mono,ui-monospace);font-size:9px;font-weight:500;
  opacity:0;pointer-events:none;transition:opacity 110ms linear,transform 110ms ${OUT};white-space:nowrap;z-index:3}
.${v.c}-bar:hover::after,.${v.c}-bar:focus-visible::after{opacity:1;transform:translate(-50%,0)}
.${v.c}-bar:hover i,.${v.c}-bar:focus-visible i{filter:brightness(1.35)}
.${v.c}-bar:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.${v.c}-bar.is-on i{background:linear-gradient(180deg,var(--accent),color-mix(in srgb,var(--accent) 40%,transparent))}
.${v.c}-axis{display:flex;gap:6px;margin-top:6px;font-family:var(--mono,ui-monospace);font-size:8px;opacity:.35}
.${v.c}-axis span{flex:1 1 0;text-align:center;letter-spacing:.02em}
.${v.c}-read{display:flex;align-items:baseline;gap:6px;margin:9px 0 0;padding-top:7px;
  border-top:1px solid color-mix(in srgb,currentColor 8%,transparent);
  font-family:var(--mono,ui-monospace);font-size:9px}
.${v.c}-read span{opacity:.4;letter-spacing:.08em;text-transform:uppercase}
.${v.c}-read b{font-weight:500;color:var(--accent)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-bar i{animation:none}
  .${v.c}-bar::after{transition:none}
}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var bars = Array.prototype.slice.call(box.querySelectorAll(".${v.c}-bar"));
var read = box.querySelector(".${v.c}-read");
var ri = 3;
function pick(i, focus){
  ri = Math.max(0, Math.min(bars.length - 1, i));
  bars.forEach(function(b, k){
    b.setAttribute("tabindex", k === ri ? "0" : "-1");
    b.classList.toggle("is-on", k === ri);
  });
  var bar = bars[ri];
  read.querySelector("span").textContent = bar.getAttribute("data-day");
  read.querySelector("b").textContent = bar.getAttribute("data-v") + " deploys";
  if (focus) bar.focus();
}
bars.forEach(function(b, i){
  b.addEventListener("focus", function(){ pick(i, false); });
  b.addEventListener("pointerenter", function(){ pick(i, false); });
  b.addEventListener("keydown", function(e){
    if (e.key === "ArrowRight") { e.preventDefault(); pick(ri + 1, true); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); pick(ri - 1, true); }
    else if (e.key === "Home") { e.preventDefault(); pick(0, true); }
    else if (e.key === "End") { e.preventDefault(); pick(bars.length - 1, true); }
  });
});
pick(3, false);`,
  tw: (v) => `<div class="w-full max-w-[320px] text-zinc-100">
  <div class="mb-2.5 flex items-baseline justify-between"><span class="text-[11.5px] font-semibold">Deploys this week</span><span class="font-mono text-[11px] text-zinc-500">137</span></div>
  <div class="flex h-[104px] items-end gap-1.5 border-b border-white/15 pb-px">
    <button class="h-full flex-1 rounded-t bg-blue-500/40" style="--h:42%"><i class="block h-[42%] rounded-t bg-gradient-to-b from-blue-400/70 to-blue-500/20"></i></button>
    <button class="h-full flex-1 rounded-t bg-blue-500/40"><i class="block h-[58%] rounded-t bg-gradient-to-b from-blue-400/70 to-blue-500/20"></i></button>
    <button class="h-full flex-1 rounded-t bg-blue-500/40"><i class="block h-[36%] rounded-t bg-gradient-to-b from-blue-400/70 to-blue-500/20"></i></button>
    <button class="h-full flex-1 rounded-t bg-blue-500/40"><i class="block h-[72%] rounded-t bg-blue-400"></i></button>
    <button class="h-full flex-1 rounded-t bg-blue-500/40"><i class="block h-[54%] rounded-t bg-gradient-to-b from-blue-400/70 to-blue-500/20"></i></button>
  </div>
  <p class="mt-2 border-t border-white/10 pt-2 font-mono text-[9px] text-zinc-500">THU <b class="font-medium text-blue-400">31 deploys</b></p>
</div>`
});

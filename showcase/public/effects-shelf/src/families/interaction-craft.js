import { R, P, FSZ, EZ, DR, fill, fillHover, FX } from "../core/engine.js";

/* ============================================================
   INTERACTION CRAFT — five families cut from the way Emil Kowalski
   (animations.dev) and Rauno Freiberg (rauno.me/craft) build a
   control that people touch all day.

   The rules these pieces put on the shelf:
     · a spring is a spring, not a longer duration
     · enter and exit along the same axis
     · a repeat use gets no entrance animation at all
     · commit at the threshold, not at the release
     · a rare action can afford one crisp, deliberate morph

   Registered with FX so the 5,677 ids already on the shelf do not
   move; these run their own 24-step ladder afterwards:
   5 families x 24 variants = 120 pieces, 5,797 at that point.
   ============================================================ */

export const OUT = "cubic-bezier(.16,1,.3,1)";
export const SPRING = "cubic-bezier(.22,1.4,.36,1)";
export const ARC = "cubic-bezier(.645,.045,.355,1)";

/* ------------------------------------------------------------
   1 · Spring-interpolated scrubber · Bento & Pricing
   ------------------------------------------------------------ */
FX({
  cat: "Bento & Pricing", slug: "scrub-spring", name: "Spring-interpolated scrubber", seed: 601, count: 24,
  tags: "interaction craft spring scrubber pointer drag interpolation damped meter slider emil rauno",
  note: "Drag the rail and the two numbers separate. The pointer sets the target at once, while the knob and the readout chase it on a damped spring, so the value arrives a beat after the hand. Snap closes the gap to zero.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-top">
    <span class="${v.c}-k">Monthly compute</span>
    <span class="${v.c}-live"><i aria-hidden="true"></i>live</span>
  </div>
  <div class="${v.c}-big">
    <b data-big>62</b><span class="${v.c}-pc">%</span><span class="${v.c}-cost" data-cost>$2,480 of $4,000</span>
  </div>
  <div class="${v.c}-rail" role="slider" tabindex="0" aria-label="Monthly compute budget" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62">
    <span class="${v.c}-fill" aria-hidden="true"></span>
    <span class="${v.c}-tick" aria-hidden="true"></span>
    <span class="${v.c}-knob" aria-hidden="true"><i></i></span>
  </div>
  <div class="${v.c}-meta">
    <span>pointer <b data-pt>62</b>%</span>
    <span>lag <b data-lg>0</b>%</span>
    <span>shown <b data-rd>62</b>%</span>
  </div>
  <div class="${v.c}-foot">
    <div class="${v.c}-seg" role="group" aria-label="Interpolation">
      <button type="button" data-mode="spring" aria-pressed="true" class="is-on">Spring</button>
      <button type="button" data-mode="snap" aria-pressed="false">Snap</button>
    </div>
    <span class="${v.c}-hint">drag · ← →</span>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;display:flex;flex-direction:column;padding:${P(v)};border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif;color:inherit;
  border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:linear-gradient(180deg,color-mix(in srgb,currentColor 5%,transparent),transparent 64%)}
.${v.c}-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:5px}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.13em;text-transform:uppercase;opacity:.5}
.${v.c}-live{display:inline-flex;align-items:center;gap:4px;font-family:var(--mono,ui-monospace);font-size:8.5px;
  letter-spacing:.08em;text-transform:uppercase;opacity:.45}
.${v.c}-live i{width:5px;height:5px;border-radius:50%;background:var(--accent);
  box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 18%,transparent)}
.${v.c}-big{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px}
.${v.c}-big b{font-size:${v.sz === "lg" ? "33px" : v.sz === "sm" ? "24px" : "28px"};font-weight:600;
  letter-spacing:-.045em;line-height:1;font-variant-numeric:tabular-nums}
.${v.c}-pc{font-size:${v.sz === "lg" ? "16px" : "14px"};font-weight:500;opacity:.45;margin-left:-1px}
.${v.c}-cost{font-family:var(--mono,ui-monospace);font-size:9px;letter-spacing:.02em;opacity:.42;margin-left:4px}
.${v.c}-rail{position:relative;height:${v.sz === "lg" ? 26 : 22}px;margin:10px 0 4px;cursor:ew-resize;
  touch-action:none;border-radius:8px}
.${v.c}-rail::before{content:"";position:absolute;left:0;right:0;top:50%;height:8px;transform:translateY(-50%);
  border-radius:999px;background:color-mix(in srgb,currentColor 10%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 7%,transparent)}
.${v.c}-rail:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.${v.c}-fill{position:absolute;left:0;top:50%;height:8px;transform:translateY(-50%);width:62%;border-radius:999px;
  background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 58%,transparent),var(--accent))}
.${v.c}-tick{position:absolute;top:50%;left:62%;width:2px;height:${v.sz === "lg" ? 19 : 16}px;
  transform:translate(-50%,-50%);border-radius:1px;background:color-mix(in srgb,currentColor 55%,transparent)}
.${v.c}-knob{position:absolute;top:50%;left:62%;width:${v.sz === "lg" ? 20 : v.sz === "sm" ? 15 : 18}px;
  height:${v.sz === "lg" ? 20 : v.sz === "sm" ? 15 : 18}px;border-radius:50%;transform:translate(-50%,-50%);
  background:var(--accent);box-shadow:0 0 0 2px color-mix(in srgb,currentColor 22%,transparent),0 4px 10px -4px rgba(0,0,0,.7)}
.${v.c}-knob i{position:absolute;inset:${v.sz === "sm" ? 4 : 5}px;border-radius:50%;background:var(--accent-ink);opacity:.85}
.${v.c}-meta{display:flex;align-items:center;justify-content:space-between;gap:6px;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.02em;opacity:.5;margin-top:1px}
.${v.c}-meta b{font-weight:500;font-variant-numeric:tabular-nums;opacity:1}
.${v.c}-meta b[data-lg]{color:color-mix(in srgb,var(--accent) 55%,currentColor)}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:11px}
.${v.c}-seg{display:inline-flex;gap:2px;padding:2px;border-radius:calc(${R(v)} * .6);
  background:color-mix(in srgb,currentColor 7%,transparent)}
.${v.c}-seg button{padding:4px 8px;border-radius:calc(${R(v)} * .42);border:1px solid transparent;
  background:transparent;color:inherit;font-family:inherit;font-size:9px;font-weight:600;letter-spacing:.07em;
  text-transform:uppercase;line-height:1;cursor:pointer;opacity:.55;touch-action:manipulation;
  transition:transform 120ms ${ARC},opacity 140ms linear,background-color 140ms linear,color 140ms linear}
.${v.c}-seg button:active{transform:scale(.97)}
.${v.c}-seg button.is-on{${fill(v)};opacity:1}
.${v.c}-hint{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.06em;text-transform:uppercase;opacity:.32}
@media (prefers-reduced-motion:reduce){
  .${v.c}-seg button{transition:opacity 0ms linear,background-color 0ms linear,color 0ms linear}
}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var rail = box.querySelector(".${v.c}-rail");
var fillEl = box.querySelector(".${v.c}-fill");
var knob = box.querySelector(".${v.c}-knob");
var tick = box.querySelector(".${v.c}-tick");
var big = box.querySelector("[data-big]");
var cost = box.querySelector("[data-cost]");
var ptEl = box.querySelector("[data-pt]");
var rdEl = box.querySelector("[data-rd]");
var lgEl = box.querySelector("[data-lg]");
var segs = box.querySelectorAll(".${v.c}-seg button");
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
var target = 0.62, shown = 0.62, vel = 0, raf = 0, last = 0, mode = "spring", drag = false;
function paint(){
  var ps = Math.max(0, Math.min(100, Math.round(shown * 100)));
  var tp = Math.max(0, Math.min(100, Math.round(target * 100)));
  fillEl.style.width = (shown * 100).toFixed(2) + "%";
  knob.style.left = (shown * 100).toFixed(2) + "%";
  tick.style.left = (target * 100).toFixed(2) + "%";
  big.textContent = ps;
  cost.textContent = "$" + Math.round(shown * 4000).toLocaleString("en-US") + " of $4,000";
  ptEl.textContent = tp;
  rdEl.textContent = ps;
  lgEl.textContent = Math.abs(tp - ps);
  rail.setAttribute("aria-valuenow", String(tp));
  rail.setAttribute("aria-valuetext", tp + "% target, " + ps + "% shown");
}
function step(ts){
  raf = 0;
  if (mode === "snap" || (mq && mq.matches)) { shown = target; vel = 0; last = 0; paint(); return; }
  var dt = last ? Math.min(200, ts - last) : 16.7;
  last = ts;
  var n = Math.max(1, Math.ceil(dt / 16.7));
  var h = dt / n;
  var k = 0.12 * (h / 16.7);
  var damp = Math.pow(0.78, h / 16.7);
  for (var i = 0; i < n; i++) {
    vel = (vel + (target - shown) * k) * damp;
    shown += vel;
  }
  if (Math.abs(target - shown) < 0.0015 && Math.abs(vel) < 0.0015) { shown = target; vel = 0; last = 0; paint(); return; }
  paint();
  raf = requestAnimationFrame(step);
}
function run(){ if (!raf) { last = 0; raf = requestAnimationFrame(step); } }
function setTarget(p){ target = Math.max(0, Math.min(1, p)); run(); }
rail.addEventListener("pointerdown", function(e){
  drag = true;
  try { rail.setPointerCapture(e.pointerId); } catch (err) {}
  var r = rail.getBoundingClientRect();
  setTarget((e.clientX - r.left) / r.width);
  rail.focus({ preventScroll: true });
});
rail.addEventListener("pointermove", function(e){
  if (!drag) return;
  var r = rail.getBoundingClientRect();
  setTarget((e.clientX - r.left) / r.width);
});
function stopDrag(){ drag = false; }
rail.addEventListener("pointerup", stopDrag);
rail.addEventListener("pointercancel", stopDrag);
rail.addEventListener("keydown", function(e){
  var s = e.shiftKey ? 0.1 : 0.04;
  if (e.key === "ArrowRight" || e.key === "ArrowUp") { setTarget(target + s); e.preventDefault(); }
  else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { setTarget(target - s); e.preventDefault(); }
  else if (e.key === "Home") { setTarget(0); e.preventDefault(); }
  else if (e.key === "End") { setTarget(1); e.preventDefault(); }
});
Array.prototype.forEach.call(segs, function(b){
  b.addEventListener("click", function(){
    mode = b.getAttribute("data-mode");
    Array.prototype.forEach.call(segs, function(x){
      var on = x === b;
      x.classList.toggle("is-on", on);
      x.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (mode === "snap") {
      if (raf) cancelAnimationFrame(raf);
      raf = 0; shown = target; vel = 0; paint();
    } else run();
  });
});
paint();`,
  tw: (v) => `<div class="w-full max-w-[320px] rounded-${v.sh === "sharp" ? "[3px]" : v.sh === "pill" ? "[999px]" : "2xl"} border border-white/15 bg-gradient-to-b from-white/[0.05] to-transparent p-3 text-zinc-100">
  <div class="flex items-center justify-between"><span class="font-mono text-[8.5px] uppercase tracking-widest text-zinc-500">Monthly compute</span><span class="font-mono text-[8.5px] uppercase tracking-widest text-zinc-500">live</span></div>
  <div class="mt-1.5 flex items-baseline gap-1.5"><b class="text-[28px] font-semibold leading-none tracking-tight">62</b><span class="text-sm text-zinc-500">%</span><span class="ml-1 font-mono text-[9px] text-zinc-500">$2,480 of $4,000</span></div>
  <div class="relative mt-2.5 h-5">
    <span class="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-white/10"></span>
    <span class="absolute left-0 top-1/2 h-2 w-[62%] -translate-y-1/2 rounded-full bg-[#1d4ed8]"></span>
    <span class="absolute left-[62%] top-1/2 h-4 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded bg-white/60"></span>
    <span class="absolute left-[58%] top-1/2 size-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1d4ed8] ring-2 ring-white/25"></span>
  </div>
  <div class="mt-1 flex justify-between font-mono text-[8.5px] text-zinc-500"><span>pointer 62%</span><span class="text-[#60a5fa]">lag 4%</span><span>shown 58%</span></div>
  <div class="mt-3 flex items-center justify-between"><span class="rounded-lg bg-[#1d4ed8] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-white">Spring</span><span class="font-mono text-[8.5px] uppercase tracking-wider text-zinc-500">drag · ← →</span></div>
</div>`
});

/* ------------------------------------------------------------
   2 · Spatial-consistent toast stack · Tabs & popups
   ------------------------------------------------------------ */
FX({
  cat: "Tabs & popups", slug: "toast-axis", name: "Spatial-consistent toast stack", seed: 602, count: 24, tall: true,
  tags: "interaction craft toast notification stack dismiss swipe gesture vertical axis spatial motion",
  note: "A new toast rises from the bottom edge of the panel and the older ones move up behind it. A dismissed one leaves on that same vertical line, up with the stack or down under your finger, so the stack never changes axis mid-flight.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-panel">
    <div class="${v.c}-head">
      <span class="${v.c}-app"><i aria-hidden="true"></i>Deploys</span>
      <button class="${v.c}-push" type="button">Notify</button>
    </div>
    <div class="${v.c}-ghost" aria-hidden="true"><span></span><span></span><span></span></div>
    <div class="${v.c}-stack" role="status" aria-live="polite"></div>
  </div>
  <p class="${v.c}-cap">In from below, out the same way · swipe down to dismiss</p>
  <div class="${v.c}-tpl" hidden>
    <div class="${v.c}-t">
      <i class="${v.c}-dot" aria-hidden="true"></i>
      <span class="${v.c}-tx"><b></b><small></small></span>
      <button class="${v.c}-x" type="button" aria-label="Dismiss notification">×</button>
    </div>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;display:flex;flex-direction:column;gap:8px;
  font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-panel{position:relative;height:${v.sz === "lg" ? 212 : 196}px;overflow:hidden;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 13%,transparent);padding:10px 10px 0;
  background:radial-gradient(120% 90% at 50% 0%,color-mix(in srgb,currentColor 7%,transparent),transparent 64%),
    color-mix(in srgb,currentColor 2.5%,transparent)}
.${v.c}-head{display:flex;align-items:center;justify-content:space-between;gap:8px;position:relative;z-index:40}
.${v.c}-app{display:inline-flex;align-items:center;gap:6px;font-family:var(--mono,ui-monospace);
  font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.6}
.${v.c}-app i{width:5px;height:5px;border-radius:50%;background:var(--accent)}
.${v.c}-push{padding:5px 10px;border-radius:calc(${R(v)} * .5);${fill(v)};font-family:inherit;font-size:9.5px;
  font-weight:600;letter-spacing:.06em;text-transform:uppercase;line-height:1;cursor:pointer;
  touch-action:manipulation;-webkit-tap-highlight-color:transparent;
  transition:transform 120ms ${ARC},background-color 140ms linear,color 140ms linear,filter 140ms linear,box-shadow 140ms linear}
.${v.c}-push:active{transform:scale(.97)}
@media (hover:hover) and (pointer:fine){.${v.c}-push:hover{${fillHover(v)}}}
.${v.c}-ghost{display:flex;flex-direction:column;gap:7px;padding:13px 2px 0;opacity:.9}
.${v.c}-ghost span{height:8px;border-radius:4px;background:color-mix(in srgb,currentColor 5%,transparent)}
.${v.c}-ghost span:nth-child(1){width:62%}
.${v.c}-ghost span:nth-child(2){width:84%}
.${v.c}-ghost span:nth-child(3){width:46%}
.${v.c}-stack{position:absolute;left:10px;right:10px;bottom:10px;height:168px;z-index:5}
.${v.c}-t{position:absolute;left:0;right:0;bottom:0;height:46px;display:flex;align-items:center;gap:9px;
  padding:0 8px 0 11px;border-radius:calc(${R(v)} * .62);background:#212128;color:#f4f4f5;
  border:1px solid rgba(255,255,255,.13);box-shadow:0 12px 26px -18px rgba(0,0,0,.95);
  transform:translateY(0);transition:transform 260ms ${OUT},opacity 200ms linear;
  will-change:transform;touch-action:none;-webkit-user-select:none;user-select:none;
  -webkit-tap-highlight-color:transparent}
.${v.c}-t::before{content:"";position:absolute;top:4px;left:50%;width:20px;height:2px;border-radius:1px;
  background:rgba(255,255,255,.16);transform:translateX(-50%)}
.${v.c}-dot{flex:none;width:6px;height:6px;border-radius:50%;background:var(--accent);
  box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 20%,transparent)}
.${v.c}-tx{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1;pointer-events:none}
.${v.c}-tx b{font-size:${v.sz === "lg" ? "12.5px" : v.sz === "sm" ? "11px" : "11.8px"};font-weight:600;
  letter-spacing:-.01em;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-tx small{font-family:var(--mono,ui-monospace);font-size:9px;line-height:1.25;color:#a1a1aa;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-x{flex:none;display:grid;place-items:center;width:22px;height:22px;padding:0;border:0;border-radius:6px;
  background:transparent;color:#a1a1aa;font-family:inherit;font-size:14px;line-height:1;cursor:pointer;
  transition:background-color 120ms linear,color 120ms linear}
.${v.c}-x:hover{background:rgba(255,255,255,.08);color:#fff}
.${v.c}-x:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.${v.c}-tpl[hidden]{display:none}
.${v.c}-cap{margin:0;font-family:var(--mono,ui-monospace);font-size:8.5px;line-height:1.5;
  letter-spacing:.03em;opacity:.38;text-align:center}
@media (prefers-reduced-motion:reduce){
  .${v.c}-t{transition:none}
  .${v.c}-push{transition:none}
}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var panel = box.querySelector(".${v.c}-panel");
var stack = box.querySelector(".${v.c}-stack");
var tplEl = box.querySelector(".${v.c}-tpl");
var pushBtn = box.querySelector(".${v.c}-push");
var proto = tplEl.firstElementChild;
if (tplEl.parentNode) tplEl.parentNode.removeChild(tplEl);
var msgs = [
  ["Build #4821 deployed", "2 files changed · 41 s"],
  ["Preview ready", "branch feat/rail-scrub"],
  ["Worker restarted", "us-east-1 · 1 instance"],
  ["Backup finished", "1.8 GB · 04:12 UTC"]
];
var n = 0, list = [], drag = null;
var STEP = 54;
function layout(){
  for (var i = 0; i < list.length; i++) {
    var el = list[i];
    el.style.transform = "translateY(" + (-i * STEP) + "px)";
    el.style.opacity = String(i === 0 ? 1 : i === 1 ? 0.8 : 0.6);
    el.style.zIndex = String(30 - i);
  }
}
function push(animate){
  var el = proto.cloneNode(true);
  var m = msgs[n++ % msgs.length];
  el.querySelector("b").textContent = m[0];
  el.querySelector("small").textContent = m[1];
  el.setAttribute("title", m[0]);
  stack.appendChild(el);
  list.unshift(el);
  if (animate) {
    el.style.transition = "none";
    el.style.transform = "translateY(" + (STEP + 12) + "px)";
    el.style.opacity = "0";
    void el.offsetWidth;
    el.style.transition = "";
    requestAnimationFrame(layout);
  } else {
    layout();
  }
  if (list.length > 3) drop(list[3], "up");
}
function drop(el, dir){
  var i = list.indexOf(el);
  if (i < 0) return;
  list.splice(i, 1);
  el.style.transition = "transform 240ms cubic-bezier(.4,0,1,.4),opacity 180ms linear";
  el.style.transform = "translateY(" + (dir === "up" ? -(i * STEP + 72) : 78) + "px)";
  el.style.opacity = "0";
  el.style.pointerEvents = "none";
  setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 300);
  layout();
}
stack.addEventListener("pointerdown", function(e){
  var t = e.target.closest(".${v.c}-t");
  if (!t || e.target.closest(".${v.c}-x")) return;
  var i = list.indexOf(t);
  if (i < 0) return;
  drag = { el: t, y: e.clientY, dy: 0, i: i };
  t.style.transition = "none";
  try { t.setPointerCapture(e.pointerId); } catch (err) {}
});
stack.addEventListener("pointermove", function(e){
  if (!drag) return;
  var dy = e.clientY - drag.y;
  if (dy < 0) dy *= 0.28;
  drag.dy = dy;
  drag.el.style.transform = "translateY(" + (-drag.i * STEP + dy) + "px)";
});
function endDrag(){
  if (!drag) return;
  var el = drag.el, dy = drag.dy, i = drag.i;
  drag = null;
  if (dy > 42) { drop(el, "down"); return; }
  el.style.transition = "transform 320ms ${SPRING}";
  el.style.transform = "translateY(" + (-i * STEP) + "px)";
  setTimeout(function(){ if (el.parentNode) el.style.transition = ""; }, 340);
}
stack.addEventListener("pointerup", endDrag);
stack.addEventListener("pointercancel", endDrag);
stack.addEventListener("click", function(e){
  var x = e.target.closest(".${v.c}-x");
  if (!x) return;
  drop(x.closest(".${v.c}-t"), "down");
});
pushBtn.addEventListener("click", function(){ push(true); });
push(false);
push(false);`,
  tw: (v) => `<div class="w-full max-w-[320px]">
  <div class="relative h-[196px] overflow-hidden rounded-${v.sh === "sharp" ? "[3px]" : "2xl"} border border-white/15 bg-white/[0.03] p-2.5">
    <div class="flex items-center justify-between"><span class="font-mono text-[8.5px] uppercase tracking-widest text-zinc-500">Deploys</span><span class="rounded-lg bg-[#1d4ed8] px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-wider text-white">Notify</span></div>
    <div class="mt-3 flex w-3/5 flex-col gap-1.5"><span class="h-2 rounded bg-white/5"></span><span class="h-2 w-4/5 rounded bg-white/5"></span></div>
    <div class="absolute inset-x-2.5 bottom-2.5 flex flex-col gap-2">
      <div class="flex h-[46px] items-center gap-2.5 rounded-xl border border-white/10 bg-[#17171b] px-3 text-zinc-100"><i class="size-1.5 rounded-full bg-[#60a5fa]"></i><span class="flex flex-col"><b class="text-[11.5px] font-semibold leading-tight">Build #4821 deployed</b><small class="font-mono text-[9px] text-zinc-400">2 files changed · 41 s</small></span></div>
      <div class="flex h-[46px] items-center gap-2.5 rounded-xl border border-white/10 bg-[#17171b] px-3 text-zinc-100 opacity-70"><i class="size-1.5 rounded-full bg-[#60a5fa]"></i><span class="flex flex-col"><b class="text-[11.5px] font-semibold leading-tight">Preview ready</b><small class="font-mono text-[9px] text-zinc-400">branch feat/rail-scrub</small></span></div>
    </div>
  </div>
  <p class="mt-2 text-center font-mono text-[8.5px] text-zinc-500">In from below, out the same way · swipe down to dismiss</p>
</div>`
});

/* ------------------------------------------------------------
   3 · Zero-friction Raycast switcher · Overlays & Command
   ------------------------------------------------------------ */
FX({
  cat: "Overlays & Command", slug: "ray-switcher", name: "Zero-friction Raycast switcher", seed: 603, count: 24, tall: true,
  tags: "interaction craft command palette raycast keyboard switcher zero latency instant focus a11y arrows",
  note: "The panel has no entrance animation at all: it is either there or it is not, and the reopen time is printed in the footer. Arrow keys move the highlight in 90 ms, and a held key skips even that, so a fast repeat never queues an animation.",
  html: (v) => `<div class="${v.c}">
  <button class="${v.c}-hook" type="button" hidden><kbd>⌘K</kbd><span>Quick actions</span><em>open</em></button>
  <div class="${v.c}-panel">
    <div class="${v.c}-search">
      <svg class="${v.c}-mag" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.3"/><path d="M15.2 15.2 20.5 20.5"/></svg>
      <input class="${v.c}-in" type="text" placeholder="Run a command…" aria-label="Search commands" spellcheck="false" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="${v.c}-list">
      <kbd class="${v.c}-kbd">⌘K</kbd>
    </div>
    <div class="${v.c}-list" id="${v.c}-list" role="listbox" aria-label="Quick actions">
      <span class="${v.c}-sel" aria-hidden="true"></span>
      <div class="${v.c}-row" id="${v.c}-r1" role="option" aria-selected="true" data-name="Deploy staging">
        <span class="${v.c}-ic">D</span><span class="${v.c}-lbl">Deploy staging</span><kbd>⌘D</kbd>
      </div>
      <div class="${v.c}-row" id="${v.c}-r2" role="option" aria-selected="false" data-name="Open pull requests">
        <span class="${v.c}-ic">P</span><span class="${v.c}-lbl">Open pull requests</span><kbd>⌘P</kbd>
      </div>
      <div class="${v.c}-row" id="${v.c}-r3" role="option" aria-selected="false" data-name="Restart worker">
        <span class="${v.c}-ic">R</span><span class="${v.c}-lbl">Restart worker</span><kbd>⌘R</kbd>
      </div>
      <div class="${v.c}-row" id="${v.c}-r4" role="option" aria-selected="false" data-name="Copy branch name">
        <span class="${v.c}-ic">C</span><span class="${v.c}-lbl">Copy branch name</span><kbd>⌘B</kbd>
      </div>
    </div>
    <p class="${v.c}-empty" hidden>No command matches that.</p>
    <div class="${v.c}-foot"><span class="${v.c}-ms" data-ms>open 0.4 ms</span><span>↑↓ · ⏎ · esc</span></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-hook{width:100%;display:flex;align-items:center;gap:8px;height:42px;padding:0 11px;
  border-radius:${R(v)};border:1px dashed color-mix(in srgb,currentColor 28%,transparent);
  background:color-mix(in srgb,currentColor 3%,transparent);color:inherit;font:inherit;cursor:pointer;
  transition:border-color 140ms linear}
.${v.c}-hook[hidden]{display:none}
.${v.c}-hook kbd{font-family:var(--mono,ui-monospace);font-size:9px;padding:1px 5px;border-radius:4px;
  border:1px solid color-mix(in srgb,currentColor 20%,transparent);opacity:.6;line-height:1.5}
.${v.c}-hook span{font-size:${FSZ(v)};font-weight:500}
.${v.c}-hook em{margin-left:auto;font-family:var(--mono,ui-monospace);font-style:normal;font-size:8.5px;
  letter-spacing:.1em;text-transform:uppercase;opacity:.42}
.${v.c}-hook:hover{border-color:var(--accent)}
.${v.c}-hook:active{transform:scale(.99)}
.${v.c}-panel{display:flex;flex-direction:column;width:100%;padding:6px;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  background:color-mix(in srgb,currentColor 4%,transparent);
  box-shadow:0 20px 44px -32px rgba(0,0,0,.9)}
.${v.c}-panel[hidden]{display:none}
.${v.c}-search{display:flex;align-items:center;gap:7px;padding:5px 8px;border-radius:calc(${R(v)} * .55);
  background:color-mix(in srgb,currentColor 6%,transparent);
  border:1px solid color-mix(in srgb,currentColor 8%,transparent)}
.${v.c}-mag{width:13px;height:13px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;
  stroke-linecap:round;opacity:.45}
.${v.c}-in{flex:1;min-width:0;border:0;background:transparent;color:inherit;font-family:inherit;
  font-size:${FSZ(v)};line-height:1.4;outline:none}
.${v.c}-in::placeholder{color:currentColor;opacity:.34}
.${v.c}-kbd{flex:none;font-family:var(--mono,ui-monospace);font-size:8.5px;line-height:1.5;padding:1px 4px;
  border-radius:4px;border:1px solid color-mix(in srgb,currentColor 16%,transparent);opacity:.5}
.${v.c}-list{position:relative;display:flex;flex-direction:column;gap:2px;padding:4px 0 2px}
.${v.c}-sel{position:absolute;left:0;right:0;top:0;height:38px;border-radius:calc(${R(v)} * .5);
  background:color-mix(in srgb,currentColor 9%,transparent);
  border:1px solid color-mix(in srgb,currentColor 15%,transparent);
  transition:transform 90ms ${OUT};pointer-events:none;will-change:transform}
.${v.c}-sel::before{content:"";position:absolute;left:5px;top:8px;bottom:8px;width:2px;border-radius:1px;
  background:var(--accent)}
.${v.c}-row{position:relative;display:flex;align-items:center;gap:9px;height:38px;padding:0 9px;
  border-radius:calc(${R(v)} * .5);cursor:pointer;background:transparent;color:inherit;
  -webkit-tap-highlight-color:transparent}
.${v.c}-row[hidden]{display:none}
.${v.c}-row.is-run{background:color-mix(in srgb,var(--accent) 10%,transparent)}
.${v.c}-ic{flex:none;display:grid;place-items:center;width:20px;height:20px;border-radius:6px;
  background:color-mix(in srgb,currentColor 9%,transparent);color:inherit;
  font-family:var(--mono,ui-monospace);font-size:9px;font-weight:500;line-height:1;
  border:1px solid color-mix(in srgb,currentColor 10%,transparent)}
.${v.c}-row[aria-selected="true"] .${v.c}-ic{${fill(v)}}
.${v.c}-lbl{flex:1;font-size:${FSZ(v)};font-weight:500;letter-spacing:-.01em;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-row[aria-selected="true"] .${v.c}-lbl{font-weight:600}
.${v.c}-row kbd{flex:none;font-family:var(--mono,ui-monospace);font-size:9px;line-height:1.5;padding:1px 5px;
  border-radius:4px;border:1px solid color-mix(in srgb,currentColor 16%,transparent);opacity:.45}
.${v.c}-empty{margin:0;padding:15px 9px;font-family:var(--mono,ui-monospace);font-size:9.5px;
  letter-spacing:.02em;opacity:.45;text-align:center}
.${v.c}-empty[hidden]{display:none}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 8px 2px;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.03em;opacity:.5}
.${v.c}-ms{opacity:1;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--accent) 50%,currentColor)}
.${v.c}-in:focus-visible{outline:none}
.${v.c}-row:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
@media (prefers-reduced-motion:reduce){
  .${v.c}-sel{transition:none}
  .${v.c}-hook{transition:none}
}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var panel = box.querySelector(".${v.c}-panel");
var hook = box.querySelector(".${v.c}-hook");
var input = box.querySelector(".${v.c}-in");
var list = box.querySelector(".${v.c}-list");
var sel = box.querySelector(".${v.c}-sel");
var empty = box.querySelector(".${v.c}-empty");
var msEl = box.querySelector("[data-ms]");
var rows = Array.prototype.slice.call(box.querySelectorAll(".${v.c}-row"));
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
var cur = 0, openMs = "0.4", timer = 0;
function visible(){
  return rows.filter(function(r){ return !r.hidden; });
}
function paintSel(){
  var vis = visible();
  if (!vis.length) {
    sel.style.display = "none";
    input.removeAttribute("aria-activedescendant");
    rows.forEach(function(r){ r.setAttribute("aria-selected", "false"); });
    return;
  }
  sel.style.display = "";
  if (cur > vis.length - 1) cur = vis.length - 1;
  if (cur < 0) cur = 0;
  var r = vis[cur];
  sel.style.transform = "translateY(" + r.offsetTop + "px)";
  rows.forEach(function(x){ x.setAttribute("aria-selected", x === r ? "true" : "false"); });
  input.setAttribute("aria-activedescendant", r.id);
}
function filter(){
  var q = input.value.trim().toLowerCase();
  rows.forEach(function(r){
    var name = (r.getAttribute("data-name") || "").toLowerCase();
    r.hidden = !!q && name.indexOf(q) === -1;
  });
  empty.hidden = visible().length > 0;
  cur = 0;
  paintSel();
}
function moveBy(d, repeat){
  var vis = visible();
  if (!vis.length) return;
  cur = (cur + d + vis.length) % vis.length;
  if (repeat || (mq && mq.matches)) {
    sel.style.transition = "none";
    paintSel();
    requestAnimationFrame(function(){ sel.style.transition = ""; });
  } else {
    paintSel();
  }
}
function flash(msg){
  msEl.textContent = msg;
  clearTimeout(timer);
  timer = setTimeout(function(){ msEl.textContent = "open " + openMs + " ms"; }, 1700);
}
function run(r){
  if (!r) return;
  r.classList.add("is-run");
  setTimeout(function(){ r.classList.remove("is-run"); }, 340);
  flash("Ran " + (r.getAttribute("data-name") || "command"));
}
function openPanel(){
  var t0 = performance.now();
  panel.hidden = false;
  hook.hidden = true;
  filter();
  if (input && input.focus) input.focus({ preventScroll: true });
  var dt = performance.now() - t0;
  openMs = (Math.round(dt * 10) / 10).toFixed(1);
  clearTimeout(timer);
  msEl.textContent = "open " + openMs + " ms";
}
function closePanel(){
  panel.hidden = true;
  hook.hidden = false;
  if (hook.focus) hook.focus({ preventScroll: true });
}
input.addEventListener("input", filter);
input.addEventListener("keydown", function(e){
  if (e.key === "ArrowDown") { moveBy(1, e.repeat); e.preventDefault(); }
  else if (e.key === "ArrowUp") { moveBy(-1, e.repeat); e.preventDefault(); }
  else if (e.key === "Home") { cur = 0; paintSel(); e.preventDefault(); }
  else if (e.key === "End") { var vis = visible(); cur = vis.length - 1; paintSel(); e.preventDefault(); }
  else if (e.key === "Enter") { run(visible()[cur]); e.preventDefault(); }
  else if (e.key === "Escape") { closePanel(); e.preventDefault(); e.stopPropagation(); }
});
rows.forEach(function(r){
  r.addEventListener("click", function(){
    var i = visible().indexOf(r);
    if (i > -1) cur = i;
    paintSel();
    run(r);
    if (input.focus) input.focus({ preventScroll: true });
  });
});
hook.addEventListener("click", openPanel);
paintSel();`,
  tw: (v) => `<div class="w-full max-w-[320px] rounded-${v.sh === "sharp" ? "[3px]" : "2xl"} border border-white/15 bg-white/[0.04] p-1.5">
  <div class="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-2 py-1.5"><span class="text-xs text-zinc-500">⌕</span><input class="min-w-0 flex-1 bg-transparent text-[13px] text-zinc-100 outline-none placeholder:text-zinc-600" placeholder="Run a command…" /><kbd class="rounded border border-white/15 px-1 font-mono text-[8.5px] text-zinc-400">⌘K</kbd></div>
  <div class="relative mt-1 flex flex-col gap-0.5">
    <div class="flex h-[38px] items-center gap-2 rounded-lg bg-[#1d4ed8]/20 px-2.5 ring-1 ring-[#1d4ed8]/40"><span class="grid size-5 place-items-center rounded bg-[#1d4ed8] font-mono text-[9px] text-white">D</span><span class="flex-1 text-[13px] text-zinc-100">Deploy staging</span><kbd class="rounded border border-white/15 px-1 font-mono text-[9px] text-zinc-500">⌘D</kbd></div>
    <div class="flex h-[38px] items-center gap-2 rounded-lg px-2.5"><span class="grid size-5 place-items-center rounded border border-white/20 font-mono text-[9px] text-zinc-300">P</span><span class="flex-1 text-[13px] text-zinc-300">Open pull requests</span><kbd class="rounded border border-white/15 px-1 font-mono text-[9px] text-zinc-500">⌘P</kbd></div>
    <div class="flex h-[38px] items-center gap-2 rounded-lg px-2.5"><span class="grid size-5 place-items-center rounded border border-white/20 font-mono text-[9px] text-zinc-300">R</span><span class="flex-1 text-[13px] text-zinc-300">Restart worker</span><kbd class="rounded border border-white/15 px-1 font-mono text-[9px] text-zinc-500">⌘R</kbd></div>
  </div>
  <div class="flex justify-between px-2 pb-0.5 pt-1 font-mono text-[8.5px] text-zinc-500"><span>open 0.4 ms</span><span>↑↓ · ⏎ · esc</span></div>
</div>`
});

/* ------------------------------------------------------------
   4 · Gesture-midpoint unlock slider · Forms
   ------------------------------------------------------------ */
FX({
  cat: "Forms", slug: "unlock-mid", name: "Gesture-midpoint unlock slider", seed: 604, count: 24,
  tags: "interaction craft slide to unlock slider drag threshold midpoint gesture commit release rauno",
  note: "The commit happens at the midpoint of the drag, while the finger is still down: the tag turns Committed and the release only finishes the gesture. Let go early and the knob springs back to the start.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head">
    <span class="${v.c}-k">Release 1.4.0</span>
    <span class="${v.c}-tag" data-state>Draft</span>
  </div>
  <div class="${v.c}-track">
    <span class="${v.c}-fill" aria-hidden="true"></span>
    <span class="${v.c}-mid" aria-hidden="true"></span>
    <span class="${v.c}-lbl" aria-hidden="true"><span class="${v.c}-lbl-a">Slide to publish</span><span class="${v.c}-lbl-b">Published</span></span>
    <div class="${v.c}-knob" role="slider" tabindex="0" aria-label="Slide to publish release" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="Not armed">
      <svg class="${v.c}-lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>
      <svg class="${v.c}-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.6 4.6 4.6L19 7.4"/></svg>
    </div>
  </div>
  <div class="${v.c}-foot">
    <span class="${v.c}-hint" data-hint>Drag past the midpoint</span>
    <button class="${v.c}-reset" type="button">Reset</button>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;display:flex;flex-direction:column;gap:9px;
  font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.13em;
  text-transform:uppercase;opacity:.5}
.${v.c}-tag{padding:3px 8px;border-radius:999px;font-family:var(--mono,ui-monospace);font-size:8.5px;
  letter-spacing:.1em;text-transform:uppercase;line-height:1.4;${fill(v)}}
.${v.c}-track{--dx:0px;--inset:6px;--knob:${v.sz === "lg" ? 48 : v.sz === "sm" ? 38 : 44}px;
  --base:${v.sz === "lg" ? 54 : v.sz === "sm" ? 44 : 50}px;
  position:relative;height:${v.sz === "lg" ? 60 : v.sz === "sm" ? 48 : 54}px;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 16%,transparent);
  background:color-mix(in srgb,currentColor 5%,transparent);touch-action:none;overflow:hidden;
  transition:border-color 200ms linear}
.${v.c}-fill{position:absolute;left:0;top:6px;height:var(--knob);width:calc(var(--base) + var(--dx));
  border-radius:0 999px 999px 0;background:var(--accent);
  transition:width 340ms ${EZ(v)}}
.${v.c}.is-done .${v.c}-fill{width:100%}
.${v.c}-mid{position:absolute;top:0;bottom:0;left:calc(6px + (100% - var(--knob) - 12px) * 0.5);width:0;
  border-left:1px dashed color-mix(in srgb,currentColor 26%,transparent);pointer-events:none}
.${v.c}-lbl{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;
  opacity:1;transition:opacity 130ms linear;
  padding:0 ${v.sz === "lg" ? 62 : 56}px 0 ${v.sz === "lg" ? 62 : 56}px}
.${v.c}-lbl>span{grid-area:1/1;font-size:${FSZ(v)};font-weight:600;letter-spacing:-.01em;
  transition:opacity 160ms linear,transform 260ms ${OUT}}
.${v.c}-lbl-b{opacity:0;transform:translateY(6px)}
.${v.c}.is-drag:not(.is-done) .${v.c}-lbl,.${v.c}.is-armed:not(.is-done) .${v.c}-lbl{opacity:0}
.${v.c}.is-done .${v.c}-lbl-a{opacity:0;transform:translateY(-6px)}
.${v.c}.is-done .${v.c}-lbl-b{opacity:1;transform:none}
.${v.c}-knob{position:absolute;top:6px;left:6px;width:var(--knob);height:var(--knob);border-radius:50%;
  display:grid;place-items:center;background:var(--accent);color:var(--accent-ink);
  box-shadow:0 5px 14px -7px rgba(0,0,0,.85);cursor:grab;touch-action:none;outline:none;
  transform:translateX(var(--dx));transition:transform 340ms ${EZ(v)};will-change:transform}
.${v.c}-knob:active{cursor:grabbing}
.${v.c}-knob:focus-visible{outline:2px solid var(--accent-ink);outline-offset:-4px}
.${v.c}-knob svg{position:absolute;width:${v.sz === "lg" ? 20 : 17}px;height:${v.sz === "lg" ? 20 : 17}px;
  fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.${v.c}-lock{opacity:1;transition:opacity 140ms linear}
.${v.c}-check{opacity:0;stroke-dasharray:24;stroke-dashoffset:24;
  transition:opacity 120ms linear,stroke-dashoffset 300ms ${OUT}}
.${v.c}.is-armed .${v.c}-lock,.${v.c}.is-done .${v.c}-lock{opacity:0}
.${v.c}.is-armed .${v.c}-check,.${v.c}.is-done .${v.c}-check{opacity:1;stroke-dashoffset:0}
.${v.c}.is-done .${v.c}-track{border-color:color-mix(in srgb,var(--accent) 45%,transparent)}
.${v.c}.is-drag .${v.c}-knob,.${v.c}.is-drag .${v.c}-fill{transition:none}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-hint{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.03em;opacity:.42}
.${v.c}-reset{background:transparent;border:0;padding:1px 0;color:inherit;font-family:var(--mono,ui-monospace);
  font-size:8.5px;letter-spacing:.1em;text-transform:uppercase;opacity:.55;cursor:pointer;
  text-decoration:underline;text-underline-offset:3px;
  text-decoration-color:color-mix(in srgb,currentColor 35%,transparent)}
.${v.c}-reset:hover{opacity:1}
@media (prefers-reduced-motion:reduce){
  .${v.c}-knob,.${v.c}-fill,.${v.c}-lbl>span,.${v.c}-lock,.${v.c}-check{transition:none}
}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var track = box.querySelector(".${v.c}-track");
var knob = box.querySelector(".${v.c}-knob");
var tag = box.querySelector("[data-state]");
var hint = box.querySelector("[data-hint]");
var reset = box.querySelector(".${v.c}-reset");
var travel = 1, dx = 0, armed = false, drag = false, sx = 0, x0 = 0;
function measure(){
  travel = Math.max(1, track.clientWidth - knob.offsetWidth - 12);
}
function place(px, animate){
  dx = Math.max(0, Math.min(travel, px));
  track.style.setProperty("--dx", dx.toFixed(1) + "px");
  if (animate === false) {
    track.classList.add("is-drag");
  }
}
function setState(s){
  box.classList.toggle("is-armed", s !== "idle");
  box.classList.toggle("is-done", s === "done");
  if (s === "idle") {
    tag.textContent = "Draft";
    hint.textContent = "Drag past the midpoint";
    knob.setAttribute("aria-valuenow", "0");
    knob.setAttribute("aria-valuetext", "Not armed");
  } else if (s === "armed") {
    tag.textContent = "Committed";
    hint.textContent = "Committed at 50% · release to finish";
    knob.setAttribute("aria-valuenow", "50");
    knob.setAttribute("aria-valuetext", "Committed at the midpoint");
  } else {
    tag.textContent = "Live";
    hint.textContent = "Published · reset to run again";
    knob.setAttribute("aria-valuenow", "100");
    knob.setAttribute("aria-valuetext", "Published");
  }
}
function arm(){
  if (armed) return;
  armed = true;
  setState("armed");
}
function finish(){
  measure();
  track.classList.remove("is-drag");
  place(travel, true);
  setState("done");
}
knob.addEventListener("pointerdown", function(e){
  measure();
  drag = true;
  sx = e.clientX;
  x0 = dx;
  track.classList.add("is-drag");
  try { knob.setPointerCapture(e.pointerId); } catch (err) {}
  e.preventDefault();
});
knob.addEventListener("pointermove", function(e){
  if (!drag) return;
  place(x0 + (e.clientX - sx), false);
  if (!armed && dx >= travel * 0.5) arm();
});
function endDrag(){
  if (!drag) return;
  drag = false;
  track.classList.remove("is-drag");
  if (armed) finish();
  else place(0);
}
knob.addEventListener("pointerup", endDrag);
knob.addEventListener("pointercancel", endDrag);
knob.addEventListener("keydown", function(e){
  measure();
  var stepPx = (e.shiftKey ? 0.2 : 0.06) * travel;
  if (e.key === "ArrowRight" || e.key === "ArrowUp") {
    place(dx + stepPx);
    if (!armed && dx >= travel * 0.5) arm();
    e.preventDefault();
  } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
    if (!armed) place(dx - stepPx);
    e.preventDefault();
  } else if (e.key === "Home") {
    if (!armed) place(0);
    e.preventDefault();
  } else if (e.key === "End" || e.key === "Enter") {
    if (!armed) arm();
    finish();
    e.preventDefault();
  }
});
reset.addEventListener("click", function(){
  armed = false;
  track.classList.remove("is-drag");
  measure();
  place(0);
  setState("idle");
});
measure();
requestAnimationFrame(measure);
setState("idle");`,
  tw: (v) => `<div class="w-full max-w-[320px]">
  <div class="flex items-center justify-between"><span class="font-mono text-[8.5px] uppercase tracking-widest text-zinc-500">Release 1.4.0</span><span class="rounded-full border border-white/20 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-zinc-400">Draft</span></div>
  <div class="relative mt-2.5 h-[54px] rounded-2xl border border-white/20 bg-white/5">
    <span class="absolute inset-y-0 left-0 w-1/2 rounded-2xl bg-[#1d4ed8]/40"></span>
    <span class="absolute left-1/2 top-1/2 h-5 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded bg-white/30"></span>
    <span class="absolute inset-0 grid place-items-center text-[13.5px] font-semibold text-zinc-200">Slide to publish</span>
    <span class="absolute left-1.5 top-1.5 grid size-11 place-items-center rounded-full bg-[#1d4ed8] text-white"><svg viewBox="0 0 24 24" class="size-4 fill-none stroke-current stroke-[1.8]"><rect x="5" y="10.5" width="14" height="9.5" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg></span>
  </div>
  <div class="mt-1.5 flex justify-between font-mono text-[8.5px] text-zinc-500"><span>Drag past the midpoint</span><span class="underline underline-offset-2">Reset</span></div>
</div>`
});

/* ------------------------------------------------------------
   5 · Purposeful feedback morph · Buttons
   ------------------------------------------------------------ */
FX({
  cat: "Buttons", slug: "morph-feedback", name: "Purposeful feedback morph", seed: 605, count: 24,
  tags: "interaction craft button morph feedback pill press 0.97 undo delete archiving delight emil",
  note: "The press is a 0.97 scale, and the click is one crisp morph: the pill narrows, the trash swaps for a drawn check, and the label rises out while Archived rises in. It is a rare action, so the six-second undo bar is worth watching.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-row">
    <button class="${v.c}-btn" type="button" aria-pressed="false">
      <span class="${v.c}-ic" aria-hidden="true">
        <svg class="${v.c}-trash" viewBox="0 0 24 24"><path d="M4 7h16M9.5 7V5.4A1.4 1.4 0 0 1 10.9 4h2.2a1.4 1.4 0 0 1 1.4 1.4V7M6.5 7l.8 11.6A2 2 0 0 0 9.3 20.5h5.4a2 2 0 0 0 2-1.9L17.5 7M10 11v5M14 11v5"/></svg>
        <svg class="${v.c}-check" viewBox="0 0 24 24"><path d="m5 12.6 4.6 4.6L19 7.4"/></svg>
      </span>
      <span class="${v.c}-slot"><span>Delete project</span><span>Archived</span></span>
      <span class="${v.c}-sweep" aria-hidden="true"></span>
      <span class="${v.c}-bar" aria-hidden="true"><i></i></span>
    </button>
    <button class="${v.c}-undo" type="button" aria-hidden="true" disabled>Undo</button>
  </div>
  <p class="${v.c}-cap" role="status" aria-live="polite">Deletes are reversible for 6 s</p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;display:flex;flex-direction:column;align-items:flex-start;gap:9px;
  font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-row{display:flex;align-items:center;gap:10px}
.${v.c}-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;
  width:${v.sz === "lg" ? 198 : v.sz === "sm" ? 168 : 184}px;height:${v.sz === "lg" ? 48 : v.sz === "sm" ? 40 : 44}px;
  border-radius:${R(v)};${fill(v)};font-family:inherit;font-size:${FSZ(v)};font-weight:600;line-height:1;
  cursor:pointer;overflow:hidden;touch-action:manipulation;-webkit-tap-highlight-color:transparent;
  transition:transform 120ms ${ARC},width 260ms ${OUT},background-color 220ms linear,color 220ms linear,
    border-color 220ms linear,box-shadow 220ms linear,filter 220ms linear}
.${v.c}-btn:active{transform:scale(.97)}
@media (hover:hover) and (pointer:fine){.${v.c}:not(.is-done) .${v.c}-btn:hover{${fillHover(v)}}}
.${v.c}.is-done .${v.c}-btn{width:${v.sz === "lg" ? 172 : v.sz === "sm" ? 144 : 158}px;
  background:color-mix(in srgb,currentColor 8%,transparent);background-image:none;color:inherit;
  border-color:color-mix(in srgb,currentColor 24%,transparent);box-shadow:none;filter:none}
.${v.c}-ic{position:relative;flex:none;width:16px;height:16px}
.${v.c}-ic svg{position:absolute;inset:0;width:16px;height:16px;fill:none;stroke:currentColor;
  stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.${v.c}-trash{opacity:1;transition:opacity 140ms linear}
.${v.c}-check{opacity:0;stroke-dasharray:24;stroke-dashoffset:24;
  transition:opacity 120ms linear,stroke-dashoffset 320ms ${OUT}}
.${v.c}.is-done .${v.c}-trash{opacity:0}
.${v.c}.is-done .${v.c}-check{opacity:1;stroke-dashoffset:0;stroke:var(--accent)}
.${v.c}-slot{display:grid;place-items:center;overflow:hidden}
.${v.c}-slot>span{grid-area:1/1;white-space:nowrap;transition:opacity 150ms linear,transform 260ms ${OUT}}
.${v.c}-slot>span+span{opacity:0;transform:translateY(7px)}
.${v.c}.is-done .${v.c}-slot>span:first-child{opacity:0;transform:translateY(-7px)}
.${v.c}.is-done .${v.c}-slot>span+span{opacity:1;transform:none}
.${v.c}-sweep{position:absolute;inset:0;pointer-events:none;opacity:0;
  background:linear-gradient(100deg,transparent 16%,color-mix(in srgb,var(--accent-ink) 24%,transparent) 48%,transparent 80%);
  transform:translateX(-120%)}
.${v.c}.is-done .${v.c}-sweep{animation:${v.c}-sweep 460ms ease-out}
.${v.c}-bar{position:absolute;left:0;right:0;bottom:0;height:2px;overflow:hidden;background:transparent;opacity:0}
.${v.c}-bar i{display:block;width:100%;height:100%;background:var(--accent);transform:scaleX(1);transform-origin:left}
.${v.c}.is-done .${v.c}-bar{opacity:1}
.${v.c}.is-done .${v.c}-bar i{animation:${v.c}-drain 6000ms linear forwards}
.${v.c}-undo{background:transparent;border:0;padding:0 2px;color:inherit;font-family:var(--mono,ui-monospace);
  font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;
  opacity:0;transform:translateX(-4px);pointer-events:none;text-decoration:underline;text-underline-offset:3px;
  text-decoration-color:color-mix(in srgb,currentColor 40%,transparent);
  transition:opacity 180ms linear,transform 220ms ${OUT}}
.${v.c}.is-done .${v.c}-undo{opacity:.75;transform:none;pointer-events:auto}
.${v.c}.is-done .${v.c}-undo:hover{opacity:1}
.${v.c}-undo:disabled{cursor:default}
.${v.c}-undo:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.${v.c}-cap{display:flex;align-items:center;gap:6px;margin:0;font-family:var(--mono,ui-monospace);
  font-size:8.5px;letter-spacing:.04em;line-height:1.5;opacity:.4}
.${v.c}-cap::before{content:"";flex:none;width:5px;height:5px;border-radius:50%;background:currentColor;opacity:.5}
.${v.c}.is-done .${v.c}-cap{opacity:.62}
.${v.c}.is-done .${v.c}-cap::before{background:var(--accent);opacity:1}
@keyframes ${v.c}-sweep{
  0%{transform:translateX(-120%);opacity:0}
  22%{opacity:1}
  100%{transform:translateX(120%);opacity:0}
}
@keyframes ${v.c}-drain{to{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){
  .${v.c}-btn,.${v.c}-slot>span,.${v.c}-trash,.${v.c}-check,.${v.c}-undo{transition:none}
  .${v.c}.is-done .${v.c}-sweep{animation:none}
}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var btn = box.querySelector(".${v.c}-btn");
var undo = box.querySelector(".${v.c}-undo");
var cap = box.querySelector(".${v.c}-cap");
var timer = 0;
function reset(){
  clearTimeout(timer);
  box.classList.remove("is-done");
  undo.disabled = true;
  undo.setAttribute("aria-hidden", "true");
  btn.setAttribute("aria-pressed", "false");
  cap.textContent = "Deletes are reversible for 6 s";
}
btn.addEventListener("click", function(){
  if (box.classList.contains("is-done")) return;
  box.classList.add("is-done");
  undo.disabled = false;
  undo.removeAttribute("aria-hidden");
  btn.setAttribute("aria-pressed", "true");
  cap.textContent = "Project archived. Undo within 6 s.";
  clearTimeout(timer);
  timer = setTimeout(reset, 6000);
});
undo.addEventListener("click", function(){
  reset();
  btn.focus({ preventScroll: true });
});`,
  tw: (v) => `<div class="flex w-full max-w-[320px] flex-col items-start gap-2.5">
  <div class="flex items-center gap-2.5">
    <button type="button" class="inline-flex h-11 w-[184px] items-center justify-center gap-2 rounded-${v.sh === "pill" ? "full" : "xl"} bg-[#1d4ed8] px-5 text-[13.5px] font-semibold text-white transition-transform duration-150 active:scale-[0.97]">
      <svg viewBox="0 0 24 24" class="size-4 fill-none stroke-current stroke-[1.8]"><path d="M4 7h16M9.5 7V5.4A1.4 1.4 0 0 1 10.9 4h2.2a1.4 1.4 0 0 1 1.4 1.4V7M6.5 7l.8 11.6A2 2 0 0 0 9.3 20.5h5.4a2 2 0 0 0 2-1.9L17.5 7"/></svg>
      Delete project
    </button>
    <span class="font-mono text-[9.5px] uppercase tracking-widest text-zinc-500">Undo</span>
  </div>
  <p class="font-mono text-[8.5px] text-zinc-500">Deletes are reversible for 6 s</p>
</div>`
});

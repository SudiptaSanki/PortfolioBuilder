import { R, FSZ, EZ, DR, FX } from "../core/engine.js";

/* ============================================================
   VIEW CRAFT — two families cut from the way Paco Coursey
   (paco.me/craft), Linear and the CSS View Transitions API
   handle a change of state with a moving shape.

   The rules these pieces put on the shelf:
     · a highlight is a mask that travels, not a background that jumps
     · the label above the mask is the same text in the opposite ink
     · a shared element is named before the change and ridden through it
     · a fallback cuts at once instead of imitating the API badly

   Registered with FX so the 5,797 ids already on the shelf do not
   move; these run their own 24-step ladder afterwards:
   2 families x 24 variants = 48 pieces, 5,845 in total.
   ============================================================ */

export const OUT = "cubic-bezier(.16,1,.3,1)";

/* ------------------------------------------------------------
   Fill and ink for a moving mask. Unlike a button's fill(), the
   mask is a full-size layer that gets clipped, so borders become
   inset rings and every option stays opaque enough to hide the
   label underneath it.
   ------------------------------------------------------------ */
const MASK_BG = {
  solid: "background:var(--accent)",
  soft: "background:var(--accent-soft)",
  outline: "background:color-mix(in srgb,#0c0c10 88%,var(--accent));box-shadow:inset 0 0 0 1px var(--accent)",
  gradient: "background:linear-gradient(135deg,var(--accent),var(--accent-dark))",
  glow: "background:var(--accent);box-shadow:0 6px 22px -8px var(--accent-glow),inset 0 0 0 1px color-mix(in srgb,#fff 16%,transparent)",
  duotone: "background:linear-gradient(150deg,var(--accent-soft),#fffdf6 72%)",
  rim: "background:linear-gradient(180deg,color-mix(in srgb,#1a1e28 78%,var(--accent)),#12141b);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 88%,transparent),0 0 20px -12px var(--accent-glow)",
  ghost: "background:color-mix(in srgb,#0c0c10 86%,var(--accent));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 55%,transparent)",
  ink: "background:#f4f4f5",
  frost: "background:color-mix(in srgb,#16161c 86%,var(--accent));box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)"
};
const MASK_INK = {
  solid: "var(--accent-ink)",
  soft: "var(--accent-dark)",
  outline: "var(--accent)",
  gradient: "var(--accent-ink)",
  glow: "var(--accent-ink)",
  duotone: "var(--accent-dark)",
  rim: "#f4f6fb",
  ghost: "var(--accent)",
  ink: "#09090b",
  frost: "#f4f4f5"
};

/* The card's cover takes the same ten treatments, so the ladder is visible
   on the thumbnail before anyone opens it. */
const COVER = {
  solid: "linear-gradient(118deg,var(--accent),var(--accent-dark))",
  soft: "linear-gradient(118deg,var(--accent-soft),color-mix(in srgb,var(--accent-soft) 40%,#101014))",
  outline: "linear-gradient(118deg,color-mix(in srgb,var(--accent) 12%,#101014),#101014 78%)",
  gradient: "linear-gradient(118deg,var(--accent),var(--accent-dark) 52%,var(--accent))",
  glow: "radial-gradient(70% 120% at 22% 0%,color-mix(in srgb,var(--accent) 80%,transparent),transparent 68%),linear-gradient(118deg,var(--accent-dark),#101014)",
  duotone: "linear-gradient(150deg,var(--accent-soft),#fffdf6 76%)",
  rim: "linear-gradient(118deg,color-mix(in srgb,#1b2030 76%,var(--accent)),#0e1016)",
  ghost: "repeating-linear-gradient(135deg,color-mix(in srgb,var(--accent) 22%,transparent) 0 7px,transparent 7px 14px)",
  ink: "linear-gradient(118deg,#f4f4f5,#d4d4d8)",
  frost: "linear-gradient(118deg,color-mix(in srgb,var(--accent) 30%,#17171d),#141419)"
};

/* ------------------------------------------------------------
   1 · Exclusion clip-path tabs · Tabs & popups
   ------------------------------------------------------------ */
FX({
  cat: "Tabs & popups", slug: "excl-tabs", name: "Exclusion clip-path tabs", seed: 606, count: 24,
  tags: "tabs clip-path inset mask exclusion sliding indicator paco coursey stripe linear keyboard arrows",
  note: "One clip-path inset() carries the highlight. Over it sits a second copy of the labels in the opposite ink, cut by exactly that shape, so each letter flips as the pill crosses it. Arrow keys move with focus, and the footer prints the inset it is using.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head"><span class="${v.c}-k">Workspace</span><span class="${v.c}-crumb">acme / billing</span></div>
  <div class="${v.c}-track" role="tablist" aria-label="Billing sections">
    <span class="${v.c}-fill" aria-hidden="true"></span>
    <div class="${v.c}-base">
      <button class="${v.c}-tab" type="button" role="tab" id="${v.c}-t1" aria-selected="true" aria-controls="${v.c}-p" tabindex="0">Overview</button>
      <button class="${v.c}-tab" type="button" role="tab" id="${v.c}-t2" aria-selected="false" aria-controls="${v.c}-p" tabindex="-1">Usage</button>
      <button class="${v.c}-tab" type="button" role="tab" id="${v.c}-t3" aria-selected="false" aria-controls="${v.c}-p" tabindex="-1">Invoices</button>
    </div>
    <div class="${v.c}-mask" aria-hidden="true"><span>Overview</span><span>Usage</span><span>Invoices</span></div>
  </div>
  <div class="${v.c}-panel" id="${v.c}-p" role="tabpanel" aria-labelledby="${v.c}-t1" tabindex="0">
    <div class="${v.c}-prow"><span class="${v.c}-pl" data-pl>Seat usage</span><b class="${v.c}-pv" data-pv>18 of 25 seats</b></div>
    <span class="${v.c}-bar" aria-hidden="true"><i data-pbar></i></span>
  </div>
  <div class="${v.c}-foot"><code class="${v.c}-clip" data-clip>clip-path: inset(…)</code><span class="${v.c}-keys">← →</span></div>
</div>`,
  css: (v) => {
    const h = v.sz === "lg" ? 38 : v.sz === "sm" ? 28 : 32;
    return `.${v.c}{width:100%;max-width:320px;display:flex;flex-direction:column;gap:6px;
  font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.5}
.${v.c}-crumb{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.04em;opacity:.32}
.${v.c}-track{--clip:inset(0 100% 0 0 round 9px);position:relative;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:color-mix(in srgb,currentColor 4%,transparent);isolation:isolate}
.${v.c}-base{position:relative;z-index:0;display:flex;padding:4px}
.${v.c}-tab{flex:1 1 0;min-width:0;height:${h}px;display:flex;align-items:center;justify-content:center;
  padding:0 6px;border:0;border-radius:calc(${R(v)} * .62);background:transparent;color:inherit;
  font-family:inherit;font-size:${FSZ(v)};font-weight:560;letter-spacing:-.012em;line-height:1;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.6;cursor:pointer;
  touch-action:manipulation;-webkit-tap-highlight-color:transparent;
  transition:opacity 180ms linear}
@media (hover:hover) and (pointer:fine){.${v.c}-tab:hover{opacity:.86}}
.${v.c}-tab[aria-selected="true"]{opacity:0}
.${v.c}-tab:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.${v.c}-fill{position:absolute;inset:0;z-index:1;pointer-events:none;${MASK_BG[v.t]};
  clip-path:var(--clip);will-change:clip-path}
.${v.c}-mask{position:absolute;inset:0;z-index:2;pointer-events:none;display:flex;padding:4px;
  color:${MASK_INK[v.t]};clip-path:var(--clip);will-change:clip-path}
.${v.c}-mask span{flex:1 1 0;min-width:0;height:${h}px;display:flex;align-items:center;justify-content:center;
  padding:0 6px;font-size:${FSZ(v)};font-weight:560;letter-spacing:-.012em;line-height:1;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}.is-ready .${v.c}-fill,.${v.c}.is-ready .${v.c}-mask{transition:clip-path ${DR(v)} ${EZ(v)}}
.${v.c}.is-instant .${v.c}-fill,.${v.c}.is-instant .${v.c}-mask{transition:none}
.${v.c}-panel{padding:9px 11px 10px;border-radius:calc(${R(v)} * .72);
  border:1px solid color-mix(in srgb,currentColor 9%,transparent);
  background:linear-gradient(180deg,color-mix(in srgb,currentColor 4%,transparent),transparent 76%)}
.${v.c}-panel:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-prow{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.${v.c}-pl{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.1em;
  text-transform:uppercase;opacity:.45}
.${v.c}-pv{font-size:${v.sz === "lg" ? 16 : v.sz === "sm" ? 12.5 : 14}px;font-weight:600;
  letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.${v.c}-bar{display:block;height:4px;margin-top:8px;border-radius:999px;overflow:hidden;
  background:color-mix(in srgb,currentColor 10%,transparent)}
.${v.c}-bar i{display:block;width:72%;height:100%;border-radius:999px;background:var(--accent);
  transition:width 420ms ${EZ(v)}}
.${v.c}.is-instant .${v.c}-bar i{transition:none}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-clip{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.01em;opacity:.4;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:232px}
.${v.c}-keys{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.1em;opacity:.3}
@media (prefers-reduced-motion:reduce){
  .${v.c}-fill,.${v.c}-mask,.${v.c}-bar i,.${v.c}-tab{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var track = box.querySelector(".${v.c}-track");
var fillEl = box.querySelector(".${v.c}-fill");
var tabs = Array.prototype.slice.call(box.querySelectorAll(".${v.c}-tab"));
var panel = box.querySelector(".${v.c}-panel");
var clipOut = box.querySelector("[data-clip]");
var pl = box.querySelector("[data-pl]");
var pv = box.querySelector("[data-pv]");
var bar = box.querySelector("[data-pbar]");
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
var DATA = [
  ["Seat usage", "18 of 25 seats", 72],
  ["API calls", "1.24M of 2M", 62],
  ["Paid this year", "$4,280", 84]
];
var cur = 0;
function paint(){
  var fb = fillEl.getBoundingClientRect();
  var tb = tabs[cur].getBoundingClientRect();
  if (!fb.width || !tb.width) return;
  var radius = parseFloat(getComputedStyle(track).borderTopLeftRadius) || 9;
  var rad = Math.max(3, Math.min(999, Math.round(radius - 4)));
  var left = Math.round(tb.left - fb.left);
  var right = Math.round(fb.right - tb.right);
  var clip = "inset(3px " + right + "px 3px " + left + "px round " + rad + "px)";
  track.style.setProperty("--clip", clip);
  if (clipOut) clipOut.textContent = "clip-path: " + clip;
}
function select(i, live){
  cur = (i + tabs.length) % tabs.length;
  for (var k = 0; k < tabs.length; k++) {
    var on = k === cur;
    tabs[k].setAttribute("aria-selected", on ? "true" : "false");
    tabs[k].tabIndex = on ? 0 : -1;
  }
  var d = DATA[cur];
  pl.textContent = d[0];
  pv.textContent = d[1];
  bar.style.width = d[2] + "%";
  panel.setAttribute("aria-labelledby", tabs[cur].id);
  if (live) paint(); else requestAnimationFrame(paint);
}
tabs.forEach(function(t, k){
  t.addEventListener("click", function(){ select(k, true); });
});
track.addEventListener("keydown", function(e){
  var next = -1;
  if (e.key === "ArrowRight") next = cur + 1;
  else if (e.key === "ArrowLeft") next = cur - 1;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = tabs.length - 1;
  if (next < 0) return;
  e.preventDefault();
  select(next, true);
  tabs[cur].focus();
});
function reduced(){
  box.classList.toggle("is-instant", !!(mq && mq.matches));
}
if (mq) {
  if (mq.addEventListener) mq.addEventListener("change", function(){ reduced(); paint(); });
  else if (mq.addListener) mq.addListener(function(){ reduced(); paint(); });
}
window.addEventListener("resize", paint);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(paint).catch(function(){});
reduced();
paint();
requestAnimationFrame(function(){ paint(); box.classList.add("is-ready"); });`,
  tw: (v) => `<div class="w-full max-w-[320px] rounded-${v.sh === "sharp" ? "[3px]" : v.sh === "squircle" ? "[20px]" : "xl"} border border-white/15 bg-white/[0.04] text-zinc-100">
  <div class="flex items-baseline justify-between px-2.5 pt-2"><span class="font-mono text-[8.5px] uppercase tracking-widest text-zinc-500">Workspace</span><span class="font-mono text-[8.5px] text-zinc-600">acme / billing</span></div>
  <div class="relative p-1">
    <div class="flex rounded-lg bg-white/[0.04] p-1">
      <span class="flex-1 rounded-md bg-[#1d4ed8] px-1.5 py-2 text-center text-[13px] font-semibold text-white">Overview</span>
      <span class="flex-1 px-1.5 py-2 text-center text-[13px] font-semibold text-zinc-400">Usage</span>
      <span class="flex-1 px-1.5 py-2 text-center text-[13px] font-semibold text-zinc-400">Invoices</span>
    </div>
  </div>
  <div class="mx-2 mb-2 rounded-lg border border-white/10 px-2.5 py-2">
    <div class="flex items-baseline justify-between"><span class="font-mono text-[8.5px] uppercase tracking-widest text-zinc-500">Seat usage</span><b class="text-sm font-semibold">18 of 25 seats</b></div>
    <span class="mt-2 block h-1 overflow-hidden rounded-full bg-white/10"><i class="block h-full w-[72%] rounded-full bg-[#1d4ed8]"></i></span>
  </div>
  <div class="flex justify-between px-2.5 pb-2 font-mono text-[8px] text-zinc-600"><span>clip-path: inset(3px 64% 3px 4px)</span><span>← →</span></div>
</div>`
});

/* ------------------------------------------------------------
   2 · View-transition shared card · Card effects
   ------------------------------------------------------------ */
FX({
  cat: "Card effects", slug: "vt-morph", name: "View-transition shared card", seed: 607, count: 24, tall: true,
  tags: "view transitions api shared element card morph startViewTransition starting-style linear shared axis detail expand",
  note: "The title and the version badge keep the same view-transition-name while the card becomes the detail view, so both travel across the change instead of fading. The footer reports the measured transition time; with reduce motion or an older browser it cuts straight over.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-stage">
    <article class="${v.c}-mini" role="button" tabindex="0" aria-expanded="false" aria-controls="${v.c}-d" aria-label="Open the Aurora release card">
      <span class="${v.c}-cover" aria-hidden="true"></span>
      <span class="${v.c}-body">
        <span class="${v.c}-badge" data-mini-badge>v2.4 · beta</span>
        <span class="${v.c}-title" data-mini-title>Aurora release</span>
        <span class="${v.c}-sub">New palette engine, 14 fixes</span>
      </span>
      <span class="${v.c}-meta">14 fixes · 2.1% faster</span>
      <span class="${v.c}-go" aria-hidden="true">Open</span>
    </article>
    <article class="${v.c}-detail" id="${v.c}-d" hidden>
      <div class="${v.c}-dtop">
        <span class="${v.c}-badge ${v.c}-badge-d" data-detail-badge>v2.4 · beta</span>
        <button class="${v.c}-close" type="button" aria-label="Back to the release card">Close</button>
      </div>
      <h3 class="${v.c}-dtitle" data-detail-title>Aurora release</h3>
      <p class="${v.c}-dbody">Palette engine rebuilt on OKLCH, with contrast floors for every pair.</p>
      <ul class="${v.c}-dlist">
        <li><b>14</b> fixes</li>
        <li><b>2.1%</b> faster paint</li>
      </ul>
      <div class="${v.c}-dfoot"><span>Nov 24 · 6 min read</span><button class="${v.c}-cta" type="button">Notes</button></div>
    </article>
  </div>
  <div class="${v.c}-foot"><span class="${v.c}-dot" aria-hidden="true"></span><span class="${v.c}-mode" data-mode>ready</span><span class="${v.c}-stat" data-stat>title + badge named</span></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;display:flex;flex-direction:column;gap:7px;
  font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-stage{position:relative;width:100%;height:${v.sz === "lg" ? 196 : v.sz === "sm" ? 166 : 180}px}
.${v.c}-mini{position:absolute;inset:0;display:flex;flex-direction:column;text-align:left;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  background:linear-gradient(180deg,color-mix(in srgb,currentColor 4%,transparent),#0f0f13 72%);
  color:inherit;overflow:hidden;cursor:pointer;outline:none;
  transition:border-color 180ms linear,transform 160ms ${OUT}}
.${v.c}-mini[hidden]{display:none}
.${v.c}-mini:focus-visible{border-color:var(--accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 45%,transparent)}
@media (hover:hover) and (pointer:fine){.${v.c}-mini:hover{border-color:color-mix(in srgb,currentColor 26%,transparent)}}
.${v.c}-cover{position:relative;flex:none;height:${v.sz === "lg" ? 74 : v.sz === "sm" ? 58 : 64}px;
  background:${COVER[v.t]}}
.${v.c}-cover::after{content:"";position:absolute;inset:0;opacity:.32;
  background-image:linear-gradient(90deg,color-mix(in srgb,currentColor 9%,transparent) 1px,transparent 1px);
  background-size:22px 100%;mask-image:linear-gradient(180deg,#000,transparent)}
.${v.c}-badge{display:inline-block;align-self:flex-start;padding:2px 6px;border-radius:${v.sh === "sharp" ? "3px" : "999px"};
  background:color-mix(in srgb,#0b0b0f 62%,transparent);color:#f4f4f5;
  border:1px solid color-mix(in srgb,currentColor 20%,transparent);
  font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.08em;line-height:1.5;white-space:nowrap}
.${v.c}-badge-d{position:static;background:color-mix(in srgb,var(--accent) 22%,transparent);
  border-color:color-mix(in srgb,var(--accent) 45%,transparent);color:var(--accent-ink)}
.${v.c}-body{display:flex;flex-direction:column;gap:4px;padding:9px 11px 10px;
  margin-top:-9px;position:relative;z-index:2}
.${v.c}-title{display:block;font-size:${v.sz === "lg" ? 16.5 : v.sz === "sm" ? 13.5 : 15}px;font-weight:600;
  letter-spacing:-.022em;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-sub{display:block;font-size:${v.sz === "lg" ? 11.5 : 10.5}px;line-height:1.35;opacity:.5;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-go{position:absolute;right:9px;bottom:9px;padding:3px 8px;border-radius:999px;
  border:1px solid color-mix(in srgb,currentColor 18%,transparent);
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.08em;text-transform:uppercase;
  opacity:.6;pointer-events:none}
.${v.c}-meta{position:absolute;left:11px;bottom:12px;font-family:var(--mono,ui-monospace);
  font-size:8.5px;letter-spacing:.04em;opacity:.38;pointer-events:none;
  max-width:160px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-detail{position:absolute;inset:0;display:none;flex-direction:column;gap:5px;padding:10px 12px 11px;
  border-radius:${R(v)};border:1px solid color-mix(in srgb,var(--accent) 32%,transparent);
  background:linear-gradient(180deg,#1a1a21,#111116);color:inherit;overflow:hidden;
  transition:opacity 240ms linear,transform 300ms ${OUT},display 0s allow-discrete}
.${v.c}-detail:not([hidden]){display:flex}
@starting-style{
  .${v.c}-detail:not([hidden]){opacity:0;transform:translateY(10px)}
}
.${v.c}-dtop{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-close{padding:2px 4px;border:0;background:transparent;color:inherit;cursor:pointer;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.1em;text-transform:uppercase;
  opacity:.55;text-decoration:underline;text-underline-offset:3px;touch-action:manipulation}
.${v.c}-close:hover{opacity:1}
.${v.c}-close:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-dtitle{display:block;margin:2px 0 0;font-size:${v.sz === "lg" ? 17 : v.sz === "sm" ? 14.5 : 15.5}px;
  font-weight:600;letter-spacing:-.025em;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-dbody{margin:0;font-size:${v.sz === "lg" ? 11.5 : 10.5}px;line-height:1.45;opacity:.62;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.${v.c}-dlist{display:flex;gap:14px;margin:1px 0 0;padding:0;list-style:none;
  font-family:var(--mono,ui-monospace);font-size:9px;letter-spacing:.02em;opacity:.7}
.${v.c}-dlist b{font-weight:600;color:color-mix(in srgb,var(--accent) 55%,currentColor)}
.${v.c}-dfoot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.03em;opacity:.45}
.${v.c}-cta{padding:4px 9px;border-radius:calc(${R(v)} * .5);border:1px solid var(--accent);
  background:var(--accent);color:var(--accent-ink);font-family:inherit;font-size:9px;font-weight:600;
  letter-spacing:.06em;text-transform:uppercase;line-height:1.3;cursor:pointer;
  transition:transform 120ms ${OUT},filter 140ms linear;touch-action:manipulation}
.${v.c}-cta:active{transform:scale(.97)}
.${v.c}-cta:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-foot{display:flex;align-items:center;gap:6px;font-family:var(--mono,ui-monospace);
  font-size:8.5px;letter-spacing:.03em;opacity:.55;white-space:nowrap;overflow:hidden}
.${v.c}-dot{flex:none;width:5px;height:5px;border-radius:50%;background:var(--accent);opacity:.9}
.${v.c}-mode{opacity:1;color:color-mix(in srgb,var(--accent) 45%,currentColor)}
.${v.c}-stat{overflow:hidden;text-overflow:ellipsis;opacity:.9}
@media (prefers-reduced-motion:reduce){
  .${v.c}-mini,.${v.c}-detail,.${v.c}-cta{transition:none}
}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var mini = box.querySelector(".${v.c}-mini");
var detail = box.querySelector(".${v.c}-detail");
var closeBtn = box.querySelector(".${v.c}-close");
var cta = box.querySelector(".${v.c}-cta");
var miniT = box.querySelector("[data-mini-title]");
var miniB = box.querySelector("[data-mini-badge]");
var detailT = box.querySelector("[data-detail-title]");
var detailB = box.querySelector("[data-detail-badge]");
var modeEl = box.querySelector("[data-mode]");
var stat = box.querySelector("[data-stat]");
var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
var api = typeof document.startViewTransition === "function";
var uid = "v" + Math.random().toString(36).slice(2, 8);
var NAME_T = uid + "title";
var NAME_B = uid + "badge";
var open = false, seq = 0;
function name(node, on){
  if (!node) return;
  node.style.viewTransitionName = on ? node === miniT || node === detailT ? NAME_T : NAME_B : "none";
}
function nameState(isOpen){
  name(miniT, !isOpen);
  name(miniB, !isOpen);
  name(detailT, isOpen);
  name(detailB, isOpen);
}
function swapOpen(){
  mini.hidden = true;
  detail.hidden = false;
  mini.setAttribute("aria-expanded", "true");
  open = true;
  nameState(true);
  try { closeBtn.focus({ preventScroll: true, focusVisible: false }); } catch (e) { try { closeBtn.focus({ preventScroll: true }); } catch (e2) {} }
}
function swapClose(){
  detail.hidden = true;
  mini.hidden = false;
  mini.setAttribute("aria-expanded", "false");
  open = false;
  nameState(false);
  try { mini.focus({ preventScroll: true, focusVisible: false }); } catch (e) { try { mini.focus({ preventScroll: true }); } catch (e2) {} }
}
function reduced(){ return !!(mq && mq.matches); }
function rectOf(node){ return node ? node.getBoundingClientRect() : null; }
function flip(node, prev){
  if (!prev || !prev.width || !node || !node.animate) return;
  var now = node.getBoundingClientRect();
  if (!now.width) return;
  var dx = prev.left - now.left;
  var dy = prev.top - now.top;
  var sx = prev.width / now.width;
  var sy = prev.height / now.height;
  node.animate(
    [{ transform: "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ")", transformOrigin: "left top" },
     { transform: "none", transformOrigin: "left top" }],
    { duration: 340, easing: "cubic-bezier(.16,1,.3,1)" }
  );
}
function run(swap, label, prev){
  var mine = ++seq;
  if (reduced() || !api) {
    swap();
    if (!reduced() && prev) { flip(open ? detailT : miniT, prev.t); flip(open ? detailB : miniB, prev.b); }
    box.setAttribute("data-mode", reduced() ? "instant" : "fallback");
    if (modeEl) modeEl.textContent = reduced() ? "reduce motion · cut" : "no API · flip";
    if (stat) stat.textContent = reduced() ? "instant, 0 ms" : "flip 340 ms";
    return;
  }
  var clock = function(){ return (window.performance && performance.now) ? performance.now() : Date.now(); };
  try {
    var vt = document.startViewTransition(swap);
    box.setAttribute("data-mode", "vt");
    if (modeEl) modeEl.textContent = "view transition";
    if (stat) stat.textContent = "running…";
    var started = 0;
    vt.ready.then(function(){ started = clock(); }).catch(function(){});
    vt.finished.then(function(){
      if (mine !== seq) return;
      var ms = started ? Math.round(clock() - started) : 0;
      if (stat) stat.textContent = label + " · " + ms + " ms · 2 shared names";
    }).catch(function(){
      if (mine !== seq) return;
      box.setAttribute("data-mode", "fallback");
      if (modeEl) modeEl.textContent = "VT skipped · cut";
      if (stat) stat.textContent = "instant";
    });
  } catch (e) {
    swap();
    box.setAttribute("data-mode", "fallback");
    if (modeEl) modeEl.textContent = "VT failed · cut";
    if (stat) stat.textContent = "instant";
  }
}
function expand(){
  if (open) return;
  var prev = { t: rectOf(miniT), b: rectOf(miniB) };
  run(swapOpen, "Opened", prev);
}
function collapse(){
  if (!open) return;
  var prev = { t: rectOf(detailT), b: rectOf(detailB) };
  run(swapClose, "Collapsed", prev);
}
mini.addEventListener("click", expand);
mini.addEventListener("keydown", function(e){
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); expand(); }
});
closeBtn.addEventListener("click", collapse);
detail.addEventListener("keydown", function(e){
  if (e.key === "Escape") { e.preventDefault(); collapse(); }
});
if (cta) cta.addEventListener("click", function(e){
  e.preventDefault();
  e.stopPropagation();
  stat.textContent = "notes · 6 min";
});
nameState(false);
box.setAttribute("data-mode", api ? "ready" : "fallback");`,
  tw: (v) => `<div class="w-full max-w-[320px]">
  <div class="relative h-[180px] overflow-hidden rounded-${v.sh === "sharp" ? "[3px]" : v.sh === "squircle" ? "[20px]" : "2xl"} border border-white/15 bg-gradient-to-b from-white/[0.04] to-[#0f0f13] text-zinc-100">
    <div class="h-16 bg-[radial-gradient(130%_150%_at_8%_-10%,rgba(29,78,216,.64),transparent_62%),radial-gradient(90%_120%_at_96%_0%,rgba(29,78,216,.2),transparent_66%),linear-gradient(118deg,#1d1d24,#101014_74%)]"></div>
    <div class="relative -mt-2 px-3 pb-3">
      <span class="inline-block rounded-full border border-white/20 bg-black/60 px-1.5 py-0.5 font-mono text-[8px] tracking-wider">v2.4 · beta</span>
      <span class="mt-1 block text-[15px] font-semibold tracking-tight">Aurora release</span>
      <span class="block text-[10.5px] text-zinc-500">New palette engine, 14 fixes</span>
    </div>
    <span class="absolute bottom-2.5 right-2.5 rounded-full border border-white/20 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-zinc-400">Open</span>
  </div>
  <div class="mt-1.5 flex items-center gap-1.5 font-mono text-[8.5px] text-zinc-500"><i class="size-1.5 rounded-full bg-[#60a5fa]"></i><span>view transition</span><span class="text-zinc-600">title + badge named</span></div>
</div>`
});

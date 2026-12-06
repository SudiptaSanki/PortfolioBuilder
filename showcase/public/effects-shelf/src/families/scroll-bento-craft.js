import { R, EZ, FX } from "../core/engine.js";

/* ============================================================
   SCROLL & BENTO CRAFT — four families cut from two places:
   scroll-driven-animations.style (Bramus Van Damme's demo index of
   the CSS scroll timelines) and the bento-grid portfolio, where one
   tile carries a live instrument instead of a paragraph.

   The rules these pieces put on the shelf:
     · a view() timeline reads the reader's position, not a clock
     · a mask that wipes is clip-path, so the paint never relayouts
     · a radar earns its third dimension from one perspective value
     · a gooey edge is four circles behind one blur-and-alpha filter
     · a heatmap is a grid of buttons, so the arrow keys can read it

   Registered with FX so the 5,965 ids already on the shelf do not
   move; these run their own 24-step ladder afterwards:
   4 families x 24 variants = 96 pieces, 6,061 in total.
   ============================================================ */

export const OUT = "cubic-bezier(.16,1,.3,1)";

/* ------------------------------------------------------------
   Ten tile finishes, shared by all four families so a bento row can
   be assembled from any of them and still read as one set. Every
   colour below is either a token or the accent, which is why the
   colour picker repaints the whole tile and leaves the ink legible.
   ------------------------------------------------------------ */
const TILE = {
  solid: {
    bg: "linear-gradient(158deg,color-mix(in srgb,var(--accent) 92%,#0b0b0f),color-mix(in srgb,var(--accent-dark) 88%,#08080b))",
    border: "1px solid color-mix(in srgb,var(--accent-dark) 70%,#000)",
    ink: "var(--accent-ink)", sub: "color-mix(in srgb,var(--accent-ink) 76%,transparent)",
    mark: "var(--accent-ink)",
    line: "color-mix(in srgb,var(--accent-ink) 24%,transparent)",
    well: "color-mix(in srgb,#08080b 24%,transparent)", edge: "0 20px 34px -28px rgba(0,0,0,.9)", frost: ""
  },
  soft: {
    bg: "linear-gradient(160deg,color-mix(in srgb,var(--accent-soft) 30%,#101014),#0e0e12 78%)",
    border: "1px solid color-mix(in srgb,var(--accent) 26%,transparent)",
    ink: "#f4f4f5", sub: "color-mix(in srgb,#f4f4f5 56%,transparent)",
    mark: "var(--accent)",
    line: "color-mix(in srgb,var(--accent) 24%,transparent)",
    well: "color-mix(in srgb,#08080b 46%,transparent)", edge: "0 20px 34px -30px rgba(0,0,0,.8)", frost: ""
  },
  outline: {
    bg: "linear-gradient(180deg,#0f0f14,#0b0b0f)",
    border: "1px solid color-mix(in srgb,var(--accent) 52%,transparent)",
    ink: "#f4f4f5", sub: "color-mix(in srgb,#f4f4f5 52%,transparent)",
    mark: "var(--accent)",
    line: "color-mix(in srgb,var(--accent) 40%,transparent)",
    well: "color-mix(in srgb,var(--accent) 5%,transparent)", edge: "0 0 0 1px color-mix(in srgb,var(--accent) 12%,transparent)", frost: ""
  },
  gradient: {
    bg: "linear-gradient(152deg,color-mix(in srgb,var(--accent) 62%,#0c0c10),#0c0c10 72%)",
    border: "1px solid color-mix(in srgb,#ffffff 12%,transparent)",
    ink: "#f4f4f5", sub: "color-mix(in srgb,#f4f4f5 60%,transparent)",
    mark: "var(--accent-ink)",
    line: "color-mix(in srgb,#ffffff 16%,transparent)",
    well: "color-mix(in srgb,#08080b 40%,transparent)", edge: "0 22px 40px -30px var(--accent-glow)", frost: ""
  },
  glow: {
    bg: "radial-gradient(120% 116% at 50% -10%,color-mix(in srgb,var(--accent) 30%,#0d0d11),#0a0a0d 68%)",
    border: "1px solid color-mix(in srgb,var(--accent) 30%,transparent)",
    ink: "#f4f4f5", sub: "color-mix(in srgb,#f4f4f5 58%,transparent)",
    mark: "var(--accent)",
    line: "color-mix(in srgb,var(--accent) 34%,transparent)",
    well: "color-mix(in srgb,#08080b 52%,transparent)", edge: "0 24px 44px -28px var(--accent-glow)", frost: ""
  },
  duotone: {
    bg: "linear-gradient(150deg,var(--accent-soft),#fbf7ef 76%)",
    border: "1px solid color-mix(in srgb,var(--accent) 22%,transparent)",
    ink: "#14161a", sub: "color-mix(in srgb,#14161a 56%,transparent)",
    mark: "var(--accent-dark)",
    line: "color-mix(in srgb,#14161a 16%,transparent)",
    well: "color-mix(in srgb,#14161a 6%,transparent)", edge: "0 20px 34px -28px rgba(0,0,0,.7)", frost: ""
  },
  rim: {
    bg: "linear-gradient(#12141b,#0e1016) padding-box,conic-gradient(from 140deg,var(--accent),#ffffff,var(--accent),#0b0f16,var(--accent)) border-box",
    border: "1.5px solid transparent",
    ink: "#f4f6fb", sub: "color-mix(in srgb,#f4f6fb 58%,transparent)",
    mark: "var(--accent)",
    line: "color-mix(in srgb,var(--accent) 34%,transparent)",
    well: "color-mix(in srgb,#05060a 46%,transparent)", edge: "0 22px 40px -30px var(--accent-glow)", frost: ""
  },
  ghost: {
    bg: "color-mix(in srgb,#f4f4f5 4%,transparent)",
    border: "1px dashed color-mix(in srgb,currentColor 22%,transparent)",
    ink: "inherit", sub: "color-mix(in srgb,currentColor 50%,transparent)",
    mark: "var(--accent)",
    line: "color-mix(in srgb,currentColor 16%,transparent)",
    well: "color-mix(in srgb,currentColor 3%,transparent)", edge: "none", frost: ""
  },
  ink: {
    bg: "linear-gradient(180deg,#ffffff,#f1f1f3)",
    border: "1px solid color-mix(in srgb,#09090b 12%,transparent)",
    ink: "#09090b", sub: "color-mix(in srgb,#09090b 54%,transparent)",
    mark: "var(--accent-dark)",
    line: "color-mix(in srgb,#09090b 14%,transparent)",
    well: "color-mix(in srgb,#09090b 5%,transparent)", edge: "0 18px 30px -26px rgba(0,0,0,.55)", frost: ""
  },
  frost: {
    bg: "color-mix(in srgb,#f4ead6 9%,transparent)",
    border: "1px solid color-mix(in srgb,#ffffff 20%,transparent)",
    ink: "#f4f4f5", sub: "color-mix(in srgb,#f4f4f5 58%,transparent)",
    mark: "var(--accent)",
    line: "color-mix(in srgb,#ffffff 20%,transparent)",
    well: "color-mix(in srgb,#0b0b0f 38%,transparent)", edge: "0 20px 34px -30px rgba(0,0,0,.6)",
    frost: "backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);"
  }
};

const COMMON = (v, f) =>
  `width:100%;max-width:318px;display:flex;flex-direction:column;gap:${v.sz === "sm" ? 7 : 9}px;
  padding:${v.sz === "lg" ? "13px 13px 11px" : "11px 11px 9px"};border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif;color:${f.ink};
  background:${f.bg};border:${f.border};box-shadow:${f.edge};${f.frost}`;

const HEAD = (v, f) =>
  `.${v.c}-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:0 1px}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.15em;text-transform:uppercase;color:${f.sub}}
.${v.c}-k b{font-weight:500;color:inherit}
.${v.c}-tiny{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.06em;color:${f.sub};
  font-variant-numeric:tabular-nums;white-space:nowrap}
.${v.c}-rule{height:1px;background:${f.line};border:0;margin:0}`;

/* ============================================================
   1 · SCROLL CURTAIN REVEAL · Scroll & Parallax
   ------------------------------------------------------------
   A plate sits below the fold of its own scrollport. `view()` reads
   the plate's entry progress and hands it to a clip-path on the veil
   above it, so the seal lifts top-first as the reader scrolls. The
   range is in the element's own geometry, which is why the reveal
   needs no resize listener and no scroll handler for the animation.
   The footer slider scrubs the same scroll, so the mask can be held
   at any point and read out.
   ============================================================ */
FX({
  cat: "Scroll & Parallax", slug: "scroll-curtain", name: "Scroll curtain reveal", seed: 702, count: 24, accent: "#0f766e",
  tags: "scroll driven animation view timeline clip-path curtain reveal reading mask css only animation-range scrub sticky",
  note: "The plate is pinned and the travel below it is a spacer, so the mask lifts over a still picture instead of sliding away with it. A view() timeline on that spacer starts a fifth of the way in, which is why the top of the plate is already showing at rest. The slider scrubs the same scroll, and the header prints the inset the mask is using, read back from the computed style.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head"><span class="${v.c}-k">Field notes · 12</span><code class="${v.c}-tiny" data-clip>inset(20% 0 0)</code></div>
  <div class="${v.c}-vp" tabindex="0" role="region" aria-label="Field note: scroll to lift the curtain">
    <div class="${v.c}-pin">
      <div class="${v.c}-art" aria-hidden="true"><i class="${v.c}-sky"></i><i class="${v.c}-sun"></i><i class="${v.c}-ridge"></i><i class="${v.c}-water"></i></div>
      <div class="${v.c}-veil" aria-hidden="true">
        <span class="${v.c}-seal">Sealed</span>
        <span class="${v.c}-vt">Plate 14</span>
        <span class="${v.c}-vr"></span>
        <span class="${v.c}-cue">scroll to lift</span>
      </div>
    </div>
    <div class="${v.c}-tail" aria-hidden="true"></div>
  </div>
  <div class="${v.c}-foot">
    <input class="${v.c}-scrub" type="range" min="0" max="100" value="0" step="1" aria-label="Scrub the scroll position">
    <span class="${v.c}-tag" data-tag>entry 20%</span>
  </div>
</div>`,
  css: (v) => {
    const f = TILE[v.t];
    const vp = v.sz === "lg" ? 158 : v.sz === "sm" ? 116 : 136;
    const travel = v.sz === "lg" ? 136 : v.sz === "sm" ? 96 : 120;
    const tail = Math.round(travel / 0.8);
    const over = tail - travel;
    return `.${v.c}{${COMMON(v, f)}}
${HEAD(v, f)}
.${v.c}-vp{position:relative;height:${vp}px;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;
  border-radius:calc(${R(v)} * .62);background:${f.well};
  scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--accent) 55%,transparent) transparent;
  timeline-scope:--sb-${v.c}-travel}
.${v.c}-vp:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-vp::-webkit-scrollbar{width:4px}
.${v.c}-vp::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--accent) 50%,transparent);border-radius:2px}
.${v.c}-pin{position:sticky;top:0;z-index:1;height:${vp}px;overflow:visible}
.${v.c}-art{position:absolute;inset:0;overflow:clip;border-radius:calc(${R(v)} * .62);
  background:
    radial-gradient(52% 42% at 50% 22%,color-mix(in srgb,var(--accent) 42%,transparent),transparent 72%),
    radial-gradient(90% 70% at 78% 96%,color-mix(in srgb,var(--accent) 16%,transparent),transparent 70%),
    linear-gradient(180deg,#0a0a0f,color-mix(in srgb,var(--accent-dark) 46%,#08080b) 58%,#07070b)}
.${v.c}-sky{position:absolute;inset:0;opacity:.55;background:
  radial-gradient(circle at 22% 34%,color-mix(in srgb,#ffffff 62%,transparent) 0 .8px,transparent 1.4px),
  radial-gradient(circle at 76% 26%,color-mix(in srgb,#ffffff 44%,transparent) 0 .8px,transparent 1.4px),
  radial-gradient(circle at 66% 62%,color-mix(in srgb,#ffffff 32%,transparent) 0 .8px,transparent 1.4px),
  radial-gradient(circle at 34% 70%,color-mix(in srgb,#ffffff 26%,transparent) 0 .8px,transparent 1.4px)}
.${v.c}-sun{position:absolute;left:50%;top:1%;width:32%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;
  background:radial-gradient(circle at 42% 36%,color-mix(in srgb,#ffffff 88%,var(--accent-soft)) 0 8%,
  color-mix(in srgb,var(--accent) 78%,#ffffff) 34%,var(--accent) 74%,color-mix(in srgb,var(--accent-dark) 86%,#000) 100%);
  box-shadow:0 0 40px 2px var(--accent-glow),0 0 0 1px color-mix(in srgb,#ffffff 22%,transparent)}
.${v.c}-ridge{position:absolute;left:-6%;right:-6%;bottom:35%;height:46%;
  background:linear-gradient(180deg,color-mix(in srgb,var(--accent-dark) 72%,#06060a),#08080b 78%);
  clip-path:polygon(0 84%,7% 62%,14% 70%,22% 44%,30% 56%,38% 30%,46% 48%,54% 26%,62% 46%,70% 34%,78% 54%,86% 40%,93% 62%,100% 50%,100% 100%,0 100%);
  filter:drop-shadow(0 -1px 0 color-mix(in srgb,var(--accent) 26%,transparent))}
.${v.c}-water{position:absolute;left:0;right:0;bottom:0;height:35%;opacity:.55;
  background:
    radial-gradient(26% 120% at 50% 0%,color-mix(in srgb,var(--accent) 62%,transparent),transparent 72%),
    repeating-linear-gradient(180deg,color-mix(in srgb,var(--accent) 62%,transparent) 0 1px,transparent 1px 8px);
  -webkit-mask-image:linear-gradient(180deg,#000,transparent 92%);mask-image:linear-gradient(180deg,#000,transparent 92%)}
.${v.c}-veil{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;gap:5px;
  padding:10px 11px;pointer-events:none;clip-path:inset(0 0 0 0);will-change:clip-path;
  border-radius:calc(${R(v)} * .62);
  background:linear-gradient(168deg,color-mix(in srgb,var(--accent-dark) 62%,#0c0c10),#0a0a0d 66%);
  box-shadow:inset 0 0 0 1px ${f.line},inset 0 16px 34px -24px rgba(0,0,0,.9);
  filter:drop-shadow(0 12px 16px rgba(0,0,0,.55))}
.${v.c}-veil::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;
  background:repeating-linear-gradient(135deg,color-mix(in srgb,#ffffff 4%,transparent) 0 1px,transparent 1px 9px)}
.${v.c}-veil::after{content:"14";position:absolute;right:10px;bottom:42%;
  font-family:"Inter",system-ui,sans-serif;font-size:${v.sz === "lg" ? 62 : 50}px;font-weight:700;letter-spacing:-.06em;
  line-height:1;color:color-mix(in srgb,var(--accent) 26%,transparent)}
.${v.c}-seal{align-self:flex-start;position:relative;display:inline-flex;align-items:center;gap:5px;padding:3px 8px;
  border-radius:999px;background:color-mix(in srgb,var(--accent) 20%,transparent);color:var(--accent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 52%,transparent);
  font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.16em;text-transform:uppercase}
.${v.c}-seal::before{content:"";width:4px;height:4px;border-radius:50%;background:var(--accent)}
.${v.c}-vt{position:relative;font-size:${v.sz === "lg" ? 16 : 14.5}px;font-weight:600;letter-spacing:-.025em;color:#f4f4f5}
.${v.c}-vr{position:relative;display:block;height:1px;background:linear-gradient(90deg,var(--accent),transparent)}
.${v.c}-cue{position:relative;align-self:flex-end;margin-top:-9px;font-family:var(--mono,ui-monospace);
  font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;color:color-mix(in srgb,#f4f4f5 46%,transparent)}
.${v.c}-tail{position:relative;z-index:0;height:${tail}px;margin-top:-${over}px;pointer-events:none;
  view-timeline-name:--sb-${v.c}-travel;view-timeline-axis:block}
.${v.c}-foot{display:flex;align-items:center;gap:9px;padding:0 1px}
.${v.c}-scrub{flex:1 1 auto;min-width:0;height:14px;margin:0;padding:0;appearance:none;-webkit-appearance:none;
  background:transparent;cursor:ew-resize;touch-action:manipulation}
.${v.c}-scrub::-webkit-slider-runnable-track{height:2px;border-radius:2px;
  background:color-mix(in srgb,var(--accent) 34%,transparent)}
.${v.c}-scrub::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:10px;height:10px;margin-top:-4px;
  border-radius:50%;background:var(--accent);box-shadow:0 0 0 1px color-mix(in srgb,currentColor 30%,transparent)}
.${v.c}-scrub::-moz-range-track{height:2px;border-radius:2px;background:color-mix(in srgb,var(--accent) 34%,transparent)}
.${v.c}-scrub::-moz-range-thumb{width:10px;height:10px;border:0;border-radius:50%;background:var(--accent)}
.${v.c}-scrub:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:4px}
.${v.c}-tag{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.05em;color:${f.sub};
  white-space:nowrap;font-variant-numeric:tabular-nums}

@keyframes ${v.c}-lift{from{clip-path:inset(0 0 0 0)}to{clip-path:inset(100% 0 0 0)}}
/* Where the timeline is missing the plate ships open: a browser without
   view timelines should show the picture, never a permanently sealed one. */
@supports (view-timeline-name:--sb-${v.c}-travel) and (timeline-scope:--sb-${v.c}-travel){
  .${v.c}-veil{animation:${v.c}-lift linear both;animation-timeline:--sb-${v.c}-travel;
    animation-range:entry 0% entry 100%}
}
@supports not (view-timeline-name:--sb-${v.c}-travel){
  .${v.c}-veil{clip-path:inset(100% 0 0 0)}
}
@media (prefers-reduced-motion:reduce){
  .${v.c}-vp{scroll-behavior:auto}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var vp = box.querySelector(".${v.c}-vp");
var scrub = box.querySelector(".${v.c}-scrub");
var clipEl = box.querySelector("[data-clip]");
var tagEl = box.querySelector("[data-tag]");
var veil = box.querySelector(".${v.c}-veil");
function maxTop(){ return Math.max(0, vp.scrollHeight - vp.clientHeight); }
function maskTop(){
  var t = 0;
  try {
    var cp = getComputedStyle(veil).clipPath || "";
    var pc = /inset\\(\\s*([0-9.]+)%/.exec(cp);
    if (pc) t = parseFloat(pc[1]);
    else {
      var px = /inset\\(\\s*([0-9.]+)px/.exec(cp);
      if (px && veil.offsetHeight > 0) t = (parseFloat(px[1]) / veil.offsetHeight) * 100;
    }
  } catch (err) { t = 0; }
  return Math.max(0, Math.min(100, Math.round(t)));
}
function paint(fromScroll){
  var m = maxTop();
  var pts = m <= 0 ? 100 : Math.round((vp.scrollTop / m) * 100);
  var t = maskTop();
  if (clipEl) clipEl.textContent = "inset(" + t + "% 0 0)";
  if (tagEl) tagEl.textContent = "entry " + t + "%";
  if (fromScroll && scrub) scrub.value = String(Math.max(0, Math.min(100, pts)));
}
vp.addEventListener("scroll", function(){ paint(true); }, { passive: true });
if (scrub) scrub.addEventListener("input", function(){
  vp.scrollTop = (parseFloat(scrub.value) / 100) * maxTop();
  paint(false);
});
vp.addEventListener("keydown", function(e){
  if (e.key === "Home") { vp.scrollTop = 0; e.preventDefault(); }
  else if (e.key === "End") { vp.scrollTop = maxTop(); e.preventDefault(); }
});
window.requestAnimationFrame(function(){
  window.requestAnimationFrame(function(){ paint(false); });
});`,
  tw: (v) => `<div class="flex w-full max-w-[318px] flex-col gap-2 rounded-2xl border border-white/10 bg-[linear-gradient(160deg,#141419,#0e0e12_78%)] p-2.5 text-zinc-100">
  <div class="flex items-baseline justify-between px-px"><span class="font-mono text-[8.5px] uppercase tracking-[.15em] text-zinc-500">Field notes · 12</span><code class="font-mono text-[8.5px] text-zinc-500">inset(20% 0 0)</code></div>
  <div class="relative h-[136px] overflow-y-auto rounded-xl bg-black/40 shadow-[inset_0_0_0_1px_rgba(255,255,255,.09)]">
    <div class="sticky top-0 z-[1] h-[136px]">
      <div class="absolute inset-0 overflow-clip rounded-xl bg-[radial-gradient(78%_96%_at_74%_12%,rgba(29,78,216,.55),transparent_64%),linear-gradient(180deg,#0e1b3c,#09090b_78%)]">
        <span class="absolute left-1/2 top-[12%] aspect-square w-[36%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_40%_34%,#dbeafe,#1d4ed8_56%,#0b1220)] shadow-[0_0_34px_-2px_rgba(29,78,216,.55)]"></span>
      </div>
      <div class="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 rounded-xl bg-[linear-gradient(168deg,#111318,#0a0a0d_66%)] p-2.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,.09)] [clip-path:inset(20%_0_0_0)]">
        <span class="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#1d4ed8]/20 px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-widest text-[#60a5fa] ring-1 ring-[#1d4ed8]/50">Sealed</span>
        <span class="text-[14.5px] font-semibold tracking-tight text-zinc-100">Plate 14</span>
        <span class="block h-px bg-[linear-gradient(90deg,#1d4ed8,transparent)]"></span>
        <span class="self-end font-mono text-[7.5px] uppercase tracking-[.12em] text-zinc-500">scroll to lift</span>
      </div>
    </div>
    <div class="h-[150px] -mt-[30px]"></div>
  </div>
  <div class="flex items-center gap-2 px-px"><span class="h-0.5 flex-1 rounded-full bg-[#1d4ed8]/35"></span><span class="font-mono text-[8px] text-zinc-500">entry 20%</span></div>
</div>`
});

/* ============================================================
   2 · GYROSCOPE SKILL RADAR · Bento & Pricing
   ------------------------------------------------------------
   The radar is a clip-path polygon on a div, so raising a score is
   an interpolated clip, not a rebuilt SVG path. The plane it sits on
   is turned 62° on X inside one perspective; three hoops cut through
   that plane at different angles, which is what makes it read as a
   gyroscope rather than a chart lying flat. Pointer tilt rides on two
   custom properties, and the chips are buttons, so the same axes can
   be tuned from the keyboard.
   ============================================================ */
FX({
  cat: "Bento & Pricing", slug: "bento-radar", name: "Gyroscope skill radar", seed: 703, count: 24, accent: "#6d28d9",
  tags: "bento tile radar chart skill gyroscope 3d perspective clip-path polygon pointer tilt interactive keyboard",
  note: "Five scores become one clip-path polygon on a plane turned 62° inside a single perspective. Three hoops cut the plane at different angles, so the tile reads as a gyroscope rather than a chart lying down. Click a chip to raise that axis, arrow down to lower it, and the polygon, the dots and the average all move together.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head">
    <span class="${v.c}-k">Craft radar</span>
    <span class="${v.c}-score"><b data-score>72</b><i>avg</i></span>
  </div>
  <div class="${v.c}-stage" data-stage>
    <div class="${v.c}-scene" data-scene>
      <div class="${v.c}-gyro">
        <span class="${v.c}-hoop h1"></span><span class="${v.c}-hoop h2"></span><span class="${v.c}-hoop h3"></span>
        <div class="${v.c}-plane">
          <span class="${v.c}-web w1"></span><span class="${v.c}-web w2"></span><span class="${v.c}-web w3"></span>
          <span class="${v.c}-spoke s1"></span><span class="${v.c}-spoke s2"></span><span class="${v.c}-spoke s3"></span>
          <span class="${v.c}-spoke s4"></span><span class="${v.c}-spoke s5"></span>
          <div class="${v.c}-shape" data-shape></div>
          <span class="${v.c}-dot d1" data-dot></span><span class="${v.c}-dot d2" data-dot></span>
          <span class="${v.c}-dot d3" data-dot></span><span class="${v.c}-dot d4" data-dot></span>
          <span class="${v.c}-dot d5" data-dot></span>
        </div>
      </div>
    </div>
  </div>
  <div class="${v.c}-legend" role="group" aria-label="Skill axes">
    <button class="${v.c}-chip" type="button" aria-label="Type, 82 of 100"><span>Type</span><b>82</b></button>
    <button class="${v.c}-chip" type="button" aria-label="Motion, 64 of 100"><span>Motion</span><b>64</b></button>
    <button class="${v.c}-chip" type="button" aria-label="Colour, 91 of 100"><span>Colour</span><b>91</b></button>
    <button class="${v.c}-chip" type="button" aria-label="Systems, 48 of 100"><span>Systems</span><b>48</b></button>
    <button class="${v.c}-chip" type="button" aria-label="A11y, 73 of 100"><span>A11y</span><b>73</b></button>
  </div>
  <div class="${v.c}-foot"><span class="${v.c}-hint">drag to tilt · ↑ ↓ to tune</span><span class="${v.c}-live" aria-live="polite" data-val>Type 82</span></div>
</div>`,
  css: (v) => {
    const f = TILE[v.t];
    const size = v.sz === "lg" ? 176 : v.sz === "sm" ? 138 : 156;
    return `.${v.c}{${COMMON(v, f)}}
${HEAD(v, f)}
.${v.c}-score{display:inline-flex;align-items:baseline;gap:3px;font-family:var(--mono,ui-monospace)}
.${v.c}-score b{font-family:"Inter",system-ui,sans-serif;font-size:${v.sz === "lg" ? 19 : 17}px;font-weight:600;
  letter-spacing:-.04em;line-height:1;color:${f.ink};font-variant-numeric:tabular-nums}
.${v.c}-score i{font-style:normal;font-size:8px;letter-spacing:.1em;text-transform:uppercase;color:${f.sub}}
.${v.c}-stage{position:relative;height:${size}px;display:flex;align-items:center;justify-content:center;
  perspective:620px;perspective-origin:50% 46%;touch-action:pan-y;overflow:hidden}
.${v.c}-scene{position:relative;width:${size}px;height:${size}px;transform-style:preserve-3d;
  transform:rotateX(calc(-7deg + var(--rx,0) * 1deg)) rotateY(calc(var(--ry,0) * 1deg));
  transition:transform 240ms ${OUT}}
.${v.c}-gyro{position:absolute;inset:0;transform-style:preserve-3d}
.${v.c}-plane{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(62deg) rotateZ(0deg);
  animation:${v.c}-turn ${v.mo === "swift" ? 38 : v.mo === "spring" ? 30 : 46}s linear infinite}
.${v.c}-web{position:absolute;margin:auto;border-radius:50%;border:1px solid color-mix(in srgb,${f.mark} 30%,transparent)}
.${v.c}-web.w1{inset:0}
.${v.c}-web.w2{inset:17%;border-color:color-mix(in srgb,${f.mark} 22%,transparent)}
.${v.c}-web.w3{inset:34%;border-color:color-mix(in srgb,${f.mark} 16%,transparent)}
.${v.c}-spoke{position:absolute;left:50%;top:50%;width:50%;height:1px;transform-origin:0 50%;
  background:linear-gradient(90deg,color-mix(in srgb,${f.mark} 42%,transparent),transparent)}
.${v.c}-spoke.s1{transform:rotate(-90deg)}
.${v.c}-spoke.s2{transform:rotate(-18deg)}
.${v.c}-spoke.s3{transform:rotate(54deg)}
.${v.c}-spoke.s4{transform:rotate(126deg)}
.${v.c}-spoke.s5{transform:rotate(198deg)}
.${v.c}-shape{position:absolute;inset:0;background:
  radial-gradient(60% 60% at 50% 50%,color-mix(in srgb,${f.mark} 48%,transparent),color-mix(in srgb,${f.mark} 24%,transparent) 72%);
  clip-path:polygon(50% 18%,84% 38%,76% 78%,32% 84%,16% 44%);
  filter:drop-shadow(0 0 14px var(--accent-glow));transition:clip-path 320ms ${OUT}}
.${v.c}-dot{position:absolute;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;
  background:${f.mark};box-shadow:0 0 0 1px color-mix(in srgb,#ffffff 34%,transparent),0 0 8px var(--accent-glow);
  transition:left 320ms ${OUT},top 320ms ${OUT}}
.${v.c}-hoop{position:absolute;inset:6%;border-radius:50%;border:1px solid color-mix(in srgb,${f.mark} 42%,transparent);
  transform-style:preserve-3d;box-shadow:0 0 18px -10px var(--accent-glow)}
.${v.c}-hoop.h1{transform:rotateY(64deg) rotateZ(0deg);border-color:color-mix(in srgb,${f.mark} 50%,transparent)}
.${v.c}-hoop.h2{transform:rotateY(64deg) rotateZ(60deg);border-color:color-mix(in srgb,${f.mark} 32%,transparent)}
.${v.c}-hoop.h3{transform:rotateY(64deg) rotateZ(120deg);border-color:color-mix(in srgb,${f.mark} 22%,transparent)}
.${v.c}-legend{display:flex;gap:4px}
.${v.c}-chip{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:1px;
  padding:5px 6px 4px;border-radius:calc(${R(v)} * .4);border:1px solid ${f.line};background:${f.well};
  color:${f.ink};font-family:inherit;text-align:left;cursor:pointer;touch-action:manipulation;
  transition:border-color 140ms linear,background-color 140ms linear,transform 120ms ${EZ(v)}}
.${v.c}-chip:hover{border-color:color-mix(in srgb,var(--accent) 62%,transparent)}
.${v.c}-chip:active{transform:scale(.97)}
.${v.c}-chip:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.${v.c}-chip span{font-family:var(--mono,ui-monospace);font-size:7px;letter-spacing:.1em;text-transform:uppercase;
  color:${f.sub};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.${v.c}-chip b{font-size:${v.sz === "sm" ? 10.5 : 11.5}px;font-weight:600;letter-spacing:-.02em;
  font-variant-numeric:tabular-nums;line-height:1.1}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-hint{font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.05em;color:${f.sub};
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-live{font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.05em;color:var(--accent);
  white-space:nowrap;font-variant-numeric:tabular-nums}
@keyframes ${v.c}-turn{from{transform:rotateX(62deg) rotateZ(0deg)}to{transform:rotateX(62deg) rotateZ(360deg)}}
@media (prefers-reduced-motion:reduce){
  .${v.c}-plane{animation:none}
  .${v.c}-scene,.${v.c}-shape,.${v.c}-dot,.${v.c}-chip{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var stage = box.querySelector("[data-stage]");
var scene = box.querySelector("[data-scene]");
var shape = box.querySelector("[data-shape]");
var scoreEl = box.querySelector("[data-score]");
var readEl = box.querySelector("[data-val]");
var chips = Array.prototype.slice.call(box.querySelectorAll(".${v.c}-chip"));
var dots = Array.prototype.slice.call(box.querySelectorAll("[data-dot]"));
var NAMES = ["Type", "Motion", "Colour", "Systems", "A11y"];
var vals = [82, 64, 91, 48, 73];
function draw(){
  var pts = [], sum = 0, i;
  for (i = 0; i < vals.length; i++) {
    var a = (-90 + i * 72) * Math.PI / 180;
    var r = 12 + (vals[i] / 100) * 36;
    var x = 50 + Math.cos(a) * r;
    var y = 50 + Math.sin(a) * r;
    pts.push(x.toFixed(2) + "% " + y.toFixed(2) + "%");
    if (dots[i]) { dots[i].style.left = x.toFixed(2) + "%"; dots[i].style.top = y.toFixed(2) + "%"; }
    sum += vals[i];
  }
  shape.style.clipPath = "polygon(" + pts.join(",") + ")";
  scoreEl.textContent = String(Math.round(sum / vals.length));
  for (i = 0; i < chips.length; i++) {
    chips[i].querySelector("b").textContent = String(vals[i]);
    chips[i].setAttribute("aria-label", NAMES[i] + ", " + vals[i] + " of 100. Arrow up or down to change.");
  }
}
function setVal(i, next){
  vals[i] = Math.max(6, Math.min(100, Math.round(next)));
  draw();
  readEl.textContent = NAMES[i] + " " + vals[i];
}
chips.forEach(function(chip, i){
  chip.addEventListener("click", function(){ setVal(i, vals[i] + 12 > 98 ? 24 : vals[i] + 12); });
  chip.addEventListener("keydown", function(e){
    var step = e.shiftKey ? 12 : 6;
    if (e.key === "ArrowUp" || e.key === "ArrowRight") { setVal(i, vals[i] + step); e.preventDefault(); }
    else if (e.key === "ArrowDown" || e.key === "ArrowLeft") { setVal(i, vals[i] - step); e.preventDefault(); }
    else if (e.key === "Home") { setVal(i, 6); e.preventDefault(); }
    else if (e.key === "End") { setVal(i, 100); e.preventDefault(); }
  });
});
stage.addEventListener("pointermove", function(e){
  var r = stage.getBoundingClientRect();
  var nx = (e.clientX - r.left) / r.width - 0.5;
  var ny = (e.clientY - r.top) / r.height - 0.5;
  scene.style.setProperty("--ry", (nx * 18).toFixed(1));
  scene.style.setProperty("--rx", (-ny * 14).toFixed(1));
});
stage.addEventListener("pointerleave", function(){
  scene.style.setProperty("--ry", "0");
  scene.style.setProperty("--rx", "0");
});
draw();`,
  tw: (v) => `<div class="flex w-full max-w-[318px] flex-col gap-2 rounded-2xl border border-white/10 bg-[linear-gradient(160deg,#141419,#0e0e12_78%)] p-2.5 text-zinc-100">
  <div class="flex items-baseline justify-between px-px"><span class="font-mono text-[8.5px] uppercase tracking-[.15em] text-zinc-500">Craft radar</span><span class="flex items-baseline gap-1"><b class="text-[17px] font-semibold leading-none tracking-tight">72</b><i class="font-mono text-[8px] not-italic uppercase tracking-widest text-zinc-500">avg</i></span></div>
  <div class="relative flex h-[156px] items-center justify-center overflow-hidden [perspective:620px]">
    <div class="relative size-[156px] [transform-style:preserve-3d]">
      <span class="absolute inset-[6%] rounded-full border border-[#1d4ed8]/40 [transform:rotateY(64deg)]"></span>
      <div class="absolute inset-0 [transform:rotateX(62deg)] [transform-style:preserve-3d]">
        <span class="absolute inset-0 rounded-full border border-[#1d4ed8]/25"></span>
        <span class="absolute inset-[17%] rounded-full border border-[#1d4ed8]/20"></span>
        <span class="absolute inset-[34%] rounded-full border border-[#1d4ed8]/16"></span>
        <div class="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(29,78,216,.46),rgba(29,78,216,.22)_72%)] [clip-path:polygon(50%_18%,84%_38%,76%_78%,32%_84%,16%_44%)]"></div>
      </div>
    </div>
  </div>
  <div class="flex gap-1">
    <button class="flex flex-1 flex-col rounded-lg border border-white/10 bg-black/40 px-1.5 py-1 text-left"><span class="font-mono text-[7px] uppercase tracking-widest text-zinc-500">Type</span><b class="text-[11.5px] font-semibold">82</b></button>
    <button class="flex flex-1 flex-col rounded-lg border border-white/10 bg-black/40 px-1.5 py-1 text-left"><span class="font-mono text-[7px] uppercase tracking-widest text-zinc-500">Motion</span><b class="text-[11.5px] font-semibold">64</b></button>
    <button class="flex flex-1 flex-col rounded-lg border border-white/10 bg-black/40 px-1.5 py-1 text-left"><span class="font-mono text-[7px] uppercase tracking-widest text-zinc-500">Colour</span><b class="text-[11.5px] font-semibold">91</b></button>
    <button class="flex flex-1 flex-col rounded-lg border border-white/10 bg-black/40 px-1.5 py-1 text-left"><span class="font-mono text-[7px] uppercase tracking-widest text-zinc-500">Systems</span><b class="text-[11.5px] font-semibold">48</b></button>
    <button class="flex flex-1 flex-col rounded-lg border border-white/10 bg-black/40 px-1.5 py-1 text-left"><span class="font-mono text-[7px] uppercase tracking-widest text-zinc-500">A11y</span><b class="text-[11.5px] font-semibold">73</b></button>
  </div>
  <div class="flex items-center justify-between px-px font-mono text-[7.5px] text-zinc-500"><span>drag to tilt · ↑ ↓ to tune</span><span class="text-[#60a5fa]">Type 82</span></div>
</div>`
});

/* ============================================================
   3 · LIVING BLOB TILE · Bento & Pricing
   ------------------------------------------------------------
   Four circles, one filter. A blur widens their edges and an alpha
   matrix pulls the soft part back to a hard threshold, so circles
   that come close merge instead of overlapping. The pointer moves
   one custom property; each blob group reads it through its own
   transition length, which is the whole of the lag.
   ============================================================ */
FX({
  cat: "Bento & Pricing", slug: "bento-blob", name: "Living blob tile", seed: 704, count: 24, accent: "#db2777",
  tags: "bento tile svg goo filter feTurbulence blob cursor reactive pointer lag morph gradient organic",
  note: "Four circles sit behind one SVG filter: a blur widens their edges, then an alpha matrix pulls the soft part back to a hard threshold, so circles that approach each other merge rather than stack. The pointer writes one pair of custom properties and each blob group reads it through a different transition length, which is the whole of the trail.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head"><span class="${v.c}-k">Living surface</span><span class="${v.c}-tiny" data-state>resting</span></div>
  <div class="${v.c}-body" data-body>
    <svg class="${v.c}-svg" viewBox="0 0 290 132" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id="${v.c}-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${TILE[v.t].mark}"/>
          <stop offset="1" stop-color="color-mix(in srgb,${TILE[v.t].mark} 74%,#ffffff)"/>
        </linearGradient>
        <filter id="${v.c}-goo" x="-30%" y="-40%" width="160%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="soft"/>
          <feColorMatrix in="soft" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"/>
        </filter>
      </defs>
      <g filter="url(#${v.c}-goo)" fill="url(#${v.c}-g)">
        <g class="${v.c}-hold h1"><circle class="${v.c}-drop d1" cx="145" cy="66" r="31"/></g>
        <g class="${v.c}-hold h2"><circle class="${v.c}-drop d2" cx="190" cy="44" r="14"/></g>
        <g class="${v.c}-hold h3"><circle class="${v.c}-drop d3" cx="102" cy="90" r="9"/></g>
        <g class="${v.c}-hold h4"><circle class="${v.c}-drop d4" cx="176" cy="99" r="7"/></g>
        <g class="${v.c}-hold h5"><circle class="${v.c}-drop d5" cx="118" cy="34" r="6"/></g>
      </g>
      <circle class="${v.c}-ring" cx="145" cy="66" r="54" fill="none" stroke="${TILE[v.t].mark}" stroke-opacity=".55"
        stroke-dasharray="2 6" stroke-width="1"/>
    </svg>
  </div>
  <div class="${v.c}-foot">
    <span class="${v.c}-hint">move across the tile</span>
    <span class="${v.c}-read"><b data-pull>0</b>% pull · <b data-trail>${v.mo === "swift" ? 120 : v.mo === "spring" ? 520 : 340}</b>ms trail</span>
  </div>
</div>`,
  css: (v) => {
    const f = TILE[v.t];
    const bh = v.sz === "lg" ? 148 : v.sz === "sm" ? 106 : 124;
    const trail = v.mo === "swift" ? 120 : v.mo === "spring" ? 520 : 340;
    return `.${v.c}{${COMMON(v, f)}}
${HEAD(v, f)}
.${v.c}-body{position:relative;height:${bh}px;border-radius:calc(${R(v)} * .58);overflow:hidden;
  background:radial-gradient(90% 120% at 50% 118%,color-mix(in srgb,var(--accent) 16%,transparent),transparent 68%),${f.well};
  box-shadow:inset 0 0 0 1px ${f.line};touch-action:pan-y;cursor:crosshair}
.${v.c}-svg{position:absolute;inset:0;width:100%;height:100%;display:block;--bx:0;--by:0}
.${v.c}-hold{transition:transform ${trail}ms ${OUT}}
.${v.c}-hold.h1{transform:translate(calc(var(--bx) * 9px),calc(var(--by) * 7px))}
.${v.c}-hold.h2{transform:translate(calc(var(--bx) * 20px),calc(var(--by) * 15px));transition-duration:${Math.round(trail * 0.62)}ms}
.${v.c}-hold.h3{transform:translate(calc(var(--bx) * 27px),calc(var(--by) * 21px));transition-duration:${Math.round(trail * 0.78)}ms}
.${v.c}-hold.h4{transform:translate(calc(var(--bx) * 34px),calc(var(--by) * 26px));transition-duration:${trail}ms}
.${v.c}-hold.h5{transform:translate(calc(var(--bx) * 40px),calc(var(--by) * 31px));transition-duration:${Math.round(trail * 1.12)}ms}
.${v.c}-drop{transform-box:fill-box;transform-origin:center}
.${v.c}-drop.d1{animation:${v.c}-breathe 9s ease-in-out infinite alternate}
.${v.c}-drop.d2{animation:${v.c}-drift 7.5s ease-in-out infinite alternate}
.${v.c}-drop.d3{animation:${v.c}-drift 6.2s ease-in-out infinite alternate-reverse}
.${v.c}-drop.d4{animation:${v.c}-breathe 5.4s ease-in-out infinite alternate-reverse}
.${v.c}-drop.d5{animation:${v.c}-drift 8.4s ease-in-out infinite alternate}
.${v.c}-ring{transform-box:fill-box;transform-origin:center;animation:${v.c}-ring 26s linear infinite}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:8px}
.${v.c}-hint{font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.05em;color:${f.sub};
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-read{font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.04em;color:${f.sub};
  white-space:nowrap;font-variant-numeric:tabular-nums}
.${v.c}-read b{font-weight:600;color:var(--accent)}
@keyframes ${v.c}-breathe{from{transform:scale(1) translate(0,0)}to{transform:scale(1.12) translate(2px,-3px)}}
@keyframes ${v.c}-drift{from{transform:translate(-4px,2px)}to{transform:translate(4px,-3px)}}
@keyframes ${v.c}-ring{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){
  .${v.c}-drop,.${v.c}-ring{animation:none}
  .${v.c}-hold{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var body = box.querySelector("[data-body]");
var svg = box.querySelector(".${v.c}-svg");
var pullEl = box.querySelector("[data-pull]");
var stateEl = box.querySelector("[data-state]");
function move(e){
  var r = body.getBoundingClientRect();
  if (!r.width || !r.height) return;
  var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
  var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
  nx = Math.max(-1, Math.min(1, nx));
  ny = Math.max(-1, Math.min(1, ny));
  svg.style.setProperty("--bx", nx.toFixed(3));
  svg.style.setProperty("--by", ny.toFixed(3));
  if (pullEl) pullEl.textContent = String(Math.round(Math.sqrt(nx * nx + ny * ny) * 100));
  if (stateEl) stateEl.textContent = "following";
}
function rest(){
  svg.style.setProperty("--bx", "0");
  svg.style.setProperty("--by", "0");
  if (pullEl) pullEl.textContent = "0";
  if (stateEl) stateEl.textContent = "resting";
}
body.addEventListener("pointermove", move);
body.addEventListener("pointerdown", move);
body.addEventListener("pointerleave", rest);
body.addEventListener("pointercancel", rest);`,
  tw: (v) => `<div class="flex w-full max-w-[318px] flex-col gap-2 rounded-2xl border border-white/10 bg-[linear-gradient(160deg,#141419,#0e0e12_78%)] p-2.5 text-zinc-100">
  <div class="flex items-baseline justify-between px-px"><span class="font-mono text-[8.5px] uppercase tracking-[.15em] text-zinc-500">Living surface</span><span class="font-mono text-[8.5px] tracking-wide text-zinc-500">resting</span></div>
  <div class="relative h-[124px] overflow-hidden rounded-xl bg-black/40 shadow-[inset_0_0_0_1px_rgba(255,255,255,.09)]">
    <svg viewBox="0 0 290 132" class="absolute inset-0 size-full" aria-hidden="true">
      <defs>
        <linearGradient id="blob-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d4ed8"/><stop offset="1" stop-color="#dbeafe"/></linearGradient>
        <filter id="blob-goo" x="-30%" y="-40%" width="160%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation="7"/><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"/></filter>
      </defs>
      <g filter="url(#blob-goo)" fill="url(#blob-g)"><circle cx="145" cy="66" r="30"/><circle cx="196" cy="46" r="13"/><circle cx="99" cy="92" r="10"/><circle cx="176" cy="99" r="8"/><circle cx="121" cy="38" r="6"/></g>
      <circle cx="145" cy="66" r="52" fill="none" stroke="#1d4ed8" stroke-opacity=".34" stroke-dasharray="2 5"/>
    </svg>
  </div>
  <div class="flex items-center justify-between px-px font-mono text-[7.5px] text-zinc-500"><span>move across the tile</span><span><b class="text-[#60a5fa]">0</b>% pull · 340ms trail</span></div>
</div>`
});

/* ============================================================
   4 · ACTIVITY HEATMAP TILE · Bento & Pricing
   ------------------------------------------------------------
   Twelve weeks is eighty-four buttons, so the grid is a real grid:
   one roving tab stop, arrows inside it, and a polite readout that
   names the day, the count and the level. Hover inspects the same
   way a finger does, Enter pins a day, and the five levels are a
   colour ramp on one accent rather than five hand-picked hues.
   ============================================================ */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const COLS = 12;
const LEVEL_WORD = ["no commits", "light", "steady", "heavy", "peak"];

function lcg(seed, n) {
  var x = (seed * 92821 + 7) & 0x7fffffff;
  var out = [];
  for (var i = 0; i < n; i++) {
    x = (Math.imul(x, 1103515245) + 12345) & 0x7fffffff;
    out.push(x / 0x7fffffff);
  }
  return out;
}
function dayLabel(idx) {
  var d = new Date(Date.UTC(2026, 8, 7) + idx * 86400000);
  return MONTHS[d.getUTCMonth()] + " " + d.getUTCDate();
}
function series(seed) {
  var rnd = lcg(seed, 84);
  var out = [];
  for (var i = 0; i < 84; i++) {
    var r = rnd[i];
    var lvl = r < 0.2 ? 0 : r < 0.44 ? 1 : r < 0.66 ? 2 : r < 0.88 ? 3 : 4;
    var dow = i % 7;
    if (dow === 5 || dow === 6) lvl = Math.max(0, lvl - 1);
    if (i > 46 && i < 52) lvl = Math.min(4, lvl + 2);
    out.push(lvl);
  }
  return out;
}
const LEVEL_COUNT = [0, 2, 6, 12, 19];

function heatCells(seed) {
  var data = series(seed);
  var rows = "";
  var total = 0;
  for (var r = 0; r < 7; r++) {
    var cells = "";
    for (var c = 0; c < COLS; c++) {
      var idx = c * 7 + r;
      var lvl = data[idx];
      var n = lvl === 0 ? 0 : LEVEL_COUNT[lvl] + ((idx * 5) % 4) - ((idx * 3) % 2);
      if (n < 1) n = 1;
      total += lvl === 0 ? 0 : n;
      var label = dayLabel(idx) + " · " + (lvl === 0 ? "no commits" : n + " commits · " + LEVEL_WORD[lvl]);
      cells += `<button class="CELL" type="button" role="gridcell" data-l="${lvl}" data-label="${label}" aria-label="${label}" aria-selected="false" tabindex="-1"></button>`;
    }
    rows += `<div class="ROW" role="row">${cells}</div>`;
  }
  return { rows: rows, total: total };
}

FX({
  cat: "Bento & Pricing", slug: "bento-heatmap", name: "Activity heatmap tile", seed: 705, count: 24, accent: "#b45309",
  tags: "bento tile heatmap contribution graph activity calendar keyboard roving tabindex hover inspect commit grid",
  note: "Eighty-four days is eighty-four buttons in a real grid: one roving tab stop, arrows move between days, Home and End hold the ends of a row, and Enter pins a day while the footer names it. Hovering inspects a day as well, and the five levels are one accent at five alphas, so the ramp recolours with the tile.",
  html: (v) => {
    const set = heatCells(v.i + 11);
    return `<div class="${v.c}">
  <div class="${v.c}-head">
    <span class="${v.c}-k">Ship log · 12 weeks</span>
    <span class="${v.c}-sum"><b data-sum>${set.total.toLocaleString("en-US")}</b><i>commits</i></span>
  </div>
  <div class="${v.c}-plot">
    <div class="${v.c}-days" aria-hidden="true"><i>M</i><i></i><i>W</i><i></i><i>F</i><i></i><i></i></div>
    <div class="${v.c}-grid" role="grid" aria-label="Commits per day over the last twelve weeks" data-grid
      data-cols="${COLS}">
      ${set.rows.replace(/CELL/g, v.c + "-cell").replace(/ROW/g, v.c + "-row")}
    </div>
  </div>
  <div class="${v.c}-foot">
    <span class="${v.c}-read" data-read aria-live="polite">Hover a day, or arrow-key the grid</span>
    <span class="${v.c}-legend" aria-hidden="true">less<i data-l="0"></i><i data-l="1"></i><i data-l="2"></i><i data-l="3"></i><i data-l="4"></i>more</span>
  </div>
</div>`;
  },
  css: (v) => {
    const f = TILE[v.t];
    const cell = v.sz === "lg" ? 18 : v.sz === "sm" ? 12 : 15;
    const gap = v.sz === "lg" ? 3.6 : v.sz === "sm" ? 2.6 : 3.2;
    return `.${v.c}{${COMMON(v, f)}}
${HEAD(v, f)}
.${v.c}-sum{display:inline-flex;align-items:baseline;gap:3px;font-family:var(--mono,ui-monospace);font-variant-numeric:tabular-nums}
.${v.c}-sum b{font-family:"Inter",system-ui,sans-serif;font-size:${v.sz === "lg" ? 17 : 15}px;font-weight:600;
  letter-spacing:-.03em;line-height:1;color:${f.ink}}
.${v.c}-sum i{font-style:normal;font-size:7.5px;letter-spacing:.1em;text-transform:uppercase;color:${f.sub}}
.${v.c}-plot{display:flex;align-items:stretch;justify-content:center;gap:5px;padding:${v.sz === "lg" ? 2 : 1}px 0}
.${v.c}-days{display:flex;flex-direction:column;gap:${gap}px;flex:none;justify-content:center;padding-top:1px}
.${v.c}-days i{height:${cell}px;line-height:${cell}px;font-style:normal;text-align:right;
  font-family:var(--mono,ui-monospace);font-size:${v.sz === "sm" ? 5.5 : 6.5}px;letter-spacing:.04em;
  color:${f.sub};opacity:.7}
.${v.c}-grid{display:flex;flex-direction:column;gap:${gap}px;justify-content:center;align-items:center}
.${v.c}-row{display:flex;gap:${gap}px}
.${v.c}-cell{width:${cell}px;height:${cell}px;padding:0;border:0;border-radius:${v.sh === "sharp" ? 2 : v.sh === "pill" ? 5 : 3}px;
  background:color-mix(in srgb,currentColor 8%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 6%,transparent);
  cursor:pointer;touch-action:manipulation;position:relative;
  transition:transform 120ms ${EZ(v)},box-shadow 140ms linear,outline-color 120ms linear}
.${v.c}-cell[data-l="1"]{background:color-mix(in srgb,${f.mark} 26%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,${f.mark} 30%,transparent)}
.${v.c}-cell[data-l="2"]{background:color-mix(in srgb,${f.mark} 46%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,${f.mark} 50%,transparent)}
.${v.c}-cell[data-l="3"]{background:color-mix(in srgb,${f.mark} 70%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,${f.mark} 74%,transparent)}
.${v.c}-cell[data-l="4"]{background:${f.mark};box-shadow:0 0 10px -3px var(--accent-glow)}
@media (hover:hover) and (pointer:fine){
  .${v.c}-cell:hover{transform:scale(1.18);z-index:2}
}
.${v.c}-cell:focus-visible{outline:2px solid var(--accent);outline-offset:2px;z-index:3}
.${v.c}-cell[aria-selected="true"]{outline:2px solid ${f.ink};outline-offset:1px;z-index:3}
.${v.c}-cell.is-hot{outline:1.5px solid color-mix(in srgb,var(--accent) 78%,transparent);outline-offset:1px;z-index:2}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:12px}
.${v.c}-read{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.02em;color:${f.sub};
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-legend{display:inline-flex;align-items:center;gap:3px;flex:none;font-family:var(--mono,ui-monospace);
  font-size:7px;letter-spacing:.05em;color:${f.sub}}
.${v.c}-legend i{width:${v.sz === "sm" ? 6 : 7}px;height:${v.sz === "sm" ? 6 : 7}px;border-radius:2px;
  background:color-mix(in srgb,currentColor 8%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 8%,transparent)}
.${v.c}-legend i[data-l="1"]{background:color-mix(in srgb,${f.mark} 26%,transparent)}
.${v.c}-legend i[data-l="2"]{background:color-mix(in srgb,${f.mark} 46%,transparent)}
.${v.c}-legend i[data-l="3"]{background:color-mix(in srgb,${f.mark} 70%,transparent)}
.${v.c}-legend i[data-l="4"]{background:${f.mark}}
@media (prefers-reduced-motion:reduce){
  .${v.c}-cell{transition:none}
  .${v.c}-cell:hover{transform:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var grid = box.querySelector("[data-grid]");
var cells = Array.prototype.slice.call(box.querySelectorAll(".${v.c}-cell"));
var read = box.querySelector("[data-read]");
var COLS = 12;
if (grid) COLS = parseInt(grid.getAttribute("data-cols"), 10) || 12;
var hot = null;
function inspect(cell){
  if (hot) hot.classList.remove("is-hot");
  hot = cell;
  if (cell) cell.classList.add("is-hot");
  if (read) read.textContent = cell ? cell.getAttribute("data-label") : "Hover a day, or arrow-key the grid";
}
function setTab(i){
  for (var k = 0; k < cells.length; k++) cells[k].tabIndex = k === i ? 0 : -1;
}
cells.forEach(function(cell, i){
  cell.tabIndex = i === 0 ? 0 : -1;
  cell.addEventListener("pointerenter", function(){ inspect(cell); });
  cell.addEventListener("pointerleave", function(){ if (cell.getAttribute("aria-selected") !== "true") inspect(null); });
  cell.addEventListener("focus", function(){ setTab(i); inspect(cell); });
  cell.addEventListener("click", function(){
    var on = cell.getAttribute("aria-selected") === "true";
    cells.forEach(function(c){ c.setAttribute("aria-selected", "false"); });
    if (!on) cell.setAttribute("aria-selected", "true");
    inspect(cell);
  });
  cell.addEventListener("keydown", function(e){
    var row = Math.floor(i / COLS);
    var col = i % COLS;
    var next = i;
    if (e.key === "ArrowRight") next = row * COLS + Math.min(COLS - 1, col + 1);
    else if (e.key === "ArrowLeft") next = row * COLS + Math.max(0, col - 1);
    else if (e.key === "ArrowDown") next = Math.min(cells.length - 1, i + 7);
    else if (e.key === "ArrowUp") next = Math.max(0, i - 7);
    else if (e.key === "Home") next = row * COLS;
    else if (e.key === "End") next = row * COLS + COLS - 1;
    else return;
    e.preventDefault();
    if (cells[next]) cells[next].focus();
  });
});`,
  tw: (v) => `<div class="flex w-full max-w-[318px] flex-col gap-2 rounded-2xl border border-white/10 bg-[linear-gradient(160deg,#141419,#0e0e12_78%)] p-2.5 text-zinc-100">
  <div class="flex items-baseline justify-between px-px"><span class="font-mono text-[8.5px] uppercase tracking-[.15em] text-zinc-500">Ship log · 12 weeks</span><span class="flex items-baseline gap-1"><b class="text-[15px] font-semibold leading-none tracking-tight">1,204</b><i class="font-mono text-[7.5px] not-italic uppercase tracking-widest text-zinc-500">commits</i></span></div>
  <div class="flex flex-col items-center gap-[3px] py-px" role="grid" aria-label="Commits per day over the last twelve weeks">
    <div class="flex gap-[3px]"><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]"></span></div>
    <div class="flex gap-[3px]"><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]"></span></div>
    <div class="flex gap-[3px]"><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span></div>
    <div class="flex gap-[3px]"><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span></div>
    <div class="flex gap-[3px]"><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span></div>
    <div class="flex gap-[3px]"><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span></div>
    <div class="flex gap-[3px]"><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/70"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/46"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]"></span><span class="size-[13px] rounded-[3px] bg-[#1d4ed8]/26"></span></div>
  </div>
  <div class="flex items-center justify-between gap-2 px-px font-mono text-[8px] text-zinc-500"><span class="truncate">Hover a day, or arrow-key the grid</span><span class="flex items-center gap-[3px]">less<span class="size-[7px] rounded-[2px] bg-white/8"></span><span class="size-[7px] rounded-[2px] bg-[#1d4ed8]/26"></span><span class="size-[7px] rounded-[2px] bg-[#1d4ed8]/46"></span><span class="size-[7px] rounded-[2px] bg-[#1d4ed8]/70"></span><span class="size-[7px] rounded-[2px] bg-[#1d4ed8]"></span>more</span></div>
</div>`
});

import { R, FSZ, EZ, DR, fill, fillHover, FX } from "../core/engine.js";

/* ============================================================
   HARMONY & CONTROLS — four families cut from the way colour is
   chosen before a component is drawn: a triad instead of one
   accent, a jewel setting instead of a flat pill, a perceptual
   gradient instead of an encoded one, and a temperature anchor
   instead of a black shadow.

   The rules these pieces put on the shelf:
     · three actions can share one accent lightness and chroma and
       still read apart, because hue is the only axis that moved
     · a split button is one control with two hit areas, and the
       divider belongs to the second area's border, not to a gap
     · a press is 0.97 and one pixel into its own shadow: no colour
       change is needed to say "down"
     · a jewel reads as a jewel from a bright top bevel, a dark
       bottom bevel and one saturated fill — never a gradient mesh
     · a gradient interpolated in oklch travels through hue and
       keeps its chroma; the same stops in sRGB go grey in the middle
     · Display-P3 is the same token with more chroma, and the stops
       are converted per-pixel, not eyeballed
     · a shadow tinted with the focal colour reads as light; the
       same shadow in black reads as dirt
     · cool structure with one warm focal element anchors a palette
       faster than any amount of neutral grey

   Registered with FX so the 6,157 ids already on the shelf do not
   move; these run their own 24-step ladder afterwards:
   4 families x 24 variants = 96 pieces, 6,253 in total.
   ============================================================ */

export const OUT = "cubic-bezier(.16,1,.3,1)";
export const PULL = "cubic-bezier(.22,1.32,.36,1)";

/* A split action's second segment, one surface per treatment. The
   main segment stays the chord's own fill; this is what makes the
   two halves one button rather than two buttons side by side. */
const SEG = {
  solid: "background:var(--accent-dark);color:var(--accent-ink)",
  soft: "background:color-mix(in srgb,var(--accent-soft) 26%,#101014 74%);color:#f4f4f5",
  outline: "background:transparent;color:var(--accent)",
  gradient: "background:linear-gradient(140deg,var(--accent),oklch(from var(--accent) calc(l * .92) c calc(h + 120)));color:var(--accent-ink)",
  glow: "background:var(--accent);color:var(--accent-ink);box-shadow:inset 12px 0 20px -14px var(--accent-glow)",
  duotone: "background:linear-gradient(160deg,#f6f8fc,#e4e9f2);color:#12161d",
  rim: "background:linear-gradient(#151a22,#0f1319) padding-box,conic-gradient(from 140deg,var(--accent),#ffffff,var(--accent),#0b0f16,var(--accent)) border-box;border-left:1.5px solid transparent;color:#f4f6fb",
  ghost: "background:color-mix(in srgb,#f4f4f5 7%,transparent);color:color-mix(in srgb,var(--accent-ink) 82%,transparent)",
  ink: "background:#f4f4f5;color:#09090b",
  frost: "background:color-mix(in srgb,#ffffff 15%,transparent);color:#ffffff"
};

/* Framing surfaces for the switcher and the gradient card. Ten
   finishes, all neutral or accent-cast: no cream, no paper tone. */
const FRAME = {
  solid: {
    bg: "linear-gradient(168deg,#15151b,#0d0d11 86%)",
    border: "1px solid color-mix(in srgb,var(--accent) 24%,#23232b 76%)",
    ink: "#f4f4f5", edge: "0 22px 34px -30px rgba(0,0,0,.88)"
  },
  soft: {
    bg: "linear-gradient(160deg,color-mix(in srgb,var(--accent-soft) 15%,#121217 85%),#0e0e13 82%)",
    border: "1px solid color-mix(in srgb,var(--accent) 20%,transparent)",
    ink: "#f2f2f4", edge: "0 20px 32px -30px rgba(0,0,0,.8)"
  },
  outline: {
    bg: "linear-gradient(180deg,#0f0f15,#0b0b0f)",
    border: "1px dotted color-mix(in srgb,var(--accent) 52%,transparent)",
    ink: "#f4f4f5", edge: "0 0 0 1px color-mix(in srgb,var(--accent) 10%,transparent)"
  },
  gradient: {
    bg: "linear-gradient(154deg,color-mix(in srgb,var(--accent) 30%,#0d0d12 70%),#0b0b0f 76%)",
    border: "1px solid color-mix(in srgb,#ffffff 12%,transparent)",
    ink: "#f4f4f5", edge: "0 24px 38px -30px var(--accent-glow)"
  },
  glow: {
    bg: "radial-gradient(130% 128% at 50% -18%,color-mix(in srgb,var(--accent) 28%,#0d0d12 72%),#0a0a0e 72%)",
    border: "1px solid color-mix(in srgb,var(--accent) 32%,transparent)",
    ink: "#f4f4f5", edge: "0 24px 40px -28px var(--accent-glow)"
  },
  duotone: {
    bg: "linear-gradient(152deg,var(--accent-soft),#eef1f7 80%)",
    border: "1px solid color-mix(in srgb,var(--accent) 20%,transparent)",
    ink: "#141821", edge: "0 20px 32px -30px rgba(0,0,0,.55)"
  },
  rim: {
    bg: "linear-gradient(#14161d,#0f1117) padding-box,conic-gradient(from 140deg,var(--accent),#ffffff,var(--accent),#0b0f16,var(--accent)) border-box",
    border: "1.5px solid transparent",
    ink: "#f4f6fb", edge: "0 22px 36px -30px var(--accent-glow)"
  },
  ghost: {
    bg: "color-mix(in srgb,#f4f4f5 4%,transparent)",
    border: "1px dashed color-mix(in srgb,currentColor 22%,transparent)",
    ink: "inherit", edge: "none"
  },
  ink: {
    bg: "linear-gradient(180deg,#ffffff,#eef1f6)",
    border: "1px solid color-mix(in srgb,#09090b 12%,transparent)",
    ink: "#09090b", edge: "0 18px 28px -28px rgba(0,0,0,.5)"
  },
  frost: {
    bg: "color-mix(in srgb,#dfe8f6 9%,transparent)",
    border: "1px solid color-mix(in srgb,#ffffff 20%,transparent)",
    ink: "#f4f4f5", edge: "0 18px 30px -30px rgba(0,0,0,.6)"
  }
};

/* The tile family keeps its own cool metal set: every one of the ten
   is anchored blue-grey, because the whole idea is a structural
   surface that never borrows the focal warmth. */
const CHROME = {
  solid: {
    bg: "linear-gradient(178deg,#161c24,#0c1016 86%)",
    border: "1px solid color-mix(in srgb,var(--accent) 26%,#242b35 74%)",
    ink: "#eef2f7", edge: "0 22px 34px -30px rgba(0,0,0,.9)"
  },
  soft: {
    bg: "linear-gradient(168deg in oklch,color-mix(in srgb,var(--accent) 18%,#161a21 82%),#0c0f14 84%)",
    border: "1px solid color-mix(in srgb,var(--accent) 20%,#2a3038 80%)",
    ink: "#f2f5f9", edge: "0 20px 32px -30px rgba(0,0,0,.82)"
  },
  outline: {
    bg: "linear-gradient(#0e1218,#0a0d11)",
    border: "1px dotted color-mix(in srgb,var(--accent) 54%,transparent)",
    ink: "#f4f6fa", edge: "0 0 0 1px color-mix(in srgb,var(--accent) 10%,transparent)"
  },
  gradient: {
    /* the one light-metal finish: a real specular run, not a flat grey */
    bg: "linear-gradient(162deg,#cdd5e1,#939eaf 44%,#5b6673 72%,#aeb8c6)",
    border: "1px solid color-mix(in srgb,#ffffff 42%,transparent)",
    ink: "#10141a", edge: "0 24px 36px -32px rgba(0,0,0,.72)"
  },
  glow: {
    bg: "radial-gradient(132% 120% at 22% -22%,color-mix(in srgb,var(--accent) 34%,#141a22 66%),#0b0e12 74%)",
    border: "1px solid color-mix(in srgb,#ffffff 13%,transparent)",
    ink: "#f4f7fb", edge: "0 24px 36px -32px rgba(0,0,0,.7)"
  },
  duotone: {
    bg: "linear-gradient(170deg,#f3f6fa,#dee4ee 74%)",
    border: "1px solid color-mix(in srgb,#0b0f16 13%,transparent)",
    ink: "#0f141b", edge: "0 20px 30px -30px rgba(0,0,0,.45)"
  },
  rim: {
    bg: "linear-gradient(#121821,#0d1117) padding-box,conic-gradient(from 150deg,color-mix(in srgb,var(--accent) 80%,#fff 20%),#ffffff,color-mix(in srgb,var(--accent) 70%,#0b0f16 30%),#0b0f16,color-mix(in srgb,var(--accent) 80%,#fff 20%)) border-box",
    border: "1.5px solid transparent",
    ink: "#f4f6fb", edge: "0 22px 34px -30px var(--accent-glow)"
  },
  ghost: {
    bg: "linear-gradient(174deg,#101519,#0b0e12)",
    border: "1px dashed color-mix(in srgb,currentColor 24%,transparent)",
    ink: "#eef2f7", edge: "none"
  },
  ink: {
    bg: "linear-gradient(180deg,#ffffff,#eef2f7)",
    border: "1px solid color-mix(in srgb,#0a0d12 12%,transparent)",
    ink: "#0a0d12", edge: "0 18px 26px -28px rgba(0,0,0,.45)"
  },
  frost: {
    bg: "color-mix(in srgb,#dbe6f5 9%,transparent)",
    border: "1px solid color-mix(in srgb,#ffffff 18%,transparent)",
    ink: "#f4f6fa", edge: "0 18px 28px -30px rgba(0,0,0,.6)"
  }
};

const EDGE = (f) => (f.edge === "none" ? "" : f.edge + ",");

/* ============================================================
   1 · TRIAD SPLIT BUTTON · Buttons
   ------------------------------------------------------------
   The three things this button can do are three hues at the same
   lightness and chroma: 0°, 120° and 240° from the accent. Nothing
   else about the fill changes, so the targets read as siblings and
   the label stays the only other signal. Each variant's ability to
   stay legible comes from that one rule — a triad at one tone never
   produces a light-on-light pair.
   The chevron cycles, the three chord chips pick directly, arrows
   and Home/End work the radio group. The stamp behind the split
   prints the hue it moved to and splits its own drop shadow into
   the two hues it did not choose.
   ============================================================ */
FX({
  cat: "Buttons", slug: "triad-split-btn", name: "Triad split button", seed: 708, count: 24, accent: "#6d5efc",
  tags: "triad split button split-action chevron dual action periwinkle rose lime jewel fuchsia saffron dotted border split badge chromatic shadow offset press tactile 0.97 relative colour hue rotate triad",
  note: "Three targets, three hues at one lightness and chroma: preview at the accent's own hue, staging a third of the wheel away, live two thirds. The label and the fill follow the choice while the stamp above splits its shadow into the two hues that were not chosen. The chevron cycles, the chips pick directly, and both halves dip to 0.97 and translate a pixel into their own shadow on press, so the press needs no colour change to read.",
  html: (v) => `<div class="${v.c}" style="--tri:0;--tri2:120">
  <div class="${v.c}-wrap">
    <span class="${v.c}-stamp" aria-hidden="true"><i></i><b data-stamp>+0°</b></span>
    <div class="${v.c}-split">
      <button class="${v.c}-main" type="button">
        <span class="${v.c}-lead" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="${v.c}-name" data-name>Deploy preview</span>
      </button>
      <button class="${v.c}-next" type="button" aria-label="Next deploy target">
        <span class="${v.c}-chev" aria-hidden="true"></span>
      </button>
    </div>
    <div class="${v.c}-triad" role="radiogroup" aria-label="Deploy target">
      <button class="${v.c}-t" type="button" role="radio" aria-checked="true" tabindex="0" data-tg="preview" style="--o:0"><i aria-hidden="true"></i><span>preview</span></button>
      <button class="${v.c}-t" type="button" role="radio" aria-checked="false" tabindex="-1" data-tg="staging" style="--o:120"><i aria-hidden="true"></i><span>staging</span></button>
      <button class="${v.c}-t" type="button" role="radio" aria-checked="false" tabindex="-1" data-tg="live" style="--o:240"><i aria-hidden="true"></i><span>live</span></button>
    </div>
  </div>
  <div class="${v.c}-foot">
    <span class="${v.c}-meta">triad <b>120°</b> · press <b>.97</b></span>
  </div>
</div>`,
  css: (v) => {
    const pad = v.sz === "lg" ? "15px 19px" : v.sz === "sm" ? "10px 13px" : "12px 16px";
    const h = v.sz === "lg" ? 50 : v.sz === "sm" ? 44 : 46;
    const wrapR = v.sh === "pill" ? "999px" : v.sh === "sharp" ? "9px" : v.sh === "squircle" ? "26px" : "18px";
    return `.${v.c}{--tri:0;--tri2:120;display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;max-width:318px;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-wrap{position:relative;width:100%;padding:10px;border-radius:${wrapR};
  background:linear-gradient(178deg,#131319,#0b0b0f 88%);
  border:1px dotted color-mix(in srgb,var(--accent) 34%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,#ffffff 4%,transparent),0 18px 30px -30px rgba(0,0,0,.9)}
.${v.c}-split{position:relative;display:flex;align-items:stretch;width:100%;border-radius:${R(v)};
  box-shadow:0 16px 22px -20px color-mix(in oklch,var(--accent) 72%,transparent)}
.${v.c}-main{position:relative;display:inline-flex;align-items:center;gap:9px;flex:1 1 auto;min-width:0;
  min-height:${h}px;padding:${pad};border:0;border-radius:${R(v)} 0 0 ${R(v)};
  font:inherit;font-size:${FSZ(v)};font-weight:640;letter-spacing:-.012em;line-height:1;
  color:var(--accent-ink);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;
  background:var(--accent);
  background:oklch(from var(--accent) calc(l * .96) c calc(h + var(--tri)));
  box-shadow:inset 0 1px 0 color-mix(in srgb,#ffffff 28%,transparent);
  transition:background 240ms linear,transform 120ms ${OUT},box-shadow 180ms linear}
.${v.c}-main:active{transform:translate(1px,1.5px) scale(.97);box-shadow:inset 0 1px 0 color-mix(in srgb,#ffffff 12%,transparent)}
.${v.c}-main:focus-visible{outline:2px solid var(--accent);outline-offset:3px;z-index:3}
.${v.c}-lead{display:inline-flex;gap:2px;flex:none}
.${v.c}-lead i{width:4px;height:9px;border-radius:1px;
  background:oklch(from var(--accent) calc(l * .93) c calc(h + var(--o)));
  box-shadow:0 0 0 1px color-mix(in srgb,#000000 20%,transparent)}
.${v.c}-lead i:nth-child(1){--o:0}
.${v.c}-lead i:nth-child(2){--o:120}
.${v.c}-lead i:nth-child(3){--o:240}
.${v.c}-name{position:relative;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-next{position:relative;z-index:1;flex:0 0 auto;display:grid;place-items:center;width:${v.sz === "sm" ? 44 : 46}px;padding:0;
  border:0;border-left:1px dotted color-mix(in srgb,#ffffff 44%,transparent);
  border-radius:0 ${R(v)} ${R(v)} 0;font:inherit;cursor:pointer;touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;${SEG[v.t]};
  transition:background 200ms linear,color 200ms linear,transform 120ms ${OUT}}
.${v.c}-next:active{transform:translateY(1.5px) scale(.97)}
.${v.c}-next:focus-visible{outline:2px solid var(--accent);outline-offset:3px;z-index:3}
.${v.c}-chev{width:7px;height:7px;border-right:1.8px solid currentColor;border-bottom:1.8px solid currentColor;
  transform:rotate(45deg) translate(-1px,-1px);transition:transform 220ms ${OUT}}
.${v.c}-split:hover .${v.c}-chev{transform:rotate(45deg) translate(1px,1px)}
.${v.c}-stamp{position:absolute;top:-9px;right:10px;z-index:4;display:inline-flex;align-items:center;gap:5px;
  padding:3px 6px;border-radius:3px;background:#0a0a0e;border:1px dotted color-mix(in srgb,var(--accent) 48%,transparent);
  font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.13em;text-transform:uppercase;
  color:color-mix(in srgb,var(--accent) 86%,#ffffff 14%);
  box-shadow:0 2px 7px -4px rgba(0,0,0,.95);
  transition:box-shadow 260ms linear,color 200ms linear}
/* the split badge is two hues and a seam: the one you picked and the one
   the chevron will land on next */
.${v.c}-stamp i{width:9px;height:9px;border-radius:2px;
  background:linear-gradient(90deg,
    oklch(from var(--accent) calc(l * .9) c calc(h + var(--tri))) 0 46%,
    oklch(from var(--accent) calc(l * .9) c calc(h + var(--tri2))) 46% 100%);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,#000000 32%,transparent)}
.${v.c}-stamp b{font-weight:600;font-variant-numeric:tabular-nums}
.${v.c}-triad{display:flex;gap:5px;margin:9px 1px 1px}
.${v.c}-t{flex:1 1 0;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:30px;padding:6px 3px;
  border:0;border-radius:${v.sh === "sharp" ? "3px" : "7px"};background:color-mix(in srgb,#f4f4f5 5%,transparent);
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.05em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 60%,transparent);cursor:pointer;touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
  transition:background 180ms linear,color 180ms linear,box-shadow 180ms linear,transform 140ms ${OUT}}
.${v.c}-t:hover{transform:translateY(-1px);color:color-mix(in srgb,currentColor 84%,transparent)}
.${v.c}-t:active{transform:translateY(0) scale(.98)}
.${v.c}-t i{width:6px;height:6px;border-radius:1.5px;
  background:oklch(from var(--accent) calc(l * .93) c calc(h + var(--o)));
  box-shadow:inset 0 0 0 1px color-mix(in srgb,#000000 24%,transparent)}
.${v.c}-t[aria-checked="true"]{background:color-mix(in srgb,var(--accent) 17%,transparent);
  color:#f4f4f5;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 52%,transparent)}
.${v.c}-t:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-foot{display:flex;align-items:center;justify-content:center;gap:9px}
.${v.c}-meta{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.06em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 50%,transparent);white-space:nowrap}
.${v.c}-meta b{font-weight:500;color:color-mix(in srgb,var(--accent) 80%,currentColor 20%);font-variant-numeric:tabular-nums}
@media (max-width:360px){.${v.c}-t span{display:none}.${v.c}-t{gap:0}}
@media (prefers-reduced-motion:reduce){
  .${v.c}-main,.${v.c}-next,.${v.c}-chev,.${v.c}-t,.${v.c}-stamp{transition:none}
  .${v.c}-main:active,.${v.c}-next:active,.${v.c}-t:active{transform:none}
  .${v.c}-split:hover .${v.c}-chev{transform:rotate(45deg) translate(-1px,-1px)}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var next = box.querySelector(".${v.c}-next");
var main = box.querySelector(".${v.c}-main");
var name = box.querySelector("[data-name]");
var stamp = box.querySelector("[data-stamp]");
var opts = [].slice.call(box.querySelectorAll(".${v.c}-t"));
var TAB = [
  { label: "Deploy preview", off: 0 },
  { label: "Deploy staging", off: 120 },
  { label: "Deploy live", off: 240 }
];
var cur = 0;
function paint(){
  var t = TAB[cur];
  box.style.setProperty("--tri", String(t.off));
  box.style.setProperty("--tri2", String(TAB[(cur + 1) % 3].off));
  if (name) name.textContent = t.label;
  if (stamp) stamp.textContent = "+" + t.off + "\\u00b0";
  for (var i = 0; i < opts.length; i++){
    var on = i === cur;
    opts[i].setAttribute("aria-checked", on ? "true" : "false");
    opts[i].setAttribute("tabindex", on ? "0" : "-1");
  }
}
function pick(i, focus){
  cur = (i + 3) % 3;
  paint();
  if (focus && opts[cur]) opts[cur].focus();
}
if (next) next.addEventListener("click", function(){ pick(cur + 1, false); });
for (var i = 0; i < opts.length; i++){
  opts[i].addEventListener("click", function(){ pick(opts.indexOf(this), false); });
  opts[i].addEventListener("keydown", function(e){
    var j = opts.indexOf(this), n = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (j + 1) % 3;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (j + 2) % 3;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = 2;
    if (n >= 0){ e.preventDefault(); pick(n, true); }
  });
}
if (main) main.addEventListener("click", function(){
  if (!name) return;
  var was = TAB[cur].label;
  name.textContent = "Deploying\\u2026";
  setTimeout(function(){ name.textContent = was; }, 900);
});
paint();`
});

/* ============================================================
   2 · JEWEL PILL SWITCHER · Tabs & popups
   ------------------------------------------------------------
   A segmented control whose active pill is cut like a stone: one
   saturated fill, a bright bevel line along the top, a dark bevel
   along the bottom, and a single specular sweep across the face
   when the selection changes. There is no gradient mesh — a jewel
   is one colour with two edges, and anything else reads as plastic.
   The indicator is one element that translates and resizes to the
   chosen segment, measured from the button's own box, so the pill
   fits a label of any width and the track never shows a seam.
   Labels go from 52% ink to full accent-ink in one step; the
   readout prints the pill's real width and the track it lives in.
   ============================================================ */
FX({
  cat: "Tabs & popups", slug: "jewel-pill-nav", name: "Jewel pill segmented switcher", seed: 709, count: 24, accent: "#a21caf",
  tags: "jewel pill segmented control switcher tabs indicator sliding thumb bevel facet fuchsia teal sapphire high contrast label states segmented nav keyboard roving tabindex",
  note: "The active pill is cut like a stone: one saturated fill, a bright bevel along the top, a dark bevel along the bottom and one specular sweep when the selection changes. The indicator is a single element that translates and resizes to the chosen segment, measured from that button's own box, so the pill fits any label and the track shows no seam. Labels step from 52% ink to full accent-ink, and the readout prints the pill's real width against the track it sits in.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-frame">
    <div class="${v.c}-top">
      <span class="${v.c}-k">report range</span>
      <span class="${v.c}-facet" aria-hidden="true"><i></i>jewel</span>
    </div>
    <div class="${v.c}-seg" role="tablist" aria-label="Report range">
      <span class="${v.c}-ind" aria-hidden="true"></span>
      <button class="${v.c}-opt" type="button" role="tab" aria-selected="true" tabindex="0" data-k="day">Day</button>
      <button class="${v.c}-opt" type="button" role="tab" aria-selected="false" tabindex="-1" data-k="week">Week</button>
      <button class="${v.c}-opt" type="button" role="tab" aria-selected="false" tabindex="-1" data-k="month">Month</button>
    </div>
    <p class="${v.c}-out" data-out aria-live="polite">Day digest · 12 checks</p>
    <div class="${v.c}-read">
      <span>ind <b data-w>—</b>px</span>
      <span>track <b data-t>—</b>px</span>
      <span>slide <b>320</b>ms</span>
    </div>
  </div>
</div>`,
  css: (v) => {
    const f = FRAME[v.t];
    const SEGR = { pill: "999px", round: "11px", sharp: "4px", squircle: "16px", soft: "13px" }[v.sh] || "11px";
    return `.${v.c}{display:flex;justify-content:center;width:100%;max-width:318px;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-frame{position:relative;width:100%;padding:11px;border-radius:${R(v)};color:${f.ink};
  background:${f.bg};border:${f.border};
  box-shadow:${EDGE(f)}inset 0 0 0 1px color-mix(in srgb,currentColor 6%,transparent)}
.${v.c}-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:1px 1px 9px}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.15em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 52%,transparent)}
.${v.c}-facet{display:inline-flex;align-items:center;gap:4px;padding:2px 6px;border-radius:3px;
  border:1px dotted color-mix(in srgb,var(--accent) 44%,transparent);
  font-family:var(--mono,ui-monospace);font-size:7px;letter-spacing:.12em;text-transform:uppercase;
  color:color-mix(in srgb,var(--accent) 78%,currentColor 22%)}
.${v.c}-facet i{width:4px;height:4px;border-radius:50%;background:var(--accent)}
.${v.c}-seg{position:relative;display:flex;gap:3px;padding:4px;border-radius:${SEGR};
  background:color-mix(in oklch,#07070a 94%,var(--accent) 6%);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 12%,transparent),inset 0 2px 7px -5px #000000}
.${v.c}-ind{position:absolute;top:4px;left:0;width:60px;height:calc(100% - 8px);border-radius:calc(${SEGR} - 4px);
  /* one saturated fill, a table-cut highlight and a dark bottom bevel:
     a jewel is two edges and a face, never a gradient mesh */
  background:
    radial-gradient(120% 96% at 24% 6%,color-mix(in srgb,#ffffff 30%,transparent),transparent 56%),
    linear-gradient(180deg,color-mix(in srgb,#ffffff 26%,transparent),transparent 38%),
    linear-gradient(168deg in oklch,oklch(from var(--accent) calc(l * 1.16) calc(c * 1.12) h),oklch(from var(--accent) calc(l * .7) calc(c * 1.02) calc(h + 14)));
  box-shadow:
    inset 0 1px 0 color-mix(in srgb,#ffffff 72%,transparent),
    inset 0 -3px 5px color-mix(in oklch,var(--accent-dark) 92%,transparent),
    inset 0 0 0 1px color-mix(in srgb,#ffffff 22%,transparent),
    0 0 0 1px color-mix(in srgb,#000000 38%,transparent),
    0 10px 18px -13px var(--accent-glow);
  transition:transform 320ms ${PULL},width 320ms ${PULL},background 220ms linear}
.${v.c}-ind::after{content:"";position:absolute;inset:0;border-radius:inherit;overflow:hidden;opacity:.24;
  background:linear-gradient(104deg,transparent 30%,color-mix(in srgb,#ffffff 52%,transparent) 44%,transparent 58%);
  transform:translateX(-4%);
  transition:transform 560ms ${OUT},opacity 320ms linear}
.${v.c}.is-cut .${v.c}-ind::after{transform:translateX(22%);opacity:.08}
.${v.c}-opt{position:relative;z-index:1;flex:1 1 0;min-height:36px;padding:8px 4px;border:0;background:none;
  border-radius:calc(${SEGR} - 3px);font:inherit;font-size:${FSZ(v)};font-weight:600;letter-spacing:-.012em;
  color:color-mix(in srgb,#f4f4f5 56%,transparent);cursor:pointer;touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;transition:color 190ms linear}
.${v.c}-opt:hover{color:color-mix(in srgb,#f4f4f5 80%,transparent)}
.${v.c}-opt[aria-selected="true"]{color:var(--accent-ink)}
.${v.c}-opt:focus-visible{outline:2px solid var(--accent);outline-offset:2px;z-index:2}
.${v.c}-out{margin:9px 2px 2px;font-size:10.5px;line-height:1.3;
  color:color-mix(in srgb,currentColor 64%,transparent);font-variant-numeric:tabular-nums}
.${v.c}-read{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:3px 2px 1px;
  font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.05em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 56%,transparent);font-variant-numeric:tabular-nums}
.${v.c}-read b{font-weight:600;color:color-mix(in srgb,var(--accent) 74%,currentColor 26%)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-ind,.${v.c}-ind::after,.${v.c}-opt{transition:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var seg = box.querySelector(".${v.c}-seg");
var ind = box.querySelector(".${v.c}-ind");
var opts = [].slice.call(box.querySelectorAll(".${v.c}-opt"));
var out = box.querySelector("[data-out]");
var wEl = box.querySelector("[data-w]");
var tEl = box.querySelector("[data-t]");
var COPY = { day: "Day digest \\u00b7 12 checks", week: "Week roll-up \\u00b7 84 checks", month: "Month roll-up \\u00b7 361 checks" };
function place(){
  var on = null;
  for (var i = 0; i < opts.length; i++) if (opts[i].getAttribute("aria-selected") === "true") on = opts[i];
  if (!on || !ind) return;
  ind.style.width = on.offsetWidth + "px";
  ind.style.transform = "translateX(" + on.offsetLeft + "px)";
  if (wEl) wEl.textContent = String(Math.round(on.offsetWidth));
  if (tEl) tEl.textContent = String(Math.round(seg.clientWidth));
}
function cut(){
  box.classList.add("is-cut");
  window.clearTimeout(box.__t);
  box.__t = window.setTimeout(function(){ box.classList.remove("is-cut"); }, 580);
}
function sel(btn, focus){
  if (!btn) return;
  for (var i = 0; i < opts.length; i++){
    var on = opts[i] === btn;
    opts[i].setAttribute("aria-selected", on ? "true" : "false");
    opts[i].setAttribute("tabindex", on ? "0" : "-1");
  }
  if (out) out.textContent = COPY[btn.getAttribute("data-k")] || "";
  place();
  cut();
  if (focus) btn.focus();
}
for (var i = 0; i < opts.length; i++){
  opts[i].addEventListener("click", function(){ sel(this, false); });
  opts[i].addEventListener("keydown", function(e){
    var j = opts.indexOf(this), n = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (j + 1) % opts.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (j - 1 + opts.length) % opts.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = opts.length - 1;
    if (n >= 0){ e.preventDefault(); sel(opts[n], true); }
  });
}
window.addEventListener("resize", place);
/* the shelf mounts pieces into a stage that is measured once; a robber
   resize (drawer, orientation, a page re-layout) must re-place the pill,
   so this listens to the track itself rather than to the window */
if (window.ResizeObserver) new ResizeObserver(place).observe(seg);
window.requestAnimationFrame(function(){ window.requestAnimationFrame(place); });`
});

/* ============================================================
   3 · PERCEPTUAL GRADIENT CARD · Card effects
   ------------------------------------------------------------
   Three stops: the accent, a sibling at 84% lightness, 115% chroma
   and +150° hue, and a deep third at the accent's hue +40°. The only
   thing the three modes change is how the browser walks between
   them — and that is the whole lesson, because the stops never move.
   sRGB averages encoded values, so a hue journey through two
   different hues collapses toward grey in the middle. `in oklch`
   averages perception, so the middle keeps its chroma and the hue
   path stays round. Display-P3 is the same ramp with the stops
   converted channel by channel into the wider gamut and a little
   more chroma pushed in, which is why the mode chip can say
   "clamped" on an sRGB panel and still tell the truth: the CSS is
   wider than the screen.
   ============================================================ */
FX({
  cat: "Card effects", slug: "p3-oklch-surface", name: "Perceptual gradient card", seed: 710, count: 24, accent: "#0e7490", tall: true,
  tags: "display-p3 oklch oklab perceptual gradient card smooth non muddy wide gamut interpolation relative colour color-mix fallback supports wide gamut token card angle slider",
  note: "Three stops and one variable: the angle. sRGB averages encoded values and greys out in the middle of a hue journey; `in oklch` averages perception and keeps the chroma. Switch to P3 and the same two stops are converted channel by channel into the wider gamut with extra chroma pushed in, so the chip can read \u201cclamped\u201d on an sRGB panel and still be telling the truth. The footer prints the chroma each interpolation reaches at its midpoint, read from the two colours the card actually paints rather than from the tokens, so the grey band in sRGB is a number you can watch change. Drag the angle and every layer follows the one custom property.",
  html: (v) => `<div class="${v.c} is-oklch" style="--ang:142deg">
  <article class="${v.c}-card">
    <div class="${v.c}-top">
      <span class="${v.c}-k">surface / gradient · <b>3 stops</b></span>
      <span class="${v.c}-gam" data-gam>in oklch</span>
    </div>
    <div class="${v.c}-hero">
      <span class="${v.c}-tag">cohort 04 · retention</span>
      <b class="${v.c}-big">+38.2%</b>
      <span class="${v.c}-sub">30 days, returning sessions</span>
      <span class="${v.c}-grain" aria-hidden="true"></span>
    </div>
    <div class="${v.c}-modes" role="radiogroup" aria-label="Gradient interpolation">
      <button class="${v.c}-mode" type="button" role="radio" aria-checked="false" tabindex="-1" data-m="srgb">sRGB</button>
      <button class="${v.c}-mode" type="button" role="radio" aria-checked="true" tabindex="0" data-m="oklch">oklch</button>
      <button class="${v.c}-mode" type="button" role="radio" aria-checked="false" tabindex="-1" data-m="p3">P3</button>
    </div>
    <div class="${v.c}-hue" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="${v.c}-foot">
      <input class="${v.c}-ang" type="range" min="0" max="360" step="2" value="142" aria-label="Gradient angle">
      <span class="${v.c}-read"><b data-ang>142</b>\u00b0 \u00b7 mid C <b data-mid>\u2014</b></span>
    </div>
  </article>
</div>`,
  css: (v) => {
    const f = FRAME[v.t];
    const big = v.sz === "lg" ? 30 : v.sz === "sm" ? 23 : 26;
    return `.${v.c}{--ang:142deg;--a:var(--accent);
  --b:oklch(from var(--accent) calc(l * .84) calc(c * 1.15) calc(h + 150));
  --deep:oklch(from var(--accent) calc(l * .22) calc(c * .8) calc(h + 40));
  display:flex;justify-content:center;width:100%;max-width:318px;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-card{position:relative;display:flex;flex-direction:column;width:100%;padding:11px;border-radius:${R(v)};
  color:${f.ink};background:${f.bg};border:${f.border};
  box-shadow:${EDGE(f)}inset 0 0 0 1px color-mix(in srgb,currentColor 7%,transparent);
  transition:transform 260ms ${OUT},box-shadow 260ms ${EZ(v)}}
@media (hover:hover) and (pointer:fine){
  .${v.c}-card:hover{transform:translateY(-2.5px);
    box-shadow:0 30px 44px -34px color-mix(in oklch,var(--accent) 76%,transparent),
      inset 0 0 0 1px color-mix(in srgb,var(--accent) 22%,transparent)}
}
.${v.c}-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:1px 1px 9px}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.13em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 52%,transparent)}
.${v.c}-k b{font-weight:500;color:color-mix(in srgb,var(--accent) 76%,currentColor 24%)}
.${v.c}-gam{padding:2px 6px;border-radius:3px;border:1px dotted color-mix(in srgb,var(--accent) 46%,transparent);
  font-family:var(--mono,ui-monospace);font-size:7px;letter-spacing:.1em;text-transform:uppercase;
  color:color-mix(in srgb,var(--accent) 80%,currentColor 20%);white-space:nowrap}
.${v.c}-hero{position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-end;gap:1px;
  min-height:108px;padding:11px 12px 12px;border-radius:${v.sh === "sharp" ? "3px" : v.sh === "squircle" ? "18px" : v.sh === "soft" ? "15px" : "11px"};
  background:linear-gradient(var(--ang),var(--a),var(--b) 52%,var(--deep));
  box-shadow:inset 0 0 0 1px color-mix(in srgb,#ffffff 13%,transparent),inset 0 -20px 26px -24px #000000;
  transition:background 260ms linear}
.${v.c}.is-oklch .${v.c}-hero,.${v.c}.is-p3 .${v.c}-hero{
  background:linear-gradient(var(--ang) in oklch,var(--a),var(--b) 52%,var(--deep))}
@supports (color: color(display-p3 1 1 1)){
  .${v.c}.is-p3 .${v.c}-hero{
    background:linear-gradient(var(--ang) in oklch,var(--p3a,var(--a)),var(--p3b,var(--b)) 52%,var(--p3c,var(--deep)))}
}
.${v.c}-tag{position:relative;font-family:var(--mono,ui-monospace);font-size:7.5px;letter-spacing:.16em;
  text-transform:uppercase;color:color-mix(in srgb,#ffffff 78%,transparent);text-shadow:0 1px 8px rgba(0,0,0,.55)}
.${v.c}-big{position:relative;font-size:${big}px;font-weight:680;letter-spacing:-.04em;line-height:1.02;color:#ffffff;
  text-shadow:0 1px 16px rgba(0,0,0,.5);font-variant-numeric:tabular-nums}
.${v.c}-sub{position:relative;font-size:9.5px;line-height:1.25;color:color-mix(in srgb,#ffffff 68%,transparent);
  text-shadow:0 1px 8px rgba(0,0,0,.5)}
.${v.c}-grain{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:.22;
  background-image:radial-gradient(rgba(255,255,255,.5) .6px,transparent .7px);background-size:3px 3px;
  mix-blend-mode:overlay}
.${v.c}-modes{display:flex;gap:3px;margin:9px 0 8px;padding:3px;border-radius:${v.sh === "sharp" ? "4px" : "10px"};
  border:1px dotted color-mix(in srgb,currentColor 18%,transparent)}
.${v.c}-mode{flex:1 1 0;min-height:28px;padding:6px 3px;border:0;background:none;
  border-radius:${v.sh === "sharp" ? "2px" : "7px"};
  font:inherit;font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.06em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 54%,transparent);cursor:pointer;touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
  transition:background 180ms linear,color 180ms linear,box-shadow 180ms linear}
.${v.c}-mode:hover{color:color-mix(in srgb,currentColor 80%,transparent)}
.${v.c}-mode[aria-checked="true"]{background:color-mix(in srgb,var(--accent) 22%,transparent);color:${f.ink};
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 48%,transparent)}
.${v.c}-mode:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-hue{position:relative;height:8px;border-radius:999px;overflow:hidden;
  background:linear-gradient(90deg,var(--a),var(--b) 52%,var(--deep));
  box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 14%,transparent);
  transition:background 260ms linear}
.${v.c}.is-oklch .${v.c}-hue,.${v.c}.is-p3 .${v.c}-hue{
  background:linear-gradient(90deg in oklch,var(--a),var(--b) 52%,var(--deep))}
@supports (color: color(display-p3 1 1 1)){
  .${v.c}.is-p3 .${v.c}-hue{
    background:linear-gradient(90deg in oklch,var(--p3a,var(--a)),var(--p3b,var(--b)) 52%,var(--p3c,var(--deep)))}
}
.${v.c}-hue i{position:absolute;top:0;bottom:0;width:1px;background:color-mix(in srgb,#000000 30%,transparent)}
.${v.c}-hue i:nth-child(1){left:20%}
.${v.c}-hue i:nth-child(2){left:40%}
.${v.c}-hue i:nth-child(3){left:60%}
.${v.c}-hue i:nth-child(4){left:80%}
.${v.c}-foot{display:flex;align-items:center;gap:9px;margin-top:9px}
.${v.c}-ang{flex:1 1 auto;min-width:0;height:14px;margin:0;padding:0;appearance:none;-webkit-appearance:none;
  background:transparent;cursor:ew-resize;touch-action:manipulation}
.${v.c}-ang::-webkit-slider-runnable-track{height:3px;border-radius:2px;
  background:linear-gradient(90deg,color-mix(in srgb,currentColor 22%,transparent),var(--accent))}
.${v.c}-ang::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:11px;height:11px;margin-top:-4px;
  border-radius:50%;background:var(--accent);box-shadow:0 0 0 1px #09090b,0 2px 5px -1px var(--accent-glow)}
.${v.c}-ang::-moz-range-track{height:3px;border-radius:2px;
  background:linear-gradient(90deg,color-mix(in srgb,currentColor 22%,transparent),var(--accent))}
.${v.c}-ang::-moz-range-thumb{width:11px;height:11px;border:0;border-radius:50%;background:var(--accent)}
.${v.c}-ang:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:3px}
.${v.c}-read{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.03em;white-space:nowrap;
  color:color-mix(in srgb,currentColor 54%,transparent);font-variant-numeric:tabular-nums}
.${v.c}-read b{font-weight:600;color:color-mix(in srgb,var(--accent) 72%,currentColor 28%)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-card,.${v.c}-hero,.${v.c}-hue,.${v.c}-mode{transition:none}
  .${v.c}-card:hover{transform:none}
}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var modes = [].slice.call(box.querySelectorAll(".${v.c}-mode"));
var ang = box.querySelector(".${v.c}-ang");
var angEl = box.querySelector("[data-ang]");
var gam = box.querySelector("[data-gam]");
function lin(x){ return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }
function hexRgb(hex){
  var h = (hex || "").trim().replace("#", "");
  if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
  if (h.length !== 6) return null;
  var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return null;
  return [r / 255, g / 255, b / 255];
}
/* any sRGB triple to OKLCH: the same maths every stop below is built on */
function toOkRgb(r0, g0, b0){
  if (r0 == null) return null;
  var r = lin(r0), g = lin(g0), b = lin(b0);
  var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  var L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  var A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  var B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
  return { L: L, C: Math.sqrt(A * A + B * B), h: (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 };
}
function toOk(hex){
  var c = hexRgb(hex);
  return c ? toOkRgb(c[0], c[1], c[2]) : null;
}
/* OKLCH back out into encoded sRGB, so the sRGB midpoint can be read from
   the two colours the browser will actually average */
function ok2rgb(L, C, hue){
  var a = C * Math.cos(hue * Math.PI / 180), bb = C * Math.sin(hue * Math.PI / 180);
  var l_ = L + 0.3963377774 * a + 0.2158037573 * bb;
  var m_ = L - 0.1055613458 * a - 0.0638541728 * bb;
  var s_ = L - 0.0894841775 * a - 1.2914855480 * bb;
  var l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
  var R = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  var G = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  var B = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
  var f = function(x){
    x = Math.max(0, Math.min(1, x));
    return x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055;
  };
  return [f(R), f(G), f(B)];
}
/* OKLCH straight into linear Display-P3, then the sRGB curve, so the
   three stops are converted per channel rather than eyeballed */
function toP3(L, C, hue){
  var a = C * Math.cos(hue * Math.PI / 180), bb = C * Math.sin(hue * Math.PI / 180);
  var l_ = L + 0.3963377774 * a + 0.2158037573 * bb;
  var m_ = L - 0.1055613458 * a - 0.0638541728 * bb;
  var s_ = L - 0.0894841775 * a - 1.2914855480 * bb;
  var l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
  var R = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  var G = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  var B = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
  var X = 0.4124 * R + 0.3576 * G + 0.1805 * B;
  var Y = 0.2126 * R + 0.7152 * G + 0.0722 * B;
  var Z = 0.0193 * R + 0.1192 * G + 0.9505 * B;
  var pr = 2.4934969 * X - 0.9313836 * Y - 0.4027108 * Z;
  var pg = -0.8294890 * X + 1.7626641 * Y + 0.0236247 * Z;
  var pb = 0.0358458 * X - 0.0761724 * Y + 0.9568845 * Z;
  var f = function(x){
    x = Math.max(0, Math.min(1, x));
    if (x <= 0.0031308) x = 12.92 * x; else x = 1.055 * Math.pow(x, 1 / 2.4) - 0.055;
    return x.toFixed(4);
  };
  return "color(display-p3 " + f(pr) + " " + f(pg) + " " + f(pb) + ")";
}
var hasP3 = false;
if (window.matchMedia) hasP3 = window.matchMedia("(color-gamut: p3)").matches;
var midEl = box.querySelector("[data-mid]");
function measure(){
  var ok = toOk(getComputedStyle(box).getPropertyValue("--accent"));
  if (!ok) return;
  box.style.setProperty("--p3a", toP3(ok.L, ok.C * 1.06, ok.h));
  box.style.setProperty("--p3b", toP3(ok.L * 0.84, ok.C * 1.24 + 0.012, ok.h + 150));
  box.style.setProperty("--p3c", toP3(ok.L * 0.22, ok.C * 0.9, ok.h + 40));
  if (!midEl) return;
  /* the two ends the card actually paints */
  var bL = ok.L * 0.84, bC = ok.C * 1.15, bH = ok.h + 150;
  var a = ok2rgb(ok.L, ok.C, ok.h), b = ok2rgb(bL, bC, bH);
  var m = toOkRgb((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  var mid = m ? m.C.toFixed(3) : "0.000";
  var okMid = ((ok.C + bC) / 2).toFixed(3);
  midEl.textContent = mid.slice(mid.charAt(0) === "0" ? 1 : 0) + " / " + okMid.slice(okMid.charAt(0) === "0" ? 1 : 0);
}
function mode(m, focus){
  box.classList.toggle("is-oklch", m === "oklch");
  box.classList.toggle("is-p3", m === "p3");
  for (var i = 0; i < modes.length; i++){
    var on = modes[i].getAttribute("data-m") === m;
    modes[i].setAttribute("aria-checked", on ? "true" : "false");
    modes[i].setAttribute("tabindex", on ? "0" : "-1");
    if (on && focus) modes[i].focus();
  }
  if (gam) gam.textContent = m === "srgb" ? "sRGB" : m === "oklch" ? "in oklch" : hasP3 ? "display-p3" : "P3 clamped";
  if (m === "p3") measure();
}
for (var i = 0; i < modes.length; i++){
  modes[i].addEventListener("click", function(){ mode(this.getAttribute("data-m"), false); });
  modes[i].addEventListener("keydown", function(e){
    var j = modes.indexOf(this), n = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (j + 1) % modes.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (j - 1 + modes.length) % modes.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = modes.length - 1;
    if (n >= 0){ e.preventDefault(); mode(modes[n].getAttribute("data-m"), true); }
  });
}
if (ang){
  ang.addEventListener("input", function(){
    box.style.setProperty("--ang", ang.value + "deg");
    if (angEl) angEl.textContent = ang.value;
  });
}
if (window.MutationObserver){
  var mo = new MutationObserver(function(){ measure(); });
  if (box.parentElement) mo.observe(box.parentElement, { attributes: true, attributeFilter: ["style"] });
}
window.requestAnimationFrame(function(){ window.requestAnimationFrame(function(){ measure(); }); });box.addEventListener("pointerenter", measure);`
});

/* ============================================================
   4 · TEMPERATURE-ANCHORED TILE · Card effects
   ------------------------------------------------------------
   A cool structural surface with one warm focal object. The rail is
   a real specular gradient — dark, bright, dark, bright — with two
   rivets punched into it, because that is what makes metal read as
   metal rather than as grey. The badge is the only warm thing on the
   tile, and its shadow is mixed in oklch from the badge's own hue:
   a warm badge casting a warm shadow reads as lit, while the same
   badge on a black shadow reads as a sticker.
   The anchor control moves the same three things at once — badge
   lightness and chroma, the shadow's hue, the gauge thumb — so the
   tile never mixes two temperatures by accident.
   ============================================================ */
FX({
  cat: "Card effects", slug: "chrome-shadow-tile", name: "Temperature-anchored chrome tile", seed: 711, count: 24, accent: "#2563eb", tall: true,
  tags: "chromatic shadow color-mix oklch temperature anchor cool warm focal badge chrome metal rivet specular tile kelvin sapphire saffron double shadow kelvin scale",
  note: "A cool structural surface and exactly one warm focal object: a chrome rail with real specular stops and two rivets, then a badge whose shadow is mixed in oklch from the badge's own hue, because a warm badge casting a warm shadow reads as lit and the same badge on a black shadow reads as a sticker. The anchor control moves the badge's lightness and chroma, the shadow's hue and the gauge thumb together, so the tile never holds two temperatures by accident.",
  html: (v) => `<div class="${v.c}" style="--ah:70;--al:0.78;--acr:0.06;--pos:47%">
  <article class="${v.c}-tile">
    <span class="${v.c}-rail" aria-hidden="true"><i></i><i></i></span>
    <div class="${v.c}-top">
      <span class="${v.c}-k">node / edge-07</span>
      <span class="${v.c}-badge" data-badge>neutral 4500K</span>
    </div>
    <div class="${v.c}-body">
      <div class="${v.c}-stat"><b>42.7</b><span>ms p95</span></div>
      <div class="${v.c}-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    </div>
    <div class="${v.c}-gauge" aria-hidden="true"><span class="${v.c}-thumb" data-thumb></span></div>
    <div class="${v.c}-tick" aria-hidden="true"><span>6800</span><span>4500</span><span>2700</span></div>
    <div class="${v.c}-foot">
      <div class="${v.c}-anch" role="radiogroup" aria-label="Temperature anchor">
        <button class="${v.c}-a" type="button" role="radio" aria-checked="false" tabindex="-1" data-k="6800">cool</button>
        <button class="${v.c}-a" type="button" role="radio" aria-checked="true" tabindex="0" data-k="4500">neutral</button>
        <button class="${v.c}-a" type="button" role="radio" aria-checked="false" tabindex="-1" data-k="2700">warm</button>
      </div>
      <span class="${v.c}-read"><b data-kv>4500</b>K</span>
    </div>
  </article>
</div>`,
  css: (v) => {
    const f = CHROME[v.t];
    const big = v.sz === "lg" ? 27 : v.sz === "sm" ? 20 : 23;
    return `.${v.c}{--ah:70;--al:0.78;--acr:0.06;--pos:47%;display:flex;justify-content:center;width:100%;max-width:318px;
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-tile{position:relative;width:100%;padding:13px 11px 11px;border-radius:${R(v)};color:${f.ink};
  background:${f.bg};border:${f.border};
  box-shadow:
    ${EDGE(f)}
    0 26px 40px -32px color-mix(in oklch,oklch(var(--al) var(--acr) var(--ah)) 66%,transparent),
    0 10px 18px -18px rgba(0,0,0,.85),
    inset 0 0 0 1px color-mix(in srgb,currentColor 7%,transparent);
  transition:transform 260ms ${OUT},box-shadow 260ms ${EZ(v)}}
@media (hover:hover) and (pointer:fine){
  .${v.c}-tile:hover{transform:translateY(-2.5px);
    box-shadow:
      0 32px 46px -32px color-mix(in oklch,oklch(var(--al) var(--acr) var(--ah)) 82%,transparent),
      0 12px 20px -18px rgba(0,0,0,.9),
      inset 0 0 0 1px color-mix(in srgb,var(--accent) 18%,transparent)}
}
.${v.c}-rail{position:absolute;left:0;right:0;top:0;height:6px;border-radius:${R(v)} ${R(v)} 0 0;pointer-events:none;
  background:linear-gradient(90deg,#2b2f37,#8b93a1 17%,#eef1f6 32%,#4b5058 50%,#bcc2cc 66%,#2f333a 85%,#7d8593);
  opacity:.62;box-shadow:0 1px 0 color-mix(in srgb,#000000 42%,transparent)}
.${v.c}-rail i{position:absolute;top:50%;width:2.5px;height:2.5px;border-radius:50%;background:#0c0d10;
  opacity:.85;transform:translateY(-50%)}
.${v.c}-rail i:nth-child(1){left:9px}
.${v.c}-rail i:nth-child(2){right:9px}
.${v.c}-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 1px 10px}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.14em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 52%,transparent)}
.${v.c}-badge{display:inline-flex;align-items:center;padding:4px 8px;
  border-radius:${v.sh === "sharp" ? "3px" : "999px"};
  background:oklch(var(--al) var(--acr) var(--ah));color:#0f1014;
  font-family:var(--mono,ui-monospace);font-size:7.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;
  box-shadow:0 8px 16px -8px color-mix(in oklch,oklch(var(--al) var(--acr) var(--ah)) 96%,transparent),
    inset 0 1px 0 color-mix(in srgb,#ffffff 46%,transparent);
  transition:background 280ms linear,box-shadow 280ms linear}
.${v.c}-body{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;padding:1px 1px 11px}
.${v.c}-stat{display:flex;align-items:baseline;gap:5px;min-width:0}
.${v.c}-stat b{font-size:${big}px;font-weight:680;letter-spacing:-.045em;line-height:1;
  font-variant-numeric:tabular-nums;color:currentColor}
.${v.c}-stat span{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.08em;text-transform:uppercase;
  color:color-mix(in srgb,currentColor 50%,transparent)}
.${v.c}-bars{display:flex;align-items:flex-end;gap:2.5px;height:22px;flex:none}
.${v.c}-bars i{width:3.5px;border-radius:1px;
  background:color-mix(in oklch,oklch(var(--al) var(--acr) var(--ah)) 68%,currentColor 32%);opacity:.72;
  transition:background 280ms linear}
.${v.c}-bars i:nth-child(1){height:34%}
.${v.c}-bars i:nth-child(2){height:58%}
.${v.c}-bars i:nth-child(3){height:46%}
.${v.c}-bars i:nth-child(4){height:80%}
.${v.c}-bars i:nth-child(5){height:100%}
.${v.c}-gauge{position:relative;height:6px;margin:0 1px;border-radius:999px;
  background:linear-gradient(90deg,#5b7fd4,#aab7cc 42%,#e4c79e 66%,#f0a95a);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 16%,transparent)}
.${v.c}-thumb{position:absolute;top:-4.5px;left:var(--pos);width:11px;height:15px;margin-left:-5.5px;border-radius:3px;
  background:#f4f4f5;box-shadow:0 0 0 1px #09090b,0 3px 5px -2px rgba(0,0,0,.85);
  transition:left 340ms ${PULL}}
.${v.c}-tick{display:flex;justify-content:space-between;margin:5px 1px 0;
  font-family:var(--mono,ui-monospace);font-size:7px;letter-spacing:.08em;
  color:color-mix(in srgb,currentColor 46%,transparent);font-variant-numeric:tabular-nums}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:11px}
.${v.c}-anch{display:flex;gap:3px;padding:3px;border-radius:${v.sh === "sharp" ? "3px" : "9px"};
  background:color-mix(in srgb,currentColor 5%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 9%,transparent)}
.${v.c}-a{min-height:26px;padding:5px 7px;border:0;border-radius:6px;background:none;font:inherit;
  font-family:var(--mono,ui-monospace);font-size:8px;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;
  touch-action:manipulation;-webkit-tap-highlight-color:transparent;
  color:color-mix(in srgb,currentColor 56%,transparent);
  transition:background 180ms linear,color 180ms linear,box-shadow 180ms linear}
.${v.c}-a:hover{color:color-mix(in srgb,currentColor 84%,transparent)}
.${v.c}-a[aria-checked="true"]{background:color-mix(in srgb,currentColor 12%,transparent);color:currentColor;
  box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 18%,transparent)}
.${v.c}-a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${v.c}-read{font-family:var(--mono,ui-monospace);font-size:8.5px;letter-spacing:.06em;
  color:color-mix(in srgb,currentColor 58%,transparent);font-variant-numeric:tabular-nums}
.${v.c}-read b{font-weight:600;color:color-mix(in oklch,oklch(var(--al) var(--acr) var(--ah)) 72%,currentColor 28%)}
@media (prefers-reduced-motion:reduce){
  .${v.c}-tile,.${v.c}-thumb,.${v.c}-badge,.${v.c}-bars i,.${v.c}-a{transition:none}
  .${v.c}-tile:hover{transform:none}
}
@media (max-width:360px){.${v.c}-a{padding:5px 5px;font-size:7.5px}}`;
  },
  wire: (v) => `var box = root.querySelector(".${v.c}");
var btns = [].slice.call(box.querySelectorAll(".${v.c}-a"));
var badge = box.querySelector("[data-badge]");
var kv = box.querySelector("[data-kv]");
var T = {
  "6800": { h: 252, l: 0.74, c: 0.085, pos: "6%", name: "cool" },
  "4500": { h: 70, l: 0.78, c: 0.06, pos: "47%", name: "neutral" },
  "2700": { h: 60, l: 0.81, c: 0.165, pos: "92%", name: "warm" }
};
function set(k){
  var t = T[k] || T["4500"];
  box.style.setProperty("--ah", String(t.h));
  box.style.setProperty("--al", String(t.l));
  box.style.setProperty("--acr", String(t.c));
  box.style.setProperty("--pos", t.pos);
  if (badge) badge.textContent = t.name + " " + k + "K";
  if (kv) kv.textContent = k;
  for (var i = 0; i < btns.length; i++){
    var on = btns[i].getAttribute("data-k") === k;
    btns[i].setAttribute("aria-checked", on ? "true" : "false");
    btns[i].setAttribute("tabindex", on ? "0" : "-1");
  }
}
for (var i = 0; i < btns.length; i++){
  btns[i].addEventListener("click", function(){ set(this.getAttribute("data-k")); });
  btns[i].addEventListener("keydown", function(e){
    var j = btns.indexOf(this), n = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (j + 1) % btns.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (j - 1 + btns.length) % btns.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = btns.length - 1;
    if (n >= 0){
      e.preventDefault();
      set(btns[n].getAttribute("data-k"));
      btns[n].focus();
    }
  });
}
set("4500");`
});

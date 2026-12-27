import { define } from '../_kit.js';

/* 10 — Holographic foil sticker badge
   A die-cut seal on a frosted card: the foil is a conic spectrum band that
   swings with the pointer, a diffraction grating sits under it, and the
   specular runs opposite. Click to re-stamp with a sparkle ring. */

export const meta = {
  slug: 'holo-sticker-badge',
  name: 'Holographic foil sticker',
  group: 'CD-ROM, Audio & Glass Frames',
  blurb: 'A die-cut seal on frosted card: a conic spectrum band that swings with the pointer over a diffraction grating, with the specular opposite. Click to re-stamp it.',
  hint: 'move the pointer · click to stamp'
};

const html = `
<div class="fx-hs" data-root>
  <span class="fx-hs__desk" aria-hidden="true"></span>
  <span class="fx-hs__spark" data-spark aria-hidden="true"></span>

  <div class="fx-hs__wrap">
    <button class="fx-hs__sticker" type="button" data-sticker aria-label="Holographic certification seal, press to stamp">
      <span class="fx-hs__foil" aria-hidden="true"></span>
      <span class="fx-hs__grating" aria-hidden="true"></span>
      <span class="fx-hs__spec" aria-hidden="true"></span>
      <span class="fx-hs__ring" aria-hidden="true"></span>
      <span class="fx-hs__copy">
        <small>AERO GRADE</small>
        <b>A+</b>
        <small class="fx-hs__cert">CERTIFIED · 2001</small>
      </span>
      <span class="fx-hs__stars" aria-hidden="true">✦ ✧ ✦</span>
    </button>
    <p class="fx-hs__caption" data-caption>GENUINE FOIL · SEAL 0042</p>
  </div>

  <p class="fx-hs__hint">MOVE THE POINTER · CLICK TO RE-STAMP</p>
</div>
`;

const css = `
.fx-hs{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(70% 62% at 50% 30%,#F4FBFE,#D3E7F2 54%,#A9C7D8 100%);color:#05313F;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-hs,.fx-hs *,.fx-hs *::before,.fx-hs *::after{box-sizing:border-box}
.fx-hs__desk{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(38% 30% at 24% 14%,rgba(255,255,255,.95),transparent 70%),
    repeating-linear-gradient(126deg,rgba(255,255,255,.32) 0 1px,transparent 1px 11px)}
.fx-hs__wrap{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  display:grid;justify-items:center;gap:12px}
.fx-hs__sticker{position:relative;appearance:none;border:0;padding:0;cursor:pointer;
  width:clamp(150px,34cqw,206px);aspect-ratio:1;border-radius:28% 30% 27% 31%;
  display:grid;place-items:center;overflow:hidden;isolation:isolate;
  transform:rotate(-6deg);
  box-shadow:0 0 0 5px rgba(255,255,255,.92),0 0 0 6px rgba(10,70,96,.14),
    0 18px 34px rgba(8,60,86,.34),0 2px 0 rgba(255,255,255,.9) inset;
  transition:transform .3s cubic-bezier(.16,1,.3,1),box-shadow .3s}
.fx-hs__sticker:hover{transform:rotate(-3deg) translateY(-3px)}
.fx-hs__sticker:focus-visible{outline:2px solid #05313F;outline-offset:8px}
.fx-hs__sticker.is-stamp{animation:fx-hs-stamp .5s cubic-bezier(.3,1.6,.4,1)}
@keyframes fx-hs-stamp{0%{transform:rotate(-6deg) scale(1)}40%{transform:rotate(-6deg) scale(.9)}70%{transform:rotate(-6deg) scale(1.05)}100%{transform:rotate(-6deg) scale(1)}}
.fx-hs__foil{position:absolute;inset:0;z-index:0;
  background:conic-gradient(from calc(var(--hs-a, 0deg)) at 50% 50%,
    #B8F0FF 0deg,#FFC4E6 42deg,#FFEFB0 84deg,#B6FFCF 126deg,#C6D0FF 168deg,#FFC9E4 210deg,#CFF7FF 252deg,#B8F0FF 300deg,#FFD9F0 340deg,#B8F0FF 360deg);
  filter:saturate(1.15)}
.fx-hs__grating{position:absolute;inset:0;z-index:1;opacity:.5;mix-blend-mode:screen;
  background:repeating-linear-gradient(calc(52deg + var(--hs-tilt, 0deg)),
    rgba(255,255,255,.85) 0 1px,rgba(255,255,255,0) 1px 4px)}
.fx-hs__spec{position:absolute;inset:-20%;z-index:2;pointer-events:none;mix-blend-mode:screen;
  background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,255,255,.25) 46%,rgba(255,255,255,0) 70%);
  left:calc(20% + var(--hs-x, 0px));top:calc(18% + var(--hs-y, 0px));
  width:70%;height:70%;transform:translate(-50%,-50%);opacity:.9;filter:blur(1px)}
.fx-hs__ring{position:absolute;inset:9%;z-index:3;border-radius:50%;
  border:1px dashed rgba(255,255,255,.92);
  box-shadow:0 0 0 1px rgba(10,60,80,.16),0 0 18px rgba(255,255,255,.6) inset;
  opacity:.85}
.fx-hs__copy{position:relative;z-index:4;display:grid;justify-items:center;gap:1px;text-align:center;
  padding:14%}
.fx-hs__copy small{font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;
  color:#184C60;text-shadow:0 1px 0 rgba(255,255,255,.85)}
.fx-hs__copy b{font-family:'Michroma','Archivo',sans-serif;font-size:clamp(26px,7cqw,38px);line-height:1;
  color:#0B3D4F;letter-spacing:-.02em;
  text-shadow:0 1px 0 rgba(255,255,255,.95),0 3px 0 rgba(255,255,255,.55),0 6px 14px rgba(10,70,96,.28)}
.fx-hs__cert{font-size:5.5px !important;letter-spacing:.18em !important;margin-top:2px}
.fx-hs__stars{position:absolute;bottom:9%;z-index:4;font-size:9px;letter-spacing:.3em;color:#0B3D4F;
  text-shadow:0 1px 0 rgba(255,255,255,.9);opacity:.8}
.fx-hs__caption{margin:0;font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.1em;
  color:#3E7386;text-transform:uppercase}
.fx-hs__spark{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;
  pointer-events:none;opacity:0;z-index:6;
  background:radial-gradient(circle,rgba(255,255,255,.98),rgba(180,240,255,.5) 52%,rgba(255,255,255,0) 72%)}
.fx-hs__spark.is-on{animation:fx-hs-spark .7s cubic-bezier(.16,1,.3,1) forwards}
@keyframes fx-hs-spark{
  0%{opacity:.95;transform:scale(.4)}
  60%{opacity:.9;transform:scale(9)}
  100%{opacity:0;transform:scale(14)}
}
.fx-hs__hint{position:absolute;left:0;right:0;bottom:5px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#4A7E90}
@container (max-width:430px){
  .fx-hs__sticker{width:clamp(126px,44cqw,168px)}
  .fx-hs__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(70%_62%_at_50%_30%,#F4FBFE,#D3E7F2_54%,#A9C7D8_100%)] text-[#05313F] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(38%_30%_at_24%_14%,rgba(255,255,255,0.95),transparent_70%),repeating-linear-gradient(126deg,rgba(255,255,255,0.32)_0_1px,transparent_1px_11px)]" aria-hidden="true"></span>
  <span class="fx-hs__spark absolute left-1/2 top-1/2 -ml-2.5 -mt-2.5 size-5 rounded-full" data-spark aria-hidden="true"></span>

  <div class="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 justify-items-center gap-3">
    <button class="fx-hs__sticker relative aspect-square w-[clamp(150px,34cqw,206px)] cursor-pointer overflow-hidden rounded-[28%_30%_27%_31%] border-0 p-0" type="button" data-sticker aria-label="Holographic certification seal, press to stamp">
      <span class="fx-hs__foil absolute inset-0 z-0" aria-hidden="true"></span>
      <span class="fx-hs__grating absolute inset-0 z-[1] opacity-50 [mix-blend-mode:screen]" aria-hidden="true"></span>
      <span class="fx-hs__spec absolute z-[2] h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 opacity-90 blur-[1px] [mix-blend-mode:screen]" aria-hidden="true"></span>
      <span class="fx-hs__ring absolute inset-[9%] rounded-full border border-dashed border-white/90 opacity-85" aria-hidden="true"></span>
      <span class="relative z-[4] grid justify-items-center gap-px p-[14%] text-center">
        <small class="font-[Silkscreen,ui-monospace,monospace] text-[6.5px] tracking-[0.12em] text-[#184C60] [text-shadow:0_1px_0_rgba(255,255,255,0.85)]">AERO GRADE</small>
        <b class="font-[Michroma,Archivo,sans-serif] text-[clamp(26px,7cqw,38px)] leading-none tracking-[-0.02em] text-[#0B3D4F] [text-shadow:0_1px_0_rgba(255,255,255,0.95),0_3px_0_rgba(255,255,255,0.55),0_6px_14px_rgba(10,70,96,0.28)]">A+</b>
        <small class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.18em] text-[#184C60] [text-shadow:0_1px_0_rgba(255,255,255,0.85)]">CERTIFIED · 2001</small>
      </span>
      <span class="absolute bottom-[9%] z-[4] text-[9px] tracking-[0.3em] text-[#0B3D4F] opacity-80 [text-shadow:0_1px_0_rgba(255,255,255,0.9)]" aria-hidden="true">✦ ✧ ✦</span>
    </button>
    <p class="m-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.1em] text-[#3E7386]" data-caption>GENUINE FOIL · SEAL 0042</p>
  </div>

  <p class="absolute inset-x-0 bottom-[5px] m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#4A7E90]">MOVE THE POINTER · CLICK TO RE-STAMP</p>
</div>
`;

const twCss = `
.fx-hs__sticker{transform:rotate(-6deg);box-shadow:0_0_0_5px_rgba(255,255,255,0.92),0_0_0_6px_rgba(10,70,96,0.14),0_18px_34px_rgba(8,60,86,0.34),0_2px_0_rgba(255,255,255,0.9)_inset;transition:transform_0.3s_cubic-bezier(0.16,1,0.3,1),box-shadow_0.3s}
.fx-hs__sticker:hover{transform:rotate(-3deg)_translateY(-3px)}
.fx-hs__sticker:focus-visible{outline:2px_solid_#05313F;outline-offset:8px}
.fx-hs__sticker.is-stamp{animation:fx-hs-stamp_0.5s_cubic-bezier(0.3,1.6,0.4,1)}
@keyframes fx-hs-stamp{0%{transform:rotate(-6deg)_scale(1)}40%{transform:rotate(-6deg)_scale(0.9)}70%{transform:rotate(-6deg)_scale(1.05)}100%{transform:rotate(-6deg)_scale(1)}}
.fx-hs__foil{background:conic-gradient(from_var(--hs-a,0deg)_at_50%_50%,#B8F0FF_0deg,#FFC4E6_42deg,#FFEFB0_84deg,#B6FFCF_126deg,#C6D0FF_168deg,#FFC9E4_210deg,#CFF7FF_252deg,#B8F0FF_300deg,#FFD9F0_340deg,#B8F0FF_360deg);filter:saturate(1.15)}
.fx-hs__grating{background:repeating-linear-gradient(calc(52deg_+_var(--hs-tilt,0deg)),rgba(255,255,255,0.85)_0_1px,rgba(255,255,255,0)_1px_4px)}
.fx-hs__spec{left:calc(20%_+_var(--hs-x,0px));top:calc(18%_+_var(--hs-y,0px));background:radial-gradient(closest-side,rgba(255,255,255,0.95),rgba(255,255,255,0.25)_46%,rgba(255,255,255,0)_70%)}
.fx-hs__ring{box-shadow:0_0_0_1px_rgba(10,60,80,0.16),0_0_18px_rgba(255,255,255,0.6)_inset}
.fx-hs__spark{background:radial-gradient(circle,rgba(255,255,255,0.98),rgba(180,240,255,0.5)_52%,rgba(255,255,255,0)_72%)}
.fx-hs__spark.is-on{animation:fx-hs-spark_0.7s_cubic-bezier(0.16,1,0.3,1)_forwards}
@keyframes fx-hs-spark{0%{opacity:0.95;transform:scale(0.4)}60%{opacity:0.9;transform:scale(9)}100%{opacity:0;transform:scale(14)}}
@container (max-width:430px){
  .fx-hs__sticker{width:clamp(126px,44cqw,168px)}
}
`;

function setup(root) {
  const sticker = root.querySelector('[data-sticker]');
  const spark = root.querySelector('[data-spark]');
  const caption = root.querySelector('[data-caption]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stamp = 42;

  function tilt(event) {
    const rect = sticker.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    sticker.style.setProperty('--hs-a', (nx * 90).toFixed(1) + 'deg');
    sticker.style.setProperty('--hs-tilt', (nx * 12).toFixed(1) + 'deg');
    sticker.style.setProperty('--hs-x', (nx * 46).toFixed(1) + 'px');
    sticker.style.setProperty('--hs-y', (ny * 40).toFixed(1) + 'px');
  }

  sticker.addEventListener('pointermove', tilt);
  sticker.addEventListener('pointerleave', () => {
    sticker.style.setProperty('--hs-a', '0deg');
    sticker.style.setProperty('--hs-tilt', '0deg');
    sticker.style.setProperty('--hs-x', '0px');
    sticker.style.setProperty('--hs-y', '0px');
  });

  sticker.addEventListener('click', () => {
    stamp += 1;
    caption.textContent = 'GENUINE FOIL · SEAL 00' + stamp;
    if (reduce) return;
    sticker.classList.remove('is-stamp');
    void sticker.offsetWidth;
    sticker.classList.add('is-stamp');
    spark.classList.remove('is-on');
    void spark.offsetWidth;
    spark.classList.add('is-on');
  });

  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-hs',
  componentName: 'HoloStickerBadge'
});

export const mount = component.mount;
export const code = component.code;
export default component;

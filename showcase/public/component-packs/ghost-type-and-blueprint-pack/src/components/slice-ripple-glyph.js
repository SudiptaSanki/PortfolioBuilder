import { define } from '../_kit.js';

/* 02 — Slice-ripple glyph
   One word cut into seven horizontal bands. The bands shear away from the
   pointer's height and settle back with a damped spring, so the glyph reads
   as a struck surface rather than a hover effect. */

export const meta = {
  slug: 'slice-ripple-glyph',
  name: 'Slice-ripple glyph',
  group: 'Ghost Type & Kinetic Text',
  blurb: 'A word cut into seven bands. Each band shears away from the pointer\u2019s height and springs back, so the letterform behaves like a struck surface.',
  hint: 'hover · click to strike'
};

const bands = Array.from({ length: 7 }, (_, i) => `
    <div class="gx-sr__slice" data-slice><span>RIPPLE</span></div>`).join('');

const html = `
<div class="gx-sr__stage" data-stage tabindex="0" role="group" aria-label="Ripple glyph: the word RIPPLE sliced into seven bands that shear from the pointer">
  <div class="gx-sr__top"><span>GLYPH / 02</span><span>7 SLICES · 1 WORD</span></div>
  <div class="gx-sr__glyph" data-glyph>${bands}
  </div>
  <div class="gx-sr__foot"><span>HOVER OR PRESS</span><span data-read>AMP 0.0</span></div>
</div>
`;

const css = `
.gx-sr{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(110% 130% at 18% 0%,#15181A 0%,#0E0F10 55%,#090A0A 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sr *,.gx-sr *::before,.gx-sr *::after{box-sizing:border-box}
.gx-sr__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;outline:none}
.gx-sr__stage:focus-visible{box-shadow:inset 0 0 0 1px #7FD8E8}
.gx-sr__top,.gx-sr__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-sr__top{top:16px}
.gx-sr__foot{bottom:16px}
.gx-sr__foot [data-read]{color:#7FD8E8}
.gx-sr__glyph{position:relative;width:100%;height:34cqi;min-height:92px;max-height:150px;display:flex;flex-direction:column;
  justify-content:center;padding:0 4px}
.gx-sr__slice{position:relative;flex:1;overflow:hidden;will-change:transform}
.gx-sr__slice span{position:absolute;left:0;right:0;height:700%;display:flex;align-items:center;justify-content:center;
  font-size:clamp(54px,29cqi,140px);font-weight:500;letter-spacing:-.045em;line-height:1;white-space:nowrap;
  color:#EDEBE6;text-shadow:0 0 26px rgba(237,235,230,.08);user-select:none}
.gx-sr__slice:nth-child(1) span{top:0}
.gx-sr__slice:nth-child(2) span{top:-100%;color:#BFEAE2}
.gx-sr__slice:nth-child(3) span{top:-200%}
.gx-sr__slice:nth-child(4) span{top:-300%}
.gx-sr__slice:nth-child(5) span{top:-400%}
.gx-sr__slice:nth-child(6) span{top:-500%;color:#E3A65C}
.gx-sr__slice:nth-child(7) span{top:-600%}
.gx-sr__slice:nth-child(2n){background:rgba(127,216,232,.02)}
.gx-sr__stage::before{content:"";position:absolute;top:50%;left:8%;right:8%;height:1px;
  background:linear-gradient(90deg,transparent,rgba(127,216,232,.28),transparent);opacity:.55}
@media (max-width:520px){.gx-sr__glyph{height:38cqi;min-height:82px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden bg-[#0E0E0E] text-[#EDEBE6] [container-type:inline-size]" data-stage tabindex="0" role="group" aria-label="Ripple glyph: the word RIPPLE sliced into seven bands that shear from the pointer">
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>GLYPH / 02</span><span>7 SLICES · 1 WORD</span>
  </div>
  <div class="relative flex h-[34cqi] max-h-[150px] min-h-[92px] w-full flex-col justify-center px-1" data-glyph>
    <div class="relative flex-1 overflow-hidden" data-slice><span class="absolute inset-x-0 top-0 flex h-[700%] items-center justify-center whitespace-nowrap text-[clamp(54px,29cqi,140px)] font-medium leading-none tracking-[-0.045em] text-[#EDEBE6]">RIPPLE</span></div>
    <div class="relative flex-1 overflow-hidden bg-[rgba(127,216,232,0.02)]" data-slice><span class="absolute inset-x-0 top-[-100%] flex h-[700%] items-center justify-center whitespace-nowrap text-[clamp(54px,29cqi,140px)] font-medium leading-none tracking-[-0.045em] text-[#BFEAE2]">RIPPLE</span></div>
    <div class="relative flex-1 overflow-hidden" data-slice><span class="absolute inset-x-0 top-[-200%] flex h-[700%] items-center justify-center whitespace-nowrap text-[clamp(54px,29cqi,140px)] font-medium leading-none tracking-[-0.045em] text-[#EDEBE6]">RIPPLE</span></div>
    <div class="relative flex-1 overflow-hidden bg-[rgba(127,216,232,0.02)]" data-slice><span class="absolute inset-x-0 top-[-300%] flex h-[700%] items-center justify-center whitespace-nowrap text-[clamp(54px,29cqi,140px)] font-medium leading-none tracking-[-0.045em] text-[#EDEBE6]">RIPPLE</span></div>
    <div class="relative flex-1 overflow-hidden" data-slice><span class="absolute inset-x-0 top-[-400%] flex h-[700%] items-center justify-center whitespace-nowrap text-[clamp(54px,29cqi,140px)] font-medium leading-none tracking-[-0.045em] text-[#EDEBE6]">RIPPLE</span></div>
    <div class="relative flex-1 overflow-hidden bg-[rgba(127,216,232,0.02)]" data-slice><span class="absolute inset-x-0 top-[-500%] flex h-[700%] items-center justify-center whitespace-nowrap text-[clamp(54px,29cqi,140px)] font-medium leading-none tracking-[-0.045em] text-[#E3A65C]">RIPPLE</span></div>
    <div class="relative flex-1 overflow-hidden" data-slice><span class="absolute inset-x-0 top-[-600%] flex h-[700%] items-center justify-center whitespace-nowrap text-[clamp(54px,29cqi,140px)] font-medium leading-none tracking-[-0.045em] text-[#EDEBE6]">RIPPLE</span></div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>HOVER OR PRESS</span><span class="text-[#7FD8E8]" data-read>AMP 0.0</span>
  </div>
</div>
`;

const twCss = `
.gx-sr{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const slices = Array.from(root.querySelectorAll('[data-slice]'));
  const read = root.querySelector('[data-read]');
  if (!stage || !slices.length) return () => {};
  const ac = new AbortController();
  const cur = slices.map(() => 0);
  const vel = slices.map(() => 0);
  let pointerY = 0.5;
  let pointerX = 0.5;
  let strike = 0;
  let raf = 0;

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    pointerX = (event.clientX - rect.left) / rect.width;
    pointerY = (event.clientY - rect.top) / rect.height;
  };
  const leave = () => { pointerY = 0.5; pointerX = 0.5; };
  const hit = () => { strike = 1; };
  const key = (event) => {
    if (event.key === 'Enter' || event.key === ' ') hit();
    if (event.key === 'ArrowUp') pointerY = Math.max(0, pointerY - 0.12);
    if (event.key === 'ArrowDown') pointerY = Math.min(1, pointerY + 0.12);
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', leave, { signal: ac.signal });
  stage.addEventListener('pointerdown', hit, { signal: ac.signal });
  stage.addEventListener('keydown', key, { signal: ac.signal });

  const frame = () => {
    strike *= 0.94;
    let peak = 0;
    slices.forEach((el, index) => {
      const center = (index + 0.5) / slices.length;
      const distance = Math.abs(center - pointerY);
      const falloff = Math.max(0, 1 - distance * 2.35);
      const side = pointerX - 0.5;
      const band = index % 2 === 0 ? 1 : 0.55;
      const goal = ((side * 34 + Math.sign(side || 1) * 4) * falloff + strike * (index % 2 ? -22 : 22)) * band;
      vel[index] += (goal - cur[index]) * 0.10 - vel[index] * 0.24;
      cur[index] += vel[index];
      el.style.transform = 'translate3d(' + cur[index].toFixed(2) + 'px,0,0) skewY(' + (cur[index] * 0.10).toFixed(2) + 'deg)';
      peak = Math.max(peak, Math.abs(cur[index]));
    });
    if (read) read.textContent = 'AMP ' + (peak / 34).toFixed(1);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    slices.forEach((el) => { el.style.transform = ''; });
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-sr',
  componentName: 'SliceRippleGlyph'
});

export const mount = component.mount;
export const code = component.code;
export default component;

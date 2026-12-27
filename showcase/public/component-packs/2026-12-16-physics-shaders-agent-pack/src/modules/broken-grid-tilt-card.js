import { define } from '../_kit.js';

/* 17 — Broken-grid tilt card
   Four plates deliberately off register, each on its own Z plane. The card
   tilts with the pointer, and while you are on it the plates slide into
   register — the broken grid resolves — then fall back out when you leave. */

export const meta = {
  slug: 'broken-grid-tilt-card',
  name: 'Broken-grid tilt card',
  group: 'CSS-3D & Micro-Craft',
  blurb: 'Four plates set deliberately off register, each on its own Z plane. The card tilts with the pointer and the plates slide into register while you are on it, then break apart again when you leave.',
  hint: 'hold to register · arrows tilt · enter locks it'
};

const html = `
<div class="fx-bg" data-root>
  <div class="fx-bg__stage" data-stage tabindex="0" role="application" aria-label="A tilted card with four plates off register. Move the pointer to tilt it and bring the plates into register; arrow keys tilt, Enter locks the registration.">
    <div class="fx-bg__card" data-card>
      <span class="fx-bg__plate fx-bg__plate--title" data-plate>
        <span class="fx-bg__kicker">PLATE 04 · PRINT</span>
        <span class="fx-bg__title">off<br /><em>register</em></span>
      </span>
      <span class="fx-bg__plate fx-bg__plate--copy" data-plate>
        <span class="fx-bg__body">Four plates, four planes. Nothing lines up until you touch it, and then every rule snaps to the same baseline.</span>
      </span>
      <span class="fx-bg__rule" data-rule aria-hidden="true"></span>
      <span class="fx-bg__plate fx-bg__plate--chip" data-plate>
        <span class="fx-bg__chip">CMYK · 300 DPI</span>
      </span>
      <span class="fx-bg__plate fx-bg__plate--num" data-plate>
        <span class="fx-bg__num">04</span>
      </span>
    </div>
  </div>

  <div class="fx-bg__hud" aria-hidden="true">
    <span class="fx-bg__tag"><i></i>REGISTER · 4 PLATES</span>
    <span class="fx-bg__read" data-read>MISREG 14 PX</span>
  </div>

  <p class="fx-bg__hint">HOLD TO REGISTER · ARROWS TILT · ENTER LOCKS IT · ESCAPE RELEASES</p>
</div>
`;

const css = `
.fx-bg{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-bg,.fx-bg *,.fx-bg *::before,.fx-bg *::after{box-sizing:border-box}
.fx-bg__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1000px;outline:none;
  cursor:crosshair}
.fx-bg__stage:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
.fx-bg__card{position:relative;width:min(86%,320px);aspect-ratio:1.34;transform-style:preserve-3d;
  transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .55s cubic-bezier(.16,1,.3,1);
  will-change:transform}
.fx-bg__card.is-live{transition:transform .1s linear}
.fx-bg__card::before{content:"";position:absolute;inset:0;border-radius:4px;
  border:1px solid rgba(244,244,245,.12);
  background:
    radial-gradient(90% 80% at 22% 12%,rgba(168,85,247,.14),transparent 66%),
    radial-gradient(80% 70% at 84% 88%,rgba(34,211,238,.12),transparent 70%),
    linear-gradient(160deg,#111116,#0A0A0D);
  box-shadow:0 28px 60px rgba(0,0,0,.62);
  transform:translateZ(0)}
.fx-bg__plate{position:absolute;display:block;will-change:transform}
.fx-bg__plate--title{left:16px;top:15px;right:16px;
  transform:translate3d(calc(-14px * (1 - var(--reg,0))),calc(9px * (1 - var(--reg,0))),44px)}
.fx-bg__kicker{display:block;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6.5px;
  letter-spacing:.24em;color:#A855F7;text-transform:uppercase}
.fx-bg__title{display:block;margin-top:5px;font-size:31px;line-height:.84;letter-spacing:-.05em;
  font-weight:600;color:#F4F4F5}
.fx-bg__title em{font-style:normal;color:transparent;-webkit-text-stroke:1px rgba(244,244,245,.62)}
.fx-bg__plate--copy{left:16px;right:52px;bottom:34px;
  transform:translate3d(calc(16px * (1 - var(--reg,0))),calc(-6px * (1 - var(--reg,0))),22px)}
.fx-bg__body{display:block;font-size:9.5px;line-height:1.55;color:#A1A1AA;max-width:34ch}
.fx-bg__rule{position:absolute;left:14px;right:14px;top:50%;height:1px;display:block;
  background:linear-gradient(90deg,rgba(34,211,238,.7),rgba(244,244,245,.1));
  transform:translate3d(calc(8px * (1 - var(--reg,0))),0,62px) rotate(calc(1.4deg * (1 - var(--reg,0))));
  transform-origin:0 50%}
.fx-bg__plate--chip{right:14px;top:15px;
  transform:translate3d(calc(11px * (1 - var(--reg,0))),calc(-8px * (1 - var(--reg,0))),34px)}
.fx-bg__chip{display:inline-block;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:6px;letter-spacing:.16em;color:#0B0B0F;background:#22D3EE;padding:2px 5px;border-radius:1px}
.fx-bg__plate--num{right:14px;bottom:12px;
  transform:translate3d(calc(-9px * (1 - var(--reg,0))),calc(10px * (1 - var(--reg,0))),52px)}
.fx-bg__num{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:26px;
  letter-spacing:-.04em;color:transparent;-webkit-text-stroke:1px rgba(168,85,247,.7)}
.fx-bg__hud{position:absolute;left:16px;right:16px;top:13px;z-index:4;display:flex;
  align-items:baseline;justify-content:space-between;gap:10px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-bg__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-bg__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-bg__read{color:#A855F7;font-variant-numeric:tabular-nums}
.fx-bg__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-bg__card{width:min(88%,268px)}
  .fx-bg__title{font-size:26px}
  .fx-bg__body{font-size:9px}
  .fx-bg__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="fx-bg__stage absolute inset-0 grid cursor-crosshair place-items-center [perspective:1000px] outline-none" data-stage tabindex="0" role="application" aria-label="A tilted card with four plates off register. Move the pointer to tilt it and bring the plates into register; arrow keys tilt, Enter locks the registration.">
    <div class="fx-bg__card relative aspect-[1.34] w-[min(86%,320px)] [transform-style:preserve-3d] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] transition-transform duration-500" data-card>
      <span class="fx-bg__plate fx-bg__plate--title absolute inset-x-4 top-[15px] block" data-plate>
        <span class="fx-bg__kicker block text-[6.5px] uppercase tracking-[0.24em] text-[#A855F7]">PLATE 04 · PRINT</span>
        <span class="fx-bg__title mt-[5px] block text-[31px] font-semibold leading-[0.84] tracking-[-0.05em] text-[#F4F4F5]">off<br /><em class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(244,244,245,0.62)]">register</em></span>
      </span>
      <span class="fx-bg__plate fx-bg__plate--copy absolute inset-x-[52px] bottom-[34px] left-4 block" data-plate>
        <span class="fx-bg__body block max-w-[34ch] text-[9.5px] leading-normal text-[#A1A1AA]">Four plates, four planes. Nothing lines up until you touch it, and then every rule snaps to the same baseline.</span>
      </span>
      <span class="fx-bg__rule absolute inset-x-3.5 top-1/2 block h-px" data-rule aria-hidden="true"></span>
      <span class="fx-bg__plate fx-bg__plate--chip absolute right-3.5 top-[15px] block" data-plate>
        <span class="fx-bg__chip inline-block rounded-[1px] bg-[#22D3EE] px-[5px] py-[2px] text-[6px] tracking-[0.16em] text-[#0B0B0F]">CMYK · 300 DPI</span>
      </span>
      <span class="fx-bg__plate fx-bg__plate--num absolute bottom-3 right-3.5 block" data-plate>
        <span class="fx-bg__num text-[26px] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(168,85,247,0.7)]">04</span>
      </span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#22D3EE] shadow-[0_0_7px_#22D3EE]"></i>REGISTER · 4 PLATES</span>
    <span class="text-[#A855F7] [font-variant-numeric:tabular-nums]" data-read>MISREG 14 PX</span>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">HOLD TO REGISTER · ARROWS TILT · ENTER LOCKS IT · ESCAPE RELEASES</p>
</div>
`;

const twCss = `
.fx-bg__card::before{content:"";position:absolute;inset:0;border-radius:4px;border:1px_solid_rgba(244,244,245,0.12);background:radial-gradient(90%_80%_at_22%_12%,rgba(168,85,247,0.14),transparent_66%),radial-gradient(80%_70%_at_84%_88%,rgba(34,211,238,0.12),transparent_70%),linear-gradient(160deg,#111116,#0A0A0D);box-shadow:0_28px_60px_rgba(0,0,0,0.62)}
.fx-bg__card.is-live{transition:transform_0.1s_linear}
.fx-bg__plate--title{transform:translate3d(calc(-14px_*_(1_-_var(--reg,0))),calc(9px_*_(1_-_var(--reg,0))),44px)}
.fx-bg__plate--copy{transform:translate3d(calc(16px_*_(1_-_var(--reg,0))),calc(-6px_*_(1_-_var(--reg,0))),22px)}
.fx-bg__plate--chip{transform:translate3d(calc(11px_*_(1_-_var(--reg,0))),calc(-8px_*_(1_-_var(--reg,0))),34px)}
.fx-bg__plate--num{transform:translate3d(calc(-9px_*_(1_-_var(--reg,0))),calc(10px_*_(1_-_var(--reg,0))),52px)}
.fx-bg__rule{background:linear-gradient(90deg,rgba(34,211,238,0.7),rgba(244,244,245,0.1));transform:translate3d(calc(8px_*_(1_-_var(--reg,0))),0,62px)_rotate(calc(1.4deg_*_(1_-_var(--reg,0))));transform-origin:0_50%}
.fx-bg__stage:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const card = root.querySelector('[data-card]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let ry = 0;
  let rx = 0;
  let try_ = 0;
  let trx = 0;
  let reg = 0;
  let regTarget = 0;
  let locked = false;
  let raf = 0;

  function paint() {
    card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
    card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    card.style.setProperty('--reg', reg.toFixed(3));
    const misreg = Math.round((1 - reg) * 14);
    read.textContent = 'MISREG ' + misreg + ' PX' + (locked ? ' · LOCKED' : '');
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    try_ = nx * 26;
    trx = -ny * 20;
    regTarget = 1;
    card.classList.add('is-live');
  }, { signal });
  stage.addEventListener('pointerleave', () => {
    try_ = 0;
    trx = 0;
    card.classList.remove('is-live');
    if (!locked) regTarget = 0;
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    const stepSize = event.shiftKey ? 10 : 4;
    let used = true;
    if (event.key === 'ArrowLeft') try_ -= stepSize;
    else if (event.key === 'ArrowRight') try_ += stepSize;
    else if (event.key === 'ArrowUp') trx -= stepSize;
    else if (event.key === 'ArrowDown') trx += stepSize;
    else if (event.key === 'Enter' || event.key === ' ') {
      locked = !locked;
      regTarget = locked ? 1 : 0;
    } else if (event.key === 'Escape') {
      locked = false;
      regTarget = 0;
    } else used = false;
    if (!used) return;
    event.preventDefault();
    try_ = Math.max(-22, Math.min(22, try_));
    trx = Math.max(-18, Math.min(18, trx));
    card.classList.remove('is-live');
  }, { signal });

  function tick() {
    ry += (try_ - ry) * 0.14;
    rx += (trx - rx) * 0.14;
    reg += (regTarget - reg) * 0.12;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  if (reduce) {
    ry = try_;
    rx = trx;
    reg = regTarget;
  }
  paint();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bg',
  componentName: 'BrokenGridTiltCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;

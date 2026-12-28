import { define } from '../_kit.js';

/* 19 — Blot ink toggle
   A switch whose knob is a blob of liquid ink. An SVG goo filter
   (Gaussian blur + alpha contrast) welds the knob, a trailing droplet and
   a neck blob into one flowing shape as the switch flips. Off is dry slate
   ink, on floods the track with cyan. role="switch" with aria-checked. */

export const meta = {
  slug: 'blot-ink-toggle',
  name: 'Blot ink toggle',
  group: 'Surface & Signature Controls',
  blurb: 'A gooey SVG-filtered ink switch. The knob is a blob of ink that stretches a neck and drags a trailing droplet behind it, welded into one liquid shape by a blur-and-alpha-contrast filter; off sits as dry slate ink, on floods the track cyan. A real role="switch" button with aria-checked.',
  hint: 'click the switch or press Space / Enter to flood the ink'
};

const html = `
<div class="fx-blt__inner" data-root>
  <svg class="fx-blt__defs" width="0" height="0" aria-hidden="true" focusable="false">
    <defs>
      <filter id="fx-blt-goo" x="-40%" y="-80%" width="180%" height="260%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -11" result="goo" />
      </filter>
    </defs>
  </svg>

  <div class="fx-blt__hud">
    <span class="fx-blt__tag"><i aria-hidden="true"></i>BLOT · INK TOGGLE</span>
    <span class="fx-blt__read" data-read>STATE DRY · FLIPS 0</span>
  </div>

  <div class="fx-blt__center">
    <p class="fx-blt__eyebrow">INK FLOOD</p>
    <p class="fx-blt__title" data-title>Dry ink</p>

    <button class="fx-blt__switch" type="button" role="switch" aria-checked="false" aria-label="Ink flood" data-switch>
      <span class="fx-blt__track" aria-hidden="true"></span>
      <span class="fx-blt__goo" aria-hidden="true">
        <span class="fx-blt__tail" data-tail></span>
        <span class="fx-blt__knob" data-knob></span>
      </span>
      <span class="fx-blt__drop" aria-hidden="true"></span>
    </button>

    <p class="fx-blt__state" data-state>Dry · crisp edges, no bleed</p>
    <div class="fx-blt__swatches" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  </div>

  <p class="fx-blt__hint">SVG GOO = GAUSSIAN BLUR 7 + ALPHA MATRIX 22 / −11 · NECK DROPLET STRETCHES 520 MS</p>
</div>
`;

const css = `
.fx-blt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-blt,.fx-blt *,.fx-blt *::before,.fx-blt *::after{box-sizing:border-box}
.fx-blt__inner{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;background:radial-gradient(80% 70% at 50% 34%,#111A24 0%,#080B10 58%,#050608 100%);--ink:#64748B;--travel:0px}
.fx-blt__inner.is-on{--ink:#22D3EE}
.fx-blt__inner.is-moving{--ink:#38BDF8}
.fx-blt__inner.is-on.is-moving{--ink:#F59E0B}
.fx-blt__defs{position:absolute;width:0;height:0;overflow:hidden}
.fx-blt__hud{position:absolute;left:14px;right:14px;top:13px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-blt__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.34);background:rgba(8,9,12,.66);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-blt__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-blt__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-blt__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;padding:48px 18px 32px}
.fx-blt__eyebrow{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.24em;color:#F59E0B}
.fx-blt__title{margin:0 0 6px;font-size:clamp(28px,6.2cqw,42px);font-weight:700;letter-spacing:-.055em;line-height:1;color:#F4F4F1}
.fx-blt__switch{appearance:none;position:relative;display:block;width:min(64%,214px);height:68px;padding:0;border:0;border-radius:999px;background:transparent;cursor:pointer;outline:none;touch-action:manipulation}
.fx-blt__track{position:absolute;left:0;right:0;top:7px;bottom:7px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:linear-gradient(180deg,#1B2230,#0C1017);box-shadow:inset 0 3px 9px rgba(0,0,0,.7),inset 0 -1px 0 rgba(255,255,255,.06);transition:border-color .35s,background .35s}
.fx-blt__inner.is-on .fx-blt__track{border-color:rgba(34,211,238,.5);background:linear-gradient(180deg,#0E2C38,#08161D);box-shadow:inset 0 3px 9px rgba(0,0,0,.6),0 0 24px rgba(34,211,238,.18)}
.fx-blt__goo{position:absolute;left:0;top:0;right:0;bottom:0;filter:url(#fx-blt-goo);pointer-events:none}
.fx-blt__knob,.fx-blt__tail{position:absolute;left:12px;top:12px;width:44px;height:44px;border-radius:50%;background:var(--ink);transition:background .35s}
.fx-blt__knob{transform:translate3d(0,0,0);transition:transform .62s cubic-bezier(.34,1.56,.64,1),background .35s;will-change:transform}
.fx-blt__tail{width:26px;height:26px;left:21px;top:21px;transform:translate3d(0,0,0) scale(.55);opacity:.92;transition:transform .62s cubic-bezier(.34,1.56,.64,1),background .35s}
.fx-blt__inner.is-on .fx-blt__knob{transform:translate3d(var(--travel),0,0)}
.fx-blt__inner.is-on .fx-blt__tail{transform:translate3d(var(--travel),0,0) scale(.55)}
.fx-blt__inner.is-moving .fx-blt__tail{animation:fx-blt-tail .56s cubic-bezier(.3,1.3,.5,1)}
@keyframes fx-blt-tail{
  0%{transform:translate3d(var(--from,0px),0,0) scale(.75)}
  34%{transform:translate3d(calc(var(--from,0px) + (var(--travel) - var(--from,0px)) * .18),0,0) scale(1.06)}
  100%{transform:translate3d(var(--travel),0,0) scale(.55)}
}
.fx-blt__drop{position:absolute;right:20px;top:24px;width:20px;height:20px;border-radius:50%;background:var(--ink);opacity:0;transform:scale(.3);pointer-events:none}
.fx-blt__inner.is-on .fx-blt__drop{opacity:.32;transform:scale(1);transition:opacity .5s .12s,transform .6s cubic-bezier(.34,1.56,.64,1) .1s,background .35s}
.fx-blt__switch:active .fx-blt__knob{filter:brightness(1.08)}
.fx-blt__switch:focus-visible{outline:2px solid #22D3EE;outline-offset:6px;border-radius:999px}
@media (hover:hover){
  .fx-blt__switch:hover .fx-blt__track{border-color:rgba(34,211,238,.55)}
}
.fx-blt__state{margin:2px 0 0;font-size:12.5px;color:#A9B1BF;text-wrap:pretty;text-align:center}
.fx-blt__swatches{display:flex;gap:6px;margin-top:4px}
.fx-blt__swatches i{display:block;width:26px;height:8px;border-radius:999px;background:rgba(244,244,241,.14);transition:background .4s,transform .4s cubic-bezier(.2,1.5,.4,1)}
.fx-blt__swatches i:nth-child(1){background:rgba(244,244,241,.5)}
.fx-blt__inner.is-on .fx-blt__swatches i{background:rgba(34,211,238,.86);transform:scaleY(1.4)}
.fx-blt__inner.is-on .fx-blt__swatches i:nth-child(2){background:rgba(244,244,241,.5);transform:none}
.fx-blt__inner.is-on .fx-blt__swatches i:nth-child(3){background:rgba(245,158,11,.86)}
.fx-blt__hint{position:absolute;left:0;right:0;bottom:13px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.4px;letter-spacing:.12em;color:rgba(155,163,180,.6);pointer-events:none}
@container (max-width:440px){
  .fx-blt__hint,.fx-blt__read{display:none}
  .fx-blt__switch{width:min(74%,200px)}
}
@media (prefers-reduced-motion:reduce){
  .fx-blt__knob,.fx-blt__tail,.fx-blt__track,.fx-blt__knob,.fx-blt__tail,.fx-blt__swatches i,.fx-blt__state,.fx-blt__drop{transition:none !important}
  .fx-blt__inner.is-moving .fx-blt__tail{animation:none !important}
}
`;

const twHtml = `
<div class="fx-blt__inner absolute inset-0 grid place-items-center overflow-hidden" data-root>
  <svg class="fx-blt__defs absolute size-0 overflow-hidden" width="0" height="0" aria-hidden="true" focusable="false">
    <defs>
      <filter id="fx-blt-goo" x="-40%" y="-80%" width="180%" height="260%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -11" result="goo" />
      </filter>
    </defs>
  </svg>

  <div class="fx-blt__hud pointer-events-none absolute inset-x-3.5 top-3 z-[6] flex items-center justify-between gap-2">
    <span class="fx-blt__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>BLOT · INK TOGGLE</span>
    <span class="fx-blt__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>STATE DRY · FLIPS 0</span>
  </div>

  <div class="fx-blt__center relative z-[3] flex w-full flex-col items-center gap-3">
    <p class="fx-blt__eyebrow m-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.24em]">INK FLOOD</p>
    <p class="fx-blt__title m-0 mb-1.5 font-bold" data-title>Dry ink</p>

    <button class="fx-blt__switch relative block h-[68px] w-[min(64%,214px)] cursor-pointer touch-manipulation rounded-full p-0" type="button" role="switch" aria-checked="false" aria-label="Ink flood" data-switch>
      <span class="fx-blt__track absolute inset-x-0 bottom-[7px] top-[7px] rounded-full" aria-hidden="true"></span>
      <span class="fx-blt__goo pointer-events-none absolute inset-0" aria-hidden="true">
        <span class="fx-blt__tail absolute left-[21px] top-[21px] size-[26px] rounded-full" data-tail></span>
        <span class="fx-blt__knob absolute left-3 top-3 size-11 rounded-full" data-knob></span>
      </span>
      <span class="fx-blt__drop pointer-events-none absolute right-5 top-6 size-5 rounded-full" aria-hidden="true"></span>
    </button>

    <p class="fx-blt__state m-0 mt-0.5 text-center" data-state>Dry · crisp edges, no bleed</p>
    <div class="fx-blt__swatches mt-1 flex gap-1.5" aria-hidden="true"><i class="block h-2 w-[26px] rounded-full"></i><i class="block h-2 w-[26px] rounded-full"></i><i class="block h-2 w-[26px] rounded-full"></i><i class="block h-2 w-[26px] rounded-full"></i></div>
  </div>

  <p class="fx-blt__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.4px] tracking-[0.12em]">SVG GOO = GAUSSIAN BLUR 7 + ALPHA MATRIX 22 / −11 · NECK DROPLET STRETCHES 520 MS</p>
</div>
`;

const twCss = css;

function setup(root) {
  const inner = root.querySelector('.fx-blt__inner');
  const sw = root.querySelector('[data-switch]');
  const titleEl = root.querySelector('[data-title]');
  const stateEl = root.querySelector('[data-state]');
  const readEl = root.querySelector('[data-read]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  let on = false, flips = 0, movingTimer = 0, ro = null, alive = true;

  function measure() {
    const w = sw.clientWidth;
    const travel = Math.max(0, w - 44 - 24);
    inner.style.setProperty('--travel', travel.toFixed(1) + 'px');
  }

  function paint() {
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    inner.classList.toggle('is-on', on);
    titleEl.textContent = on ? 'Wet ink' : 'Dry ink';
    stateEl.textContent = on ? 'Wet · flooding the track, edges bleed' : 'Dry · crisp edges, no bleed';
    readEl.textContent = 'STATE ' + (on ? 'WET' : 'DRY') + ' · FLIPS ' + flips;
  }

  function toggle() {
    const from = on ? '1' : '0';
    on = !on;
    flips += 1;
    inner.style.setProperty('--from', from === '0' ? '0px' : 'var(--travel)');
    paint();
    inner.classList.remove('is-moving');
    void inner.offsetWidth;
    inner.classList.add('is-moving');
    window.clearTimeout(movingTimer);
    movingTimer = window.setTimeout(function () { inner.classList.remove('is-moving'); }, 620);
  }

  sw.addEventListener('click', toggle);

  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(sw); }
  else window.addEventListener('resize', measure);

  measure();
  paint();

  return function () {
    alive = false;
    window.clearTimeout(movingTimer);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    sw.removeEventListener('click', toggle);
    void alive; void reduce;
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-blt',
  componentName: 'BlotInkToggle'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 10 — Liquid fill
   A circular vessel whose level rises and falls from a live 0–100% scrubber.
   Two offset SVG wave layers drift in opposite directions across the surface,
   so the liquid reads as moving even while the level holds still. */

export const meta = {
  slug: 'liquid-fill',
  name: 'Liquid fill gauge',
  family: 'Surfaces, Shapes & Fluid',
  use: 'Storage & capacity meter with live scrubber',
  pairing: 'Storage quota, tank level, battery-like tanks or a campaign goal — drag the scrubber to see every level from empty to full in motion.',
  blurb: 'A round vessel filled with two drifting SVG waves. Drag the fill-level slider from 0% to 100% and the surface rises with the readout and ARIA value in step.',
  hint: 'drag the fill-level slider 0–100%',
  keyboard: 'Tab to the slider; Arrow keys step 1%, Home / End jump to 0% and 100%. The vessel exposes role="progressbar" and aria-valuenow; the visible readout is aria-live="polite".',
  recipe: 'Set the level from your own data with root.style.setProperty("--level", v + "%") and call the same paint logic; the wave speed lives on fx-liquid-wave (2.4s) and fx-liquid-wave-b (3.2s).',
  aria: 'role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow + aria-valuetext "42 percent" on the vessel, aria-live="polite" percent readout, labelled range slider.'
};

const html = `
<div class="fx-liquid__fig" data-root>
  <div class="fx-liquid__wrap">
    <div class="fx-liquid__vessel" role="progressbar" aria-label="Fill level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42" aria-valuetext="42 percent" data-vessel>
      <div class="fx-liquid__fill" data-fill aria-hidden="true">
        <svg class="fx-liquid__wave fx-liquid__wave--a" viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 12 Q 25 0 50 12 T 100 12 T 150 12 T 200 12 V 26 H 0 Z"/>
        </svg>
        <svg class="fx-liquid__wave fx-liquid__wave--b" viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 12 Q 25 24 50 12 T 100 12 T 150 12 T 200 12 V 26 H 0 Z"/>
        </svg>
      </div>
      <span class="fx-liquid__shine" aria-hidden="true"></span>
    </div>
    <span class="fx-liquid__ring" aria-hidden="true"></span>
    <span class="fx-liquid__read" data-read aria-live="polite">42%</span>
  </div>
  <label class="fx-liquid__ctrl">
    <span class="fx-liquid__lab">Fill level</span>
    <input class="fx-liquid__range" data-range type="range" min="0" max="100" step="1" value="42" aria-label="Fill level percentage" />
  </label>
</div>
`;

const css = `
.fx-liquid{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-liquid,.fx-liquid *,.fx-liquid *::before,.fx-liquid *::after{box-sizing:border-box}
.fx-liquid__fig{position:absolute;left:50%;top:50%;width:238px;height:268px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-liquid__wrap{position:relative;width:170px;height:170px;flex:none}
.fx-liquid__vessel{position:absolute;inset:0;border-radius:50%;background:#0C1117;box-shadow:inset 0 0 0 2px #2B3542,inset 0 10px 24px rgba(4,8,12,.7);overflow:hidden}
.fx-liquid__fill{position:absolute;left:0;right:0;bottom:0;height:var(--level,42%);background:linear-gradient(180deg,rgba(52,211,153,.86) 0%,rgba(34,211,238,.8) 46%,rgba(14,116,144,.92) 100%);transition:height .16s cubic-bezier(.3,.7,.3,1)}
.fx-liquid__wave{position:absolute;left:0;top:-19px;width:200%;height:22px;display:block;pointer-events:none}
.fx-liquid__wave--a{fill:rgba(110,231,183,.9);animation:fx-liquid-wave 2.4s linear infinite;animation-duration:calc(2.4s * var(--fx-dur,1));will-change:transform}
.fx-liquid__wave--b{top:-16px;fill:rgba(34,211,238,.62);animation:fx-liquid-wave 3.2s linear infinite reverse;animation-duration:calc(3.2s * var(--fx-dur,1));will-change:transform}
.fx-liquid__shine{position:absolute;inset:0;border-radius:50%;background:linear-gradient(155deg,rgba(255,255,255,.14) 0%,rgba(255,255,255,0) 34%);pointer-events:none}
.fx-liquid__ring{position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 0 2px #313D4B,0 18px 34px rgba(3,6,9,.5);pointer-events:none}
.fx-liquid__read{position:absolute;inset:0;display:grid;place-items:center;font-family:'Commit Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:26px;font-weight:700;letter-spacing:-.02em;color:#F2FAFD;text-shadow:0 1px 12px rgba(4,14,20,.8);font-variant-numeric:tabular-nums;pointer-events:none}
.fx-liquid__ctrl{display:flex;flex-direction:column;gap:2px;width:100%;cursor:pointer}
.fx-liquid__lab{font-size:11.5px;font-weight:550;color:#94A3B8;letter-spacing:.01em}
.fx-liquid__range{-webkit-appearance:none;appearance:none;width:100%;height:32px;margin:0;padding:0;background:transparent;cursor:pointer;touch-action:manipulation;border-radius:10px}
.fx-liquid__range:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
.fx-liquid__range::-webkit-slider-runnable-track{height:6px;border-radius:999px;background:linear-gradient(90deg,#22D3EE var(--level,42%),#232C37 var(--level,42%))}
.fx-liquid__range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:22px;height:22px;margin-top:-8px;border-radius:50%;background:#E9FAFE;border:3px solid #22D3EE;box-shadow:0 2px 8px rgba(2,6,9,.5)}
.fx-liquid__range::-moz-range-track{height:6px;border-radius:999px;background:#232C37}
.fx-liquid__range::-moz-range-progress{height:6px;border-radius:999px;background:#22D3EE}
.fx-liquid__range::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#E9FAFE;border:3px solid #22D3EE}
@keyframes fx-liquid-wave{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){
  .fx-liquid__wave{animation:none !important}
  .fx-liquid__fill{transition:none}
}
`;

const twHtml = `
<div class="fx-liquid__fig absolute left-1/2 top-1/2 flex h-[268px] w-[238px] flex-col items-center justify-center gap-3.5" data-root>
  <div class="fx-liquid__wrap relative block size-[170px] shrink-0">
    <div class="fx-liquid__vessel absolute inset-0 overflow-hidden rounded-full" role="progressbar" aria-label="Fill level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42" aria-valuetext="42 percent" data-vessel>
      <div class="fx-liquid__fill absolute bottom-0 left-0 right-0" data-fill aria-hidden="true">
        <svg class="fx-liquid__wave fx-liquid__wave--a absolute left-0 block h-[22px] w-[200%]" viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 12 Q 25 0 50 12 T 100 12 T 150 12 T 200 12 V 26 H 0 Z"/>
        </svg>
        <svg class="fx-liquid__wave fx-liquid__wave--b absolute left-0 block h-[22px] w-[200%]" viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 12 Q 25 24 50 12 T 100 12 T 150 12 T 200 12 V 26 H 0 Z"/>
        </svg>
      </div>
      <span class="fx-liquid__shine absolute inset-0 block rounded-full" aria-hidden="true"></span>
    </div>
    <span class="fx-liquid__ring absolute inset-0 block rounded-full" aria-hidden="true"></span>
    <span class="fx-liquid__read absolute inset-0 grid place-items-center font-mono text-[26px] font-bold" data-read aria-live="polite">42%</span>
  </div>
  <label class="fx-liquid__ctrl flex w-full cursor-pointer flex-col gap-0.5">
    <span class="fx-liquid__lab text-[11.5px] font-medium text-slate-400">Fill level</span>
    <input class="fx-liquid__range h-8 w-full cursor-pointer" data-range type="range" min="0" max="100" step="1" value="42" aria-label="Fill level percentage" />
  </label>
</div>
`;

const twCss = css;

function setup(root) {
  var range = root.querySelector('[data-range]');
  var vessel = root.querySelector('[data-vessel]');
  var read = root.querySelector('[data-read]');
  function paint() {
    var v = Math.max(0, Math.min(100, Number(range.value) || 0));
    root.style.setProperty('--level', v + '%');
    root.setAttribute('data-level', String(v));
    if (vessel) {
      vessel.setAttribute('aria-valuenow', String(v));
      vessel.setAttribute('aria-valuetext', v + ' percent');
    }
    if (read) read.textContent = v + '%';
  }
  range.addEventListener('input', paint);
  paint();
  return function () {
    range.removeEventListener('input', paint);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-liquid',
  componentName: 'LiquidFill'
});

export const mount = component.mount;
export const code = component.code;
export default component;

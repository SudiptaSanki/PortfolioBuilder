import { define } from '../_kit.js';

/* 17 — Percent bar
   A determinate horizontal progress bar with a live percentage readout and a
   smooth scrubber. Dragging the slider updates the fill width, the tabular
   percentage, the ARIA value and the complete state at 100%. */

export const meta = {
  slug: 'percent-bar',
  name: 'Percent bar',
  family: 'Precision Readouts & Determinate Progress',
  use: 'File upload & export progress with live value',
  pairing: 'Uploads, exports and multi-step tasks with a known total — drag the scrubber from 0% to 100% to preview every state including complete.',
  blurb: 'A determinate progress bar with a live percentage readout, a soft sheen on the fill and a scrubber that drives every value from 0% to 100%. The complete state turns mint.',
  hint: 'drag the scrubber 0–100% — 100% completes it',
  keyboard: 'Tab to the slider; Arrow keys step 1%, Home / End jump to 0% and 100%. The track exposes role="progressbar" with aria-valuenow / aria-valuetext; the readout is aria-live="polite".',
  recipe: 'Drive it from your own job: set the range input value and dispatch "input", or call root.style.setProperty("--p", v + "%") plus the ARIA updates; the complete state is root[data-complete="on"].',
  aria: 'role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow + aria-valuetext on the track, aria-live="polite" percentage readout, labelled range slider; root[data-complete="on|off"].'
};

const html = `
<div class="fx-pbar__fig" data-root>
  <div class="fx-pbar__row">
    <span class="fx-pbar__label">Uploading files</span>
    <span class="fx-pbar__read" data-read aria-live="polite">64%</span>
  </div>
  <div class="fx-pbar__track" role="progressbar" aria-label="Uploading files" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" aria-valuetext="64 percent" data-track>
    <span class="fx-pbar__fill" data-fill aria-hidden="true"></span>
  </div>
  <div class="fx-pbar__ticks" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="fx-pbar__state" data-state>In progress</div>
  <label class="fx-pbar__ctrl">
    <span class="fx-pbar__lab">Progress value</span>
    <input class="fx-pbar__range" data-range type="range" min="0" max="100" step="1" value="64" aria-label="Progress value percentage" />
  </label>
</div>
`;

const css = `
.fx-pbar{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-pbar,.fx-pbar *,.fx-pbar *::before,.fx-pbar *::after{box-sizing:border-box}
.fx-pbar__fig{position:absolute;left:50%;top:50%;width:292px;height:176px;display:flex;flex-direction:column;justify-content:center;gap:8px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-pbar__row{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-pbar__label{font-size:13px;font-weight:600;letter-spacing:-.01em;color:#DCE7F1}
.fx-pbar__read{font-family:'Commit Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:21px;font-weight:700;letter-spacing:-.02em;color:#22D3EE;font-variant-numeric:tabular-nums;transition:color .2s}
.fx-pbar__track{position:relative;height:12px;border-radius:999px;background:#1A212B;box-shadow:inset 0 0 0 1px #262E3A,inset 0 2px 3px rgba(3,6,9,.5);overflow:hidden}
.fx-pbar__fill{position:relative;display:block;height:100%;width:var(--p,64%);border-radius:999px;background:linear-gradient(90deg,#0891B2 0%,#22D3EE 28%,#34D399 52%,#22D3EE 78%,#0891B2 100%);background-size:220% 100%;background-position:0% 50%;animation:fx-pbar-flow 3.2s ease-in-out infinite alternate;animation-duration:calc(3.2s * var(--fx-dur,1));transition:width .18s cubic-bezier(.3,.7,.3,1);overflow:hidden}
.fx-pbar__fill::after{content:"";position:absolute;top:0;bottom:0;left:0;width:120%;background:linear-gradient(100deg,rgba(230,250,255,0) 30%,rgba(230,250,255,.5) 50%,rgba(230,250,255,0) 70%);transform:translateX(-100%);animation:fx-pbar-sheen 1.9s cubic-bezier(.4,0,.3,1) infinite;animation-duration:calc(1.9s * var(--fx-dur,1))}
.fx-pbar__ticks{display:flex;justify-content:space-between;padding:0 12%;margin-top:-4px}
.fx-pbar__ticks i{display:block;width:1px;height:5px;background:#2E3947}
.fx-pbar__state{min-height:16px;font-size:11.5px;color:#94A3B8;transition:color .2s}
.fx-pbar__ctrl{display:flex;flex-direction:column;gap:2px;width:100%;cursor:pointer;margin-top:2px}
.fx-pbar__lab{font-size:11.5px;font-weight:550;color:#94A3B8;letter-spacing:.01em}
.fx-pbar__range{-webkit-appearance:none;appearance:none;width:100%;height:32px;margin:0;padding:0;background:transparent;cursor:pointer;touch-action:manipulation;border-radius:10px}
.fx-pbar__range:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
.fx-pbar__range::-webkit-slider-runnable-track{height:6px;border-radius:999px;background:linear-gradient(90deg,#22D3EE var(--p,64%),#232C37 var(--p,64%))}
.fx-pbar__range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:22px;height:22px;margin-top:-8px;border-radius:50%;background:#E9FAFE;border:3px solid #22D3EE;box-shadow:0 2px 8px rgba(2,6,9,.5)}
.fx-pbar__range::-moz-range-track{height:6px;border-radius:999px;background:#232C37}
.fx-pbar__range::-moz-range-progress{height:6px;border-radius:999px;background:#22D3EE}
.fx-pbar__range::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#E9FAFE;border:3px solid #22D3EE}
.fx-pbar[data-complete="on"] .fx-pbar__fill{background:linear-gradient(90deg,#0E9F74 0%,#34D399 44%,#6EE7B7 68%,#34D399 88%,#0E9F74 100%);background-size:220% 100%}
.fx-pbar[data-complete="on"] .fx-pbar__read{color:#34D399}
.fx-pbar[data-complete="on"] .fx-pbar__state{color:#34D399;font-weight:600}
.fx-pbar[data-complete="on"] .fx-pbar__range::-webkit-slider-runnable-track{background:linear-gradient(90deg,#34D399 var(--p,100%),#232C37 var(--p,100%))}
@keyframes fx-pbar-sheen{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}
@keyframes fx-pbar-flow{0%{background-position:0% 50%}100%{background-position:100% 50%}}
@media (prefers-reduced-motion:reduce){
  .fx-pbar__fill{animation:none !important}
  .fx-pbar__fill::after{animation:none !important;display:none}
  .fx-pbar__fill,.fx-pbar__read,.fx-pbar__state{transition:none}
}
`;

const twHtml = `
<div class="fx-pbar__fig absolute left-1/2 top-1/2 flex h-[176px] w-[292px] flex-col justify-center gap-2" data-root>
  <div class="fx-pbar__row flex items-baseline justify-between gap-2.5">
    <span class="fx-pbar__label text-[13px] font-semibold">Uploading files</span>
    <span class="fx-pbar__read font-mono text-[21px] font-bold" data-read aria-live="polite">64%</span>
  </div>
  <div class="fx-pbar__track relative block h-3 overflow-hidden rounded-full" role="progressbar" aria-label="Uploading files" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" aria-valuetext="64 percent" data-track>
    <span class="fx-pbar__fill relative block h-full rounded-full" data-fill aria-hidden="true"></span>
  </div>
  <div class="fx-pbar__ticks flex justify-between px-[12%]" aria-hidden="true"><i class="block h-[5px] w-px"></i><i class="block h-[5px] w-px"></i><i class="block h-[5px] w-px"></i></div>
  <div class="fx-pbar__state min-h-4 text-[11.5px]" data-state>In progress</div>
  <label class="fx-pbar__ctrl mt-0.5 flex w-full cursor-pointer flex-col gap-0.5">
    <span class="fx-pbar__lab text-[11.5px] font-medium text-slate-400">Progress value</span>
    <input class="fx-pbar__range h-8 w-full cursor-pointer" data-range type="range" min="0" max="100" step="1" value="64" aria-label="Progress value percentage" />
  </label>
</div>
`;

const twCss = css;

function setup(root) {
  var range = root.querySelector('[data-range]');
  var track = root.querySelector('[data-track]');
  var read = root.querySelector('[data-read]');
  var state = root.querySelector('[data-state]');
  function paint() {
    var v = Math.max(0, Math.min(100, Number(range.value) || 0));
    root.style.setProperty('--p', v + '%');
    root.setAttribute('data-p', String(v));
    root.setAttribute('data-complete', v >= 100 ? 'on' : 'off');
    if (track) {
      track.setAttribute('aria-valuenow', String(v));
      track.setAttribute('aria-valuetext', v + ' percent');
    }
    if (read) read.textContent = v + '%';
    if (state) state.textContent = v >= 100 ? 'Complete' : v === 0 ? 'Not started' : 'In progress';
  }
  range.addEventListener('input', paint);
  paint();
  return function () {
    range.removeEventListener('input', paint);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pbar',
  componentName: 'PercentBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;

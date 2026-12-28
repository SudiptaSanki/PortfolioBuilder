import { define } from '../_kit.js';

/* 20 — Battery charge
   A tactile rounded battery shell with a terminal cap and five rising charge
   segments driven by a live 0–100% scrubber. The level shifts the whole
   readout through three colour states: amber below 25%, cyan to 69%, and
   mint emerald from 70% to a fully charged 100% with a soft glow. */

export const meta = {
  slug: 'battery-charge',
  name: 'Battery charge',
  family: 'Precision Readouts & Determinate Progress',
  use: 'Device battery & charging widget with live scrubber',
  pairing: 'A device, robot or vehicle charge widget: drag the charge-level slider from 0% to 100% and watch the segments rise through amber, cyan and mint.',
  blurb: 'A rounded battery shell with a terminal cap and five segments that fill as you drag the scrubber. Low charge glows amber, mid stays cyan, and full turns mint with a soft pulse.',
  hint: 'drag the charge slider — amber under 25%, mint from 70%',
  keyboard: 'Tab to the slider; Arrow keys step 1%, Home / End jump to 0% and 100%. The shell exposes role="progressbar" with aria-valuenow / aria-valuetext; the percent readout is aria-live="polite".',
  recipe: 'Drive it from your own sensor: set the range input value and dispatch "input", or set root[data-level="low|mid|full"] and root[data-full="on|off"] yourself; the five segments toggle .is-on and .is-next.',
  aria: 'role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow + aria-valuetext on the shell, aria-live="polite" percent readout, labelled range slider; root[data-level="low|mid|full"] and root[data-full="on|off"].'
};

const html = `
<div class="fx-battery__fig" data-root>
  <div class="fx-battery__body">
    <div class="fx-battery__shell" role="progressbar" aria-label="Battery charge" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62" aria-valuetext="62 percent, charging" data-shell>
      <span class="fx-battery__seg" data-seg aria-hidden="true"></span>
      <span class="fx-battery__seg" data-seg aria-hidden="true"></span>
      <span class="fx-battery__seg" data-seg aria-hidden="true"></span>
      <span class="fx-battery__seg" data-seg aria-hidden="true"></span>
      <span class="fx-battery__seg" data-seg aria-hidden="true"></span>
    </div>
    <span class="fx-battery__cap" aria-hidden="true"></span>
  </div>
  <div class="fx-battery__meta">
    <span class="fx-battery__pct" data-read aria-live="polite">62%</span>
    <span class="fx-battery__state" data-state>Charging</span>
  </div>
  <label class="fx-battery__ctrl">
    <span class="fx-battery__lab">Charge level</span>
    <input class="fx-battery__range" data-range type="range" min="0" max="100" step="1" value="62" aria-label="Charge level percentage" />
  </label>
</div>
`;

const css = `
.fx-battery{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;--seg:#22D3EE;--seg-glow:rgba(34,211,238,.42)}
.fx-battery,.fx-battery *,.fx-battery *::before,.fx-battery *::after{box-sizing:border-box}
.fx-battery[data-level="low"]{--seg:#F59E0B;--seg-glow:rgba(245,158,11,.42)}
.fx-battery[data-level="mid"]{--seg:#22D3EE;--seg-glow:rgba(34,211,238,.42)}
.fx-battery[data-level="full"]{--seg:#34D399;--seg-glow:rgba(52,211,153,.48)}
.fx-battery__fig{position:absolute;left:50%;top:50%;width:258px;height:262px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-battery__body{display:flex;align-items:center;flex:none}
.fx-battery__shell{position:relative;display:flex;gap:6px;width:160px;height:84px;padding:9px;border-radius:20px;border:2.5px solid #3C4A59;background:#11171E;box-shadow:inset 0 6px 14px rgba(3,6,9,.65),0 14px 26px rgba(3,6,9,.4)}
.fx-battery__seg{display:block;flex:1;border-radius:6px;background:#212A35;transition:background .26s ease,box-shadow .26s ease,opacity .26s ease}
.fx-battery__seg.is-on{background:var(--seg);box-shadow:0 0 14px var(--seg-glow)}
.fx-battery__seg.is-next{background:var(--seg);opacity:.22;animation:fx-battery-rise 1.25s ease-in-out infinite;animation-duration:calc(1.25s * var(--fx-dur,1))}
.fx-battery__cap{display:block;width:10px;height:32px;margin-left:4px;border-radius:0 6px 6px 0;background:#3C4A59;transition:background .26s ease,box-shadow .26s ease}
.fx-battery__meta{display:flex;align-items:baseline;gap:10px}
.fx-battery__pct{font-family:'Commit Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:36px;font-weight:700;letter-spacing:-.03em;line-height:1;color:var(--seg);font-variant-numeric:tabular-nums;transition:color .26s ease}
.fx-battery__state{font-size:12px;font-weight:550;color:#94A3B8}
.fx-battery[data-full="on"] .fx-battery__shell{animation:fx-battery-glow 1.8s ease-in-out infinite;animation-duration:calc(1.8s * var(--fx-dur,1))}
.fx-battery[data-full="on"] .fx-battery__cap{background:var(--seg);box-shadow:0 0 12px var(--seg-glow)}
.fx-battery__ctrl{display:flex;flex-direction:column;gap:2px;width:100%;cursor:pointer}
.fx-battery__lab{font-size:11.5px;font-weight:550;color:#94A3B8;letter-spacing:.01em}
.fx-battery__range{-webkit-appearance:none;appearance:none;width:100%;height:32px;margin:0;padding:0;background:transparent;cursor:pointer;touch-action:manipulation;border-radius:10px}
.fx-battery__range:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
.fx-battery__range::-webkit-slider-runnable-track{height:6px;border-radius:999px;background:linear-gradient(90deg,var(--seg) var(--charge,62%),#232C37 var(--charge,62%))}
.fx-battery__range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:22px;height:22px;margin-top:-8px;border-radius:50%;background:#E9FAFE;border:3px solid var(--seg);box-shadow:0 2px 8px rgba(2,6,9,.5)}
.fx-battery__range::-moz-range-track{height:6px;border-radius:999px;background:#232C37}
.fx-battery__range::-moz-range-progress{height:6px;border-radius:999px;background:var(--seg)}
.fx-battery__range::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#E9FAFE;border:3px solid var(--seg)}
@keyframes fx-battery-rise{0%,100%{opacity:.16}50%{opacity:.6}}
@keyframes fx-battery-glow{0%,100%{box-shadow:inset 0 6px 14px rgba(3,6,9,.65),0 14px 26px rgba(3,6,9,.4),0 0 0 rgba(52,211,153,0)}50%{box-shadow:inset 0 6px 14px rgba(3,6,9,.65),0 14px 26px rgba(3,6,9,.4),0 0 26px rgba(52,211,153,.35)}}
@media (prefers-reduced-motion:reduce){
  .fx-battery__seg,.fx-battery__pct,.fx-battery__cap{transition:none}
  .fx-battery__seg.is-next{animation:none !important;opacity:.5}
  .fx-battery[data-full="on"] .fx-battery__shell{animation:none !important}
}
`;

const twHtml = `
<div class="fx-battery__fig absolute left-1/2 top-1/2 flex h-[262px] w-[258px] flex-col items-center justify-center gap-3.5" data-root>
  <div class="fx-battery__body flex items-center">
    <div class="fx-battery__shell relative flex h-[84px] w-[160px] gap-1.5 rounded-[20px] border-[2.5px] p-2.5" role="progressbar" aria-label="Battery charge" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62" aria-valuetext="62 percent, charging" data-shell>
      <span class="fx-battery__seg block flex-1 rounded-md" data-seg aria-hidden="true"></span>
      <span class="fx-battery__seg block flex-1 rounded-md" data-seg aria-hidden="true"></span>
      <span class="fx-battery__seg block flex-1 rounded-md" data-seg aria-hidden="true"></span>
      <span class="fx-battery__seg block flex-1 rounded-md" data-seg aria-hidden="true"></span>
      <span class="fx-battery__seg block flex-1 rounded-md" data-seg aria-hidden="true"></span>
    </div>
    <span class="fx-battery__cap ml-1 block h-8 w-2.5 rounded-r-md" aria-hidden="true"></span>
  </div>
  <div class="fx-battery__meta flex items-baseline gap-2.5">
    <span class="fx-battery__pct font-mono text-4xl font-bold leading-none" data-read aria-live="polite">62%</span>
    <span class="fx-battery__state text-xs font-medium text-slate-400" data-state>Charging</span>
  </div>
  <label class="fx-battery__ctrl flex w-full cursor-pointer flex-col gap-0.5">
    <span class="fx-battery__lab text-[11.5px] font-medium text-slate-400">Charge level</span>
    <input class="fx-battery__range h-8 w-full cursor-pointer" data-range type="range" min="0" max="100" step="1" value="62" aria-label="Charge level percentage" />
  </label>
</div>
`;

const twCss = css;

function setup(root) {
  var range = root.querySelector('[data-range]');
  var shell = root.querySelector('[data-shell]');
  var pct = root.querySelector('[data-read]');
  var state = root.querySelector('[data-state]');
  var segs = Array.prototype.slice.call(root.querySelectorAll('[data-seg]'));
  function paint() {
    var v = Math.max(0, Math.min(100, Number(range.value) || 0));
    var lit = v >= 100 ? 5 : Math.floor(v / 20);
    var level = v < 25 ? 'low' : v < 70 ? 'mid' : 'full';
    var note = level === 'full' ? 'fully charged' : level === 'low' ? 'low charge' : 'charging';
    root.style.setProperty('--charge', v + '%');
    root.setAttribute('data-level', level);
    root.setAttribute('data-full', v >= 100 ? 'on' : 'off');
    root.setAttribute('data-value', String(v));
    if (shell) {
      shell.setAttribute('aria-valuenow', String(v));
      shell.setAttribute('aria-valuetext', v + ' percent, ' + note);
    }
    if (pct) pct.textContent = v + '%';
    if (state) state.textContent = level === 'full' ? 'Fully charged' : level === 'low' ? 'Low charge' : 'Charging';
    segs.forEach(function (seg, i) {
      seg.classList.toggle('is-on', i < lit);
      seg.classList.toggle('is-next', i === lit && v < 100);
    });
  }
  range.addEventListener('input', paint);
  paint();
  return function () {
    range.removeEventListener('input', paint);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-battery',
  componentName: 'BatteryCharge'
});

export const mount = component.mount;
export const code = component.code;
export default component;

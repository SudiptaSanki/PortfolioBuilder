import { define } from '../_kit.js';

/* 14 — Range slider
   Two thumbs on one track with a live bubble, tick marks, pointer
   drag and arrow keys. Neither thumb can cross the other. */

export const meta = {
  slug: 'range-slider',
  name: 'Range slider',
  group: 'Controls & Feedback',
  blurb: 'Two thumbs on a single track with a value bubble, ticks, pointer drag and arrow keys. The thumbs refuse to cross each other.',
  hint: 'drag the right thumb, then use the keys'
};

const html = `
<div class="gx-rs__stage" data-stage>
  <div class="gx-rs__bar">
    <span class="gx-rs__brand">BUDGET</span>
    <span class="gx-rs__read" data-read>$40 – $180</span>
  </div>

  <p class="gx-rs__label">Price band</p>

  <div class="gx-rs__track" data-track>
    <span class="gx-rs__rail" aria-hidden="true"></span>
    <span class="gx-rs__fill" data-fill aria-hidden="true"></span>
    <span class="gx-rs__ticks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
    <button class="gx-rs__thumb" type="button" role="slider" data-thumb="min" aria-label="Minimum price"
      aria-valuemin="0" aria-valuemax="240" aria-valuenow="40" aria-valuetext="$40">
      <span class="gx-rs__bubble" data-bubble="min">$40</span>
    </button>
    <button class="gx-rs__thumb" type="button" role="slider" data-thumb="max" aria-label="Maximum price"
      aria-valuemin="0" aria-valuemax="240" aria-valuenow="180" aria-valuetext="$180">
      <span class="gx-rs__bubble" data-bubble="max">$180</span>
    </button>
  </div>

  <div class="gx-rs__foot">
    <span class="gx-rs__cap">0</span>
    <span class="gx-rs__note" data-note>140 in range · 58% of the shelf</span>
    <span class="gx-rs__cap">240</span>
  </div>
</div>
`;

const css = `
.gx-rs{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-rs *,.gx-rs *::before,.gx-rs *::after{box-sizing:border-box}
.gx-rs__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-rs__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-rs__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-rs__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#35E0D0}
.gx-rs__label{margin:26px 0 0;padding:0 14px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.14em;text-transform:uppercase;color:#5C6B7C}
.gx-rs__track{position:relative;height:22px;margin:44px 22px 0}
.gx-rs__rail{position:absolute;left:0;right:0;top:9px;height:3px;background:#232C36;border-radius:2px}
.gx-rs__fill{position:absolute;top:9px;height:3px;background:#35E0D0;border-radius:2px;left:16.67%;right:25%}
.gx-rs__ticks{position:absolute;left:0;right:0;top:16px;display:flex;justify-content:space-between}
.gx-rs__ticks i{width:1px;height:5px;background:rgba(226,238,250,.22)}
.gx-rs__thumb{position:absolute;top:1px;width:19px;height:19px;margin-left:-9.5px;padding:0;border-radius:50%;
  border:2px solid #35E0D0;background:#0B0E12;cursor:grab;left:16.67%;z-index:2;
  transition:box-shadow .2s,transform .2s;touch-action:none}
.gx-rs__thumb:hover{box-shadow:0 0 0 4px rgba(53,224,208,.14)}
.gx-rs__thumb:active{cursor:grabbing;transform:scale(1.08)}
.gx-rs__thumb:focus-visible{outline:none;box-shadow:0 0 0 4px rgba(53,224,208,.3)}
.gx-rs__thumb[data-thumb="max"]{left:75%}
.gx-rs__bubble{position:absolute;left:50%;bottom:calc(100% + 8px);transform:translateX(-50%);
  padding:2px 6px;background:#E9EFF6;color:#0B0E12;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;border-radius:2px;white-space:nowrap;opacity:0;transition:opacity .18s;pointer-events:none}
.gx-rs__thumb:hover .gx-rs__bubble,.gx-rs__thumb:focus-visible .gx-rs__bubble,.gx-rs__thumb.is-drag .gx-rs__bubble{opacity:1}
.gx-rs__foot{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;margin-top:auto}
.gx-rs__cap{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;color:#5C6B7C}
.gx-rs__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.06em;color:#8593A3}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">BUDGET</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#35E0D0]" data-read>$40 – $180</span>
  </div>
  <p class="mb-0 mt-6 px-3.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[#5C6B7C]">Price band</p>
  <div class="relative mx-[22px] mt-11 h-[22px]" data-track>
    <span class="gx-rs__rail absolute inset-x-0 top-[9px] h-[3px] rounded-sm bg-[#232C36]" aria-hidden="true"></span>
    <span class="gx-rs__fill absolute top-[9px] h-[3px] rounded-sm bg-[#35E0D0]" data-fill aria-hidden="true"></span>
    <span class="absolute inset-x-0 top-4 flex justify-between" aria-hidden="true"><i class="h-[5px] w-px bg-[rgba(226,238,250,0.22)]"></i><i class="h-[5px] w-px bg-[rgba(226,238,250,0.22)]"></i><i class="h-[5px] w-px bg-[rgba(226,238,250,0.22)]"></i><i class="h-[5px] w-px bg-[rgba(226,238,250,0.22)]"></i><i class="h-[5px] w-px bg-[rgba(226,238,250,0.22)]"></i></span>
    <button class="gx-rs__thumb absolute top-px z-[2] h-[19px] w-[19px] -translate-x-1/2 rounded-full border-2 border-[#35E0D0] bg-[#0B0E12]" type="button" role="slider" data-thumb="min" aria-label="Minimum price" aria-valuemin="0" aria-valuemax="240" aria-valuenow="40">
      <span class="gx-rs__bubble" data-bubble="min">$40</span>
    </button>
    <button class="gx-rs__thumb absolute top-px z-[2] h-[19px] w-[19px] -translate-x-1/2 rounded-full border-2 border-[#35E0D0] bg-[#0B0E12]" type="button" role="slider" data-thumb="max" aria-label="Maximum price" aria-valuemin="0" aria-valuemax="240" aria-valuenow="180">
      <span class="gx-rs__bubble" data-bubble="max">$180</span>
    </button>
  </div>
  <div class="mt-auto flex items-center justify-between px-3.5 py-3">
    <span class="font-mono text-[7.5px] text-[#5C6B7C]">0</span>
    <span class="font-mono text-[7.5px] tracking-[0.06em] text-[#8593A3]" data-note>140 in range · 58% of the shelf</span>
    <span class="font-mono text-[7.5px] text-[#5C6B7C]">240</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="range-slider"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-rs__bubble{position:absolute;left:50%;bottom:calc(100% + 8px);transform:translateX(-50%);white-space:nowrap;padding:2px 6px;border-radius:2px;background:#E9EFF6;color:#0B0E12;font-family:'Commit Mono',monospace;font-size:8px;opacity:0;transition:opacity .18s;pointer-events:none}
.gx-rs__thumb:hover .gx-rs__bubble,.gx-rs__thumb:focus-visible .gx-rs__bubble,.gx-rs__thumb.is-drag .gx-rs__bubble{opacity:1}
.gx-rs__thumb{left:16.67%;touch-action:none}
.gx-rs__thumb[data-thumb="max"]{left:75%}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const track = root.querySelector('[data-track]');
  const fill = root.querySelector('[data-fill]');
  const read = root.querySelector('[data-read]');
  const note = root.querySelector('[data-note]');
  const minThumb = root.querySelector('[data-thumb="min"]');
  const maxThumb = root.querySelector('[data-thumb="max"]');
  const ac = new AbortController();
  const signal = ac.signal;

  const MIN = 0;
  const MAX = 240;
  const STEP = 5;
  const state = { min: 40, max: 180 };
  let dragging = null;

  const pct = (value) => ((value - MIN) / (MAX - MIN)) * 100;
  const money = (value) => '$' + value;

  function paint() {
    const a = pct(state.min);
    const b = pct(state.max);
    minThumb.style.left = a + '%';
    maxThumb.style.left = b + '%';
    fill.style.left = a + '%';
    fill.style.right = (100 - b) + '%';
    minThumb.setAttribute('aria-valuenow', String(state.min));
    maxThumb.setAttribute('aria-valuenow', String(state.max));
    minThumb.setAttribute('aria-valuetext', money(state.min));
    maxThumb.setAttribute('aria-valuetext', money(state.max));
    root.querySelector('[data-bubble="min"]').textContent = money(state.min);
    root.querySelector('[data-bubble="max"]').textContent = money(state.max);
    read.textContent = money(state.min) + ' – ' + money(state.max);
    const width = state.max - state.min;
    note.textContent = width + ' in range · ' + Math.round((width / MAX) * 100) + '% of the shelf';
    stage.dataset.min = String(state.min);
    stage.dataset.max = String(state.max);
  }

  function setValue(which, value) {
    const rounded = Math.round(value / STEP) * STEP;
    if (which === 'min') state.min = Math.max(MIN, Math.min(state.max - STEP, rounded));
    else state.max = Math.min(MAX, Math.max(state.min + STEP, rounded));
    paint();
  }

  function valueFromEvent(event) {
    const rect = track.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    return MIN + ratio * (MAX - MIN);
  }

  [minThumb, maxThumb].forEach((thumb) => {
    const which = thumb.dataset.thumb;
    thumb.addEventListener('pointerdown', (event) => {
      dragging = which;
      thumb.classList.add('is-drag');
      setValue(which, valueFromEvent(event));
      if (thumb.setPointerCapture) {
        try { thumb.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
      }
    }, { signal });

    thumb.addEventListener('keydown', (event) => {
      const delta = event.key === 'ArrowRight' || event.key === 'ArrowUp' ? STEP
        : event.key === 'ArrowLeft' || event.key === 'ArrowDown' ? -STEP : 0;
      if (delta) {
        event.preventDefault();
        setValue(which, (which === 'min' ? state.min : state.max) + delta);
      } else if (event.key === 'Home') {
        event.preventDefault();
        setValue(which, MIN);
      } else if (event.key === 'End') {
        event.preventDefault();
        setValue(which, MAX);
      }
    }, { signal });
  });

  document.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    setValue(dragging, valueFromEvent(event));
  }, { signal });

  document.addEventListener('pointerup', () => {
    if (!dragging) return;
    minThumb.classList.remove('is-drag');
    maxThumb.classList.remove('is-drag');
    dragging = null;
  }, { signal });

  track.addEventListener('pointerdown', (event) => {
    if (event.target.closest('[data-thumb]')) return;
    const value = valueFromEvent(event);
    const which = Math.abs(value - state.min) < Math.abs(value - state.max) ? 'min' : 'max';
    setValue(which, value);
  }, { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-rs',
  componentName: 'RangeSlider'
});

export const mount = component.mount;
export const code = component.code;
export default component;

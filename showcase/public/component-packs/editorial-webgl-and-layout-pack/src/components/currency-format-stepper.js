import { define } from '../_kit.js';

/* 21 — Currency format stepper
   An amount that stays formatted while it is stepped: slider, press-and-
   hold buttons and quick chips all write to the same value, and the cap is
   published when you hit it. */

export const meta = {
  slug: 'currency-format-stepper',
  name: 'Currency format stepper',
  group: 'Forms, Inputs & Micro-Feedback',
  blurb: 'An amount that stays formatted while it is stepped. The slider, the press-and-hold buttons and the quick chips all write one value, and the readout names the amount and the cap.',
  hint: 'step or slide'
};

const html = `
<div class="gx-cfs__stage" data-stage>
  <div class="gx-cfs__meta"><span>CONTRIBUTE / 21</span><span data-read>AMOUNT $2,480.00</span></div>
  <p class="gx-cfs__label">Monthly pledge</p>
  <div class="gx-cfs__amount">
    <span class="gx-cfs__cur">$</span><span class="gx-cfs__whole" data-whole>2,480</span><span class="gx-cfs__cents">.00</span>
  </div>
  <p class="gx-cfs__sub" data-sub>Buttons of $100 · cap $10,000</p>
  <div class="gx-cfs__controls">
    <button class="gx-cfs__step" type="button" data-minus aria-label="Decrease by one hundred">&#8722;</button>
    <input class="gx-cfs__range" data-range type="range" min="0" max="10000" step="20" value="2480" aria-label="Pledge amount" />
    <button class="gx-cfs__step" type="button" data-plus aria-label="Increase by one hundred">+</button>
  </div>
  <div class="gx-cfs__chips">
    <button class="gx-cfs__chip" type="button" data-add="100">+100</button>
    <button class="gx-cfs__chip" type="button" data-add="1000">+1,000</button>
    <button class="gx-cfs__chip" type="button" data-add="2500">+2,500</button>
    <button class="gx-cfs__chip gx-cfs__chip--reset" type="button" data-reset>RESET</button>
  </div>
</div>
`;

const css = `
.gx-cfs{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:linear-gradient(170deg,#121110,#0E0E0E 60%);container-type:inline-size;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-cfs *,.gx-cfs *::before,.gx-cfs *::after{box-sizing:border-box}
.gx-cfs__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:20px 22px}
.gx-cfs__meta{position:absolute;top:13px;left:22px;right:22px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-cfs__meta [data-read]{color:#FF5C39;font-variant-numeric:tabular-nums}
.gx-cfs__label{margin:0 0 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.2em;
  text-transform:uppercase;color:#8A8B84}
.gx-cfs__amount{display:flex;align-items:baseline;gap:2px;font-variant-numeric:tabular-nums}
.gx-cfs__cur{font-size:clamp(20px,5.4cqi,30px);font-weight:400;color:#FF5C39;transform:translateY(-.18em)}
.gx-cfs__whole{font-size:clamp(40px,13cqi,78px);font-weight:500;line-height:.95;letter-spacing:-.055em}
.gx-cfs__cents{font-size:clamp(16px,4.6cqi,26px);color:#8A8B84;letter-spacing:-.02em}
.gx-cfs__sub{margin:6px 0 14px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#5D5E58}
.gx-cfs__controls{display:flex;align-items:center;gap:10px}
.gx-cfs__step{appearance:none;flex:none;width:30px;height:30px;border:1px solid rgba(242,239,233,.2);background:#141414;
  color:#F2EFE9;font-size:15px;line-height:1;cursor:pointer;transition:.2s;border-radius:2px}
.gx-cfs__step:hover{background:#F2EFE9;color:#0E0E0E;border-color:#F2EFE9}
.gx-cfs__step:active{transform:scale(.94)}
.gx-cfs__step:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-cfs__range{appearance:none;-webkit-appearance:none;flex:1;height:2px;background:rgba(242,239,233,.16);outline:none;cursor:pointer}
.gx-cfs__range::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:#FF5C39;
  border:2px solid #0E0E0E;box-shadow:0 0 0 1px rgba(255,92,57,.55),0 0 14px rgba(255,92,57,.45);cursor:grab}
.gx-cfs__range::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#FF5C39;border:2px solid #0E0E0E}
.gx-cfs__range:focus-visible{box-shadow:0 0 0 1px #FF5C39}
.gx-cfs__chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:14px}
.gx-cfs__chip{appearance:none;border:1px solid rgba(242,239,233,.16);background:transparent;color:#8A8B84;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;padding:5px 7px;min-height:26px;
  cursor:pointer;transition:.2s}
.gx-cfs__chip:hover{color:#F2EFE9;border-color:rgba(242,239,233,.4)}
.gx-cfs__chip:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-cfs__chip--reset{margin-left:auto;color:#FF5C39;border-color:rgba(255,92,57,.34)}
.gx-cfs__chip--reset:hover{background:#FF5C39;color:#1A0A06;border-color:#FF5C39}
@media (max-width:520px){.gx-cfs__stage{padding:18px 16px}.gx-cfs__meta{left:16px;right:16px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden bg-[#0E0E0E] px-5 py-5 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>CONTRIBUTE / 21</span><span class="tabular-nums text-[#FF5C39]" data-read>AMOUNT $2,480.00</span>
  </div>
  <p class="mb-1 mt-0 font-mono text-[8px] uppercase tracking-[0.2em] text-[#8A8B84]">Monthly pledge</p>
  <div class="flex items-baseline gap-0.5 tabular-nums">
    <span class="-translate-y-[0.18em] text-[clamp(20px,5.4cqi,30px)] text-[#FF5C39]">$</span>
    <span class="text-[clamp(40px,13cqi,78px)] font-medium leading-[0.95] tracking-[-0.055em]" data-whole>2,480</span>
    <span class="text-[clamp(16px,4.6cqi,26px)] tracking-[-0.02em] text-[#8A8B84]">.00</span>
  </div>
  <p class="mb-3.5 mt-1.5 font-mono text-[8px] tracking-[0.1em] text-[#5D5E58]" data-sub>Buttons of $100 · cap $10,000</p>
  <div class="flex items-center gap-2.5">
    <button class="h-[30px] w-[30px] flex-none rounded-sm border border-[rgba(242,239,233,0.2)] bg-[#141414] text-[15px] leading-none text-[#F2EFE9] transition hover:border-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-minus aria-label="Decrease by one hundred">&#8722;</button>
    <input class="h-0.5 flex-1 cursor-pointer appearance-none bg-[rgba(242,239,233,0.16)] accent-[#FF5C39] outline-none" data-range type="range" min="0" max="10000" step="20" value="2480" aria-label="Pledge amount" />
    <button class="h-[30px] w-[30px] flex-none rounded-sm border border-[rgba(242,239,233,0.2)] bg-[#141414] text-[15px] leading-none text-[#F2EFE9] transition hover:border-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-plus aria-label="Increase by one hundred">+</button>
  </div>
  <div class="mt-3.5 flex flex-wrap gap-1">
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.12em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-add="100">+100</button>
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.12em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-add="1000">+1,000</button>
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.12em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-add="2500">+2,500</button>
    <button class="ml-auto border border-[rgba(255,92,57,0.34)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.12em] text-[#FF5C39] transition hover:border-[#FF5C39] hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-reset>RESET</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="currency-format-stepper"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const range = root.querySelector('[data-range]');
  const whole = root.querySelector('[data-whole]');
  const read = root.querySelector('[data-read]');
  const sub = root.querySelector('[data-sub]');
  const plus = root.querySelector('[data-plus]');
  const minus = root.querySelector('[data-minus]');
  const reset = root.querySelector('[data-reset]');
  const adds = Array.from(root.querySelectorAll('[data-add]'));
  if (!range || !whole) return () => {};
  const ac = new AbortController();
  const max = 10000;
  let value = 2480;
  let holdTimer = 0;
  let holdInterval = 0;

  const format = (amount) => amount.toLocaleString('en-US');

  const paint = () => {
    range.value = String(value);
    whole.textContent = format(value);
    read.textContent = 'AMOUNT $' + format(value) + '.00';
    sub.textContent = value >= max ? 'CAP REACHED · $10,000 MAX' : value <= 0 ? 'MINIMUM · $0' : 'Buttons of $100 · cap $10,000';
    sub.style.color = value >= max ? '#FF5C39' : '';
    const ratio = value / max;
    range.style.background = 'linear-gradient(90deg,#FF5C39 ' + (ratio * 100).toFixed(1) + '%,rgba(242,239,233,.16) ' + (ratio * 100).toFixed(1) + '%)';
  };

  const set = (amount) => {
    value = Math.min(max, Math.max(0, Math.round(amount)));
    paint();
  };

  range.addEventListener('input', () => set(Number(range.value)), { signal: ac.signal });

  const startHold = (direction) => {
    set(value + direction * 100);
    holdTimer = setTimeout(() => {
      holdInterval = setInterval(() => set(value + direction * 100), 90);
      plus.classList.add('is-held');
    }, 360);
  };
  const stopHold = () => {
    clearTimeout(holdTimer);
    clearInterval(holdInterval);
    plus.classList.remove('is-held');
  };

  [[plus, 1], [minus, -1]].forEach(([button, direction]) => {
    button.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      startHold(direction);
    }, { signal: ac.signal });
    button.addEventListener('pointerup', stopHold, { signal: ac.signal });
    button.addEventListener('pointerleave', stopHold, { signal: ac.signal });
    button.addEventListener('pointercancel', stopHold, { signal: ac.signal });
    button.addEventListener('click', (event) => {
      if (event.detail !== 0) return;
      set(value + direction * 100);
    }, { signal: ac.signal });
  });

  adds.forEach((button) => {
    button.addEventListener('click', () => set(value + Number(button.dataset.add)), { signal: ac.signal });
  });

  reset.addEventListener('click', () => set(2480), { signal: ac.signal });

  paint();

  return () => {
    ac.abort();
    clearTimeout(holdTimer);
    clearInterval(holdInterval);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-cfs',
  componentName: 'CurrencyFormatStepper'
});

export const mount = component.mount;
export const code = component.code;
export default component;

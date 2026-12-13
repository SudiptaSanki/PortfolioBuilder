import { define } from '../_kit.js';

/* 22 — Stack counter pill
   A quantity pill built from two odometer columns. Each press rolls one digit
   and the little stack beside it fills to the nearest fifth. */

export const meta = {
  slug: 'stack-counter-pill',
  name: 'Stack counter pill',
  group: 'Interactive Controls & Micro-UI',
  blurb: 'A quantity pill built from two odometer columns. Each press rolls one digit, and the little stack beside it fills to the nearest fifth.',
  hint: 'step the counter'
};

const column = (attr) => `
        <span class="gx-qty__col"><span class="gx-qty__digits" data-${attr}>${Array.from({ length: 10 }, (_, d) => `<i>${d}</i>`).join('')}
        </span></span>`;

const html = `
<div class="gx-qty__stage">
  <div class="gx-qty__top"><span>COUNTER / 22</span><span>2 COLUMNS · STEP 1</span></div>
  <div class="gx-qty__row">
    <button class="gx-qty__step" type="button" data-minus aria-label="Decrease the count"><span>&#8722;</span></button>
    <div class="gx-qty__pill">
      <span class="gx-qty__unit">QTY</span>${column('tens')}${column('ones')}
      <span class="gx-qty__stack" data-stack><i></i><i></i><i></i><i></i><i></i></span>
    </div>
    <button class="gx-qty__step" type="button" data-plus aria-label="Increase the count"><span>+</span></button>
  </div>
  <div class="gx-qty__foot"><span>ROLLS ON EVERY STEP</span><span data-read>00</span></div>
</div>
`;

const css = `
.gx-qty{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(130% 120% at 50% 0%,#16181A 0%,#0E0F10 58%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-qty *,.gx-qty *::before,.gx-qty *::after{box-sizing:border-box}
.gx-qty__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:40px 20px 36px}
.gx-qty__top,.gx-qty__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-qty__top{top:16px}
.gx-qty__foot{bottom:16px}
.gx-qty__foot [data-read]{color:#7FD8E8}
.gx-qty__row{display:flex;align-items:center;gap:12px}
.gx-qty__step{width:44px;height:44px;border:1px solid rgba(237,235,230,.2);border-radius:50%;background:transparent;
  color:#EDEBE6;font-family:'Commit Mono',ui-monospace,monospace;font-size:17px;line-height:1;cursor:pointer;
  display:flex;align-items:center;justify-content:center;transition:background .25s,color .25s,border-color .25s,transform .12s}
.gx-qty__step:hover{background:#EDEBE6;color:#0E0E0E;border-color:#EDEBE6}
.gx-qty__step:active{transform:scale(.94)}
.gx-qty__step:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(127,216,232,.4)}
.gx-qty__pill{display:flex;align-items:center;gap:7px;padding:10px 16px;border:1px solid rgba(237,235,230,.22);
  border-radius:999px;background:rgba(237,235,230,.03);box-shadow:0 10px 30px rgba(0,0,0,.35)}
.gx-qty__unit{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;color:#777873;margin-right:2px}
.gx-qty__col{position:relative;height:1em;overflow:hidden;font-size:clamp(28px,9.6cqi,42px);line-height:1;
  font-weight:500;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.gx-qty__digits{display:block;transition:transform .48s cubic-bezier(.16,1,.3,1);will-change:transform}
.gx-qty__digits i{display:block;height:1em;line-height:1;font-style:normal;text-align:center}
.gx-qty__stack{display:flex;align-items:flex-end;gap:2px;height:20px;margin-left:6px}
.gx-qty__stack i{display:block;width:2px;height:6px;background:rgba(237,235,230,.2);transition:background .3s,height .3s}
.gx-qty__stack i.is-on{background:#7FD8E8;height:16px}
@media (max-width:480px){.gx-qty__step{width:40px;height:40px}.gx-qty__pill{padding:8px 12px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden bg-[#0E0E0E] px-5 pb-9 pt-10 text-[#EDEBE6]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>COUNTER / 22</span><span>2 COLUMNS · STEP 1</span>
  </div>
  <div class="flex items-center gap-3">
    <button class="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[rgba(237,235,230,0.2)] bg-transparent text-[17px] leading-none text-[#EDEBE6] transition-colors hover:bg-[#EDEBE6] hover:text-[#0E0E0E]" type="button" data-minus aria-label="Decrease the count"><span>&#8722;</span></button>
    <div class="flex items-center gap-1.5 rounded-full border border-[rgba(237,235,230,0.22)] bg-[rgba(237,235,230,0.03)] px-3 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
      <span class="mr-0.5 font-mono text-[7.5px] tracking-[0.18em] text-[#777873]">QTY</span>
      <span class="relative h-[1em] overflow-hidden text-[clamp(28px,9.6cqi,42px)] font-medium leading-none tracking-[-0.02em] tabular-nums"><span class="block transition-transform duration-[480ms] ease-[cubic-bezier(.16,1,.3,1)]" data-tens><i class="block h-[1em] not-italic leading-none">0</i><i class="block h-[1em] not-italic leading-none">1</i><i class="block h-[1em] not-italic leading-none">2</i><i class="block h-[1em] not-italic leading-none">3</i><i class="block h-[1em] not-italic leading-none">4</i><i class="block h-[1em] not-italic leading-none">5</i><i class="block h-[1em] not-italic leading-none">6</i><i class="block h-[1em] not-italic leading-none">7</i><i class="block h-[1em] not-italic leading-none">8</i><i class="block h-[1em] not-italic leading-none">9</i></span></span>
      <span class="relative h-[1em] overflow-hidden text-[clamp(28px,9.6cqi,42px)] font-medium leading-none tracking-[-0.02em] tabular-nums"><span class="block transition-transform duration-[480ms] ease-[cubic-bezier(.16,1,.3,1)]" data-ones><i class="block h-[1em] not-italic leading-none">0</i><i class="block h-[1em] not-italic leading-none">1</i><i class="block h-[1em] not-italic leading-none">2</i><i class="block h-[1em] not-italic leading-none">3</i><i class="block h-[1em] not-italic leading-none">4</i><i class="block h-[1em] not-italic leading-none">5</i><i class="block h-[1em] not-italic leading-none">6</i><i class="block h-[1em] not-italic leading-none">7</i><i class="block h-[1em] not-italic leading-none">8</i><i class="block h-[1em] not-italic leading-none">9</i></span></span>
      <span class="ml-1.5 flex h-5 items-end gap-0.5" data-stack><i class="block h-1.5 w-0.5 bg-[rgba(237,235,230,0.2)]"></i><i class="block h-1.5 w-0.5 bg-[rgba(237,235,230,0.2)]"></i><i class="block h-1.5 w-0.5 bg-[rgba(237,235,230,0.2)]"></i><i class="block h-1.5 w-0.5 bg-[rgba(237,235,230,0.2)]"></i><i class="block h-1.5 w-0.5 bg-[rgba(237,235,230,0.2)]"></i></span>
    </div>
    <button class="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[rgba(237,235,230,0.2)] bg-transparent text-[17px] leading-none text-[#EDEBE6] transition-colors hover:bg-[#EDEBE6] hover:text-[#0E0E0E]" type="button" data-plus aria-label="Increase the count"><span>+</span></button>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>ROLLS ON EVERY STEP</span><span class="text-[#7FD8E8]" data-read>00</span>
  </div>
</div>
`;

const twCss = `
.gx-qty{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-qty [data-stack] i.is-on{background:#7FD8E8;height:16px}
`;

function setup(root) {
  const tens = root.querySelector('[data-tens]');
  const ones = root.querySelector('[data-ones]');
  const plus = root.querySelector('[data-plus]');
  const minus = root.querySelector('[data-minus]');
  const read = root.querySelector('[data-read]');
  const stack = Array.from(root.querySelectorAll('[data-stack] i'));
  if (!tens || !ones || !plus || !minus) return () => {};
  const ac = new AbortController();
  let value = 0;

  const paint = () => {
    const a = Math.floor(value / 10);
    const b = value % 10;
    tens.style.transform = 'translateY(' + (-a * 10) + '%)';
    ones.style.transform = 'translateY(' + (-b * 10) + '%)';
    if (read) read.textContent = String(value).padStart(2, '0');
    const filled = Math.round(value / 20) > 4 ? 5 : Math.round(value / 20);
    stack.forEach((bar, index) => bar.classList.toggle('is-on', index < filled));
  };

  const step = (delta) => {
    value = Math.max(0, Math.min(99, value + delta));
    paint();
  };

  plus.addEventListener('click', () => step(1), { signal: ac.signal });
  minus.addEventListener('click', () => step(-1), { signal: ac.signal });
  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') step(1);
    if (event.key === 'ArrowDown') step(-1);
  }, { signal: ac.signal });

  paint();

  return () => {
    ac.abort();
    tens.style.transform = '';
    ones.style.transform = '';
    stack.forEach((bar) => bar.classList.remove('is-on'));
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-qty',
  componentName: 'StackCounterPill'
});

export const mount = component.mount;
export const code = component.code;
export default component;

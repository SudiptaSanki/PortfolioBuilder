import { define } from '../_kit.js';

/* 27 — Multi-state pill toggle
   Three publish states under one travelling pill. The pill keeps its own
   accent per state, the panel swaps its copy, and the arrow keys rotate it. */

export const meta = {
  slug: 'multi-state-pill-toggle',
  name: 'Multi-state pill toggle',
  group: 'Tactile & Interactive Controls',
  blurb: 'Three publish states under one travelling pill. Each state carries its own accent, the panel swaps its copy, and the arrow keys rotate it.',
  hint: 'rotate the states'
};

const states = [
  { name: 'Draft', kicker: 'DRAFT / 01', copy: 'Only you can see it. Nothing is indexed, nothing is announced, and the pill stays grey.' },
  { name: 'Review', kicker: 'REVIEW / 02', copy: 'Shared with two readers and a comment thread. The pill turns ember while it waits.' },
  { name: 'Live', kicker: 'LIVE / 03', copy: 'Public, indexed and cached at the edge. The pill goes mint and the switch resists one beat.' }
];

const html = `
<div class="gx-mpt__stage" data-stage>
  <div class="gx-mpt__hud"><span>TOGGLE / 27</span><span data-read>STATE / DRAFT</span></div>
  <div class="gx-mpt__control" data-control role="radiogroup" aria-label="Publish state">
    <span class="gx-mpt__pill" data-pill aria-hidden="true"></span>
${states.map((state, i) => `    <button class="gx-mpt__opt${i === 0 ? ' is-on' : ''}" type="button" data-opt role="radio" aria-checked="${i === 0 ? 'true' : 'false'}">${state.name}</button>`).join('\n')}
  </div>
  <div class="gx-mpt__body">
    <span class="gx-mpt__kicker" data-kicker>DRAFT / 01</span>
    <p class="gx-mpt__copy" data-copy>${states[0].copy}</p>
  </div>
  <div class="gx-mpt__foot"><span data-index>01 / 03</span><span>← → ROTATE</span></div>
</div>
`;

const css = `
.gx-mpt{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(100% 100% at 50% 0%,#161616 0%,#101010 56%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-mpt *,.gx-mpt *::before,.gx-mpt *::after{box-sizing:border-box}
.gx-mpt__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:20px;padding:42px 22px 34px}
.gx-mpt__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#767771}
.gx-mpt__hud [data-read]{color:#8A8B85;transition:color .35s}
.gx-mpt[data-state="review"] .gx-mpt__hud [data-read]{color:#FF6A3D}
.gx-mpt[data-state="live"] .gx-mpt__hud [data-read]{color:#A9E8C4}
.gx-mpt__control{position:relative;display:flex;padding:5px;border:1px solid rgba(236,234,227,.14);border-radius:999px;
  background:rgba(18,18,18,.9);box-shadow:inset 0 1px 0 rgba(236,234,227,.05),0 16px 34px rgba(0,0,0,.45)}
.gx-mpt__pill{position:absolute;top:5px;bottom:5px;left:5px;width:74px;border-radius:999px;background:#ECEAE3;
  transition:transform .5s cubic-bezier(.34,1.4,.64,1),width .5s cubic-bezier(.34,1.4,.64,1),background .4s}
.gx-mpt[data-state="review"] .gx-mpt__pill{background:#FF6A3D}
.gx-mpt[data-state="live"] .gx-mpt__pill{background:#A9E8C4}
.gx-mpt__opt{position:relative;z-index:2;border:0;background:transparent;padding:9px 15px;border-radius:999px;
  color:#9A9B95;font:inherit;font-size:12px;letter-spacing:-.01em;cursor:pointer;transition:color .3s}
.gx-mpt__opt:hover{color:#ECEAE3}
.gx-mpt__opt.is-on{color:#0E0E0E}
.gx-mpt__opt:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.5)}
.gx-mpt[data-state="review"] .gx-mpt__opt.is-on,.gx-mpt[data-state="live"] .gx-mpt__opt.is-on{color:#0B0B0B}
.gx-mpt__body{max-width:34ch;text-align:center;display:flex;flex-direction:column;gap:5px}
.gx-mpt__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.2em;color:#767771}
.gx-mpt__copy{margin:0;font-size:11px;line-height:1.55;color:#9A9B95;transition:opacity .3s}
.gx-mpt__foot{position:absolute;left:20px;right:20px;bottom:13px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.15em;color:#4E4F4A}
.gx-mpt__foot [data-index]{color:#8A8B85}
@media (max-width:480px){.gx-mpt__opt{padding:8px 11px;font-size:11px}}
`;

const twHtml = `
<div class="gx-mpt relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage data-state="draft">
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>TOGGLE / 27</span><span class="text-[#8A8B85]" data-read>STATE / DRAFT</span></div>
  <div class="absolute inset-0 flex flex-col items-center justify-center gap-5 px-5 pb-8 pt-10">
    <div class="relative flex rounded-full border border-[rgba(236,234,227,0.14)] bg-[rgba(18,18,18,0.9)] p-[5px] shadow-[inset_0_1px_0_rgba(236,234,227,0.05),0_16px_34px_rgba(0,0,0,0.45)]" data-control role="radiogroup" aria-label="Publish state">
      <span class="absolute inset-y-[5px] left-[5px] w-[74px] rounded-full bg-[#ECEAE3] transition-all duration-500" data-pill aria-hidden="true"></span>
      <button class="relative z-[2] rounded-full border-0 bg-transparent px-[15px] py-2.5 text-xs text-[#0E0E0E]" type="button" data-opt role="radio" aria-checked="true">Draft</button>
      <button class="relative z-[2] rounded-full border-0 bg-transparent px-[15px] py-2.5 text-xs text-[#9A9B95] hover:text-[#ECEAE3]" type="button" data-opt role="radio" aria-checked="false">Review</button>
      <button class="relative z-[2] rounded-full border-0 bg-transparent px-[15px] py-2.5 text-xs text-[#9A9B95] hover:text-[#ECEAE3]" type="button" data-opt role="radio" aria-checked="false">Live</button>
    </div>
    <div class="flex max-w-[34ch] flex-col gap-1 text-center"><span class="font-mono text-[7px] tracking-[0.2em] text-[#767771]" data-kicker>DRAFT / 01</span><p class="m-0 text-[11px] leading-snug text-[#9A9B95]" data-copy>${states[0].copy}</p></div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-3 flex justify-between font-mono text-[6.5px] tracking-[0.15em] text-[#4E4F4A]"><span class="text-[#8A8B85]" data-index>01 / 03</span><span>← → ROTATE</span></div>
</div>
`;

const twCss = `
.gx-mpt [data-opt].is-on{color:#0E0E0E}
.gx-mpt[data-state="review"] [data-pill]{background:#FF6A3D}
.gx-mpt[data-state="live"] [data-pill]{background:#A9E8C4}
.gx-mpt[data-state="review"] [data-read]{color:#FF6A3D}
.gx-mpt[data-state="live"] [data-read]{color:#A9E8C4}
.gx-mpt[data-state="review"] [data-opt].is-on,.gx-mpt[data-state="live"] [data-opt].is-on{color:#0B0B0B}
`;

function setup(root) {
  const options = Array.from(root.querySelectorAll('[data-opt]'));
  const pill = root.querySelector('[data-pill]');
  const read = root.querySelector('[data-read]');
  const kicker = root.querySelector('[data-kicker]');
  const copy = root.querySelector('[data-copy]');
  const indexEl = root.querySelector('[data-index]');
  if (!options.length) return () => {};
  const ac = new AbortController();
  const states = [
    { name: 'Draft', kicker: 'DRAFT / 01', copy: 'Only you can see it. Nothing is indexed, nothing is announced, and the pill stays grey.' },
    { name: 'Review', kicker: 'REVIEW / 02', copy: 'Shared with two readers and a comment thread. The pill turns ember while it waits.' },
    { name: 'Live', kicker: 'LIVE / 03', copy: 'Public, indexed and cached at the edge. The pill goes mint and the switch resists one beat.' }
  ];
  let index = 0;

  const movePill = () => {
    const option = options[index];
    if (!option || !pill) return;
    const control = option.parentElement.getBoundingClientRect();
    const rect = option.getBoundingClientRect();
    pill.style.width = rect.width + 'px';
    pill.style.transform = 'translateX(' + (rect.left - control.left - 5) + 'px)';
  };

  const set = (next) => {
    index = (next + options.length) % options.length;
    options.forEach((option, i) => {
      option.classList.toggle('is-on', i === index);
      option.setAttribute('aria-checked', i === index ? 'true' : 'false');
    });
    root.setAttribute('data-state', states[index].name.toLowerCase());
    if (read) read.textContent = 'STATE / ' + states[index].name.toUpperCase();
    if (kicker) kicker.textContent = states[index].kicker;
    if (copy) copy.textContent = states[index].copy;
    if (indexEl) indexEl.textContent = String(index + 1).padStart(2, '0') + ' / 03';
    movePill();
  };

  options.forEach((option, i) => option.addEventListener('click', () => set(i), { signal: ac.signal }));

  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); set(index + 1); }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); set(index - 1); }
  }, { signal: ac.signal });

  const onResize = () => movePill();
  window.addEventListener('resize', onResize, { signal: ac.signal });

  requestAnimationFrame(() => set(0));

  return () => {
    ac.abort();
    options.forEach((option) => option.classList.remove('is-on'));
    if (pill) { pill.style.transform = ''; pill.style.width = ''; }
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-mpt',
  componentName: 'MultiStatePillToggle'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 15 — Pinned step timeline
   Four steps on a pinned rail. The rail fills to the current step while the
   panel below swaps its copy in place, so the frame never jumps. */

export const meta = {
  slug: 'pinned-step-timeline',
  name: 'Pinned step timeline',
  group: 'Scroll & Progress Mechanics',
  blurb: 'Four steps on a pinned rail. The rail fills to the current step while the panel swaps its copy in place, so the frame never jumps.',
  hint: 'step through'
};

const steps = [
  ['Intake', 'Collect the raw material', 'Fourteen references, three constraints and one sentence from the brief that is actually the brief.'],
  ['Shape', 'Reduce to one gesture', 'Every step keeps only what the gesture needs. Anything that survives for decoration is removed here.'],
  ['Test', 'Run it at both widths', '1440 and 390, plus a slow device pass. A control that cannot be reached is not a control.'],
  ['Ship', 'Freeze and hand over', 'The rail ends full, the panel stops moving and the component is documented once, properly.']
];

const html = `
<div class="gx-pst__stage" data-stage>
  <div class="gx-pst__hud"><span>STEPS / 15</span><span data-read>STEP 01 / 04</span></div>
  <div class="gx-pst__body">
    <div class="gx-pst__rail" data-rail>
      <span class="gx-pst__line" aria-hidden="true"><i data-fill></i></span>
${steps.map(([name], i) => `      <button class="gx-pst__dot" type="button" data-dot data-step="${i}" aria-label="Step ${i + 1}: ${name}"><b>${String(i + 1).padStart(2, '0')}</b><i>${name}</i></button>`).join('\n')}
    </div>
    <div class="gx-pst__panels">
${steps.map(([name, lede, copy], i) => `      <article class="gx-pst__panel${i === 0 ? ' is-on' : ''}" data-panel data-index="${i}">
        <span class="gx-pst__count">${String(i + 1).padStart(2, '0')} / 04</span>
        <h4>${name}</h4>
        <p class="gx-pst__lede">${lede}</p>
        <p class="gx-pst__copy">${copy}</p>
      </article>`).join('\n')}
    </div>
  </div>
  <div class="gx-pst__foot">
    <button type="button" data-prev aria-label="Previous step">BACK</button>
    <span data-title>Intake</span>
    <button type="button" data-next aria-label="Next step">NEXT</button>
  </div>
</div>
`;

const css = `
.gx-pst{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(90% 90% at 100% 100%,#171717 0%,#101010 58%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-pst *,.gx-pst *::before,.gx-pst *::after{box-sizing:border-box}
.gx-pst__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:34px 18px 14px}
.gx-pst__hud{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.15em;color:#767771;margin-bottom:12px}
.gx-pst__hud [data-read]{color:#FF6A3D}
.gx-pst__body{flex:1;display:flex;gap:14px;min-height:0}
.gx-pst__rail{position:relative;width:62px;flex:none;display:flex;flex-direction:column;justify-content:space-between;padding-left:14px;padding-block:4px}
.gx-pst__line{position:absolute;left:3px;top:8px;bottom:8px;width:1px;background:rgba(236,234,227,.13)}
.gx-pst__line i{position:absolute;left:0;top:0;width:1px;height:0;background:#FF6A3D;box-shadow:0 0 10px rgba(255,106,61,.6);transition:height .45s cubic-bezier(.16,1,.3,1)}
.gx-pst__dot{position:relative;display:flex;flex-direction:column;gap:1px;border:0;background:transparent;padding:0;text-align:left;
  cursor:pointer;color:#5F605B;font:inherit;transition:color .3s}
.gx-pst__dot::before{content:"";position:absolute;left:-14px;top:6px;width:7px;height:7px;border-radius:50%;
  border:1px solid rgba(236,234,227,.22);background:#0E0E0E;transition:background .3s,border-color .3s,transform .3s}
.gx-pst__dot b{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;font-weight:400}
.gx-pst__dot i{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;font-style:normal;opacity:.7;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:48px}
.gx-pst__dot.is-on::before{background:#FF6A3D;border-color:#FF6A3D}
.gx-pst__dot.is-current{color:#ECEAE3}
.gx-pst__dot.is-current::before{transform:scale(1.35)}
.gx-pst__dot:hover{color:#ECEAE3}
.gx-pst__dot:focus-visible{outline:none;color:#FF6A3D}
.gx-pst__panels{position:relative;flex:1;min-width:0}
.gx-pst__panel{position:absolute;inset:0;display:flex;flex-direction:column;gap:6px;opacity:0;transform:translateY(12px);
  pointer-events:none;transition:opacity .45s,transform .55s cubic-bezier(.16,1,.3,1)}
.gx-pst__panel.is-on{opacity:1;transform:none;pointer-events:auto}
.gx-pst__count{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#FF6A3D}
.gx-pst__panel h4{margin:0;font-size:clamp(20px,5.4cqi,26px);font-weight:500;letter-spacing:-.04em}
.gx-pst__lede{margin:0;font-size:11.5px;line-height:1.45;color:#B4B5AF;max-width:28ch}
.gx-pst__copy{margin:0;font-size:10.5px;line-height:1.55;color:#8A8B85;max-width:34ch}
.gx-pst__foot{display:flex;align-items:center;justify-content:space-between;padding-top:10px;border-top:1px solid rgba(236,234,227,.09);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#767771}
.gx-pst__foot [data-title]{color:#ECEAE3}
.gx-pst__foot button{border:1px solid rgba(236,234,227,.18);background:transparent;color:#ECEAE3;border-radius:999px;
  padding:6px 10px;font:inherit;font-size:7.5px;letter-spacing:.14em;cursor:pointer;transition:background .25s,color .25s,border-color .25s}
.gx-pst__foot button:hover{background:#ECEAE3;color:#0E0E0E;border-color:#ECEAE3}
.gx-pst__foot button:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.4)}
@media (max-width:480px){.gx-pst__rail{width:48px}.gx-pst__dot i{display:none}}
`;

const twHtml = `
<div class="gx-pst relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 flex flex-col px-4 pb-3.5 pt-8">
    <div class="mb-3 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>STEPS / 15</span><span class="text-[#FF6A3D]" data-read>STEP 01 / 04</span></div>
    <div class="flex min-h-0 flex-1 gap-3.5">
      <div class="relative flex w-[62px] flex-none flex-col justify-between py-1 pl-3.5" data-rail>
        <span class="absolute inset-y-2 left-[3px] w-px bg-[rgba(236,234,227,0.13)]" aria-hidden="true"><i class="absolute left-0 top-0 block h-0 w-px bg-[#FF6A3D]" data-fill></i></span>
        <button class="relative flex flex-col gap-px border-0 bg-transparent p-0 text-left text-[#5F605B] hover:text-[#ECEAE3]" type="button" data-dot data-step="0" aria-label="Step 1: Intake"><b class="font-mono text-[7px] font-normal tracking-[0.12em]">01</b><i class="max-w-[48px] truncate font-mono text-[6.5px] not-italic opacity-70">Intake</i></button>
        <button class="relative flex flex-col gap-px border-0 bg-transparent p-0 text-left text-[#5F605B] hover:text-[#ECEAE3]" type="button" data-dot data-step="1" aria-label="Step 2: Shape"><b class="font-mono text-[7px] font-normal tracking-[0.12em]">02</b><i class="max-w-[48px] truncate font-mono text-[6.5px] not-italic opacity-70">Shape</i></button>
        <button class="relative flex flex-col gap-px border-0 bg-transparent p-0 text-left text-[#5F605B] hover:text-[#ECEAE3]" type="button" data-dot data-step="2" aria-label="Step 3: Test"><b class="font-mono text-[7px] font-normal tracking-[0.12em]">03</b><i class="max-w-[48px] truncate font-mono text-[6.5px] not-italic opacity-70">Test</i></button>
        <button class="relative flex flex-col gap-px border-0 bg-transparent p-0 text-left text-[#5F605B] hover:text-[#ECEAE3]" type="button" data-dot data-step="3" aria-label="Step 4: Ship"><b class="font-mono text-[7px] font-normal tracking-[0.12em]">04</b><i class="max-w-[48px] truncate font-mono text-[6.5px] not-italic opacity-70">Ship</i></button>
      </div>
      <div class="relative min-w-0 flex-1">
        <article class="absolute inset-0 flex flex-col gap-1.5 opacity-0" data-panel data-index="0"><span class="font-mono text-[7px] tracking-[0.14em] text-[#FF6A3D]">01 / 04</span><h4 class="m-0 text-[clamp(20px,5.4cqi,26px)] font-medium tracking-[-0.04em]">Intake</h4><p class="m-0 max-w-[28ch] text-[11.5px] leading-snug text-[#B4B5AF]">Collect the raw material</p><p class="m-0 max-w-[34ch] text-[10.5px] leading-relaxed text-[#8A8B85]">Fourteen references, three constraints and one sentence from the brief that is actually the brief.</p></article>
        <article class="absolute inset-0 flex flex-col gap-1.5 opacity-0" data-panel data-index="1"><span class="font-mono text-[7px] tracking-[0.14em] text-[#FF6A3D]">02 / 04</span><h4 class="m-0 text-[clamp(20px,5.4cqi,26px)] font-medium tracking-[-0.04em]">Shape</h4><p class="m-0 max-w-[28ch] text-[11.5px] leading-snug text-[#B4B5AF]">Reduce to one gesture</p><p class="m-0 max-w-[34ch] text-[10.5px] leading-relaxed text-[#8A8B85]">Every step keeps only what the gesture needs. Anything that survives for decoration is removed here.</p></article>
        <article class="absolute inset-0 flex flex-col gap-1.5 opacity-0" data-panel data-index="2"><span class="font-mono text-[7px] tracking-[0.14em] text-[#FF6A3D]">03 / 04</span><h4 class="m-0 text-[clamp(20px,5.4cqi,26px)] font-medium tracking-[-0.04em]">Test</h4><p class="m-0 max-w-[28ch] text-[11.5px] leading-snug text-[#B4B5AF]">Run it at both widths</p><p class="m-0 max-w-[34ch] text-[10.5px] leading-relaxed text-[#8A8B85]">1440 and 390, plus a slow device pass. A control that cannot be reached is not a control.</p></article>
        <article class="absolute inset-0 flex flex-col gap-1.5 opacity-0" data-panel data-index="3"><span class="font-mono text-[7px] tracking-[0.14em] text-[#FF6A3D]">04 / 04</span><h4 class="m-0 text-[clamp(20px,5.4cqi,26px)] font-medium tracking-[-0.04em]">Ship</h4><p class="m-0 max-w-[28ch] text-[11.5px] leading-snug text-[#B4B5AF]">Freeze and hand over</p><p class="m-0 max-w-[34ch] text-[10.5px] leading-relaxed text-[#8A8B85]">The rail ends full, the panel stops moving and the component is documented once, properly.</p></article>
      </div>
    </div>
    <div class="flex items-center justify-between border-t border-[rgba(236,234,227,0.09)] pt-2.5 font-mono text-[8px] tracking-[0.14em] text-[#767771]">
      <button class="rounded-full border border-[rgba(236,234,227,0.18)] bg-transparent px-2.5 py-1.5 text-[7.5px] tracking-[0.14em] text-[#ECEAE3] hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-prev aria-label="Previous step">BACK</button>
      <span class="text-[#ECEAE3]" data-title>Intake</span>
      <button class="rounded-full border border-[rgba(236,234,227,0.18)] bg-transparent px-2.5 py-1.5 text-[7.5px] tracking-[0.14em] text-[#ECEAE3] hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-next aria-label="Next step">NEXT</button>
    </div>
  </div>
</div>
`;

const twCss = `
.gx-pst [data-panel]{transition:opacity .45s,transform .55s cubic-bezier(.16,1,.3,1)}
.gx-pst [data-panel].is-on{opacity:1;transform:none;pointer-events:auto}
.gx-pst [data-dot]::before{content:"";position:absolute;left:-14px;top:6px;width:7px;height:7px;border-radius:50%;border:1px solid rgba(236,234,227,0.22);background:#0E0E0E;transition:background .3s,border-color .3s,transform .3s}
.gx-pst [data-dot].is-on::before{background:#FF6A3D;border-color:#FF6A3D}
.gx-pst [data-dot].is-current::before{transform:scale(1.35)}
.gx-pst [data-dot].is-current{color:#ECEAE3}
.gx-pst [data-fill]{transition:height .45s cubic-bezier(.16,1,.3,1)}
`;

function setup(root) {
  const dots = Array.from(root.querySelectorAll('[data-dot]'));
  const panels = Array.from(root.querySelectorAll('[data-panel]'));
  const fill = root.querySelector('[data-fill]');
  const read = root.querySelector('[data-read]');
  const title = root.querySelector('[data-title]');
  const next = root.querySelector('[data-next]');
  const prev = root.querySelector('[data-prev]');
  if (!panels.length) return () => {};
  const ac = new AbortController();
  let step = 0;

  const paint = () => {
    panels.forEach((panel, index) => panel.classList.toggle('is-on', index === step));
    dots.forEach((dot, index) => {
      dot.classList.toggle('is-on', index <= step);
      dot.classList.toggle('is-current', index === step);
    });
    if (fill) fill.style.height = (step / (panels.length - 1)) * 100 + '%';
    if (read) read.textContent = 'STEP ' + String(step + 1).padStart(2, '0') + ' / 0' + panels.length;
    if (title) title.textContent = dots[step] ? dots[step].querySelector('i').textContent : '';
  };

  const set = (value) => {
    step = (value + panels.length) % panels.length;
    paint();
  };

  if (next) next.addEventListener('click', () => set(step + 1), { signal: ac.signal });
  if (prev) prev.addEventListener('click', () => set(step - 1), { signal: ac.signal });
  dots.forEach((dot, index) => dot.addEventListener('click', () => set(index), { signal: ac.signal }));

  const onKey = (event) => {
    if (event.key === 'ArrowRight') set(step + 1);
    if (event.key === 'ArrowLeft') set(step - 1);
  };
  root.addEventListener('keydown', onKey, { signal: ac.signal });

  paint();

  return () => {
    ac.abort();
    panels.forEach((panel) => panel.classList.remove('is-on'));
    dots.forEach((dot) => dot.classList.remove('is-on', 'is-current'));
    if (fill) fill.style.height = '';
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-pst',
  componentName: 'PinnedStepTimeline'
});

export const mount = component.mount;
export const code = component.code;
export default component;

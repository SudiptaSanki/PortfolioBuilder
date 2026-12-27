import { define } from '../_kit.js';

/* 15 — Dovetail stepper
   Steps that interlock: a dovetail key slides along the rail and seats into
   the notch of the step you are on. The key is positioned from measured
   block centres, so it stays seated through a resize, and the ends disable
   their own buttons. */

export const meta = {
  slug: 'dovetail-stepper',
  name: 'Dovetail stepper',
  group: 'CSS-3D & Micro-Craft',
  blurb: 'A stepper whose progress is a dovetail key sliding along a rail and seating into the notch of the current step. The key is placed from measured block centres, so it stays seated through a resize.',
  hint: 'next and back seat the key · arrows step'
};

const STEPS = [
  { n: '01', title: 'Stock', note: 'Measure the board and mark the shoulder line.' },
  { n: '02', title: 'Dovetail', note: 'Cut the tails first, then transfer the pins.' },
  { n: '03', title: 'Glue-up', note: 'Dry fit, then clamp across the joint only.' },
  { n: '04', title: 'Flush', note: 'Plane flush and check the seam for light.' }
];

const blocksHtml = STEPS.map((step, index) => `
      <span class="fx-dv__block${index === 0 ? ' is-active' : ''}" data-block>
        <b class="fx-dv__num">${step.n}</b>
        <span class="fx-dv__label">${step.title}</span>
        <i class="fx-dv__notch" aria-hidden="true"></i>
      </span>`).join('');

const html = `
<div class="fx-dv" data-root>
  <div class="fx-dv__frame">
    <div class="fx-dv__rail" data-rail>
${blocksHtml}
      <span class="fx-dv__key" data-key aria-hidden="true"><i></i></span>
    </div>
  </div>

  <div class="fx-dv__copy">
    <p class="fx-dv__kicker" data-step>STEP 01 / 04</p>
    <p class="fx-dv__title" data-title>Stock</p>
    <p class="fx-dv__note" data-note>Measure the board and mark the shoulder line.</p>
  </div>

  <div class="fx-dv__hud" aria-hidden="true">
    <span class="fx-dv__tag"><i></i>JOINT · 1:6</span>
    <span class="fx-dv__read" data-read>KEY 0.0 MM</span>
  </div>

  <div class="fx-dv__bar">
    <button class="fx-dv__step" type="button" data-prev aria-label="Previous step">Back</button>
    <button class="fx-dv__step fx-dv__step--next" type="button" data-next aria-label="Next step">Next</button>
  </div>

  <p class="fx-dv__hint">NEXT AND BACK SEAT THE KEY · ARROWS STEP · HOME AND END JUMP</p>
</div>
`;

const css = `
.fx-dv{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-dv,.fx-dv *,.fx-dv *::before,.fx-dv *::after{box-sizing:border-box}
.fx-dv__frame{position:absolute;left:16px;right:16px;top:50%;transform:translateY(-116px);
  padding:14px 12px 12px;
  border:1px solid rgba(244,244,245,.1);border-radius:4px;
  background:linear-gradient(180deg,rgba(17,17,20,.86),rgba(9,9,11,.72))}
.fx-dv__rail{position:relative;display:flex;align-items:stretch;gap:0}
.fx-dv__block{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;
  padding:9px 6px 12px;border-right:1px solid rgba(244,244,245,.07);
  transition:background .3s}
.fx-dv__block:last-of-type{border-right:0}
.fx-dv__block.is-active{background:linear-gradient(180deg,rgba(34,211,238,.1),transparent 78%)}
.fx-dv__block.is-passed .fx-dv__num{color:#22D3EE}
.fx-dv__num{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;font-weight:400;
  letter-spacing:.16em;color:#52525B;transition:color .3s}
.fx-dv__label{font-size:10.5px;letter-spacing:-.01em;color:#A1A1AA;transition:color .3s;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fx-dv__block.is-active .fx-dv__label{color:#F4F4F5}
.fx-dv__notch{position:absolute;left:50%;bottom:-1px;width:34px;height:13px;margin-left:-17px;
  background:linear-gradient(180deg,#09090B,#101014);
  clip-path:polygon(0 100%,22% 0,78% 0,100% 100%);
  box-shadow:inset 0 0 0 1px rgba(244,244,245,.1)}
.fx-dv__block.is-active .fx-dv__notch{background:linear-gradient(180deg,rgba(34,211,238,.34),rgba(34,211,238,.08))}
.fx-dv__key{position:absolute;bottom:-16px;left:0;width:34px;height:20px;margin-left:-17px;
  transform:translateX(0);transition:transform .56s cubic-bezier(.34,1.32,.42,1);will-change:transform;z-index:3}
.fx-dv__key i{position:absolute;inset:0;display:block;
  background:linear-gradient(180deg,#E7EAF2,#9AA2B4 52%,#3A4152);
  clip-path:polygon(0 0,100% 0,78% 100%,22% 100%);
  box-shadow:0 6px 14px rgba(0,0,0,.55);
  transition:filter .3s}
.fx-dv__key.is-seated i{filter:brightness(1.18) drop-shadow(0 0 10px rgba(34,211,238,.5))}
.fx-dv__copy{position:absolute;left:16px;right:16px;top:calc(50% + 14px);bottom:auto;z-index:4}
.fx-dv__kicker{margin:0 0 6px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7.5px;letter-spacing:.2em;color:#22D3EE;text-transform:uppercase}
.fx-dv__title{margin:0;font-size:19px;font-weight:500;letter-spacing:-.03em;line-height:1.1}
.fx-dv__note{margin:6px 0 0;font-size:11px;line-height:1.5;color:#A1A1AA;max-width:44ch}
.fx-dv__hud{position:absolute;left:16px;right:16px;top:13px;z-index:4;display:flex;
  align-items:baseline;justify-content:space-between;gap:10px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-dv__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-dv__tag i{width:5px;height:5px;border-radius:50%;background:#A855F7;box-shadow:0 0 7px #A855F7}
.fx-dv__read{color:#A855F7;font-variant-numeric:tabular-nums}
.fx-dv__bar{position:absolute;left:16px;right:16px;top:calc(50% + 92px);bottom:auto;z-index:5;
  display:flex;gap:6px;justify-content:flex-end}
.fx-dv__step{appearance:none;border:1px solid rgba(244,244,245,.18);background:rgba(9,9,11,.7);
  color:#A1A1AA;font-family:inherit;font-size:11px;padding:6px 12px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s,transform .16s,opacity .2s}
.fx-dv__step:hover:not(:disabled){color:#F4F4F5;border-color:rgba(34,211,238,.6);background:rgba(34,211,238,.1)}
.fx-dv__step:active:not(:disabled){transform:scale(.96)}
.fx-dv__step:disabled{opacity:.34;cursor:not-allowed}
.fx-dv__step:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-dv__step--next{border-color:#22D3EE;background:#22D3EE;color:#04181C;font-weight:600}
.fx-dv__step--next:hover:not(:disabled){background:#67E8F9;color:#04181C;border-color:#67E8F9}
.fx-dv__step--next:disabled{border-color:rgba(244,244,245,.2);background:transparent;color:#A1A1AA}
.fx-dv__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-dv__frame{top:50%;left:12px;right:12px;padding:11px 8px;transform:translateY(-104px)}
  .fx-dv__label{font-size:9px}
  .fx-dv__note{display:none}
  .fx-dv__hint{display:none}
  .fx-dv__copy{top:calc(50% + 8px)}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="absolute inset-x-4 top-1/2 -translate-y-[116px] rounded border border-[#F4F4F51A] bg-[linear-gradient(180deg,rgba(17,17,20,0.86),rgba(9,9,11,0.72))] px-3 pb-3 pt-3.5">
    <div class="fx-dv__rail relative flex items-stretch" data-rail>${blocksHtml}
      <span class="fx-dv__key absolute -bottom-4 left-0 -ml-[17px] h-5 w-[34px] transition-transform duration-500" data-key aria-hidden="true"><i class="block h-full w-full"></i></span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-[calc(50%_+_14px)] z-[4]">
    <p class="mb-1.5 mt-0 text-[7.5px] uppercase tracking-[0.2em] text-[#22D3EE]" data-step>STEP 01 / 04</p>
    <p class="m-0 text-[19px] font-medium leading-tight tracking-[-0.03em]" data-title>Stock</p>
    <p class="mb-0 mt-1.5 max-w-[44ch] text-[11px] leading-normal text-[#A1A1AA]" data-note>Measure the board and mark the shoulder line.</p>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#A855F7] shadow-[0_0_7px_#A855F7]"></i>JOINT · 1:6</span>
    <span class="text-[#A855F7] [font-variant-numeric:tabular-nums]" data-read>KEY 0.0 MM</span>
  </div>

  <div class="absolute inset-x-4 top-[calc(50%_+_92px)] z-[5] flex justify-end gap-1.5">
    <button class="cursor-pointer appearance-none rounded-sm border border-[#F4F4F52E] bg-[#09090BB3] px-3 py-1.5 text-[11px] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:bg-[#22D3EE1A] hover:text-[#F4F4F5] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-30" type="button" data-prev aria-label="Previous step">Back</button>
    <button class="cursor-pointer appearance-none rounded-sm border border-[#22D3EE] bg-[#22D3EE] px-3 py-1.5 text-[11px] font-semibold text-[#04181C] transition hover:border-[#67E8F9] hover:bg-[#67E8F9] active:scale-[0.96] disabled:cursor-not-allowed disabled:border-[#F4F4F533] disabled:bg-transparent disabled:text-[#A1A1AA]" type="button" data-next aria-label="Next step">Next</button>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">NEXT AND BACK SEAT THE KEY · ARROWS STEP · HOME AND END JUMP</p>
</div>
`;

const twCss = `
.fx-dv__block{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;padding:9px_6px_12px;border-right:1px_solid_rgba(244,244,245,0.07);transition:background_0.3s}
.fx-dv__block:last-of-type{border-right:0}
.fx-dv__block.is-active{background:linear-gradient(180deg,rgba(34,211,238,0.1),transparent_78%)}
.fx-dv__block.is-passed .fx-dv__num{color:#22D3EE}
.fx-dv__num{font-family:ui-monospace,Menlo,monospace;font-size:8px;font-weight:400;letter-spacing:0.16em;color:#52525B;transition:color_0.3s}
.fx-dv__label{font-size:10.5px;color:#A1A1AA;transition:color_0.3s;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fx-dv__block.is-active .fx-dv__label{color:#F4F4F5}
.fx-dv__notch{position:absolute;left:50%;bottom:-1px;width:34px;height:13px;margin-left:-17px;background:linear-gradient(180deg,#09090B,#101014);clip-path:polygon(0_100%,22%_0,78%_0,100%_100%);box-shadow:inset_0_0_0_1px_rgba(244,244,245,0.1)}
.fx-dv__block.is-active .fx-dv__notch{background:linear-gradient(180deg,rgba(34,211,238,0.34),rgba(34,211,238,0.08))}
.fx-dv__key{will-change:transform;z-index:3;transition:transform_0.56s_cubic-bezier(0.34,1.32,0.42,1)}
.fx-dv__key i{background:linear-gradient(180deg,#E7EAF2,#9AA2B4_52%,#3A4152);clip-path:polygon(0_0,100%_0,78%_100%,22%_100%);box-shadow:0_6px_14px_rgba(0,0,0,0.55);transition:filter_0.3s}
.fx-dv__key.is-seated i{filter:brightness(1.18)_drop-shadow(0_0_10px_rgba(34,211,238,0.5))}
.fx-dv__step:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
`;

function setup(root) {
  const rail = root.querySelector('[data-rail]');
  const key = root.querySelector('[data-key]');
  const blocks = Array.prototype.slice.call(root.querySelectorAll('[data-block]'));
  const prev = root.querySelector('[data-prev]');
  const next = root.querySelector('[data-next]');
  const title = root.querySelector('[data-title]');
  const note = root.querySelector('[data-note]');
  const stepEl = root.querySelector('[data-step]');
  const read = root.querySelector('[data-read]');
  /* The data lives inside setup as well as at module scope: setup is
     serialised into the drop-in snippets, so it may only touch its own
     argument and browser globals. */
  const STEPS = [
    { n: '01', title: 'Stock', note: 'Measure the board and mark the shoulder line.' },
    { n: '02', title: 'Dovetail', note: 'Cut the tails first, then transfer the pins.' },
    { n: '03', title: 'Glue-up', note: 'Dry fit, then clamp across the joint only.' },
    { n: '04', title: 'Flush', note: 'Plane flush and check the seam for light.' }
  ];
  const ac = new AbortController();
  const signal = ac.signal;

  let active = 0;
  let seatTimer = 0;

  function seat() {
    const block = blocks[active];
    if (!block) return;
    const railRect = rail.getBoundingClientRect();
    const rect = block.getBoundingClientRect();
    const centre = rect.left + rect.width / 2 - railRect.left;
    key.style.transform = 'translateX(' + centre.toFixed(1) + 'px)';
    key.classList.remove('is-seated');
    window.clearTimeout(seatTimer);
    seatTimer = window.setTimeout(() => key.classList.add('is-seated'), 260);
  }

  function paint() {
    blocks.forEach((block, index) => {
      block.classList.toggle('is-active', index === active);
      block.classList.toggle('is-passed', index < active);
      block.setAttribute('aria-current', index === active ? 'step' : 'false');
    });
    const step = STEPS[active];
    title.textContent = step.title;
    note.textContent = step.note;
    stepEl.textContent = 'STEP ' + step.n + ' / ' + STEPS.length.toString().padStart(2, '0');
    read.textContent = 'KEY ' + (active * 4.2).toFixed(1) + ' MM';
    prev.disabled = active === 0;
    next.disabled = active === STEPS.length - 1;
    next.textContent = active === STEPS.length - 1 ? 'Seated' : 'Next';
    seat();
  }

  function move(delta) {
    const nextIndex = Math.max(0, Math.min(STEPS.length - 1, active + delta));
    if (nextIndex === active) return;
    active = nextIndex;
    paint();
  }

  prev.addEventListener('click', () => move(-1), { signal });
  next.addEventListener('click', () => move(1), { signal });

  blocks.forEach((block, index) => {
    block.addEventListener('click', () => {
      active = index;
      paint();
    }, { signal });
  });

  root.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') move(1);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') move(-1);
    else if (event.key === 'Home') { active = 0; paint(); }
    else if (event.key === 'End') { active = STEPS.length - 1; paint(); }
    else used = false;
    if (!used) return;
    event.preventDefault();
  });

  if (window.ResizeObserver) {
    const ro = new window.ResizeObserver(seat);
    ro.observe(rail);
    signal.addEventListener('abort', () => ro.disconnect());
  } else {
    window.addEventListener('resize', seat, { signal });
  }

  paint();
  return () => {
    window.clearTimeout(seatTimer);
    ac.abort();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dv',
  componentName: 'DovetailStepper'
});

export const mount = component.mount;
export const code = component.code;
export default component;

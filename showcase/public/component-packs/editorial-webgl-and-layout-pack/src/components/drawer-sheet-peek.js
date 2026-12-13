import { define } from '../_kit.js';

/* 12 — Drawer sheet peek
   An article page with a bottom sheet caught at its peek height. Pull the
   handle, click it, or press the button to open it over the page; drag it
   down or press Escape to put it back. */

export const meta = {
  slug: 'drawer-sheet-peek',
  name: 'Drawer sheet peek',
  group: 'Layout, Grids & Accordions',
  blurb: 'A reading page with a bottom sheet resting at peek height. Pull the handle, click it or use the button to lift the sheet; drag it down or press Escape to seat it again, with the state named on the page.',
  hint: 'drag the handle'
};

const html = `
<div class="gx-dsp__stage" data-stage>
  <div class="gx-dsp__page">
    <div class="gx-dsp__meta"><span>FIELD NOTES / 12</span><span data-read>SHEET / PEEK</span></div>
    <p class="gx-dsp__kicker">Issue two</p>
    <h3 class="gx-dsp__head">The long<br />read</h3>
    <p class="gx-dsp__line" aria-hidden="true"></p>
    <p class="gx-dsp__line" aria-hidden="true"></p>
    <p class="gx-dsp__line gx-dsp__line--short" aria-hidden="true"></p>
    <button class="gx-dsp__btn" type="button" data-toggle aria-expanded="false">OPEN SOURCES</button>
  </div>
  <div class="gx-dsp__scrim" data-scrim aria-hidden="true"></div>
  <section class="gx-dsp__sheet" data-sheet aria-labelledby="gx-dsp-title">
    <div class="gx-dsp__handle" data-handle role="button" tabindex="0" aria-label="Toggle sources sheet">
      <span class="gx-dsp__bar" aria-hidden="true"></span>
    </div>
    <div class="gx-dsp__sheet-body">
      <div class="gx-dsp__sheet-head"><h4 id="gx-dsp-title">Notes &amp; sources</h4><span data-state>PEEK</span></div>
      <ul class="gx-dsp__list">
        <li><span>01</span>Type specimen — foundry proof, 1974</li>
        <li><span>02</span>Colour chip — vermilion, matte</li>
        <li><span>03</span>Masonry study — eight plates</li>
        <li><span>04</span>Easing reference — 0.16, 1, 0.3, 1</li>
        <li><span>05</span>Canvas weather — 60 fps loop</li>
      </ul>
      <p class="gx-dsp__fine">Drag the handle down, press Escape, or tap the scrim to close.</p>
    </div>
  </section>
</div>
`;

const css = `
.gx-dsp{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:#0C0C0C;container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-dsp *,.gx-dsp *::before,.gx-dsp *::after{box-sizing:border-box}
.gx-dsp__stage{position:absolute;inset:0;overflow:hidden}
.gx-dsp__page{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:34px 22px 96px}
.gx-dsp__meta{position:absolute;top:13px;left:22px;right:22px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-dsp__meta [data-read]{color:#FF5C39}
.gx-dsp__kicker{margin:0 0 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.2em;
  text-transform:uppercase;color:#8A8B84}
.gx-dsp__head{margin:0 0 14px;font-size:clamp(30px,9.6cqi,56px);font-weight:500;line-height:.94;letter-spacing:-.05em}
.gx-dsp__line{height:1px;background:rgba(242,239,233,.16);margin:0 0 8px;width:84%}
.gx-dsp__line--short{width:46%}
.gx-dsp__btn{appearance:none;margin-top:14px;align-self:flex-start;border:1px solid rgba(255,92,57,.42);background:transparent;
  color:#FF5C39;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.16em;padding:6px 9px;
  cursor:pointer;transition:.22s}
.gx-dsp__btn:hover{background:#FF5C39;color:#1A0A06}
.gx-dsp__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #F2EFE9}
.gx-dsp__scrim{position:absolute;inset:0;background:rgba(4,4,4,.5);opacity:0;pointer-events:none;transition:opacity .4s}
.gx-dsp__sheet{position:absolute;left:0;right:0;bottom:0;height:78%;transform:translateY(calc(100% - 74px));
  background:#F2EFE9;color:#141414;border-top:1px solid rgba(20,20,20,.2);
  transition:transform .52s cubic-bezier(.16,1,.3,1);display:flex;flex-direction:column;will-change:transform;
  box-shadow:0 -20px 50px rgba(0,0,0,.45)}
.gx-dsp__sheet.is-open{transform:translateY(0)}
.gx-dsp__handle{flex:none;display:grid;place-items:center;height:26px;cursor:grab;touch-action:none}
.gx-dsp__handle:active{cursor:grabbing}
.gx-dsp__handle:focus-visible{outline:none;box-shadow:inset 0 0 0 1px #FF5C39}
.gx-dsp__bar{width:42px;height:3px;background:rgba(20,20,20,.28)}
.gx-dsp__sheet-body{flex:1;min-height:0;overflow-y:auto;padding:2px 20px 18px}
.gx-dsp__sheet-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:6px 0 10px;
  border-bottom:1px solid rgba(20,20,20,.16)}
.gx-dsp__sheet-head h4{margin:0;font-size:15px;font-weight:500;letter-spacing:-.02em}
.gx-dsp__sheet-head span{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.18em;color:#A33A22}
.gx-dsp__sheet.is-open .gx-dsp__sheet-head span{color:#2E6B12}
.gx-dsp__list{list-style:none;margin:0;padding:0}
.gx-dsp__list li{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid rgba(20,20,20,.1);font-size:10px;
  letter-spacing:-.005em}
.gx-dsp__list li span{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;color:#8A7F72;flex:none}
.gx-dsp__fine{margin:12px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8A7F72}
.gx-dsp__stage.is-open .gx-dsp__scrim{opacity:1;pointer-events:auto}
@media (max-width:520px){.gx-dsp__page{padding:30px 16px 92px}.gx-dsp__meta{left:16px;right:16px}
  .gx-dsp__sheet{height:82%}.gx-dsp__sheet-body{padding:2px 16px 16px}}
`;

const twHtml = `
<div class="relative h-full min-h-[320px] w-full overflow-hidden bg-[#0C0C0C] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-0 flex flex-col justify-center px-[22px] pb-24 pt-[34px]">
    <div class="absolute inset-x-[22px] top-3 flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
      <span>FIELD NOTES / 12</span><span class="text-[#FF5C39]" data-read>SHEET / PEEK</span>
    </div>
    <p class="mb-1.5 font-mono text-[8px] uppercase tracking-[0.2em] text-[#8A8B84]">Issue two</p>
    <h3 class="mb-3.5 text-[clamp(30px,9.6cqi,56px)] font-medium leading-[0.94] tracking-[-0.05em]">The long<br />read</h3>
    <p class="mb-2 h-px w-[84%] bg-[rgba(242,239,233,0.16)]" aria-hidden="true"></p>
    <p class="mb-2 h-px w-[84%] bg-[rgba(242,239,233,0.16)]" aria-hidden="true"></p>
    <p class="mb-2 h-px w-[46%] bg-[rgba(242,239,233,0.16)]" aria-hidden="true"></p>
    <button class="mt-3.5 self-start border border-[rgba(255,92,57,0.42)] bg-transparent px-2 py-1.5 font-mono text-[8.5px] tracking-[0.16em] text-[#FF5C39] transition hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-toggle aria-expanded="false">OPEN SOURCES</button>
  </div>
  <div class="pointer-events-none absolute inset-0 bg-[rgba(4,4,4,0.5)] opacity-0 transition-opacity duration-300" data-scrim aria-hidden="true"></div>
  <section class="absolute inset-x-0 bottom-0 flex h-[78%] translate-y-[calc(100%-74px)] flex-col bg-[#F2EFE9] text-[#141414] shadow-[0_-20px_50px_rgba(0,0,0,0.45)] transition-transform duration-500" data-sheet aria-labelledby="gx-dsp-title">
    <div class="grid h-[26px] flex-none cursor-grab place-items-center [touch-action:none]" data-handle role="button" tabindex="0" aria-label="Toggle sources sheet">
      <span class="h-[3px] w-[42px] bg-[rgba(20,20,20,0.28)]" aria-hidden="true"></span>
    </div>
    <div class="min-h-0 flex-1 overflow-y-auto px-5 pb-4 pt-0.5">
      <div class="flex items-baseline justify-between gap-2.5 border-b border-[rgba(20,20,20,0.16)] pb-2.5 pt-1.5">
        <h4 class="m-0 text-[15px] font-medium tracking-[-0.02em]">Notes &amp; sources</h4><span class="font-mono text-[8px] tracking-[0.18em] text-[#A33A22]" data-state>PEEK</span>
      </div>
      <ul class="m-0 list-none p-0">
        <li class="flex gap-2.5 border-b border-[rgba(20,20,20,0.1)] py-2 text-[10px]"><span class="flex-none font-mono text-[8px] tracking-[0.12em] text-[#8A7F72]">01</span>Type specimen — foundry proof, 1974</li>
        <li class="flex gap-2.5 border-b border-[rgba(20,20,20,0.1)] py-2 text-[10px]"><span class="flex-none font-mono text-[8px] tracking-[0.12em] text-[#8A7F72]">02</span>Colour chip — vermilion, matte</li>
        <li class="flex gap-2.5 border-b border-[rgba(20,20,20,0.1)] py-2 text-[10px]"><span class="flex-none font-mono text-[8px] tracking-[0.12em] text-[#8A7F72]">03</span>Masonry study — eight plates</li>
        <li class="flex gap-2.5 border-b border-[rgba(20,20,20,0.1)] py-2 text-[10px]"><span class="flex-none font-mono text-[8px] tracking-[0.12em] text-[#8A7F72]">04</span>Easing reference — 0.16, 1, 0.3, 1</li>
        <li class="flex gap-2.5 border-b border-[rgba(20,20,20,0.1)] py-2 text-[10px]"><span class="flex-none font-mono text-[8px] tracking-[0.12em] text-[#8A7F72]">05</span>Canvas weather — 60 fps loop</li>
      </ul>
      <p class="mt-3 font-mono text-[7.5px] tracking-[0.08em] text-[#8A7F72]">Drag the handle down, press Escape, or tap the scrim to close.</p>
    </div>
  </section>
</div>
`;

const twCss = `
div[data-gx="drawer-sheet-peek"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="drawer-sheet-peek"] [data-sheet].is-open{transform:translateY(0)}
div[data-gx="drawer-sheet-peek"] [data-stage].is-open [data-scrim]{opacity:1;pointer-events:auto}
div[data-gx="drawer-sheet-peek"] [data-sheet].is-open [data-state]{color:#2E6B12}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const sheet = root.querySelector('[data-sheet]');
  const handle = root.querySelector('[data-handle]');
  const toggle = root.querySelector('[data-toggle]');
  const scrim = root.querySelector('[data-scrim]');
  const read = root.querySelector('[data-read]');
  const state = root.querySelector('[data-state]');
  if (!sheet || !handle) return () => {};
  const ac = new AbortController();
  let open = false;
  let dragging = false;
  let startY = 0;
  let startOffset = 0;
  let current = 0;
  let height = 100;

  const baseOffset = () => Math.max(0, sheet.getBoundingClientRect().height - 74);

  const paint = (value) => {
    current = value;
    sheet.style.transform = 'translateY(' + Math.max(0, value).toFixed(1) + 'px)';
  };

  const setOpen = (next) => {
    open = next;
    sheet.classList.toggle('is-open', open);
    stage.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.textContent = open ? 'CLOSE SOURCES' : 'OPEN SOURCES';
    handle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (read) read.textContent = open ? 'SHEET / OPEN' : 'SHEET / PEEK';
    if (state) state.textContent = open ? 'OPEN' : 'PEEK';
    if (!open) {
      sheet.style.transform = '';
      current = baseOffset();
    }
  };

  handle.addEventListener('pointerdown', (event) => {
    dragging = true;
    startY = event.clientY;
    height = baseOffset();
    startOffset = open ? 0 : height;
    sheet.style.transition = 'none';
    try { handle.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
  }, { signal: ac.signal });

  handle.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const delta = event.clientY - startY;
    paint(Math.min(height, Math.max(0, startOffset + delta)));
  }, { signal: ac.signal });

  const release = () => {
    if (!dragging) return;
    dragging = false;
    sheet.style.transition = '';
    const travel = Math.abs(current - startOffset);
    if (travel < 8) setOpen(!open);
    else setOpen(current < height * 0.55);
  };
  handle.addEventListener('pointerup', release, { signal: ac.signal });
  handle.addEventListener('pointercancel', release, { signal: ac.signal });

  const clickToggle = () => setOpen(!open);
  toggle.addEventListener('click', clickToggle, { signal: ac.signal });
  handle.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); clickToggle(); }
    if (event.key === 'Escape') setOpen(false);
  }, { signal: ac.signal });
  if (scrim) scrim.addEventListener('click', () => setOpen(false), { signal: ac.signal });

  const onKey = (event) => {
    if (event.key === 'Escape' && open) setOpen(false);
  };
  document.addEventListener('keydown', onKey, { signal: ac.signal });

  setOpen(false);

  return () => {
    ac.abort();
    sheet.style.removeProperty('transform');
    sheet.style.removeProperty('transition');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-dsp',
  componentName: 'DrawerSheetPeek'
});

export const mount = component.mount;
export const code = component.code;
export default component;

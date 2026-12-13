import { define } from '../_kit.js';

/* 11 — Split pane resizer
   Two editorial panes and one drag divider. The divider is a real
   separator control: draggable, arrow-key adjustable, double-click to
   reset, with the split percentage published as it moves. */

export const meta = {
  slug: 'split-pane-resizer',
  name: 'Split pane resizer',
  group: 'Layout, Grids & Accordions',
  blurb: 'Two panes and one drag divider. It is a proper separator control: drag it, step it with arrows, double-click to reset, and the split percentage is published as it moves.',
  hint: 'drag the divider'
};

const html = `
<div class="gx-spr__stage" data-stage>
  <div class="gx-spr__meta"><span>SPLIT / 11</span><span data-read>SPLIT 50 / 50</span></div>
  <div class="gx-spr__body" data-body>
    <div class="gx-spr__pane gx-spr__pane--a" data-pane-a>
      <span class="gx-spr__tag">EDITORIAL</span>
      <p class="gx-spr__word">Type</p>
      <p class="gx-spr__note">Column set · 42 characters · ragged right</p>
    </div>
    <div class="gx-spr__divider" data-divider role="separator" aria-orientation="vertical" aria-valuemin="22" aria-valuemax="78" aria-valuenow="50" aria-label="Resize panes" tabindex="0">
      <span class="gx-spr__grip" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
    <div class="gx-spr__pane gx-spr__pane--b" data-pane-b>
      <span class="gx-spr__tag">CANVAS</span>
      <p class="gx-spr__word">Light</p>
      <p class="gx-spr__note">Pixel ratio 2 · composite · 60 fps</p>
    </div>
  </div>
  <div class="gx-spr__foot"><span>MIN 22</span><span>DOUBLE-CLICK RESETS</span><span>MAX 78</span></div>
</div>
`;

const css = `
.gx-spr{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:#0B0B0B;container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-spr *,.gx-spr *::before,.gx-spr *::after{box-sizing:border-box}
.gx-spr__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:30px 16px 26px}
.gx-spr__meta{display:flex;justify-content:space-between;padding:0 2px 8px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-spr__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-spr__body{flex:1;min-height:0;display:flex;border:1px solid rgba(242,239,233,.12);background:#101010;overflow:hidden}
.gx-spr__pane{position:relative;display:flex;flex-direction:column;justify-content:flex-end;gap:4px;padding:12px;min-width:0;overflow:hidden}
.gx-spr__pane--a{flex:0 0 50%;background:linear-gradient(160deg,#F2EFE9,#DAD5C9);color:#141414}
.gx-spr__pane--b{flex:1 1 auto;background:radial-gradient(120% 120% at 80% 10%,#20201D,#0C0C0C 70%);color:#F2EFE9}
.gx-spr__tag{position:absolute;top:9px;left:11px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.2em;opacity:.55}
.gx-spr__word{margin:0;font-size:clamp(20px,6.4cqi,38px);font-weight:500;line-height:.95;letter-spacing:-.045em;white-space:nowrap}
.gx-spr__note{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;opacity:.6;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gx-spr__divider{position:relative;flex:0 0 14px;display:grid;place-items:center;cursor:col-resize;background:#0B0B0B;
  border-left:1px solid rgba(242,239,233,.12);border-right:1px solid rgba(242,239,233,.12);outline:none;touch-action:none}
.gx-spr__divider:hover,.gx-spr__divider:focus-visible{background:rgba(255,92,57,.16)}
.gx-spr__divider:focus-visible{box-shadow:inset 0 0 0 1px #FF5C39}
.gx-spr__grip{display:flex;flex-direction:column;gap:3px}
.gx-spr__grip i{display:block;width:2px;height:12px;background:#FF5C39;opacity:.8}
.gx-spr__divider:hover .gx-spr__grip i{opacity:1}
.gx-spr__foot{display:flex;justify-content:space-between;padding:8px 2px 0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7.5px;letter-spacing:.16em;color:#3F403B}
@media (max-width:520px){.gx-spr__stage{padding:28px 12px 22px}.gx-spr__note{display:none}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col overflow-hidden bg-[#0B0B0B] px-4 pb-6 pt-[30px] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="flex justify-between px-0.5 pb-2 font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>SPLIT / 11</span><span class="tabular-nums text-[#C8F065]" data-read>SPLIT 50 / 50</span>
  </div>
  <div class="flex min-h-0 flex-1 overflow-hidden border border-[rgba(242,239,233,0.12)] bg-[#101010]" data-body>
    <div class="relative flex min-w-0 flex-[0_0_50%] flex-col justify-end gap-1 overflow-hidden bg-[linear-gradient(160deg,#F2EFE9,#DAD5C9)] p-3 text-[#141414]" data-pane-a>
      <span class="absolute left-2.5 top-2 font-mono text-[7px] tracking-[0.2em] opacity-55">EDITORIAL</span>
      <p class="m-0 whitespace-nowrap text-[clamp(20px,6.4cqi,38px)] font-medium leading-[0.95] tracking-[-0.045em]">Type</p>
      <p class="m-0 truncate font-mono text-[7.5px] tracking-[0.08em] opacity-60">Column set · 42 characters · ragged right</p>
    </div>
    <div class="relative grid flex-[0_0_14px] cursor-col-resize place-items-center border-x border-[rgba(242,239,233,0.12)] bg-[#0B0B0B] hover:bg-[rgba(255,92,57,0.16)] [touch-action:none]" data-divider role="separator" aria-orientation="vertical" aria-valuemin="22" aria-valuemax="78" aria-valuenow="50" aria-label="Resize panes" tabindex="0">
      <span class="flex flex-col gap-[3px]" aria-hidden="true"><i class="block h-3 w-0.5 bg-[#FF5C39] opacity-80"></i><i class="block h-3 w-0.5 bg-[#FF5C39] opacity-80"></i><i class="block h-3 w-0.5 bg-[#FF5C39] opacity-80"></i></span>
    </div>
    <div class="relative flex min-w-0 flex-1 flex-col justify-end gap-1 overflow-hidden bg-[#0C0C0C] p-3 text-[#F2EFE9]" data-pane-b>
      <span class="absolute left-2.5 top-2 font-mono text-[7px] tracking-[0.2em] opacity-55">CANVAS</span>
      <p class="m-0 whitespace-nowrap text-[clamp(20px,6.4cqi,38px)] font-medium leading-[0.95] tracking-[-0.045em]">Light</p>
      <p class="m-0 truncate font-mono text-[7.5px] tracking-[0.08em] opacity-60">Pixel ratio 2 · composite · 60 fps</p>
    </div>
  </div>
  <div class="flex justify-between px-0.5 pt-2 font-mono text-[7.5px] tracking-[0.16em] text-[#3F403B]">
    <span>MIN 22</span><span>DOUBLE-CLICK RESETS</span><span>MAX 78</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="split-pane-resizer"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const body = root.querySelector('[data-body]');
  const paneA = root.querySelector('[data-pane-a]');
  const divider = root.querySelector('[data-divider]');
  const read = root.querySelector('[data-read]');
  if (!body || !divider || !paneA) return () => {};
  const ac = new AbortController();
  let pct = 50;
  let dragging = false;
  let lastPointer = { x: 0 };

  const apply = (value) => {
    pct = Math.min(78, Math.max(22, Math.round(value)));
    paneA.style.flexBasis = pct + '%';
    divider.setAttribute('aria-valuenow', String(pct));
    read.textContent = 'SPLIT ' + pct + ' / ' + (100 - pct);
  };

  const fromPointer = (clientX) => {
    const rect = body.getBoundingClientRect();
    apply(((clientX - rect.left) / rect.width) * 100);
  };

  divider.addEventListener('pointerdown', (event) => {
    dragging = true;
    lastPointer = { x: event.clientX };
    try { divider.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    document.documentElement.style.cursor = 'col-resize';
  }, { signal: ac.signal });

  divider.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    lastPointer = { x: event.clientX };
    fromPointer(event.clientX);
  }, { signal: ac.signal });

  const end = () => {
    dragging = false;
    document.documentElement.style.cursor = '';
  };
  divider.addEventListener('pointerup', end, { signal: ac.signal });
  divider.addEventListener('pointercancel', end, { signal: ac.signal });
  divider.addEventListener('pointerleave', (event) => {
    if (dragging && event.buttons === 0) end();
  }, { signal: ac.signal });

  divider.addEventListener('dblclick', () => apply(50), { signal: ac.signal });
  divider.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 10 : 2;
    if (event.key === 'ArrowLeft') { event.preventDefault(); apply(pct - step); }
    if (event.key === 'ArrowRight') { event.preventDefault(); apply(pct + step); }
    if (event.key === 'Home') { event.preventDefault(); apply(22); }
    if (event.key === 'End') { event.preventDefault(); apply(78); }
  }, { signal: ac.signal });

  apply(50);

  return () => {
    ac.abort();
    document.documentElement.style.cursor = '';
    paneA.style.removeProperty('flex-basis');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-spr',
  componentName: 'SplitPaneResizer'
});

export const mount = component.mount;
export const code = component.code;
export default component;

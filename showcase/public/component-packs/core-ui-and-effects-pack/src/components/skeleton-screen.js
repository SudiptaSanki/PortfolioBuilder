import { define } from '../_kit.js';

/* 17 — Skeleton screen
   A placeholder that holds the exact shape of the content it is
   waiting for, with a shimmer that stops under reduced motion. */

export const meta = {
  slug: 'skeleton-screen',
  name: 'Skeleton screen',
  group: 'Controls & Feedback',
  blurb: 'A shimmering placeholder shaped like the card it replaces, with a switch that swaps it for the loaded content and back.',
  hint: 'load it, then go back to the skeleton'
};

const html = `
<div class="gx-sk__stage" data-stage>
  <div class="gx-sk__bar">
    <span class="gx-sk__brand">PROFILE CARD</span>
    <span class="gx-sk__read" data-read>SKELETON</span>
  </div>

  <div class="gx-sk__card">
    <div class="gx-sk__skel" data-skel>
      <span class="gx-sk__sh gx-sk__sh--avatar"></span>
      <span class="gx-sk__skelLines">
        <span class="gx-sk__sh gx-sk__sh--line1"></span>
        <span class="gx-sk__sh gx-sk__sh--line2"></span>
      </span>
      <span class="gx-sk__sh gx-sk__sh--chart"></span>
      <span class="gx-sk__sh gx-sk__sh--row"></span>
      <span class="gx-sk__sh gx-sk__sh--row2"></span>
    </div>

    <div class="gx-sk__real" data-real hidden>
      <div class="gx-sk__head">
        <span class="gx-sk__avatar">MV</span>
        <div>
          <p class="gx-sk__name">Mara Voss</p>
          <p class="gx-sk__role">Print designer · Rotterdam</p>
        </div>
      </div>
      <svg class="gx-sk__spark" viewBox="0 0 120 34" preserveAspectRatio="none" aria-hidden="true">
        <polyline points="0,26 14,22 28,24 42,16 56,18 70,10 84,13 98,6 112,9 120,4" fill="none" stroke="#57D98A" stroke-width="1.4" />
      </svg>
      <p class="gx-sk__stat"><b>18</b> proofs this month <span>+4</span></p>
    </div>
  </div>

  <button class="gx-sk__toggle" type="button" data-toggle>Load content</button>
</div>
`;

const css = `
.gx-sk{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sk *,.gx-sk *::before,.gx-sk *::after{box-sizing:border-box}
.gx-sk__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-sk__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-sk__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-sk__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#57D98A}
.gx-sk__card{margin:16px 14px 0;padding:14px;border:1px solid rgba(226,238,250,.12);border-radius:4px;
  background:#0F141A;min-height:180px}
.gx-sk__skel{display:grid;grid-template-columns:auto 1fr;gap:10px 11px;align-items:center}
.gx-sk__skel[hidden]{display:none}
.gx-sk__sh{position:relative;display:block;overflow:hidden;background:#18202A;border-radius:2px}
.gx-sk__sh:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(226,238,250,.09),transparent);
  transform:translateX(-100%);animation:gx-sk-sheen 1.5s ease-in-out infinite}
.gx-sk__sh--avatar{width:38px;height:38px;border-radius:50%}
.gx-sk__skelLines{display:flex;flex-direction:column;gap:6px}
.gx-sk__sh--line1{height:9px;width:66%}
.gx-sk__sh--line2{height:7px;width:44%}
.gx-sk__sh--chart{grid-column:1 / -1;height:58px;margin-top:4px}
.gx-sk__sh--row{grid-column:1 / -1;height:8px;width:100%}
.gx-sk__sh--row2{grid-column:1 / -1;height:8px;width:72%}
@keyframes gx-sk-sheen{to{transform:translateX(100%)}}
.gx-sk__real[hidden]{display:none}
.gx-sk__head{display:flex;align-items:center;gap:10px}
.gx-sk__avatar{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;flex:none;
  background:rgba(53,224,208,.14);border:1px solid rgba(53,224,208,.5);color:#8FF3E9;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;letter-spacing:.04em}
.gx-sk__name{margin:0;font-size:12.5px;font-weight:500;letter-spacing:-.01em}
.gx-sk__role{margin:2px 0 0;font-size:9.5px;color:#8593A3}
.gx-sk__spark{width:100%;height:44px;margin:12px 0 6px}
.gx-sk__stat{margin:0;font-size:10px;color:#8593A3;font-family:'Commit Mono',ui-monospace,monospace}
.gx-sk__stat b{color:#E9EFF6;font-weight:400}
.gx-sk__stat span{color:#57D98A;margin-left:5px}
.gx-sk__toggle{appearance:none;margin:12px 14px;border:1px solid rgba(53,224,208,.5);background:transparent;
  color:#8FF3E9;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.12em;
  text-transform:uppercase;padding:9px;border-radius:2px;cursor:pointer;transition:background .2s}
.gx-sk__toggle:hover{background:rgba(53,224,208,.1)}
@media (prefers-reduced-motion:reduce){.gx-sk__sh:after{animation:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">PROFILE CARD</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#57D98A]" data-read>SKELETON</span>
  </div>
  <div class="mx-3.5 mt-4 min-h-[180px] rounded border border-[rgba(226,238,250,0.12)] bg-[#0F141A] p-3.5">
    <div class="gx-sk__skel grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2.5" data-skel>
      <span class="gx-sk__sh block h-[38px] w-[38px] rounded-full bg-[#18202A]"></span>
      <span class="flex flex-col gap-1.5"><span class="gx-sk__sh block h-[9px] w-2/3 bg-[#18202A]"></span><span class="gx-sk__sh block h-[7px] w-[44%] bg-[#18202A]"></span></span>
      <span class="gx-sk__sh col-span-2 mt-1 block h-[58px] bg-[#18202A]"></span>
      <span class="gx-sk__sh col-span-2 block h-2 w-full bg-[#18202A]"></span>
      <span class="gx-sk__sh col-span-2 block h-2 w-[72%] bg-[#18202A]"></span>
    </div>
    <div class="gx-sk__real" data-real hidden>
      <div class="flex items-center gap-2.5">
        <span class="grid h-[38px] w-[38px] flex-none place-items-center rounded-full border border-[rgba(53,224,208,0.5)] bg-[rgba(53,224,208,0.14)] font-mono text-[10px] text-[#8FF3E9]">MV</span>
        <div>
          <p class="m-0 text-[12.5px] font-medium tracking-[-0.01em]">Mara Voss</p>
          <p class="m-0 mt-0.5 text-[9.5px] text-[#8593A3]">Print designer · Rotterdam</p>
        </div>
      </div>
      <svg class="my-3 mb-1.5 h-[44px] w-full" viewBox="0 0 120 34" preserveAspectRatio="none" aria-hidden="true">
        <polyline points="0,26 14,22 28,24 42,16 56,18 70,10 84,13 98,6 112,9 120,4" fill="none" stroke="#57D98A" stroke-width="1.4" />
      </svg>
      <p class="m-0 font-mono text-[10px] text-[#8593A3]"><b class="font-normal text-[#E9EFF6]">18</b> proofs this month <span class="ml-1.5 text-[#57D98A]">+4</span></p>
    </div>
  </div>
  <button class="mx-3.5 mt-3 rounded-sm border border-[rgba(53,224,208,0.5)] bg-transparent py-2.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#8FF3E9] hover:bg-[rgba(53,224,208,0.1)]" type="button" data-toggle>Load content</button>
</div>
`;

const twCss = `
div[data-gx="skeleton-screen"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sk__sh{position:relative;overflow:hidden;border-radius:2px}
.gx-sk__sh:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(226,238,250,0.09),transparent);transform:translateX(-100%);animation:gx-sk-sheen 1.5s ease-in-out infinite}
@keyframes gx-sk-sheen{to{transform:translateX(100%)}}
.gx-sk__skel[hidden],.gx-sk__real[hidden]{display:none}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const skel = root.querySelector('[data-skel]');
  const real = root.querySelector('[data-real]');
  const toggle = root.querySelector('[data-toggle]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let loaded = false;

  function paint() {
    skel.hidden = loaded;
    real.hidden = !loaded;
    toggle.textContent = loaded ? 'Back to skeleton' : 'Load content';
    read.textContent = loaded ? 'LOADED' : 'SKELETON';
    stage.dataset.state = loaded ? 'loaded' : 'skeleton';
  }

  toggle.addEventListener('click', () => {
    loaded = !loaded;
    paint();
  }, { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-sk',
  componentName: 'SkeletonScreen'
});

export const mount = component.mount;
export const code = component.code;
export default component;

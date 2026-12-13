import { define } from '../_kit.js';

/* 21 — Wireframe dim toggle
   A switch that dims a solid object down to its construction wireframe and
   back. The fill fades out, the edges go dashed, the dimensions stay. */

export const meta = {
  slug: 'wireframe-dim-toggle',
  name: 'Wireframe dim toggle',
  group: 'Interactive Controls & Micro-UI',
  blurb: 'A switch that dims a solid object down to its construction wireframe and back: the fill fades out, the edges go dashed, the dimensions stay put.',
  hint: 'switch wire / solid'
};

const html = `
<div class="gx-wd__stage">
  <div class="gx-wd__top"><span>DIM / 21</span><span>2 STATES · 1 SWITCH</span></div>
  <div class="gx-wd__view" data-view>
    <svg class="gx-wd__cube" viewBox="0 0 200 200" aria-hidden="true">
      <g class="gx-wd__solid">
        <polygon class="gx-wd__top-face" points="100,26 170,66 100,106 30,66" />
        <polygon class="gx-wd__left-face" points="30,66 100,106 100,176 30,136" />
        <polygon class="gx-wd__right-face" points="170,66 170,136 100,176 100,106" />
      </g>
      <g class="gx-wd__wire">
        <path d="M100 26 L170 66 L170 136 L100 176 L30 136 L30 66 Z" />
        <path d="M100 26 L100 106 M30 66 L100 106 L170 66 M100 106 L100 176" />
        <path d="M65 46 L135 86 L135 156 L65 116 Z" />
        <path d="M65 46 L65 116 M135 86 L135 156 M65 116 L135 156" />
      </g>
    </svg>
    <span class="gx-wd__dim gx-wd__dim--x">1200</span>
    <span class="gx-wd__dim gx-wd__dim--y">900</span>
  </div>
  <div class="gx-wd__bar">
    <span class="gx-wd__side">WIRE</span>
    <button class="gx-wd__switch" type="button" role="switch" aria-checked="false" data-switch aria-label="Dim the solid down to its wireframe">
      <i></i>
    </button>
    <span class="gx-wd__side gx-wd__side--on">SOLID</span>
    <span class="gx-wd__read" data-read>WIREFRAME</span>
  </div>
  <div class="gx-wd__foot"><span>FILL 0% · EDGE 100%</span><span>1 OBJECT</span></div>
</div>
`;

const css = `
.gx-wd{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(120% 130% at 50% 0%,#16181A 0%,#0E0F10 58%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-wd *,.gx-wd *::before,.gx-wd *::after{box-sizing:border-box}
.gx-wd__stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:40px 20px 36px}
.gx-wd__top,.gx-wd__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-wd__top{top:16px}
.gx-wd__foot{bottom:16px}
.gx-wd__view{position:relative;width:min(56%,220px);aspect-ratio:1}
.gx-wd__cube{display:block;width:100%;height:100%;overflow:visible}
.gx-wd__solid polygon{transition:fill .6s,opacity .6s,stroke .6s;stroke:rgba(127,216,232,.35);stroke-width:1}
.gx-wd__top-face{fill:rgba(237,235,230,.16)}
.gx-wd__left-face{fill:rgba(127,216,232,.16)}
.gx-wd__right-face{fill:rgba(237,235,230,.06)}
.gx-wd__wire path{fill:none;stroke:rgba(237,235,230,.42);stroke-width:1;transition:opacity .5s,stroke .5s}
.gx-wd__wire path:nth-child(2){stroke-dasharray:3 4;opacity:.6}
.gx-wd__wire path:nth-child(3),.gx-wd__wire path:nth-child(4){stroke:rgba(127,216,232,.55);stroke-dasharray:2 3;opacity:.75}
.gx-wd__view.is-solid .gx-wd__solid polygon{opacity:.95;stroke:rgba(237,235,230,.28)}
.gx-wd__view.is-solid .gx-wd__wire path{opacity:0}
.gx-wd__dim{position:absolute;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;color:#7FD8E8;
  transition:color .4s,opacity .4s}
.gx-wd__dim::before{content:"";position:absolute;background:rgba(127,216,232,.4)}
.gx-wd__dim--x{right:0;bottom:6%;}
.gx-wd__dim--x::before{right:0;top:-7px;width:64px;height:1px}
.gx-wd__dim--y{left:-14px;top:46%;writing-mode:vertical-rl}
.gx-wd__dim--y::before{left:6px;top:-4px;width:1px;height:44px}
.gx-wd__bar{display:flex;align-items:center;gap:10px}
.gx-wd__side{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#6E6F6A;transition:color .3s}
.gx-wd__side--on{color:#8C8D87}
.gx-wd__read{margin-left:8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#7FD8E8}
.gx-wd__switch{position:relative;width:54px;height:28px;border:1px solid rgba(237,235,230,.24);border-radius:999px;
  background:rgba(237,235,230,.03);cursor:pointer;padding:0;transition:border-color .3s,background .3s}
.gx-wd__switch i{position:absolute;left:4px;top:3px;width:20px;height:20px;border-radius:50%;background:#8C8D87;
  transition:transform .42s cubic-bezier(.16,1,.3,1),background .3s}
.gx-wd__switch[aria-checked="true"]{border-color:rgba(127,216,232,.6);background:rgba(127,216,232,.12)}
.gx-wd__switch[aria-checked="true"] i{transform:translateX(26px);background:#7FD8E8}
.gx-wd__switch:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(127,216,232,.4)}
@media (max-width:520px){.gx-wd__view{width:min(64%,200px)}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col items-center justify-center gap-2.5 overflow-hidden bg-[#0E0E0E] px-5 pb-9 pt-10 text-[#EDEBE6]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>DIM / 21</span><span>2 STATES · 1 SWITCH</span>
  </div>
  <div class="relative aspect-square w-[min(64%,200px)]" data-view>
    <svg class="block h-full w-full overflow-visible" viewBox="0 0 200 200" aria-hidden="true">
      <g class="transition-opacity duration-500"><polygon points="100,26 170,66 100,106 30,66" fill="rgba(237,235,230,0.16)" stroke="rgba(127,216,232,0.35)" stroke-width="1" /><polygon points="30,66 100,106 100,176 30,136" fill="rgba(127,216,232,0.16)" stroke="rgba(127,216,232,0.35)" stroke-width="1" /><polygon points="170,66 170,136 100,176 100,106" fill="rgba(237,235,230,0.06)" stroke="rgba(127,216,232,0.35)" stroke-width="1" /></g>
      <g class="stroke-[rgba(237,235,230,0.42)] transition-opacity duration-500" fill="none" stroke-width="1"><path d="M100 26 L170 66 L170 136 L100 176 L30 136 L30 66 Z" /><path d="M100 26 L100 106 M30 66 L100 106 L170 66 M100 106 L100 176" stroke-dasharray="3 4" /><path d="M65 46 L135 86 L135 156 L65 116 Z" stroke="rgba(127,216,232,0.55)" stroke-dasharray="2 3" /><path d="M65 46 L65 116 M135 86 L135 156 M65 116 L135 156" stroke="rgba(127,216,232,0.55)" stroke-dasharray="2 3" /></g>
    </svg>
    <span class="absolute bottom-[6%] right-0 font-mono text-[8px] tracking-[0.12em] text-[#7FD8E8]">1200</span>
    <span class="absolute left-[-14px] top-[46%] font-mono text-[8px] tracking-[0.12em] text-[#7FD8E8] [writing-mode:vertical-rl]">900</span>
  </div>
  <div class="flex items-center gap-2.5">
    <span class="font-mono text-[8px] tracking-[0.16em] text-[#6E6F6A]">WIRE</span>
    <button class="relative h-7 w-[54px] rounded-full border border-[rgba(237,235,230,0.24)] bg-[rgba(237,235,230,0.03)] p-0" type="button" role="switch" aria-checked="false" data-switch aria-label="Dim the solid down to its wireframe"><i class="absolute left-1 top-[3px] block h-5 w-5 rounded-full bg-[#8C8D87] transition-transform duration-[420ms] ease-[cubic-bezier(.16,1,.3,1)]"></i></button>
    <span class="font-mono text-[8px] tracking-[0.16em] text-[#8C8D87]">SOLID</span>
    <span class="ml-2 font-mono text-[8px] tracking-[0.14em] text-[#7FD8E8]" data-read>WIREFRAME</span>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>FILL 0% · EDGE 100%</span><span>1 OBJECT</span>
  </div>
</div>
`;

const twCss = `
.gx-wd{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-wd [data-view].is-solid svg g:first-of-type{opacity:.95}
.gx-wd [data-view].is-solid svg g:nth-of-type(2){opacity:0}
.gx-wd [data-switch][aria-checked="true"]{border-color:rgba(127,216,232,.6);background:rgba(127,216,232,.12)}
.gx-wd [data-switch][aria-checked="true"] i{transform:translateX(26px);background:#7FD8E8}
`;

function setup(root) {
  const view = root.querySelector('[data-view]');
  const toggle = root.querySelector('[data-switch]');
  const read = root.querySelector('[data-read]');
  if (!view || !toggle) return () => {};
  const ac = new AbortController();

  const paint = (solid) => {
    view.classList.toggle('is-solid', solid);
    toggle.setAttribute('aria-checked', solid ? 'true' : 'false');
    if (read) read.textContent = solid ? 'SOLID' : 'WIREFRAME';
  };

  toggle.addEventListener('click', () => paint(toggle.getAttribute('aria-checked') !== 'true'), { signal: ac.signal });

  return () => {
    ac.abort();
    view.classList.remove('is-solid');
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-wd',
  componentName: 'WireframeDimToggle'
});

export const mount = component.mount;
export const code = component.code;
export default component;

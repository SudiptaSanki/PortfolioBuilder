import { define } from '../_kit.js';

/* 07 — Wireframe active gallery
   Six elevations drawn as hairline wireframes. The active plate draws itself
   in accent ink while the rest drop to dotted construction lines. */

export const meta = {
  slug: 'wireframe-active-gallery',
  name: 'Wireframe active gallery',
  group: 'Architectural Index & Layout',
  blurb: 'Six elevations in hairline ink. One plate is active: its lines draw themselves and its caption lifts, while the others drop back to dotted construction lines.',
  hint: 'hover or tab the plates'
};

const plate = (n, title, drawing) => `
    <button class="gx-wg__plate" type="button" data-plate aria-pressed="false">
      <svg class="gx-wg__svg" viewBox="0 0 120 78" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${drawing}
      </svg>
      <span class="gx-wg__idx">${n}</span>
      <span class="gx-wg__cap">${title}</span>
    </button>`;

const drawingA = `
        <g class="gx-wg__draw">
          <path d="M12 66 H108 M12 66 V18 H46 V66 M46 18 V10 H82 V66 M82 40 H108 V66" data-draw />
          <path d="M58 18 V66 M58 30 H82 M12 30 H46 M20 30 V66 M88 40 V66" data-draw />
          <path d="M12 8 H108 M12 8 V6 M46 8 V6 M82 8 V6 M108 8 V6" data-draw />
        </g>`;
const drawingB = `
        <g class="gx-wg__draw">
          <path d="M18 66 V26 L60 12 L102 26 V66 Z" data-draw />
          <path d="M36 66 V40 H60 V66 M60 12 V40 M78 40 H96 V66 M18 46 H36" data-draw />
          <path d="M60 12 L60 4 M52 4 H68" data-draw />
        </g>`;
const drawingC = `
        <g class="gx-wg__draw">
          <path d="M10 66 H110 M10 66 V34 M110 66 V22 M10 34 H110 V22" data-draw />
          <path d="M24 34 V66 M40 34 V66 M56 34 V66 M72 34 V66 M88 34 V66 M24 50 H88" data-draw />
          <path d="M10 22 L110 12 M10 12 L110 22" data-draw />
        </g>`;

const html = `
<div class="gx-wg__stage">
  <div class="gx-wg__top"><span>ELEVATIONS / 07</span><span>6 PLATES · 1 ACTIVE</span></div>
  <div class="gx-wg__grid" data-grid>${plate('01', 'Section A · Court', drawingA)}${plate('02', 'Section B · Gable', drawingB)}${plate('03', 'Section C · Bay', drawingC)}${plate('04', 'Section D · Court', drawingA)}${plate('05', 'Section E · Gable', drawingB)}${plate('06', 'Section F · Bay', drawingC)}
  </div>
  <div class="gx-wg__foot"><span>PLAN 1:100 · REV C</span><span data-read>01 · SECTION A</span></div>
</div>
`;

const css = `
.gx-wg{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(130% 120% at 50% 0%,#141718 0%,#0E0F10 60%,#090A0A 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-wg *,.gx-wg *::before,.gx-wg *::after{box-sizing:border-box}
.gx-wg__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:34px 16px 34px}
.gx-wg__top,.gx-wg__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-wg__top{top:16px}
.gx-wg__foot{bottom:16px}
.gx-wg__foot [data-read]{color:#7FD8E8}
.gx-wg__grid{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:7px;flex:1;min-height:0}
.gx-wg__plate{position:relative;border:1px solid rgba(237,235,230,.13);background:rgba(237,235,230,.012);
  padding:0;cursor:pointer;overflow:hidden;border-radius:2px;transition:border-color .35s,background .35s;color:inherit}
.gx-wg__plate::after{content:"";position:absolute;inset:5px;border:1px dashed rgba(237,235,230,.10);
  opacity:1;transition:opacity .35s;pointer-events:none}
.gx-wg__plate.is-active{border-color:rgba(127,216,232,.55);background:rgba(127,216,232,.045)}
.gx-wg__plate.is-active::after{opacity:0}
.gx-wg__plate:focus-visible{outline:none;box-shadow:0 0 0 1px #7FD8E8 inset}
.gx-wg__svg{position:absolute;inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);overflow:visible}
.gx-wg__svg path{fill:none;stroke:rgba(237,235,230,.30);stroke-width:1.1;vector-effect:non-scaling-stroke;
  transition:stroke .35s}
.gx-wg__plate:not(.is-active) .gx-wg__svg path{stroke-dasharray:2 3;stroke:rgba(237,235,230,.28)}
.gx-wg__plate.is-active .gx-wg__svg path{stroke:#7FD8E8}
.gx-wg__idx{position:absolute;top:6px;left:8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.12em;color:#6E6F6A;transition:color .35s}
.gx-wg__plate.is-active .gx-wg__idx{color:#7FD8E8}
.gx-wg__cap{position:absolute;left:8px;right:8px;bottom:6px;text-align:left;font-size:10px;letter-spacing:-.005em;
  color:#9C9D97;transform:translateY(14px);opacity:0;transition:transform .45s cubic-bezier(.16,1,.3,1),opacity .35s}
.gx-wg__plate.is-active .gx-wg__cap{transform:none;opacity:1;color:#EDEBE6}
@media (max-width:520px){.gx-wg__stage{padding:30px 12px 30px}.gx-wg__cap{font-size:9px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col overflow-hidden bg-[#0E0E0E] px-4 pt-[34px] pb-[34px] text-[#EDEBE6]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>ELEVATIONS / 07</span><span>6 PLATES · 1 ACTIVE</span>
  </div>
  <div class="grid flex-1 grid-cols-3 grid-rows-2 gap-[7px]" data-grid>
    <button class="group relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[rgba(237,235,230,0.012)] p-0 text-inherit transition-colors hover:border-[#7FD8E8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7FD8E8]" type="button" data-plate aria-pressed="false">
      <svg class="absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)]" viewBox="0 0 120 78" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path class="stroke-[rgba(237,235,230,0.3)] group-hover:stroke-[#7FD8E8]" d="M12 66 H108 M12 66 V18 H46 V66 M46 18 V10 H82 V66 M82 40 H108 V66 M58 18 V66 M58 30 H82 M12 30 H46 M20 30 V66 M88 40 V66" fill="none" stroke-width="1.1" /></svg>
      <span class="absolute left-2 top-1.5 font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A] group-hover:text-[#7FD8E8]">01</span>
      <span class="absolute inset-x-2 bottom-1.5 text-left text-[10px] text-[#EDEBE6] opacity-0 transition-opacity group-hover:opacity-100">Section A · Court</span>
    </button>
    <button class="group relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[rgba(237,235,230,0.012)] p-0 text-inherit transition-colors hover:border-[#7FD8E8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7FD8E8]" type="button" data-plate aria-pressed="false">
      <svg class="absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)]" viewBox="0 0 120 78" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path class="stroke-[rgba(237,235,230,0.3)] group-hover:stroke-[#7FD8E8]" d="M18 66 V26 L60 12 L102 26 V66 Z M36 66 V40 H60 V66 M60 12 V40 M78 40 H96 V66 M18 46 H36 M60 12 L60 4 M52 4 H68" fill="none" stroke-width="1.1" /></svg>
      <span class="absolute left-2 top-1.5 font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A] group-hover:text-[#7FD8E8]">02</span>
      <span class="absolute inset-x-2 bottom-1.5 text-left text-[10px] text-[#EDEBE6] opacity-0 transition-opacity group-hover:opacity-100">Section B · Gable</span>
    </button>
    <button class="group relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[rgba(237,235,230,0.012)] p-0 text-inherit transition-colors hover:border-[#7FD8E8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7FD8E8]" type="button" data-plate aria-pressed="false">
      <svg class="absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)]" viewBox="0 0 120 78" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path class="stroke-[rgba(237,235,230,0.3)] group-hover:stroke-[#7FD8E8]" d="M10 66 H110 M10 66 V34 M110 66 V22 M10 34 H110 V22 M24 34 V66 M40 34 V66 M56 34 V66 M72 34 V66 M88 34 V66 M24 50 H88 M10 22 L110 12 M10 12 L110 22" fill="none" stroke-width="1.1" /></svg>
      <span class="absolute left-2 top-1.5 font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A] group-hover:text-[#7FD8E8]">03</span>
      <span class="absolute inset-x-2 bottom-1.5 text-left text-[10px] text-[#EDEBE6] opacity-0 transition-opacity group-hover:opacity-100">Section C · Bay</span>
    </button>
    <button class="group relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[rgba(237,235,230,0.012)] p-0 text-inherit transition-colors hover:border-[#7FD8E8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7FD8E8]" type="button" data-plate aria-pressed="false">
      <svg class="absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)]" viewBox="0 0 120 78" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path class="stroke-[rgba(237,235,230,0.3)] group-hover:stroke-[#7FD8E8]" d="M12 66 H108 M12 66 V18 H46 V66 M46 18 V10 H82 V66 M82 40 H108 V66 M58 18 V66 M58 30 H82 M12 30 H46 M20 30 V66 M88 40 V66" fill="none" stroke-width="1.1" /></svg>
      <span class="absolute left-2 top-1.5 font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A] group-hover:text-[#7FD8E8]">04</span>
      <span class="absolute inset-x-2 bottom-1.5 text-left text-[10px] text-[#EDEBE6] opacity-0 transition-opacity group-hover:opacity-100">Section D · Court</span>
    </button>
    <button class="group relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[rgba(237,235,230,0.012)] p-0 text-inherit transition-colors hover:border-[#7FD8E8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7FD8E8]" type="button" data-plate aria-pressed="false">
      <svg class="absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)]" viewBox="0 0 120 78" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path class="stroke-[rgba(237,235,230,0.3)] group-hover:stroke-[#7FD8E8]" d="M18 66 V26 L60 12 L102 26 V66 Z M36 66 V40 H60 V66 M60 12 V40 M78 40 H96 V66 M18 46 H36 M60 12 L60 4 M52 4 H68" fill="none" stroke-width="1.1" /></svg>
      <span class="absolute left-2 top-1.5 font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A] group-hover:text-[#7FD8E8]">05</span>
      <span class="absolute inset-x-2 bottom-1.5 text-left text-[10px] text-[#EDEBE6] opacity-0 transition-opacity group-hover:opacity-100">Section E · Gable</span>
    </button>
    <button class="group relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[rgba(237,235,230,0.012)] p-0 text-inherit transition-colors hover:border-[#7FD8E8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7FD8E8]" type="button" data-plate aria-pressed="false">
      <svg class="absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)]" viewBox="0 0 120 78" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path class="stroke-[rgba(237,235,230,0.3)] group-hover:stroke-[#7FD8E8]" d="M10 66 H110 M10 66 V34 M110 66 V22 M10 34 H110 V22 M24 34 V66 M40 34 V66 M56 34 V66 M72 34 V66 M88 34 V66 M24 50 H88 M10 22 L110 12 M10 12 L110 22" fill="none" stroke-width="1.1" /></svg>
      <span class="absolute left-2 top-1.5 font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A] group-hover:text-[#7FD8E8]">06</span>
      <span class="absolute inset-x-2 bottom-1.5 text-left text-[10px] text-[#EDEBE6] opacity-0 transition-opacity group-hover:opacity-100">Section F · Bay</span>
    </button>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>PLAN 1:100 · REV C</span><span class="text-[#7FD8E8]" data-read>01 · SECTION A</span>
  </div>
</div>
`;

const twCss = `
.gx-wg{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const grid = root.querySelector('[data-grid]');
  const plates = Array.from(root.querySelectorAll('[data-plate]'));
  const read = root.querySelector('[data-read]');
  if (!grid || !plates.length) return () => {};
  const ac = new AbortController();

  const activate = (plate) => {
    plates.forEach((item) => {
      const on = item === plate;
      item.classList.toggle('is-active', on);
      item.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (read) {
      const label = plate.querySelector('.gx-wg__cap');
      read.textContent = plate.querySelector('.gx-wg__idx').textContent + ' · ' + (label ? label.textContent.toUpperCase() : '');
    }
  };

  plates.forEach((plate, index) => {
    plate.addEventListener('pointerenter', () => activate(plate), { signal: ac.signal });
    plate.addEventListener('focus', () => activate(plate), { signal: ac.signal });
    plate.addEventListener('click', () => activate(plate), { signal: ac.signal });
    plate.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + plates.length) % plates.length;
      plates[next].focus();
    }, { signal: ac.signal });
  });

  const first = plates.find((plate) => plate.classList.contains('is-active')) || plates[0];
  activate(first);

  return () => {
    ac.abort();
    plates.forEach((plate) => plate.classList.remove('is-active'));
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-wg',
  componentName: 'WireframeActiveGallery'
});

export const mount = component.mount;
export const code = component.code;
export default component;

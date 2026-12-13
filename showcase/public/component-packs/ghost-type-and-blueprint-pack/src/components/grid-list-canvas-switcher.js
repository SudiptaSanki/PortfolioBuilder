import { define } from '../_kit.js';

/* 10 — Grid / list canvas switcher
   The same eight records in two canvases. Switching runs a FLIP pass, so
   every tile travels from its old slot to its new one instead of blinking. */

export const meta = {
  slug: 'grid-list-canvas-switcher',
  name: 'Grid / list canvas switcher',
  group: 'Architectural Index & Layout',
  blurb: 'Eight records, two canvases. Switching modes runs a FLIP pass so each tile travels from its old slot to its new one instead of blinking there.',
  hint: 'switch grid / list'
};

const item = (i, name, tag, swatch) => `
        <button class="gx-gl__item" type="button" data-item>
          <span class="gx-gl__swatch gx-gl__swatch--${swatch}"></span>
          <span class="gx-gl__name">${name}</span>
          <span class="gx-gl__tag">${String(i).padStart(2, '0')} · ${tag}</span>
        </button>`;

const html = `
<div class="gx-gl__stage">
  <div class="gx-gl__bar">
    <span class="gx-gl__label">VIEW / 10</span>
    <div class="gx-gl__seg" role="group" aria-label="Layout mode">
      <button class="gx-gl__mode is-on" type="button" data-mode="grid" aria-pressed="true">Grid</button>
      <button class="gx-gl__mode" type="button" data-mode="list" aria-pressed="false">List</button>
    </div>
  </div>
  <div class="gx-gl__items" data-items>${item(1, 'Atrium', 'CIVIC', 1)}${item(2, 'Stair', 'CORE', 2)}${item(3, 'Bench', 'OBJECT', 3)}${item(4, 'Lamp', 'OBJECT', 4)}${item(5, 'Court', 'EXTERIOR', 5)}${item(6, 'Vault', 'CORE', 6)}${item(7, 'Rail', 'DETAIL', 7)}${item(8, 'Sill', 'DETAIL', 8)}
  </div>
  <div class="gx-gl__foot"><span>8 RECORDS · FLIP PASS</span><span data-read>GRID · 4 × 2</span></div>
</div>
`;

const css = `
.gx-gl{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(140% 120% at 80% 0%,#16181A 0%,#0E0F10 58%,#090A0A 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-gl *,.gx-gl *::before,.gx-gl *::after{box-sizing:border-box}
.gx-gl__stage{position:absolute;inset:0;display:flex;flex-direction:column;gap:10px;padding:38px 16px 34px}
.gx-gl__bar{display:flex;align-items:center;justify-content:space-between;gap:10px}
.gx-gl__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-gl__seg{display:flex;border:1px solid rgba(237,235,230,.16);border-radius:2px;overflow:hidden}
.gx-gl__mode{appearance:none;border:0;background:transparent;color:#9C9D97;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:9px;letter-spacing:.14em;text-transform:uppercase;padding:8px 12px;min-height:32px;cursor:pointer;transition:background .3s,color .3s}
.gx-gl__mode.is-on{background:#EDEBE6;color:#0E0E0E}
.gx-gl__mode:focus-visible{outline:none;box-shadow:0 0 0 1px #7FD8E8 inset}
.gx-gl__items{flex:1;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:6px;min-height:0}
.gx-gl__item{display:flex;flex-direction:column;gap:6px;padding:7px;border:1px solid rgba(237,235,230,.12);
  background:rgba(237,235,230,.015);border-radius:2px;color:inherit;font:inherit;text-align:left;cursor:pointer;
  overflow:hidden;transition:border-color .3s,background .3s;will-change:transform}
.gx-gl__item:hover{border-color:rgba(127,216,232,.5);background:rgba(127,216,232,.05)}
.gx-gl__item:focus-visible{outline:none;box-shadow:0 0 0 1px #7FD8E8 inset}
.gx-gl__swatch{flex:1;min-height:18px;border-radius:1px;background:linear-gradient(140deg,rgba(237,235,230,.22),rgba(237,235,230,.04))}
.gx-gl__swatch--2{background:linear-gradient(140deg,rgba(127,216,232,.38),rgba(127,216,232,.05))}
.gx-gl__swatch--3{background:linear-gradient(140deg,rgba(227,166,92,.36),rgba(227,166,92,.05))}
.gx-gl__swatch--4{background:linear-gradient(140deg,rgba(237,235,230,.34),rgba(237,235,230,.03))}
.gx-gl__swatch--5{background:repeating-linear-gradient(90deg,rgba(237,235,230,.18) 0 1px,transparent 1px 6px),linear-gradient(140deg,rgba(127,216,232,.2),rgba(14,15,16,.4))}
.gx-gl__swatch--6{background:repeating-linear-gradient(0deg,rgba(237,235,230,.16) 0 1px,transparent 1px 7px),linear-gradient(140deg,rgba(227,166,92,.22),rgba(14,15,16,.4))}
.gx-gl__swatch--7{background:linear-gradient(140deg,rgba(127,216,232,.12),rgba(237,235,230,.26))}
.gx-gl__swatch--8{background:linear-gradient(140deg,rgba(237,235,230,.12),rgba(227,166,92,.28))}
.gx-gl__name{font-size:12.5px;font-weight:500;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gx-gl__tag{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;color:#777873;white-space:nowrap}
.gx-gl__items.is-list{grid-template-columns:1fr;grid-auto-rows:auto;gap:4px}
.gx-gl__items.is-list .gx-gl__item{flex-direction:row;align-items:center;padding:8px 10px}
.gx-gl__items.is-list .gx-gl__swatch{flex:none;width:26px;height:18px;min-height:0}
.gx-gl__items.is-list .gx-gl__name{flex:1;font-size:13px}
.gx-gl__items.is-list .gx-gl__tag{order:3}
.gx-gl__foot{position:absolute;left:20px;right:20px;bottom:16px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-gl__foot [data-read]{color:#7FD8E8}
@media (max-width:520px){.gx-gl__items{grid-template-columns:repeat(2,1fr)}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col gap-2.5 overflow-hidden bg-[#0E0E0E] px-4 pt-[38px] pb-[34px] text-[#EDEBE6]" data-stage>
  <div class="flex items-center justify-between gap-2.5">
    <span class="font-mono text-[9px] tracking-[0.16em] text-[#777873]">VIEW / 10</span>
    <div class="flex overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.16)]" role="group" aria-label="Layout mode">
      <button class="min-h-[32px] bg-[#EDEBE6] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#0E0E0E]" type="button" data-mode="grid" aria-pressed="true">Grid</button>
      <button class="min-h-[32px] bg-transparent px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#9C9D97]" type="button" data-mode="list" aria-pressed="false">List</button>
    </div>
  </div>
  <div class="grid flex-1 grid-cols-2 gap-1.5 sm:grid-cols-4" data-items>
    <button class="flex flex-col gap-1.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.12)] bg-[rgba(237,235,230,0.015)] p-1.5 text-left text-inherit" type="button" data-item><span class="min-h-[18px] flex-1 rounded-[1px] bg-[linear-gradient(140deg,rgba(237,235,230,0.22),rgba(237,235,230,0.04))]"></span><span class="truncate text-[12.5px] font-medium">Atrium</span><span class="truncate font-mono text-[8px] tracking-[0.12em] text-[#777873]">01 · CIVIC</span></button>
    <button class="flex flex-col gap-1.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.12)] bg-[rgba(237,235,230,0.015)] p-1.5 text-left text-inherit" type="button" data-item><span class="min-h-[18px] flex-1 rounded-[1px] bg-[linear-gradient(140deg,rgba(127,216,232,0.38),rgba(127,216,232,0.05))]"></span><span class="truncate text-[12.5px] font-medium">Stair</span><span class="truncate font-mono text-[8px] tracking-[0.12em] text-[#777873]">02 · CORE</span></button>
    <button class="flex flex-col gap-1.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.12)] bg-[rgba(237,235,230,0.015)] p-1.5 text-left text-inherit" type="button" data-item><span class="min-h-[18px] flex-1 rounded-[1px] bg-[linear-gradient(140deg,rgba(227,166,92,0.36),rgba(227,166,92,0.05))]"></span><span class="truncate text-[12.5px] font-medium">Bench</span><span class="truncate font-mono text-[8px] tracking-[0.12em] text-[#777873]">03 · OBJECT</span></button>
    <button class="flex flex-col gap-1.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.12)] bg-[rgba(237,235,230,0.015)] p-1.5 text-left text-inherit" type="button" data-item><span class="min-h-[18px] flex-1 rounded-[1px] bg-[linear-gradient(140deg,rgba(237,235,230,0.34),rgba(237,235,230,0.03))]"></span><span class="truncate text-[12.5px] font-medium">Lamp</span><span class="truncate font-mono text-[8px] tracking-[0.12em] text-[#777873]">04 · OBJECT</span></button>
    <button class="flex flex-col gap-1.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.12)] bg-[rgba(237,235,230,0.015)] p-1.5 text-left text-inherit" type="button" data-item><span class="min-h-[18px] flex-1 rounded-[1px] bg-[linear-gradient(140deg,rgba(127,216,232,0.2),rgba(14,15,16,0.4))]"></span><span class="truncate text-[12.5px] font-medium">Court</span><span class="truncate font-mono text-[8px] tracking-[0.12em] text-[#777873]">05 · EXTERIOR</span></button>
    <button class="flex flex-col gap-1.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.12)] bg-[rgba(237,235,230,0.015)] p-1.5 text-left text-inherit" type="button" data-item><span class="min-h-[18px] flex-1 rounded-[1px] bg-[linear-gradient(140deg,rgba(227,166,92,0.22),rgba(14,15,16,0.4))]"></span><span class="truncate text-[12.5px] font-medium">Vault</span><span class="truncate font-mono text-[8px] tracking-[0.12em] text-[#777873]">06 · CORE</span></button>
    <button class="flex flex-col gap-1.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.12)] bg-[rgba(237,235,230,0.015)] p-1.5 text-left text-inherit" type="button" data-item><span class="min-h-[18px] flex-1 rounded-[1px] bg-[linear-gradient(140deg,rgba(127,216,232,0.12),rgba(237,235,230,0.26))]"></span><span class="truncate text-[12.5px] font-medium">Rail</span><span class="truncate font-mono text-[8px] tracking-[0.12em] text-[#777873]">07 · DETAIL</span></button>
    <button class="flex flex-col gap-1.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.12)] bg-[rgba(237,235,230,0.015)] p-1.5 text-left text-inherit" type="button" data-item><span class="min-h-[18px] flex-1 rounded-[1px] bg-[linear-gradient(140deg,rgba(237,235,230,0.12),rgba(227,166,92,0.28))]"></span><span class="truncate text-[12.5px] font-medium">Sill</span><span class="truncate font-mono text-[8px] tracking-[0.12em] text-[#777873]">08 · DETAIL</span></button>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>8 RECORDS · FLIP PASS</span><span class="text-[#7FD8E8]" data-read>GRID · 4 × 2</span>
  </div>
</div>
`;

const twCss = `
.gx-gl{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-gl [data-items].is-list{grid-template-columns:1fr;grid-auto-rows:auto;gap:4px}
.gx-gl [data-items].is-list [data-item]{flex-direction:row;align-items:center;padding:8px 10px}
.gx-gl [data-items].is-list [data-item] > span:first-child{flex:none;width:26px;height:18px;min-height:0}
.gx-gl [data-items].is-list [data-item] > span:nth-child(2){flex:1;font-size:13px}
`;

function setup(root) {
  const items = root.querySelector('[data-items]');
  const modes = Array.from(root.querySelectorAll('[data-mode]'));
  const read = root.querySelector('[data-read]');
  if (!items || !modes.length) return () => {};
  const ac = new AbortController();
  const tiles = Array.from(items.querySelectorAll('[data-item]'));
  const running = [];
  let mode = 'grid';

  const apply = (next) => {
    const first = tiles.map((tile) => tile.getBoundingClientRect());
    mode = next;
    items.classList.toggle('is-list', mode === 'list');
    modes.forEach((button) => {
      const on = button.dataset.mode === mode;
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.style.background = on ? '#EDEBE6' : 'transparent';
      button.style.color = on ? '#0E0E0E' : '#9C9D97';
    });
    if (read) read.textContent = mode === 'list' ? 'LIST · 8 × 1' : 'GRID · 4 × 2';
    const last = tiles.map((tile) => tile.getBoundingClientRect());
    tiles.forEach((tile, index) => {
      const dx = first[index].left - last[index].left;
      const dy = first[index].top - last[index].top;
      if (!dx && !dy) return;
      const animation = tile.animate(
        [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(0,0)' }],
        { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' }
      );
      running.push(animation);
    });
  };

  modes.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.mode === mode) return;
      apply(button.dataset.mode);
    }, { signal: ac.signal });
  });

  return () => {
    ac.abort();
    running.forEach((animation) => { try { animation.cancel(); } catch (error) { /* already done */ } });
    items.classList.remove('is-list');
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-gl',
  componentName: 'GridListCanvasSwitcher'
});

export const mount = component.mount;
export const code = component.code;
export default component;

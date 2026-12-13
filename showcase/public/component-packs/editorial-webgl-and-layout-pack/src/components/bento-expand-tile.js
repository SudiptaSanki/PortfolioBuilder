import { define } from '../_kit.js';

/* 07 — Bento expand tile
   An eight-tile bento where one tile opens into a two-by-two feature
   plate. The rest of the grid reflows around it; the readout names the
   open cell and the slot count it occupies. */

export const meta = {
  slug: 'bento-expand-tile',
  name: 'Bento expand tile',
  group: 'Layout, Grids & Accordions',
  blurb: 'Eight bento tiles with one expandable feature plate. Press a tile and it takes a two-by-two slot, the grid packs around it, and the readout reports the open cell.',
  hint: 'press a tile'
};

const tiles = [
  ['01', 'TYPE', 'Display scale and a single italic accent.'],
  ['02', 'GRID', 'Twelve columns, one baseline, no orphan rules.'],
  ['03', 'IMAGE', 'Cropped plates with a printed edge.'],
  ['04', 'MOTION', 'One easing family across the whole system.'],
  ['05', 'COLOR', 'Paper, charcoal, vermilion. Nothing else.'],
  ['06', 'SOUND', 'Silence is a default.'],
  ['07', 'SPACE', 'Margins that hold their breath.']
];

const html = `
<div class="gx-bx__stage" data-stage>
  <div class="gx-bx__meta"><span>BENTO / 07</span><span data-read>NO PLATE OPEN</span></div>
  <div class="gx-bx__grid" data-grid>
${tiles.map(([n, name, copy]) => `    <button class="gx-bx__tile" type="button" data-tile aria-expanded="false" aria-label="${name} tile">
      <span class="gx-bx__num">${n}</span>
      <span class="gx-bx__name">${name}</span>
      <span class="gx-bx__copy">${copy}</span>
      <span class="gx-bx__plus" aria-hidden="true">+</span>
    </button>`).join('\n')}
  </div>
</div>
`;

const css = `
.gx-bx{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:#0C0C0C;container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bx *,.gx-bx *::before,.gx-bx *::after{box-sizing:border-box}
.gx-bx__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:30px 14px 12px}
.gx-bx__meta{position:absolute;top:12px;left:16px;right:16px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-bx__meta [data-read]{color:#C8F065}
.gx-bx__grid{flex:1;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));
  grid-auto-flow:dense;gap:5px;min-height:0}
.gx-bx__tile{position:relative;appearance:none;border:1px solid rgba(242,239,233,.1);background:#131313;color:#F2EFE9;
  text-align:left;padding:8px;cursor:pointer;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;
  gap:2px;min-width:0;min-height:0;transition:background .35s,border-color .35s,transform .35s cubic-bezier(.16,1,.3,1)}
.gx-bx__tile:hover{background:#181818;border-color:rgba(242,239,233,.26)}
.gx-bx__tile:before{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(155deg,rgba(242,239,233,.06),transparent 58%);
  border-bottom:1px solid rgba(242,239,233,.06)}
.gx-bx__tile:focus-visible{outline:none;box-shadow:inset 0 0 0 1px #FF5C39}
.gx-bx__num{position:absolute;top:6px;left:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.14em;color:#5D5E58}
.gx-bx__name{font-size:9px;font-weight:500;letter-spacing:.02em;line-height:1.1}
.gx-bx__copy{font-size:8.5px;line-height:1.35;color:#8A8B84;max-height:0;opacity:0;overflow:hidden;
  transition:max-height .45s cubic-bezier(.16,1,.3,1),opacity .3s .1s}
.gx-bx__plus{position:absolute;top:4px;right:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:11px;
  color:#4A4B46;transition:transform .4s,color .3s}
.gx-bx__tile.is-open{grid-column:span 2;grid-row:span 2;background:#FF5C39;border-color:#FF5C39;color:#1A0A06;
  padding:12px;justify-content:flex-end;transform:translateZ(0)}
.gx-bx__tile.is-open .gx-bx__num,.gx-bx__tile.is-open .gx-bx__plus{color:rgba(26,10,6,.65)}
.gx-bx__tile.is-open .gx-bx__name{font-size:clamp(17px,4.6cqi,24px);letter-spacing:-.03em}
.gx-bx__tile.is-open .gx-bx__copy{max-height:4.2em;opacity:1;color:rgba(26,10,6,.82);font-size:9.5px}
.gx-bx__tile.is-open .gx-bx__plus{transform:rotate(45deg)}
.gx-bx__tile.is-dim{opacity:.55}
@container (max-width:420px){.gx-bx__name{font-size:9px}.gx-bx__tile.is-open .gx-bx__copy{font-size:8.5px}}
@media (max-width:520px){.gx-bx__stage{padding:28px 10px 10px}.gx-bx__meta{left:12px;right:12px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col overflow-hidden bg-[#0C0C0C] px-3.5 pb-3 pt-7 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-4 top-3 flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>BENTO / 07</span><span class="text-[#C8F065]" data-read>NO PLATE OPEN</span>
  </div>
  <div class="grid min-h-0 flex-1 grid-flow-dense grid-cols-5 grid-rows-2 gap-1.5" data-grid>
${tiles.map(([n, name, copy]) => `    <button class="gx-bx__tile relative flex min-h-0 min-w-0 flex-col justify-end gap-0.5 overflow-hidden border border-[rgba(242,239,233,0.1)] bg-[#131313] p-2 text-left text-[#F2EFE9] transition hover:border-[rgba(242,239,233,0.26)] hover:bg-[#181818]" type="button" data-tile aria-expanded="false" aria-label="${name} tile">
      <span class="absolute left-2 top-1.5 font-mono text-[7.5px] tracking-[0.14em] text-[#5D5E58]">${n}</span>
      <span class="text-[9px] font-medium leading-[1.1] tracking-[0.02em]">${name}</span>
      <span class="max-h-0 overflow-hidden text-[8.5px] leading-[1.35] text-[#8A8B84] opacity-0 transition-all duration-300">${copy}</span>
      <span class="absolute right-1.5 top-1 font-mono text-[11px] text-[#4A4B46]" aria-hidden="true">+</span>
    </button>`).join('\n')}
  </div>
</div>
`;

const twCss = `
div[data-gx="bento-expand-tile"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="bento-expand-tile"] .gx-bx__tile.is-open{grid-column:span 2;grid-row:span 2;background:#FF5C39;border-color:#FF5C39;color:#1A0A06;padding:12px;justify-content:flex-end}
div[data-gx="bento-expand-tile"] .gx-bx__tile.is-open span:nth-child(1),div[data-gx="bento-expand-tile"] .gx-bx__tile.is-open span:nth-child(4){color:rgba(26,10,6,0.65)}
div[data-gx="bento-expand-tile"] .gx-bx__tile.is-open span:nth-child(2){font-size:clamp(17px,4.6cqi,24px);letter-spacing:-0.03em}
div[data-gx="bento-expand-tile"] .gx-bx__tile.is-open span:nth-child(3){max-height:4.2em;opacity:1;color:rgba(26,10,6,0.82);font-size:9.5px}
div[data-gx="bento-expand-tile"] .gx-bx__tile.is-open span:nth-child(4){transform:rotate(45deg)}
`;

function setup(root) {
  const grid = root.querySelector('[data-grid]');
  const tilesEls = Array.from(root.querySelectorAll('[data-tile]'));
  const read = root.querySelector('[data-read]');
  if (!grid || !tilesEls.length) return () => {};
  const ac = new AbortController();
  let open = null;

  const close = () => {
    if (!open) return;
    open.classList.remove('is-open');
    open.setAttribute('aria-expanded', 'false');
    open = null;
    tilesEls.forEach((tile) => tile.classList.remove('is-dim'));
    read.textContent = 'NO PLATE OPEN';
  };

  const toggle = (tile) => {
    if (tile === open) { close(); return; }
    close();
    open = tile;
    tile.classList.add('is-open');
    tile.setAttribute('aria-expanded', 'true');
    tilesEls.forEach((other) => { if (other !== tile) other.classList.add('is-dim'); });
    read.textContent = tile.querySelector('.gx-bx__num').textContent + ' EXPANDED · 4 CELLS';
  };

  tilesEls.forEach((tile) => {
    tile.addEventListener('click', () => toggle(tile), { signal: ac.signal });
  });
  root.querySelector('[data-stage]').addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  }, { signal: ac.signal });

  tilesEls[2].setAttribute('title', 'Press to expand');

  return () => { ac.abort(); };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-bx',
  componentName: 'BentoExpandTile'
});

export const mount = component.mount;
export const code = component.code;
export default component;

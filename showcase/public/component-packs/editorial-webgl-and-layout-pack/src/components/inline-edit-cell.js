import { define } from '../_kit.js';

/* 23 — Inline edit cell
   A table row that edits in place: click or press Enter on a cell, type,
   then Enter to commit or Escape to revert. The status line counts the
   committed changes and no dialog is involved. */

export const meta = {
  slug: 'inline-edit-cell',
  name: 'Inline edit cell',
  group: 'Forms, Inputs & Micro-Feedback',
  blurb: 'A table row that edits where it stands: click or press Enter on a cell, type, then Enter to commit or Escape to revert. The status line counts commits and there is no dialog anywhere.',
  hint: 'click a cell to edit'
};

const html = `
<div class="gx-iec__stage" data-stage>
  <div class="gx-iec__meta"><span>INVENTORY / 23</span><span data-read>IDLE · 0 CHANGES</span></div>
  <p class="gx-iec__label">Studio store</p>
  <table class="gx-iec__table">
    <thead><tr><th>Item</th><th>Stock</th><th>Unit</th></tr></thead>
    <tbody>
      <tr>
        <td class="gx-iec__cell" data-cell>
          <span class="gx-iec__value" data-value tabindex="0" role="button" aria-label="Edit item name">Riso paper, cream</span>
          <input class="gx-iec__input" data-input aria-label="Item name" tabindex="-1" />
        </td>
        <td class="gx-iec__num">120</td><td class="gx-iec__num">$38</td>
      </tr>
      <tr>
        <td class="gx-iec__cell" data-cell>
          <span class="gx-iec__value" data-value tabindex="0" role="button" aria-label="Edit item name">Vermilion ink</span>
          <input class="gx-iec__input" data-input aria-label="Item name" tabindex="-1" />
        </td>
        <td class="gx-iec__num">14</td><td class="gx-iec__num">$62</td>
      </tr>
      <tr>
        <td class="gx-iec__cell" data-cell>
          <span class="gx-iec__value" data-value tabindex="0" role="button" aria-label="Edit item name">Binding thread</span>
          <input class="gx-iec__input" data-input aria-label="Item name" tabindex="-1" />
        </td>
        <td class="gx-iec__num">48</td><td class="gx-iec__num">$9</td>
      </tr>
    </tbody>
  </table>
  <div class="gx-iec__foot">
    <span class="gx-iec__hint" data-hint>CLICK A NAME · ENTER SAVES · ESC REVERTS</span>
    <button class="gx-iec__btn" type="button" data-reset>RESET TABLE</button>
  </div>
</div>
`;

const css = `
.gx-iec{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;background:#0E0E0E;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-iec *,.gx-iec *::before,.gx-iec *::after{box-sizing:border-box}
.gx-iec__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:18px 22px}
.gx-iec__meta{position:absolute;top:13px;left:22px;right:22px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-iec__meta [data-read]{color:#C8F065}
.gx-iec__label{margin:0 0 8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.2em;
  text-transform:uppercase;color:#FF5C39}
.gx-iec__table{width:100%;border-collapse:collapse;table-layout:fixed}
.gx-iec__table th{text-align:left;padding:5px 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.18em;text-transform:uppercase;color:#5D5E58;border-bottom:1px solid rgba(242,239,233,.16);
  font-weight:400}
.gx-iec__table th:first-child{width:60%}
.gx-iec__table td{padding:0;border-bottom:1px solid rgba(242,239,233,.08);height:38px}
.gx-iec__cell{position:relative;padding:0 6px}
.gx-iec__value{display:block;padding:9px 6px;font-size:11px;letter-spacing:-.01em;cursor:text;outline:none;
  border-radius:1px;transition:background .2s,color .2s}
.gx-iec__value:hover{background:rgba(242,239,233,.05)}
.gx-iec__value:after{content:"EDIT";position:absolute;right:8px;top:50%;transform:translateY(-50%);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;color:#5D5E58;opacity:0;transition:.2s}
.gx-iec__cell:hover .gx-iec__value:after{opacity:1}
.gx-iec__value:focus-visible{background:rgba(255,92,57,.12);box-shadow:inset 0 0 0 1px rgba(255,92,57,.6)}
.gx-iec__input{display:none;width:100%;appearance:none;background:#171717;border:1px solid #FF5C39;border-radius:1px;
  color:#F2EFE9;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;font-size:11px;padding:8px 6px;outline:none;
  box-shadow:0 0 0 3px rgba(255,92,57,.14)}
.gx-iec__cell.is-edit .gx-iec__value{display:none}
.gx-iec__cell.is-edit .gx-iec__input{display:block}
.gx-iec__cell.is-saved{animation:gx-iec-flash 1s ease}
.gx-iec__num{padding:0 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;color:#8A8B84;text-align:right}
.gx-iec__table th:nth-child(2),.gx-iec__table th:nth-child(3){text-align:right}
.gx-iec__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px}
.gx-iec__hint{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#4A4B46}
.gx-iec__btn{appearance:none;border:1px solid rgba(242,239,233,.16);background:transparent;color:#8A8B84;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;padding:4px 6px;min-height:24px;
  cursor:pointer;transition:.2s;flex:none}
.gx-iec__btn:hover{color:#F2EFE9;border-color:rgba(242,239,233,.4)}
.gx-iec__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
@keyframes gx-iec-flash{0%{background:rgba(200,240,101,.22)}100%{background:transparent}}
@media (max-width:520px){.gx-iec__stage{padding:16px 14px}.gx-iec__meta{left:14px;right:14px}
  .gx-iec__hint{display:none}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden bg-[#0E0E0E] px-5 py-4 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>INVENTORY / 23</span><span class="text-[#C8F065]" data-read>IDLE · 0 CHANGES</span>
  </div>
  <p class="mb-2 mt-0 font-mono text-[8px] uppercase tracking-[0.2em] text-[#FF5C39]">Studio store</p>
  <table class="w-full table-fixed border-collapse">
    <thead><tr>
      <th class="w-[60%] border-b border-[rgba(242,239,233,0.16)] px-1.5 py-1 text-left font-mono text-[7px] font-normal uppercase tracking-[0.18em] text-[#5D5E58]">Item</th>
      <th class="border-b border-[rgba(242,239,233,0.16)] px-1.5 py-1 text-right font-mono text-[7px] font-normal uppercase tracking-[0.18em] text-[#5D5E58]">Stock</th>
      <th class="border-b border-[rgba(242,239,233,0.16)] px-1.5 py-1 text-right font-mono text-[7px] font-normal uppercase tracking-[0.18em] text-[#5D5E58]">Unit</th>
    </tr></thead>
    <tbody>
      <tr>
        <td class="h-[38px] border-b border-[rgba(242,239,233,0.08)] px-1.5" data-cell>
          <span class="block px-1.5 py-2 text-[11px] tracking-[-0.01em] hover:bg-[rgba(242,239,233,0.05)]" data-value tabindex="0" role="button" aria-label="Edit item name">Riso paper, cream</span>
          <input class="hidden w-full appearance-none rounded-sm border border-[#FF5C39] bg-[#171717] px-1.5 py-2 text-[11px] text-[#F2EFE9] outline-none" data-input aria-label="Item name" tabindex="-1" />
        </td>
        <td class="h-[38px] border-b border-[rgba(242,239,233,0.08)] px-1.5 text-right font-mono text-[9px] text-[#8A8B84]">120</td>
        <td class="h-[38px] border-b border-[rgba(242,239,233,0.08)] px-1.5 text-right font-mono text-[9px] text-[#8A8B84]">$38</td>
      </tr>
      <tr>
        <td class="h-[38px] border-b border-[rgba(242,239,233,0.08)] px-1.5" data-cell>
          <span class="block px-1.5 py-2 text-[11px] tracking-[-0.01em] hover:bg-[rgba(242,239,233,0.05)]" data-value tabindex="0" role="button" aria-label="Edit item name">Vermilion ink</span>
          <input class="hidden w-full appearance-none rounded-sm border border-[#FF5C39] bg-[#171717] px-1.5 py-2 text-[11px] text-[#F2EFE9] outline-none" data-input aria-label="Item name" tabindex="-1" />
        </td>
        <td class="h-[38px] border-b border-[rgba(242,239,233,0.08)] px-1.5 text-right font-mono text-[9px] text-[#8A8B84]">14</td>
        <td class="h-[38px] border-b border-[rgba(242,239,233,0.08)] px-1.5 text-right font-mono text-[9px] text-[#8A8B84]">$62</td>
      </tr>
      <tr>
        <td class="h-[38px] border-b border-[rgba(242,239,233,0.08)] px-1.5" data-cell>
          <span class="block px-1.5 py-2 text-[11px] tracking-[-0.01em] hover:bg-[rgba(242,239,233,0.05)]" data-value tabindex="0" role="button" aria-label="Edit item name">Binding thread</span>
          <input class="hidden w-full appearance-none rounded-sm border border-[#FF5C39] bg-[#171717] px-1.5 py-2 text-[11px] text-[#F2EFE9] outline-none" data-input aria-label="Item name" tabindex="-1" />
        </td>
        <td class="h-[38px] border-b border-[rgba(242,239,233,0.08)] px-1.5 text-right font-mono text-[9px] text-[#8A8B84]">48</td>
        <td class="h-[38px] border-b border-[rgba(242,239,233,0.08)] px-1.5 text-right font-mono text-[9px] text-[#8A8B84]">$9</td>
      </tr>
    </tbody>
  </table>
  <div class="mt-3 flex items-center justify-between gap-2.5">
    <span class="font-mono text-[7px] tracking-[0.14em] text-[#4A4B46]" data-hint>CLICK A NAME · ENTER SAVES · ESC REVERTS</span>
    <button class="flex-none border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-reset>RESET TABLE</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="inline-edit-cell"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="inline-edit-cell"] [data-cell].is-edit [data-value]{display:none}
div[data-gx="inline-edit-cell"] [data-cell].is-edit [data-input]{display:block}
div[data-gx="inline-edit-cell"] [data-cell].is-saved{animation:gx-iec-flash 1s ease}
@keyframes gx-iec-flash{0%{background:rgba(200,240,101,0.22)}100%{background:transparent}}
`;

function setup(root) {
  const cells = Array.from(root.querySelectorAll('[data-cell]'));
  const read = root.querySelector('[data-read]');
  const hint = root.querySelector('[data-hint]');
  const reset = root.querySelector('[data-reset]');
  if (!cells.length) return () => {};
  const ac = new AbortController();
  const originals = cells.map((cell) => cell.querySelector('[data-value]').textContent);
  let changes = 0;
  let active = null;

  const paint = () => {
    read.textContent = (active ? 'EDITING ROW 0' + (cells.indexOf(active) + 1) : 'IDLE') + ' · ' + changes + (changes === 1 ? ' CHANGE' : ' CHANGES');
    read.style.color = active ? '#FF5C39' : '#C8F065';
  };

  const start = (cell) => {
    if (active && active !== cell) commit(active);
    const value = cell.querySelector('[data-value]');
    const input = cell.querySelector('[data-input]');
    active = cell;
    cell.classList.add('is-edit');
    input.value = value.textContent;
    input.tabIndex = 0;
    value.tabIndex = -1;
    input.focus();
    input.select();
    paint();
  };

  const commit = (cell) => {
    if (!cell || !cell.classList.contains('is-edit')) return;
    const value = cell.querySelector('[data-value]');
    const input = cell.querySelector('[data-input]');
    const next = input.value.trim();
    if (next && next !== value.textContent) {
      value.textContent = next;
      changes += 1;
      cell.classList.remove('is-saved');
      void cell.offsetWidth;
      cell.classList.add('is-saved');
    }
    input.tabIndex = -1;
    value.tabIndex = 0;
    cell.classList.remove('is-edit');
    active = null;
    paint();
  };

  const cancel = (cell) => {
    const input = cell.querySelector('[data-input]');
    input.value = cell.querySelector('[data-value]').textContent;
    input.tabIndex = -1;
    cell.querySelector('[data-value]').tabIndex = 0;
    cell.classList.remove('is-edit');
    active = null;
    paint();
  };

  cells.forEach((cell) => {
    const value = cell.querySelector('[data-value]');
    const input = cell.querySelector('[data-input]');
    value.addEventListener('click', () => start(cell), { signal: ac.signal });
    value.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); start(cell); }
    }, { signal: ac.signal });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') { event.preventDefault(); commit(cell); value.focus(); }
      if (event.key === 'Escape') { event.preventDefault(); cancel(cell); value.focus(); }
    }, { signal: ac.signal });
    input.addEventListener('blur', () => {
      if (cell.classList.contains('is-edit')) commit(cell);
    }, { signal: ac.signal });
  });

  reset.addEventListener('click', () => {
    cells.forEach((cell, index) => {
      cell.querySelector('[data-value]').textContent = originals[index];
      cell.classList.remove('is-edit', 'is-saved');
    });
    active = null;
    changes = 0;
    if (hint) hint.textContent = 'TABLE RESET · ' + cells.length + ' ROWS';
    paint();
  }, { signal: ac.signal });

  paint();

  return () => {
    ac.abort();
    cells.forEach((cell) => cell.classList.remove('is-edit', 'is-saved'));
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-iec',
  componentName: 'InlineEditCell'
});

export const mount = component.mount;
export const code = component.code;
export default component;

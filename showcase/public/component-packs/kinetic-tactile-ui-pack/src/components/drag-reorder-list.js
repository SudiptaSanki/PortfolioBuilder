import { define } from '../_kit.js';

/* 30 — Drag reorder list
   Five rows you can pull out of order. The dragged row follows the pointer, a
   slot shows where it will land, and the rest animate aside with a FLIP. */

export const meta = {
  slug: 'drag-reorder-list',
  name: 'Drag reorder list',
  group: 'Tactile & Interactive Controls',
  blurb: 'Five rows you can pull out of order. The dragged row follows the pointer, a slot shows where it lands, and the rest animate aside on a FLIP.',
  hint: 'drag a row'
};

const rows = [
  ['Discovery', 'INTERVIEWS · 12'],
  ['Structure', 'SITEMAP · 04'],
  ['Motion', 'SPEC · 380MS'],
  ['Build', 'COMPONENTS · 30'],
  ['Ship', 'RELEASE · 1.0']
];

const html = `
<div class="gx-drl__stage" data-stage>
  <div class="gx-drl__hud"><span>ORDER / 30</span><span data-read>01 · 02 · 03 · 04 · 05</span></div>
  <ul class="gx-drl__list" data-list>
${rows.map(([name, meta2], i) => `    <li class="gx-drl__row" data-row data-id="${i + 1}" tabindex="0">
      <span class="gx-drl__grip" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="gx-drl__name">${name}</span>
      <span class="gx-drl__meta">${meta2}</span>
      <span class="gx-drl__num">${String(i + 1).padStart(2, '0')}</span>
    </li>`).join('\n')}
    <span class="gx-drl__slot" data-slot aria-hidden="true"></span>
  </ul>
  <div class="gx-drl__foot"><span>DRAG A ROW · ALT + ↑↓ MOVES IT</span><span data-note>FLIP ON DROP</span></div>
</div>
`;

const css = `
.gx-drl{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(175deg,#131313 0%,#0F0F0F 58%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-drl *,.gx-drl *::before,.gx-drl *::after{box-sizing:border-box}
.gx-drl__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:40px 16px 14px;gap:8px}
.gx-drl__hud{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.15em;color:#767771}
.gx-drl__hud [data-read]{color:#FF6A3D;font-variant-numeric:tabular-nums}
.gx-drl__list{position:relative;list-style:none;margin:0;padding:0;flex:1;display:flex;flex-direction:column;gap:6px;min-height:0}
.gx-drl__row{position:relative;display:flex;align-items:center;gap:9px;flex:1;min-height:0;padding:0 10px;
  border:1px solid rgba(236,234,227,.13);border-radius:4px;background:rgba(24,24,24,.86);
  cursor:grab;touch-action:none;user-select:none;will-change:transform;
  transition:border-color .25s,background .25s,box-shadow .25s}
.gx-drl__row:hover{border-color:rgba(236,234,227,.28)}
.gx-drl__row:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.45)}
.gx-drl__row.is-drag{z-index:9;cursor:grabbing;border-color:rgba(255,106,61,.7);background:#1D1613;
  box-shadow:0 18px 40px rgba(0,0,0,.6)}
.gx-drl__grip{display:flex;flex-direction:column;gap:2px;flex:none;width:8px}
.gx-drl__grip i{display:block;height:1px;width:8px;background:rgba(236,234,227,.3)}
.gx-drl__row.is-drag .gx-drl__grip i{background:#FF6A3D}
.gx-drl__name{font-size:12.5px;letter-spacing:-.01em;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gx-drl__meta{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:#5F605B;
  flex:none;display:none}
.gx-drl__num{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#767771;flex:none}
.gx-drl__row.is-drag .gx-drl__num{color:#FF6A3D}
.gx-drl__slot{position:absolute;left:0;right:0;height:0;border:1px dashed rgba(255,106,61,.55);border-radius:4px;
  opacity:0;pointer-events:none;transition:top .18s cubic-bezier(.16,1,.3,1),height .18s,opacity .18s}
.gx-drl__slot.is-on{opacity:1}
.gx-drl__foot{display:flex;justify-content:space-between;padding-top:9px;border-top:1px solid rgba(236,234,227,.08);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.13em;color:#4E4F4A}
.gx-drl__foot [data-note]{color:#8A8B85}
@media (min-width:560px){.gx-drl__meta{display:block}}
`;

const twHtml = `
<div class="gx-drl relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 flex flex-col gap-2 px-4 pb-3.5 pt-9">
    <div class="flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>ORDER / 30</span><span class="tabular-nums text-[#FF6A3D]" data-read>01 · 02 · 03 · 04 · 05</span></div>
    <ul class="relative m-0 flex min-h-0 list-none flex-1 flex-col gap-1.5 p-0" data-list>
${rows.map(([name, meta2], i) => `      <li class="relative flex min-h-0 flex-1 touch-none select-none items-center gap-2 rounded border border-[rgba(236,234,227,0.13)] bg-[rgba(24,24,24,0.86)] px-2.5 will-change-transform" data-row data-id="${i + 1}" tabindex="0"><span class="flex w-2 flex-none flex-col gap-0.5" aria-hidden="true"><i class="block h-px w-2 bg-[rgba(236,234,227,0.3)]"></i><i class="block h-px w-2 bg-[rgba(236,234,227,0.3)]"></i><i class="block h-px w-2 bg-[rgba(236,234,227,0.3)]"></i></span><span class="min-w-0 flex-1 truncate text-[12.5px] tracking-[-0.01em]">${name}</span><span class="hidden flex-none font-mono text-[6.5px] tracking-[0.1em] text-[#5F605B] sm:block">${meta2}</span><span class="flex-none font-mono text-[8px] tracking-[0.1em] text-[#767771]" data-num>${String(i + 1).padStart(2, '0')}</span></li>`).join('\n')}
      <span class="pointer-events-none absolute inset-x-0 h-0 rounded border border-dashed border-[rgba(255,106,61,0.55)] opacity-0 transition-all" data-slot aria-hidden="true"></span>
    </ul>
    <div class="flex justify-between border-t border-[rgba(236,234,227,0.08)] pt-2.5 font-mono text-[6.5px] tracking-[0.13em] text-[#4E4F4A]"><span>DRAG A ROW · ALT + ↑↓ MOVES IT</span><span class="text-[#8A8B85]" data-note>FLIP ON DROP</span></div>
  </div>
</div>
`;

const twCss = `
.gx-drl [data-row]{cursor:grab;transition:border-color .25s,background .25s,box-shadow .25s}
.gx-drl [data-row]:hover{border-color:rgba(236,234,227,0.28)}
.gx-drl [data-row].is-drag{z-index:9;cursor:grabbing;border-color:rgba(255,106,61,0.7);background:#1D1613;box-shadow:0 18px 40px rgba(0,0,0,0.6)}
.gx-drl [data-row].is-drag [data-num]{color:#FF6A3D}
.gx-drl [data-slot].is-on{opacity:1}
`;

function setup(root) {
  const list = root.querySelector('[data-list]');
  const slot = root.querySelector('[data-slot]');
  const read = root.querySelector('[data-read]');
  const note = root.querySelector('[data-note]');
  if (!list) return () => {};
  const ac = new AbortController();
  let dragRow = null;
  let startY = 0;
  let target = 0;
  let before = new Map();
  let rowH = 0;

  const order = () => {
    const ids = Array.from(list.querySelectorAll('[data-row]')).map((row) => String(row.getAttribute('data-id')).padStart(2, '0'));
    if (read) read.textContent = ids.join(' · ');
    return ids;
  };

  const ease = (row, delta) => {
    if (!delta) return;
    row.style.transition = 'none';
    row.style.transform = 'translateY(' + delta + 'px)';
    requestAnimationFrame(() => {
      row.style.transition = 'transform .38s cubic-bezier(.16,1,.3,1)';
      row.style.transform = '';
    });
  };

  const place = (index) => {
    const rows = Array.from(list.querySelectorAll('[data-row]'));
    const row = rows[index];
    if (!row || !slot) return;
    slot.style.top = row.offsetTop + 'px';
    slot.style.height = row.offsetHeight + 'px';
    slot.classList.add('is-on');
  };

  list.addEventListener('pointerdown', (event) => {
    const row = event.target.closest ? event.target.closest('[data-row]') : null;
    if (!row) return;
    dragRow = row;
    startY = event.clientY;
    rowH = row.offsetHeight;
    before = new Map();
    Array.from(list.querySelectorAll('[data-row]')).forEach((item) => {
      before.set(item, item.getBoundingClientRect().top);
    });
    row.classList.add('is-drag');
    row.style.zIndex = '9';
    if (slot) { slot.style.top = row.offsetTop + 'px'; slot.style.height = rowH + 'px'; slot.classList.add('is-on'); }
    if (note) note.textContent = 'HOLDING / ' + String(row.getAttribute('data-id')).padStart(2, '0');
    try { list.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
  }, { signal: ac.signal });

  list.addEventListener('pointermove', (event) => {
    if (!dragRow) return;
    const dy = event.clientY - startY;
    dragRow.style.transition = 'none';
    dragRow.style.transform = 'translateY(' + dy + 'px)';
    let index = 0;
    Array.from(list.querySelectorAll('[data-row]')).forEach((item) => {
      if (item === dragRow) return;
      const rect = item.getBoundingClientRect();
      if (event.clientY > rect.top + rect.height / 2) index += 1;
    });
    target = index;
    if (slot) {
      const others = Array.from(list.querySelectorAll('[data-row]')).filter((item) => item !== dragRow);
      const ref = others[target];
      if (ref) {
        slot.style.top = ref.offsetTop + 'px';
      } else if (others.length) {
        const last = others[others.length - 1];
        slot.style.top = last.offsetTop + last.offsetHeight + 6 + 'px';
      }
      slot.style.height = rowH + 'px';
    }
  }, { signal: ac.signal });

  const drop = () => {
    if (!dragRow) return;
    const row = dragRow;
    const others = Array.from(list.querySelectorAll('[data-row]')).filter((item) => item !== row);
    const ref = others[target] || null;
    row.style.transition = 'none';
    row.style.transform = '';
    row.classList.remove('is-drag');
    row.style.zIndex = '';
    if (slot) slot.classList.remove('is-on');
    list.insertBefore(row, ref);
    Array.from(list.querySelectorAll('[data-row]')).forEach((item) => {
      const oldTop = before.get(item);
      const newTop = item.getBoundingClientRect().top;
      if (typeof oldTop === 'number') ease(item, oldTop - newTop);
    });
    dragRow = null;
    before = new Map();
    order();
    if (note) note.textContent = 'MOVED / ' + String(row.getAttribute('data-id')).padStart(2, '0');
  };

  list.addEventListener('pointerup', drop, { signal: ac.signal });
  list.addEventListener('pointercancel', drop, { signal: ac.signal });

  list.addEventListener('keydown', (event) => {
    const row = event.target.closest ? event.target.closest('[data-row]') : null;
    if (!row) return;
    if (event.altKey && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
      event.preventDefault();
      if (event.key === 'ArrowUp' && row.previousElementSibling && row.previousElementSibling.hasAttribute('data-row')) {
        before = new Map();
        Array.from(list.querySelectorAll('[data-row]')).forEach((item) => before.set(item, item.getBoundingClientRect().top));
        list.insertBefore(row, row.previousElementSibling);
        Array.from(list.querySelectorAll('[data-row]')).forEach((item) => {
          ease(item, before.get(item) - item.getBoundingClientRect().top);
        });
        order();
      }
      if (event.key === 'ArrowDown' && row.nextElementSibling && row.nextElementSibling.hasAttribute('data-row')) {
        before = new Map();
        Array.from(list.querySelectorAll('[data-row]')).forEach((item) => before.set(item, item.getBoundingClientRect().top));
        list.insertBefore(row.nextElementSibling, row);
        Array.from(list.querySelectorAll('[data-row]')).forEach((item) => {
          ease(item, before.get(item) - item.getBoundingClientRect().top);
        });
        order();
      }
      row.focus();
    }
  }, { signal: ac.signal });

  order();

  return () => {
    ac.abort();
    Array.from(list.querySelectorAll('[data-row]')).forEach((row) => {
      row.style.transform = '';
      row.style.transition = '';
      row.style.zIndex = '';
      row.classList.remove('is-drag');
    });
    if (slot) { slot.classList.remove('is-on'); slot.style.top = ''; slot.style.height = ''; }
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-drl',
  componentName: 'DragReorderList'
});

export const mount = component.mount;
export const code = component.code;
export default component;

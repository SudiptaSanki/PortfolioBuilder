import { define } from '../_kit.js';

/* 24 — Diff split compare
   Two versions of one function, split by a handle you drag. Each pane keeps
   its own line numbers and every changed line is tinted, added or removed. */

export const meta = {
  slug: 'diff-split-compare',
  name: 'Diff split compare',
  group: 'Data & Telemetry Micro-UI',
  blurb: 'Two versions of one function split by a handle you drag. Each pane keeps its own line numbers; every changed line is tinted added or removed.',
  hint: 'drag the divider'
};

const before = [
  ['same', 'export function rate(rows) {'],
  ['same', '  let total = 0;'],
  ['same', '  for (const row of rows) {'],
  ['same', '    total += row.amount * row.qty;'],
  ['same', '  }'],
  ['del', '  return total / rows.length;'],
  ['same', '}']
];

const after = [
  ['same', 'export function rate(rows) {'],
  ['add', '  if (!rows.length) return 0;'],
  ['same', '  let total = 0;'],
  ['add', '  let counted = 0;'],
  ['same', '  for (const row of rows) {'],
  ['add', '    if (row.voided) continue;'],
  ['same', '    total += row.amount * row.qty;'],
  ['add', '    counted += 1;'],
  ['same', '  }'],
  ['add', '  return counted ? total / counted : 0;'],
  ['same', '}']
];

const esc = (text) => text
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/\{/g, '&#123;')
  .replace(/\}/g, '&#125;');

const pane = (label, lines, count) => `      <div class="gx-dsc__paneHead"><span>${label}</span><span>${count} LINES</span></div>
      <ol class="gx-dsc__code">
${lines.map(([kind, text], i) => `        <li data-kind="${kind}"><i>${String(i + 1).padStart(2, '0')}</i><b>${esc(text)}</b></li>`).join('\n')}
      </ol>`;

const html = `
<div class="gx-dsc__stage" data-stage>
  <div class="gx-dsc__hud"><span>DIFF / 24</span><span data-read>SPLIT 52 / 48</span></div>
  <div class="gx-dsc__chips"><span class="gx-dsc__chip gx-dsc__chip--add">+5</span><span class="gx-dsc__chip gx-dsc__chip--del">−1</span><span class="gx-dsc__chip">RATE.JS</span></div>
  <div class="gx-dsc__compare" data-compare>
    <div class="gx-dsc__pane gx-dsc__pane--before" data-before>
${pane('BEFORE', before, 7)}
    </div>
    <div class="gx-dsc__pane gx-dsc__pane--after" data-after>
${pane('AFTER', after, 11)}
    </div>
    <button class="gx-dsc__handle" type="button" data-handle aria-label="Drag to compare versions"><i></i></button>
  </div>
</div>
`;

const css = `
.gx-dsc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(180deg,#121212 0%,#0E0E0E 58%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-dsc *,.gx-dsc *::before,.gx-dsc *::after{box-sizing:border-box}
.gx-dsc__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:34px 16px 16px;gap:8px}
.gx-dsc__hud{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.15em;color:#767771}
.gx-dsc__hud [data-read]{color:#FF6A3D;font-variant-numeric:tabular-nums}
.gx-dsc__chips{display:flex;gap:5px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em}
.gx-dsc__chip{padding:2px 6px;border:1px solid rgba(236,234,227,.14);color:#7A7B75}
.gx-dsc__chip--add{color:#A9E8C4;border-color:rgba(169,232,196,.38)}
.gx-dsc__chip--del{color:#FF7A5C;border-color:rgba(216,65,47,.45)}
.gx-dsc__compare{position:relative;flex:1;display:flex;min-height:0;border:1px solid rgba(236,234,227,.12);
  background:#0C0C0C;overflow:hidden;--split:52%;cursor:ew-resize;touch-action:none}
.gx-dsc__pane{min-width:0;overflow:hidden;padding:0}
.gx-dsc__pane--before{flex:0 0 var(--split);border-right:1px solid rgba(236,234,227,.08)}
.gx-dsc__pane--after{flex:1}
.gx-dsc__paneHead{display:flex;justify-content:space-between;padding:6px 8px;border-bottom:1px solid rgba(236,234,227,.08);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.16em;color:#767771;
  position:sticky;top:0;background:#0C0C0C}
.gx-dsc__pane--after .gx-dsc__paneHead{color:#8A8B85}
.gx-dsc__code{list-style:none;margin:0;padding:4px 0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;line-height:1.75;color:#9A9B95}
.gx-dsc__code li{display:flex;gap:6px;padding:0 7px;white-space:pre;overflow:hidden}
.gx-dsc__code li i{font-style:normal;color:#3E3F3B;flex:none;width:14px;text-align:right}
.gx-dsc__code li b{font-weight:400}
.gx-dsc__code li[data-kind="add"]{background:rgba(169,232,196,.09);box-shadow:inset 2px 0 0 #A9E8C4}
.gx-dsc__code li[data-kind="add"] b{color:#C7F0D8}
.gx-dsc__code li[data-kind="del"]{background:rgba(216,65,47,.13);box-shadow:inset 2px 0 0 #D8412F}
.gx-dsc__code li[data-kind="del"] b{color:#FFB2A2;text-decoration:line-through;text-decoration-color:rgba(255,178,162,.5)}
.gx-dsc__handle{position:absolute;top:0;bottom:0;left:var(--split);transform:translateX(-50%);width:20px;border:0;
  background:transparent;cursor:ew-resize;padding:0;z-index:3}
.gx-dsc__handle::before{content:"";position:absolute;top:0;bottom:0;left:50%;width:1px;background:rgba(236,234,227,.45)}
.gx-dsc__handle i{position:absolute;top:50%;left:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;
  background:#ECEAE3;box-shadow:0 4px 12px rgba(0,0,0,.5);transition:transform .2s,background .2s}
.gx-dsc__handle i::before,.gx-dsc__handle i::after{content:"";position:absolute;top:50%;width:1px;height:6px;background:#0E0E0E;transform:translateY(-50%)}
.gx-dsc__handle i::before{left:6px}
.gx-dsc__handle i::after{right:6px}
.gx-dsc__handle:hover i{transform:scale(1.14);background:#FF6A3D}
.gx-dsc__handle:focus-visible{outline:none}
.gx-dsc__handle:focus-visible i{box-shadow:0 0 0 3px rgba(255,106,61,.4)}
@media (max-width:480px){.gx-dsc__code{font-size:7px}.gx-dsc__stage{padding:32px 12px 12px}}
`;

const twHtml = `
<div class="gx-dsc relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 flex flex-col gap-2 px-4 pb-4 pt-8">
    <div class="flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>DIFF / 24</span><span class="tabular-nums text-[#FF6A3D]" data-read>SPLIT 52 / 48</span></div>
    <div class="flex gap-1.5 font-mono text-[7px] tracking-[0.12em]"><span class="border border-[rgba(169,232,196,0.38)] px-1.5 py-0.5 text-[#A9E8C4]">+5</span><span class="border border-[rgba(216,65,47,0.45)] px-1.5 py-0.5 text-[#FF7A5C]">−1</span><span class="border border-[rgba(236,234,227,0.14)] px-1.5 py-0.5 text-[#7A7B75]">RATE.JS</span></div>
    <div class="relative flex min-h-0 flex-1 cursor-ew-resize touch-none overflow-hidden border border-[rgba(236,234,227,0.12)] bg-[#0C0C0C]" data-compare>
      <div class="min-w-0 overflow-hidden border-r border-[rgba(236,234,227,0.08)]" data-before>
        <div class="flex justify-between border-b border-[rgba(236,234,227,0.08)] bg-[#0C0C0C] px-2 py-1.5 font-mono text-[6.5px] tracking-[0.16em] text-[#767771]"><span>BEFORE</span><span>7 LINES</span></div>
        <ol class="m-0 list-none px-0 py-1 font-mono text-[8px] leading-[1.75] text-[#9A9B95]">
${before.map(([kind, text], i) => `          <li data-kind="${kind}" class="flex gap-1.5 overflow-hidden whitespace-pre px-[7px]"><i class="w-3.5 flex-none text-right not-italic text-[#3E3F3B]">${String(i + 1).padStart(2, '0')}</i><b class="font-normal">${esc(text)}</b></li>`).join('\n')}
        </ol>
      </div>
      <div class="min-w-0 flex-1 overflow-hidden" data-after>
        <div class="flex justify-between border-b border-[rgba(236,234,227,0.08)] bg-[#0C0C0C] px-2 py-1.5 font-mono text-[6.5px] tracking-[0.16em] text-[#8A8B85]"><span>AFTER</span><span>11 LINES</span></div>
        <ol class="m-0 list-none px-0 py-1 font-mono text-[8px] leading-[1.75] text-[#9A9B95]">
${after.map(([kind, text], i) => `          <li data-kind="${kind}" class="flex gap-1.5 overflow-hidden whitespace-pre px-[7px]"><i class="w-3.5 flex-none text-right not-italic text-[#3E3F3B]">${String(i + 1).padStart(2, '0')}</i><b class="font-normal">${esc(text)}</b></li>`).join('\n')}
        </ol>
      </div>
      <button class="absolute inset-y-0 z-[3] w-5 -translate-x-1/2 border-0 bg-transparent p-0" type="button" data-handle aria-label="Drag to compare versions"><i class="absolute left-1/2 top-1/2 block h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ECEAE3] shadow-[0_4px_12px_rgba(0,0,0,0.5)]"></i></button>
    </div>
  </div>
</div>
`;

const twCss = `
.gx-dsc [data-compare]{--split:52%}
.gx-dsc [data-before]{flex:0 0 var(--split)}
.gx-dsc [data-handle]{left:var(--split)}
.gx-dsc [data-handle]::before{content:"";position:absolute;inset-y-0 left-1/2 w-px bg-[rgba(236,234,227,0.45)]}
.gx-dsc [data-kind="add"]{background:rgba(169,232,196,0.09);box-shadow:inset 2px 0 0 #A9E8C4}
.gx-dsc [data-kind="add"] b{color:#C7F0D8}
.gx-dsc [data-kind="del"]{background:rgba(216,65,47,0.13);box-shadow:inset 2px 0 0 #D8412F}
.gx-dsc [data-kind="del"] b{color:#FFB2A2}
`;

function setup(root) {
  const compare = root.querySelector('[data-compare]');
  const handle = root.querySelector('[data-handle]');
  const read = root.querySelector('[data-read]');
  if (!compare) return () => {};
  const ac = new AbortController();
  let split = 52;
  let dragging = false;

  const paint = () => {
    compare.style.setProperty('--split', split + '%');
    if (handle) handle.style.left = split + '%';
    if (read) read.textContent = 'SPLIT ' + Math.round(split) + ' / ' + Math.round(100 - split);
  };

  const fromPointer = (event) => {
    const rect = compare.getBoundingClientRect();
    const ratio = ((event.clientX - rect.left) / rect.width) * 100;
    split = Math.max(24, Math.min(76, ratio));
    paint();
  };

  compare.addEventListener('pointerdown', (event) => {
    dragging = true;
    try { compare.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    fromPointer(event);
  }, { signal: ac.signal });
  compare.addEventListener('pointermove', (event) => {
    if (dragging) fromPointer(event);
  }, { signal: ac.signal });
  compare.addEventListener('pointerup', () => { dragging = false; }, { signal: ac.signal });
  compare.addEventListener('pointercancel', () => { dragging = false; }, { signal: ac.signal });

  if (handle) {
    handle.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); split = Math.max(24, split - 4); paint(); }
      if (event.key === 'ArrowRight') { event.preventDefault(); split = Math.min(76, split + 4); paint(); }
    }, { signal: ac.signal });
  }

  paint();

  return () => {
    ac.abort();
    compare.style.removeProperty('--split');
    if (handle) handle.style.left = '';
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-dsc',
  componentName: 'DiffSplitCompare'
});

export const mount = component.mount;
export const code = component.code;
export default component;

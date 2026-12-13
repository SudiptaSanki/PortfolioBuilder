import { define } from '../_kit.js';

/* 20 — Matrix status grid
   Sixty nodes on a twelve-column matrix. Hover reports a node, click pins it
   into the detail strip, and the whole grid can be read at a glance. */

export const meta = {
  slug: 'matrix-status-grid',
  name: 'Matrix status grid',
  group: 'Data & Telemetry Micro-UI',
  blurb: 'Sixty nodes on a twelve-column matrix. Hover reports a node, click pins it into the detail strip, and the pattern is readable at a glance.',
  hint: 'inspect a node'
};

const cells = Array.from({ length: 96 }, (_, i) => {
  const state = i % 17 === 0 ? 'err' : i % 7 === 0 ? 'warn' : i % 11 === 0 ? 'idle' : 'ok';
  return { i, state, uptime: (99.9 - (i % 9) * 0.4).toFixed(1) };
});

const labels = { ok: 'HEALTHY', warn: 'DEGRADED', err: 'OFFLINE', idle: 'DRAINING' };
const counts = cells.reduce((acc, cell) => {
  acc[cell.state] = (acc[cell.state] || 0) + 1;
  return acc;
}, {});

const html = `
<div class="gx-msg__stage" data-stage>
  <div class="gx-msg__hud"><span>MATRIX / 20</span><span data-read>HOVER A NODE</span></div>
  <div class="gx-msg__grid" data-grid>
${cells.map(({ i, state, uptime }) => `    <button class="gx-msg__cell" type="button" data-cell data-i="${i}" data-state="${state}" data-uptime="${uptime}" aria-label="Node ${i + 1}, ${labels[state]}"></button>`).join('\n')}
  </div>
  <div class="gx-msg__legend">
    <span><i data-state="ok"></i>HEALTHY ${counts.ok}</span>
    <span><i data-state="warn"></i>DEGRADED ${counts.warn}</span>
    <span><i data-state="err"></i>OFFLINE ${counts.err}</span>
    <span><i data-state="idle"></i>DRAINING ${counts.idle}</span>
  </div>
  <div class="gx-msg__detail">
    <span data-name>NODE —</span>
    <span data-meta>SELECT A CELL</span>
    <span data-badge>IDLE</span>
  </div>
</div>
`;

const css = `
.gx-msg{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(180deg,#121212 0%,#0E0E0E 60%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-msg *,.gx-msg *::before,.gx-msg *::after{box-sizing:border-box}
.gx-msg__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:34px 18px 16px;gap:10px}
.gx-msg__hud{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.15em;color:#767771}
.gx-msg__hud [data-read]{color:#FF6A3D}
.gx-msg__grid{display:grid;grid-template-columns:repeat(16,minmax(0,1fr));gap:3px;flex:1;min-height:0;
  border:1px solid rgba(236,234,227,.09);padding:8px;background:rgba(236,234,227,.015)}
.gx-msg__cell{position:relative;border:0;padding:0;background:rgba(236,234,227,.1);cursor:pointer;
  transition:background .25s,transform .2s,box-shadow .3s}
.gx-msg__cell[data-state="ok"]{background:rgba(169,232,196,.22)}
.gx-msg__cell[data-state="warn"]{background:rgba(255,106,61,.5)}
.gx-msg__cell[data-state="err"]{background:rgba(216,65,47,.78)}
.gx-msg__cell[data-state="idle"]{background:rgba(236,234,227,.09)}
.gx-msg__cell:hover{transform:scale(1.12);box-shadow:0 0 0 1px rgba(236,234,227,.55);z-index:2}
.gx-msg__cell.is-sel{box-shadow:0 0 0 1px #ECEAE3,0 0 14px rgba(236,234,227,.35);z-index:3}
.gx-msg__cell.is-sel::after{content:"";position:absolute;inset:-3px;border:1px solid rgba(255,106,61,.9)}
.gx-msg__cell:focus-visible{outline:1px solid #FF6A3D;outline-offset:2px}
.gx-msg__legend{display:flex;flex-wrap:wrap;gap:10px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:#767771}
.gx-msg__legend span{display:flex;align-items:center;gap:4px}
.gx-msg__legend i{width:6px;height:6px;display:block;background:rgba(236,234,227,.1)}
.gx-msg__legend i[data-state="ok"]{background:rgba(169,232,196,.6)}
.gx-msg__legend i[data-state="warn"]{background:rgba(255,106,61,.7)}
.gx-msg__legend i[data-state="err"]{background:rgba(216,65,47,.9)}
.gx-msg__detail{display:flex;align-items:center;gap:10px;padding-top:9px;border-top:1px solid rgba(236,234,227,.1);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#767771}
.gx-msg__detail [data-name]{color:#ECEAE3;font-size:9px}
.gx-msg__detail [data-meta]{flex:1;text-align:right}
.gx-msg__detail [data-badge]{padding:3px 6px;border:1px solid rgba(236,234,227,.16);color:#8A8B85;transition:color .3s,border-color .3s}
.gx-msg.is-warn [data-badge]{color:#FF6A3D;border-color:rgba(255,106,61,.45)}
.gx-msg.is-err [data-badge]{color:#FF7A5C;border-color:rgba(216,65,47,.6)}
.gx-msg.is-ok [data-badge]{color:#A9E8C4;border-color:rgba(169,232,196,.4)}
@media (max-width:480px){.gx-msg__grid{gap:2px;padding:6px}.gx-msg__legend{font-size:6px;gap:7px}}
`;

const twHtml = `
<div class="gx-msg relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 flex flex-col gap-2.5 px-4 pb-4 pt-8">
    <div class="flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>MATRIX / 20</span><span class="text-[#FF6A3D]" data-read>HOVER A NODE</span></div>
    <div class="grid min-h-0 flex-1 grid-cols-[repeat(16,minmax(0,1fr))] gap-[3px] border border-[rgba(236,234,227,0.09)] bg-[rgba(236,234,227,0.015)] p-2" data-grid>
${cells.map(({ i, state, uptime }) => `      <button class="gx-msg__cell" type="button" data-cell data-i="${i}" data-state="${state}" data-uptime="${uptime}" aria-label="Node ${i + 1}, ${labels[state]}"></button>`).join('\n')}
    </div>
    <div class="flex flex-wrap gap-2.5 font-mono text-[6.5px] tracking-[0.12em] text-[#767771]">
      <span class="flex items-center gap-1"><i class="gx-msg__dot" data-state="ok"></i>HEALTHY ${counts.ok}</span>
      <span class="flex items-center gap-1"><i class="gx-msg__dot" data-state="warn"></i>DEGRADED ${counts.warn}</span>
      <span class="flex items-center gap-1"><i class="gx-msg__dot" data-state="err"></i>OFFLINE ${counts.err}</span>
      <span class="flex items-center gap-1"><i class="gx-msg__dot" data-state="idle"></i>DRAINING ${counts.idle}</span>
    </div>
    <div class="flex items-center gap-2.5 border-t border-[rgba(236,234,227,0.1)] pt-2.5 font-mono text-[8px] tracking-[0.14em] text-[#767771]"><span class="text-[9px] text-[#ECEAE3]" data-name>NODE —</span><span class="flex-1 text-right" data-meta>SELECT A CELL</span><span class="border border-[rgba(236,234,227,0.16)] px-1.5 py-0.5 text-[#8A8B85]" data-badge>IDLE</span></div>
  </div>
</div>
`;

const twCss = `
.gx-msg [data-cell]{border:0;background:rgba(236,234,227,0.1);cursor:pointer;transition:background .25s,transform .2s,box-shadow .3s}
.gx-msg [data-cell][data-state="ok"]{background:rgba(169,232,196,0.22)}
.gx-msg [data-cell][data-state="warn"]{background:rgba(255,106,61,0.5)}
.gx-msg [data-cell][data-state="err"]{background:rgba(216,65,47,0.78)}
.gx-msg [data-cell][data-state="idle"]{background:rgba(236,234,227,0.09)}
.gx-msg [data-cell]:hover{transform:scale(1.12);box-shadow:0 0 0 1px rgba(236,234,227,0.55);z-index:2}
.gx-msg [data-cell].is-sel{box-shadow:0 0 0 1px #ECEAE3,0 0 14px rgba(236,234,227,0.35);z-index:3}
.gx-msg .gx-msg__dot{display:block;width:6px;height:6px;background:rgba(236,234,227,0.1)}
.gx-msg .gx-msg__dot[data-state="ok"]{background:rgba(169,232,196,0.6)}
.gx-msg .gx-msg__dot[data-state="warn"]{background:rgba(255,106,61,0.7)}
.gx-msg .gx-msg__dot[data-state="err"]{background:rgba(216,65,47,0.9)}
.gx-msg.is-warn [data-badge]{color:#FF6A3D;border-color:rgba(255,106,61,0.45)}
.gx-msg.is-err [data-badge]{color:#FF7A5C;border-color:rgba(216,65,47,0.6)}
.gx-msg.is-ok [data-badge]{color:#A9E8C4;border-color:rgba(169,232,196,0.4)}
`;

function setup(root) {
  const cells = Array.from(root.querySelectorAll('[data-cell]'));
  const read = root.querySelector('[data-read]');
  const name = root.querySelector('[data-name]');
  const meta = root.querySelector('[data-meta]');
  const badge = root.querySelector('[data-badge]');
  if (!cells.length) return () => {};
  const ac = new AbortController();
  const labels = { ok: 'HEALTHY', warn: 'DEGRADED', err: 'OFFLINE', idle: 'DRAINING' };
const counts = cells.reduce((acc, cell) => {
  acc[cell.state] = (acc[cell.state] || 0) + 1;
  return acc;
}, {});
  let selected = -1;

  const describe = (cell) => {
    const index = parseInt(cell.getAttribute('data-i'), 10) + 1;
    const state = cell.getAttribute('data-state') || 'ok';
    const uptime = cell.getAttribute('data-uptime') || '—';
    return { index, state, uptime, id: 'NODE ' + String(index).padStart(2, '0') };
  };

  cells.forEach((cell) => {
    cell.addEventListener('pointerenter', () => {
      const info = describe(cell);
      if (read) read.textContent = info.id + ' · ' + info.uptime + '%';
    }, { signal: ac.signal });
    cell.addEventListener('focus', () => {
      const info = describe(cell);
      if (read) read.textContent = info.id + ' · ' + info.uptime + '%';
    }, { signal: ac.signal });
    cell.addEventListener('click', () => {
      const info = describe(cell);
      cells.forEach((other) => other.classList.remove('is-sel'));
      cell.classList.add('is-sel');
      selected = info.index;
      if (name) name.textContent = info.id;
      if (meta) meta.textContent = info.uptime + '% UPTIME · 24H';
      if (badge) badge.textContent = labels[info.state] || 'OK';
      root.classList.remove('is-ok', 'is-warn', 'is-err');
      root.classList.add('is-' + info.state);
      if (read) read.textContent = 'SELECTED ' + info.id + ' · ' + (labels[info.state] || 'OK');
    }, { signal: ac.signal });
  });

  return () => {
    ac.abort();
    cells.forEach((cell) => cell.classList.remove('is-sel'));
    root.classList.remove('is-ok', 'is-warn', 'is-err');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-msg',
  componentName: 'MatrixStatusGrid'
});

export const mount = component.mount;
export const code = component.code;
export default component;

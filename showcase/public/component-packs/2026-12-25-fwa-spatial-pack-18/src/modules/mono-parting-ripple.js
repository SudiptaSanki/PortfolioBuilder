import { define } from '../_kit.js';

/* 14 — Mono parting ripple
   A field of monospace characters that physically parts around the pointer:
   every glyph inside a radius slides away along the pointer vector, and the
   Pull mode reverses the force so characters lean in. The readout counts the
   parted glyphs; leaving the field settles them back. */

export const meta = {
  slug: 'mono-parting-ripple',
  name: 'Mono parting ripple',
  group: 'ASCII & Generative Type',
  blurb: 'A grid of monospace glyphs that parts around the pointer: every character inside a soft radius slides away along the pointer vector, and Pull mode reverses the force so the glyphs lean in. The readout counts what moved; leaving the field settles everything back.',
  hint: 'sweep the pointer across the letters · switch Part / Pull'
};

const ROWS_TEXT = [
  'the archive opens one letter at a time and the letters',
  'step aside for the pointer then settle back into line',
  'every glyph knows its neighbour and keeps the spacing',
  'monospace is a score; the cursor is only conducting it',
  'cards fan, discs turn, and type answers the hand that',
  'moves across it. this line is here to be parted too.',
  'nothing is painted that the reader cannot push around',
  'so sweep the pointer through and watch the field part',
  'one more row of text to carry the ripple to the edge'
];

let plain = '';
for (let r = 0; r < ROWS_TEXT.length; r += 1) {
  let line = ROWS_TEXT[r];
  while (line.length < 48) line += ' ';
  plain += line.slice(0, 48) + (r < ROWS_TEXT.length - 1 ? '\n' : '');
}

const html = `
<div class="fx-mpr__inner" data-root>
  <div class="fx-mpr__head">
    <p class="fx-mpr__read" data-read>Settled · 0 glyphs moved</p>
    <button class="fx-mpr__mode" type="button" data-mode-btn aria-pressed="false">Pull mode</button>
  </div>
  <div class="fx-mpr__field" data-field>
    <pre class="fx-mpr__pre" data-pre aria-hidden="true"></pre>
    <span class="fx-mpr__ring" data-ring aria-hidden="true"></span>
  </div>
  <p class="fx-mpr__hint">Characters slide away from the pointer · Pull leans them in</p>
</div>
`;

const css = `
.fx-mpr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-mpr,.fx-mpr *,.fx-mpr *::before,.fx-mpr *::after{box-sizing:border-box}
.fx-mpr__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:16px;background:radial-gradient(88% 82% at 50% 36%,#162432 0%,#0C0F14 62%,#080B10 100%)}
.fx-mpr__head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-mpr__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-mpr__mode{appearance:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(245,158,11,.5);background:rgba(245,158,11,.14);color:#FDE68A;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-mpr__mode:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-mpr__mode:active{transform:scale(.95)}
@media (hover:hover){.fx-mpr__mode:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-mpr__mode[aria-pressed="true"]{background:#7DD3FC;border-color:#7DD3FC;color:#082F49}
.fx-mpr__field{position:relative;flex:1;min-height:0;border-radius:18px;border:1px solid rgba(234,240,246,.1);overflow:hidden;background:#0A0E15;display:grid;place-items:center;cursor:crosshair;touch-action:none}
.fx-mpr__pre{margin:0;padding:6px 4px;font-family:'Commit Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:1.42;letter-spacing:.04em;color:#C9D6E4;white-space:pre;user-select:none;pointer-events:none}
.fx-mpr__pre span{display:inline-block;transition:transform .18s ease-out,color .18s;will-change:transform}
.fx-mpr__pre span.is-hot{color:#FDE68A}
.fx-mpr__field[data-mode="pull"] .fx-mpr__pre span.is-hot{color:#7DD3FC}
.fx-mpr__ring{position:absolute;left:0;top:0;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;border:1px dashed rgba(245,158,11,.5);pointer-events:none;opacity:0;transition:opacity .22s;transform:translate(var(--rx,50%),var(--ry,50%))}
.fx-mpr__field.is-live .fx-mpr__ring{opacity:.9}
.fx-mpr__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-mpr__inner{padding:10px;gap:6px}
  .fx-mpr__pre{font-size:6.6px;line-height:1.5}
  .fx-mpr__read{font-size:7.5px}
  .fx-mpr__mode{padding:0 12px;font-size:10.5px}
  .fx-mpr__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-mpr__pre span,.fx-mpr__mode,.fx-mpr__ring{transition:none !important}
}
`;

const twHtml = `
<div class="fx-mpr__inner absolute inset-0 flex flex-col gap-2 p-4" data-root>
  <div class="fx-mpr__head flex items-center justify-between gap-2.5">
    <p class="fx-mpr__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read>Settled · 0 glyphs moved</p>
    <button class="fx-mpr__mode min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-mode-btn aria-pressed="false">Pull mode</button>
  </div>
  <div class="fx-mpr__field relative grid min-h-0 flex-1 cursor-crosshair touch-none place-items-center overflow-hidden rounded-2xl" data-field>
    <pre class="fx-mpr__pre pointer-events-none m-0 select-none whitespace-pre px-1 py-1.5 font-mono text-[11px]" data-pre aria-hidden="true"></pre>
    <span class="fx-mpr__ring pointer-events-none absolute left-0 top-0 size-14 rounded-full border border-dashed" data-ring aria-hidden="true"></span>
  </div>
  <p class="fx-mpr__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Characters slide away from the pointer · Pull leans them in</p>
</div>
`;

const twCss = css;

function setup(root) {
  const field = root.querySelector('[data-field]');
  const pre = root.querySelector('[data-pre]');
  const readEl = root.querySelector('[data-read]');
  const modeBtn = root.querySelector('[data-mode-btn]');
  const ring = root.querySelector('[data-ring]');
  let pull = false;
  let spans = [];
  let coords = [];
  let moved = 0;

  const text = pre.getAttribute('data-src') || '';
  const SOURCE = text ||
    'the archive opens one letter at a time and the letters\n' +
    'step aside for the pointer then settle back into line\n' +
    'every glyph knows its neighbour and keeps the spacing\n' +
    'monospace is a score; the cursor is only conducting it\n' +
    'cards fan, discs turn, and type answers the hand that\n' +
    'moves across it. this line is here to be parted too.\n' +
    'nothing is painted that the reader cannot push around\n' +
    'so sweep the pointer through and watch the field part\n' +
    'one more row of text to carry the ripple to the edge';

  function build() {
    pre.textContent = '';
    spans = [];
    coords = [];
    const rows = SOURCE.split('\n');
    rows.forEach(function (line, r) {
      for (let c = 0; c < line.length; c += 1) {
        const span = document.createElement('span');
        const ch = line[c];
        span.textContent = ch === ' ' ? '\u00a0' : ch;
        pre.appendChild(span);
        spans.push(span);
      }
      if (r < rows.length - 1) pre.appendChild(document.createTextNode('\n'));
    });
  }

  function reset() {
    spans.forEach(function (span) {
      span.style.transform = '';
      span.classList.remove('is-hot');
    });
    moved = 0;
    field.classList.remove('is-live');
    readEl.textContent = 'Settled · 0 glyphs moved';
  }

  let tick = 0;
  function onMove(e) {
    if (tick) return;
    tick = window.requestAnimationFrame(function () {
      tick = 0;
      const r = field.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      field.classList.add('is-live');
      ring.style.setProperty('--rx', mx + 'px');
      ring.style.setProperty('--ry', my + 'px');
      const radius = Math.max(56, Math.min(96, r.width * 0.16));
      let count = 0;
      for (let i = 0; i < spans.length; i += 1) {
        const span = spans[i];
        const b = span.getBoundingClientRect();
        if (b.width === 0) continue;
        const cx = b.left - r.left + b.width / 2;
        const cy = b.top - r.top + b.height / 2;
        const dx = cx - mx;
        const dy = cy - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > radius) {
          if (span.style.transform) {
            span.style.transform = '';
            span.classList.remove('is-hot');
          }
          continue;
        }
        const force = Math.pow(1 - dist / radius, 1.5);
        const dir = pull ? -1 : 1;
        const tx = (dx / (dist + 0.001)) * force * 16 * dir;
        const ty = (dy / (dist + 0.001)) * force * 12 * dir;
        span.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px)';
        span.classList.add('is-hot');
        count += 1;
      }
      moved = count;
      readEl.textContent = (pull ? 'Pulled · ' : 'Parted · ') + moved + ' glyphs moved';
      root.setAttribute('data-moved', String(moved));
    });
  }
  function onLeave() {
    if (tick) { window.cancelAnimationFrame(tick); tick = 0; }
    reset();
  }
  function onMode() {
    pull = !pull;
    modeBtn.setAttribute('aria-pressed', pull ? 'true' : 'false');
    modeBtn.textContent = pull ? 'Part mode' : 'Pull mode';
    field.setAttribute('data-mode', pull ? 'pull' : 'part');
    if (!field.classList.contains('is-live')) readEl.textContent = pull ? 'Pull ready · sweep the pointer' : 'Settled · 0 glyphs moved';
  }

  build();
  field.addEventListener('pointermove', onMove);
  field.addEventListener('pointerleave', onLeave);
  modeBtn.addEventListener('click', onMode);
  field.setAttribute('data-mode', 'part');

  return function () {
    if (tick) window.cancelAnimationFrame(tick);
    field.removeEventListener('pointermove', onMove);
    field.removeEventListener('pointerleave', onLeave);
    modeBtn.removeEventListener('click', onMode);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-mpr',
  componentName: 'MonoPartingRipple'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 07 — ASCII plasma field
   A four-term plasma field rendered as type: the scalar is quantised into a
   glyph ramp and a five-step colour ramp, so the whole surface is text, not
   pixels. The pointer injects a fifth ripple; the ramp buttons re-cut it. */

export const meta = {
  slug: 'ascii-plasma-field',
  name: 'ASCII plasma field',
  group: 'ASCII & Kinetic Physics',
  blurb: 'A four-term plasma rendered as type, quantised into a glyph ramp and a five-step colour ramp. The pointer injects a ripple into the field and three ramps re-cut the whole surface.',
  hint: 'move to ripple · 1 2 3 change the ramp'
};

const html = `
<div class="fx-ap" data-root>
  <canvas class="fx-ap__canvas" data-canvas aria-hidden="true"></canvas>
  <span class="fx-ap__scan" aria-hidden="true"></span>
  <span class="fx-ap__edge" aria-hidden="true"></span>

  <div class="fx-ap__hud" aria-hidden="true">
    <span class="fx-ap__tag"><i></i>PLASMA · 4 TERMS</span>
    <span class="fx-ap__read" data-read>RAMP DENSE · 66 × 36</span>
  </div>

  <div class="fx-ap__ramps" role="group" aria-label="Glyph ramp">
    <button class="fx-ap__ramp" type="button" data-ramp="0" aria-pressed="true">Dense</button>
    <button class="fx-ap__ramp" type="button" data-ramp="1" aria-pressed="false">Blocks</button>
    <button class="fx-ap__ramp" type="button" data-ramp="2" aria-pressed="false">Dots</button>
  </div>

  <p class="fx-ap__hint">MOVE TO RIPPLE · 1 2 3 CHANGE THE RAMP · ENTER PULSES</p>
</div>
`;

const css = `
.fx-ap{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-ap,.fx-ap *,.fx-ap *::before,.fx-ap *::after{box-sizing:border-box}
.fx-ap__canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.fx-ap__scan{position:absolute;inset:0;pointer-events:none;z-index:2;
  background:repeating-linear-gradient(0deg,rgba(9,9,11,.5) 0 1px,transparent 1px 3px)}
.fx-ap__edge{position:absolute;inset:0;pointer-events:none;z-index:3;
  background:radial-gradient(82% 76% at 50% 50%,transparent 44%,rgba(9,9,11,.7) 92%)}
.fx-ap__hud{position:absolute;left:16px;right:16px;top:13px;z-index:4;display:flex;
  align-items:baseline;justify-content:space-between;gap:10px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-ap__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-ap__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-ap__read{color:#A855F7;font-variant-numeric:tabular-nums}
.fx-ap__ramps{position:absolute;left:16px;bottom:28px;z-index:5;display:flex;gap:5px}
.fx-ap__ramp{appearance:none;border:1px solid rgba(244,244,245,.16);background:rgba(9,9,11,.6);
  color:#A1A1AA;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8.5px;
  letter-spacing:.1em;text-transform:uppercase;padding:5px 9px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s,transform .16s}
.fx-ap__ramp:hover{color:#F4F4F5;border-color:rgba(34,211,238,.6)}
.fx-ap__ramp:active{transform:scale(.94)}
.fx-ap__ramp[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
.fx-ap__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:right;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-ap__hint{display:none}
  .fx-ap__read{font-size:7px}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="fx-ap__canvas absolute inset-0 block h-full w-full" data-canvas aria-hidden="true"></canvas>
  <span class="pointer-events-none absolute inset-0 z-[2] bg-[repeating-linear-gradient(0deg,rgba(9,9,11,0.5)_0_1px,transparent_1px_3px)]" aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(82%_76%_at_50%_50%,transparent_44%,rgba(9,9,11,0.7)_92%)]" aria-hidden="true"></span>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#22D3EE] shadow-[0_0_7px_#22D3EE]"></i>PLASMA · 4 TERMS</span>
    <span class="text-[#A855F7] [font-variant-numeric:tabular-nums]" data-read>RAMP DENSE · 66 × 36</span>
  </div>

  <div class="absolute bottom-7 left-4 z-[5] flex gap-1" role="group" aria-label="Glyph ramp">
    <button class="fx-ap__ramp cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-[#09090B99] px-2 py-1 text-[8.5px] uppercase tracking-[0.1em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-ramp="0" aria-pressed="true">Dense</button>
    <button class="fx-ap__ramp cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-[#09090B99] px-2 py-1 text-[8.5px] uppercase tracking-[0.1em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-ramp="1" aria-pressed="false">Blocks</button>
    <button class="fx-ap__ramp cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-[#09090B99] px-2 py-1 text-[8.5px] uppercase tracking-[0.1em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-ramp="2" aria-pressed="false">Dots</button>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-right text-[7px] tracking-[0.18em] text-[#52525B]">MOVE TO RIPPLE · 1 2 3 CHANGE THE RAMP · ENTER PULSES</p>
</div>
`;

const twCss = `
.fx-ap__ramp[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const rampButtons = Array.prototype.slice.call(root.querySelectorAll('[data-ramp]'));
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');

  const RAMPS = [
    { name: 'DENSE', chars: ' .:-=+*#%@' },
    { name: 'BLOCKS', chars: ' ░▒▓█' },
    { name: 'DOTS', chars: ' ·∙•○●' }
  ];
  const COLORS = [
    'rgba(34,211,238,.22)',
    'rgba(34,211,238,.5)',
    'rgba(129,140,248,.62)',
    'rgba(168,85,247,.8)',
    'rgba(244,244,245,.92)'
  ];

  let ramp = 0;
  let px = 0.5;
  let py = 0.5;
  let tx = 0.5;
  let ty = 0.5;
  let pulse = 0;
  let phase = 0;
  let cols = 66;
  let rows = 36;
  let cw = 10;
  let ch = 12;
  let w = 0;
  let h = 0;
  let frame = 0;
  let raf = 0;

  function size() {
    w = root.clientWidth || 660;
    h = root.clientHeight || 432;
    cw = w < 420 ? 9 : 10;
    ch = w < 420 ? 11 : 12;
    cols = Math.max(12, Math.floor(w / cw));
    rows = Math.max(8, Math.floor(h / ch));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    read.textContent = 'RAMP ' + RAMPS[ramp].name + ' · ' + cols + ' × ' + rows;
    paint();
  }

  function paint() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, w, h);

    const set = RAMPS[ramp].chars;
    const buckets = [[], [], [], [], []];
    const aspect = cols / Math.max(1, rows);
    const cx = px * aspect;
    const cy = py;
    for (let j = 0; j < rows; j += 1) {
      const y = j + 0.5;
      const v = (j + 0.5) / rows;
      for (let i = 0; i < cols; i += 1) {
        const x = i + 0.5;
        const u = ((i + 0.5) / cols) * aspect;
        let p = Math.sin(u * 5.4 + phase) + Math.sin(v * 4.7 - phase * 0.7);
        p += Math.sin((u + v) * 3.5 + phase * 0.45) + Math.sin(Math.sqrt((u - cx) * (u - cx) + (v - cy) * (v - cy)) * 7.6 - phase * 1.3);
        p += Math.sin(u * 2.2 - v * 2.8 + pulse) * 0.8;
        const t = (p + 4.4) / 8.8;
        const q = Math.max(0, Math.min(1, t)) * 0.999;
        const idx = Math.floor(q * (set.length - 1));
        const glyph = set.charAt(idx);
        if (glyph === ' ') continue;
        const level = Math.min(4, Math.floor(q * 5));
        buckets[level].push(glyph + '\t' + x + '\t' + y);
      }
    }

    ctx.font = '600 ' + Math.round(ch * 0.94) + 'px ui-monospace,Menlo,monospace';
    ctx.textBaseline = 'middle';
    for (let level = 0; level < 5; level += 1) {
      if (!buckets[level].length) continue;
      ctx.fillStyle = COLORS[level];
      const list = buckets[level];
      for (let k = 0; k < list.length; k += 1) {
        const parts = list[k].split('\t');
        ctx.fillText(parts[0], (Number(parts[1]) - 0.5) * cw + cw * 0.14, Number(parts[2]) * ch);
      }
    }
  }

  function aim(event) {
    const rect = root.getBoundingClientRect();
    tx = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
    ty = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));
  }

  root.addEventListener('pointermove', aim, { signal });
  root.addEventListener('pointerdown', (event) => {
    if (event.target.closest && event.target.closest('button')) return;
    aim(event);
    pulse += 1.4;
  }, { signal });

  function setRamp(value) {
    ramp = value;
    rampButtons.forEach((button) => {
      button.setAttribute('aria-pressed', Number(button.dataset.ramp) === value ? 'true' : 'false');
    });
    read.textContent = 'RAMP ' + RAMPS[ramp].name + ' · ' + cols + ' × ' + rows;
    paint();
  }

  rampButtons.forEach((button) => {
    button.addEventListener('click', () => setRamp(Number(button.dataset.ramp)), { signal });
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === '1') { setRamp(0); return; }
    if (event.key === '2') { setRamp(1); return; }
    if (event.key === '3') { setRamp(2); return; }
    if (event.key === 'Enter' || event.key === ' ') { pulse += 1.6; event.preventDefault(); return; }
    const stepSize = 0.05;
    if (event.key === 'ArrowLeft') { tx -= stepSize; event.preventDefault(); }
    else if (event.key === 'ArrowRight') { tx += stepSize; event.preventDefault(); }
    else if (event.key === 'ArrowUp') { ty -= stepSize; event.preventDefault(); }
    else if (event.key === 'ArrowDown') { ty += stepSize; event.preventDefault(); }
    else return;
    tx = Math.max(0, Math.min(1, tx));
    ty = Math.max(0, Math.min(1, ty));
  });

  function tick() {
    frame += 1;
    if (!reduce) phase += 0.052;
    px += (tx - px) * 0.12;
    py += (ty - py) * 0.12;
    pulse *= 0.94;
    if (frame % 2 === 0 || reduce) paint();
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const ro = new window.ResizeObserver(size);
    ro.observe(root);
    signal.addEventListener('abort', () => ro.disconnect());
  } else {
    window.addEventListener('resize', size, { signal });
  }

  size();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ap',
  componentName: 'AsciiPlasmaField'
});

export const mount = component.mount;
export const code = component.code;
export default component;

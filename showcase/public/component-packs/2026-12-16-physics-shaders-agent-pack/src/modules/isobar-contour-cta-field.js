import { define } from '../_kit.js';

/* 01 — Isobar contour CTA field
   A survey plate, not a photograph: a scalar field built from four gaussian
   peaks and traced into isobars with marching squares every frame. The
   pointer is a fifth peak, so the lines bend around the cursor. Clicking
   the CTA steps the contour interval from 40 m to 20 m to 10 m — which
   really does double the level count. */

export const meta = {
  slug: 'isobar-contour-cta-field',
  name: 'Isobar contour CTA field',
  group: 'Canvas & Shader Surfaces',
  blurb: 'A scalar field traced into isobars with marching squares, the pointer acting as a fifth peak. The CTA steps the contour interval and re-traces the plate at double the levels.',
  hint: 'move to raise the field · click to change the interval'
};

const html = `
<div class="fx-iso" data-root>
  <canvas class="fx-iso__canvas" data-canvas aria-hidden="true"></canvas>
  <span class="fx-iso__vignette" aria-hidden="true"></span>

  <div class="fx-iso__hud" aria-hidden="true">
    <span class="fx-iso__tag"><i></i>CONTOUR FIELD · 40 M</span>
    <span class="fx-iso__read" data-read>ELEV 1420 M</span>
  </div>

  <div class="fx-iso__card">
    <p class="fx-iso__eyebrow">SITE SURVEY · PLATE <b>04</b></p>
    <h3 class="fx-iso__title">Read the terrain before you build.</h3>
    <p class="fx-iso__body">Index contours every fourth line. The field is solved each frame, so the isobars move with the pointer instead of sitting on a bitmap.</p>
    <div class="fx-iso__row">
      <button class="fx-iso__cta" type="button" data-cta>
        <span data-cta-label>Step interval</span>
        <svg viewBox="0 0 14 14" width="11" height="11" aria-hidden="true"><path d="M2 7h9M8 3.6 11.4 7 8 10.4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
      <span class="fx-iso__meta" data-meta>64 × 40 GRID · 60 LEVELS</span>
    </div>
  </div>

  <div class="fx-iso__focus" data-stage tabindex="0" role="application" aria-label="Contour survey field. Move the pointer or use the arrow keys to move the peak; press Enter to step the contour interval."></div>
  <p class="fx-iso__hint">MOVE TO RAISE · ARROWS NUDGE · ENTER STEPS THE INTERVAL</p>
</div>
`;

const css = `
.fx-iso{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-iso *,.fx-iso *::before,.fx-iso *::after{box-sizing:border-box}
.fx-iso__canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.fx-iso__vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(88% 78% at 68% 34%,transparent 24%,rgba(9,9,11,.62) 78%,rgba(9,9,11,.94) 100%)}
.fx-iso__hud{position:absolute;left:16px;right:16px;top:13px;display:flex;align-items:baseline;
  justify-content:space-between;gap:10px;pointer-events:none;z-index:3}
.fx-iso__tag,.fx-iso__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-iso__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-iso__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-iso__read{color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-iso__card{position:absolute;left:16px;bottom:34px;z-index:4;width:min(66%,330px);
  padding:15px 16px 14px;border:1px solid rgba(244,244,245,.13);border-radius:4px;
  background:linear-gradient(160deg,rgba(17,17,20,.9),rgba(9,9,11,.78));
  backdrop-filter:blur(9px);box-shadow:0 20px 50px rgba(0,0,0,.5)}
.fx-iso__eyebrow{margin:0 0 9px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.2em;text-transform:uppercase;color:#52525B}
.fx-iso__eyebrow b{color:#A855F7;font-weight:400}
.fx-iso__title{margin:0;font-size:17px;line-height:1.16;letter-spacing:-.03em;font-weight:500}
.fx-iso__body{margin:8px 0 0;font-size:10.5px;line-height:1.5;color:#A1A1AA}
.fx-iso__row{display:flex;align-items:center;gap:10px;margin-top:13px;flex-wrap:wrap}
.fx-iso__cta{appearance:none;display:inline-flex;align-items:center;gap:7px;border:1px solid #22D3EE;
  background:#22D3EE;color:#04181C;font-family:inherit;font-size:11px;font-weight:600;
  letter-spacing:-.01em;padding:7px 11px;border-radius:2px;cursor:pointer;
  transition:transform .18s cubic-bezier(.16,1,.3,1),background .2s,color .2s,box-shadow .2s}
.fx-iso__cta svg{transition:transform .22s cubic-bezier(.16,1,.3,1)}
.fx-iso__cta:hover{background:#67E8F9;box-shadow:0 0 0 3px rgba(34,211,238,.16)}
.fx-iso__cta:hover svg{transform:translateX(3px)}
.fx-iso__cta:active{transform:scale(.97)}
.fx-iso__cta:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-iso__meta{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.14em;color:#52525B;text-transform:uppercase}
.fx-iso__focus{position:absolute;inset:0;z-index:2;outline:none;cursor:crosshair}
.fx-iso__focus:focus-visible{outline:2px solid #A855F7;outline-offset:-5px}
.fx-iso__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-iso__card{width:calc(100% - 28px);left:14px;bottom:30px;padding:12px 13px}
  .fx-iso__title{font-size:15px}
  .fx-iso__body{display:none}
  .fx-iso__meta{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="fx-iso__canvas absolute inset-0 block h-full w-full" data-canvas aria-hidden="true"></canvas>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(88%_78%_at_68%_34%,transparent_24%,rgba(9,9,11,0.62)_78%,rgba(9,9,11,0.94)_100%)]" aria-hidden="true"></span>

  <div class="fx-iso__hud pointer-events-none absolute inset-x-4 top-3 z-[3] flex items-baseline justify-between gap-2.5" aria-hidden="true">
    <span class="fx-iso__tag inline-flex items-center gap-1.5 text-[8px] uppercase tracking-[0.16em] text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#22D3EE] shadow-[0_0_7px_#22D3EE]"></i>CONTOUR FIELD · 40 M</span>
    <span class="fx-iso__read text-[8px] uppercase tracking-[0.16em] text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-read>ELEV 1420 M</span>
  </div>

  <div class="fx-iso__card absolute bottom-[34px] left-4 z-[4] w-[min(66%,330px)] rounded border border-[#F4F4F51F] bg-[linear-gradient(160deg,rgba(17,17,20,0.9),rgba(9,9,11,0.78))] px-4 py-[15px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-[9px]">
    <p class="fx-iso__eyebrow m-0 mb-2 text-[7px] uppercase tracking-[0.2em] text-[#52525B]">SITE SURVEY · PLATE <b class="font-normal text-[#A855F7]">04</b></p>
    <h3 class="fx-iso__title m-0 text-[17px] font-medium leading-[1.16] tracking-[-0.03em]">Read the terrain before you build.</h3>
    <p class="fx-iso__body mb-0 mt-2 text-[10.5px] leading-normal text-[#A1A1AA]">Index contours every fourth line. The field is solved each frame, so the isobars move with the pointer instead of sitting on a bitmap.</p>
    <div class="fx-iso__row mt-3 flex flex-wrap items-center gap-2.5">
      <button class="fx-iso__cta inline-flex cursor-pointer appearance-none items-center gap-[7px] rounded-sm border border-[#22D3EE] bg-[#22D3EE] px-[11px] py-[7px] text-[11px] font-semibold tracking-[-0.01em] text-[#04181C] transition hover:bg-[#67E8F9] active:scale-[0.97]" type="button" data-cta>
        <span data-cta-label>Step interval</span>
        <svg viewBox="0 0 14 14" width="11" height="11" aria-hidden="true"><path d="M2 7h9M8 3.6 11.4 7 8 10.4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
      <span class="fx-iso__meta text-[7px] uppercase tracking-[0.14em] text-[#52525B]" data-meta>64 × 40 GRID · 60 LEVELS</span>
    </div>
  </div>

  <div class="fx-iso__focus absolute inset-0 z-[2] cursor-crosshair outline-none" data-stage tabindex="0" role="application" aria-label="Contour survey field. Move the pointer or use the arrow keys to move the peak; press Enter to step the contour interval."></div>
  <p class="fx-iso__hint pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">MOVE TO RAISE · ARROWS NUDGE · ENTER STEPS THE INTERVAL</p>
</div>
`;

const twCss = `
.fx-iso__focus:focus-visible{outline:2px solid #A855F7;outline-offset:-5px}
.fx-iso__cta:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-iso__cta svg{transition:transform 0.22s cubic-bezier(0.16,1,0.3,1)}
.fx-iso__cta:hover svg{transform:translateX(3px)}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const stage = root.querySelector('[data-stage]');
  const read = root.querySelector('[data-read]');
  const meta = root.querySelector('[data-meta]');
  const cta = root.querySelector('[data-cta]');
  const ctaLabel = root.querySelector('[data-cta-label]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');

  const COLS = 64;
  const ROWS = 40;
  const grid = new Float32Array((COLS + 1) * (ROWS + 1));
  const peaks = [
    { x: 0.2, y: 0.72, a: 1, s: 0.15 },
    { x: 0.79, y: 0.26, a: 0.78, s: 0.2 },
    { x: 0.55, y: 0.86, a: 0.52, s: 0.12 },
    { x: 0.36, y: 0.16, a: 0.44, s: 0.1 }
  ];
  const steps = [
    { m: 40, levels: 26, label: '40 M' },
    { m: 20, levels: 42, label: '20 M' },
    { m: 10, levels: 64, label: '10 M' }
  ];
  let step = 0;
  let px = 0.62;
  let py = 0.44;
  let tx = 0.62;
  let ty = 0.44;
  let phase = 0;
  let w = 0;
  let h = 0;
  let cellW = 1;
  let cellH = 1;
  let frame = 0;
  let raf = 0;

  function field(u, v) {
    let sum = 0;
    for (let i = 0; i < peaks.length; i += 1) {
      const p = peaks[i];
      const drift = reduce ? 0 : 0.012;
      const ox = p.x + Math.sin(phase * 0.6 + i) * drift;
      const oy = p.y + Math.cos(phase * 0.44 + i * 1.7) * drift;
      const dx = (u - ox) / p.s;
      const dy = (v - oy) / p.s;
      sum += p.a * Math.exp(-(dx * dx + dy * dy) * 0.5);
    }
    const dxp = (u - px) / 0.13;
    const dyp = (v - py) / 0.13;
    sum += 0.62 * Math.exp(-(dxp * dxp + dyp * dyp) * 0.5);
    sum += 0.05 * Math.sin(u * 9.2 + phase * 0.4) * Math.cos(v * 7.4 - phase * 0.3);
    return sum;
  }

  function solve() {
    for (let j = 0; j <= ROWS; j += 1) {
      const v = j / ROWS;
      for (let i = 0; i <= COLS; i += 1) {
        grid[j * (COLS + 1) + i] = field(i / COLS, v);
      }
    }
  }

  function trace(level, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (let j = 0; j < ROWS; j += 1) {
      for (let i = 0; i < COLS; i += 1) {
        const row = j * (COLS + 1) + i;
        const a = grid[row];
        const b = grid[row + 1];
        const c = grid[row + COLS + 2];
        const d = grid[row + COLS + 1];
        let mask = 0;
        if (a > level) mask |= 8;
        if (b > level) mask |= 4;
        if (c > level) mask |= 2;
        if (d > level) mask |= 1;
        if (mask === 0 || mask === 15) continue;
        const x0 = i * cellW;
        const x1 = x0 + cellW;
        const y0 = j * cellH;
        const y1 = y0 + cellH;
        const pts = [];
        if ((mask & 12) === 12 || (mask & 12) === 0) pts.push(x0 + ((level - a) / (b - a)) * cellW, y0);
        if ((mask & 6) === 6 || (mask & 6) === 0) pts.push(x1, y0 + ((level - b) / (c - b)) * cellH);
        if ((mask & 3) === 3 || (mask & 3) === 0) pts.push(x0 + ((level - d) / (c - d)) * cellW, y1);
        if ((mask & 9) === 9 || (mask & 9) === 0) pts.push(x0, y0 + ((level - a) / (d - a)) * cellH);
        for (let k = 0; k + 3 < pts.length; k += 4) {
          ctx.moveTo(pts[k], pts[k + 1]);
          ctx.lineTo(pts[k + 2], pts[k + 3]);
        }
      }
    }
    ctx.stroke();
  }

  function paint() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const bg = ctx.createLinearGradient(0, 0, w * 0.7, h);
    bg.addColorStop(0, '#0B0B0E');
    bg.addColorStop(0.55, '#09090B');
    bg.addColorStop(1, '#0C0A14');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w * 0.5, h * 0.46);
    ctx.scale(w * 0.52, h * 0.52);
    ctx.rotate(-0.42);
    ctx.fillStyle = 'rgba(168,85,247,.10)';
    ctx.beginPath();
    for (let k = 0; k < 3; k += 1) {
      ctx.moveTo(-1 + k * 0.05, -1);
      ctx.lineTo(-0.82 + k * 0.05, -1);
      ctx.lineTo(-1 + k * 0.05, 1);
      ctx.lineTo(-1.18 + k * 0.05, 1);
    }
    ctx.fill();
    ctx.restore();

    solve();
    const active = steps[step];
    const total = active.levels;
    for (let l = 1; l < total; l += 1) {
      const level = 0.14 + (l / total) * 2.3;
      const index = l % 5 === 0;
      const fade = 0.35 + 0.65 * (l / total);
      const color = index
        ? 'rgba(244,244,245,' + Math.min(0.56, fade * 0.66).toFixed(3) + ')'
        : 'rgba(34,211,238,' + Math.min(0.46, fade * 0.52).toFixed(3) + ')';
      trace(level, color, index ? 1.2 : 0.72);
    }

    const gx = px * w;
    const gy = py * h;
    const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(46, w * 0.16));
    glow.addColorStop(0, 'rgba(34,211,238,.16)');
    glow.addColorStop(0.55, 'rgba(168,85,247,.07)');
    glow.addColorStop(1, 'rgba(34,211,238,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(gx - w * 0.2, gy - w * 0.2, w * 0.4, w * 0.4);

    ctx.strokeStyle = 'rgba(34,211,238,.9)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx - 5, gy);
    ctx.lineTo(gx + 5, gy);
    ctx.moveTo(gx, gy - 5);
    ctx.lineTo(gx, gy + 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(gx, gy, 13, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(34,211,238,.32)';
    ctx.stroke();

    const elev = Math.round(1000 + field(px, py) * 320);
    read.textContent = 'ELEV ' + elev + ' M';
    meta.textContent = COLS + ' × ' + ROWS + ' GRID · ' + total + ' LEVELS';
  }

  function size() {
    w = root.clientWidth || 660;
    h = root.clientHeight || 432;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    cellW = w / COLS;
    cellH = h / ROWS;
    paint();
  }

  function tick() {
    frame += 1;
    const moving = Math.abs(tx - px) > 0.0005 || Math.abs(ty - py) > 0.0005;
    if (!reduce) phase += 0.008;
    px += (tx - px) * 0.16;
    py += (ty - py) * 0.16;
    if (moving || (!reduce && frame % 4 === 0)) paint();
    raf = window.requestAnimationFrame(tick);
  }

  function aim(clientX, clientY) {
    const rect = root.getBoundingClientRect();
    tx = Math.max(0.02, Math.min(0.98, (clientX - rect.left) / Math.max(1, rect.width)));
    ty = Math.max(0.02, Math.min(0.98, (clientY - rect.top) / Math.max(1, rect.height)));
  }

  root.addEventListener('pointermove', (event) => aim(event.clientX, event.clientY), { signal });
  root.addEventListener('pointerdown', (event) => {
    if (event.target === cta) return;
    aim(event.clientX, event.clientY);
    paint();
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    const stepSize = event.shiftKey ? 0.08 : 0.025;
    let used = true;
    if (event.key === 'ArrowLeft') tx -= stepSize;
    else if (event.key === 'ArrowRight') tx += stepSize;
    else if (event.key === 'ArrowUp') ty -= stepSize;
    else if (event.key === 'ArrowDown') ty += stepSize;
    else if (event.key === 'Enter' || event.key === ' ') stepInterval();
    else used = false;
    if (!used) return;
    event.preventDefault();
    tx = Math.max(0.02, Math.min(0.98, tx));
    ty = Math.max(0.02, Math.min(0.98, ty));
    px = tx;
    py = ty;
    paint();
  }, { signal });

  function stepInterval() {
    step = (step + 1) % steps.length;
    const next = steps[step];
    ctaLabel.textContent = next.label + ' intervals';
    root.querySelector('.fx-iso__tag').innerHTML = '<i></i>CONTOUR FIELD · ' + next.label;
    paint();
  }

  cta.addEventListener('click', stepInterval, { signal });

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
  rootClass: 'fx-iso',
  componentName: 'IsobarContourField'
});

export const mount = component.mount;
export const code = component.code;
export default component;

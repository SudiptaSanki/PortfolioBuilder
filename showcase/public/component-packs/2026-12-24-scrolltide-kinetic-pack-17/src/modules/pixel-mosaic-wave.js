import { define } from '../_kit.js';

/* 08 — Pixel mosaic wave
   A crisp grid of square mosaic tiles flipping between four ink tones in a
   diagonal ripple. Each cell reads one sine phase offset by its diagonal
   index and its distance from the pointer, then snaps to the nearest of four
   flat colours — no gradients, no blur, true pixel edges. */

export const meta = {
  slug: 'pixel-mosaic-wave',
  name: 'Pixel mosaic wave',
  group: 'Paper, Pixel & Depth Surfaces',
  blurb: 'Crisp mosaic pixel tiles flipping colour in diagonal ripple sweeps. Every square reads one quantised sine phase — offset by its diagonal index and its distance from the pointer — and snaps to one of four flat ink tones, so the wave reads as hard pixel steps rather than a gradient. Sweep fires a phase kick, Palette swaps violet for lime dominance.',
  hint: 'move the pointer to steer the ripple origin · fire a sweep · swap the palette'
};

const html = `
<div class="fx-pmw__inner" data-root>
  <canvas class="fx-pmw__canvas" data-canvas aria-label="Crisp mosaic pixel tiles flipping colour in diagonal ripple sweeps"></canvas>
  <div class="fx-pmw__frame" aria-hidden="true"></div>

  <div class="fx-pmw__hud">
    <span class="fx-pmw__tag"><i aria-hidden="true"></i>PIXEL MOSAIC · WAVE</span>
    <span class="fx-pmw__read" data-read>286 TILES · VIOLET · SWEEPS 0</span>
  </div>

  <div class="fx-pmw__controls" role="group" aria-label="Mosaic controls">
    <button class="fx-pmw__btn" type="button" data-sweep>Sweep</button>
    <button class="fx-pmw__btn" type="button" data-pal aria-pressed="false">Lime mosaic</button>
    <button class="fx-pmw__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-pmw__hint">ONE SIN PHASE PER TILE · FOUR QUANTISED TONES · HARD PIXEL EDGES</p>
</div>
`;

const css = `
.fx-pmw{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-pmw,.fx-pmw *,.fx-pmw *::before,.fx-pmw *::after{box-sizing:border-box}
.fx-pmw__inner{position:absolute;inset:0;overflow:hidden;background:#06070B}
.fx-pmw__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;image-rendering:pixelated}
.fx-pmw__frame{position:absolute;inset:0;pointer-events:none;background:radial-gradient(112% 100% at 50% 46%,transparent 56%,rgba(4,5,9,.62) 100%),linear-gradient(180deg,rgba(4,5,9,.4),transparent 18%,transparent 80%,rgba(4,5,9,.5))}
.fx-pmw__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-pmw__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.66);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-pmw__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-pmw__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-pmw__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;flex-wrap:wrap;gap:8px}
.fx-pmw__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.76);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-pmw__btn:active{transform:scale(.95)}
.fx-pmw__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24;box-shadow:0 8px 22px rgba(167,139,250,.26)}
.fx-pmw__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-pmw__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(24,22,38,.9);color:#F4F4F1}
  .fx-pmw__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-pmw__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-pmw__hint,.fx-pmw__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-pmw__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-pmw__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-pmw__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Crisp mosaic pixel tiles flipping colour in diagonal ripple sweeps"></canvas>
  <div class="fx-pmw__frame pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-pmw__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-pmw__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>PIXEL MOSAIC · WAVE</span>
    <span class="fx-pmw__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>286 TILES · VIOLET · SWEEPS 0</span>
  </div>

  <div class="fx-pmw__controls absolute bottom-3.5 left-3.5 z-[5] flex flex-wrap gap-2" role="group" aria-label="Mosaic controls">
    <button class="fx-pmw__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-sweep>Sweep</button>
    <button class="fx-pmw__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pal aria-pressed="false">Lime mosaic</button>
    <button class="fx-pmw__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-pmw__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">ONE SIN PHASE PER TILE · FOUR QUANTISED TONES · HARD PIXEL EDGES</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const sweepBtn = root.querySelector('[data-sweep]');
  const palBtn = root.querySelector('[data-pal]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const PALS = {
    violet: ['#13111F', '#3A2E6E', '#7C3AED', '#C4B5FD', '#A3E635'],
    lime: ['#10130B', '#27380F', '#4D7C0F', '#A3E635', '#DDD6FE']
  };

  let W = 1, H = 1, dpr = 1;
  let cols = 20, rows = 12, tile = 20, gap = 3;
  let ox = 0, oy = 0;
  let lime = false, paused = false, visible = true;
  let sweeps = 0, kick = 0;
  let pointer = null;
  let clock = 1.0, raf = 0, last = 0, alive = true;

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cols = Math.max(10, Math.round(W / 26));
    rows = Math.max(6, Math.round((H * 0.74) / 26));
    tile = Math.min((W * 0.94) / cols, (H * 0.74) / rows);
    tile = Math.max(8, tile);
    gap = Math.max(2, Math.round(tile * 0.1));
    ox = (W - cols * tile) / 2;
    oy = H * 0.135 + ((H * 0.76) - rows * tile) / 2;
    draw(clock);
  }

  function draw(t) {
    const P = lime ? PALS.lime : PALS.violet;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#06070B';
    ctx.fillRect(0, 0, W, H);

    const pcx = pointer ? (pointer.x - ox) / tile : cols * 0.5;
    const pcy = pointer ? (pointer.y - oy) / tile : rows * 0.5;

    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const diag = c * 0.62 + r * 0.5;
        const d = Math.hypot(c - pcx, r - pcy);
        const v = Math.sin(diag - t * 1.45 + kick - d * 0.2);
        /* quantise to 5 flat tones, deterministic per tile */
        let tone;
        if (v > 0.72) tone = 4;
        else if (v > 0.18) tone = 3;
        else if (v > -0.35) tone = 2;
        else if (v > -0.78) tone = 1;
        else tone = 0;
        /* checker accent: a few tiles invert for pixel texture */
        if ((c + r * 2) % 11 === 0 && tone === 2) tone = 3;

        const x = ox + c * tile + gap * 0.5;
        const y = oy + r * tile + gap * 0.5;
        const s = tile - gap;
        ctx.fillStyle = P[tone];
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(s), Math.round(s));

        /* crisp top highlight on the hottest tiles */
        if (tone === 4) {
          ctx.fillStyle = 'rgba(255,255,255,.42)';
          ctx.fillRect(Math.round(x), Math.round(y), Math.round(s), Math.max(1, Math.round(s * 0.12)));
        }
        /* inset shadow line on dark tiles */
        if (tone === 0) {
          ctx.fillStyle = 'rgba(244,244,241,.07)';
          ctx.fillRect(Math.round(x), Math.round(y), Math.round(s), 1);
        }
      }
    }

    /* pixel corner registration ticks */
    ctx.fillStyle = 'rgba(244,244,241,.28)';
    ctx.fillRect(ox - 8, oy - 8, 6, 1);
    ctx.fillRect(ox - 8, oy - 8, 1, 6);
    ctx.fillRect(ox + cols * tile + 2, oy + rows * tile + 7, 6, 1);
    ctx.fillRect(ox + cols * tile + 7, oy + rows * tile + 2, 1, 6);
  }

  function paintRead() {
    readEl.textContent = (cols * rows) + ' TILES · ' + (lime ? 'LIME' : 'VIOLET') + ' · SWEEPS ' + sweeps;
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    kick += (0 - kick) * Math.min(1, dt * 2.2);
    draw(clock);
    paintRead();
    if (!paused && visible) raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || paused || !visible || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onMove(e) {
    const rect = root.getBoundingClientRect();
    pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (reduce) { draw(clock); paintRead(); } else start();
  }
  function onLeave() { pointer = null; }
  function onSweep() {
    sweeps += 1;
    kick = 2.4;
    if (reduce) { kick = 0; draw(clock); paintRead(); } else { draw(clock + 0); paintRead(); start(); }
  }
  function onPal() {
    lime = !lime;
    palBtn.setAttribute('aria-pressed', lime ? 'true' : 'false');
    palBtn.textContent = lime ? 'Violet mosaic' : 'Lime mosaic';
    draw(clock);
    paintRead();
  }
  function onPause() {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    if (paused) stop(); else start();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  sweepBtn.addEventListener('click', onSweep);
  palBtn.addEventListener('click', onPal);
  pauseBtn.addEventListener('click', onPause);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) { if (!paused) start(); } else stop();
      });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  measure();
  paintRead();
  if (!reduce) start();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    sweepBtn.removeEventListener('click', onSweep);
    palBtn.removeEventListener('click', onPal);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pmw',
  componentName: 'PixelMosaicWave'
});

export const mount = component.mount;
export const code = component.code;
export default component;

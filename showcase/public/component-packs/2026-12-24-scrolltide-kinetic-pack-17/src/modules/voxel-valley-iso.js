import { define } from '../_kit.js';

/* 03 — Voxel valley iso
   A 20 × 20 isometric voxel terrain drawn column by column back-to-front.
   Heights come from harmonic wave presets (Valley / Ripple / Dune); low
   ground is deep violet, ridges rise to electric violet and the crests turn
   signal lime. Pointer X lifts a ridge under the cursor. */

export const meta = {
  slug: 'voxel-valley-iso',
  name: 'Voxel valley iso',
  group: 'Liquid, Optics & Kinetic Shaders',
  blurb: 'An isometric 20 × 20 voxel terrain undulating in slow harmonic waves. Columns are shaded by height — deep violet lowlands, electric violet ridges, signal-lime crests — and drawn back-to-front with crisp faces. Three wave modes cycle from Valley to Ripple and Dune; pointer X lifts a ridge that follows the cursor.',
  hint: 'move the pointer sideways to raise a ridge · cycle the wave mode · pause'
};

const html = `
<div class="fx-vvi__inner" data-root>
  <canvas class="fx-vvi__canvas" data-canvas aria-label="Isometric shaded voxel terrain undulating in harmonic waves"></canvas>
  <div class="fx-vvi__vignette" aria-hidden="true"></div>

  <div class="fx-vvi__hud">
    <span class="fx-vvi__tag"><i aria-hidden="true"></i>VOXEL VALLEY · ISO</span>
    <span class="fx-vvi__read" data-read>400 VOXELS · VALLEY · PEAK 0.0</span>
  </div>

  <div class="fx-vvi__controls" role="group" aria-label="Voxel controls">
    <button class="fx-vvi__btn" type="button" data-mode>Ripple mode</button>
    <button class="fx-vvi__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-vvi__hint">20 × 20 COLUMNS · BACK-TO-FRONT ISO · POINTER X LIFTS A RIDGE</p>
</div>
`;

const css = `
.fx-vvi{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-vvi,.fx-vvi *,.fx-vvi *::before,.fx-vvi *::after{box-sizing:border-box}
.fx-vvi__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(95% 85% at 50% 38%,#161029 0%,#0A0813 56%,#05060A 100%)}
.fx-vvi__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-vvi__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(112% 100% at 50% 46%,transparent 55%,rgba(4,5,9,.7) 100%),linear-gradient(180deg,rgba(4,5,9,.4),transparent 18%,transparent 78%,rgba(4,5,9,.52))}
.fx-vvi__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-vvi__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-vvi__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-vvi__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-vvi__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:8px}
.fx-vvi__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.72);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-vvi__btn:active{transform:scale(.95)}
.fx-vvi__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24;box-shadow:0 8px 22px rgba(167,139,250,.26)}
.fx-vvi__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-vvi__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(24,22,38,.88);color:#F4F4F1}
  .fx-vvi__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-vvi__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-vvi__hint,.fx-vvi__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-vvi__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-vvi__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-vvi__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Isometric shaded voxel terrain undulating in harmonic waves"></canvas>
  <div class="fx-vvi__vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-vvi__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-vvi__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>VOXEL VALLEY · ISO</span>
    <span class="fx-vvi__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>400 VOXELS · VALLEY · PEAK 0.0</span>
  </div>

  <div class="fx-vvi__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-2" role="group" aria-label="Voxel controls">
    <button class="fx-vvi__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-mode>Ripple mode</button>
    <button class="fx-vvi__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-vvi__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">20 × 20 COLUMNS · BACK-TO-FRONT ISO · POINTER X LIFTS A RIDGE</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const modeBtn = root.querySelector('[data-mode]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const N = 20;
  const MODES = ['Valley', 'Ripple', 'Dune'];
  const NEXT = { Valley: 'Ripple', Ripple: 'Dune', Dune: 'Valley' };

  let W = 1, H = 1, dpr = 1;
  let tileW = 20, tileH = 10, ox = 0, oy = 0, hScale = 16, baseH = 22;
  let paused = false, visible = true;
  let mode = 'Valley';
  let focusX = 0, focusXTarget = 0, focusAmp = 0, focusTarget = 0;
  let clock = 1.1, raf = 0, last = 0, alive = true;
  let peak = 0;
  let order = [];

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    tileW = Math.min((W * 0.9) / N, (H * 0.68) / (N * 0.5 + 0.001));
    tileW = Math.max(8, tileW);
    tileH = tileW * 0.5;
    ox = W * 0.5;
    oy = H * 0.14;
    hScale = tileH * 0.72;
    baseH = tileH * 1.9;

    order = [];
    for (let gx = 0; gx < N; gx += 1) {
      for (let gy = 0; gy < N; gy += 1) order.push({ gx: gx, gy: gy, sum: gx + gy });
    }
    order.sort(function (a, b) { if (a.sum !== b.sum) return a.sum - b.sum; return a.gx - b.gx; });
    draw(clock);
  }

  function heightAt(gx, gy, t) {
    const cx = (N - 1) / 2, cy = (N - 1) / 2;
    let h;
    if (mode === 'Ripple') {
      const d = Math.sqrt((gx - cx) * (gx - cx) + (gy - cy) * (gy - cy));
      h = 2.3 + 1.5 * Math.sin(d * 0.92 - t * 1.7) * Math.exp(-d * 0.075) + 0.45 * Math.cos(gx * 0.31 + t * 0.5);
    } else if (mode === 'Dune') {
      h = 2.3 + 1.45 * Math.sin(gx * 0.72 + gy * 0.38 - t * 0.85) + 0.62 * Math.sin(gy * 0.52 + t * 0.55) + 0.35 * Math.cos(gx * 0.33 - gy * 0.41 + t * 0.3);
    } else {
      h = 2.4 + 1.35 * Math.sin(gx * 0.46 + t * 0.6) * Math.cos(gy * 0.39 - t * 0.5) + 0.72 * Math.sin((gx + gy) * 0.29 + t * 0.42);
    }
    /* pointer ridge */
    const dx = gx - focusX;
    h += focusAmp * Math.exp(-(dx * dx) / 7.5) * (0.6 + 0.4 * Math.sin(gy * 0.5 + t * 1.2));
    return Math.max(0.25, Math.min(5.4, h));
  }

  function mix(a, b, k) {
    return Math.round(a + (b - a) * k);
  }

  function shade(h, liftRatio) {
    /* low violet -> electric violet -> lime crest */
    const f = Math.max(0, Math.min(1, (h - 0.3) / 4.6));
    const crest = Math.max(0, Math.min(1, (f - 0.66) / 0.34));
    let r = mix(59, 167, Math.min(1, f * 1.7));
    let g = mix(47, 139, Math.min(1, f * 1.7));
    let b = mix(134, 250, Math.min(1, f * 1.7));
    r = mix(r, 163, crest);
    g = mix(g, 230, crest);
    b = mix(b, 53, crest);
    const top = 'rgb(' + r + ',' + g + ',' + b + ')';
    const left = 'rgb(' + Math.round(r * 0.52) + ',' + Math.round(g * 0.52) + ',' + Math.round(b * 0.6) + ')';
    const right = 'rgb(' + Math.round(r * 0.72) + ',' + Math.round(g * 0.7) + ',' + Math.round(b * 0.78) + ')';
    return { top: top, left: left, right: right, crest: crest };
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#120D24');
    bg.addColorStop(0.55, '#090812');
    bg.addColorStop(1, '#05060A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* faint horizon glow behind the terrain */
    const glow = ctx.createRadialGradient(ox, oy + N * tileH * 0.9, 0, ox, oy + N * tileH * 0.9, W * 0.55);
    glow.addColorStop(0, 'rgba(167,139,250,.16)');
    glow.addColorStop(0.5, 'rgba(109,40,217,.07)');
    glow.addColorStop(1, 'rgba(109,40,217,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    peak = 0;
    const hw = tileW * 0.5;
    const hh = tileH * 0.5;

    for (let i = 0; i < order.length; i += 1) {
      const cell = order[i];
      const h = heightAt(cell.gx, cell.gy, t);
      if (h > peak) peak = h;
      const lift = h * hScale;
      const px = ox + (cell.gx - cell.gy) * hw;
      const baseY = oy + (cell.gx + cell.gy) * tileH * 0.5;
      const ty = baseY - lift;
      const sideH = baseH + lift;
      const tone = shade(h, lift / (5.4 * hScale));

      /* left face */
      ctx.beginPath();
      ctx.moveTo(px - hw, ty);
      ctx.lineTo(px, ty + hh);
      ctx.lineTo(px, ty + hh + sideH);
      ctx.lineTo(px - hw, ty + sideH);
      ctx.closePath();
      ctx.fillStyle = tone.left;
      ctx.fill();

      /* right face */
      ctx.beginPath();
      ctx.moveTo(px, ty + hh);
      ctx.lineTo(px + hw, ty);
      ctx.lineTo(px + hw, ty + sideH);
      ctx.lineTo(px, ty + hh + sideH);
      ctx.closePath();
      ctx.fillStyle = tone.right;
      ctx.fill();

      /* top face */
      ctx.beginPath();
      ctx.moveTo(px, ty - hh);
      ctx.lineTo(px + hw, ty);
      ctx.lineTo(px, ty + hh);
      ctx.lineTo(px - hw, ty);
      ctx.closePath();
      ctx.fillStyle = tone.top;
      ctx.fill();

      /* crisp edge + lime crest glint */
      ctx.lineWidth = Math.max(0.6, tileW * 0.035);
      ctx.strokeStyle = 'rgba(8,9,12,.34)';
      ctx.stroke();
      if (tone.crest > 0.25) {
        ctx.beginPath();
        ctx.moveTo(px, ty - hh);
        ctx.lineTo(px + hw, ty);
        ctx.lineTo(px, ty + hh);
        ctx.strokeStyle = 'rgba(236,253,203,' + (0.35 + 0.5 * tone.crest).toFixed(2) + ')';
        ctx.lineWidth = Math.max(0.8, tileW * 0.045);
        ctx.stroke();
      }
    }

    /* soft floor shadow band to seat the diorama */
    const floor = ctx.createLinearGradient(0, H * 0.78, 0, H);
    floor.addColorStop(0, 'rgba(5,6,10,0)');
    floor.addColorStop(1, 'rgba(5,6,10,.72)');
    ctx.fillStyle = floor;
    ctx.fillRect(0, H * 0.78, W, H * 0.22);
  }

  function paintRead() {
    readEl.textContent = (N * N) + ' VOXELS · ' + mode.toUpperCase() + ' · PEAK ' + peak.toFixed(1);
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    focusAmp += (focusTarget - focusAmp) * Math.min(1, dt * 5);
    focusX += (focusXTarget - focusX) * Math.min(1, dt * 5);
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
    focusXTarget = ((e.clientX - rect.left) / Math.max(1, rect.width)) * N;
    focusTarget = 1.5;
    if (reduce) { focusX = focusXTarget; focusAmp = focusTarget; draw(clock); paintRead(); } else start();
  }
  function onLeave() { focusTarget = 0; }
  function onMode() {
    mode = NEXT[mode];
    modeBtn.textContent = NEXT[mode] + ' mode';
    draw(clock);
    paintRead();
    if (!reduce) start();
  }
  function onPause() {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    if (paused) stop(); else start();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  modeBtn.addEventListener('click', onMode);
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
    modeBtn.removeEventListener('click', onMode);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-vvi',
  componentName: 'VoxelValleyIso'
});

export const mount = component.mount;
export const code = component.code;
export default component;

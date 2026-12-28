import { define } from '../_kit.js';

/* 03 — Solid block equalizer
   An isometric row of solid columns rising and falling like a harmonic
   equalizer. Three harmonic presets drive the heights; the tallest column
   catches amber light while the rest stay cool cyan over deep steel. */

export const meta = {
  slug: 'solid-block-equalizer',
  name: 'Solid block equalizer',
  group: 'Glass & Elastic Backdrops',
  blurb: 'A row of solid isometric columns rising and falling like a harmonic equalizer. Three presets — Wave, Pulse and Chord — reshape the harmonics; the tallest block catches amber light while the rest stay cool cyan over steel. Pointer movement shifts the camera.',
  hint: 'switch Wave, Pulse or Chord · move the pointer to pan the camera'
};

const html = `
<div class="fx-sbe__inner" data-root>
  <canvas class="fx-sbe__canvas" data-canvas aria-label="Isometric equalizer columns rising in harmonic waves"></canvas>
  <div class="fx-sbe__floor" aria-hidden="true"></div>

  <div class="fx-sbe__hud">
    <span class="fx-sbe__tag"><i aria-hidden="true"></i>SOLID · BLOCK EQUALIZER</span>
    <span class="fx-sbe__read" data-read>WAVE · PEAK 07 · 24 BLOCKS</span>
  </div>

  <div class="fx-sbe__controls" role="group" aria-label="Equalizer harmonics">
    <button class="fx-sbe__btn" type="button" data-mode="wave" aria-pressed="true">Wave</button>
    <button class="fx-sbe__btn" type="button" data-mode="pulse" aria-pressed="false">Pulse</button>
    <button class="fx-sbe__btn" type="button" data-mode="chord" aria-pressed="false">Chord</button>
  </div>

  <p class="fx-sbe__hint">TOP FACE LIGHTS WHEN A COLUMN LEADS · ALL 24 BLOCKS CAST A SOFT FLOOR SHADOW</p>
</div>
`;

const css = `
.fx-sbe{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-sbe,.fx-sbe *,.fx-sbe *::before,.fx-sbe *::after{box-sizing:border-box}
.fx-sbe__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 80% at 50% 34%,#101A24 0%,#080B10 58%,#06070A 100%)}
.fx-sbe__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-sbe__floor{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(4,5,8,.34) 0%,transparent 18%,transparent 76%,rgba(4,5,8,.72) 100%)}
.fx-sbe__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-sbe__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.32);background:rgba(8,9,12,.62);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-sbe__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-sbe__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-sbe__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:6px}
.fx-sbe__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:60px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.74);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-sbe__btn:active{transform:scale(.95)}
.fx-sbe__btn[aria-pressed="true"]{background:#22D3EE;border-color:transparent;color:#06171C;box-shadow:0 8px 22px rgba(34,211,238,.24)}
.fx-sbe__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-sbe__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.55);background:rgba(20,30,38,.88);color:#F4F4F1}
  .fx-sbe__btn[aria-pressed="true"]:hover{background:#67E8F9;color:#06171C}
}
.fx-sbe__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.64);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-sbe__hint,.fx-sbe__read{display:none}
  .fx-sbe__btn{padding:0 11px;min-width:52px;font-size:11px}
}
@media (prefers-reduced-motion:reduce){
  .fx-sbe__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-sbe__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-sbe__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Isometric equalizer columns rising in harmonic waves"></canvas>
  <div class="fx-sbe__floor pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-sbe__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-sbe__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SOLID · BLOCK EQUALIZER</span>
    <span class="fx-sbe__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>WAVE · PEAK 07 · 24 BLOCKS</span>
  </div>

  <div class="fx-sbe__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-1.5" role="group" aria-label="Equalizer harmonics">
    <button class="fx-sbe__btn inline-flex min-h-11 min-w-[60px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-mode="wave" aria-pressed="true">Wave</button>
    <button class="fx-sbe__btn inline-flex min-h-11 min-w-[60px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-mode="pulse" aria-pressed="false">Pulse</button>
    <button class="fx-sbe__btn inline-flex min-h-11 min-w-[60px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-mode="chord" aria-pressed="false">Chord</button>
  </div>

  <p class="fx-sbe__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">TOP FACE LIGHTS WHEN A COLUMN LEADS · ALL 24 BLOCKS CAST A SOFT FLOOR SHADOW</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const modeBtns = Array.from(root.querySelectorAll('[data-mode]'));
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const N = 24;
  let W = 1, H = 1, dpr = 1;
  let mode = 'wave', visible = true;
  let cam = 0, camTarget = 0;
  let clock = 1.1, raf = 0, last = 0, alive = true;

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(clock);
  }

  function valueAt(i, t) {
    if (mode === 'pulse') {
      const s = Math.sin(t * 2.4 - i * 0.46);
      return 0.1 + 0.9 * Math.pow(Math.max(0, s), 3.2);
    }
    if (mode === 'chord') {
      return 0.16 + 0.42 * (0.5 + 0.5 * Math.sin(t * 1.25 + i * 0.31)) + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.85 + i * 0.67 + 1.2));
    }
    return 0.12 + 0.88 * (0.5 + 0.5 * Math.sin(t * 1.7 + i * 0.58));
  }

  function heights(t) {
    const out = [];
    for (let i = 0; i < N; i += 1) out.push(valueAt(i, t));
    return out;
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    /* faint vertical light shaft behind the grid */
    const shaft = ctx.createLinearGradient(0, 0, 0, H);
    shaft.addColorStop(0, 'rgba(34,211,238,.12)');
    shaft.addColorStop(0.55, 'rgba(34,211,238,.02)');
    shaft.addColorStop(1, 'rgba(34,211,238,0)');
    ctx.fillStyle = shaft;
    ctx.beginPath();
    ctx.moveTo(W * 0.24, 0);
    ctx.lineTo(W * 0.76, 0);
    ctx.lineTo(W * 0.94, H);
    ctx.lineTo(W * 0.06, H);
    ctx.closePath();
    ctx.fill();

    const hs = heights(t);
    let peak = 0;
    for (let i = 1; i < N; i += 1) if (hs[i] > hs[peak]) peak = i;

    const d = Math.min(W / (N * 1.44), H / 11.5);
    const stepX = d * 0.94;
    const stepY = d * 0.44;
    const hMax = H * 0.35;
    const baseY = H * 0.42;
    const mid = (N - 1) / 2;

    /* faint floor puddles of light under the row */
    ctx.globalCompositeOperation = 'lighter';
    const pool = ctx.createRadialGradient(W / 2 + cam, H * 0.62, 10, W / 2 + cam, H * 0.62, W * 0.5);
    pool.addColorStop(0, 'rgba(34,211,238,.14)');
    pool.addColorStop(1, 'rgba(34,211,238,0)');
    ctx.fillStyle = pool;
    ctx.fillRect(0, H * 0.3, W, H * 0.7);
    ctx.globalCompositeOperation = 'source-over';

    for (let i = 0; i < N; i += 1) {
      const cx = W / 2 + (i - mid) * stepX + cam;
      const cy = baseY + i * stepY + (N - 1) * -0 + 0;
      const h = 10 + hs[i] * hMax;
      const lead = i === peak;
      const half = d * 0.82;
      const depth = d * 0.44;

      /* cast shadow on the floor */
      ctx.fillStyle = 'rgba(0,0,0,.36)';
      ctx.beginPath();
      ctx.moveTo(cx - half - 4, cy + 5);
      ctx.lineTo(cx, cy + depth + 8);
      ctx.lineTo(cx + half + 8, cy + 5);
      ctx.lineTo(cx + 4, cy - depth + 5);
      ctx.closePath();
      ctx.fill();

      /* left face */
      const lf = ctx.createLinearGradient(cx - half, cy - h, cx, cy + depth);
      lf.addColorStop(0, lead ? '#3A2A08' : '#14222D');
      lf.addColorStop(1, lead ? '#1C1405' : '#0A1219');
      ctx.fillStyle = lf;
      ctx.beginPath();
      ctx.moveTo(cx - half, cy - h);
      ctx.lineTo(cx, cy + depth - h);
      ctx.lineTo(cx, cy + depth);
      ctx.lineTo(cx - half, cy);
      ctx.closePath();
      ctx.fill();

      /* right face */
      const rf = ctx.createLinearGradient(cx, cy - h, cx + half, cy + depth);
      rf.addColorStop(0, lead ? '#2A1D05' : '#0D1821');
      rf.addColorStop(1, lead ? '#120C03' : '#060B10');
      ctx.fillStyle = rf;
      ctx.beginPath();
      ctx.moveTo(cx, cy + depth - h);
      ctx.lineTo(cx + half, cy - h);
      ctx.lineTo(cx + half, cy);
      ctx.lineTo(cx, cy + depth);
      ctx.closePath();
      ctx.fill();

      /* top face */
      const tf = ctx.createLinearGradient(cx - half, cy - h - depth, cx + half, cy - h + depth);
      if (lead) {
        tf.addColorStop(0, '#FDE68A');
        tf.addColorStop(0.45, '#F59E0B');
        tf.addColorStop(1, '#B45309');
      } else {
        tf.addColorStop(0, '#67E8F9');
        tf.addColorStop(0.5, '#22D3EE');
        tf.addColorStop(1, '#0E7490');
      }
      ctx.fillStyle = tf;
      ctx.beginPath();
      ctx.moveTo(cx - half, cy - h);
      ctx.lineTo(cx, cy - depth - h);
      ctx.lineTo(cx + half, cy - h);
      ctx.lineTo(cx, cy + depth - h);
      ctx.closePath();
      ctx.fill();

      /* edge highlights */
      ctx.lineWidth = 1;
      ctx.strokeStyle = lead ? 'rgba(253,230,138,.85)' : 'rgba(165,243,252,.55)';
      ctx.beginPath();
      ctx.moveTo(cx - half, cy - h);
      ctx.lineTo(cx, cy - depth - h);
      ctx.lineTo(cx + half, cy - h);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(244,244,241,.14)';
      ctx.beginPath();
      ctx.moveTo(cx - half, cy - h);
      ctx.lineTo(cx - half, cy);
      ctx.lineTo(cx, cy + depth);
      ctx.lineTo(cx + half, cy);
      ctx.lineTo(cx + half, cy - h);
      ctx.stroke();

      if (lead) {
        ctx.globalCompositeOperation = 'lighter';
        const halo = ctx.createRadialGradient(cx, cy - h - depth * 0.4, 0, cx, cy - h - depth * 0.4, d * 2.4);
        halo.addColorStop(0, 'rgba(245,158,11,.4)');
        halo.addColorStop(1, 'rgba(245,158,11,0)');
        ctx.fillStyle = halo;
        ctx.fillRect(cx - d * 2.4, cy - h - d * 2.8, d * 4.8, d * 4.8);
        ctx.globalCompositeOperation = 'source-over';
      }
    }

    readEl.textContent = mode.toUpperCase() + ' · PEAK ' + String(peak + 1).padStart(2, '0') + ' · ' + N + ' BLOCKS';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    cam += (camTarget - cam) * Math.min(1, dt * 5);
    draw(clock);
    if (visible) raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || !visible || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onMove(e) {
    const rect = root.getBoundingClientRect();
    camTarget = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2)) * 22;
    if (reduce) { cam = camTarget; draw(clock); }
    else start();
  }
  function onLeave() { camTarget = 0; }

  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      mode = btn.dataset.mode;
      modeBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.mode === mode ? 'true' : 'false'); });
      draw(clock);
    });
  });

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  measure();
  if (!reduce) start();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sbe',
  componentName: 'SolidBlockEqualizer'
});

export const mount = component.mount;
export const code = component.code;
export default component;

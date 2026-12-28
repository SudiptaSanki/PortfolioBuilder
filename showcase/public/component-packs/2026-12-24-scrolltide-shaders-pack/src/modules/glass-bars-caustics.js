import { define } from '../_kit.js';

/* 01 — Glass bars caustics
   A row of tall frosted glass bars drifts over a dark pool of light.
   Each bar refracts a stack of caustic bands and a web of fine light
   threads; pointer position tilts the row and the readout follows. */

export const meta = {
  slug: 'glass-bars-caustics',
  name: 'Glass bars caustics',
  group: 'Glass & Elastic Backdrops',
  blurb: 'A row of frosted glass bars drifting over a dark pool of light. Each bar carries stacked caustic bands and a web of fine threads; pointer movement tilts the row and a two-tone switch swaps cool cyan light for warm amber.',
  hint: 'move the pointer to tilt the bars · switch warm or cool light · pause the drift'
};

const html = `
<div class="fx-gbc__inner" data-root>
  <canvas class="fx-gbc__canvas" data-canvas aria-label="Frosted glass bars refracting drifting caustic light"></canvas>
  <div class="fx-gbc__vignette" aria-hidden="true"></div>

  <div class="fx-gbc__hud">
    <span class="fx-gbc__tag"><i aria-hidden="true"></i>GLASS BARS · CAUSTICS</span>
    <span class="fx-gbc__read" data-read>7 BARS · TILT +0.0°</span>
  </div>

  <div class="fx-gbc__controls" role="group" aria-label="Caustic controls">
    <button class="fx-gbc__btn" type="button" data-tone aria-pressed="false">Warm light</button>
    <button class="fx-gbc__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-gbc__hint">POINTER TILTS THE BARS · CAUSTIC BANDS DRIFT AT DIFFERENT TEMPOS</p>
</div>
`;

const css = `
.fx-gbc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-gbc,.fx-gbc *,.fx-gbc *::before,.fx-gbc *::after{box-sizing:border-box}
.fx-gbc__inner{position:absolute;inset:0;overflow:hidden}
.fx-gbc__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-gbc__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(110% 100% at 50% 46%,transparent 52%,rgba(4,5,8,.72) 100%),linear-gradient(180deg,rgba(4,5,8,.42),transparent 22%,transparent 78%,rgba(4,5,8,.5))}
.fx-gbc__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-gbc__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.34);background:rgba(8,9,12,.62);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-gbc__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-gbc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-gbc__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:8px}
.fx-gbc__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.72);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-gbc__btn:active{transform:scale(.95)}
.fx-gbc__btn[aria-pressed="true"]{background:#22D3EE;border-color:transparent;color:#06171C;box-shadow:0 8px 22px rgba(34,211,238,.24)}
.fx-gbc__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-gbc__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.55);background:rgba(20,30,38,.86);color:#F4F4F1}
  .fx-gbc__btn[aria-pressed="true"]:hover{background:#67E8F9;color:#06171C}
}
.fx-gbc__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:420px){
  .fx-gbc__hint{display:none}
  .fx-gbc__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-gbc__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-gbc__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-gbc__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Frosted glass bars refracting drifting caustic light"></canvas>
  <div class="fx-gbc__vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-gbc__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-gbc__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>GLASS BARS · CAUSTICS</span>
    <span class="fx-gbc__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>7 BARS · TILT +0.0°</span>
  </div>

  <div class="fx-gbc__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-2" role="group" aria-label="Caustic controls">
    <button class="fx-gbc__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-tone aria-pressed="false">Warm light</button>
    <button class="fx-gbc__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-gbc__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">POINTER TILTS THE BARS · CAUSTIC BANDS DRIFT AT DIFFERENT TEMPOS</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const toneBtn = root.querySelector('[data-tone]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const COOL = { a: '#22D3EE', b: '#A5F3FC', c: '#0E7490', glow: 'rgba(34,211,238,' };
  const WARM = { a: '#F59E0B', b: '#FDE68A', c: '#B45309', glow: 'rgba(245,158,11,' };

  let W = 1, H = 1, dpr = 1;
  let warm = false, paused = false, visible = true;
  let tilt = 0, tiltTarget = 0;
  let clock = 1.4, raf = 0, last = 0, alive = true;
  const BARS = 7;

  function palette() { return warm ? WARM : COOL; }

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

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function draw(t) {
    const P = palette();
    ctx.clearRect(0, 0, W, H);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0B111A');
    bg.addColorStop(0.55, '#080B11');
    bg.addColorStop(1, '#06070A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* drifting light pools behind the glass */
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i += 1) {
      const px = W * (0.16 + i * 0.23) + Math.sin(t * 0.32 + i * 1.7) * W * 0.09;
      const py = H * (0.34 + 0.12 * Math.cos(t * 0.27 + i * 2.1));
      const pr = Math.max(W, H) * 0.24;
      const g = ctx.createRadialGradient(px, py, 0, px, py, pr);
      g.addColorStop(0, P.glow + '0.34)');
      g.addColorStop(0.5, P.glow + '0.1)');
      g.addColorStop(1, P.glow + '0)');
      ctx.fillStyle = g;
      ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
    }
    ctx.globalCompositeOperation = 'source-over';

    const step = W / (BARS + 1);
    const bw = Math.max(26, step * 0.5);
    const top = H * 0.13;
    const bottom = H * 0.86;
    const bh = bottom - top;

    for (let i = 0; i < BARS; i += 1) {
      const sway = Math.sin(t * 0.42 + i * 0.92) * step * 0.16;
      const bx = step * (i + 1) - bw / 2 + sway + tilt * (i - (BARS - 1) / 2) * 5.5;
      const lift = Math.cos(t * 0.34 + i * 1.3) * 9;
      const y0 = top + lift + Math.abs(tilt * (i - 3)) * 2;

      /* frosted body */
      roundRect(bx, y0, bw, bh, Math.min(bw * 0.46, 26));
      const body = ctx.createLinearGradient(bx, y0, bx + bw, y0 + bh);
      body.addColorStop(0, 'rgba(244,244,241,.13)');
      body.addColorStop(0.42, 'rgba(244,244,241,.05)');
      body.addColorStop(1, 'rgba(244,244,241,.09)');
      ctx.fillStyle = body;
      ctx.fill();

      ctx.save();
      ctx.clip();

      /* refracted caustic bands sliding at alternating tempos */
      for (let k = 0; k < 3; k += 1) {
        const speed = k % 2 === 0 ? 46 : -34;
        const bandH = 88;
        const cyc = bh + bandH * 2;
        let by = ((t * speed + k * (cyc / 3) + i * 53) % cyc + cyc) % cyc - bandH;
        by += y0;
        const band = ctx.createLinearGradient(0, by, 0, by + bandH);
        band.addColorStop(0, 'rgba(255,255,255,0)');
        band.addColorStop(0.32, k === 1 ? 'rgba(244,244,241,.42)' : P.glow + '0.5)');
        band.addColorStop(0.55, P.b + '88');
        band.addColorStop(0.75, P.glow + '0.28)');
        band.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = band;
        ctx.fillRect(bx, by, bw, bandH);
      }

      /* fine light threads woven through each bar */
      ctx.lineWidth = 1;
      for (let m = 0; m < 7; m += 1) {
        const ly = y0 + bh * (0.08 + m * 0.132) + Math.sin(t * 0.7 + m * 1.1 + i) * 7;
        ctx.strokeStyle = m % 3 === 0 ? 'rgba(244,244,241,.5)' : P.glow + '0.34)';
        ctx.beginPath();
        for (let x = 0; x <= bw; x += 6) {
          const yy = ly + Math.sin(x * 0.09 + t * 1.5 + m * 0.8 + i * 0.6) * 4.2;
          if (x === 0) ctx.moveTo(bx + x, yy);
          else ctx.lineTo(bx + x, yy);
        }
        ctx.stroke();
      }

      /* inner edge shading */
      const edge = ctx.createLinearGradient(bx, 0, bx + bw, 0);
      edge.addColorStop(0, 'rgba(4,6,10,.5)');
      edge.addColorStop(0.22, 'rgba(4,6,10,0)');
      edge.addColorStop(0.78, 'rgba(4,6,10,0)');
      edge.addColorStop(1, 'rgba(4,6,10,.55)');
      ctx.fillStyle = edge;
      ctx.fillRect(bx, y0, bw, bh);
      ctx.restore();

      /* rim + top gloss */
      roundRect(bx, y0, bw, bh, Math.min(bw * 0.46, 26));
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = 'rgba(244,244,241,.42)';
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx + bw * 0.28, y0 + 7);
      ctx.lineTo(bx + bw * 0.72, y0 + 7);
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(255,255,255,.55)';
      ctx.stroke();
    }

    /* caustic sparkles between bars */
    for (let s = 0; s < 26; s += 1) {
      const sx = ((s * 977 + t * 14 * ((s % 3) + 1)) % (W + 40)) - 20;
      const sy = H * 0.2 + ((s * 331) % Math.round(H * 0.62)) + Math.sin(t + s) * 6;
      const a = 0.16 + 0.16 * Math.sin(t * 1.4 + s * 2.3);
      ctx.fillStyle = s % 4 === 0 ? 'rgba(244,244,241,' + Math.max(0, a).toFixed(3) + ')' : P.glow + Math.max(0, a).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(sx, sy, 1.1 + (s % 3) * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function paintRead() {
    const deg = (tilt * 26).toFixed(1);
    readEl.textContent = BARS + ' BARS · ' + (warm ? 'WARM' : 'COOL') + ' · TILT ' + (Number(deg) >= 0 ? '+' : '') + deg + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    tilt += (tiltTarget - tilt) * Math.min(1, dt * 5.5);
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
    tiltTarget = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2));
    if (reduce) { tilt = tiltTarget; draw(clock); paintRead(); }
    else start();
  }
  function onLeave() {
    tiltTarget = 0;
  }
  function onTone() {
    warm = !warm;
    toneBtn.setAttribute('aria-pressed', warm ? 'true' : 'false');
    toneBtn.textContent = warm ? 'Cool light' : 'Warm light';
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
  toneBtn.addEventListener('click', onTone);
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
    toneBtn.removeEventListener('click', onTone);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gbc',
  componentName: 'GlassBarsCaustics'
});

export const mount = component.mount;
export const code = component.code;
export default component;

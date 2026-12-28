import { define } from '../_kit.js';

/* 05 — Smoke incense plume
   A low-resolution curl-advected smoke field rising from an incense tip.
   Density is emitted at the base, advected through a slowly morphing
   velocity field, dissipated, then upscaled with smoothing so the plume
   reads as soft smoke. Pointer steers the tip; Gust adds a wind pulse. */

export const meta = {
  slug: 'smoke-incense-plume',
  name: 'Smoke incense plume',
  group: 'Glass & Elastic Backdrops',
  blurb: 'A smooth curl-advected smoke plume rising from a glowing incense tip. Density is emitted at the base, swirled through a slowly morphing flow field and dissipated; pointer position steers the tip, Gust pushes a wind pulse, and a toggle warms the smoke from cool cyan-white to amber.',
  hint: 'move the pointer to steer the plume · Gust pushes a wind pulse · toggle Warm tint'
};

const html = `
<div class="fx-sip__inner" data-root>
  <canvas class="fx-sip__canvas" data-canvas aria-label="Smooth incense smoke plume rising through a swirling field"></canvas>
  <div class="fx-sip__vignette" aria-hidden="true"></div>

  <div class="fx-sip__hud">
    <span class="fx-sip__tag"><i aria-hidden="true"></i>SMOKE · INCENSE PLUME</span>
    <span class="fx-sip__read" data-read>COOL · STEER 0% · GUST 0.00</span>
  </div>

  <div class="fx-sip__controls" role="group" aria-label="Plume controls">
    <button class="fx-sip__btn" type="button" data-warm aria-pressed="false">Warm tint</button>
    <button class="fx-sip__btn" type="button" data-gust>Gust</button>
  </div>

  <p class="fx-sip__hint">CURL FIELD · 72 × 96 DENSITY GRID · POINTER STEERS THE TIP</p>
</div>
`;

const css = `
.fx-sip{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-sip,.fx-sip *,.fx-sip *::before,.fx-sip *::after{box-sizing:border-box}
.fx-sip__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 80% at 50% 88%,#10151E 0%,#080A0F 52%,#050609 100%)}
.fx-sip__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-sip__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(110% 100% at 50% 44%,transparent 54%,rgba(3,4,6,.78) 100%),linear-gradient(180deg,rgba(3,4,6,.36),transparent 18%,transparent 84%,rgba(3,4,6,.52))}
.fx-sip__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-sip__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.32);background:rgba(8,9,12,.6);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-sip__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-sip__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-sip__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:8px}
.fx-sip__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.72);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-sip__btn:active{transform:scale(.95)}
.fx-sip__btn[aria-pressed="true"]{background:#F59E0B;border-color:transparent;color:#1A1002;box-shadow:0 8px 22px rgba(245,158,11,.24)}
.fx-sip__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-sip__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.55);background:rgba(18,28,36,.9);color:#F4F4F1}
  .fx-sip__btn[aria-pressed="true"]:hover{background:#FBBF24;color:#1A1002}
}
.fx-sip__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-sip__hint,.fx-sip__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-sip__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-sip__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-sip__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Smooth incense smoke plume rising through a swirling field"></canvas>
  <div class="fx-sip__vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-sip__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-sip__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SMOKE · INCENSE PLUME</span>
    <span class="fx-sip__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>COOL · STEER 0% · GUST 0.00</span>
  </div>

  <div class="fx-sip__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-2" role="group" aria-label="Plume controls">
    <button class="fx-sip__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-warm aria-pressed="false">Warm tint</button>
    <button class="fx-sip__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-gust>Gust</button>
  </div>

  <p class="fx-sip__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">CURL FIELD · 72 × 96 DENSITY GRID · POINTER STEERS THE TIP</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const warmBtn = root.querySelector('[data-warm]');
  const gustBtn = root.querySelector('[data-gust]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const GW = 72, GH = 96, N = GW * GH;
  let dens = new Float32Array(N);
  let next = new Float32Array(N);
  const off = document.createElement('canvas');
  off.width = GW; off.height = GH;
  const octx = off.getContext('2d');
  const img = octx.createImageData(GW, GH);

  let W = 1, H = 1, dpr = 1;
  let warm = false, visible = true;
  let steer = 0, steerTarget = 0, gust = 0;
  let clock = 3.2, raf = 0, last = 0, alive = true, frame = 0;

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  }

  function sample(arr, x, y) {
    const x0 = Math.floor(x), y0 = Math.floor(y);
    const fx = x - x0, fy = y - y0;
    const cx0 = Math.max(0, Math.min(GW - 1, x0));
    const cx1 = Math.max(0, Math.min(GW - 1, x0 + 1));
    const cy0 = Math.max(0, Math.min(GH - 1, y0));
    const cy1 = Math.max(0, Math.min(GH - 1, y0 + 1));
    const a = arr[cy0 * GW + cx0], b = arr[cy0 * GW + cx1];
    const c = arr[cy1 * GW + cx0], d = arr[cy1 * GW + cx1];
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
  }

  function simulate(dt, t) {
    const cx = GW * 0.5 + steer * GW * 0.2;
    for (let y = 0; y < GH; y += 1) {
      for (let x = 0; x < GW; x += 1) {
        const u = 17 * Math.sin(y * 0.155 - t * 0.8 + x * 0.04) + 9 * Math.sin(x * 0.21 + t * 0.55) + gust * 44;
        const v = -54 + 12 * Math.cos(x * 0.17 + t * 0.7) - 9 * Math.sin(y * 0.13 - t * 0.4);
        const sx = x - u * dt;
        const sy = y - v * dt;
        next[y * GW + x] = sample(dens, sx, sy) * 0.9875;
      }
    }
    /* emit from the glowing tip */
    for (let k = 0; k < 6; k += 1) {
      const col = Math.round(cx + (Math.random() - 0.5) * 5);
      const row = GH - 1 - Math.floor(Math.random() * 2);
      if (col > 1 && col < GW - 2) next[row * GW + col] += 0.62 + Math.random() * 0.5;
    }
    const tmp = dens; dens = next; next = tmp;
    gust *= Math.pow(0.06, dt);
    if (Math.abs(gust) < 0.01) gust = 0;
  }

  function render() {
    const data = img.data;
    for (let i = 0; i < N; i += 1) {
      const d = dens[i];
      const a = Math.min(1, Math.pow(d, 0.72) * 1.2);
      const p = i * 4;
      if (a < 0.008) {
        data[p + 3] = 0;
        continue;
      }
      if (warm) {
        data[p] = 245;
        data[p + 1] = Math.round(105 + 150 * a);
        data[p + 2] = Math.round(8 + 150 * a * a);
      } else {
        data[p] = Math.round(34 + 210 * a);
        data[p + 1] = Math.round(211 + 33 * a);
        data[p + 2] = Math.round(238 + 4 * a);
      }
      data[p + 3] = Math.round(255 * a);
    }
    octx.putImageData(img, 0, 0);

    ctx.clearRect(0, 0, W, H);

    /* soft glow on the floor around the tip */
    const cx = W * 0.5 + steer * W * 0.2;
    const halo = ctx.createRadialGradient(cx, H * 0.94, 0, cx, H * 0.94, Math.max(W, H) * 0.34);
    halo.addColorStop(0, warm ? 'rgba(245,158,11,.3)' : 'rgba(34,211,238,.2)');
    halo.addColorStop(1, 'rgba(34,211,238,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, H * 0.5, W, H * 0.5);

    ctx.globalCompositeOperation = 'lighter';
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, W, H * 0.98);
    ctx.globalCompositeOperation = 'source-over';

    /* incense stick + ember */
    const tipY = H * 0.935;
    ctx.strokeStyle = 'rgba(148,163,184,.62)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, tipY);
    ctx.lineTo(cx + 10, H + 6);
    ctx.stroke();
    const glow = ctx.createRadialGradient(cx, tipY, 0, cx, tipY, 14);
    glow.addColorStop(0, 'rgba(255,240,190,.98)');
    glow.addColorStop(0.3, 'rgba(245,158,11,.85)');
    glow.addColorStop(1, 'rgba(245,158,11,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, tipY, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF3D0';
    ctx.beginPath();
    ctx.arc(cx, tipY, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  function paintRead() {
    const thick = Math.round(dens.reduce(function (sum, v) { return sum + v; }, 0));
    readEl.textContent = (warm ? 'WARM' : 'COOL') + ' · STEER ' + Math.round(steer * 100) + '% · GUST ' + gust.toFixed(2) + ' · ' + thick;
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    steer += (steerTarget - steer) * Math.min(1, dt * 4.5);
    simulate(dt, clock);
    render();
    frame += 1;
    if (frame % 8 === 0) paintRead();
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
    steerTarget = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2));
    if (reduce) { steer = steerTarget; for (let i = 0; i < 30; i += 1) simulate(0.03, clock + i * 0.03); render(); paintRead(); }
  }
  function onLeave() { steerTarget = 0; }
  function onWarm() {
    warm = !warm;
    warmBtn.setAttribute('aria-pressed', warm ? 'true' : 'false');
    render();
    paintRead();
  }
  function onGust() {
    gust = Math.random() > 0.5 ? 1 : -1;
    if (reduce) { clock += 0.5; simulate(0.05, clock); render(); }
    paintRead();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  warmBtn.addEventListener('click', onWarm);
  gustBtn.addEventListener('click', onGust);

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
  if (reduce) {
    /* build a stable plume in one static pass — no animation loop */
    for (let i = 0; i < 120; i += 1) simulate(0.03, clock + i * 0.03);
    render();
  }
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
    warmBtn.removeEventListener('click', onWarm);
    gustBtn.removeEventListener('click', onGust);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sip',
  componentName: 'SmokeIncensePlume'
});

export const mount = component.mount;
export const code = component.code;
export default component;

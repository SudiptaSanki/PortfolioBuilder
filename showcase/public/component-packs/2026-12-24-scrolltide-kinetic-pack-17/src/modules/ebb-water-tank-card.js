import { define } from '../_kit.js';

/* 13 — Ebb water tank card
   A reservoir card whose glass tank holds sloshing water. Pointer X tilts
   the water line on a spring (the surface angle lags and overshoots), the
   crest rides a travelling sine wave, bubbles rise inside the body and a
   lime meniscus traces the surface. Top up adds 12% of level; Slosh kicks
   the spring for a splash. */

export const meta = {
  slug: 'ebb-water-tank-card',
  name: 'Ebb water tank card',
  group: 'Tactile Cards & Media Controls',
  blurb: 'A reservoir card with a glass tank of sloshing water. Pointer X tilts the water line on a spring so the surface lags and overshoots, a travelling sine wave rides the crest with a signal-lime meniscus, and bubbles drift up inside the body. Top up adds 12% of level (wrapping back to 36% past 90%) and Slosh kicks the spring for a splash.',
  hint: 'move the pointer sideways to tilt the water · top up the tank · slosh it'
};

const html = `
<div class="fx-ewt__inner" data-root>
  <div class="fx-ewt__card">
    <div class="fx-ewt__head">
      <div>
        <p class="fx-ewt__kicker">TANK 04 · HARBOUR RESERVOIR</p>
        <h3 class="fx-ewt__title">Ebb water tank</h3>
      </div>
      <span class="fx-ewt__read" data-read>LEVEL 64% · TILT +0.0°</span>
    </div>

    <div class="fx-ewt__tank">
      <canvas class="fx-ewt__canvas" data-canvas aria-label="Glass tank of sloshing water tilting with the pointer"></canvas>
      <span class="fx-ewt__scale" aria-hidden="true"><i>80</i><i>60</i><i>40</i><i>20</i></span>
    </div>

    <div class="fx-ewt__foot">
      <button class="fx-ewt__btn" type="button" data-top>Top up +12%</button>
      <button class="fx-ewt__btn" type="button" data-slosh>Slosh</button>
      <span class="fx-ewt__hint">POINTER X TILTS THE SURFACE</span>
    </div>
  </div>
</div>
`;

const css = `
.fx-ewt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ewt,.fx-ewt *,.fx-ewt *::before,.fx-ewt *::after{box-sizing:border-box}
.fx-ewt__inner{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:18px;background:radial-gradient(90% 85% at 50% 36%,#141126 0%,#08090C 58%,#05060A 100%)}
.fx-ewt__card{display:flex;flex-direction:column;gap:12px;width:min(100%,420px);padding:18px 18px 16px;border-radius:24px;border:1px solid rgba(244,244,241,.14);background:linear-gradient(170deg,rgba(22,20,36,.92),rgba(10,10,16,.96));box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 24px 50px rgba(0,0,0,.48)}
.fx-ewt__head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.fx-ewt__kicker{margin:0 0 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.16em;color:#A78BFA}
.fx-ewt__title{margin:0;font-size:20px;font-weight:600;letter-spacing:-.035em;line-height:1.1;color:#F4F4F1}
.fx-ewt__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.07em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap;padding-top:3px}
.fx-ewt__tank{position:relative;height:210px;border-radius:18px;overflow:hidden;border:1px solid rgba(196,181,253,.24);background:#07080D;box-shadow:inset 0 2px 12px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.04)}
.fx-ewt__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-ewt__scale{position:absolute;left:9px;top:14px;bottom:14px;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none}
.fx-ewt__scale i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.06em;color:rgba(196,181,253,.55);font-variant-numeric:tabular-nums}
.fx-ewt__foot{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.fx-ewt__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(244,244,241,.05);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-ewt__btn:active{transform:scale(.95)}
.fx-ewt__btn[data-slosh]{border-color:rgba(163,230,53,.36);background:rgba(163,230,53,.09);color:#ECFCCB}
.fx-ewt__btn:focus-visible{outline:2px solid #A3E635;outline-offset:3px}
@media (hover:hover){
  .fx-ewt__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.55);background:rgba(167,139,250,.14);color:#F4F4F1}
  .fx-ewt__btn[data-slosh]:hover{border-color:transparent;background:#A3E635;color:#14200A}
}
.fx-ewt__hint{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6)}
@container (max-width:400px){
  .fx-ewt__inner{padding:10px}
  .fx-ewt__card{padding:14px;gap:10px;border-radius:20px}
  .fx-ewt__title{font-size:17px}
  .fx-ewt__tank{height:168px}
  .fx-ewt__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-ewt__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ewt__inner absolute inset-0 flex items-center justify-center overflow-hidden p-4" data-root>
  <div class="fx-ewt__card flex w-[min(100%,420px)] flex-col gap-3 rounded-3xl p-[18px]">
    <div class="fx-ewt__head flex items-start justify-between gap-2.5">
      <div>
        <p class="fx-ewt__kicker m-0 mb-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.16em]">TANK 04 · HARBOUR RESERVOIR</p>
        <h3 class="fx-ewt__title m-0 text-xl font-semibold">Ebb water tank</h3>
      </div>
      <span class="fx-ewt__read whitespace-nowrap pt-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.07em]" data-read>LEVEL 64% · TILT +0.0°</span>
    </div>

    <div class="fx-ewt__tank relative h-[210px] overflow-hidden rounded-[18px]">
      <canvas class="fx-ewt__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Glass tank of sloshing water tilting with the pointer"></canvas>
      <span class="fx-ewt__scale pointer-events-none absolute bottom-3.5 left-2 top-3.5 flex flex-col justify-between" aria-hidden="true"><i>80</i><i>60</i><i>40</i><i>20</i></span>
    </div>

    <div class="fx-ewt__foot flex flex-wrap items-center gap-2">
      <button class="fx-ewt__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-top>Top up +12%</button>
      <button class="fx-ewt__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-slosh>Slosh</button>
      <span class="fx-ewt__hint ml-auto font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">POINTER X TILTS THE SURFACE</span>
    </div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const topBtn = root.querySelector('[data-top]');
  const sloshBtn = root.querySelector('[data-slosh]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  let W = 1, H = 1, dpr = 1;
  let level = 64, levelTarget = 64;
  let tilt = 0, tiltV = 0, tiltTarget = 0;
  let waveAmp = 3.2, waveV = 0;
  let clock = 1.2, raf = 0, last = 0, alive = true, visible = true;

  function measure() {
    const rect = root.getBoundingClientRect();
    const cr = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(40, cr.width);
    H = Math.max(40, cr.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(clock);
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0E1020');
    bg.addColorStop(0.5, '#090B14');
    bg.addColorStop(1, '#05060A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* glass inner sheen */
    const sheen = ctx.createLinearGradient(0, 0, W, 0);
    sheen.addColorStop(0, 'rgba(255,255,255,.06)');
    sheen.addColorStop(0.12, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.86, 'rgba(255,255,255,0)');
    sheen.addColorStop(1, 'rgba(255,255,255,.05)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, W, H);

    /* tick ladder */
    ctx.strokeStyle = 'rgba(196,181,253,.16)';
    ctx.lineWidth = 1;
    for (let g = 1; g < 5; g += 1) {
      const gy = H * (0.12 + g * 0.17);
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W * 0.055, gy);
      ctx.moveTo(W * 0.945, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(196,181,253,.08)';
    ctx.fillRect(W * 0.05, H * 0.84, W * 0.9, 1);

    const pad = 14;
    const top = 14;
    const bottom = H - 16;
    const surfaceY = bottom - ((bottom - top) * level) / 100;
    const tan = Math.tan(tilt);
    const amp = waveAmp;

    function surf(x) {
      const u = x / W;
      return surfaceY + (u - 0.5) * W * tan + Math.sin(u * 9.2 + t * 2.1) * amp + Math.sin(u * 17.5 - t * 1.3) * amp * 0.42;
    }

    /* water body */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pad, bottom);
    for (let x = pad; x <= W - pad; x += 6) ctx.lineTo(x, surf(x));
    ctx.lineTo(W - pad, bottom);
    ctx.closePath();
    ctx.clip();

    const water = ctx.createLinearGradient(0, surfaceY - 20, 0, bottom);
    water.addColorStop(0, 'rgba(167,139,250,.92)');
    water.addColorStop(0.35, 'rgba(124,58,237,.86)');
    water.addColorStop(1, 'rgba(42,20,86,.92)');
    ctx.fillStyle = water;
    ctx.fillRect(pad, 0, W - pad * 2, H);

    /* light shafts through water */
    ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k += 1) {
      const sx = W * (0.26 + k * 0.24) + Math.sin(t * 0.6 + k * 1.7) * 14;
      const shaft = ctx.createLinearGradient(sx - 20, surfaceY, sx + 30, bottom);
      shaft.addColorStop(0, 'rgba(196,181,253,.2)');
      shaft.addColorStop(1, 'rgba(196,181,253,0)');
      ctx.fillStyle = shaft;
      ctx.beginPath();
      ctx.moveTo(sx - 12, surfaceY);
      ctx.lineTo(sx + 18, surfaceY);
      ctx.lineTo(sx + 54, bottom);
      ctx.lineTo(sx + 2, bottom);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';

    /* bubbles inside the water */
    for (let b = 0; b < 12; b += 1) {
      const seedX = 0.16 + ((b * 37) % 70) / 100;
      const speed = 12 + (b % 4) * 6;
      const yy = bottom - (((t * speed + b * 53) % (bottom - top)) );
      const bx = pad + seedX * (W - pad * 2) + Math.sin(t * 1.3 + b * 1.9) * 6;
      if (yy > surf(bx) + 4) {
        ctx.strokeStyle = 'rgba(237,233,254,' + (0.28 + (b % 3) * 0.12).toFixed(2) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(bx, yy, 1.5 + (b % 3) * 0.9, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();

    /* meniscus crest in lime with a soft additive glow */
    ctx.beginPath();
    for (let x = pad; x <= W - pad; x += 4) {
      const y = surf(x);
      if (x === pad) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(236,252,203,.92)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(163,230,53,.34)';
    ctx.lineWidth = 6;
    ctx.stroke();

    /* surface glints */
    for (let g = 0; g < 6; g += 1) {
      const gx = pad + ((g * 0.17 + (t * 0.03) % 1) % 1) * (W - pad * 2);
      const gy = surf(gx) + 2;
      ctx.fillStyle = 'rgba(255,255,255,.6)';
      ctx.fillRect(gx, gy, 8, 1.4);
    }

    /* glass frame */
    ctx.strokeStyle = 'rgba(244,244,241,.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, W - 1, H - 1);
  }

  function paintRead() {
    const deg = tilt * 57.2958;
    readEl.textContent = 'LEVEL ' + Math.round(level) + '% · TILT ' + (deg >= 0 ? '+' : '') + deg.toFixed(1) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    level += (levelTarget - level) * Math.min(1, dt * 4.5);
    tiltV += ((tiltTarget - tilt) * 150 - tiltV * 9.5) * dt;
    tilt += tiltV * dt;
    tilt = Math.max(-0.42, Math.min(0.42, tilt));
    const waveTarget = 3 + Math.min(10, Math.abs(tiltV) * 26);
    waveAmp += (waveTarget - waveAmp) * Math.min(1, dt * 6);
    draw(clock);
    paintRead();
    if (!reduce && visible) raf = window.requestAnimationFrame(loop);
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
    tiltTarget = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2)) * 0.24;
    if (reduce) { tilt = tiltTarget; draw(clock); paintRead(); } else start();
  }
  function onLeave() { tiltTarget = 0; }
  function onTop() {
    levelTarget = levelTarget >= 90 ? 36 : levelTarget + 12;
    if (levelTarget === 36) level = 34;
    if (reduce) { level = levelTarget; draw(clock); paintRead(); } else start();
  }
  function onSlosh() {
    tiltV += tilt >= 0 ? 2.4 : -2.4;
    waveV += 1;
    waveAmp = 9;
    if (reduce) { draw(clock); paintRead(); } else start();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  topBtn.addEventListener('click', onTop);
  sloshBtn.addEventListener('click', onSlosh);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(canvas); }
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
    topBtn.removeEventListener('click', onTop);
    sloshBtn.removeEventListener('click', onSlosh);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ewt',
  componentName: 'EbbWaterTankCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;

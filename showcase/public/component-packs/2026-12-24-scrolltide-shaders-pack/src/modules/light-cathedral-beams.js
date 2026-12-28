import { define } from '../_kit.js';

/* 09 — Light cathedral beams
   Volumetric diagonal skylight rays falling through a dark nave. Six
   tapered beams drift slowly, dust motes tumble inside them and the
   light pools on the floor. Pointer movement bends the shafts; a toggle
   switches cool morning light for warm amber dusk. */

export const meta = {
  slug: 'light-cathedral-beams',
  name: 'Light cathedral beams',
  group: 'ASCII, Paper, Pixel & Light',
  blurb: 'Volumetric diagonal skylight rays drifting through a dark nave. Six tapered beams sweep slowly, dust motes tumble inside them and the light pools on the stone floor. Pointer movement bends the shafts, and a toggle swaps cool morning light for warm amber dusk.',
  hint: 'move the pointer to bend the shafts · toggle Morning / Dusk light'
};

const html = `
<div class="fx-lcb__inner" data-root>
  <canvas class="fx-lcb__canvas" data-canvas aria-label="Volumetric diagonal cathedral light beams with drifting dust"></canvas>
  <div class="fx-lcb__vignette" aria-hidden="true"></div>

  <div class="fx-lcb__hud">
    <span class="fx-lcb__tag"><i aria-hidden="true"></i>LIGHT · CATHEDRAL BEAMS</span>
    <span class="fx-lcb__read" data-read>MORNING · 6 BEAMS · θ 62.0°</span>
  </div>

  <div class="fx-lcb__controls" role="group" aria-label="Beam controls">
    <button class="fx-lcb__btn" type="button" data-mood aria-pressed="false">Dusk light</button>
    <button class="fx-lcb__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-lcb__hint">SIX TAPERED SHAFTS · DUST MOTES INSIDE THE LIGHT · SHAFTS SWAY ±3.5°</p>
</div>
`;

const css = `
.fx-lcb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-lcb,.fx-lcb *,.fx-lcb *::before,.fx-lcb *::after{box-sizing:border-box}
.fx-lcb__inner{position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,#0A1018 0%,#070A0F 54%,#05070A 100%)}
.fx-lcb__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-lcb__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(115% 105% at 46% 40%,transparent 46%,rgba(3,4,7,.78) 100%),linear-gradient(180deg,rgba(3,4,7,.3),transparent 18%,transparent 80%,rgba(3,4,7,.6))}
.fx-lcb__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-lcb__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.32);background:rgba(8,9,12,.62);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-lcb__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-lcb__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#A8B3C4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-lcb__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:8px}
.fx-lcb__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(12,15,20,.78);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-lcb__btn:active{transform:scale(.95)}
.fx-lcb__btn[aria-pressed="true"]{background:#F59E0B;border-color:transparent;color:#1A1002;box-shadow:0 8px 22px rgba(245,158,11,.24)}
.fx-lcb__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-lcb__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.55);background:rgba(18,28,36,.9);color:#F4F4F1}
  .fx-lcb__btn[aria-pressed="true"]:hover{background:#FBBF24;color:#1A1002}
}
.fx-lcb__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(168,179,196,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-lcb__hint,.fx-lcb__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-lcb__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-lcb__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-lcb__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Volumetric diagonal cathedral light beams with drifting dust"></canvas>
  <div class="fx-lcb__vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-lcb__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-lcb__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>LIGHT · CATHEDRAL BEAMS</span>
    <span class="fx-lcb__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>MORNING · 6 BEAMS · θ 62.0°</span>
  </div>

  <div class="fx-lcb__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-2" role="group" aria-label="Beam controls">
    <button class="fx-lcb__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-mood aria-pressed="false">Dusk light</button>
    <button class="fx-lcb__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-lcb__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">SIX TAPERED SHAFTS · DUST MOTES INSIDE THE LIGHT · SHAFTS SWAY ±3.5°</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const moodBtn = root.querySelector('[data-mood]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const BEAMS = 6;
  const MOTES = 54;
  const motes = [];
  let W = 1, H = 1, dpr = 1;
  let dusk = false, paused = false, visible = true;
  let bend = 0, bendTarget = 0;
  let clock = 1.2, raf = 0, last = 0, alive = true;

  function seedMotes() {
    motes.length = 0;
    for (let i = 0; i < MOTES; i += 1) {
      motes.push({
        u: Math.random(),
        v: Math.random(),
        s: 0.8 + Math.random() * 2.2,
        ph: Math.random() * 6.28,
        sp: 0.15 + Math.random() * 0.4
      });
    }
  }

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

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    /* deep stone backdrop */
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, dusk ? '#130D08' : '#0A111A');
    bg.addColorStop(0.6, '#07090D');
    bg.addColorStop(1, '#050608');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* pointed arch silhouettes */
    ctx.strokeStyle = dusk ? 'rgba(245,158,11,.2)' : 'rgba(125,211,252,.2)';
    ctx.lineWidth = 1.4;
    for (let a = 0; a < 2; a += 1) {
      const ax = W * (0.1 + a * 0.72);
      const aw = W * 0.2;
      const ah = H * 0.78;
      ctx.beginPath();
      ctx.moveTo(ax - aw / 2, H);
      ctx.lineTo(ax - aw / 2, H * 0.34);
      ctx.quadraticCurveTo(ax - aw / 2, H * 0.14, ax, H * 0.06);
      ctx.quadraticCurveTo(ax + aw / 2, H * 0.14, ax + aw / 2, H * 0.34);
      ctx.lineTo(ax + aw / 2, H);
      ctx.stroke();
    }

    const sourceX = W * 0.3;
    const sourceY = -H * 0.12;
    const baseAngle = 62 + bend * 4.2;
    const cool = '200,232,255';
    const warm = '255,196,120';
    const col = dusk ? warm : cool;

    /* floor pool of light */
    const poolX = sourceX + Math.tan((baseAngle - 90) * -1) * 0 + W * 0.34;
    const pool = ctx.createRadialGradient(poolX, H * 0.9, 4, poolX, H * 0.9, W * 0.42);
    pool.addColorStop(0, 'rgba(' + col + ',' + (dusk ? '0.34' : '0.24') + ')');
    pool.addColorStop(0.5, 'rgba(' + col + ',0.08)');
    pool.addColorStop(1, 'rgba(' + col + ',0)');
    ctx.fillStyle = pool;
    ctx.fillRect(0, H * 0.55, W, H * 0.45);

    ctx.globalCompositeOperation = 'lighter';

    /* six tapered beams */
    const beamData = [];
    for (let i = 0; i < BEAMS; i += 1) {
      const sway = Math.sin(t * 0.24 + i * 0.82) * 3.4;
      const deg = baseAngle + sway + (i - (BEAMS - 1) / 2) * 2.2;
      const rad = deg * Math.PI / 180;
      const dx = Math.cos(rad), dy = Math.sin(rad);
      const px = -dy, py = dx;
      const sx = sourceX + i * W * 0.052;
      const sy = sourceY + (i % 2) * H * 0.04;
      const L = Math.hypot(W, H) * 1.15;
      const w0 = 2.5 + i * 0.8;
      const w1 = H * (0.085 + (i % 3) * 0.032);

      const tipX = sx + dx * L, tipY = sy + dy * L;
      const grad = ctx.createLinearGradient(sx, sy, tipX, tipY);
      grad.addColorStop(0, 'rgba(' + col + ',' + (0.34 - i * 0.025).toFixed(3) + ')');
      grad.addColorStop(0.42, 'rgba(' + col + ',0.15)');
      grad.addColorStop(0.78, 'rgba(' + col + ',0.05)');
      grad.addColorStop(1, 'rgba(' + col + ',0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sx + px * w0, sy + py * w0);
      ctx.lineTo(tipX + px * w1, tipY + py * w1);
      ctx.lineTo(tipX - px * w1, tipY - py * w1);
      ctx.lineTo(sx - px * w0, sy - py * w0);
      ctx.closePath();
      ctx.fill();

      beamData.push({ sx: sx, sy: sy, dx: dx, dy: dy, L: L, w1: w1 });
    }

    /* dust motes drifting inside the shafts */
    for (let m = 0; m < motes.length; m += 1) {
      const mo = motes[m];
      const beam = beamData[m % BEAMS];
      const along = ((mo.u + t * 0.018 * mo.sp) % 1);
      const across = (mo.v - 0.5) * 2 * beam.w1 * (0.15 + along * 0.85);
      const px = beam.dx * beam.L * along + (-beam.dy) * across + Math.sin(t * mo.sp + mo.ph) * 6;
      const py = beam.dy * beam.L * along + (beam.dx) * across + Math.cos(t * mo.sp * 0.7 + mo.ph) * 6;
      if (px < -10 || px > W + 10 || py < -10 || py > H + 10) continue;
      const alpha = (0.3 + 0.5 * along) * (0.5 + 0.5 * Math.sin(t * 1.3 + mo.ph));
      ctx.fillStyle = 'rgba(' + col + ',' + Math.max(0, alpha).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(px, py, mo.s, 0, Math.PI * 2);
      ctx.fill();
    }

    /* skylight bloom at the source */
    const bloom = ctx.createRadialGradient(sourceX + W * 0.14, 0, 0, sourceX + W * 0.14, 0, H * 0.42);
    bloom.addColorStop(0, 'rgba(' + col + ',' + (dusk ? '0.5' : '0.36') + ')');
    bloom.addColorStop(1, 'rgba(' + col + ',0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, W * 0.8, H * 0.5);

    ctx.globalCompositeOperation = 'source-over';

    /* cold stone floor line */
    const floor = ctx.createLinearGradient(0, H * 0.86, 0, H);
    floor.addColorStop(0, 'rgba(4,5,8,0)');
    floor.addColorStop(1, 'rgba(4,5,8,.86)');
    ctx.fillStyle = floor;
    ctx.fillRect(0, H * 0.86, W, H * 0.14);

    readEl.textContent = (dusk ? 'DUSK' : 'MORNING') + ' · ' + BEAMS + ' BEAMS · θ ' + baseAngle.toFixed(1) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    bend += (bendTarget - bend) * Math.min(1, dt * 4);
    draw(clock);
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
    bendTarget = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2));
    if (reduce) { bend = bendTarget; draw(clock); } else start();
  }
  function onLeave() { bendTarget = 0; }
  function onMood() {
    dusk = !dusk;
    moodBtn.setAttribute('aria-pressed', dusk ? 'true' : 'false');
    moodBtn.textContent = dusk ? 'Morning light' : 'Dusk light';
    draw(clock);
  }
  function onPause() {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    if (paused) stop(); else start();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  moodBtn.addEventListener('click', onMood);
  pauseBtn.addEventListener('click', onPause);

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

  seedMotes();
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
    moodBtn.removeEventListener('click', onMood);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-lcb',
  componentName: 'LightCathedralBeams'
});

export const mount = component.mount;
export const code = component.code;
export default component;

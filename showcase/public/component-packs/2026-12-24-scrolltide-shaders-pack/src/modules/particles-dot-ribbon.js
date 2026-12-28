import { define } from '../_kit.js';

/* 12 — Particles dot ribbon
   A twisted sine-wave ribbon built from crisp depth-shaded dots. Columns
   run along a sine curve in 3D; seven dots sit across a cross-section
   that rotates with twist, so the ribbon braids in and out of depth.
   Far dots dim to teal, near dots brighten to ink, and the spine is amber. */

export const meta = {
  slug: 'particles-dot-ribbon',
  name: 'Particles dot ribbon',
  group: 'ASCII, Paper, Pixel & Light',
  blurb: 'A twisted sine-wave ribbon made of crisp depth-shaded dots. Columns follow a sine curve in 3D while a seven-dot cross-section rotates with twist, braiding in and out of depth — far dots dim to teal, near dots brighten to ink, and the spine stays amber. Twist − / + changes the braid count.',
  hint: 'move the pointer to tilt the twist · change the braid count with Twist − and Twist +'
};

const html = `
<div class="fx-pdr__inner" data-root>
  <canvas class="fx-pdr__canvas" data-canvas aria-label="Twisted sine-wave ribbon of depth-shaded dots"></canvas>
  <div class="fx-pdr__vignette" aria-hidden="true"></div>

  <div class="fx-pdr__hud">
    <span class="fx-pdr__tag"><i aria-hidden="true"></i>PARTICLES · DOT RIBBON</span>
    <span class="fx-pdr__read" data-read>TWIST 2.0 · 448 DOTS · PHASE +0°</span>
  </div>

  <div class="fx-pdr__controls" role="group" aria-label="Ribbon controls">
    <button class="fx-pdr__btn" type="button" data-minus aria-label="Decrease twist">Twist −</button>
    <button class="fx-pdr__btn" type="button" data-plus aria-label="Increase twist">Twist +</button>
  </div>

  <p class="fx-pdr__hint">64 COLUMNS × 7 DOTS · DEPTH-SORTED EACH FRAME · AMBER SPINE THREAD</p>
</div>
`;

const css = `
.fx-pdr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-pdr,.fx-pdr *,.fx-pdr *::before,.fx-pdr *::after{box-sizing:border-box}
.fx-pdr__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 80% at 50% 46%,#0C1620 0%,#070A0F 58%,#050609 100%)}
.fx-pdr__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-pdr__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(110% 100% at 50% 46%,transparent 52%,rgba(3,4,6,.76) 100%),linear-gradient(180deg,rgba(3,4,6,.34),transparent 18%,transparent 82%,rgba(3,4,6,.5))}
.fx-pdr__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-pdr__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.34);background:rgba(8,9,12,.64);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-pdr__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-pdr__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9FB4C6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-pdr__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:8px}
.fx-pdr__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(10,15,20,.8);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-pdr__btn:active{transform:scale(.95)}
.fx-pdr__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-pdr__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.6);background:rgba(16,32,42,.92);color:#F4F4F1}
  .fx-pdr__btn:active:hover{transform:scale(.95)}
}
.fx-pdr__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(159,180,198,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-pdr__hint,.fx-pdr__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-pdr__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-pdr__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-pdr__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Twisted sine-wave ribbon of depth-shaded dots"></canvas>
  <div class="fx-pdr__vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-pdr__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-pdr__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>PARTICLES · DOT RIBBON</span>
    <span class="fx-pdr__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>TWIST 2.0 · 448 DOTS · PHASE +0°</span>
  </div>

  <div class="fx-pdr__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-2" role="group" aria-label="Ribbon controls">
    <button class="fx-pdr__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-minus aria-label="Decrease twist">Twist −</button>
    <button class="fx-pdr__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-plus aria-label="Increase twist">Twist +</button>
  </div>

  <p class="fx-pdr__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">64 COLUMNS × 7 DOTS · DEPTH-SORTED EACH FRAME · AMBER SPINE THREAD</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const minusBtn = root.querySelector('[data-minus]');
  const plusBtn = root.querySelector('[data-plus]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const COLS = 64;
  const ROWS = 7;
  let W = 1, H = 1, dpr = 1;
  let twist = 2, twistTarget = 2, visible = true, paused = false;
  let phaseTilt = 0, phaseTarget = 0;
  let clock = 0.7, raf = 0, last = 0, alive = true, acc = 0, lastPaint = 0;
  const dots = [];

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    dots.length = 0;
    const t = clock;
    const halfW = W * 0.42;
    const ampY = H * 0.17;
    const ampZ = H * 0.15;
    const bandW = Math.min(W, H) * 0.1;
    const cx = W * 0.5;
    const cy = H * 0.5;
    const turns = 1.5;
    const phiBase = phaseTilt * 1.6;

    for (let i = 0; i < COLS; i += 1) {
      const u = i / (COLS - 1);
      const ang = u * Math.PI * 2 * turns + t * 0.8;
      const X = (u - 0.5) * halfW * 2;
      const Yc = Math.sin(ang) * ampY;
      const Zc = Math.cos(ang) * ampZ;
      const phi = u * Math.PI * 2 * twist + t * 1.25 + phiBase;
      for (let j = 0; j < ROWS; j += 1) {
        const v = (j / (ROWS - 1) - 0.5) * 2;
        const Y = Yc + Math.cos(phi) * v * bandW;
        const Z = Zc + Math.sin(phi) * v * bandW;
        const persp = 1 + Z * 0.0018;
        const sx = cx + X * persp;
        const sy = cy + Y * persp;
        dots.push({ sx: sx, sy: sy, z: Z, v: v, i: i });
      }
    }

    dots.sort(function (a, b) { return a.z - b.z; });

    const zMax = ampZ + bandW || 1;
    /* soft ribbon shadow beneath */
    ctx.globalCompositeOperation = 'lighter';
    for (let d = 0; d < dots.length; d += 1) {
      const p = dots[d];
      const zn = Math.max(-1, Math.min(1, p.z / zMax));
      const isSpine = p.v === 0;
      const near = (zn + 1) / 2;
      const r = (1.5 + near * 2.5) * (W < 420 ? 0.82 : 1);

      if (isSpine) {
        ctx.fillStyle = 'rgba(245,158,11,' + (0.35 + near * 0.62).toFixed(3) + ')';
      } else if (zn > 0.32) {
        ctx.fillStyle = 'rgba(244,244,241,' + (0.55 + near * 0.45).toFixed(3) + ')';
      } else if (zn > -0.25) {
        ctx.fillStyle = 'rgba(34,211,238,' + (0.42 + near * 0.55).toFixed(3) + ')';
      } else {
        ctx.fillStyle = 'rgba(14,116,144,' + (0.34 + near * 0.42).toFixed(3) + ')';
      }

      if (near > 0.56) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = isSpine ? 'rgba(245,158,11,.1)' : 'rgba(34,211,238,.08)';
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      }

      ctx.beginPath();
      ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
      ctx.fill();

      /* crisp 1px rim on the nearest dots */
      if (zn > 0.25 && !isSpine) {
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = 'rgba(8,10,14,.55)';
        ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function paintRead() {
    readEl.textContent = 'TWIST ' + twistTarget.toFixed(1) + ' · ' + (COLS * ROWS) + ' DOTS · PHASE ' + (phaseTilt >= 0 ? '+' : '') + Math.round(phaseTilt * 90) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    twist += (twistTarget - twist) * Math.min(1, dt * 7);
    phaseTilt += (phaseTarget - phaseTilt) * Math.min(1, dt * 5);
    acc += dt;
    if (acc > 0.036) { acc = 0; draw(); }
    if (clock - lastPaint > 0.2) { lastPaint = clock; paintRead(); }
    if (visible && !paused) raf = window.requestAnimationFrame(loop);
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
    phaseTarget = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2));
    if (reduce) { phaseTilt = phaseTarget; draw(); paintRead(); } else start();
  }
  function onLeave() { phaseTarget = 0; }
  function stepTwist(d) {
    twistTarget = Math.max(1, Math.min(4, Math.round((twistTarget + d) * 2) / 2));
    paintRead();
    if (reduce) { twist = twistTarget; draw(); paintRead(); } else start();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  minusBtn.addEventListener('click', function () { stepTwist(-0.5); });
  plusBtn.addEventListener('click', function () { stepTwist(0.5); });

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
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pdr',
  componentName: 'ParticlesDotRibbon'
});

export const mount = component.mount;
export const code = component.code;
export default component;

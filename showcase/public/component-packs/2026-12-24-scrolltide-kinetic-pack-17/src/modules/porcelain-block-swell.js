import { define } from '../_kit.js';

/* 12 — Porcelain block swell
   A clean architectural matrix of 49 ceramic blocks that swell smoothly
   under the pointer. A single rAF loop integrates a spring per block toward
   a gaussian proximity target plus a travelling ripple; each block lifts,
   scales and warms its glaze from a CSS variable. Ripple fires a diagonal
   wave through the facade and Cobalt swaps matte porcelain for vitreous
   cobalt glaze. */

export const meta = {
  slug: 'porcelain-block-swell',
  name: 'Porcelain block swell',
  group: 'Paper, Pixel & Depth Surfaces',
  blurb: 'A clean architectural matrix of 49 ceramic blocks that swell smoothly toward the pointer. One rAF loop integrates a spring per block toward a gaussian proximity target, lifting scaling and warming each block’s porcelain glaze; Ripple fires a diagonal wave through the facade, Cobalt swaps matte porcelain for vitreous cobalt-violet glaze, and tapping a block gives it a single pop.',
  hint: 'move the pointer across the facade · fire a ripple · swap porcelain for cobalt'
};

const COLS = 13;
const ROWS = 4;
const BLOCKS = [];
for (let r = 0; r < ROWS; r += 1) {
  for (let c = 0; c < COLS; c += 1) {
    if ((r === 1 && (c === 4 || c === 8)) || (r === 2 && c === 6)) continue;
    BLOCKS.push({ c: c, r: r });
  }
}
const BLOCK_COUNT = BLOCKS.length;

const blockHtml = BLOCKS.map(function (b) {
  return '<div class="fx-pbs__block" data-block data-c="' + b.c + '" data-r="' + b.r + '"><i class="fx-pbs__glaze" aria-hidden="true"></i></div>';
}).join('');

const blockTw = BLOCKS.map(function (b) {
  return '<div class="fx-pbs__block relative rounded-[6px]" data-block data-c="' + b.c + '" data-r="' + b.r + '"><i class="fx-pbs__glaze pointer-events-none absolute inset-0 rounded-[6px]" aria-hidden="true"></i></div>';
}).join('');

const html = `
<div class="fx-pbs__inner" data-root>
  <div class="fx-pbs__hall" aria-hidden="true"></div>

  <div class="fx-pbs__hud">
    <span class="fx-pbs__tag"><i aria-hidden="true"></i>PORCELAIN · BLOCK SWELL</span>
    <span class="fx-pbs__read" data-read>49 BLOCKS · SWELL 0% · PORCELAIN</span>
  </div>

  <div class="fx-pbs__stage" data-stage>
    <div class="fx-pbs__matrix" data-matrix role="img" aria-label="Matrix of ceramic blocks swelling under the pointer">
${blockHtml}
    </div>
  </div>

  <div class="fx-pbs__controls" role="group" aria-label="Block controls">
    <button class="fx-pbs__btn" type="button" data-ripple>Ripple</button>
    <button class="fx-pbs__btn" type="button" data-glaze aria-pressed="false">Cobalt glaze</button>
    <button class="fx-pbs__btn" type="button" data-settle>Settle</button>
  </div>

  <p class="fx-pbs__hint">49 SPRING BLOCKS · POINTER PROXIMITY · TAP A BLOCK TO POP IT</p>
</div>
`;

const css = `
.fx-pbs{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-pbs,.fx-pbs *,.fx-pbs *::before,.fx-pbs *::after{box-sizing:border-box}
.fx-pbs__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(95% 85% at 50% 42%,#17131F 0%,#0A0A0E 56%,#050608 100%)}
.fx-pbs__hall{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(244,244,241,.05),transparent 26%,transparent 74%,rgba(0,0,0,.42)),radial-gradient(80% 60% at 50% 108%,rgba(167,139,250,.12),transparent 70%)}
.fx-pbs__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-pbs__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-pbs__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-pbs__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-pbs__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:56px 26px 78px}
.fx-pbs__matrix{display:grid;grid-template-columns:repeat(13,1fr);grid-auto-rows:1fr;gap:clamp(5px,1.2cqw,10px);width:min(100%,560px);aspect-ratio:13/4.6;perspective:900px}
.fx-pbs__block{position:relative;transform-origin:50% 80%;will-change:transform;--k:0}
.fx-pbs__block::before{content:"";position:absolute;inset:0;border-radius:7px;background:linear-gradient(158deg,#F6F2EA 0%,#E3DCD0 46%,#C6BCAE 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -2px 3px rgba(74,58,44,.28),0 5px 10px rgba(0,0,0,.4);transform:translateY(calc(var(--k) * -10px)) scale(calc(1 + var(--k) * .1));transition:background .4s,box-shadow .4s}
.fx-pbs__glaze{position:absolute;inset:0;border-radius:7px;opacity:calc(var(--k) * .92);background:linear-gradient(158deg,rgba(237,233,254,.95),rgba(167,139,250,.7) 52%,rgba(109,40,217,.85));box-shadow:0 0 calc(var(--k) * 22px) rgba(163,230,53,calc(var(--k) * .5));transform:translateY(calc(var(--k) * -10px)) scale(calc(1 + var(--k) * .1));pointer-events:none}
.fx-pbs__inner.is-cobalt .fx-pbs__block::before{background:linear-gradient(158deg,#6D28D9 0%,#4C1D95 48%,#2A1458 100%);box-shadow:inset 0 1px 0 rgba(221,214,254,.55),inset 0 -2px 3px rgba(10,6,24,.5),0 5px 10px rgba(0,0,0,.46)}
.fx-pbs__inner.is-cobalt .fx-pbs__glaze{background:linear-gradient(158deg,rgba(247,254,231,.95),rgba(163,230,53,.78) 54%,rgba(77,124,15,.9))}
.fx-pbs__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;flex-wrap:wrap;gap:8px}
.fx-pbs__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.74);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-pbs__btn:active{transform:scale(.95)}
.fx-pbs__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24;box-shadow:0 8px 22px rgba(167,139,250,.26)}
.fx-pbs__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-pbs__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(24,22,38,.9);color:#F4F4F1}
  .fx-pbs__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-pbs__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-pbs__hint,.fx-pbs__read{display:none}
  .fx-pbs__stage{padding:52px 12px 78px}
}
@media (prefers-reduced-motion:reduce){
  .fx-pbs__btn,.fx-pbs__block::before{transition:none !important}
}
`;

const twHtml = `
<div class="fx-pbs__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-pbs__hall pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-pbs__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-pbs__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>PORCELAIN · BLOCK SWELL</span>
    <span class="fx-pbs__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>49 BLOCKS · SWELL 0% · PORCELAIN</span>
  </div>

  <div class="fx-pbs__stage absolute inset-0 flex items-center justify-center px-6 pb-20 pt-14" data-stage>
    <div class="fx-pbs__matrix grid w-[min(100%,560px)] grid-cols-[repeat(13,minmax(0,1fr))] gap-2" data-matrix role="img" aria-label="Matrix of ceramic blocks swelling under the pointer">
${blockTw}
    </div>
  </div>

  <div class="fx-pbs__controls absolute bottom-3.5 left-3.5 z-[5] flex flex-wrap gap-2" role="group" aria-label="Block controls">
    <button class="fx-pbs__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-ripple>Ripple</button>
    <button class="fx-pbs__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-glaze aria-pressed="false">Cobalt glaze</button>
    <button class="fx-pbs__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-settle>Settle</button>
  </div>

  <p class="fx-pbs__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">49 SPRING BLOCKS · POINTER PROXIMITY · TAP A BLOCK TO POP IT</p>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const readEl = root.querySelector('[data-read]');
  const rippleBtn = root.querySelector('[data-ripple]');
  const glazeBtn = root.querySelector('[data-glaze]');
  const settleBtn = root.querySelector('[data-settle]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const blocks = Array.from(root.querySelectorAll('[data-block]'));
  const BLOCK_COUNT = blocks.length;

  let cobalt = false;
  let pointer = null;
  let rippleAt = -10;
  let impulse = [];
  let clock = 1.1, raf = 0, last = 0, alive = true, visible = true;
  let damp = 0.16, peak = 0;

  blocks.forEach(function (el) {
    el.__state = { k: 0, v: 0, c: Number(el.getAttribute('data-c')), r: Number(el.getAttribute('data-r')), x: 0, y: 0 };
  });

  function measure() {
    const base = root.getBoundingClientRect();
    blocks.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      el.__state.x = rect.left + rect.width / 2 - base.left;
      el.__state.y = rect.top + rect.height / 2 - base.top;
    });
    if (reduce) render();
  }

  function targetFor(s, t) {
    let target = 0;
    if (pointer) {
      const dx = (s.x - pointer.x) / 92;
      const dy = (s.y - pointer.y) / 92;
      const d2 = dx * dx + dy * dy;
      target = Math.exp(-d2 * 1.45) * 1.0;
    }
    /* ripple wave */
    const age = t - rippleAt;
    if (age >= 0 && age < 2.6) {
      const wave = Math.sin((s.c * 0.46 + s.r * 0.64) - age * 3.4) * Math.exp(-age * 1.15);
      target += Math.max(0, wave) * 0.9;
    }
    for (let i = 0; i < impulse.length; i += 1) {
      const im = impulse[i];
      const dx = s.x - im.x;
      const dy = s.y - im.y;
      target += Math.exp(-(dx * dx + dy * dy) / (im.r * im.r)) * im.amp;
    }
    return Math.max(0, Math.min(1.35, target));
  }

  function paint() {
    peak = 0;
    for (let i = 0; i < blocks.length; i += 1) {
      const el = blocks[i];
      const s = el.__state;
      el.style.setProperty('--k', s.k.toFixed(3));
      if (s.k > peak) peak = s.k;
    }
  }

  function render() {
    blocks.forEach(function (el) {
      const s = el.__state;
      s.k = Math.max(0, Math.min(1.35, targetFor(s, clock)));
    });
    paint();
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    /* spring each block toward its target */
    for (let i = 0; i < blocks.length; i += 1) {
      const s = blocks[i].__state;
      const target = targetFor(s, clock);
      const accel = (target - s.k) * 170 - s.v * 21;
      s.v += accel * dt;
      s.k += s.v * dt;
      if (s.k < 0) { s.k = 0; s.v *= -0.25; }
    }
    /* decay impulses */
    impulse.forEach(function (im) { im.amp *= Math.pow(damp, dt * 3.2); im.r += 26 * dt; });
    impulse = impulse.filter(function (im) { return im.amp > 0.02; });
    paint();
    readEl.textContent = BLOCK_COUNT + ' BLOCKS · SWELL ' + Math.round(Math.min(1, peak) * 100) + '% · ' + (cobalt ? 'COBALT' : 'PORCELAIN');

    const settling = rippleAt > -10 && clock - rippleAt < 2.7;
    if (!reduce && visible && (pointer || settling || impulse.length || peak > 0.02 || blocks.some(function (el) { return Math.abs(el.__state.k) > 0.005 || Math.abs(el.__state.v) > 0.01; }))) {
      raf = window.requestAnimationFrame(loop);
    } else if (reduce) {
      raf = 0;
    }
  }

  function start() {
    if (reduce || !visible || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function onMove(e) {
    const rect = root.getBoundingClientRect();
    pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (reduce) { render(); readEl.textContent = BLOCK_COUNT + ' BLOCKS · SWELL ' + Math.round(Math.min(1, peak) * 100) + '% · ' + (cobalt ? 'COBALT' : 'PORCELAIN'); } else start();
  }
  function onLeave() { pointer = null; }
  function onStageClick(e) {
    const el = e.target.closest('[data-block]');
    if (!el) return;
    const s = el.__state;
    s.v = 3.6;
    if (reduce) { s.k = 1; paint(); }
    else start();
  }
  function onRipple() {
    rippleAt = clock;
    if (reduce) { render(); } else start();
  }
  function onGlaze() {
    cobalt = !cobalt;
    glazeBtn.setAttribute('aria-pressed', cobalt ? 'true' : 'false');
    root.querySelector('.fx-pbs__inner').classList.toggle('is-cobalt', cobalt);
    glazeBtn.textContent = cobalt ? 'Porcelain glaze' : 'Cobalt glaze';
    readEl.textContent = BLOCK_COUNT + ' BLOCKS · SWELL ' + Math.round(Math.min(1, peak) * 100) + '% · ' + (cobalt ? 'COBALT' : 'PORCELAIN');
    if (!reduce) start();
  }
  function onSettle() {
    blocks.forEach(function (el) { el.__state.v = 0; el.__state.k = 0; });
    impulse = [];
    rippleAt = -10;
    pointer = null;
    paint();
    readEl.textContent = BLOCK_COUNT + ' BLOCKS · SWELL 0% · ' + (cobalt ? 'COBALT' : 'PORCELAIN');
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  stage.addEventListener('click', onStageClick);
  rippleBtn.addEventListener('click', onRipple);
  glazeBtn.addEventListener('click', onGlaze);
  settleBtn.addEventListener('click', onSettle);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible = entry.isIntersecting; if (visible) start(); });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  measure();
  readEl.textContent = BLOCK_COUNT + ' BLOCKS · SWELL 0% · PORCELAIN';
  if (!reduce) start();

  return function () {
    alive = false;
    if (raf) window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    stage.removeEventListener('click', onStageClick);
    rippleBtn.removeEventListener('click', onRipple);
    glazeBtn.removeEventListener('click', onGlaze);
    settleBtn.removeEventListener('click', onSettle);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pbs',
  componentName: 'PorcelainBlockSwell'
});

export const mount = component.mount;
export const code = component.code;
export default component;

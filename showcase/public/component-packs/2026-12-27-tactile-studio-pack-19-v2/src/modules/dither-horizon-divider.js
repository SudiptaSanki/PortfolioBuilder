import { define } from '../_kit.js';

/* 24 — Dither horizon divider
   A section-transition band drawn on canvas with an ordered 4 × 4 Bayer
   dither between two palettes. The horizon drifts gently, tilts toward your
   pointer, and the ordinary noise term makes the dither edge ripple. Press
   the band or the Shift palette pill to cycle three palette pairs. */

export const meta = {
  slug: 'dither-horizon-divider',
  name: 'Dither horizon divider',
  group: 'Kinetic Feedback & Micro-Physics',
  use: 'Section divider / header band',
  pairing: 'A low-contrast Bayer-dithered horizon band that separates content sections and follows the pointer — section transitions and hero footers.',
  blurb: 'A section-transition band drawn on canvas with an ordered 4 × 4 Bayer dither between two palettes. The horizon drifts and tilts toward your pointer, the dither edge ripples with a slow noise term, and pressing the band or the Shift palette button cycles three palette pairs.',
  hint: 'move the pointer to tilt the horizon · click the band or press Shift palette',
  keyboard: 'The band is focusable: Enter / Space shifts the palette; the Shift palette button does the same. Root exposes data-pal and data-tilt.',
  recipe: 'PALS in setup() holds the sky / ground RGB pairs. Size the band with the stage element; the canvas re-measures through ResizeObserver and pauses off-screen.'
};

const html = `
<div class="fx-tsdh__inner" data-root>
  <div class="fx-tsdh__top">
    <p class="fx-tsdh__read" data-read aria-live="polite">Bayer 4×4 · tilt +0° · Slate → Mint</p>
    <button class="fx-tsdh__pal" type="button" data-pal>Shift palette</button>
  </div>
  <div class="fx-tsdh__stage" data-stage tabindex="0" role="button" aria-label="Shift dither palette">
    <canvas class="fx-tsdh__canvas" data-canvas role="img" aria-label="Animated Bayer dither horizon band"></canvas>
  </div>
  <p class="fx-tsdh__hint">Move the pointer to tilt · click the band to shift palette</p>
</div>
`;

const css = `
.fx-tsdh{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsdh,.fx-tsdh *,.fx-tsdh *::before,.fx-tsdh *::after{box-sizing:border-box}
.fx-tsdh__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:13px 16px 12px;background:radial-gradient(86% 82% at 50% 40%,#1E252C 0%,#13171C 60%,#0B0E12 100%)}
.fx-tsdh__top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-tsdh__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-tsdh__pal{appearance:none;flex:none;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,162,97,.5);background:rgba(244,162,97,.13);color:#FBD3A8;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tsdh__pal:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsdh__pal:active{transform:scale(.95)}
@media (hover:hover){.fx-tsdh__pal:hover{background:#F4A261;border-color:#F4A261;color:#26170B}}
.fx-tsdh__stage{position:relative;flex:1;min-height:0;border-radius:14px;overflow:hidden;border:1px solid rgba(230,237,243,.14);cursor:pointer;touch-action:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.05),0 16px 28px rgba(0,0,0,.4)}
.fx-tsdh__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-tsdh__stage:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsdh__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.02em;color:rgba(196,207,216,.56)}
@container (max-width:390px){
  .fx-tsdh__inner{padding:10px;gap:6px}
  .fx-tsdh__read{font-size:7px}
  .fx-tsdh__pal{min-height:44px;padding:0 12px;font-size:10.5px}
  .fx-tsdh__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsdh__pal{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tsdh__inner absolute inset-0 flex flex-col gap-2 px-4 pb-3 pt-[13px]" data-root>
  <div class="fx-tsdh__top flex items-center justify-between gap-2.5">
    <p class="fx-tsdh__read m-0 truncate font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Bayer 4×4 · tilt +0° · Slate → Mint</p>
    <button class="fx-tsdh__pal min-h-11 flex-none cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-pal>Shift palette</button>
  </div>
  <div class="fx-tsdh__stage relative min-h-0 flex-1 cursor-pointer touch-none overflow-hidden rounded-[14px]" data-stage tabindex="0" role="button" aria-label="Shift dither palette">
    <canvas class="fx-tsdh__canvas absolute inset-0 block h-full w-full" data-canvas role="img" aria-label="Animated Bayer dither horizon band"></canvas>
  </div>
  <p class="fx-tsdh__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]">Move the pointer to tilt · click the band to shift palette</p>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const palBtn = root.querySelector('[data-pal]');
  const readEl = root.querySelector('[data-read]');
  const ctx = canvas.getContext('2d');
  const PALS = [
    { name: 'Slate → Mint', sky: [26, 36, 49], ground: [44, 124, 116] },
    { name: 'Brass dusk', sky: [96, 66, 40], ground: [20, 24, 30] },
    { name: 'Deep teal → Ink', sky: [26, 88, 90], ground: [15, 19, 25] }
  ];
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const isReduce = function () { return !!(mq && mq.matches); };
  let pal = 0;
  let W = 1;
  let H = 1;
  let dpr = 1;
  let t = 0;
  let tilt = 0;
  let tiltTarget = 0;
  let raf = 0;
  let last = 0;
  let acc = 0;
  let alive = true;
  let visible = true;

  function draw(time) {
    const p = PALS[pal];
    const cell = W < 420 ? 4 : 5;
    ctx.clearRect(0, 0, W, H);
    const cols = Math.ceil(W / cell);
    const rows = Math.ceil(H / cell);
    const band = Math.max(26, H * 0.16);
    const mid = H * 0.5;
    const slope = tilt * 0.16;
    for (let r = 0; r < rows; r += 1) {
      const y = (r + 0.5) * cell;
      for (let c = 0; c < cols; c += 1) {
        const x = (c + 0.5) * cell;
        const nx = (x / W) * 2 - 1;
        const horizon = mid + nx * H * slope + Math.sin(x * 0.018 + time * 0.7) * 3.2;
        const v = Math.max(0, Math.min(1, 0.5 + (y - horizon) / band + Math.sin(time * 0.9 + x * 0.02 + r * 0.09) * 0.045));
        const th = (BAYER[(r & 3) * 4 + (c & 3)] + 0.5) / 16;
        const sky = v < th;
        const rgb = sky ? p.sky : p.ground;
        const lift = sky ? (1 - v) * 8 : v * 8;
        ctx.fillStyle = 'rgb(' + Math.min(255, Math.round(rgb[0] + lift)) + ',' + Math.min(255, Math.round(rgb[1] + lift)) + ',' + Math.min(255, Math.round(rgb[2] + lift)) + ')';
        ctx.fillRect(c * cell, r * cell, cell + 0.4, cell + 0.4);
      }
    }
    ctx.fillStyle = 'rgba(230,237,243,.14)';
    ctx.fillRect(0, 0, W, 1);
    ctx.fillRect(0, H - 1, W, 1);
  }
  function paintRead() {
    const deg = Math.round(tilt * 34);
    readEl.textContent = 'Bayer 4×4 · tilt ' + (deg >= 0 ? '+' : '−') + Math.abs(deg) + '° · ' + PALS[pal].name;
    root.setAttribute('data-pal', String(pal));
    root.setAttribute('data-tilt', String(deg));
  }
  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.08, Math.max(0.001, (now - last) / 1000));
    last = now;
    t += dt;
    tilt += (tiltTarget - tilt) * Math.min(1, dt * 7);
    acc += dt;
    if (acc >= 0.033) { acc = 0; draw(t); paintRead(); }
    if (visible && !isReduce()) raf = window.requestAnimationFrame(loop);
  }
  function start() {
    if (raf || isReduce() || !visible) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() { if (raf) window.cancelAnimationFrame(raf); raf = 0; }
  function measure() {
    const r = stage.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(80, r.width);
    H = Math.max(60, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(t);
  }
  function onMove(e) {
    const r = stage.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    tiltTarget = nx * 2 - 1;
    if (isReduce()) { tilt = tiltTarget; draw(t); paintRead(); }
  }
  function onLeave() {
    tiltTarget = 0;
    if (isReduce()) { tilt = 0; draw(t); paintRead(); }
  }
  function nextPal() {
    pal = (pal + 1) % PALS.length;
    paintRead();
    draw(t);
  }
  function onStageClick() { nextPal(); }
  function onStageKey(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nextPal(); }
  }

  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerleave', onLeave);
  stage.addEventListener('click', onStageClick);
  stage.addEventListener('keydown', onStageKey);
  palBtn.addEventListener('click', nextPal);

  measure();
  paintRead();
  if (isReduce()) draw(0.6); else start();

  let ro = null;
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(measure);
    ro.observe(stage);
  } else {
    window.addEventListener('resize', measure);
  }
  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.01 });
    io.observe(stage);
  }

  return function () {
    alive = false;
    stop();
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerleave', onLeave);
    stage.removeEventListener('click', onStageClick);
    stage.removeEventListener('keydown', onStageKey);
    palBtn.removeEventListener('click', nextPal);
    if (ro) ro.disconnect(); else window.removeEventListener('resize', measure);
    if (io) io.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsdh',
  componentName: 'DitherHorizonDivider'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 07 — Paper contour ridges
   Sixteen stacked paper sheets cut to a terraced topographic profile.
   Each sheet casts a soft drop-shadow on the ridge behind it, carries a
   tiny elevation stamp, and every fourth layer is tinted cyan or amber.
   Pointer movement raises a local bump under the cursor. */

export const meta = {
  slug: 'paper-contour-ridges',
  name: 'Paper contour ridges',
  group: 'ASCII, Paper, Pixel & Light',
  blurb: 'Sixteen stacked paper sheets cut to a stepped topographic profile, each casting a soft shadow on the ridge behind it. Every fourth sheet is tinted cyan or amber; pointer movement lifts the terrain beneath the cursor, and a Terrace toggle swaps stepped contours for smooth cut paper.',
  hint: 'move the pointer across the ridges to lift the terrain · toggle Terrace / Smooth'
};

const html = `
<div class="fx-pcr__inner" data-root>
  <canvas class="fx-pcr__canvas" data-canvas aria-label="Stacked terraced paper contour ridges casting soft shadows"></canvas>
  <div class="fx-pcr__vignette" aria-hidden="true"></div>

  <div class="fx-pcr__hud">
    <span class="fx-pcr__tag"><i aria-hidden="true"></i>PAPER · CONTOUR RIDGES</span>
    <span class="fx-pcr__read" data-read>16 SHEETS · ELEV 420 M · TERRACED</span>
  </div>

  <div class="fx-pcr__controls" role="group" aria-label="Ridge controls">
    <button class="fx-pcr__btn" type="button" data-terrace aria-pressed="true">Terrace</button>
    <button class="fx-pcr__btn" type="button" data-drift aria-pressed="false">Drift</button>
  </div>

  <p class="fx-pcr__hint">STEP = 12 PX · SHADOW FALLS ON THE SHEET BEHIND · POINTER LIFTS A LOCAL BUMP</p>
</div>
`;

const css = `
.fx-pcr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-pcr,.fx-pcr *,.fx-pcr *::before,.fx-pcr *::after{box-sizing:border-box}
.fx-pcr__inner{position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,#0C1016 0%,#080A0E 60%,#050609 100%)}
.fx-pcr__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-pcr__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(110% 100% at 50% 46%,transparent 54%,rgba(3,4,6,.7) 100%),linear-gradient(180deg,rgba(3,4,6,.4),transparent 20%,transparent 84%,rgba(3,4,6,.5))}
.fx-pcr__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-pcr__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.32);background:rgba(8,9,12,.68);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-pcr__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-pcr__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#B9BEC9;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-pcr__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:8px}
.fx-pcr__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.22);background:rgba(12,15,20,.8);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-pcr__btn:active{transform:scale(.95)}
.fx-pcr__btn[aria-pressed="true"]{background:#F4F4F1;border-color:transparent;color:#0B0D11;box-shadow:0 8px 22px rgba(244,244,241,.16)}
.fx-pcr__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-pcr__btn:hover{transform:translateY(-2px);border-color:rgba(245,158,11,.6);background:rgba(30,26,18,.92);color:#FDF3DC}
  .fx-pcr__btn[aria-pressed="true"]:hover{background:#F59E0B;color:#1A1002}
}
.fx-pcr__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(185,190,201,.68);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-pcr__hint,.fx-pcr__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-pcr__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-pcr__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-pcr__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Stacked terraced paper contour ridges casting soft shadows"></canvas>
  <div class="fx-pcr__vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-pcr__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-pcr__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>PAPER · CONTOUR RIDGES</span>
    <span class="fx-pcr__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>16 SHEETS · ELEV 420 M · TERRACED</span>
  </div>

  <div class="fx-pcr__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-2" role="group" aria-label="Ridge controls">
    <button class="fx-pcr__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-terrace aria-pressed="true">Terrace</button>
    <button class="fx-pcr__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-drift aria-pressed="false">Drift</button>
  </div>

  <p class="fx-pcr__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">STEP = 12 PX · SHADOW FALLS ON THE SHEET BEHIND · POINTER LIFTS A LOCAL BUMP</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const terraceBtn = root.querySelector('[data-terrace]');
  const driftBtn = root.querySelector('[data-drift]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const SHEETS = 16;
  const STEP = 12;
  let W = 1, H = 1, dpr = 1;
  let terraced = true, drifting = false, visible = true;
  let ptrX = W * 0.5, ptrOn = false, liftK = 0, liftTarget = 0;
  let clock = 0.6, raf = 0, last = 0, alive = true;

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!ptrOn) ptrX = W * 0.5;
    draw();
  }

  function gauss(x, cx, sx) {
    const d = (x - cx) / sx;
    return Math.exp(-d * d);
  }

  function terrainAt(x, t, lift) {
    const drift = drifting ? Math.sin(t * 0.55) * 0.12 + Math.sin(t * 0.31 + 1.4) * 0.08 : 0;
    let u = 0;
    u += 78 * gauss(x, W * (0.34 + drift), W * 0.17);
    u += 46 * gauss(x, W * (0.72 - drift * 0.7), W * 0.12);
    u += 18 * (0.5 + 0.5 * Math.sin(x * 0.016 + 0.9 + (drifting ? t * 0.5 : 0)));
    u += 12 * gauss(x, W * 0.09, W * 0.08);
    if (lift > 0.01) u += 64 * lift * gauss(x, ptrX, W * 0.1);
    return u;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    /* backdrop sun disc */
    const sun = ctx.createRadialGradient(W * 0.72, H * 0.22, 0, W * 0.72, H * 0.22, H * 0.34);
    sun.addColorStop(0, 'rgba(245,158,11,.26)');
    sun.addColorStop(1, 'rgba(245,158,11,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(245,158,11,.85)';
    ctx.beginPath();
    ctx.arc(W * 0.72, H * 0.22, Math.min(W, H) * 0.065, 0, Math.PI * 2);
    ctx.fill();

    const topY = H * 0.3;
    const span = H * 0.58;
    const elev = Math.round(120 + (terrainAt(ptrX, clock, liftK) * 5));

    for (let k = 0; k < SHEETS; k += 1) {
      const f = k / (SHEETS - 1);
      const baseY = topY + span * f;
      const depth = 0.2 + 0.8 * f;
      const accent = k % 5 === 2 ? 'cyan' : (k % 5 === 4 ? 'amber' : 'paper');

      /* build the top edge path */
      const pts = [];
      const xStart = -10;
      const xEnd = W + 10;
      for (let x = xStart; x <= xEnd; x += 2) {
        let u = terrainAt(x, clock, liftK) * depth;
        if (terraced) u = Math.round(u / STEP) * STEP;
        pts.push([x, baseY - u]);
      }

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(xStart, H + 10);
      pts.forEach(function (p) { ctx.lineTo(p[0], p[1]); });
      ctx.lineTo(xEnd, H + 10);
      ctx.closePath();

      /* soft drop-shadow falling onto the sheet behind */
      ctx.shadowColor = 'rgba(0,0,0,.6)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = -5;
      ctx.shadowOffsetX = 0;

      const grad = ctx.createLinearGradient(0, baseY - 110, 0, Math.min(H, baseY + 120));
      if (accent === 'cyan') {
        grad.addColorStop(0, '#67E8F9');
        grad.addColorStop(0.45, '#22D3EE');
        grad.addColorStop(1, '#0E6F82');
      } else if (accent === 'amber') {
        grad.addColorStop(0, '#FCD34D');
        grad.addColorStop(0.45, '#F59E0B');
        grad.addColorStop(1, '#9A5B06');
      } else {
        const shade = Math.round(236 - f * 42);
        grad.addColorStop(0, 'rgb(' + shade + ',' + (shade - 2) + ',' + (shade - 8) + ')');
        grad.addColorStop(1, 'rgb(' + (shade - 34) + ',' + (shade - 36) + ',' + (shade - 42) + ')');
      }
      ctx.fillStyle = grad;
      ctx.fill();

      /* crisp cut edge on top of the sheet */
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.beginPath();
      pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
      ctx.lineWidth = accent === 'paper' ? 1.2 : 1.6;
      ctx.strokeStyle = accent === 'paper' ? 'rgba(8,10,14,.34)' : 'rgba(255,255,255,.42)';
      ctx.stroke();

      /* elevation stamp on each sheet */
      if (k % 2 === 0 && W > 300) {
        ctx.fillStyle = accent === 'paper' ? 'rgba(8,10,14,.48)' : 'rgba(8,10,14,.62)';
        ctx.font = '700 7px "Commit Mono", ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        ctx.fillText(String((k + 1) * 40 + 100).padStart(4, '0') + ' M', 12, Math.min(H - 8, baseY + 18));
      }
      ctx.restore();
    }

    readEl.textContent = SHEETS + ' SHEETS · ELEV ' + elev + ' M · ' + (terraced ? 'TERRACED' : 'SMOOTH');
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    liftK += (liftTarget - liftK) * Math.min(1, dt * 6);
    draw();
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
    ptrX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))) * W;
    ptrOn = true;
    liftTarget = 1;
    if (reduce) { liftK = 1; draw(); } else start();
  }
  function onLeave() { ptrOn = false; liftTarget = 0; if (reduce) { liftK = 0; draw(); } }
  function onTerrace() {
    terraced = !terraced;
    terraceBtn.setAttribute('aria-pressed', terraced ? 'true' : 'false');
    terraceBtn.textContent = terraced ? 'Terrace' : 'Smooth';
    draw();
  }
  function onDrift() {
    drifting = !drifting;
    driftBtn.setAttribute('aria-pressed', drifting ? 'true' : 'false');
    if (drifting) start(); else if (reduce) draw();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  terraceBtn.addEventListener('click', onTerrace);
  driftBtn.addEventListener('click', onDrift);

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
    /* one static frame with a gentle mid-terrain bump */
    liftK = 0.6; ptrX = W * 0.56; draw();
  } else if (drifting) start();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    terraceBtn.removeEventListener('click', onTerrace);
    driftBtn.removeEventListener('click', onDrift);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pcr',
  componentName: 'PaperContourRidges'
});

export const mount = component.mount;
export const code = component.code;
export default component;

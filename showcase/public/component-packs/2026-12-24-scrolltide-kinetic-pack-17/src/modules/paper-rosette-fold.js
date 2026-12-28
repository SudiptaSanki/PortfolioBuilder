import { define } from '../_kit.js';

/* 07 — Paper rosette fold
   Concentric origami rosette of 38 folded paper petals on a charcoal ground.
   Every petal is a kite split along its ridge into a lit half and a shaded
   half, cast with a soft blurred shadow; the three rings counter-rotate
   slowly and the petal nearest the pointer lifts off the sheet. */

export const meta = {
  slug: 'paper-rosette-fold',
  name: 'Paper rosette fold',
  group: 'Paper, Pixel & Depth Surfaces',
  blurb: 'A concentric origami rosette of 38 folded paper petals on a charcoal sheet. Each petal is a kite split along its ridge into a lit half and a shaded half with a soft blurred drop shadow; rings counter-rotate gently, the petal nearest the pointer lifts off the paper, Turn 15° steps the fold, and Fold tone flips the light side.',
  hint: 'move the pointer to lift the nearest petal · step the rosette 15° · flip the lit side'
};

const html = `
<div class="fx-prf__inner" data-root>
  <canvas class="fx-prf__canvas" data-canvas aria-label="Concentric folded paper rosette petals gently rotating"></canvas>
  <div class="fx-prf__grain" aria-hidden="true"></div>

  <div class="fx-prf__hud">
    <span class="fx-prf__tag"><i aria-hidden="true"></i>PAPER ROSETTE · FOLD</span>
    <span class="fx-prf__read" data-read>38 PETALS · TURN 0° · LIT LEFT</span>
  </div>

  <div class="fx-prf__controls" role="group" aria-label="Rosette controls">
    <button class="fx-prf__btn" type="button" data-turn>Turn 15°</button>
    <button class="fx-prf__btn" type="button" data-lit aria-pressed="false">Fold tone</button>
    <button class="fx-prf__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-prf__hint">38 KITE PETALS · RIDGE-SPLIT SHADING · POINTER LIFTS THE NEAREST PETAL</p>
</div>
`;

const css = `
.fx-prf{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-prf,.fx-prf *,.fx-prf *::before,.fx-prf *::after{box-sizing:border-box}
.fx-prf__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(85% 80% at 50% 46%,#17141F 0%,#0A0A0F 56%,#050608 100%)}
.fx-prf__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-prf__grain{position:absolute;inset:0;pointer-events:none;background:radial-gradient(112% 100% at 50% 46%,transparent 54%,rgba(4,5,9,.72) 100%),linear-gradient(180deg,rgba(4,5,9,.4),transparent 18%,transparent 78%,rgba(4,5,9,.52))}
.fx-prf__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-prf__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.66);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-prf__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-prf__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-prf__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;flex-wrap:wrap;gap:8px}
.fx-prf__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.74);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-prf__btn:active{transform:scale(.95)}
.fx-prf__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24;box-shadow:0 8px 22px rgba(167,139,250,.26)}
.fx-prf__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-prf__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(24,22,38,.9);color:#F4F4F1}
  .fx-prf__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-prf__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-prf__hint,.fx-prf__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-prf__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-prf__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-prf__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Concentric folded paper rosette petals gently rotating"></canvas>
  <div class="fx-prf__grain pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-prf__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-prf__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>PAPER ROSETTE · FOLD</span>
    <span class="fx-prf__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>38 PETALS · TURN 0° · LIT LEFT</span>
  </div>

  <div class="fx-prf__controls absolute bottom-3.5 left-3.5 z-[5] flex flex-wrap gap-2" role="group" aria-label="Rosette controls">
    <button class="fx-prf__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-turn>Turn 15°</button>
    <button class="fx-prf__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-lit aria-pressed="false">Fold tone</button>
    <button class="fx-prf__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-prf__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">38 KITE PETALS · RIDGE-SPLIT SHADING · POINTER LIFTS THE NEAREST PETAL</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const turnBtn = root.querySelector('[data-turn]');
  const litBtn = root.querySelector('[data-lit]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const RINGS = [
    { n: 12, r0: 0.56, r1: 1.0, dir: 1, speed: 0.06, tone: 0 },
    { n: 12, r0: 0.32, r1: 0.68, dir: -1, speed: 0.09, tone: 1 },
    { n: 8, r0: 0.14, r1: 0.44, dir: 1, speed: 0.12, tone: 2 },
    { n: 6, r0: 0.0, r1: 0.2, dir: -1, speed: 0.15, tone: 3 }
  ];
  const TOTAL = 12 + 12 + 8 + 6;

  let W = 1, H = 1, dpr = 1;
  let R = 100, cx = 60, cy = 60;
  let paused = false, visible = true;
  let litRight = false;
  let turns = 0, turnAngle = 0;
  let pointer = null, liftIndex = -1;
  let clock = 1.2, raf = 0, last = 0, alive = true;

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = Math.min(W * 0.36, H * 0.4);
    cx = W * 0.5;
    cy = H * 0.485;
    draw(clock);
  }

  function petalPath(angle, r0, r1, half, spread) {
    /* kite: inner ridge start, shoulder left, tip, shoulder right */
    const a = angle;
    const ix = Math.cos(a) * r0 * R;
    const iy = Math.sin(a) * r0 * R;
    const tx = Math.cos(a) * r1 * R;
    const ty = Math.sin(a) * r1 * R;
    const sw = half * spread;
    const lx = Math.cos(a - sw) * (r0 + (r1 - r0) * 0.64) * R;
    const ly = Math.sin(a - sw) * (r0 + (r1 - r0) * 0.64) * R;
    const rx = Math.cos(a + sw) * (r0 + (r1 - r0) * 0.64) * R;
    const ry = Math.sin(a + sw) * (r0 + (r1 - r0) * 0.64) * R;
    return { ix: ix, iy: iy, tx: tx, ty: ty, lx: lx, ly: ly, rx: rx, ry: ry };
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.75);
    bg.addColorStop(0, '#191622');
    bg.addColorStop(0.6, '#0B0B11');
    bg.addColorStop(1, '#050608');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* sheet guide circle */
    ctx.strokeStyle = 'rgba(244,244,241,.07)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.66, 0, Math.PI * 2);
    ctx.stroke();

    let globalIndex = 0;
    let nearest = -1;
    let nearestD = 1e9;
    const px = pointer ? pointer.x - cx : 0;
    const py = pointer ? pointer.y - cy : 0;

    const TONES = [
      { lit: [238, 231, 218], shade: [126, 112, 158], edge: 'rgba(60,50,86,.55)' },
      { lit: [224, 214, 200], shade: [104, 92, 140], edge: 'rgba(50,42,74,.55)' },
      { lit: [246, 240, 228], shade: [148, 133, 184], edge: 'rgba(70,60,96,.5)' },
      { lit: [163, 230, 53], shade: [77, 124, 15], edge: 'rgba(40,60,10,.55)' }
    ];

    for (let ri = 0; ri < RINGS.length; ri += 1) {
      const ring = RINGS[ri];
      const base = (t * ring.speed + (ri % 2 === 0 ? 0 : Math.PI / ring.n)) * ring.dir + turnAngle * (ring.dir >= 0 ? 1 : -1);
      const half = Math.PI / ring.n;
      const spread = half * 0.98;
      const tn = TONES[ring.tone];

      for (let k = 0; k < ring.n; k += 1) {
        const a = base + (k / ring.n) * Math.PI * 2;
        const p = petalPath(a, ring.r0, ring.r1, half, spread);
        const midx = cx + Math.cos(a) * (ring.r0 + (ring.r1 - ring.r0) * 0.58) * R;
        const midy = cy + Math.sin(a) * (ring.r0 + (ring.r1 - ring.r0) * 0.58) * R;
        const d = pointer ? Math.hypot(midx - pointer.x, midy - pointer.y) : 1e9;
        if (pointer && d < nearestD) { nearestD = d; nearest = globalIndex; }
        const isLift = pointer && d < nearestD + 0.01 && d < R * 0.42;
        const lift = isLift ? 1 : 0;

        /* shadow caster */
        ctx.save();
        ctx.translate(cx + 3 + lift * 4, cy + 7 + lift * 6);
        ctx.shadowColor = 'rgba(0,0,0,' + (0.5 + lift * 0.2) + ')';
        ctx.shadowBlur = 11 + lift * 5;
        ctx.shadowOffsetY = 5 + lift * 4;
        ctx.beginPath();
        ctx.moveTo(p.ix, p.iy);
        ctx.lineTo(p.tx, p.ty);
        ctx.lineTo(p.rx, p.ry);
        ctx.lineTo(p.lx, p.ly);
        ctx.closePath();
        ctx.fillStyle = 'rgba(6,6,10,.9)';
        ctx.fill();
        ctx.restore();

        /* lit half + shaded half split along the ridge */
        const toward = Math.cos(a - (litRight ? 2.5 : 0.6)) > 0;
        const leftPoly = [[p.ix, p.iy], [p.lx, p.ly], [p.tx, p.ty]];
        const rightPoly = [[p.ix, p.iy], [p.tx, p.ty], [p.rx, p.ry]];
        const litPoly = toward ? leftPoly : rightPoly;
        const shadePoly = toward ? rightPoly : leftPoly;

        const liftOff = lift ? 5 : 0;
        const lox = Math.cos(a) * liftOff;
        const loy = Math.sin(a) * liftOff;

        ctx.beginPath();
        ctx.moveTo(cx + shadePoly[0][0] + lox, cy + shadePoly[0][1] + loy);
        ctx.lineTo(cx + shadePoly[1][0] + lox, cy + shadePoly[1][1] + loy);
        ctx.lineTo(cx + shadePoly[2][0] + lox, cy + shadePoly[2][1] + loy);
        ctx.closePath();
        const s = tn.shade;
        ctx.fillStyle = 'rgb(' + Math.round(s[0] + lift * 18) + ',' + Math.round(s[1] + lift * 18) + ',' + Math.round(s[2] + lift * 14) + ')';
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(cx + litPoly[0][0] + lox, cy + litPoly[0][1] + loy);
        ctx.lineTo(cx + litPoly[1][0] + lox, cy + litPoly[1][1] + loy);
        ctx.lineTo(cx + litPoly[2][0] + lox, cy + litPoly[2][1] + loy);
        ctx.closePath();
        const l = tn.lit;
        ctx.fillStyle = 'rgb(' + Math.min(255, Math.round(l[0] + lift * 12)) + ',' + Math.min(255, Math.round(l[1] + lift * 12)) + ',' + Math.min(255, Math.round(l[2] + lift * 10)) + ')';
        ctx.fill();

        /* ridge line */
        ctx.beginPath();
        ctx.moveTo(cx + p.ix + lox, cy + p.iy + loy);
        ctx.lineTo(cx + p.tx + lox, cy + p.ty + loy);
        ctx.strokeStyle = tn.edge;
        ctx.lineWidth = 1;
        ctx.stroke();

        globalIndex += 1;
      }
    }
    liftIndex = nearestD < R * 0.42 ? nearest : -1;

    /* center pin */
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(3, R * 0.035), 0, Math.PI * 2);
    ctx.fillStyle = '#A3E635';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(7, R * 0.08), 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(163,230,53,.3)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function paintRead() {
    readEl.textContent = TOTAL + ' PETALS · TURN ' + (turns % 24) * 15 + '° · ' + (litRight ? 'LIT RIGHT' : 'LIT LEFT');
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    turnAngle += (turns * (Math.PI / 12) - turnAngle) * Math.min(1, dt * 5);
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
    pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (reduce) { draw(clock); paintRead(); } else start();
  }
  function onLeave() { pointer = null; }
  function onTurn() {
    turns += 1;
    if (reduce) { turnAngle = turns * (Math.PI / 12); draw(clock); paintRead(); } else start();
  }
  function onLit() {
    litRight = !litRight;
    litBtn.setAttribute('aria-pressed', litRight ? 'true' : 'false');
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
  turnBtn.addEventListener('click', onTurn);
  litBtn.addEventListener('click', onLit);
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
    turnBtn.removeEventListener('click', onTurn);
    litBtn.removeEventListener('click', onLit);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-prf',
  componentName: 'PaperRosetteFold'
});

export const mount = component.mount;
export const code = component.code;
export default component;

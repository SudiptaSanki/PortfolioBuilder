import { define } from '../_kit.js';

/* 02 — Glass drops lens
   Rain beads sitting on dark glass, each one acting as a tiny lens: the
   background is refracted, inverted and magnified inside the drop, with a
   crisp rim and a specular glint. Beads drift down slowly, swell near the
   pointer, and new beads can be placed with a tap. */

export const meta = {
  slug: 'glass-drops-lens',
  name: 'Glass drops lens',
  group: 'Glass & Elastic Backdrops',
  blurb: 'Liquid raindrop beads on dark glass, each a real little lens that refracts, inverts and magnifies the aurora behind it. Beads drift slowly downward, swell under the pointer, and a tap places a fresh bead.',
  hint: 'move the pointer to swell nearby beads · click the glass to place a bead'
};

const html = `
<div class="fx-gld__inner" data-root>
  <canvas class="fx-gld__canvas" data-canvas aria-label="Raindrop lenses refracting light on dark glass"></canvas>
  <div class="fx-gld__sheen" aria-hidden="true"></div>

  <div class="fx-gld__hud">
    <span class="fx-gld__tag"><i aria-hidden="true"></i>GLASS DROPS · LENS</span>
    <span class="fx-gld__read" data-read>00 BEADS · 1.00×</span>
  </div>

  <div class="fx-gld__controls" role="group" aria-label="Drop controls">
    <button class="fx-gld__btn" type="button" data-add>Place bead</button>
    <button class="fx-gld__btn" type="button" data-drift aria-pressed="false">Still</button>
  </div>

  <p class="fx-gld__hint">EACH BEAD INVERTS THE HORIZON · POINTER SWELLS THE GLASS AROUND IT</p>
</div>
`;

const css = `
.fx-gld{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-gld,.fx-gld *,.fx-gld *::before,.fx-gld *::after{box-sizing:border-box}
.fx-gld__inner{position:absolute;inset:0;overflow:hidden}
.fx-gld__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:crosshair}
.fx-gld__sheen{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 90% at 50% 0%,rgba(244,244,241,.06),transparent 46%),radial-gradient(110% 100% at 50% 50%,transparent 60%,rgba(3,4,7,.68) 100%)}
.fx-gld__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-gld__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.32);background:rgba(8,9,12,.6);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-gld__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-gld__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-gld__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:8px}
.fx-gld__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.72);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-gld__btn:active{transform:scale(.95)}
.fx-gld__btn[aria-pressed="true"]{background:#22D3EE;border-color:transparent;color:#06171C;box-shadow:0 8px 22px rgba(34,211,238,.24)}
.fx-gld__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-gld__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.55);background:rgba(20,30,38,.86);color:#F4F4F1}
  .fx-gld__btn[aria-pressed="true"]:hover{background:#67E8F9;color:#06171C}
}
.fx-gld__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:420px){
  .fx-gld__hint,.fx-gld__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-gld__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-gld__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-gld__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Raindrop lenses refracting light on dark glass"></canvas>
  <div class="fx-gld__sheen pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-gld__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-gld__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>GLASS DROPS · LENS</span>
    <span class="fx-gld__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>00 BEADS · 1.00×</span>
  </div>

  <div class="fx-gld__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-2" role="group" aria-label="Drop controls">
    <button class="fx-gld__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-add>Place bead</button>
    <button class="fx-gld__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-drift aria-pressed="false">Still</button>
  </div>

  <p class="fx-gld__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">EACH BEAD INVERTS THE HORIZON · POINTER SWELLS THE GLASS AROUND IT</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const addBtn = root.querySelector('[data-add]');
  const driftBtn = root.querySelector('[data-drift]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  let W = 1, H = 1, dpr = 1;
  let beads = [], still = false, visible = true;
  let clock = 2.2, raf = 0, last = 0, alive = true;
  let pointer = { x: -999, y: -999, on: false };
  const MAX = 42;

  function seeded(n) {
    let s = n;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function makeBead(rnd, atTop) {
    const r = 7 + rnd() * 15;
    return {
      x: r + rnd() * Math.max(1, W - r * 2),
      y: atTop ? -r - rnd() * H * 0.4 : rnd() * H,
      r: r,
      v: 5 + rnd() * 13,
      ph: rnd() * Math.PI * 2,
      wob: 0.5 + rnd() * 1.3
    };
  }

  function seed() {
    const rnd = seeded(7919 + Math.round(W));
    beads = [];
    for (let i = 0; i < 26; i += 1) beads.push(makeBead(rnd, false));
  }

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!beads.length) seed();
    draw(clock);
  }

  function drawBackground(t) {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0A111B');
    bg.addColorStop(0.5, '#070B12');
    bg.addColorStop(1, '#05060A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.globalCompositeOperation = 'lighter';
    const blobs = [
      { x: W * 0.28 + Math.sin(t * 0.24) * W * 0.06, y: H * 0.36, r: Math.max(W, H) * 0.36, c: '34,211,238' },
      { x: W * 0.74 + Math.cos(t * 0.2) * W * 0.05, y: H * 0.6, r: Math.max(W, H) * 0.32, c: '245,158,11' },
      { x: W * 0.5, y: H * 0.16, r: Math.max(W, H) * 0.28, c: '125,211,252' }
    ];
    blobs.forEach(function (b, i) {
      const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      g.addColorStop(0, 'rgba(' + b.c + ',' + (i === 1 ? '0.3' : '0.34') + ')');
      g.addColorStop(0.55, 'rgba(' + b.c + ',0.08)');
      g.addColorStop(1, 'rgba(' + b.c + ',0)');
      ctx.fillStyle = g;
      ctx.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
    });

    /* horizon band that the lenses refract and invert */
    const horiz = ctx.createLinearGradient(0, H * 0.52, 0, H * 0.64);
    horiz.addColorStop(0, 'rgba(244,244,241,0)');
    horiz.addColorStop(0.5, 'rgba(244,244,241,.22)');
    horiz.addColorStop(1, 'rgba(244,244,241,0)');
    ctx.fillStyle = horiz;
    ctx.fillRect(0, H * 0.52, W, H * 0.12);

    for (let i = 0; i < 24; i += 1) {
      const bx = ((i * 173) % 100) / 100 * W + Math.sin(t * 0.3 + i) * 8;
      const by = ((i * 271) % 100) / 100 * H;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(245,158,11,.2)' : 'rgba(34,211,238,.18)';
      ctx.beginPath();
      ctx.arc(bx, by, 2 + (i % 4), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawBead(b, t) {
    const swell = pointer.on ? Math.max(0, 1 - Math.hypot(pointer.x - b.x, pointer.y - b.y) / 110) : 0;
    const R = b.r * (1 + swell * 0.34);
    const wob = Math.sin(t * b.wob + b.ph) * 2.2;

    ctx.save();
    ctx.translate(b.x + wob, b.y);

    /* shadow on the glass */
    ctx.fillStyle = 'rgba(0,0,0,.5)';
    ctx.beginPath();
    ctx.ellipse(2.5, 4, R * 1.02, R * 0.96, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.clip();

    /* inverted, magnified refraction */
    const lens = ctx.createRadialGradient(-R * 0.26, -R * 0.3, R * 0.05, 0, 0, R * 1.08);
    lens.addColorStop(0, 'rgba(165,243,252,.92)');
    lens.addColorStop(0.28, 'rgba(34,211,238,.6)');
    lens.addColorStop(0.55, 'rgba(16,42,56,.9)');
    lens.addColorStop(0.72, 'rgba(245,158,11,.78)');
    lens.addColorStop(0.9, 'rgba(40,24,6,.95)');
    lens.addColorStop(1, 'rgba(6,8,12,1)');
    ctx.fillStyle = lens;
    ctx.fillRect(-R, -R, R * 2, R * 2);

    /* flipped horizon arc inside the drop */
    ctx.globalCompositeOperation = 'lighter';
    const arc = ctx.createLinearGradient(0, -R * 0.2, 0, R * 0.72);
    arc.addColorStop(0, 'rgba(244,244,241,0)');
    arc.addColorStop(0.5, 'rgba(244,244,241,.7)');
    arc.addColorStop(1, 'rgba(244,244,241,0)');
    ctx.strokeStyle = arc;
    ctx.lineWidth = Math.max(2, R * 0.16);
    ctx.beginPath();
    ctx.arc(0, R * 1.02, R * 0.86, Math.PI * 1.16, Math.PI * 1.84);
    ctx.stroke();

    /* caustic crescent leaf at the bottom of the drop */
    ctx.strokeStyle = 'rgba(245,158,11,.55)';
    ctx.lineWidth = Math.max(1.5, R * 0.09);
    ctx.beginPath();
    ctx.arc(0, -R * 0.12, R * 0.6, Math.PI * 0.18, Math.PI * 0.82);
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';

    /* inner rim shade */
    const rim = ctx.createRadialGradient(0, 0, R * 0.62, 0, 0, R);
    rim.addColorStop(0, 'rgba(0,0,0,0)');
    rim.addColorStop(0.82, 'rgba(0,0,0,.28)');
    rim.addColorStop(1, 'rgba(0,0,0,.72)');
    ctx.fillStyle = rim;
    ctx.fillRect(-R, -R, R * 2, R * 2);
    ctx.restore();

    /* bright rim specular on the upper-left */
    ctx.save();
    ctx.translate(b.x + wob, b.y);
    ctx.lineWidth = Math.max(1, R * 0.09);
    ctx.strokeStyle = 'rgba(244,244,241,.82)';
    ctx.beginPath();
    ctx.arc(0, 0, R - 0.8, Math.PI * 1.06, Math.PI * 1.5);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(34,211,238,.5)';
    ctx.beginPath();
    ctx.arc(0, 0, R - 0.8, Math.PI * 0.12, Math.PI * 0.44);
    ctx.stroke();
    const glint = ctx.createRadialGradient(-R * 0.34, -R * 0.38, 0, -R * 0.34, -R * 0.38, R * 0.42);
    glint.addColorStop(0, 'rgba(255,255,255,.94)');
    glint.addColorStop(0.4, 'rgba(255,255,255,.32)');
    glint.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glint;
    ctx.beginPath();
    ctx.ellipse(-R * 0.32, -R * 0.36, R * 0.36, R * 0.24, -0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function draw(t) {
    drawBackground(t);
    beads.forEach(function (b) { drawBead(b, t); });
  }

  function paintRead() {
    const near = pointer.on ? beads.reduce(function (max, b) {
      return Math.max(max, 1 - Math.hypot(pointer.x - b.x, pointer.y - b.y) / 110);
    }, 0) : 0;
    readEl.textContent = String(beads.length).padStart(2, '0') + ' BEADS · ' + (1 + Math.max(0, near) * 0.34).toFixed(2) + '×';
  }

  function step(dt, t) {
    if (still) return;
    beads.forEach(function (b) {
      b.y += b.v * dt;
      b.x += Math.sin(t * b.wob + b.ph) * 4 * dt;
      if (b.y - b.r > H + 10) {
        b.y = -b.r - 8;
        b.x = b.r + ((b.x * 7.13 + t * 37) % Math.max(1, W - b.r * 2));
        b.v = 5 + ((b.v * 3.7) % 13);
      }
      if (b.x < b.r) b.x = b.r;
      if (b.x > W - b.r) b.x = W - b.r;
    });
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    step(dt, clock);
    draw(clock);
    paintRead();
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

  function addAt(x, y) {
    if (beads.length >= MAX) beads.shift();
    beads.push({ x: x, y: y, r: 10 + Math.random() * 8, v: 7 + Math.random() * 9, ph: Math.random() * 6.28, wob: 0.9 + Math.random() });
    draw(clock);
    paintRead();
  }

  function onPointerMove(e) {
    const rect = root.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.on = true;
    if (reduce) { draw(clock); paintRead(); }
  }
  function onPointerLeave() { pointer.on = false; if (reduce) draw(clock); }
  function onCanvasClick(e) {
    const rect = canvas.getBoundingClientRect();
    addAt(e.clientX - rect.left, e.clientY - rect.top);
  }
  function onAdd() {
    addAt(W * (0.32 + Math.random() * 0.36), H * (0.3 + Math.random() * 0.3));
  }
  function onDrift() {
    still = !still;
    driftBtn.setAttribute('aria-pressed', still ? 'true' : 'false');
    driftBtn.textContent = still ? 'Drift' : 'Still';
    if (!still) start();
  }

  root.addEventListener('pointermove', onPointerMove);
  root.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('click', onCanvasClick);
  addBtn.addEventListener('click', onAdd);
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
  paintRead();
  if (!reduce) start();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onPointerMove);
    root.removeEventListener('pointerleave', onPointerLeave);
    canvas.removeEventListener('click', onCanvasClick);
    addBtn.removeEventListener('click', onAdd);
    driftBtn.removeEventListener('click', onDrift);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gld',
  componentName: 'GlassDropsLens'
});

export const mount = component.mount;
export const code = component.code;
export default component;

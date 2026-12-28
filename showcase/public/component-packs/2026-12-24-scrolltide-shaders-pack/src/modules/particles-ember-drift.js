import { define } from '../_kit.js';

/* 10 — Particles ember drift
   Glowing embers lifting off a dark floor on a curling wind. Each ember
   is a soft additive sprite with its own buoyancy, flicker and life;
   pointer proximity nudges them aside, Gust adds a wind pulse and Burst
   throws a fresh shower from the base. */

export const meta = {
  slug: 'particles-ember-drift',
  name: 'Particles ember drift',
  group: 'ASCII, Paper, Pixel & Light',
  blurb: 'Glowing embers drifting upward on a gentle wind curl. Each spark has its own buoyancy, flicker and lifespan — warm amber for most, cool cyan for every fourth — drawn as soft additive sprites. Pointer repels nearby sparks, Gust pushes a wind pulse and Burst throws a fresh shower.',
  hint: 'move the pointer to part the embers · Gust pushes wind · Burst throws fresh sparks'
};

const html = `
<div class="fx-ped__inner" data-root>
  <canvas class="fx-ped__canvas" data-canvas aria-label="Glowing embers drifting upward on a curling wind"></canvas>
  <div class="fx-ped__vignette" aria-hidden="true"></div>

  <div class="fx-ped__hud">
    <span class="fx-ped__tag"><i aria-hidden="true"></i>PARTICLES · EMBER DRIFT</span>
    <span class="fx-ped__read" data-read>ACTIVE 000 · WIND +0.00</span>
  </div>

  <div class="fx-ped__controls" role="group" aria-label="Ember controls">
    <button class="fx-ped__btn" type="button" data-gust>Gust</button>
    <button class="fx-ped__btn" type="button" data-burst>Burst</button>
  </div>

  <p class="fx-ped__hint">ADDITIVE SPRITES · WIND = SIN(Y·0.012 + T) · POINTER PARTS THE SPARKS</p>
</div>
`;

const css = `
.fx-ped{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ped,.fx-ped *,.fx-ped *::before,.fx-ped *::after{box-sizing:border-box}
.fx-ped__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(100% 70% at 50% 100%,#1B1206 0%,#0B0908 42%,#060608 100%)}
.fx-ped__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-ped__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(110% 100% at 50% 44%,transparent 52%,rgba(3,3,5,.76) 100%),linear-gradient(180deg,rgba(3,3,5,.34),transparent 20%,transparent 80%,rgba(3,3,5,.4))}
.fx-ped__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-ped__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(245,158,11,.36);background:rgba(8,9,12,.62);color:#F59E0B;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-ped__tag i{width:5px;height:5px;border-radius:50%;background:#F59E0B;box-shadow:0 0 9px #F59E0B}
.fx-ped__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#C4B8A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-ped__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:8px}
.fx-ped__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(16,13,10,.78);color:#F2E9DC;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-ped__btn:active{transform:scale(.95)}
.fx-ped__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-ped__btn:hover{transform:translateY(-2px);border-color:rgba(245,158,11,.65);background:rgba(46,30,10,.92);color:#FFF3DC}
  .fx-ped__btn:active:hover{transform:scale(.95)}
}
.fx-ped__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(196,184,166,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-ped__hint,.fx-ped__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-ped__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ped__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-ped__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Glowing embers drifting upward on a curling wind"></canvas>
  <div class="fx-ped__vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-ped__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-ped__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>PARTICLES · EMBER DRIFT</span>
    <span class="fx-ped__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>ACTIVE 000 · WIND +0.00</span>
  </div>

  <div class="fx-ped__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-2" role="group" aria-label="Ember controls">
    <button class="fx-ped__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-gust>Gust</button>
    <button class="fx-ped__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-burst>Burst</button>
  </div>

  <p class="fx-ped__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">ADDITIVE SPRITES · WIND = SIN(Y·0.012 + T) · POINTER PARTS THE SPARKS</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const gustBtn = root.querySelector('[data-gust]');
  const burstBtn = root.querySelector('[data-burst]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const MAX = 170;
  const BASE = 86;
  let W = 1, H = 1, dpr = 1;
  let embers = [], visible = true;
  let wind = 0, gustTimer = 0;
  let clock = 1.4, raf = 0, last = 0, alive = true, frames = 0;
  let pointer = { x: -999, y: -999, on: false };

  /* soft ember sprites, pre-rendered once */
  function makeSprite(rgb) {
    const c = document.createElement('canvas');
    c.width = 48; c.height = 48;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(24, 24, 0, 24, 24, 24);
    grad.addColorStop(0, 'rgba(255,247,222,1)');
    grad.addColorStop(0.18, 'rgba(' + rgb + ',0.95)');
    grad.addColorStop(0.46, 'rgba(' + rgb + ',0.36)');
    grad.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 48, 48);
    return c;
  }
  const WARM = makeSprite('245,158,11');
  const COOL = makeSprite('34,211,238');

  function spawn(atY) {
    const cool = Math.random() < 0.24;
    return {
      x: Math.random() * W,
      y: atY === undefined ? H + 8 + Math.random() * 30 : atY,
      vy: -(18 + Math.random() * 52),
      vx: (Math.random() - 0.5) * 16,
      size: 0.35 + Math.random() * 1.15,
      life: 0,
      max: 2.6 + Math.random() * 4.4,
      seed: Math.random() * 6.28,
      cool: cool,
      fl: 0.6 + Math.random() * 1.8
    };
  }

  function seed() {
    embers = [];
    for (let i = 0; i < BASE; i += 1) {
      const e = spawn(H * (0.1 + Math.random() * 1.05));
      e.life = Math.random() * e.max;
      embers.push(e);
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
    if (!embers.length) seed();
    draw();
  }

  function step(dt, t) {
    wind += (gustTimer - wind) * Math.min(1, dt * 2.4);
    gustTimer *= Math.pow(0.25, dt);

    for (let i = 0; i < embers.length; i += 1) {
      const e = embers[i];
      e.life += dt;
      const curl = Math.sin(e.y * 0.012 + t * 0.85) * 20 + Math.sin(e.x * 0.011 - t * 0.5) * 10;
      e.x += (e.vx + curl + wind * 90) * dt;
      e.y += e.vy * dt;
      e.vy -= 6 * dt;
      e.x += Math.sin(t * e.fl + e.seed) * 6 * dt;
      if (pointer.on) {
        const dx = e.x - pointer.x, dy = e.y - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < 110 && d > 0.01) {
          const f = (1 - d / 110) * 130;
          e.x += (dx / d) * f * dt;
          e.y += (dy / d) * f * dt;
        }
      }
      if (e.life > e.max || e.y < -24 || e.x < -40 || e.x > W + 40) {
        embers[i] = spawn();
        if (embers.length > BASE && Math.random() < 0.35) { embers.splice(i, 1); i -= 1; }
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const t = clock;

    /* low warm bed */
    const bed = ctx.createLinearGradient(0, H * 0.62, 0, H);
    bed.addColorStop(0, 'rgba(245,158,11,0)');
    bed.addColorStop(1, 'rgba(245,158,11,.16)');
    ctx.fillStyle = bed;
    ctx.fillRect(0, H * 0.62, W, H * 0.38);

    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < embers.length; i += 1) {
      const e = embers[i];
      const p = e.life / e.max;
      const fade = p < 0.12 ? p / 0.12 : (p > 0.72 ? Math.max(0, (1 - p) / 0.28) : 1);
      const flicker = 0.72 + 0.28 * Math.sin(t * e.fl * 3 + e.seed);
      const a = Math.max(0, fade * flicker);
      if (a < 0.02) continue;
      const sz = (16 + (1 - p) * 20) * e.size * flicker;
      ctx.globalAlpha = Math.min(1, a);
      ctx.drawImage(e.cool ? COOL : WARM, e.x - sz / 2, e.y - sz / 2, sz, sz);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  function paintRead() {
    const shown = Math.abs(gustTimer) > Math.abs(wind) ? gustTimer : wind;
    readEl.textContent = 'ACTIVE ' + String(embers.length).padStart(3, '0') + ' · WIND ' + (shown >= 0 ? '+' : '') + shown.toFixed(2);
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    step(dt, clock);
    draw();
    frames += 1;
    if (frames % 10 === 0) paintRead();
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
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.on = true;
    if (reduce) draw();
  }
  function onLeave() { pointer.on = false; }
  function onGust() {
    gustTimer = Math.random() > 0.5 ? 1 : -1;
    if (reduce) { wind = gustTimer; draw(); }
    paintRead();
  }
  function onBurst() {
    const add = Math.min(36, MAX - embers.length);
    for (let i = 0; i < add; i += 1) {
      const e = spawn();
      e.life = Math.random() * e.max * 0.4;
      embers.push(e);
    }
    if (reduce) { draw(); paintRead(); }
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  gustBtn.addEventListener('click', onGust);
  burstBtn.addEventListener('click', onBurst);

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
    for (let i = 0; i < 90; i += 1) step(0.03, clock + i * 0.03);
    draw();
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
    gustBtn.removeEventListener('click', onGust);
    burstBtn.removeEventListener('click', onBurst);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ped',
  componentName: 'ParticlesEmberDrift'
});

export const mount = component.mount;
export const code = component.code;
export default component;

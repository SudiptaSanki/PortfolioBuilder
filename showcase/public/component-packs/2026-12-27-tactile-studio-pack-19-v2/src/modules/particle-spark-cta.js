import { define } from '../_kit.js';

/* 19 — Particle spark call to action
   A brass call-to-action button that throws a real canvas spark burst from its
   centre on every press. Twenty-eight particles fly out with drag, gravity and
   fading trails in brass, mint and paper-white; the rAF loop stops the moment
   the last spark dies. Reduced motion swaps the burst for a ring pulse. */

export const meta = {
  slug: 'particle-spark-cta',
  name: 'Particle spark call to action',
  group: 'Kinetic Feedback & Micro-Physics',
  use: 'Submit / publish confirmation',
  pairing: 'A single primary CTA that confirms with a brief particle burst — publish, submit or send actions that deserve a visible finish (ring pulse under reduced motion).',
  blurb: 'A brass call-to-action button that throws a real canvas spark burst from its centre on every press. Twenty-eight particles fly out with drag, gravity and fading trails in brass, mint and paper-white — the loop stops the moment the last spark dies.',
  hint: 'press Send the spark · press again for a second burst',
  keyboard: 'Native button: Tab then Space / Enter. Root[data-bursts] counts presses; the rAF loop stops when the last spark dies and pauses off-screen.',
  recipe: 'Replace the button label and add your own click handler — the burst listens to the same click. COLORS in setup() controls the spark palette; reduced motion swaps the burst for a ring pulse.'
};

const html = `
<div class="fx-tssp__inner" data-root>
  <canvas class="fx-tssp__canvas" data-canvas role="img" aria-label="Spark particle bursts"></canvas>
  <div class="fx-tssp__stage">
    <span class="fx-tssp__ring" data-ring aria-hidden="true"></span>
    <button class="fx-tssp__cta" type="button" data-ignite><i aria-hidden="true"></i>Send the spark</button>
    <span class="fx-tssp__sub">28 sparks per press · canvas burst, zero dependencies</span>
  </div>
  <p class="fx-tssp__read" data-read aria-live="polite">Burst 0 · 0 sparks</p>
</div>
`;

const css = `
.fx-tssp{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tssp,.fx-tssp *,.fx-tssp *::before,.fx-tssp *::after{box-sizing:border-box}
.fx-tssp__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;background:radial-gradient(86% 82% at 50% 42%,#1F262E 0%,#13171C 60%,#0B0E12 100%)}
.fx-tssp__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:3}
.fx-tssp__stage{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:14px}
.fx-tssp__ring{position:absolute;left:50%;top:50px;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;border:2px solid #F4A261;opacity:0;pointer-events:none}
.fx-tssp__ring.is-pulse{animation:fx-tssp-ring .55s cubic-bezier(.2,.9,.3,1) both}
@keyframes fx-tssp-ring{0%{opacity:.9;transform:scale(.5)}100%{opacity:0;transform:scale(4.2)}}
.fx-tssp__cta{appearance:none;position:relative;min-height:56px;padding:0 30px 0 26px;display:inline-flex;align-items:center;gap:10px;border-radius:999px;border:1px solid rgba(255,236,214,.5);background:linear-gradient(150deg,#FFE6C8 0%,#F4A261 42%,#C07437 78%,#8A4E22 100%);color:#2A1608;font-family:inherit;font-size:15px;font-weight:700;letter-spacing:-.015em;cursor:pointer;touch-action:manipulation;outline:none;box-shadow:0 16px 30px rgba(244,162,97,.28),0 4px 0 #6E3A16,inset 0 1px 0 rgba(255,248,236,.7);transition:transform .28s cubic-bezier(.2,1.5,.4,1),box-shadow .28s,filter .22s}
.fx-tssp__cta i{display:block;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 38% 34%,#FFF6E6,#FF8E4D 58%,#B4471C);box-shadow:0 0 0 3px rgba(42,22,8,.24),0 0 14px rgba(255,150,90,.8)}
.fx-tssp__cta:focus-visible{outline:2px solid #2DD4BF;outline-offset:5px}
.fx-tssp__cta:active{transform:translateY(4px) scale(.97);box-shadow:0 6px 12px rgba(244,162,97,.28),0 1px 0 #6E3A16,inset 0 1px 0 rgba(255,248,236,.6)}
@media (hover:hover){
  .fx-tssp__cta:hover{transform:translateY(-2px);filter:brightness(1.06);box-shadow:0 22px 38px rgba(244,162,97,.4),0 6px 0 #6E3A16,inset 0 1px 0 rgba(255,248,236,.75)}
  .fx-tssp__cta:hover i{transform:scale(1.18)}
}
.fx-tssp__sub{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.02em;color:rgba(196,207,216,.6);text-align:center}
.fx-tssp__read{position:relative;z-index:4;margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;text-align:center}
@container (max-width:390px){
  .fx-tssp__inner{padding:12px;gap:8px}
  .fx-tssp__cta{min-height:52px;padding:0 22px 0 18px;font-size:13.5px}
  .fx-tssp__sub{font-size:6.5px;letter-spacing:.06em}
  .fx-tssp__read{font-size:7.5px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tssp__cta,.fx-tssp__cta i{transition:none !important}
  .fx-tssp__ring.is-pulse{animation:none;opacity:.5;transform:scale(2)}
}
`;

const twHtml = `
<div class="fx-tssp__inner absolute inset-0 flex flex-col items-center justify-center gap-2.5 p-4" data-root>
  <canvas class="fx-tssp__canvas pointer-events-none absolute inset-0 block h-full w-full" data-canvas role="img" aria-label="Spark particle bursts"></canvas>
  <div class="fx-tssp__stage relative z-[2] flex flex-col items-center gap-3.5">
    <span class="fx-tssp__ring pointer-events-none absolute left-1/2 top-[50px] rounded-full" data-ring aria-hidden="true"></span>
    <button class="fx-tssp__cta relative inline-flex min-h-14 cursor-pointer touch-manipulation items-center gap-2.5 rounded-full pb-0 pl-6 pr-7 pt-0 text-[15px] font-bold" type="button" data-ignite><i aria-hidden="true"></i>Send the spark</button>
    <span class="fx-tssp__sub text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]">28 sparks per press · canvas burst, zero dependencies</span>
  </div>
  <p class="fx-tssp__read relative z-[4] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Burst 0 · 0 sparks</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const btn = root.querySelector('[data-ignite]');
  const ring = root.querySelector('[data-ring]');
  const readEl = root.querySelector('[data-read]');
  const ctx = canvas.getContext('2d');
  const COLORS = ['#F4A261', '#FFD9A8', '#FF8E4D', '#2DD4BF', '#9BF3E7', '#E6EDF3'];
  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const isReduce = function () { return !!(mq && mq.matches); };
  let W = 1;
  let H = 1;
  let dpr = 1;
  let parts = [];
  let raf = 0;
  let last = 0;
  let alive = true;
  let visible = true;
  let bursts = 0;
  let total = 0;
  let ringTimer = 0;

  function measure() {
    const r = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, r.width);
    H = Math.max(60, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!parts.length) ctx.clearRect(0, 0, W, H);
  }
  function spawn(cx, cy) {
    const n = 28;
    bursts += 1;
    total += n;
    readEl.textContent = 'Burst ' + bursts + ' · ' + total + ' sparks';
    root.setAttribute('data-bursts', String(bursts));
    if (isReduce()) {
      ring.classList.remove('is-pulse');
      void ring.offsetWidth;
      ring.classList.add('is-pulse');
      if (ringTimer) window.clearTimeout(ringTimer);
      ringTimer = window.setTimeout(function () { ring.classList.remove('is-pulse'); }, 700);
      return;
    }
    for (let i = 0; i < n; i += 1) {
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.42;
      const sp = 2.2 + Math.random() * 5.4;
      parts.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 1.4,
        life: 1,
        decay: 0.016 + Math.random() * 0.02,
        r: 1.3 + Math.random() * 1.9,
        c: COLORS[i % COLORS.length]
      });
    }
    start();
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    let write = 0;
    for (let i = 0; i < parts.length; i += 1) {
      const p = parts[i];
      p.vx *= 0.982;
      p.vy = p.vy * 0.984 + 0.115;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) continue;
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.strokeStyle = p.c;
      ctx.lineWidth = Math.max(0.8, p.r * 0.7);
      ctx.beginPath();
      ctx.moveTo(p.x - p.vx * 2.6, p.y - p.vy * 2.6);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.4, p.r * p.life), 0, Math.PI * 2);
      ctx.fill();
      parts[write] = p;
      write += 1;
    }
    parts.length = write;
    ctx.globalAlpha = 1;
  }
  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    draw();
    if (parts.length && visible && !isReduce()) raf = window.requestAnimationFrame(loop);
    else if (!parts.length) ctx.clearRect(0, 0, W, H);
  }
  function start() {
    if (raf || isReduce() || !visible || !parts.length) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }
  function onIgnite() {
    const r = btn.getBoundingClientRect();
    const rootR = root.getBoundingClientRect();
    const cx = r.left - rootR.left + r.width / 2;
    const cy = r.top - rootR.top + r.height / 2;
    spawn(cx, cy);
  }

  btn.addEventListener('click', onIgnite);
  measure();
  let ro = null;
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(measure);
    ro.observe(root);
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
    io.observe(root);
  }

  return function () {
    alive = false;
    stop();
    if (ringTimer) window.clearTimeout(ringTimer);
    btn.removeEventListener('click', onIgnite);
    if (ro) ro.disconnect(); else window.removeEventListener('resize', measure);
    if (io) io.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tssp',
  componentName: 'ParticleSparkCta'
});

export const mount = component.mount;
export const code = component.code;
export default component;

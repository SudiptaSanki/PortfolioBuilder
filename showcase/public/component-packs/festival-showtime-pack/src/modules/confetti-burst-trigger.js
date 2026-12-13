import { define } from '../_kit.js';

/* 20 — Confetti burst trigger
   Canvas confetti that fires from the button or from a click anywhere in
   the stage. Particles carry gravity, drag, spin and a finite life. */

export const meta = {
  slug: 'confetti-burst-trigger',
  name: 'Confetti burst trigger',
  group: 'Interactive & Showtime',
  blurb: 'Canvas confetti bursts from the button or the pointer, with gravity, drag, spin and a fixed particle life.',
  hint: 'press throw, or click anywhere'
};

const html = `
<div class="fx-cf">
  <canvas class="fx-cf__canvas" data-canvas aria-hidden="true"></canvas>

  <div class="fx-cf__copy">
    <p class="fx-cf__kicker">LAST SONG · 23:30</p>
    <h2 class="fx-cf__title">That's a wrap.</h2>
    <p class="fx-cf__sub">Five nights, four thousand people, one last chorus.</p>
  </div>

  <button class="fx-cf__btn" type="button" data-throw>
    <span aria-hidden="true">✦</span> Throw confetti
  </button>

  <p class="fx-cf__count" data-count aria-live="polite"></p>
</div>
`;

const css = `
.fx-cf{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;cursor:crosshair}
.fx-cf *,.fx-cf *::before,.fx-cf *::after{box-sizing:border-box}
.fx-cf__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.fx-cf__copy{position:absolute;left:22px;top:50%;transform:translateY(-58%);pointer-events:none}
.fx-cf__kicker{margin:0 0 10px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.26em;color:#C8FF00}
.fx-cf__title{margin:0;font-size:36px;line-height:.92;letter-spacing:-.05em;font-weight:500}
.fx-cf__sub{margin:10px 0 0;max-width:220px;font-size:10.5px;line-height:1.55;color:#8492A2}
.fx-cf__btn{position:absolute;left:22px;bottom:22px;appearance:none;cursor:pointer;
  border:1px solid #EC4899;background:#EC4899;color:#20060F;border-radius:999px;padding:10px 16px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;font-weight:600;
  display:inline-flex;align-items:center;gap:7px;transition:transform .16s,filter .2s}
.fx-cf__btn:hover{filter:brightness(1.1)}
.fx-cf__btn:active{transform:translateY(1px)}
.fx-cf__btn:focus-visible{outline:2px solid #C8FF00;outline-offset:3px}
.fx-cf__count{position:absolute;right:18px;bottom:24px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.14em;color:#5B6878;pointer-events:none}
.fx-cf__count.is-on{color:#C8FF00}
`;

const twHtml = `
<div class="fx-cf relative h-full w-full cursor-crosshair overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <canvas class="pointer-events-none absolute inset-0 block h-full w-full" data-canvas aria-hidden="true"></canvas>

  <div class="pointer-events-none absolute left-[22px] top-1/2 -translate-y-[58%]">
    <p class="mb-2.5 mt-0 font-mono text-[7.5px] tracking-[0.26em] text-[#C8FF00]">LAST SONG · 23:30</p>
    <h2 class="m-0 text-[36px] font-medium leading-[0.92] tracking-[-0.05em]">That's a wrap.</h2>
    <p class="mb-0 mt-2.5 max-w-[220px] text-[10.5px] leading-relaxed text-[#8492A2]">Five nights, four thousand people, one last chorus.</p>
  </div>

  <button class="absolute bottom-[22px] left-[22px] inline-flex cursor-pointer appearance-none items-center gap-[7px] rounded-full border border-[#EC4899] bg-[#EC4899] px-4 py-2.5 font-mono text-[8px] font-semibold tracking-[0.1em] text-[#20060F] hover:brightness-110" type="button" data-throw>
    <span aria-hidden="true">✦</span> Throw confetti
  </button>

  <p class="pointer-events-none absolute bottom-6 right-[18px] m-0 font-mono text-[6.5px] tracking-[0.14em] text-[#5B6878]" data-count aria-live="polite"></p>
</div>
`;

const twCss = `
.fx-cf__count.is-on{color:#C8FF00}
.fx-cf__btn:focus-visible{outline:2px solid #C8FF00;outline-offset:3px}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const button = root.querySelector('[data-throw]');
  const countEl = root.querySelector('[data-count]');
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ac = new AbortController();
  const signal = ac.signal;
  const COLORS = ['#EC4899', '#C8FF00', '#8B6CFF', '#37E6D2', '#FFB347', '#FF6B6B', '#F2E9FF'];
  let particles = [];
  let raf = 0;
  let dpr = 1;
  let fired = 0;
  let countTimer = 0;

  function resize() {
    const box = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.round(box.width * dpr));
    canvas.height = Math.max(1, Math.round(box.height * dpr));
  }

  function burst(x, y, amount) {
    const total = reduce ? Math.round(amount * 0.35) : amount;
    for (let i = 0; i < total; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.4 + Math.random() * 7.2;
      particles.push({
        x: x * dpr,
        y: y * dpr,
        vx: Math.cos(angle) * speed * dpr,
        vy: Math.sin(angle) * speed * dpr - 2.4 * dpr,
        w: (3 + Math.random() * 5) * dpr,
        h: (6 + Math.random() * 8) * dpr,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.26,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 1,
        decay: 0.006 + Math.random() * 0.006
      });
    }
    if (particles.length > 900) particles = particles.slice(-900);
    if (!raf) raf = window.requestAnimationFrame(loop);
    fired += 1;
    countEl.textContent = 'BURST ' + String(fired).padStart(2, '0') + ' · ' + particles.length + ' PIECES';
    countEl.classList.add('is-on');
    window.clearTimeout(countTimer);
    countTimer = window.setTimeout(() => countEl.classList.remove('is-on'), 1600);
  }

  function loop() {
    if (!ctx) { raf = 0; return; }
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.vy += 0.16 * dpr;
      p.vx *= 0.992;
      p.vy *= 0.994;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.spin;
      p.life -= p.decay;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    particles = particles.filter((p) => p.life > 0 && p.y < h + 40 * dpr);
    if (particles.length) {
      raf = window.requestAnimationFrame(loop);
    } else {
      raf = 0;
      ctx.clearRect(0, 0, w, h);
    }
  }

  button.addEventListener('click', (event) => {
    event.stopPropagation();
    const box = canvas.getBoundingClientRect();
    const btn = button.getBoundingClientRect();
    burst(btn.left - box.left + btn.width / 2, btn.top - box.top, 90);
  }, { signal });

  root.addEventListener('pointerdown', (event) => {
    if (event.target.closest('[data-throw]')) return;
    const box = canvas.getBoundingClientRect();
    burst(event.clientX - box.left, event.clientY - box.top, 70);
  }, { signal });

  if (window.ResizeObserver) {
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  }
  window.setTimeout(resize, 20);

  return () => {
    ac.abort();
    if (raf) window.cancelAnimationFrame(raf);
    window.clearTimeout(countTimer);
    particles = [];
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cf',
  componentName: 'ConfettiBurstTrigger'
});

export const mount = component.mount;
export const code = component.code;
export default component;

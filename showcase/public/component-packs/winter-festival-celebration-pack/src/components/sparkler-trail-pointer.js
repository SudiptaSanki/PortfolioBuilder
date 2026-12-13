import { define } from '../_kit.js';

/* 21 — Sparkler trail pointer
   Hold and draw: a sparkler wire spits embers that arc, cool and go out. The
   burn timer runs while you hold and the spark count is live. */

export const meta = {
  slug: 'sparkler-trail-pointer',
  name: 'Sparkler trail pointer',
  group: 'Festival Lanterns & Cultural Lights',
  blurb: 'Press and drag to hold a sparkler: embers spray from the tip, arc under gravity and cool from white to ash. The burn clock and spark count run while the wire is lit.',
  hint: 'press and draw'
};

const html = `
<span class="wf-spl__ground" aria-hidden="true"></span>
<canvas class="wf-spl__canvas" data-canvas aria-label="Sparkler trail — press and draw"></canvas>
<p class="wf-spl__prompt" data-prompt>PRESS AND DRAW</p>
<div class="wf-spl__hud">
  <span>SPARKLER / TRAIL 21</span>
  <span class="wf-spl__read" data-read>BURN 00:00 · 00 SPARKS</span>
</div>
<p class="wf-spl__title">A little<br /><em>fire.</em></p>
<div class="wf-spl__foot">
  <button type="button" class="wf-spl__btn" data-clear>Clear</button>
  <span class="wf-spl__note">IRON WIRE · 1,200°C AT THE TIP</span>
</div>
`;

const css = `
.wf-spl{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F6F0E2;
  background:radial-gradient(120% 110% at 50% 110%,#221812 0%,#100D0C 46%,#060606 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;cursor:crosshair;touch-action:none}
.wf-spl *,.wf-spl *::before,.wf-spl *::after{box-sizing:border-box}
.wf-spl__ground{position:absolute;left:-2%;right:-2%;bottom:0;height:18%;
  background:linear-gradient(180deg,rgba(90,60,36,.14),rgba(8,6,5,.8) 60%,#080605)}
.wf-spl__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.wf-spl__prompt{position:absolute;left:50%;top:50%;margin:0;transform:translate(-50%,-50%);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.26em;color:#6E6155;
  pointer-events:none;transition:opacity .4s}
.wf-spl.is-burning .wf-spl__prompt{opacity:0}
.wf-spl__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#7C6C5C;pointer-events:none}
.wf-spl__read{color:#FFC488;font-variant-numeric:tabular-nums}
.wf-spl__title{position:absolute;left:22px;bottom:52px;margin:0;font-size:clamp(23px,3.7vw,31px);font-weight:500;
  line-height:.95;letter-spacing:-.045em;pointer-events:none}
.wf-spl__title em{font-style:normal;font-weight:300;color:#FFB776}
.wf-spl__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;
  justify-content:space-between;gap:12px}
.wf-spl__btn{appearance:none;cursor:pointer;min-height:28px;padding:5px 10px;border:1px solid rgba(255,183,118,.36);
  background:rgba(10,8,7,.6);color:#FFC488;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.14em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-spl__btn:hover{background:#FFC488;color:#1D1108}
.wf-spl__btn:focus-visible{outline:1px solid #FFC488;outline-offset:2px}
.wf-spl__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.13em;color:#6E6155}
@media (max-width:480px){.wf-spl__note{display:none}.wf-spl__title{bottom:50px;font-size:22px}}
`;

const twHtml = `
<div class="wf-spl relative h-full min-h-[300px] w-full touch-none cursor-crosshair overflow-hidden bg-[#070605] font-sans text-[#F6F0E2]">
  <span class="pointer-events-none absolute inset-x-[-2%] bottom-0 h-[18%] bg-[linear-gradient(180deg,rgba(90,60,36,0.14),rgba(8,6,5,0.8)_60%,#080605)]" aria-hidden="true"></span>
  <canvas class="absolute inset-0 block h-full w-full touch-none" data-canvas aria-label="Sparkler trail — press and draw"></canvas>
  <p class="pointer-events-none absolute left-1/2 top-1/2 m-0 -translate-x-1/2 -translate-y-1/2 font-mono text-[8px] tracking-[0.26em] text-[#6E6155] transition-opacity" data-prompt>PRESS AND DRAW</p>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#7C6C5C]">
    <span>SPARKLER / TRAIL 21</span><span class="tabular-nums text-[#FFC488]" data-read>BURN 00:00 · 00 SPARKS</span>
  </div>
  <p class="pointer-events-none absolute bottom-[52px] left-[22px] m-0 text-[clamp(23px,3.7vw,31px)] font-medium leading-[0.95] tracking-[-0.045em]">A little<br /><em class="font-light not-italic text-[#FFB776]">fire.</em></p>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center justify-between gap-3">
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(255,183,118,0.36)] bg-[rgba(10,8,7,0.6)] px-2.5 py-[5px] font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#FFC488]" data-clear>Clear</button>
    <span class="hidden font-mono text-[7px] tracking-[0.13em] text-[#6E6155] sm:inline">IRON WIRE · 1,200°C AT THE TIP</span>
  </div>
</div>
`;

const twCss = `
.wf-spl.is-burning [data-prompt]{opacity:0}
.wf-spl__btn{transition:background .25s,color .25s}
.wf-spl__btn:hover{background:#FFC488;color:#1D1108}
.wf-spl__btn:focus-visible{outline:1px solid #FFC488;outline-offset:2px}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const clear = root.querySelector('[data-clear]');
  if (!canvas || !canvas.getContext) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  let width = 0;
  let height = 0;
  let raf = 0;
  let burning = false;
  let started = 0;
  let clock = 0;
  let sparks = [];
  let tip = null;

  const resize = () => {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const seconds = () => {
    const total = Math.max(0, Math.round((performance.now() - started) / 1000));
    return burning ? total : clock;
  };

  const paintRead = () => {
    const s = seconds();
    if (read) {
      read.textContent = 'BURN ' + String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') + ' · ' + String(sparks.length).padStart(2, '0') + ' SPARKS';
    }
    root.dataset.sparks = String(sparks.length);
  };

  const spit = (x, y, count) => {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.8 + Math.random() * 3.4;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        life: 1,
        decay: 0.016 + Math.random() * 0.03,
        size: 0.7 + Math.random() * 1.5,
        hot: Math.random() > 0.45
      });
    }
    if (sparks.length > 380) sparks.splice(0, sparks.length - 380);
  };

  const frame = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';
    if (burning && tip) {
      const radius = 26;
      const glow = ctx.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, radius);
      glow.addColorStop(0, 'rgba(255,244,214,.85)');
      glow.addColorStop(0.35, 'rgba(255,196,120,.4)');
      glow.addColorStop(1, 'rgba(255,150,60,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.055;
      s.vx *= 0.985;
      s.vy *= 0.985;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.life > 0.6 ? (s.hot ? '#FFF6D6' : '#FFC06A') : s.life > 0.25 ? '#E07B34' : '#7A4322';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size * (0.5 + s.life * 0.7), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    if (sparks.length % 5 === 0) paintRead();
    raf = requestAnimationFrame(frame);
  };

  const local = (event) => {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  canvas.addEventListener('pointerdown', (event) => {
    burning = true;
    started = performance.now();
    tip = local(event);
    root.classList.add('is-burning');
    try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    spit(tip.x, tip.y, 14);
    paintRead();
  }, { signal: ac.signal });

  canvas.addEventListener('pointermove', (event) => {
    if (!burning) return;
    const p = local(event);
    tip = p;
    spit(p.x, p.y, 3);
    paintRead();
  }, { signal: ac.signal });

  const stop = () => {
    if (!burning) return;
    burning = false;
    clock = seconds();
    tip = null;
    started = performance.now() - clock * 1000;
    root.classList.remove('is-burning');
    paintRead();
  };
  canvas.addEventListener('pointerup', stop, { signal: ac.signal });
  canvas.addEventListener('pointercancel', stop, { signal: ac.signal });
  canvas.addEventListener('pointerleave', stop, { signal: ac.signal });

  if (clear) {
    clear.addEventListener('click', () => {
      sparks = [];
      burning = false;
      clock = 0;
      started = performance.now();
      root.classList.remove('is-burning');
      paintRead();
    }, { signal: ac.signal });
  }

  const observer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(root);
  window.addEventListener('resize', resize, { signal: ac.signal });

  resize();
  paintRead();
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    ac.abort();
    if (observer) observer.disconnect();
    sparks = [];
    burning = false;
    tip = null;
    root.classList.remove('is-burning');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-spl',
  componentName: 'SparklerTrailPointer'
});

export const mount = component.mount;
export const code = component.code;
export default component;

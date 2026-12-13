import { define } from '../_kit.js';

/* 14 — Firework burst launcher
   A midnight sky you can fire into. Rockets climb from the ridge and burst into
   trailing sparks; the launcher cycles through a four-colour shell palette. */

export const meta = {
  slug: 'firework-burst-launcher',
  name: 'Firework burst launcher',
  group: 'New Year Countdown & Celebration',
  blurb: 'Click anywhere in the sky to send a rocket up; it bursts into trailing sparks that fall and fade. The finale button fires five shells at once and the counter keeps score.',
  hint: 'click the sky'
};

const html = `
<span class="wf-fwl__sky" aria-hidden="true"></span>
<span class="wf-fwl__skyline" aria-hidden="true"></span>
<canvas class="wf-fwl__canvas" data-canvas aria-label="Firework sky — click to launch"></canvas>
<div class="wf-fwl__hud">
  <span>FIREWORK / LAUNCH 14</span>
  <span class="wf-fwl__read" data-read>BURSTS 00 · 00 SPARKS</span>
</div>
<p class="wf-fwl__title">Midnight<br /><em>is loud.</em></p>
<div class="wf-fwl__foot">
  <button type="button" class="wf-fwl__btn" data-launch>Launch</button>
  <button type="button" class="wf-fwl__btn wf-fwl__btn--ghost" data-finale>Finale ×5</button>
  <span class="wf-fwl__note">CLICK THE SKY</span>
</div>
`;

const css = `
.wf-fwl{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F4F1E8;
  background:radial-gradient(120% 90% at 50% 10%,#141A2A 0%,#0B1019 46%,#05070B 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;cursor:crosshair}
.wf-fwl *,.wf-fwl *::before,.wf-fwl *::after{box-sizing:border-box}
.wf-fwl__sky{position:absolute;inset:0;
  background-image:radial-gradient(1.2px 1.2px at 12% 18%,rgba(240,244,255,.65),transparent),
  radial-gradient(1px 1px at 32% 9%,rgba(240,244,255,.5),transparent),
  radial-gradient(1.4px 1.4px at 68% 14%,rgba(240,244,255,.55),transparent),
  radial-gradient(1px 1px at 86% 26%,rgba(240,244,255,.45),transparent),
  radial-gradient(1px 1px at 48% 30%,rgba(240,244,255,.4),transparent),
  radial-gradient(1.3px 1.3px at 22% 40%,rgba(240,244,255,.5),transparent),
  radial-gradient(1px 1px at 58% 22%,rgba(240,244,255,.42),transparent),
  radial-gradient(1.4px 1.4px at 78% 38%,rgba(240,244,255,.5),transparent),
  radial-gradient(1px 1px at 90% 12%,rgba(240,244,255,.36),transparent)}
.wf-fwl__skyline{position:absolute;left:-2%;right:-2%;bottom:0;height:28%;background:linear-gradient(180deg,#1B2C38 0%,#0D1820 26%,#070C11 70%);box-shadow:inset 0 1px 0 rgba(143,199,216,.42),0 -18px 30px -18px rgba(143,199,216,.28);
  clip-path:polygon(0% 100%,0% 62%,4% 62%,4% 48%,9% 48%,9% 66%,14% 66%,14% 40%,18% 40%,18% 58%,23% 58%,23% 34%,27% 34%,27% 60%,33% 60%,33% 46%,37% 46%,37% 68%,43% 68%,43% 38%,48% 38%,48% 56%,53% 56%,53% 30%,58% 30%,58% 58%,64% 58%,64% 44%,69% 44%,69% 66%,75% 66%,75% 36%,80% 36%,80% 56%,86% 56%,86% 42%,91% 42%,91% 62%,96% 62%,96% 50%,100% 50%,100% 100%)}
.wf-fwl__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.wf-fwl__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#6F7B92;pointer-events:none}
.wf-fwl__read{color:#D9C68C;font-variant-numeric:tabular-nums}
.wf-fwl__title{position:absolute;left:22px;bottom:52px;margin:0;font-size:clamp(23px,3.7vw,31px);font-weight:500;
  line-height:.96;letter-spacing:-.04em;pointer-events:none}
.wf-fwl__title em{font-style:normal;font-weight:300;color:#E4C27B}
.wf-fwl__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;gap:7px}
.wf-fwl__btn{appearance:none;cursor:pointer;min-height:28px;padding:5px 10px;border:1px solid rgba(228,194,123,.36);
  background:rgba(6,8,12,.6);color:#E4C27B;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.14em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-fwl__btn:hover{background:#E4C27B;color:#141005}
.wf-fwl__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-fwl__btn--ghost{border-color:rgba(210,216,228,.24);color:#B7BECB}
.wf-fwl__note{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.14em;color:#5C677C}
@media (max-width:480px){.wf-fwl__note{display:none}.wf-fwl__title{bottom:48px;font-size:22px}}
`;

const twHtml = `
<div class="wf-fwl relative h-full min-h-[300px] w-full cursor-crosshair overflow-hidden bg-[#060911] font-sans text-[#F4F1E8]">
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(1.2px_1.2px_at_12%_18%,rgba(240,244,255,0.65),transparent),radial-gradient(1px_1px_at_32%_9%,rgba(240,244,255,0.5),transparent),radial-gradient(1.4px_1.4px_at_68%_14%,rgba(240,244,255,0.55),transparent),radial-gradient(1px_1px_at_86%_26%,rgba(240,244,255,0.45),transparent)]" aria-hidden="true"></span>
  <span class="wf-fwl__skyline pointer-events-none absolute inset-x-[-2%] bottom-0 h-[26%]" aria-hidden="true"></span>
  <canvas class="absolute inset-0 block h-full w-full" data-canvas aria-label="Firework sky — click to launch"></canvas>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#6F7B92]">
    <span>FIREWORK / LAUNCH 14</span><span class="tabular-nums text-[#D9C68C]" data-read>BURSTS 00 · 00 SPARKS</span>
  </div>
  <p class="pointer-events-none absolute bottom-[52px] left-[22px] m-0 text-[clamp(23px,3.7vw,31px)] font-medium leading-[0.96] tracking-[-0.04em]">Midnight<br /><em class="font-light not-italic text-[#E4C27B]">is loud.</em></p>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center gap-[7px]">
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(228,194,123,0.36)] bg-[rgba(6,8,12,0.6)] px-2.5 py-[5px] font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#E4C27B]" data-launch>Launch</button>
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(210,216,228,0.24)] bg-[rgba(6,8,12,0.6)] px-2.5 py-[5px] font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#B7BECB]" data-finale>Finale ×5</button>
    <span class="ml-auto hidden font-mono text-[7px] tracking-[0.14em] text-[#5C677C] sm:inline">CLICK THE SKY</span>
  </div>
</div>
`;

const twCss = `
.wf-fwl__skyline{background:linear-gradient(180deg,#1B2C38 0%,#0D1820 26%,#070C11 70%);box-shadow:inset 0 1px 0 rgba(143,199,216,0.42),0 -18px 30px -18px rgba(143,199,216,0.28);clip-path:polygon(0% 100%,0% 62%,4% 62%,4% 48%,9% 48%,9% 66%,14% 66%,14% 40%,18% 40%,18% 58%,23% 58%,23% 34%,27% 34%,27% 60%,33% 60%,33% 46%,37% 46%,37% 68%,43% 68%,43% 38%,48% 38%,48% 56%,53% 56%,53% 30%,58% 30%,58% 58%,64% 58%,64% 44%,69% 44%,69% 66%,75% 66%,75% 36%,80% 36%,80% 56%,86% 56%,86% 42%,91% 42%,91% 62%,96% 62%,96% 50%,100% 50%,100% 100%)}
.wf-fwl__btn{transition:background .25s,color .25s}
.wf-fwl__btn:hover{background:#E4C27B;color:#141005}
.wf-fwl__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const launchBtn = root.querySelector('[data-launch]');
  const finale = root.querySelector('[data-finale]');
  if (!canvas || !canvas.getContext) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const shells = [
    ['#FFD98A', '#FFB347'],
    ['#9FE3FF', '#62B8E8'],
    ['#FFA9C4', '#E86A94'],
    ['#C6F5C1', '#7FD08B']
  ];
  let width = 0;
  let height = 0;
  let raf = 0;
  let bursts = 0;
  let rockets = [];
  let sparks = [];
  let shellIndex = 0;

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

  const paintRead = () => {
    if (read) read.textContent = 'BURSTS ' + String(bursts).padStart(2, '0') + ' · ' + String(sparks.length).padStart(2, '0') + ' SPARKS';
    root.dataset.bursts = String(bursts);
  };

  const explode = (x, y, color) => {
    bursts += 1;
    const count = 46 + Math.round(Math.random() * 26);
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.1;
      const speed = 1.1 + Math.random() * 3.2;
      sparks.push({
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.008 + Math.random() * 0.012,
        color: Math.random() > 0.25 ? color[0] : color[1],
        size: 0.9 + Math.random() * 1.4
      });
    }
    paintRead();
  };

  const launch = (x, y) => {
    const startX = x + (Math.random() - 0.5) * width * 0.12;
    rockets.push({
      x: startX,
      y: height - 12,
      targetX: x,
      targetY: y,
      vy: -(6.5 + Math.random() * 1.6),
      vx: (x - startX) / 26,
      color: shells[shellIndex % shells.length]
    });
    shellIndex += 1;
  };

  const frame = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';

    for (let i = rockets.length - 1; i >= 0; i -= 1) {
      const r = rockets[i];
      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.06;
      ctx.strokeStyle = r.color[0];
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x - r.vx * 1.6, r.y + 8);
      ctx.stroke();
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = r.color[0];
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      if (r.y <= r.targetY || r.vy >= -0.4) {
        explode(r.x, r.y, r.color);
        rockets.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const s = sparks[i];
      s.px = s.x;
      s.py = s.y;
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.045;
      s.vx *= 0.988;
      s.vy *= 0.988;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.size;
      ctx.beginPath();
      ctx.moveTo(s.px, s.py);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    if (sparks.length % 7 === 0) paintRead();
    raf = requestAnimationFrame(frame);
  };

  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    launch(x, Math.min(y, rect.height * 0.62));
  }, { signal: ac.signal });

  if (launchBtn) {
    launchBtn.addEventListener('click', () => {
      launch(width * (0.25 + Math.random() * 0.5), height * (0.16 + Math.random() * 0.3));
    }, { signal: ac.signal });
  }
  if (finale) {
    finale.addEventListener('click', () => {
      for (let i = 0; i < 5; i += 1) {
        launch(width * (0.12 + i * 0.19), height * (0.14 + Math.random() * 0.3));
      }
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
    rockets = [];
    sparks = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-fwl',
  componentName: 'FireworkBurstLauncher'
});

export const mount = component.mount;
export const code = component.code;
export default component;

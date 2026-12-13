import { define } from '../_kit.js';

/* 16 — Aurora mesh ribbon
   Four additive bezier ribbons over a night plate, each on its own phase
   and thickness. The pointer raises the amplitude where it stands, so the
   curtain opens under your hand. */

export const meta = {
  slug: 'aurora-mesh-ribbon',
  name: 'Aurora mesh ribbon',
  group: 'Shaders, Canvas & Ambient FX',
  blurb: 'Four additive bezier ribbons over a night plate, each with its own phase, thickness and blur. The pointer lifts the amplitude where it stands, so the curtain opens under your hand.',
  hint: 'move to open the curtain'
};

const html = `
<div class="gx-amr__stage" data-stage>
  <canvas class="gx-amr__canvas" data-canvas aria-label="Aurora mesh ribbon"></canvas>
  <div class="gx-amr__meta"><span>AURORA / 16</span><span data-read>04 RIBBONS · AMP 0.42</span></div>
  <div class="gx-amr__copy">
    <span>NORTH / 68.4</span>
    <h3>After<br />the light</h3>
  </div>
  <div class="gx-amr__foot"><span class="gx-amr__dot" aria-hidden="true"></span><span>ADDITIVE / LIGHTER</span><span>60 FPS</span></div>
</div>
`;

const css = `
.gx-amr{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;background:#07080A;color:#F2EFE9;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-amr *,.gx-amr *::before,.gx-amr *::after{box-sizing:border-box}
.gx-amr__stage{position:absolute;inset:0;overflow:hidden;cursor:crosshair}
.gx-amr__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.gx-amr__meta{position:absolute;top:13px;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#8A8B84;z-index:2}
.gx-amr__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-amr__copy{position:absolute;left:20px;bottom:34px;z-index:2;pointer-events:none}
.gx-amr__copy span{font-family:'Commit Mono',ui-monospace,monospace;font-size:8vw;font-size:clamp(7px,1.8cqi,9px);
  letter-spacing:.2em;color:#8A8B84}
.gx-amr__copy h3{margin:2px 0 0;font-size:clamp(30px,10.4cqi,60px);font-weight:500;line-height:.92;letter-spacing:-.05em;
  text-shadow:0 0 40px rgba(255,92,57,.25)}
.gx-amr__foot{position:absolute;right:20px;bottom:16px;display:flex;align-items:center;gap:8px;z-index:2;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#7C7B74}
.gx-amr__dot{width:5px;height:5px;border-radius:50%;background:#FF5C39;box-shadow:0 0 10px #FF5C39}
@media (max-width:520px){.gx-amr__meta{left:14px;right:14px}.gx-amr__copy{left:14px}.gx-amr__foot{right:14px}
  .gx-amr__foot span:nth-child(2){display:none}}
`;

const twHtml = `
<div class="relative h-full min-h-[320px] w-full cursor-crosshair overflow-hidden bg-[#07080A] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <canvas class="absolute inset-0 block h-full w-full" data-canvas aria-label="Aurora mesh ribbon"></canvas>
  <div class="absolute inset-x-5 top-3 z-[2] flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#8A8B84]">
    <span>AURORA / 16</span><span class="tabular-nums text-[#C8F065]" data-read>04 RIBBONS · AMP 0.42</span>
  </div>
  <div class="pointer-events-none absolute bottom-[34px] left-5 z-[2]">
    <span class="font-mono text-[clamp(7px,1.8cqi,9px)] tracking-[0.2em] text-[#8A8B84]">NORTH / 68.4</span>
    <h3 class="mb-0 mt-0.5 text-[clamp(30px,10.4cqi,60px)] font-medium leading-[0.92] tracking-[-0.05em] [text-shadow:0_0_40px_rgba(255,92,57,0.25)]">After<br />the light</h3>
  </div>
  <div class="absolute bottom-4 right-5 z-[2] flex items-center gap-2 font-mono text-[8px] tracking-[0.16em] text-[#7C7B74]">
    <span class="h-[5px] w-[5px] rounded-full bg-[#FF5C39] [box-shadow:0_0_10px_#FF5C39]" aria-hidden="true"></span>
    <span>ADDITIVE / LIGHTER</span><span>60 FPS</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="aurora-mesh-ribbon"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  if (!stage || !canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  let width = 0;
  let height = 0;
  let raf = 0;
  let observer = null;
  let last = performance.now();
  const pointer = { x: 0.5, y: 0.5, power: 0.42, target: 0.42, active: false };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ribbons = [
    { base: 0.3, amp: 0.1, thick: 0.16, speed: 0.22, phase: 0, color: '255,92,57', alpha: 0.4 },
    { base: 0.44, amp: 0.13, thick: 0.2, speed: 0.16, phase: 1.4, color: '255,154,92', alpha: 0.32 },
    { base: 0.58, amp: 0.08, thick: 0.13, speed: 0.29, phase: 2.6, color: '200,240,101', alpha: 0.2 },
    { base: 0.68, amp: 0.12, thick: 0.22, speed: 0.11, phase: 3.9, color: '150,60,40', alpha: 0.32 }
  ];

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = Math.max(2, Math.round(rect.width * dpr));
    height = Math.max(2, Math.round(rect.height * dpr));
    canvas.width = width;
    canvas.height = height;
  };

  const frame = (now) => {
    const dt = Math.min(60, now - last) / 1000;
    last = now;
    const t = reduce ? 0 : now / 1000;
    pointer.power += (pointer.target - pointer.power) * Math.min(1, dt * 2.2);
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, '#080A0C');
    bg.addColorStop(0.62, '#0B0908');
    bg.addColorStop(1, '#120A07');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // a few fixed stars so the plate has depth
    for (let i = 0; i < 26; i += 1) {
      const sx = ((i * 137.5) % 100) / 100 * width;
      const sy = ((i * 61.3) % 62) / 100 * height;
      const twinkle = reduce ? 0.35 : 0.18 + 0.18 * Math.sin(t * 1.2 + i);
      ctx.fillStyle = 'rgba(242,239,233,' + twinkle.toFixed(3) + ')';
      ctx.fillRect(sx, sy, 1.4, 1.4);
    }

    ctx.globalCompositeOperation = 'lighter';
    ribbons.forEach((ribbon, index) => {
      const baseY = height * ribbon.base;
      const amp = height * (ribbon.amp + pointer.power * 0.06) * (index % 2 ? -1 : 1);
      const thick = height * ribbon.thick;
      const steps = 26;
      ctx.beginPath();
      for (let i = 0; i <= steps; i += 1) {
        const x = (i / steps) * width;
        const u = i / steps;
        const lift = pointer.active ? Math.exp(-Math.pow(u - pointer.x, 2) * 14) * pointer.power * height * 0.1 : 0;
        const y = baseY
          + Math.sin(u * 5.2 + t * ribbon.speed + ribbon.phase) * amp
          + Math.sin(u * 11.4 - t * ribbon.speed * 0.7 + ribbon.phase) * amp * 0.35
          - lift;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let i = steps; i >= 0; i -= 1) {
        const x = (i / steps) * width;
        const u = i / steps;
        const lift = pointer.active ? Math.exp(-Math.pow(u - pointer.x, 2) * 14) * pointer.power * height * 0.1 : 0;
        const y = baseY
          + Math.sin(u * 5.2 + t * ribbon.speed + ribbon.phase) * amp
          + Math.sin(u * 11.4 - t * ribbon.speed * 0.7 + ribbon.phase) * amp * 0.35
          - lift;
        ctx.lineTo(x, y + thick * (0.65 + 0.35 * Math.sin(u * 7 + t * 0.4 + ribbon.phase)));
      }
      ctx.closePath();
      const fill = ctx.createLinearGradient(0, baseY - thick, 0, baseY + thick * 1.4);
      fill.addColorStop(0, 'rgba(' + ribbon.color + ',0)');
      fill.addColorStop(0.45, 'rgba(' + ribbon.color + ',' + ribbon.alpha + ')');
      fill.addColorStop(1, 'rgba(' + ribbon.color + ',0)');
      ctx.fillStyle = fill;
      ctx.filter = 'blur(' + (Math.min(width, height) * 0.012).toFixed(1) + 'px)';
      ctx.fill();
    });
    ctx.filter = 'none';
    ctx.globalCompositeOperation = 'source-over';
    read.textContent = '04 RIBBONS · AMP ' + pointer.power.toFixed(2);
    raf = requestAnimationFrame(frame);
  };

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    pointer.x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    pointer.y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    pointer.active = true;
    pointer.target = 0.86;
  }, { signal: ac.signal });
  stage.addEventListener('pointerleave', () => {
    pointer.active = false;
    pointer.target = 0.42;
  }, { signal: ac.signal });

  resize();
  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(resize);
    observer.observe(stage);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
    if (ctx) { ctx.filter = 'none'; }
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-amr',
  componentName: 'AuroraMeshRibbon'
});

export const mount = component.mount;
export const code = component.code;
export default component;

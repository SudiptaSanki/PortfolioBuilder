import { define } from '../_kit.js';

/* 01 — Snowfall depth parallax
   Three layers of snow at different depths drift over a midnight ridge; moving
   the pointer shifts the camera, and the density presets change the flake count. */

export const meta = {
  slug: 'snowfall-depth-parallax',
  name: 'Snowfall depth parallax',
  group: 'Snow, Frost & Winter Atmosphere',
  blurb: 'Three depth layers of snow with a camera that leans with the pointer. Calm, flurry and blizzard presets re-seed the field and report the flake count.',
  hint: 'move · choose density'
};

const html = `
<div class="wf-sfp__ridge" aria-hidden="true"></div>
<canvas class="wf-sfp__canvas" data-canvas aria-label="Animated snowfall"></canvas>
<div class="wf-sfp__vignette" aria-hidden="true"></div>
<div class="wf-sfp__hud">
  <span class="wf-sfp__tag">SNOW / DEPTH FIELD</span>
  <span class="wf-sfp__read" data-read>CALM · 44 FLAKES</span>
</div>
<div class="wf-sfp__title" aria-hidden="true">
  <span>First</span>
  <em>snowfall.</em>
</div>
<div class="wf-sfp__foot">
  <div class="wf-sfp__ctl" role="group" aria-label="Snow density">
    <button type="button" class="wf-sfp__btn" data-density="calm" aria-pressed="true">Calm</button>
    <button type="button" class="wf-sfp__btn" data-density="flurry" aria-pressed="false">Flurry</button>
    <button type="button" class="wf-sfp__btn" data-density="blizzard" aria-pressed="false">Blizzard</button>
  </div>
  <span class="wf-sfp__drift" data-drift>ΔX 0.0 · ΔY 0.0 PX</span>
</div>
`;

const css = `
.wf-sfp{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F2F5F3;
  background:radial-gradient(130% 100% at 50% -10%,#182635 0%,#0C141C 48%,#070A0D 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;cursor:crosshair}
.wf-sfp *,.wf-sfp *::before,.wf-sfp *::after{box-sizing:border-box}
.wf-sfp__ridge{position:absolute;left:0;right:0;bottom:0;height:38%;pointer-events:none;
  background:linear-gradient(180deg,rgba(10,16,21,0) 0%,#0A1015 34%,#080D11 100%)}
.wf-sfp__ridge::before{content:'';position:absolute;left:-6%;right:-6%;bottom:0;height:100%;
  background:#0B1218;
  clip-path:polygon(0% 100%,0% 62%,9% 54%,17% 66%,26% 46%,35% 58%,44% 40%,54% 57%,63% 44%,72% 60%,82% 48%,91% 63%,100% 52%,100% 100%)}
.wf-sfp__canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.wf-sfp__vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(78% 70% at 50% 44%,transparent 40%,rgba(4,7,9,.62) 100%)}
.wf-sfp__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#7C8A94}
.wf-sfp__read{color:#C9DCE4}
.wf-sfp__title{position:absolute;left:24px;top:52px;pointer-events:none;line-height:.9;letter-spacing:-.045em}
.wf-sfp__title span{display:block;font-size:clamp(26px,4.6vw,40px);font-weight:500;color:#EAF0F3}
.wf-sfp__title em{display:block;font-style:normal;font-size:clamp(26px,4.6vw,40px);font-weight:300;color:#8FC7D8}
.wf-sfp__foot{position:absolute;left:20px;right:20px;bottom:16px;display:flex;align-items:center;
  justify-content:space-between;gap:14px;flex-wrap:wrap}
.wf-sfp__ctl{display:flex;gap:1px;background:rgba(6,12,16,.5);border:1px solid rgba(201,220,228,.16)}
.wf-sfp__btn{appearance:none;border:0;background:transparent;color:#8F9AA2;cursor:pointer;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;text-transform:uppercase;
  padding:8px 11px;min-height:30px;transition:color .25s,background .25s}
.wf-sfp__btn:hover{color:#EAF0F3}
.wf-sfp__btn:focus-visible{outline:1px solid #8FC7D8;outline-offset:-1px}
.wf-sfp__btn[aria-pressed="true"]{background:#E8EEF1;color:#0B1218}
.wf-sfp__drift{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;
  color:#7C8A94;font-variant-numeric:tabular-nums}
@media (max-width:480px){.wf-sfp__title{top:46px}.wf-sfp__foot{gap:8px}.wf-sfp__drift{display:none}
  .wf-sfp__btn{padding:8px 9px;font-size:7.5px}}
`;

const twHtml = `
<div class="wf-sfp relative h-full min-h-[300px] w-full cursor-crosshair overflow-hidden bg-[#080D11] font-sans text-[#F2F5F3]">
  <div class="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(180deg,rgba(10,16,21,0)_0%,#0A1015_34%,#080D11_100%)]"></div>
  <canvas class="absolute inset-0 block h-full w-full" data-canvas aria-label="Animated snowfall"></canvas>
  <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(78%_70%_at_50%_44%,transparent_40%,rgba(4,7,9,0.62)_100%)]" aria-hidden="true"></div>
  <div class="absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#7C8A94]">
    <span>SNOW / DEPTH FIELD</span><span class="text-[#C9DCE4]" data-read>CALM · 44 FLAKES</span>
  </div>
  <div class="pointer-events-none absolute left-6 top-[52px] leading-[0.9] tracking-[-0.045em]" aria-hidden="true">
    <span class="block text-[clamp(26px,4.6vw,40px)] font-medium text-[#EAF0F3]">First</span>
    <em class="block text-[clamp(26px,4.6vw,40px)] font-light not-italic text-[#8FC7D8]">snowfall.</em>
  </div>
  <div class="absolute inset-x-5 bottom-4 flex flex-wrap items-center justify-between gap-3.5">
    <div class="flex gap-px border border-[rgba(201,220,228,0.16)] bg-[rgba(6,12,16,0.5)]" role="group" aria-label="Snow density">
      <button type="button" class="wf-sfp__btn min-h-[30px] cursor-pointer border-0 bg-transparent px-[11px] py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-[#8F9AA2]" data-density="calm" aria-pressed="true">Calm</button>
      <button type="button" class="wf-sfp__btn min-h-[30px] cursor-pointer border-0 bg-transparent px-[11px] py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-[#8F9AA2]" data-density="flurry" aria-pressed="false">Flurry</button>
      <button type="button" class="wf-sfp__btn min-h-[30px] cursor-pointer border-0 bg-transparent px-[11px] py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-[#8F9AA2]" data-density="blizzard" aria-pressed="false">Blizzard</button>
    </div>
    <span class="hidden font-mono text-[8px] tracking-[0.12em] text-[#7C8A94] tabular-nums sm:inline" data-drift>ΔX 0.0 · ΔY 0.0 PX</span>
  </div>
</div>
`;

const twCss = `
.wf-sfp__btn{transition:color .25s,background .25s}
.wf-sfp__btn:hover{color:#EAF0F3}
.wf-sfp__btn:focus-visible{outline:1px solid #8FC7D8;outline-offset:-1px}
.wf-sfp__btn[aria-pressed="true"]{background:#E8EEF1;color:#0B1218}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const drift = root.querySelector('[data-drift]');
  const buttons = Array.from(root.querySelectorAll('[data-density]'));
  if (!canvas || !canvas.getContext) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const COUNTS = { calm: 44, flurry: 96, blizzard: 168 };
  const rand = (a, b) => a + Math.random() * (b - a);
  let mode = 'calm';
  let flakes = [];
  let width = 0;
  let height = 0;
  let raf = 0;
  let last = 0;
  let tick = 0;
  let camX = 0;
  let camY = 0;
  let targetX = 0;
  let targetY = 0;

  const spawn = (initial) => ({
    x: rand(0, width || 320),
    y: initial ? rand(0, height || 300) : rand(-30, -4),
    z: rand(0.28, 1),
    r: rand(0.7, 2.3),
    vy: rand(11, 26),
    vx: rand(-7, 4),
    a: rand(0.28, 0.92)
  });

  const seed = () => {
    flakes = [];
    for (let i = 0; i < COUNTS[mode]; i += 1) flakes.push(spawn(true));
  };

  const resize = () => {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!flakes.length) seed();
  };

  const setMode = (next) => {
    mode = next;
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.density === next ? 'true' : 'false');
    });
    while (flakes.length > COUNTS[next]) flakes.pop();
    while (flakes.length < COUNTS[next]) flakes.push(spawn(true));
    if (read) read.textContent = next.toUpperCase() + ' · ' + flakes.length + ' FLAKES';
  };

  const frame = (now) => {
    if (!last) last = now;
    const dt = Math.min(48, now - last) / 16.67;
    last = now;
    tick += 1;
    camX += (targetX - camX) * 0.06;
    camY += (targetY - camY) * 0.06;
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < flakes.length; i += 1) {
      const f = flakes[i];
      f.y += f.vy * dt * (0.45 + f.z);
      f.x += f.vx * dt * (0.4 + f.z) + Math.sin((now / 1400) + i) * 0.14 * f.z;
      if (f.y > height + 6) { f.y = -6; f.x = rand(-20, width + 20); }
      if (f.x < -14) f.x = width + 10;
      if (f.x > width + 14) f.x = -10;
      const px = f.x + camX * 16 * f.z;
      const py = f.y + camY * 10 * f.z;
      ctx.globalAlpha = f.a * (0.55 + f.z * 0.45);
      ctx.beginPath();
      ctx.arc(px, py, f.r * (0.6 + f.z * 0.7), 0, Math.PI * 2);
      ctx.fillStyle = f.z > 0.8 ? '#FFFFFF' : '#D9E6EC';
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (tick % 10 === 0 && drift) {
      drift.textContent = 'ΔX ' + camX.toFixed(1) + ' · ΔY ' + camY.toFixed(1) + ' PX';
    }
    raf = requestAnimationFrame(frame);
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => setMode(button.dataset.density), { signal: ac.signal });
  });

  root.addEventListener('pointermove', (event) => {
    const rect = root.getBoundingClientRect();
    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  }, { signal: ac.signal });

  const observer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(root);
  window.addEventListener('resize', resize, { signal: ac.signal });

  resize();
  setMode('calm');
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    ac.abort();
    if (observer) observer.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-sfp',
  componentName: 'SnowfallDepthParallax'
});

export const mount = component.mount;
export const code = component.code;
export default component;

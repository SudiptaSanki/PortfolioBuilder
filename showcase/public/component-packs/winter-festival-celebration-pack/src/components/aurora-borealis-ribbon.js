import { define } from '../_kit.js';

/* 04 — Aurora borealis ribbon
   Three canvas veils over a black ridge. The Kp dial sets the solar wind and
   the number of veils; moving the pointer bends the curtains. */

export const meta = {
  slug: 'aurora-borealis-ribbon',
  name: 'Aurora borealis ribbon',
  group: 'Snow, Frost & Winter Atmosphere',
  blurb: 'Three soft curtains of light over a black ridge. The Kp scale sets their height and how many unfold; the pointer bends them, and the readout reports the night.',
  hint: 'bend the curtains · set Kp'
};

const html = `
<canvas class="wf-abr__canvas" data-canvas aria-label="Aurora over a ridge"></canvas>
<span class="wf-abr__ridge" aria-hidden="true"></span>
<span class="wf-abr__grain" aria-hidden="true"></span>
<div class="wf-abr__hud">
  <span>AURORA / 68°N</span>
  <span class="wf-abr__read" data-read>KP 05 · 02 VEILS</span>
</div>
<div class="wf-abr__copy">
  <h3 class="wf-abr__title">Solar wind<br /><em>over the ridge.</em></h3>
  <p class="wf-abr__sub">THE SKY IS A SLOW INSTRUMENT</p>
</div>
<div class="wf-abr__ctl">
  <span class="wf-abr__scale" aria-hidden="true">01 · 03 · 05 · 07 · 09</span>
  <input class="wf-abr__range" type="range" min="1" max="9" step="1" value="5" data-kp aria-label="Kp index" />
  <span class="wf-abr__kp" data-kp-read>KP 05</span>
</div>
`;

const css = `
.wf-abr{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#EAF3F2;
  background:radial-gradient(120% 90% at 62% 8%,#0E2A2C 0%,#0A1A22 38%,#060B10 76%,#04070A 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.wf-abr *,.wf-abr *::before,.wf-abr *::after{box-sizing:border-box}
.wf-abr__canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.wf-abr__ridge{position:absolute;left:-3%;right:-3%;bottom:0;height:26%;
  background:linear-gradient(180deg,#081014,#050A0D);
  clip-path:polygon(0% 100%,0% 54%,7% 44%,14% 58%,22% 34%,30% 52%,38% 30%,47% 50%,56% 38%,65% 56%,74% 34%,83% 52%,91% 40%,100% 56%,100% 100%)}
.wf-abr__grain{position:absolute;inset:0;pointer-events:none;opacity:.5;
  background:radial-gradient(80% 60% at 50% 40%,transparent 30%,rgba(2,5,7,.75) 100%)}
.wf-abr__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#5F7A78}
.wf-abr__read{color:#A9E8D2}
.wf-abr__copy{position:absolute;left:22px;bottom:64px;pointer-events:none}
.wf-abr__title{margin:0 0 6px;font-size:clamp(22px,3.6vw,30px);font-weight:500;line-height:.96;letter-spacing:-.04em}
.wf-abr__title em{font-style:normal;font-weight:300;color:#8FE0C0}
.wf-abr__sub{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.2em;color:#5F7A78}
.wf-abr__ctl{position:absolute;right:20px;left:20px;bottom:16px;display:flex;align-items:center;gap:12px}
.wf-abr__scale{order:2;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;
  color:#4C625F;display:none}
.wf-abr__range{flex:1;appearance:none;-webkit-appearance:none;height:24px;background:transparent;cursor:pointer}
.wf-abr__range::-webkit-slider-runnable-track{height:1px;background:linear-gradient(90deg,#3C5B55,#8FE0C0)}
.wf-abr__range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:3px;height:14px;margin-top:-7px;
  background:#A9E8D2;box-shadow:0 0 10px rgba(143,224,192,.8)}
.wf-abr__range::-moz-range-track{height:1px;background:#3C5B55}
.wf-abr__range::-moz-range-thumb{width:3px;height:14px;border:0;border-radius:0;background:#A9E8D2}
.wf-abr__range:focus-visible{outline:1px solid #8FE0C0;outline-offset:4px}
.wf-abr__kp{order:3;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;
  color:#A9E8D2;font-variant-numeric:tabular-nums;white-space:nowrap}
@media (max-width:480px){.wf-abr__copy{bottom:56px}.wf-abr__title{font-size:21px}}
`;

const twHtml = `
<div class="wf-abr relative h-full min-h-[300px] w-full overflow-hidden bg-[#050A0E] font-sans text-[#EAF3F2]">
  <canvas class="absolute inset-0 block h-full w-full" data-canvas aria-label="Aurora over a ridge"></canvas>
  <span class="wf-abr__ridge absolute inset-x-[-3%] bottom-0 h-[26%]" aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_40%,transparent_30%,rgba(2,5,7,0.75)_100%)] opacity-50" aria-hidden="true"></span>
  <div class="absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.16em] text-[#5F7A78]">
    <span>AURORA / 68°N</span><span class="text-[#A9E8D2]" data-read>KP 05 · 02 VEILS</span>
  </div>
  <div class="pointer-events-none absolute bottom-16 left-[22px]">
    <h3 class="mb-1.5 mt-0 text-[clamp(22px,3.6vw,30px)] font-medium leading-[0.96] tracking-[-0.04em]">Solar wind<br /><em class="font-light not-italic text-[#8FE0C0]">over the ridge.</em></h3>
    <p class="m-0 font-mono text-[7px] tracking-[0.2em] text-[#5F7A78]">THE SKY IS A SLOW INSTRUMENT</p>
  </div>
  <div class="absolute inset-x-5 bottom-4 flex items-center gap-3">
    <input class="h-6 flex-1 cursor-pointer appearance-none bg-transparent" type="range" min="1" max="9" step="1" value="5" data-kp aria-label="Kp index" />
    <span class="whitespace-nowrap font-mono text-[8px] tabular-nums tracking-[0.14em] text-[#A9E8D2]" data-kp-read>KP 05</span>
  </div>
</div>
`;

const twCss = `
.wf-abr__ridge{background:linear-gradient(180deg,#081014,#050A0D);clip-path:polygon(0% 100%,0% 54%,7% 44%,14% 58%,22% 34%,30% 52%,38% 30%,47% 50%,56% 38%,65% 56%,74% 34%,83% 52%,91% 40%,100% 56%,100% 100%)}
.wf-abr__range::-webkit-slider-runnable-track{height:1px;background:linear-gradient(90deg,#3C5B55,#8FE0C0)}
.wf-abr__range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:3px;height:14px;margin-top:-7px;background:#A9E8D2;box-shadow:0 0 10px rgba(143,224,192,0.8)}
.wf-abr__range::-moz-range-track{height:1px;background:#3C5B55}
.wf-abr__range::-moz-range-thumb{width:3px;height:14px;border:0;border-radius:0;background:#A9E8D2}
.wf-abr__range:focus-visible{outline:1px solid #8FE0C0;outline-offset:4px}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const kpRead = root.querySelector('[data-kp-read]');
  const range = root.querySelector('[data-kp]');
  if (!canvas || !canvas.getContext) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  let width = 0;
  let height = 0;
  let raf = 0;
  let t = 0;
  let kp = 5;
  let bend = 0;
  let bendTarget = 0;
  let stars = [];

  const rand = (a, b) => a + Math.random() * (b - a);

  const resize = () => {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!stars.length) {
      stars = [];
      for (let i = 0; i < 90; i += 1) {
        stars.push({ x: rand(0, width), y: rand(0, height * 0.72), r: rand(0.3, 1.1), p: rand(0, 6.28) });
      }
    }
  };

  const veils = () => (kp <= 3 ? 1 : kp <= 6 ? 2 : 3);

  const paint = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#DDEBEA';
    stars.forEach((star) => {
      const alpha = 0.22 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.9 + star.p));
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    const count = veils();
    const amp = 16 + kp * 5;
    const baseY = height * 0.34;
    const palettes = [
      ['rgba(72,226,168,0.5)', 'rgba(72,226,168,0)'],
      ['rgba(96,196,232,0.36)', 'rgba(96,196,232,0)'],
      ['rgba(176,132,232,0.27)', 'rgba(176,132,232,0)']
    ];
    ctx.filter = 'blur(6px)';
    for (let v = 0; v < count; v += 1) {
      const phase = t * (0.34 + v * 0.07) + v * 2.1;
      const offsetY = baseY + v * 20 - kp * 2;
      const grad = ctx.createLinearGradient(0, offsetY - amp * 2, 0, offsetY + amp * 2 + height * 0.24);
      grad.addColorStop(0, palettes[v][0]);
      grad.addColorStop(0.55, palettes[v][0].replace('0.42', '0.22').replace('0.3', '0.16').replace('0.22', '0.12'));
      grad.addColorStop(1, palettes[v][1]);
      ctx.fillStyle = grad;
      ctx.beginPath();
      const step = 14;
      for (let x = -20; x <= width + 20; x += step) {
        const y = offsetY
          + Math.sin(x * 0.011 + phase) * amp
          + Math.sin(x * 0.027 - phase * 0.6) * amp * 0.42
          + bend * 40 * (x / Math.max(1, width) - 0.5);
        if (x === -20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let x = width + 20; x >= -20; x -= step) {
        const y = offsetY + height * 0.2
          + Math.sin(x * 0.009 + phase + 0.9) * amp * 0.6
          + bend * 46 * (x / Math.max(1, width) - 0.5);
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.filter = 'none';

    const green = ctx.createLinearGradient(0, height * 0.72, 0, height);
    green.addColorStop(0, 'rgba(72,226,168,0.16)');
    green.addColorStop(1, 'rgba(72,226,168,0)');
    ctx.fillStyle = green;
    ctx.fillRect(0, height * 0.7, width, height * 0.3);
  };

  const frame = () => {
    t += 0.016;
    bend += (bendTarget - bend) * 0.05;
    paint();
    raf = requestAnimationFrame(frame);
  };

  const setKp = (value) => {
    kp = Number(value) || 5;
    root.dataset.kpIndex = String(kp);
    const names = ['QUIET', 'QUIET', 'UNSETTLED', 'UNSETTLED', 'ACTIVE', 'ACTIVE', 'STORM', 'STORM', 'SEVERE'];
    const count = veils();
    if (read) read.textContent = 'KP 0' + kp + ' · 0' + count + ' VEILS · ' + names[kp - 1];
    if (kpRead) kpRead.textContent = 'KP 0' + kp;
  };

  if (range) {
    range.addEventListener('input', () => setKp(range.value), { signal: ac.signal });
  }
  root.addEventListener('pointermove', (event) => {
    const rect = root.getBoundingClientRect();
    bendTarget = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
  }, { signal: ac.signal });
  root.addEventListener('pointerleave', () => { bendTarget = 0; }, { signal: ac.signal });

  const observer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(root);
  window.addEventListener('resize', resize, { signal: ac.signal });

  resize();
  setKp(range ? range.value : 5);
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    ac.abort();
    if (observer) observer.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-abr',
  componentName: 'AuroraBorealisRibbon'
});

export const mount = component.mount;
export const code = component.code;
export default component;

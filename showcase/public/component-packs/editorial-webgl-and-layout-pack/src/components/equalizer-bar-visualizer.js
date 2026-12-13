import { define } from '../_kit.js';

/* 29 — Equalizer bar visualizer
   Twenty-eight bands driven by a procedural spectrum with peak-hold caps.
   Three presets change the envelope, pause freezes the frame, and hovering
   a band names its frequency. */

export const meta = {
  slug: 'equalizer-bar-visualizer',
  name: 'Equalizer bar visualizer',
  group: 'Media, Audio & Playback UI',
  blurb: 'Twenty-eight bands driven by a procedural spectrum with peak-hold caps. Three presets reshape the envelope, pause freezes the frame, and hovering a band names its frequency.',
  hint: 'hover a band · preset'
};

const html = `
<div class="gx-eqb__stage" data-stage>
  <div class="gx-eqb__meta"><span>SPECTRUM / 29</span><span data-read>28 BANDS · IDLE</span></div>
  <div class="gx-eqb__panel">
    <canvas class="gx-eqb__canvas" data-canvas aria-label="Equalizer bars"></canvas>
    <div class="gx-eqb__grid" aria-hidden="true"></div>
  </div>
  <div class="gx-eqb__legend"><span>40 Hz</span><span>1 kHz</span><span>16 kHz</span></div>
  <div class="gx-eqb__controls">
    <button class="gx-eqb__btn gx-eqb__btn--on" type="button" data-play aria-pressed="false">LIVE</button>
    <button class="gx-eqb__btn" type="button" data-preset>BASS</button>
    <span class="gx-eqb__read" data-band>HOVER A BAND</span>
  </div>
</div>
`;

const css = `
.gx-eqb{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;background:#0A0B0B;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-eqb *,.gx-eqb *::before,.gx-eqb *::after{box-sizing:border-box}
.gx-eqb__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:32px 20px 14px}
.gx-eqb__meta{position:absolute;top:13px;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-eqb__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-eqb__panel{position:relative;flex:1;min-height:0;border:1px solid rgba(242,239,233,.12);background:#0D0D0D;overflow:hidden}
.gx-eqb__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:crosshair}
.gx-eqb__grid{position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(0deg,rgba(242,239,233,.06) 0 1px,transparent 1px 25%)}
.gx-eqb__legend{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.14em;color:#3F403B;padding:0 1px}
.gx-eqb__controls{display:flex;align-items:center;gap:4px;margin-top:2px}
.gx-eqb__btn{appearance:none;border:1px solid rgba(242,239,233,.18);background:transparent;color:#8A8B84;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;height:26px;padding:0 8px;cursor:pointer;
  transition:.2s}
.gx-eqb__btn:hover{color:#F2EFE9;border-color:rgba(242,239,233,.42)}
.gx-eqb__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-eqb__btn--on{border-color:rgba(255,92,57,.45);color:#FF5C39}
.gx-eqb__btn--on.is-paused{border-color:rgba(200,240,101,.45);color:#C8F065}
.gx-eqb__read{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;color:#5D5E58}
@media (max-width:520px){.gx-eqb__stage{padding:28px 14px 12px}.gx-eqb__meta{left:14px;right:14px}
  .gx-eqb__read{display:none}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center gap-1.5 overflow-hidden bg-[#0A0B0B] px-5 pb-3.5 pt-8 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>SPECTRUM / 29</span><span class="tabular-nums text-[#C8F065]" data-read>28 BANDS · IDLE</span>
  </div>
  <div class="relative min-h-0 flex-1 overflow-hidden border border-[rgba(242,239,233,0.12)] bg-[#0D0D0D]">
    <canvas class="absolute inset-0 block h-full w-full cursor-crosshair" data-canvas aria-label="Equalizer bars"></canvas>
    <div class="pointer-events-none absolute inset-0 [background:repeating-linear-gradient(0deg,rgba(242,239,233,0.06)_0_1px,transparent_1px_25%)]" aria-hidden="true"></div>
  </div>
  <div class="flex justify-between px-px font-mono text-[7px] tracking-[0.14em] text-[#3F403B]"><span>40 Hz</span><span>1 kHz</span><span>16 kHz</span></div>
  <div class="mt-0.5 flex items-center gap-1">
    <button class="h-[26px] border border-[rgba(255,92,57,0.45)] bg-transparent px-2 font-mono text-[8px] tracking-[0.14em] text-[#FF5C39] transition hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-play aria-pressed="false">LIVE</button>
    <button class="h-[26px] border border-[rgba(242,239,233,0.18)] bg-transparent px-2 font-mono text-[8px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.42)] hover:text-[#F2EFE9]" type="button" data-preset>BASS</button>
    <span class="ml-auto font-mono text-[7px] tracking-[0.16em] text-[#5D5E58]" data-band>HOVER A BAND</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="equalizer-bar-visualizer"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const bandRead = root.querySelector('[data-band]');
  const playBtn = root.querySelector('[data-play]');
  const presetBtn = root.querySelector('[data-preset]');
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const bands = 28;
  const presets = ['BASS', 'MID', 'FLAT', 'VOCAL'];
  let preset = 0;
  let live = true;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let raf = 0;
  let observer = null;
  let hover = -1;
  const values = new Float32Array(bands);
  const peaks = new Float32Array(bands);
  let clock = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const envelope = (i, time) => {
    const u = i / (bands - 1);
    const wobble = 0.5 + 0.5 * Math.sin(time * 2.1 + i * 0.9) * Math.sin(time * 1.3 - i * 0.35);
    if (presets[preset] === 'BASS') return Math.pow(1 - u, 1.5) * 0.85 + wobble * 0.25;
    if (presets[preset] === 'MID') {
      const mid = Math.exp(-Math.pow((u - 0.45) / 0.22, 2));
      return mid * 0.8 + wobble * 0.3;
    }
    if (presets[preset] === 'VOCAL') {
      const a = Math.exp(-Math.pow((u - 0.3) / 0.12, 2));
      const b = Math.exp(-Math.pow((u - 0.62) / 0.1, 2));
      return (a + b) * 0.7 + wobble * 0.2;
    }
    return 0.42 + wobble * 0.36;
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = Math.max(2, Math.round(rect.width));
    height = Math.max(2, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const frame = (now) => {
    if (live && !reduce) clock += 0.016;
    const dt = 0.016;
    const gap = 2;
    const barW = Math.max(1.5, (width - gap * (bands - 1)) / bands);

    ctx.clearRect(0, 0, width, height);
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, '#0E0E0E');
    bg.addColorStop(1, '#080808');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < bands; i += 1) {
      const goal = envelope(i, clock);
      values[i] += (goal - values[i]) * (live ? 0.18 : 0.3);
      peaks[i] = Math.max(values[i], (peaks[i] || 0) - dt * 0.26);
      const x = i * (barW + gap);
      const h = Math.max(2, values[i] * height * 0.92);
      const y = height - h;
      const grad = ctx.createLinearGradient(0, height, 0, y);
      if (i === hover) {
        grad.addColorStop(0, '#C8F065');
        grad.addColorStop(1, 'rgba(200,240,101,.35)');
      } else {
        grad.addColorStop(0, 'rgba(255,92,57,.95)');
        grad.addColorStop(0.62, 'rgba(255,92,57,.55)');
        grad.addColorStop(1, 'rgba(242,239,233,.18)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, barW, h);
      const peakY = height - Math.max(2, peaks[i] * height * 0.92);
      ctx.fillStyle = i === hover ? '#C8F065' : 'rgba(242,239,233,.75)';
      ctx.fillRect(x, peakY - 2, barW, 1.5);
    }

    read.textContent = bands + ' BANDS · ' + (live ? 'LIVE' : 'HELD') + ' · ' + presets[preset];
    raf = requestAnimationFrame(frame);
  };

  const frequency = (i) => {
    const hz = 40 * Math.pow(16, i / (bands - 1)) * 100;
    return hz >= 1000 ? (hz / 1000).toFixed(1) + ' kHz' : Math.round(hz) + ' Hz';
  };

  canvas.addEventListener('pointermove', (event) => {
    const rect = canvas.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    hover = Math.max(0, Math.min(bands - 1, Math.floor(ratio * bands)));
    if (bandRead) bandRead.textContent = 'BAND ' + String(hover + 1).padStart(2, '0') + ' · ' + frequency(hover);
  }, { signal: ac.signal });
  canvas.addEventListener('pointerleave', () => {
    hover = -1;
    if (bandRead) bandRead.textContent = 'HOVER A BAND';
  }, { signal: ac.signal });
  canvas.addEventListener('pointerdown', () => {
    live = true;
    playBtn.classList.remove('is-paused');
    playBtn.setAttribute('aria-pressed', 'false');
    playBtn.textContent = 'LIVE';
  }, { signal: ac.signal });

  playBtn.addEventListener('click', () => {
    live = !live;
    playBtn.textContent = live ? 'LIVE' : 'HELD';
    playBtn.classList.toggle('is-paused', !live);
    playBtn.setAttribute('aria-pressed', live ? 'false' : 'true');
  }, { signal: ac.signal });

  presetBtn.addEventListener('click', () => {
    preset = (preset + 1) % presets.length;
    presetBtn.textContent = presets[preset];
    if (bandRead) bandRead.textContent = 'PRESET ' + presets[preset];
  }, { signal: ac.signal });

  resize();
  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(resize);
    observer.observe(canvas);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-eqb',
  componentName: 'EqualizerBarVisualizer'
});

export const mount = component.mount;
export const code = component.code;
export default component;

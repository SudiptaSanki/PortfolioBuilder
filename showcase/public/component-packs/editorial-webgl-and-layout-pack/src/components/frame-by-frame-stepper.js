import { define } from '../_kit.js';

/* 28 — Frame by frame stepper
   A 24-frame loop drawn from a frame index: step it, hold play, or scrub
   the strip. Every route writes the same frame number, which is printed
   with the current rate. */

export const meta = {
  slug: 'frame-by-frame-stepper',
  name: 'Frame by frame stepper',
  group: 'Media, Audio & Playback UI',
  blurb: 'A 24-frame loop drawn straight from a frame index. Step it, hold play or scrub the strip; every route writes the same frame number, printed with the current rate.',
  hint: 'step · scrub · play'
};

const html = `
<div class="gx-fbs__stage" data-stage>
  <div class="gx-fbs__meta"><span>SEQUENCE / 28</span><span data-read>FRAME 01 / 24 · 12 FPS</span></div>
  <div class="gx-fbs__screen">
    <canvas class="gx-fbs__canvas" data-canvas aria-label="Frame by frame sequence"></canvas>
    <span class="gx-fbs__stamp" data-stamp>F 01</span>
    <span class="gx-fbs__key" data-key>KEY</span>
  </div>
  <div class="gx-fbs__strip" data-strip tabindex="0" role="slider" aria-label="Frame scrubber" aria-valuemin="1" aria-valuemax="24" aria-valuenow="1">
${Array.from({ length: 24 }, (_, i) => `<i data-tick="${i}"></i>`).join('\n')}
  </div>
  <div class="gx-fbs__controls">
    <button class="gx-fbs__btn" type="button" data-prev aria-label="Previous frame">&#8592;</button>
    <button class="gx-fbs__btn gx-fbs__btn--play" type="button" data-play aria-pressed="false">PLAY</button>
    <button class="gx-fbs__btn" type="button" data-next aria-label="Next frame">&#8594;</button>
    <button class="gx-fbs__btn" type="button" data-rate>12 FPS</button>
    <span class="gx-fbs__hint">SCRUB THE STRIP</span>
  </div>
</div>
`;

const css = `
.gx-fbs{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;background:#0B0B0B;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-fbs *,.gx-fbs *::before,.gx-fbs *::after{box-sizing:border-box}
.gx-fbs__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:32px 20px 12px}
.gx-fbs__meta{position:absolute;top:13px;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-fbs__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-fbs__screen{position:relative;flex:1;min-height:0;border:1px solid rgba(242,239,233,.14);background:#101010;overflow:hidden}
.gx-fbs__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.gx-fbs__stamp{position:absolute;left:8px;top:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.16em;color:#FF5C39}
.gx-fbs__key{position:absolute;right:8px;top:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.18em;color:#C8F065;opacity:0;transition:opacity .2s}
.gx-fbs__key.is-on{opacity:1}
.gx-fbs__strip{display:flex;gap:2px;height:22px;align-items:flex-end;cursor:pointer;touch-action:none;outline:none;padding:0 1px}
.gx-fbs__strip:focus-visible{box-shadow:0 0 0 1px #FF5C39}
.gx-fbs__strip i{flex:1;height:55%;background:rgba(242,239,233,.16);transition:height .12s,background .12s}
.gx-fbs__strip i.is-past{background:rgba(255,92,57,.55);height:70%}
.gx-fbs__strip i.is-on{background:#FF5C39;height:100%}
.gx-fbs__strip i.is-key{height:85%;background:rgba(200,240,101,.5)}
.gx-fbs__strip i.is-key.is-on{background:#C8F065}
.gx-fbs__controls{display:flex;align-items:center;gap:4px}
.gx-fbs__btn{appearance:none;border:1px solid rgba(242,239,233,.18);background:transparent;color:#8A8B84;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;height:26px;padding:0 7px;cursor:pointer;
  transition:.2s}
.gx-fbs__btn:hover{color:#F2EFE9;border-color:rgba(242,239,233,.4)}
.gx-fbs__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-fbs__btn--play{border-color:rgba(255,92,57,.4);color:#FF5C39}
.gx-fbs__btn--play:hover{background:#FF5C39;color:#1A0A06;border-color:#FF5C39}
.gx-fbs__btn.is-on{background:#FF5C39;color:#1A0A06;border-color:#FF5C39}
.gx-fbs__hint{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;color:#3F403B}
@media (max-width:520px){.gx-fbs__stage{padding:28px 14px 10px}.gx-fbs__meta{left:14px;right:14px}.gx-fbs__hint{display:none}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center gap-2 overflow-hidden bg-[#0B0B0B] px-5 pb-3 pt-8 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>SEQUENCE / 28</span><span class="tabular-nums text-[#C8F065]" data-read>FRAME 01 / 24 · 12 FPS</span>
  </div>
  <div class="relative min-h-0 flex-1 overflow-hidden border border-[rgba(242,239,233,0.14)] bg-[#101010]">
    <canvas class="absolute inset-0 block h-full w-full" data-canvas aria-label="Frame by frame sequence"></canvas>
    <span class="absolute left-2 top-1.5 font-mono text-[7.5px] tracking-[0.16em] text-[#FF5C39]" data-stamp>F 01</span>
    <span class="absolute right-2 top-1.5 font-mono text-[7px] tracking-[0.18em] text-[#C8F065] opacity-0 transition-opacity" data-key>KEY</span>
  </div>
  <div class="flex h-[22px] cursor-pointer items-end gap-0.5 px-px [touch-action:none]" data-strip tabindex="0" role="slider" aria-label="Frame scrubber" aria-valuemin="1" aria-valuemax="24" aria-valuenow="1">
${Array.from({ length: 24 }, (_, i) => `<i class="h-[55%] flex-1 bg-[rgba(242,239,233,0.16)] transition-all" data-tick="${i}"></i>`).join('\n')}
  </div>
  <div class="flex items-center gap-1">
    <button class="h-[26px] border border-[rgba(242,239,233,0.18)] bg-transparent px-1.5 font-mono text-[8px] tracking-[0.12em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-prev aria-label="Previous frame">&#8592;</button>
    <button class="h-[26px] border border-[rgba(255,92,57,0.4)] bg-transparent px-1.5 font-mono text-[8px] tracking-[0.12em] text-[#FF5C39] transition hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-play aria-pressed="false">PLAY</button>
    <button class="h-[26px] border border-[rgba(242,239,233,0.18)] bg-transparent px-1.5 font-mono text-[8px] tracking-[0.12em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-next aria-label="Next frame">&#8594;</button>
    <button class="h-[26px] border border-[rgba(242,239,233,0.18)] bg-transparent px-1.5 font-mono text-[8px] tracking-[0.12em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-rate>12 FPS</button>
    <span class="ml-auto font-mono text-[7px] tracking-[0.16em] text-[#3F403B]">SCRUB THE STRIP</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="frame-by-frame-stepper"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="frame-by-frame-stepper"] [data-tick].is-past{background:rgba(255,92,57,0.55);height:70%}
div[data-gx="frame-by-frame-stepper"] [data-tick].is-on{background:#FF5C39;height:100%}
div[data-gx="frame-by-frame-stepper"] [data-key].is-on{opacity:1}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const strip = root.querySelector('[data-strip]');
  const ticks = Array.from(root.querySelectorAll('[data-tick]'));
  const read = root.querySelector('[data-read]');
  const stamp = root.querySelector('[data-stamp]');
  const key = root.querySelector('[data-key]');
  const playBtn = root.querySelector('[data-play]');
  const rateBtn = root.querySelector('[data-rate]');
  const prev = root.querySelector('[data-prev]');
  const next = root.querySelector('[data-next]');
  if (!canvas || !strip) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const total = 24;
  let frame = 1;
  let fps = 12;
  let playing = false;
  let timer = 0;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let observer = null;
  const keys = [1, 7, 13, 19];

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = Math.max(2, Math.round(rect.width));
    height = Math.max(2, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  };

  const draw = () => {
    const t = (frame - 1) / total;
    ctx.clearRect(0, 0, width, height);
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, '#151311');
    bg.addColorStop(1, '#0A0A0A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const scale = Math.min(width, height);

    ctx.strokeStyle = 'rgba(242,239,233,.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, scale * (0.12 + i * 0.09), 0, Math.PI * 2);
      ctx.stroke();
    }

    const angle = t * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = 'rgba(255,92,57,.9)';
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      const rad = scale * (i % 2 === 0 ? 0.2 : 0.1);
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(242,239,233,.85)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, scale * 0.26, -0.6, 1.2);
    ctx.stroke();
    ctx.restore();

    const orbit = angle * 2;
    const ox = cx + Math.cos(orbit) * scale * 0.3;
    const oy = cy + Math.sin(orbit) * scale * 0.3;
    ctx.fillStyle = '#C8F065';
    ctx.beginPath();
    ctx.arc(ox, oy, Math.max(2, scale * 0.015), 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(242,239,233,.42)';
    for (let i = 0; i < 10; i += 1) {
      const bx = ((i * 37 + frame * 5) % 100) / 100 * width;
      const by = height - (((i * 19 + frame * 3) % 60) / 100) * height * 0.4;
      ctx.fillRect(bx, by, 1, 6);
    }
  };

  const paint = () => {
    read.textContent = 'FRAME ' + String(frame).padStart(2, '0') + ' / ' + total + ' · ' + fps + ' FPS';
    stamp.textContent = 'F ' + String(frame).padStart(2, '0');
    ticks.forEach((tick, i) => {
      tick.classList.toggle('is-on', i === frame - 1);
      tick.classList.toggle('is-past', i < frame - 1);
      tick.classList.toggle('is-key', keys.indexOf(i + 1) >= 0);
    });
    strip.setAttribute('aria-valuenow', String(frame));
    key.classList.toggle('is-on', keys.indexOf(frame) >= 0);
    draw();
  };

  const setFrame = (value) => {
    frame = ((value - 1 + total) % total) + 1;
    paint();
  };

  const setPlaying = (value) => {
    playing = value;
    clearInterval(timer);
    if (playing) timer = setInterval(() => setFrame(frame + 1), 1000 / fps);
    playBtn.classList.toggle('is-on', playing);
    playBtn.textContent = playing ? 'PAUSE' : 'PLAY';
    playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
  };

  const fromPointer = (clientX) => {
    const rect = strip.getBoundingClientRect();
    const ratio = Math.min(0.999, Math.max(0, (clientX - rect.left) / rect.width));
    setFrame(Math.floor(ratio * total) + 1);
  };

  strip.addEventListener('pointerdown', (event) => {
    setPlaying(false);
    fromPointer(event.clientX);
    strip.setPointerCapture(event.pointerId);
  }, { signal: ac.signal });
  strip.addEventListener('pointermove', (event) => {
    if (event.buttons === 1) fromPointer(event.clientX);
  }, { signal: ac.signal });
  strip.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); setFrame(frame + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); setFrame(frame - 1); }
    if (event.key === 'Home') { setFrame(1); }
    if (event.key === 'End') { setFrame(total); }
  }, { signal: ac.signal });

  prev.addEventListener('click', () => { setPlaying(false); setFrame(frame - 1); }, { signal: ac.signal });
  next.addEventListener('click', () => { setPlaying(false); setFrame(frame + 1); }, { signal: ac.signal });
  playBtn.addEventListener('click', () => setPlaying(!playing), { signal: ac.signal });
  rateBtn.addEventListener('click', () => {
    fps = fps === 12 ? 6 : 12;
    rateBtn.textContent = fps + ' FPS';
    rateBtn.classList.toggle('is-on', fps === 6);
    if (playing) setPlaying(true);
    paint();
  }, { signal: ac.signal });

  resize();
  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(resize);
    observer.observe(canvas);
  }
  paint();

  return () => {
    ac.abort();
    clearInterval(timer);
    if (observer) observer.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-fbs',
  componentName: 'FrameByFrameStepper'
});

export const mount = component.mount;
export const code = component.code;
export default component;

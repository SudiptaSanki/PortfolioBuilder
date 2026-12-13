import { define } from '../_kit.js';

/* 25 — Waveform scrub player
   A deterministic waveform drawn as bars, a playhead that runs in real
   time, and a scrub surface you can click or drag. Play, skip and seek all
   share one clock, and the timecode is the readout. */

export const meta = {
  slug: 'waveform-scrub-player',
  name: 'Waveform scrub player',
  group: 'Media, Audio & Playback UI',
  blurb: 'A deterministic waveform drawn as bars, a playhead that runs in real time, and a scrub surface you can click or drag. Play, skip and seek share one clock and the timecode is the readout.',
  hint: 'click to seek · play'
};

const html = `
<div class="gx-wsp__stage" data-stage>
  <div class="gx-wsp__meta"><span>PLAYER / 25</span><span data-read>00:00 / 03:24</span></div>
  <div class="gx-wsp__head">
    <p class="gx-wsp__eyebrow">NOW PLAYING</p>
    <h3 class="gx-wsp__title">Long exposure<br />for strings</h3>
    <p class="gx-wsp__artist">Mara Voss · Field Recordings, Vol. 2</p>
  </div>
  <div class="gx-wsp__wave" data-wave tabindex="0" role="slider" aria-label="Seek" aria-valuemin="0" aria-valuemax="204">
    <canvas class="gx-wsp__canvas" data-canvas></canvas>
    <span class="gx-wsp__head-mark" data-mark aria-hidden="true"></span>
  </div>
  <div class="gx-wsp__controls">
    <button class="gx-wsp__skip" type="button" data-back aria-label="Back fifteen seconds">&#8722;15</button>
    <button class="gx-wsp__play" type="button" data-play aria-pressed="false" aria-label="Play">
      <span class="gx-wsp__tri" aria-hidden="true"></span>
    </button>
    <button class="gx-wsp__skip" type="button" data-fwd aria-label="Forward fifteen seconds">+15</button>
    <span class="gx-wsp__time" data-time>00:00 / 03:24</span>
  </div>
</div>
`;

const css = `
.gx-wsp{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:linear-gradient(165deg,#121110,#0D0D0D 62%);container-type:inline-size;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-wsp *,.gx-wsp *::before,.gx-wsp *::after{box-sizing:border-box}
.gx-wsp__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:20px 22px}
.gx-wsp__meta{position:absolute;top:13px;left:22px;right:22px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-wsp__meta [data-read]{color:#FF5C39;font-variant-numeric:tabular-nums}
.gx-wsp__eyebrow{margin:0 0 3px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.22em;color:#FF5C39}
.gx-wsp__title{margin:0 0 3px;font-size:clamp(19px,5cqi,26px);font-weight:500;line-height:1.02;letter-spacing:-.035em}
.gx-wsp__artist{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8A8B84}
.gx-wsp__wave{position:relative;height:clamp(74px,22cqi,104px);margin:16px 0 14px;cursor:pointer;outline:none;
  touch-action:none;border-top:1px solid rgba(242,239,233,.1);border-bottom:1px solid rgba(242,239,233,.1)}
.gx-wsp__wave:focus-visible{box-shadow:0 0 0 1px #FF5C39}
.gx-wsp__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.gx-wsp__head-mark{position:absolute;top:0;bottom:0;left:0;width:1px;background:#FF5C39;box-shadow:0 0 12px rgba(255,92,57,.8);
  pointer-events:none;transform:translateX(0)}
.gx-wsp__head-mark:before{content:"";position:absolute;top:-4px;left:-3px;width:7px;height:7px;background:#FF5C39;
  clip-path:polygon(50% 100%,0 0,100% 0)}
.gx-wsp__controls{display:flex;align-items:center;gap:8px}
.gx-wsp__skip{appearance:none;border:1px solid rgba(242,239,233,.18);background:transparent;color:#8A8B84;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;height:28px;padding:0 7px;cursor:pointer;
  transition:.2s}
.gx-wsp__skip:hover{color:#F2EFE9;border-color:rgba(242,239,233,.42)}
.gx-wsp__skip:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-wsp__play{appearance:none;width:38px;height:38px;border-radius:50%;border:1px solid #FF5C39;background:#FF5C39;
  color:#1A0A06;display:grid;place-items:center;cursor:pointer;transition:.2s}
.gx-wsp__play:hover{box-shadow:0 0 0 4px rgba(255,92,57,.16)}
.gx-wsp__play:focus-visible{outline:none;box-shadow:0 0 0 2px #F2EFE9}
.gx-wsp__play.is-on{background:transparent;color:#FF5C39}
.gx-wsp__tri{display:block;width:0;height:0;border-left:9px solid currentColor;border-top:5.5px solid transparent;
  border-bottom:5.5px solid transparent;margin-left:2px}
.gx-wsp__play.is-on .gx-wsp__tri{width:9px;height:11px;border:0;border-left:3px solid currentColor;
  border-right:3px solid currentColor;margin-left:0;background:transparent}
.gx-wsp__time{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;color:#8A8B84;
  font-variant-numeric:tabular-nums}
@media (max-width:520px){.gx-wsp__stage{padding:18px 14px}.gx-wsp__meta{left:14px;right:14px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden bg-[#0D0D0D] px-5 py-4 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>PLAYER / 25</span><span class="tabular-nums text-[#FF5C39]" data-read>00:00 / 03:24</span>
  </div>
  <p class="mb-1 mt-0 font-mono text-[7.5px] tracking-[0.22em] text-[#FF5C39]">NOW PLAYING</p>
  <h3 class="mb-1 mt-0 text-[clamp(19px,5cqi,26px)] font-medium leading-[1.02] tracking-[-0.035em]">Long exposure<br />for strings</h3>
  <p class="m-0 font-mono text-[7.5px] tracking-[0.08em] text-[#8A8B84]">Mara Voss · Field Recordings, Vol. 2</p>
  <div class="relative my-4 h-[clamp(74px,22cqi,104px)] cursor-pointer border-y border-[rgba(242,239,233,0.1)] [touch-action:none]" data-wave tabindex="0" role="slider" aria-label="Seek" aria-valuemin="0" aria-valuemax="204">
    <canvas class="absolute inset-0 block h-full w-full" data-canvas></canvas>
    <span class="pointer-events-none absolute inset-y-0 left-0 w-px -translate-x-0 bg-[#FF5C39] shadow-[0_0_12px_rgba(255,92,57,0.8)]" data-mark aria-hidden="true"></span>
  </div>
  <div class="flex items-center gap-2">
    <button class="h-7 border border-[rgba(242,239,233,0.18)] bg-transparent px-1.5 font-mono text-[8px] tracking-[0.1em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.42)] hover:text-[#F2EFE9]" type="button" data-back aria-label="Back fifteen seconds">&#8722;15</button>
    <button class="grid h-[38px] w-[38px] place-items-center rounded-full border border-[#FF5C39] bg-[#FF5C39] text-[#1A0A06] transition hover:shadow-[0_0_0_4px_rgba(255,92,57,0.16)]" type="button" data-play aria-pressed="false" aria-label="Play">
      <span class="ml-0.5 block h-0 w-0 border-b-[5.5px] border-l-[9px] border-t-[5.5px] border-b-transparent border-l-current border-t-transparent" aria-hidden="true"></span>
    </button>
    <button class="h-7 border border-[rgba(242,239,233,0.18)] bg-transparent px-1.5 font-mono text-[8px] tracking-[0.1em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.42)] hover:text-[#F2EFE9]" type="button" data-fwd aria-label="Forward fifteen seconds">+15</button>
    <span class="ml-auto font-mono text-[8px] tabular-nums tracking-[0.12em] text-[#8A8B84]" data-time>00:00 / 03:24</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="waveform-scrub-player"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="waveform-scrub-player"] [data-play].is-on{background:transparent;color:#FF5C39}
div[data-gx="waveform-scrub-player"] [data-play].is-on span{width:9px;height:11px;margin-left:0;border-top:0;border-bottom:0;border-left:3px solid currentColor;border-right:3px solid currentColor;background:transparent}
`;

function setup(root) {
  const wave = root.querySelector('[data-wave]');
  const canvas = root.querySelector('[data-canvas]');
  const mark = root.querySelector('[data-mark]');
  const playBtn = root.querySelector('[data-play]');
  const read = root.querySelector('[data-read]');
  const time = root.querySelector('[data-time]');
  const back = root.querySelector('[data-back]');
  const fwd = root.querySelector('[data-fwd]');
  if (!wave || !canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const duration = 204;
  let position = 0;
  let playing = false;
  let raf = 0;
  let last = 0;
  let width = 0;
  let height = 0;
  let observer = null;
  const bars = 96;
  const heights = [];
  for (let i = 0; i < bars; i += 1) {
    const a = Math.sin(i * 0.67) * 0.34 + Math.sin(i * 0.21 + 1.3) * 0.36 + Math.sin(i * 2.3) * 0.12;
    heights.push(0.28 + Math.abs(a) * 0.72);
  }

  const clock = (seconds) => {
    const total = Math.max(0, Math.min(duration, Math.round(seconds)));
    const m = String(Math.floor(total / 60)).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    return m + ':' + s;
  };

  const resize = () => {
    const rect = wave.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = Math.max(2, Math.round(rect.width));
    height = Math.max(2, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const gap = 2;
    const barW = Math.max(1, width / bars - gap);
    const progress = position / duration;
    for (let i = 0; i < bars; i += 1) {
      const x = i * (barW + gap);
      const h = heights[i] * height * 0.82;
      const y = (height - h) / 2;
      const played = i / bars <= progress;
      ctx.fillStyle = played ? '#FF5C39' : i % 7 === 0 ? 'rgba(242,239,233,.34)' : 'rgba(242,239,233,.2)';
      ctx.fillRect(x, y, barW, h);
    }
    mark.style.transform = 'translateX(' + (progress * width).toFixed(1) + 'px)';
    read.textContent = clock(position) + ' / ' + clock(duration);
    time.textContent = clock(position) + ' / ' + clock(duration);
    wave.setAttribute('aria-valuenow', String(Math.round(position)));
    wave.setAttribute('aria-valuetext', clock(position));
  };

  const frame = (now) => {
    if (!last) last = now;
    const dt = (now - last) / 1000;
    last = now;
    if (playing) {
      position += dt * 6;
      if (position >= duration) { position = duration; setPlaying(false); }
      draw();
    }
    raf = requestAnimationFrame(frame);
  };

  const setPlaying = (next) => {
    playing = next;
    playBtn.classList.toggle('is-on', playing);
    playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    if (playing && position >= duration) position = 0;
  };

  const seek = (clientX) => {
    const rect = wave.getBoundingClientRect();
    position = Math.min(duration, Math.max(0, ((clientX - rect.left) / rect.width) * duration));
    draw();
  };

  wave.addEventListener('pointerdown', (event) => {
    seek(event.clientX);
    try { wave.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
  }, { signal: ac.signal });
  wave.addEventListener('pointermove', (event) => {
    if (event.buttons === 1) seek(event.clientX);
  }, { signal: ac.signal });
  wave.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); position = Math.min(duration, position + 5); draw(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); position = Math.max(0, position - 5); draw(); }
    if (event.key === 'Home') { position = 0; draw(); }
    if (event.key === 'End') { position = duration; draw(); }
    if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); setPlaying(!playing); }
  }, { signal: ac.signal });

  playBtn.addEventListener('click', () => setPlaying(!playing), { signal: ac.signal });
  back.addEventListener('click', () => { position = Math.max(0, position - 15); draw(); }, { signal: ac.signal });
  fwd.addEventListener('click', () => { position = Math.min(duration, position + 15); draw(); }, { signal: ac.signal });

  resize();
  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(() => { resize(); draw(); });
    observer.observe(wave);
  }
  draw();
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-wsp',
  componentName: 'WaveformScrubPlayer'
});

export const mount = component.mount;
export const code = component.code;
export default component;

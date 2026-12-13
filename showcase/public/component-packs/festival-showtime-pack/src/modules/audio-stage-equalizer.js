import { define } from '../_kit.js';

/* 19 — Audio stage equalizer
   A silent oscillator feeds an AnalyserNode; the canvas draws 32 bands
   from the live frequency data. No sound leaves the page (gain 0), and a
   synthetic fallback keeps the stage alive where audio is blocked. */

export const meta = {
  slug: 'audio-stage-equalizer',
  name: 'Audio stage equalizer',
  group: 'Interactive & Showtime',
  blurb: 'A muted Web Audio oscillator drives a live 32-band canvas equalizer, with a synthetic fallback and a play toggle.',
  hint: 'press play, then stop'
};

const html = `
<div class="fx-eq">
  <div class="fx-eq__head">
    <div>
      <p class="fx-eq__kicker">RIVERSIDE · CHANNEL 2</p>
      <p class="fx-eq__title">Low Fog — live</p>
    </div>
    <span class="fx-eq__bpm">98 BPM</span>
  </div>

  <div class="fx-eq__screen">
    <canvas class="fx-eq__canvas" data-canvas aria-label="Live frequency bands" role="img"></canvas>
    <div class="fx-eq__peaks" aria-hidden="true"></div>
    <span class="fx-eq__scale" aria-hidden="true">40 Hz — 16 kHz</span>
  </div>

  <div class="fx-eq__foot">
    <button class="fx-eq__play" type="button" data-play aria-pressed="false">
      <span class="fx-eq__icon" aria-hidden="true"></span>
      <span data-play-label>Play stage</span>
    </button>
    <p class="fx-eq__read" data-read>IDLE · 32 BANDS · MUTED</p>
  </div>
</div>
`;

const css = `
.fx-eq{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  padding:13px 16px 12px}
.fx-eq *,.fx-eq *::before,.fx-eq *::after{box-sizing:border-box}
.fx-eq__head{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:9px}
.fx-eq__kicker{margin:0 0 2px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.2em;color:#8492A2}
.fx-eq__title{margin:0;font-size:14px;font-weight:500;letter-spacing:-.02em}
.fx-eq__bpm{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.1em;color:#C8FF00;
  border:1px solid rgba(200,255,0,.4);border-radius:2px;padding:2px 5px}
.fx-eq__screen{position:relative;flex:1;min-height:0;border:1px solid rgba(233,239,246,.14);
  background:linear-gradient(180deg,#0B1016,#101822);overflow:hidden}
.fx-eq__screen::before{content:'';position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(0deg,rgba(233,239,246,.045) 0 1px,transparent 1px 18px)}
.fx-eq__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-eq__peaks{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(ellipse at 50% 120%,rgba(236,72,153,.22),transparent 62%)}
.fx-eq__scale{position:absolute;left:6px;bottom:4px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:5.5px;letter-spacing:.1em;color:#5B6878}
.fx-eq__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:9px}
.fx-eq__play{appearance:none;cursor:pointer;border:1px solid #C8FF00;background:#C8FF00;color:#0D1117;
  border-radius:999px;padding:7px 12px;display:inline-flex;align-items:center;gap:7px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;font-weight:600;
  transition:background .2s,color .2s}
.fx-eq__play:hover{filter:brightness(1.08)}
.fx-eq__play:focus-visible{outline:2px solid #E9EFF6;outline-offset:3px}
.fx-eq__play.is-on{background:transparent;color:#C8FF00}
.fx-eq__icon{width:0;height:0;border-left:7px solid currentColor;border-top:4.5px solid transparent;
  border-bottom:4.5px solid transparent;display:inline-block}
.fx-eq__play.is-on .fx-eq__icon{width:7px;height:8px;border:0;background:currentColor;
  clip-path:polygon(0 0,35% 0,35% 100%,0 100%,65% 0,100% 0,100% 100%,65% 100%)}
.fx-eq__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.12em;
  color:#5B6878;text-align:right}
.fx-eq__read.is-on{color:#EC4899}
@media (prefers-reduced-motion:reduce){.fx-eq__play{transition:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0D1117] px-4 pb-3 pt-3.5 text-[#E9EFF6] font-sans">
  <div class="mb-2 flex items-start justify-between">
    <div>
      <p class="mb-0.5 mt-0 font-mono text-[6.5px] tracking-[0.2em] text-[#8492A2]">RIVERSIDE · CHANNEL 2</p>
      <p class="m-0 text-[14px] font-medium tracking-[-0.02em]">Low Fog — live</p>
    </div>
    <span class="rounded-sm border border-[rgba(200,255,0,0.4)] px-[5px] py-0.5 font-mono text-[7px] tracking-[0.1em] text-[#C8FF00]">98 BPM</span>
  </div>

  <div class="relative min-h-0 flex-1 overflow-hidden border border-[rgba(233,239,246,0.14)] bg-[linear-gradient(180deg,#0B1016,#101822)]">
    <canvas class="absolute inset-0 block h-full w-full" data-canvas aria-label="Live frequency bands" role="img"></canvas>
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(236,72,153,0.22),transparent_62%)]" aria-hidden="true"></div>
    <span class="absolute bottom-1 left-1.5 font-mono text-[5.5px] tracking-[0.1em] text-[#5B6878]" aria-hidden="true">40 Hz — 16 kHz</span>
  </div>

  <div class="mt-2 flex items-center justify-between gap-2.5">
    <button class="fx-eq__play inline-flex cursor-pointer appearance-none items-center gap-[7px] rounded-full border border-[#C8FF00] bg-[#C8FF00] px-3 py-[7px] font-mono text-[7.5px] font-semibold tracking-[0.1em] text-[#0D1117] hover:brightness-110" type="button" data-play aria-pressed="false">
      <span class="fx-eq__icon inline-block h-0 w-0 border-b-[4.5px] border-l-[7px] border-t-[4.5px] border-b-transparent border-t-transparent border-l-current" aria-hidden="true"></span>
      <span data-play-label>Play stage</span>
    </button>
    <p class="m-0 text-right font-mono text-[6px] tracking-[0.12em] text-[#5B6878]" data-read>IDLE · 32 BANDS · MUTED</p>
  </div>
</div>
`;

const twCss = `
.fx-eq__canvas{display:block}
.fx-eq__play.is-on{background:transparent;color:#C8FF00}
.fx-eq__play:focus-visible{outline:2px solid #E9EFF6;outline-offset:3px}
.fx-eq__read.is-on{color:#EC4899}
@media (prefers-reduced-motion:reduce){.fx-eq__play{transition:none}}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const play = root.querySelector('[data-play]');
  const read = root.querySelector('[data-read]');
  const label = root.querySelector('[data-play-label]') || root.querySelector('[data-play-label]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ac = new AbortController();
  const signal = ac.signal;
  const ctx = canvas.getContext('2d');
  let audio = null;
  let analyser = null;
  let gain = null;
  let oscA = null;
  let oscB = null;
  let data = null;
  let playing = false;
  let raf = 0;
  let observer = null;
  let smooth = new Array(32).fill(0);
  let dpr = 1;

  function resize() {
    const box = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.round(box.width * dpr));
    canvas.height = Math.max(1, Math.round(box.height * dpr));
    draw();
  }

  function levels() {
    if (analyser && data && playing) {
      analyser.getByteFrequencyData(data);
      return Array.from({ length: 32 }, (_, i) => {
        const low = Math.floor(Math.pow(i / 32, 1.5) * 96);
        const value = data[low] || 0;
        return value / 255;
      });
    }
    if (playing) {
      return Array.from({ length: 32 }, (_, i) => {
        const wave = Math.sin(i * 0.55 + Date.now() / 420) * 0.5 + 0.5;
        return 0.12 + wave * 0.5 * (1 - i / 44);
      });
    }
    return Array.from({ length: 32 }, (_, i) => 0.05 + Math.abs(Math.sin(i * 0.72)) * 0.2 +
      Math.abs(Math.sin(i * 0.27 + 1.4)) * 0.07);
  }

  function draw() {
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const values = levels();
    const gap = Math.max(1, Math.round(2 * dpr));
    const barW = (w - gap * 33) / 32;
    values.forEach((value, i) => {
      smooth[i] += (value - smooth[i]) * 0.24;
      const height = Math.max(2 * dpr, smooth[i] * (h - 22 * dpr));
      const x = gap + i * (barW + gap);
      const y = h - height - 8 * dpr;
      const gradient = ctx.createLinearGradient(0, y, 0, h);
      const cool = i < 12 ? '200,255,0' : i < 22 ? '55,230,210' : '236,72,153';
      gradient.addColorStop(0, 'rgba(' + cool + ',0.95)');
      gradient.addColorStop(1, 'rgba(' + cool + ',0.22)');
      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, barW, height);
      ctx.fillStyle = 'rgba(233,239,246,.55)';
      ctx.fillRect(x, Math.max(8 * dpr, y - 4 * dpr), barW, 1.5 * dpr);
    });
  }

  function loop() {
    draw();
    raf = window.requestAnimationFrame(loop);
  }

  function startLoop() {
    if (raf) return;
    raf = window.requestAnimationFrame(loop);
  }

  function stopLoop(timeout) {
    window.setTimeout(() => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      draw();
    }, timeout || 0);
  }

  function startAudio() {
    if (!audio) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try {
        audio = new AC();
        analyser = audio.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.75;
        data = new Uint8Array(analyser.frequencyBinCount);
        gain = audio.createGain();
        gain.gain.value = 0.0001;
        oscA = audio.createOscillator();
        oscB = audio.createOscillator();
        oscA.type = 'sawtooth';
        oscB.type = 'sine';
        oscA.frequency.value = 55;
        oscB.frequency.value = 82.5;
        oscA.connect(analyser);
        oscB.connect(analyser);
        analyser.connect(gain);
        gain.connect(audio.destination);
        oscA.start();
        oscB.start();
      } catch (error) {
        audio = null;
        return false;
      }
    }
    if (audio.state === 'suspended' && audio.resume) audio.resume();
    return true;
  }

  function setPlaying(on) {
    playing = on;
    play.classList.toggle('is-on', on);
    play.setAttribute('aria-pressed', on ? 'true' : 'false');
    label.textContent = on ? 'Stop stage' : 'Play stage';
    read.textContent = on ? 'LIVE · 32 BANDS · SILENT FEED' : 'IDLE · 32 BANDS · MUTED';
    read.classList.toggle('is-on', on);
    if (on) {
      const ok = startAudio();
      if (!ok) read.textContent = 'LIVE · SYNTHETIC FALLBACK';
      startLoop();
    } else {
      stopLoop(reduce ? 0 : 260);
    }
  }

  play.addEventListener('click', () => setPlaying(!playing), { signal });

  if (window.ResizeObserver) {
    observer = new ResizeObserver(resize);
    observer.observe(canvas);
  } else {
    window.addEventListener('resize', resize, { signal });
  }

  window.setTimeout(resize, 30);

  return () => {
    ac.abort();
    if (raf) window.cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
    try {
      if (oscA) oscA.stop();
      if (oscB) oscB.stop();
      if (audio && audio.close) audio.close();
    } catch (error) { /* already closed */ }
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-eq',
  componentName: 'AudioStageEqualizer'
});

export const mount = component.mount;
export const code = component.code;
export default component;

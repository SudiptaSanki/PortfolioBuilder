import { define } from '../_kit.js';

/* 26 — Video ribbon
   A diagonal film strip drawn frame by frame on a canvas, with a
   play toggle and a scrub bar that seeks straight to any frame. */

export const meta = {
  slug: 'video-ribbon',
  name: 'Video ribbon',
  group: '10 Website Effects',
  blurb: 'A tilted film strip of procedural frames that plays, pauses and scrubs. One canvas draws every frame; the text band keeps moving underneath.',
  hint: 'press play, then drag the scrubber'
};

const html = `
<div class="gx-vr__stage" data-stage data-frame="18" data-playing="false">
  <div class="gx-vr__bar">
    <span class="gx-vr__brand">REEL 04</span>
    <span class="gx-vr__read" data-read>FRAME 018 / 120</span>
    <button class="gx-vr__play" type="button" data-play aria-pressed="false">
      <span data-playIcon>Play</span>
    </button>
  </div>

  <div class="gx-vr__bandWrap" data-bandWrap>
    <div class="gx-vr__band">
      <div class="gx-vr__ticker" aria-hidden="true">
        <span>REEL 04</span><span>120 FRAMES</span><span>24 FPS</span><span>PROCEDURAL</span>
        <span>REEL 04</span><span>120 FRAMES</span><span>24 FPS</span><span>PROCEDURAL</span>
      </div>
      <canvas class="gx-vr__canvas" data-canvas></canvas>
    </div>
  </div>

  <div class="gx-vr__scrub">
    <input type="range" min="0" max="119" value="18" step="1" data-range aria-label="Scrub frames" />
    <span class="gx-vr__time" data-time>00:00.75</span>
  </div>
</div>
`;

const css = `
.gx-vr{position:relative;width:100%;height:100%;overflow:hidden;background:#07090E;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-vr *,.gx-vr *::before,.gx-vr *::after{box-sizing:border-box}
.gx-vr__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-vr__bar{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid rgba(226,238,250,.1)}
.gx-vr__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-vr__read{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#9E8CFF}
.gx-vr__play{appearance:none;min-width:52px;border:1px solid rgba(158,140,255,.55);background:rgba(158,140,255,.12);
  color:#D6CFFF;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;
  text-transform:uppercase;padding:5px 9px;border-radius:2px;cursor:pointer}
.gx-vr__play:hover{background:rgba(158,140,255,.22)}
.gx-vr__play[aria-pressed="true"]{background:#9E8CFF;border-color:#9E8CFF;color:#140D2A}
.gx-vr__bandWrap{position:relative;flex:1;min-height:0;display:grid;place-items:center;overflow:hidden;
  cursor:ew-resize}
.gx-vr__band{position:relative;width:150%;transform:rotate(-8deg) translateZ(0);
  border-top:1px solid rgba(158,140,255,.28);border-bottom:1px solid rgba(158,140,255,.28);
  background:#0B0F16;box-shadow:0 24px 60px rgba(0,0,0,.6)}
.gx-vr__ticker{display:flex;gap:16px;white-space:nowrap;overflow:hidden;padding:4px 0;
  border-bottom:1px solid rgba(226,238,250,.08);background:rgba(158,140,255,.05)}
.gx-vr__ticker span{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.24em;
  color:#5C6B7C;animation:gx-vr-scroll 14s linear infinite}
@keyframes gx-vr-scroll{from{transform:translateX(0)}to{transform:translateX(-260px)}}
.gx-vr__canvas{display:block;width:100%;height:116px}
.gx-vr__scrub{display:flex;align-items:center;gap:10px;padding:12px 14px 14px}
.gx-vr__scrub input{appearance:none;flex:1;height:3px;background:#232C36;border-radius:2px;cursor:pointer}
.gx-vr__scrub input::-webkit-slider-thumb{appearance:none;width:11px;height:11px;border-radius:50%;
  background:#9E8CFF;border:1px solid #D6CFFF}
.gx-vr__scrub input::-moz-range-thumb{width:11px;height:11px;border:0;border-radius:50%;background:#9E8CFF}
.gx-vr__time{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;color:#8593A3;min-width:58px;
  text-align:right}
@media (prefers-reduced-motion:reduce){.gx-vr__ticker span{animation:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#07090E] text-[#E9EFF6]" data-stage data-frame="18" data-playing="false">
  <div class="flex items-center gap-2 border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">REEL 04</span>
    <span class="ml-auto font-mono text-[8px] tracking-[0.1em] text-[#9E8CFF]" data-read>FRAME 018 / 120</span>
    <button class="gx-vr__play min-w-[52px] rounded-sm border border-[rgba(158,140,255,0.55)] bg-[rgba(158,140,255,0.12)] px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#D6CFFF]" type="button" data-play aria-pressed="false"><span data-playIcon>Play</span></button>
  </div>
  <div class="relative grid min-h-0 flex-1 place-items-center overflow-hidden" data-bandWrap>
    <div class="gx-vr__band w-[150%] border-y border-[rgba(158,140,255,0.28)] bg-[#0B0F16] shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
      <div class="gx-vr__ticker flex gap-4 overflow-hidden border-b border-[rgba(226,238,250,0.08)] bg-[rgba(158,140,255,0.05)] py-1" aria-hidden="true">
        <span>REEL 04</span><span>120 FRAMES</span><span>24 FPS</span><span>PROCEDURAL</span><span>REEL 04</span><span>120 FRAMES</span><span>24 FPS</span><span>PROCEDURAL</span>
      </div>
      <canvas class="block h-[116px] w-full" data-canvas></canvas>
    </div>
  </div>
  <div class="flex items-center gap-2.5 px-3.5 pb-3.5 pt-3">
    <input class="h-[3px] flex-1 cursor-pointer appearance-none rounded-sm bg-[#232C36]" type="range" min="0" max="119" value="18" step="1" data-range aria-label="Scrub frames" />
    <span class="min-w-[58px] text-right font-mono text-[8px] tracking-[0.06em] text-[#8593A3]" data-time>00:00.75</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="video-ribbon"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-vr__band{transform:rotate(-8deg)}
.gx-vr__ticker span{font-family:'Commit Mono',monospace;font-size:6.5px;letter-spacing:.24em;color:#5C6B7C;animation:gx-vr-scroll 14s linear infinite}
@keyframes gx-vr-scroll{from{transform:translateX(0)}to{transform:translateX(-260px)}}
.gx-vr__play[aria-pressed="true"]{background:#9E8CFF;border-color:#9E8CFF;color:#140D2A}
.gx-vr__scrub input{appearance:none}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const wrap = root.querySelector('[data-bandWrap]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const range = root.querySelector('[data-range]');
  const time = root.querySelector('[data-time]');
  const play = root.querySelector('[data-play]');
  const playIcon = root.querySelector('[data-playIcon]');
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const signal = ac.signal;

  const TOTAL = 120;
  let frame = 18;
  let playing = false;
  let raf = 0;
  let acc = 0;
  let last = performance.now();
  let alive = true;

  function size() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function paint() {
    const w = canvas.width / (Math.min(2, window.devicePixelRatio || 1));
    const h = canvas.height / (Math.min(2, window.devicePixelRatio || 1));
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0B0F16';
    ctx.fillRect(0, 0, w, h);

    const cell = 74;
    const count = Math.ceil(w / cell) + 1;
    const offset = -((frame * 2.6) % cell);

    for (let i = 0; i < count; i += 1) {
      const x = offset + i * cell;
      const index = (frame + i) % TOTAL;
      const t = index / TOTAL;

      ctx.fillStyle = '#121A24';
      ctx.fillRect(x + 3, 8, cell - 6, h - 22);
      ctx.strokeStyle = 'rgba(158,140,255,.32)';
      ctx.strokeRect(x + 3.5, 8.5, cell - 7, h - 23);

      const hue = 158 + (index / TOTAL) * 150;
      const cx = x + cell / 2;
      const cy = h / 2 + Math.sin(t * 12.56) * 6;
      const r = 12 + Math.cos(t * 6.28) * 5;

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = 'hsla(' + hue + ', 68%, 58%, 0.85)';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(x + 8, h - 22);
      for (let px = 0; px <= cell - 16; px += 4) {
        const y = h - 22 - (Math.sin((px / cell) * 6.28 + t * 9) * 0.5 + 0.5) * 16;
        ctx.lineTo(x + 8 + px, y);
      }
      ctx.strokeStyle = 'rgba(233,239,246,.35)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = 'rgba(233,239,246,.32)';
      ctx.font = '7px "Commit Mono", ui-monospace, monospace';
      ctx.fillText(String(index).padStart(3, '0'), x + 7, 18);
    }

    ctx.fillStyle = 'rgba(158,140,255,.5)';
    ctx.fillRect(offset + frame * 0 + 0, 4, w, 1);
  }

  function label() {
    read.textContent = 'FRAME ' + String(frame).padStart(3, '0') + ' / ' + TOTAL;
    time.textContent = '00:' + (frame / 24).toFixed(2).padStart(5, '0');
    range.value = String(frame);
    stage.dataset.frame = String(frame);
  }

  function tick(now) {
    if (!alive) return;
    const dt = now - last;
    last = now;
    if (playing) {
      acc += dt;
      if (acc > 42) {
        acc = 0;
        frame = (frame + 1) % TOTAL;
        label();
      }
      paint();
    }
    raf = window.requestAnimationFrame(tick);
  }

  function setPlaying(next) {
    playing = next;
    play.setAttribute('aria-pressed', next ? 'true' : 'false');
    playIcon.textContent = next ? 'Pause' : 'Play';
    stage.dataset.playing = next ? 'true' : 'false';
  }

  play.addEventListener('click', () => setPlaying(!playing), { signal });

  range.addEventListener('input', () => {
    frame = Number(range.value) % TOTAL;
    label();
    paint();
  }, { signal });

  let dragging = false;
  wrap.addEventListener('pointerdown', (event) => {
    dragging = true;
    if (wrap.setPointerCapture) {
      try { wrap.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  wrap.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const rect = wrap.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    frame = Math.round(ratio * (TOTAL - 1));
    label();
    paint();
  }, { signal });

  document.addEventListener('pointerup', () => { dragging = false; }, { signal });

  const observer = new ResizeObserver(() => { size(); paint(); });
  observer.observe(canvas);

  size();
  label();
  paint();
  raf = window.requestAnimationFrame(tick);
  last = performance.now();

  return () => {
    alive = false;
    ac.abort();
    observer.disconnect();
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-vr',
  componentName: 'VideoRibbon'
});

export const mount = component.mount;
export const code = component.code;
export default component;

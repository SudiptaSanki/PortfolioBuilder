import { define } from '../_kit.js';

/* 14 — Swell wave player
   A minimal track player card with a live waveform scrubber. 56 rounded bars
   are generated from a seeded pattern per track; played bars ignite signal
   lime, the playhead bar gets a soft halo and the bars breathe while the
   transport runs. Nothing autoplays: the card starts paused, and Play,
   Prev / Next, and click-or-drag scrubbing drive a simulated transport. */

export const meta = {
  slug: 'swell-wave-player',
  name: 'Swell wave player',
  group: 'Tactile Cards & Media Controls',
  blurb: 'A minimal track player card with a live animated waveform scrubber. Fifty-six rounded bars are generated from a seeded pattern per track; played bars ignite signal lime, the bar under the playhead lifts with a soft halo and the unplayed side breathes while the simulated transport runs. Nothing autoplays — Play, Prev, Next and click-or-drag scrubbing drive the clock, and switching tracks reloads its own waveform and duration.',
  hint: 'press play · click or drag the wave to scrub · skip tracks'
};

const html = `
<div class="fx-swp__inner" data-root>
  <div class="fx-swp__card">
    <div class="fx-swp__top">
      <div class="fx-swp__art" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="fx-swp__meta">
        <p class="fx-swp__kicker">NOW CUED · NO AUTOPLAY</p>
        <h3 class="fx-swp__title" data-title>Low Tide, Slow Light</h3>
        <p class="fx-swp__artist" data-artist>Marlowe Sound · 2:48</p>
      </div>
      <span class="fx-swp__read" data-read>TRACK 1 / 3 · PAUSED</span>
    </div>

    <div class="fx-swp__wavewrap">
      <canvas class="fx-swp__wave" data-wave role="slider" tabindex="0" aria-label="Waveform scrubber" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></canvas>
      <div class="fx-swp__times"><span data-cur>0:00</span><span data-dur>2:48</span></div>
    </div>

    <div class="fx-swp__controls">
      <button class="fx-swp__skip" type="button" data-prev aria-label="Previous track">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 3v10M13 3.2 6 8l7 4.8V3.2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" /></svg>
      </button>
      <button class="fx-swp__play" type="button" data-play aria-pressed="false" aria-label="Play track">
        <svg class="fx-swp__icon-play" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 2.8 13 8l-8.5 5.2V2.8Z" fill="currentColor" /></svg>
        <svg class="fx-swp__icon-pause" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" /></svg>
      </button>
      <button class="fx-swp__skip" type="button" data-next aria-label="Next track">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M12.5 3v10M3 3.2 10 8l-7 4.8V3.2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" /></svg>
      </button>
      <span class="fx-swp__hint">DRAG THE WAVE TO SCRUB · SIMULATED TRANSPORT</span>
    </div>
  </div>
</div>
`;

const css = `
.fx-swp{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-swp,.fx-swp *,.fx-swp *::before,.fx-swp *::after{box-sizing:border-box}
.fx-swp__inner{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:18px;background:radial-gradient(90% 85% at 50% 36%,#141126 0%,#08090C 58%,#05060A 100%)}
.fx-swp__card{display:flex;flex-direction:column;gap:14px;width:min(100%,430px);padding:18px;border-radius:24px;border:1px solid rgba(244,244,241,.14);background:linear-gradient(170deg,rgba(22,20,36,.92),rgba(10,10,16,.96));box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 24px 50px rgba(0,0,0,.48)}
.fx-swp__top{display:flex;align-items:center;gap:12px}
.fx-swp__art{position:relative;width:54px;height:54px;flex:none;border-radius:15px;overflow:hidden;border:1px solid rgba(196,181,253,.28);background:radial-gradient(120% 120% at 20% 10%,#7C3AED,#241452 58%,#0B0818)}
.fx-swp__art i{position:absolute;left:-12%;right:-12%;height:18px;border-radius:50%;border:1.6px solid rgba(236,252,203,.66)}
.fx-swp__art i:nth-child(1){top:24px}
.fx-swp__art i:nth-child(2){top:30px;border-color:rgba(167,139,250,.6)}
.fx-swp__art i:nth-child(3){top:36px;border-color:rgba(236,252,203,.36)}
.fx-swp__meta{min-width:0;flex:1}
.fx-swp__kicker{margin:0 0 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;color:#A78BFA;white-space:nowrap}
.fx-swp__title{margin:0;font-size:18px;font-weight:600;letter-spacing:-.035em;line-height:1.12;color:#F4F4F1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-swp__artist{margin:3px 0 0;font-size:11px;color:#9BA3B4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-swp__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap;align-self:flex-start;padding-top:3px}
.fx-swp__wavewrap{border-radius:16px;border:1px solid rgba(244,244,241,.1);background:rgba(8,9,14,.72);padding:8px 8px 6px}
.fx-swp__wave{display:block;width:100%;height:92px;cursor:pointer;outline:none;touch-action:none;border-radius:10px}
.fx-swp__wave:focus-visible{outline:2px solid #A3E635;outline-offset:2px}
.fx-swp__times{display:flex;justify-content:space-between;padding:2px 4px 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.06em;color:#9BA3B4;font-variant-numeric:tabular-nums}
.fx-swp__controls{display:flex;align-items:center;gap:8px}
.fx-swp__skip{appearance:none;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:1px solid rgba(244,244,241,.18);background:rgba(244,244,241,.05);color:#D8D4E6;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-swp__skip:active{transform:scale(.93)}
.fx-swp__play{appearance:none;display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;border:0;background:linear-gradient(160deg,#C4B5FD,#A78BFA 52%,#7C3AED);color:#150C2E;cursor:pointer;outline:none;touch-action:manipulation;box-shadow:0 10px 24px rgba(124,58,237,.4),inset 0 1px 0 rgba(255,255,255,.5);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,box-shadow .3s}
.fx-swp__play:active{transform:scale(.93)}
.fx-swp__play[aria-pressed="true"]{background:linear-gradient(160deg,#ECFCCB,#A3E635 56%,#65A30D);color:#14200A;box-shadow:0 10px 24px rgba(163,230,53,.34),inset 0 1px 0 rgba(255,255,255,.55)}
.fx-swp__icon-pause{display:none}
.fx-swp__play[aria-pressed="true"] .fx-swp__icon-play{display:none}
.fx-swp__play[aria-pressed="true"] .fx-swp__icon-pause{display:block}
.fx-swp__skip:focus-visible,.fx-swp__play:focus-visible{outline:2px solid #A3E635;outline-offset:3px}
@media (hover:hover){
  .fx-swp__skip:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.55);background:rgba(167,139,250,.14);color:#F4F4F1}
  .fx-swp__play:hover{transform:translateY(-2px) scale(1.04)}
}
.fx-swp__hint{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6);text-align:right}
@container (max-width:400px){
  .fx-swp__inner{padding:10px}
  .fx-swp__card{padding:14px;gap:11px;border-radius:20px}
  .fx-swp__title{font-size:16px}
  .fx-swp__art{width:46px;height:46px;border-radius:13px}
  .fx-swp__wave{height:78px}
  .fx-swp__hint{display:none}
  .fx-swp__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-swp__skip,.fx-swp__play{transition:none !important}
}
`;

const twHtml = `
<div class="fx-swp__inner absolute inset-0 flex items-center justify-center overflow-hidden p-4" data-root>
  <div class="fx-swp__card flex w-[min(100%,430px)] flex-col gap-3.5 rounded-3xl p-[18px]">
    <div class="fx-swp__top flex items-center gap-3">
      <div class="fx-swp__art relative size-[54px] flex-none overflow-hidden rounded-[15px]" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="fx-swp__meta min-w-0 flex-1">
        <p class="fx-swp__kicker m-0 mb-1 whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.16em]">NOW CUED · NO AUTOPLAY</p>
        <h3 class="fx-swp__title m-0 truncate text-lg font-semibold" data-title>Low Tide, Slow Light</h3>
        <p class="fx-swp__artist m-0 mt-0.5 truncate text-[11px]" data-artist>Marlowe Sound · 2:48</p>
      </div>
      <span class="fx-swp__read self-start whitespace-nowrap pt-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.08em]" data-read>TRACK 1 / 3 · PAUSED</span>
    </div>

    <div class="fx-swp__wavewrap rounded-2xl px-2 pb-1.5 pt-2">
      <canvas class="fx-swp__wave block h-[92px] w-full cursor-pointer touch-none rounded-[10px]" data-wave role="slider" tabindex="0" aria-label="Waveform scrubber" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></canvas>
      <div class="fx-swp__times flex justify-between px-1 pt-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.06em]"><span data-cur>0:00</span><span data-dur>2:48</span></div>
    </div>

    <div class="fx-swp__controls flex items-center gap-2">
      <button class="fx-swp__skip inline-flex size-11 cursor-pointer touch-manipulation items-center justify-center rounded-full" type="button" data-prev aria-label="Previous track">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 3v10M13 3.2 6 8l7 4.8V3.2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" /></svg>
      </button>
      <button class="fx-swp__play inline-flex size-[52px] cursor-pointer touch-manipulation items-center justify-center rounded-full" type="button" data-play aria-pressed="false" aria-label="Play track">
        <svg class="fx-swp__icon-play" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 2.8 13 8l-8.5 5.2V2.8Z" fill="currentColor" /></svg>
        <svg class="fx-swp__icon-pause" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" /></svg>
      </button>
      <button class="fx-swp__skip inline-flex size-11 cursor-pointer touch-manipulation items-center justify-center rounded-full" type="button" data-next aria-label="Next track">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M12.5 3v10M3 3.2 10 8l-7 4.8V3.2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" /></svg>
      </button>
      <span class="fx-swp__hint ml-auto text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">DRAG THE WAVE TO SCRUB · SIMULATED TRANSPORT</span>
    </div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-wave]');
  const readEl = root.querySelector('[data-read]');
  const titleEl = root.querySelector('[data-title]');
  const artistEl = root.querySelector('[data-artist]');
  const curEl = root.querySelector('[data-cur]');
  const durEl = root.querySelector('[data-dur]');
  const playBtn = root.querySelector('[data-play]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const TRACKS = [
    { title: 'Low Tide, Slow Light', artist: 'Marlowe Sound', dur: 168, seed: 1.7 },
    { title: 'Glass Ferry', artist: 'Marlowe Sound', dur: 194, seed: 4.2 },
    { title: 'Kiln & Rain', artist: 'Marlowe Sound', dur: 142, seed: 8.6 }
  ];
  const BARS = 56;

  let W = 1, H = 1, dpr = 1;
  let idx = 0, playing = false, pos = 0, dragging = false;
  let clock = 0.8, raf = 0, last = 0, alive = true, visible = true;

  function fmt(sec) {
    const s = Math.max(0, Math.floor(sec));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  function barHeight(i, seed) {
    const env = 0.42 + 0.5 * Math.sin((i / (BARS - 1)) * Math.PI);
    const n1 = Math.abs(Math.sin(i * 0.71 * seed + seed * 2.3));
    const n2 = Math.abs(Math.sin(i * 0.23 + seed * 5.1));
    return Math.max(0.14, Math.min(1, env * (0.34 + 0.5 * n1 + 0.32 * n2)));
  }

  function measure() {
    const cr = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(80, cr.width);
    H = Math.max(40, cr.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(clock);
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const track = TRACKS[idx];
    const progress = pos / track.dur;
    const gap = 2;
    const bw = Math.max(2, (W - gap * (BARS - 1)) / BARS);
    const mid = H * 0.54;
    const maxH = H * 0.82;
    const head = progress * (BARS - 1);

    for (let i = 0; i < BARS; i += 1) {
      const h = barHeight(i, track.seed) * maxH;
      const x = i * (bw + gap);
      const played = i <= head;
      const dist = Math.abs(i - head);
      const near = Math.max(0, 1 - dist / 3.2);
      const live = playing && !reduce ? 1 + 0.1 * Math.sin(t * 7 + i * 0.9) * near : 1;
      const bh = h * live;
      const y = mid - bh * 0.72;
      const r = Math.min(bw * 0.5, 2.5);

      ctx.beginPath();
      ctx.moveTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.lineTo(x + bw - r, y);
      ctx.quadraticCurveTo(x + bw, y, x + bw, y + r);
      ctx.lineTo(x + bw, y + bh);
      ctx.lineTo(x, y + bh);
      ctx.closePath();

      if (played) {
        const k = 0.62 + near * 0.38;
        ctx.fillStyle = near > 0.35 ? 'rgba(236,252,203,' + k.toFixed(2) + ')' : 'rgba(163,230,53,' + (0.72 + near * 0.28).toFixed(2) + ')';
      } else {
        ctx.fillStyle = 'rgba(167,139,250,' + (0.28 + near * 0.34 + (1 - Math.abs(i / BARS - 0.5) * 2) * 0.12).toFixed(2) + ')';
      }
      ctx.fill();

      /* unplayed ghost bar underneath in slate */
      ctx.fillStyle = 'rgba(244,244,241,.07)';
      ctx.fillRect(x, mid + 1, bw, Math.max(1, H * 0.06));
    }

    /* playhead line */
    const hx = head * (bw + gap) + bw * 0.5;
    ctx.fillStyle = 'rgba(236,252,203,.9)';
    ctx.fillRect(hx - 0.75, H * 0.06, 1.5, H * 0.9);
    ctx.beginPath();
    ctx.arc(hx, H * 0.06, 3.2, 0, Math.PI * 2);
    ctx.fill();

    /* soft glow on the played side */
    const glow = ctx.createLinearGradient(0, 0, W, 0);
    glow.addColorStop(0, 'rgba(163,230,53,.1)');
    glow.addColorStop(Math.max(0.01, Math.min(0.99, progress)), 'rgba(163,230,53,.1)');
    glow.addColorStop(Math.max(0.02, Math.min(1, progress + 0.001)), 'rgba(163,230,53,0)');
    glow.addColorStop(1, 'rgba(163,230,53,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, H - 5, W, 4);
  }

  function paintRead() {
    const track = TRACKS[idx];
    readEl.textContent = 'TRACK ' + (idx + 1) + ' / ' + TRACKS.length + ' · ' + (playing ? 'PLAYING' : 'PAUSED');
    curEl.textContent = fmt(pos);
    durEl.textContent = fmt(track.dur);
    canvas.setAttribute('aria-valuenow', String(Math.round((pos / track.dur) * 100)));
    canvas.setAttribute('aria-valuetext', fmt(pos) + ' of ' + fmt(track.dur));
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    if (playing && !dragging) {
      pos += dt;
      if (pos >= TRACKS[idx].dur) { pos = TRACKS[idx].dur; setPlaying(false); }
    }
    draw(clock);
    paintRead();
    if (playing && visible) raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (raf || !visible) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function setPlaying(on) {
    playing = on;
    playBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    playBtn.setAttribute('aria-label', on ? 'Pause track' : 'Play track');
    paintRead();
    if (on) start(); else { stop(); draw(clock); }
  }

  function load(nextIdx, keepPlaying) {
    idx = (nextIdx + TRACKS.length) % TRACKS.length;
    const track = TRACKS[idx];
    pos = 0;
    titleEl.textContent = track.title;
    artistEl.textContent = track.artist + ' · ' + fmt(track.dur);
    draw(clock);
    paintRead();
    if (keepPlaying) start();
  }

  function scrubFrom(e) {
    const rect = canvas.getBoundingClientRect();
    const k = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    pos = k * TRACKS[idx].dur;
    draw(clock);
    paintRead();
  }

  function onPlay() { setPlaying(!playing); }
  function onPrev() { load(idx - 1, playing); }
  function onNext() { load(idx + 1, playing); }

  function onDown(e) {
    dragging = true;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    scrubFrom(e);
  }
  function onDrag(e) { if (dragging) scrubFrom(e); }
  function onUp(e) {
    if (!dragging) return;
    dragging = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    if (playing) start();
  }
  function onKey(e) {
    const step = 5;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); pos = Math.min(TRACKS[idx].dur, pos + step); draw(clock); paintRead(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); pos = Math.max(0, pos - step); draw(clock); paintRead(); }
    if (e.key === 'Home') { e.preventDefault(); pos = 0; draw(clock); paintRead(); }
    if (e.key === 'End') { e.preventDefault(); pos = TRACKS[idx].dur; draw(clock); paintRead(); }
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setPlaying(!playing); }
  }

  playBtn.addEventListener('click', onPlay);
  prevBtn.addEventListener('click', onPrev);
  nextBtn.addEventListener('click', onNext);
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onDrag);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('keydown', onKey);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(canvas); }
  else window.addEventListener('resize', measure);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) { if (playing) start(); } else stop();
      });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  load(0, false);
  measure();
  paintRead();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    playBtn.removeEventListener('click', onPlay);
    prevBtn.removeEventListener('click', onPrev);
    nextBtn.removeEventListener('click', onNext);
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onDrag);
    canvas.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('pointercancel', onUp);
    canvas.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-swp',
  componentName: 'SwellWavePlayer'
});

export const mount = component.mount;
export const code = component.code;
export default component;

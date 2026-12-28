import { define } from '../_kit.js';

/* 15 — Blur text scroller
   A vertical kinetic type wheel: the centred line is sharp, neighbours blur
   away, and the track advances on a timer or by tap, Next / Prev and arrows. */

export const meta = {
  slug: 'blur-text-scroller',
  name: 'Blur text scroller',
  group: 'iOS Blur, Stacks & Notifications',
  blurb: 'A vertical type scroller where the centre line stays sharp while lines above and below soften into blur; it advances automatically, on tap, with Next / Prev and arrow keys.',
  hint: 'auto-plays · tap the stage or press Next · Pause / Play available'
};

const html = `
<div class="fx-bts__inner" data-root>
  <div class="fx-bts__wash" aria-hidden="true"></div>
  <div class="fx-bts__top">
    <span class="fx-bts__tag"><i aria-hidden="true"></i>BLUR TEXT SCROLLER</span>
    <span class="fx-bts__read" data-read>LINE 01 / 05</span>
  </div>

  <div class="fx-bts__center">
    <span class="fx-bts__kicker" data-kicker>MOTION NOTES · 01</span>
    <button class="fx-bts__stage" type="button" data-stage aria-label="Advance to the next line">
      <span class="fx-bts__sheen" aria-hidden="true"></span>
      <span class="fx-bts__viewport">
        <span class="fx-bts__track" data-track>
          <span class="fx-bts__line is-active" data-line="0">Motion should feel</span>
          <span class="fx-bts__line" data-line="1">like a held breath —</span>
          <span class="fx-bts__line" data-line="2">then a clean release.</span>
          <span class="fx-bts__line" data-line="3">Weight, timing, rest.</span>
          <span class="fx-bts__line" data-line="4">Repeat until it disappears.</span>
        </span>
      </span>
      <span class="fx-bts__falloff" aria-hidden="true"></span>
    </button>

    <div class="fx-bts__controls">
      <button class="fx-bts__play" type="button" data-play aria-label="Pause autoplay">
        <span class="fx-bts__play-icon fx-bts__play-icon--pause" aria-hidden="true"><i></i><i></i></span>
        <span class="fx-bts__play-icon fx-bts__play-icon--run" aria-hidden="true"><i></i></span>
        <span data-play-label>Pause</span>
      </button>
      <div class="fx-bts__bars" aria-hidden="true">
        <i class="is-on" data-dot="0"></i><i data-dot="1"></i><i data-dot="2"></i><i data-dot="3"></i><i data-dot="4"></i>
      </div>
      <button class="fx-bts__next" type="button" data-next aria-label="Next line">
        Next line
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true"><path d="M3.2 8h9.2M8.8 4.2 12.6 8l-3.8 3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </div>
  </div>

  <p class="fx-bts__hint">AUTO-PLAYS · TAP THE STAGE OR PRESS NEXT · ARROWS ALSO STEP</p>
</div>
`;

const css = `
.fx-bts{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C14;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-bts,.fx-bts *,.fx-bts *::before,.fx-bts *::after{box-sizing:border-box}
.fx-bts__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-bts__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(64% 58% at 24% 18%,rgba(103,212,255,.13),transparent 66%),radial-gradient(64% 58% at 80% 82%,rgba(126,242,198,.12),transparent 66%),radial-gradient(50% 46% at 52% 50%,rgba(183,164,255,.1),transparent 74%)}
.fx-bts__wash::after{content:"";position:absolute;inset:0;opacity:.22;background-image:linear-gradient(rgba(246,248,253,.06) 1px,transparent 1px);background-size:100% 32px;mask-image:linear-gradient(to bottom,transparent,#000 28%,#000 72%,transparent)}
.fx-bts__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:5;pointer-events:none}
.fx-bts__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-bts__tag i{width:5px;height:5px;border-radius:50%;background:#B7A4FF;box-shadow:0 0 10px #B7A4FF}
.fx-bts__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#B7A4FF;font-variant-numeric:tabular-nums}

.fx-bts__center{position:relative;z-index:3;width:min(100%,470px);display:flex;flex-direction:column;align-items:center;gap:13px}
.fx-bts__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#67D4FF}
.fx-bts__stage{position:relative;display:block;width:100%;height:196px;padding:0;appearance:none;cursor:pointer;outline:none;overflow:hidden;border-radius:26px;
  border:1px solid rgba(246,248,253,.14);background:linear-gradient(155deg,rgba(24,32,53,.78),rgba(9,13,24,.92));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.11),0 18px 38px rgba(0,0,0,.34);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
  transition:border-color .35s,box-shadow .35s,transform .4s cubic-bezier(.2,1.35,.4,1)}
.fx-bts__stage:hover{border-color:rgba(183,164,255,.42);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 22px 44px rgba(0,0,0,.42),0 0 30px rgba(183,164,255,.12);transform:translateY(-2px)}
.fx-bts__stage:active{transform:translateY(0) scale(.992);transition-duration:.09s}
.fx-bts__stage:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-bts__sheen{position:absolute;inset:0;pointer-events:none;background:radial-gradient(240px circle at var(--mx,50%) var(--my,20%),rgba(255,255,255,.1),transparent 64%)}
.fx-bts__viewport{position:absolute;inset:0;overflow:hidden;display:block;
  -webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 24%,#000 76%,transparent 100%);
  mask-image:linear-gradient(to bottom,transparent 0%,#000 24%,#000 76%,transparent 100%)}
.fx-bts__track{position:absolute;left:0;top:0;width:100%;display:flex;flex-direction:column;will-change:transform;
  transition:transform .72s cubic-bezier(.18,1.04,.28,1)}
.fx-bts__line{display:flex;align-items:center;justify-content:center;height:56px;padding:0 22px;text-align:center;white-space:nowrap;
  font-size:clamp(20px,4.6cqw,28px);font-weight:600;letter-spacing:-.04em;color:#F6F8FD;
  filter:blur(5px);opacity:.22;transform:scale(.94);
  transition:filter .58s ease,opacity .5s ease,transform .62s cubic-bezier(.2,1.25,.35,1),color .4s}
.fx-bts__line.is-prev,.fx-bts__line.is-next{filter:blur(2.8px);opacity:.52;transform:scale(.975);color:#BCC7DD}
.fx-bts__line.is-active{filter:blur(0);opacity:1;transform:scale(1);color:#F6F8FD;text-shadow:0 4px 24px rgba(103,212,255,.16)}
.fx-bts__falloff{position:absolute;left:50%;bottom:9px;width:34px;height:3px;transform:translateX(-50%);border-radius:99px;background:rgba(246,248,253,.16);overflow:hidden}
.fx-bts__falloff::after{content:"";position:absolute;left:0;top:0;height:100%;width:var(--p,20%);border-radius:inherit;background:linear-gradient(90deg,#B7A4FF,#67D4FF);transition:width .5s cubic-bezier(.2,1.25,.3,1)}

.fx-bts__controls{display:flex;align-items:center;justify-content:center;gap:10px;width:100%}
.fx-bts__play,.fx-bts__next{display:inline-flex;align-items:center;gap:7px;appearance:none;cursor:pointer;outline:none;padding:8px 12px;border-radius:999px;
  border:1px solid rgba(246,248,253,.16);background:rgba(246,248,253,.055);color:#C8D2E6;font:500 11px 'Switzer',system-ui,sans-serif;letter-spacing:-.005em;
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-bts__play:hover,.fx-bts__next:hover{transform:translateY(-2px);background:rgba(246,248,253,.11);border-color:rgba(126,242,198,.46);color:#F6F8FD}
.fx-bts__play:active,.fx-bts__next:active{transform:scale(.94)}
.fx-bts__play:focus-visible,.fx-bts__next:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-bts__play-icon{position:relative;display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;color:#67D4FF}
.fx-bts__play-icon--pause i{width:2.2px;height:10px;border-radius:1px;background:currentColor;margin:0 1px}
.fx-bts__play-icon--run{display:none}
.fx-bts__play-icon--run i{width:0;height:0;border-top:5px solid transparent;border-bottom:5px solid transparent;border-left:7px solid currentColor;margin-left:2px}
.fx-bts.is-paused .fx-bts__play-icon--pause{display:none}
.fx-bts.is-paused .fx-bts__play-icon--run{display:inline-flex}
.fx-bts__bars{display:flex;align-items:center;gap:4px;margin:0 2px}
.fx-bts__bars i{width:5px;height:5px;border-radius:50%;background:rgba(246,248,253,.22);transition:width .38s cubic-bezier(.2,1.45,.4,1),background .3s}
.fx-bts__bars i.is-on{width:18px;border-radius:99px;background:linear-gradient(90deg,#B7A4FF,#67D4FF)}
.fx-bts__next svg{transition:transform .32s cubic-bezier(.2,1.55,.4,1)}
.fx-bts__next:hover svg{transform:translateX(3px)}
.fx-bts__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@container (max-width:420px){
  .fx-bts__inner{padding:44px 13px 18px}
  .fx-bts__stage{height:180px;border-radius:22px}
  .fx-bts__line{height:52px;font-size:20px;padding:0 13px}
  .fx-bts__controls{gap:7px}
  .fx-bts__play,.fx-bts__next{padding:7px 9px;font-size:10px}
  .fx-bts__bars{display:none}
  .fx-bts__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-bts__stage,.fx-bts__track,.fx-bts__line,.fx-bts__play,.fx-bts__next,.fx-bts__next svg,.fx-bts__bars i,.fx-bts__falloff::after{transition:none !important}
}
`;

const twHtml = `
<div class="fx-bts__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-bts__wash pointer-events-none absolute inset-0 bg-[radial-gradient(64%_58%_at_24%_18%,rgba(103,212,255,0.13),transparent_66%),radial-gradient(64%_58%_at_80%_82%,rgba(126,242,198,0.12),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[5] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#B7A4FF] shadow-[0_0_10px_#B7A4FF]" aria-hidden="true"></i>BLUR TEXT SCROLLER</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#B7A4FF]" data-read>LINE 01 / 05</span>
  </div>

  <div class="relative z-[3] flex w-[min(100%,470px)] flex-col items-center gap-[13px]">
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.15em] text-[#67D4FF]" data-kicker>MOTION NOTES · 01</span>
    <button class="fx-bts__stage relative block h-[196px] w-full cursor-pointer appearance-none overflow-hidden rounded-[26px] border border-white/15 bg-[linear-gradient(155deg,rgba(24,32,53,0.78),rgba(9,13,24,0.92))] p-0 outline-none backdrop-blur-xl" type="button" data-stage aria-label="Advance to the next line">
      <span class="fx-bts__sheen pointer-events-none absolute inset-0" aria-hidden="true"></span>
      <span class="fx-bts__viewport absolute inset-0 block overflow-hidden">
        <span class="fx-bts__track absolute left-0 top-0 flex w-full flex-col will-change-transform" data-track>
          <span class="fx-bts__line is-active flex h-14 items-center justify-center whitespace-nowrap px-[22px] text-center text-[clamp(20px,4.6cqw,28px)] font-semibold tracking-[-0.04em] text-[#F6F8FD]" data-line="0">Motion should feel</span>
          <span class="fx-bts__line flex h-14 items-center justify-center whitespace-nowrap px-[22px] text-center text-[clamp(20px,4.6cqw,28px)] font-semibold tracking-[-0.04em] text-[#F6F8FD]" data-line="1">like a held breath —</span>
          <span class="fx-bts__line flex h-14 items-center justify-center whitespace-nowrap px-[22px] text-center text-[clamp(20px,4.6cqw,28px)] font-semibold tracking-[-0.04em] text-[#F6F8FD]" data-line="2">then a clean release.</span>
          <span class="fx-bts__line flex h-14 items-center justify-center whitespace-nowrap px-[22px] text-center text-[clamp(20px,4.6cqw,28px)] font-semibold tracking-[-0.04em] text-[#F6F8FD]" data-line="3">Weight, timing, rest.</span>
          <span class="fx-bts__line flex h-14 items-center justify-center whitespace-nowrap px-[22px] text-center text-[clamp(20px,4.6cqw,28px)] font-semibold tracking-[-0.04em] text-[#F6F8FD]" data-line="4">Repeat until it disappears.</span>
        </span>
      </span>
      <span class="absolute bottom-[9px] left-1/2 h-[3px] w-[34px] -translate-x-1/2 overflow-hidden rounded-full bg-white/15" aria-hidden="true"><i class="block h-full w-[var(--p,20%)] rounded-full bg-[linear-gradient(90deg,#B7A4FF,#67D4FF)]"></i></span>
    </button>

    <div class="flex w-full items-center justify-center gap-2.5">
      <button class="fx-bts__play inline-flex cursor-pointer appearance-none items-center gap-[7px] rounded-full border border-white/15 bg-white/5 px-3 py-2 text-[11px] font-medium text-[#C8D2E6] outline-none backdrop-blur-xl" type="button" data-play aria-label="Pause autoplay">
        <span class="fx-bts__play-icon fx-bts__play-icon--pause inline-flex size-3.5 items-center justify-center text-[#67D4FF]" aria-hidden="true"><i class="mx-px h-2.5 w-[2.2px] rounded-sm bg-current"></i><i class="mx-px h-2.5 w-[2.2px] rounded-sm bg-current"></i></span>
        <span class="fx-bts__play-icon fx-bts__play-icon--run hidden size-3.5 items-center justify-center text-[#67D4FF]" aria-hidden="true"><i class="ml-0.5 border-y-[5px] border-l-[7px] border-y-transparent border-l-current"></i></span>
        <span data-play-label>Pause</span>
      </button>
      <div class="mx-0.5 flex items-center gap-1" aria-hidden="true"><i class="fx-bts__dot h-[5px] w-[18px] rounded-full bg-[linear-gradient(90deg,#B7A4FF,#67D4FF)]" data-dot="0"></i><i class="fx-bts__dot size-[5px] rounded-full bg-white/20" data-dot="1"></i><i class="fx-bts__dot size-[5px] rounded-full bg-white/20" data-dot="2"></i><i class="fx-bts__dot size-[5px] rounded-full bg-white/20" data-dot="3"></i><i class="fx-bts__dot size-[5px] rounded-full bg-white/20" data-dot="4"></i></div>
      <button class="fx-bts__next inline-flex cursor-pointer appearance-none items-center gap-[7px] rounded-full border border-white/15 bg-white/5 px-3 py-2 text-[11px] font-medium text-[#C8D2E6] outline-none backdrop-blur-xl" type="button" data-next aria-label="Next line">Next line <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true"><path d="M3.2 8h9.2M8.8 4.2 12.6 8l-3.8 3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">AUTO-PLAYS · TAP THE STAGE OR PRESS NEXT · ARROWS ALSO STEP</p>
</div>
`;

const twCss = `
.fx-bts__stage{box-shadow:inset 0 1px 0 rgba(255,255,255,0.11),0 18px 38px rgba(0,0,0,0.34);backdrop-filter:blur(18px);transition:border-color 0.35s,box-shadow 0.35s,transform 0.4s cubic-bezier(0.2,1.35,0.4,1)}
.fx-bts__stage:hover{border-color:rgba(183,164,255,0.42);box-shadow:inset 0 1px 0 rgba(255,255,255,0.16),0 22px 44px rgba(0,0,0,0.42),0 0 30px rgba(183,164,255,0.12);transform:translateY(-2px)}
.fx-bts__stage:active{transform:translateY(0) scale(0.992);transition-duration:0.09s}
.fx-bts__stage:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-bts__sheen{background:radial-gradient(240px circle at var(--mx,50%) var(--my,20%),rgba(255,255,255,0.1),transparent 64%)}
.fx-bts__viewport{-webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 24%,#000 76%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0%,#000 24%,#000 76%,transparent 100%)}
.fx-bts__track{transition:transform 0.72s cubic-bezier(0.18,1.04,0.28,1)}
.fx-bts__line{filter:blur(5px);opacity:0.22;transform:scale(0.94);transition:filter 0.58s ease,opacity 0.5s ease,transform 0.62s cubic-bezier(0.2,1.25,0.35,1),color 0.4s}
.fx-bts__line.is-prev,.fx-bts__line.is-next{filter:blur(2.8px);opacity:0.52;transform:scale(0.975);color:#BCC7DD}
.fx-bts__line.is-active{filter:blur(0);opacity:1;transform:scale(1);color:#F6F8FD;text-shadow:0 4px 24px rgba(103,212,255,0.16)}
.fx-bts__play,.fx-bts__next{transition:transform 0.32s cubic-bezier(0.2,1.5,0.4,1),background 0.25s,border-color 0.25s,color 0.25s}
.fx-bts__play:hover,.fx-bts__next:hover{transform:translateY(-2px);background:rgba(246,248,253,0.11);border-color:rgba(126,242,198,0.46);color:#F6F8FD}
.fx-bts__play:active,.fx-bts__next:active{transform:scale(0.94)}
.fx-bts__play:focus-visible,.fx-bts__next:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-bts.is-paused .fx-bts__play-icon--pause{display:none}
.fx-bts.is-paused .fx-bts__play-icon--run{display:inline-flex}
.fx-bts__dot{width:5px;height:5px;border-radius:50%;background:rgba(246,248,253,0.22);transition:width 0.38s cubic-bezier(0.2,1.45,0.4,1),background 0.3s}
.fx-bts__dot.is-on{width:18px;border-radius:99px;background:linear-gradient(90deg,#B7A4FF,#67D4FF)}
.fx-bts__next svg{transition:transform 0.32s cubic-bezier(0.2,1.55,0.4,1)}
.fx-bts__next:hover svg{transform:translateX(3px)}
@media (prefers-reduced-motion:reduce){.fx-bts__stage,.fx-bts__track,.fx-bts__line,.fx-bts__play,.fx-bts__next,.fx-bts__next svg,.fx-bts__dot{transition:none !important}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const track = root.querySelector('[data-track]');
  const lines = Array.from(root.querySelectorAll('[data-line]'));
  const play = root.querySelector('[data-play]');
  const playLabel = root.querySelector('[data-play-label]');
  const next = root.querySelector('[data-next]');
  const read = root.querySelector('[data-read]');
  const kicker = root.querySelector('[data-kicker]');
  const dots = Array.from(root.querySelectorAll('[data-dot]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEP = 56;
  let index = 0;
  let playing = !reduce;
  let timer = 0;

  function paint() {
    const offset = STEP - index * STEP;
    track.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
    lines.forEach((line, i) => {
      const dist = Math.abs(i - index);
      line.classList.toggle('is-active', dist === 0);
      line.classList.toggle('is-prev', i === index - 1);
      line.classList.toggle('is-next', i === index + 1);
    });
    dots.forEach((dot, i) => dot.classList.toggle('is-on', i === index));
    read.textContent = 'LINE 0' + (index + 1) + ' / 0' + lines.length;
    kicker.textContent = 'MOTION NOTES · 0' + (index + 1);
    root.style.setProperty('--p', (((index + 1) / lines.length) * 100).toFixed(0) + '%');
    root.classList.toggle('is-paused', !playing);
    play.setAttribute('aria-label', playing ? 'Pause autoplay' : 'Play autoplay');
    playLabel.textContent = playing ? 'Pause' : 'Play';
  }

  function schedule() {
    window.clearInterval(timer);
    if (!playing || reduce) return;
    timer = window.setInterval(() => {
      advance(1, false);
    }, 2500);
  }

  function advance(direction, manual) {
    const total = lines.length;
    let nextIndex = index + direction;
    if (nextIndex < 0) nextIndex = total - 1;
    if (nextIndex >= total) nextIndex = 0;
    const wrap = Math.abs(nextIndex - index) > 1;
    if (wrap) {
      track.style.transition = 'none';
      index = nextIndex;
      paint();
      void track.offsetWidth;
      track.style.transition = '';
    } else {
      index = nextIndex;
      paint();
    }
    if (manual) schedule();
  }

  function onPlay() {
    playing = !playing;
    paint();
    schedule();
  }

  function onKey(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      advance(1, true);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      advance(-1, true);
    }
  }

  function onMove(event) {
    const rect = stage.getBoundingClientRect();
    stage.style.setProperty('--mx', Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)).toFixed(1) + '%');
    stage.style.setProperty('--my', Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)).toFixed(1) + '%');
  }

  stage.addEventListener('click', () => advance(1, true));
  play.addEventListener('click', onPlay);
  next.addEventListener('click', () => advance(1, true));
  root.addEventListener('keydown', onKey);
  stage.addEventListener('pointermove', onMove);
  paint();
  schedule();

  return () => {
    window.clearInterval(timer);
    stage.removeEventListener('pointermove', onMove);
    root.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bts',
  componentName: 'BlurTextScroller'
});

export const mount = component.mount;
export const code = component.code;
export default component;

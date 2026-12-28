import { define } from '../_kit.js';

/* 12 — Auto-tour unzip scrubber
   "Unzip it for me": five milestone stops along a progress scrubber. Play
   advances through the stops on a timer while the unzip bar fills and the
   readout names the current stop; clicking a stop, clicking the track or the
   arrow keys scrubs directly. */

export const meta = {
  slug: 'auto-tour-unzip-scrubber',
  name: 'Auto-tour unzip scrubber',
  group: 'Unzip & Desktop Metaphors',
  blurb: 'A single Unzip tour control: Play steps through five milestones on a timer while the folder bar fills and the readout names each stop. Clicking a stop, clicking the track or stepping with the arrow keys scrubs directly to any milestone.',
  hint: 'press Play for the auto tour · click a stop to scrub'
};

const STOPS = [
  { label: 'Cover opens', note: 'The zip folder unseals' },
  { label: 'Notes surface', note: 'Liner notes lift out first' },
  { label: 'Tracklist', note: 'Five cues laid out in order' },
  { label: 'Art plates', note: 'Posters and film strips unpack' },
  { label: 'Everything loose', note: 'The archive is fully open' }
];

const stopHtml = STOPS.map(function (s, i) {
  return '<button class="fx-tus__stop" type="button" data-stop="' + i + '" aria-label="' + s.label + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '"><i></i></button>';
}).join('');

const html = `
<div class="fx-tus__inner" data-root>
  <div class="fx-tus__card">
    <div class="fx-tus__top">
      <div class="fx-tus__titles">
        <h3 class="fx-tus__head">Unzip it for me</h3>
        <p class="fx-tus__read" data-read>Cover opens · 0%</p>
      </div>
      <button class="fx-tus__play" type="button" data-play aria-pressed="false">Play tour</button>
    </div>
    <div class="fx-tus__bar" data-track role="slider" tabindex="0" aria-label="Tour progress" aria-valuemin="0" aria-valuemax="4" aria-valuenow="0">
      <span class="fx-tus__fill" data-fill aria-hidden="true"></span>
      <span class="fx-tus__stops">
${stopHtml}
      </span>
    </div>
    <div class="fx-tus__foot">
      <span class="fx-tus__note" data-note>The zip folder unseals</span>
      <span class="fx-tus__count" data-count>Stop 1 of 5</span>
    </div>
  </div>
  <p class="fx-tus__hint">Play loops the tour · click any stop or the track</p>
</div>
`;

const css = `
.fx-tus{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tus,.fx-tus *,.fx-tus *::before,.fx-tus *::after{box-sizing:border-box}
.fx-tus__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;background:radial-gradient(88% 82% at 50% 34%,#172433 0%,#0C0F14 62%,#080B10 100%)}
.fx-tus__card{width:min(100%,430px);display:flex;flex-direction:column;gap:14px;padding:18px 18px 14px;border-radius:22px;border:1px solid rgba(234,240,246,.13);background:linear-gradient(170deg,rgba(22,30,42,.95),rgba(10,14,20,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 22px 44px rgba(0,0,0,.46)}
.fx-tus__top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.fx-tus__titles{display:flex;flex-direction:column;gap:4px;min-width:0}
.fx-tus__head{margin:0;font-size:20px;font-weight:650;letter-spacing:-.04em;line-height:1.05;color:#F6F8FB}
.fx-tus__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums}
.fx-tus__play{appearance:none;flex:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(245,158,11,.55);background:rgba(245,158,11,.15);color:#FDE68A;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-tus__play:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-tus__play:active{transform:scale(.95)}
@media (hover:hover){.fx-tus__play:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-tus__play[aria-pressed="true"]{background:#7DD3FC;border-color:#7DD3FC;color:#082F49}
.fx-tus__bar{position:relative;height:46px;margin:0 4px;cursor:pointer;outline:none;touch-action:none;border-radius:10px}
.fx-tus__bar:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-tus__bar::before{content:"";position:absolute;left:12px;right:12px;top:50%;height:8px;margin-top:-4px;border-radius:4px;background:repeating-linear-gradient(90deg,rgba(125,211,252,.34) 0 5px,transparent 5px 9px),rgba(234,240,246,.06)}
.fx-tus__fill{position:absolute;left:12px;top:50%;height:8px;margin-top:-4px;width:calc((100% - 24px) * var(--t,0));max-width:calc(100% - 24px);border-radius:4px;background:linear-gradient(90deg,#7DD3FC,#FDE68A 60%,#F59E0B);box-shadow:0 0 14px rgba(245,158,11,.5);transition:width .26s cubic-bezier(.2,.9,.25,1)}
.fx-tus__stops{position:absolute;left:0;right:0;top:0;bottom:0}
.fx-tus__stop{appearance:none;position:absolute;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;outline:none;display:grid;place-items:center;touch-action:manipulation}
.fx-tus__stop i{display:block;width:14px;height:14px;border-radius:4px;transform:rotate(45deg);border:1.5px solid rgba(234,240,246,.5);background:#0C0F14;transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,border-color .22s,box-shadow .28s}
.fx-tus__stop:focus-visible i{outline:2px solid #F59E0B;outline-offset:3px}
@media (hover:hover){.fx-tus__stop:hover i{transform:rotate(45deg) scale(1.3);border-color:#FDE68A;background:#2A1D08}}
.fx-tus__stop[aria-pressed="true"] i{transform:rotate(45deg) scale(1.35);background:#F59E0B;border-color:#FDE68A;box-shadow:0 0 0 4px rgba(245,158,11,.22),0 0 14px rgba(245,158,11,.6)}
.fx-tus__foot{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-tus__note{font-size:11.5px;color:#B7C2CF}
.fx-tus__count{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#B7C2CF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tus__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-tus__inner{padding:10px}
  .fx-tus__card{padding:14px 12px 11px;border-radius:18px;gap:10px}
  .fx-tus__head{font-size:17px}
  .fx-tus__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-tus__fill,.fx-tus__stop i,.fx-tus__play{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tus__inner absolute inset-0 flex flex-col items-center justify-center gap-2.5 p-4" data-root>
  <div class="fx-tus__card flex w-full max-w-[430px] flex-col gap-3.5 rounded-3xl px-4 pb-3.5 pt-4">
    <div class="fx-tus__top flex items-start justify-between gap-3">
      <div class="fx-tus__titles flex min-w-0 flex-col gap-1">
        <h3 class="fx-tus__head m-0 text-xl font-semibold leading-none" data-name>Unzip it for me</h3>
        <p class="fx-tus__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read>Cover opens · 0%</p>
      </div>
      <button class="fx-tus__play min-h-11 flex-none cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-play aria-pressed="false">Play tour</button>
    </div>
    <div class="fx-tus__bar relative mx-1 h-[46px] cursor-pointer touch-none rounded-xl" data-track role="slider" tabindex="0" aria-label="Tour progress" aria-valuemin="0" aria-valuemax="4" aria-valuenow="0">
      <span class="fx-tus__fill absolute top-1/2 h-2" data-fill aria-hidden="true"></span>
      <span class="fx-tus__stops absolute inset-0">
${stopHtml}
      </span>
    </div>
    <div class="fx-tus__foot flex items-baseline justify-between gap-2.5">
      <span class="fx-tus__note text-[11.5px]" data-note>The zip folder unseals</span>
      <span class="fx-tus__count whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-count>Stop 1 of 5</span>
    </div>
  </div>
  <p class="fx-tus__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Play loops the tour · click any stop or the track</p>
</div>
`;

const twCss = css;

function setup(root) {
  const track = root.querySelector('[data-track]');
  const fill = root.querySelector('[data-fill]');
  const readEl = root.querySelector('[data-read]');
  const noteEl = root.querySelector('[data-note]');
  const countEl = root.querySelector('[data-count]');
  const playBtn = root.querySelector('[data-play]');
  const stops = Array.from(root.querySelectorAll('[data-stop]'));
  const STOPS = [
    { label: 'Cover opens', note: 'The zip folder unseals' },
    { label: 'Notes surface', note: 'Liner notes lift out first' },
    { label: 'Tracklist', note: 'Five cues laid out in order' },
    { label: 'Art plates', note: 'Posters and film strips unpack' },
    { label: 'Everything loose', note: 'The archive is fully open' }
  ];
  const N = STOPS.length;
  let index = 0;
  let playing = false;
  let timer = 0;

  function placeStops() {
    stops.forEach(function (el, i) {
      const pct = N > 1 ? (i / (N - 1)) * 100 : 0;
      el.style.left = 'calc(12px + (100% - 24px) * ' + (pct / 100).toFixed(4) + ')';
    });
  }
  function paint() {
    const t = N > 1 ? index / (N - 1) : 0;
    fill.style.setProperty('--t', t.toFixed(4));
    const s = STOPS[index];
    readEl.textContent = s.label + ' · ' + Math.round(t * 100) + '%';
    noteEl.textContent = s.note;
    countEl.textContent = 'Stop ' + (index + 1) + ' of ' + N;
    track.setAttribute('aria-valuenow', String(index));
    track.setAttribute('aria-valuetext', s.label);
    stops.forEach(function (el, i) {
      el.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });
    playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    playBtn.textContent = playing ? 'Pause tour' : 'Play tour';
  }
  function stopTimer() {
    if (timer) { window.clearInterval(timer); timer = 0; }
  }
  function onPlay() {
    playing = !playing;
    stopTimer();
    if (playing) {
      timer = window.setInterval(function () {
        index = (index + 1) % N;
        paint();
        if (index === 0) {
          playing = false;
          stopTimer();
          paint();
        }
      }, 950);
    }
    paint();
  }
  function setFromX(clientX) {
    const r = track.getBoundingClientRect();
    const usable = Math.max(1, r.width - 24);
    const t = Math.max(0, Math.min(1, (clientX - r.left - 12) / usable));
    index = Math.round(t * (N - 1));
    paint();
  }
  function onTrackDown(e) {
    if (e.target.closest('[data-stop]')) return;
    setFromX(e.clientX);
  }
  function onKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { index = Math.min(N - 1, index + 1); paint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { index = Math.max(0, index - 1); paint(); e.preventDefault(); }
  }

  const stopHandlers = stops.map(function (el, i) {
    const fn = function (e) {
      e.stopPropagation();
      index = i;
      paint();
    };
    el.addEventListener('click', fn);
    return { el: el, fn: fn };
  });

  playBtn.addEventListener('click', onPlay);
  track.addEventListener('pointerdown', onTrackDown);
  track.addEventListener('keydown', onKey);
  placeStops();
  paint();

  return function () {
    playing = false;
    stopTimer();
    playBtn.removeEventListener('click', onPlay);
    track.removeEventListener('pointerdown', onTrackDown);
    track.removeEventListener('keydown', onKey);
    stopHandlers.forEach(function (h) { h.el.removeEventListener('click', h.fn); });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tus',
  componentName: 'AutoTourUnzipScrubber'
});

export const mount = component.mount;
export const code = component.code;
export default component;

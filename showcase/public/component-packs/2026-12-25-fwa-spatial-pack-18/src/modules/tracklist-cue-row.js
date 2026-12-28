import { define } from '../_kit.js';

/* 06 — Tracklist cue row
   A small tracklist where clicking a row starts a simulated cue: the row
   switches to playing, its equalizer bars bounce, a progress bar fills in
   real time and the readout names the track. Clicking the same row pauses,
   clicking another row switches the cue. */

export const meta = {
  slug: 'tracklist-cue-row',
  name: 'Tracklist cue row',
  group: 'Spatial Archives & Media Cases',
  blurb: 'A five-row tracklist with a simulated cue: clicking a row switches it to playing, bounces its equalizer bars, fills a live progress bar and names the track in the readout. Clicking again pauses, clicking another row switches the cue.',
  hint: 'click a track to cue it · click again to pause'
};

const TRACKS = [
  { side: 'A1', title: 'Harbour Wall, 5am', time: '3:12' },
  { side: 'A2', title: 'Gliding Ratio', time: '4:06' },
  { side: 'B1', title: 'Paper Satellites', time: '2:48' },
  { side: 'B2', title: 'Low Tide Radio', time: '5:21' },
  { side: 'B3', title: 'Afterglow, Slowly', time: '3:54' }
];

const rowHtml = TRACKS.map(function (t, i) {
  return '<button class="fx-tcr__row" type="button" data-row="' + i + '" aria-pressed="false">' +
    '<span class="fx-tcr__side">' + t.side + '</span>' +
    '<span class="fx-tcr__eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
    '<span class="fx-tcr__title">' + t.title + '</span>' +
    '<span class="fx-tcr__time">' + t.time + '</span>' +
  '</button>';
}).join('');

const html = `
<div class="fx-tcr__inner" data-root>
  <div class="fx-tcr__card">
    <div class="fx-tcr__top">
      <div>
        <h3 class="fx-tcr__head">Night Ferry — Side A / B</h3>
        <p class="fx-tcr__sub">Clear vinyl · 33⅓ rpm · 18 min</p>
      </div>
      <p class="fx-tcr__read" data-read>Cue idle</p>
    </div>
    <div class="fx-tcr__rows" data-rows>
${rowHtml}
    </div>
    <div class="fx-tcr__progress" role="progressbar" aria-label="Cue progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i data-progress></i></div>
  </div>
</div>
`;

const css = `
.fx-tcr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tcr,.fx-tcr *,.fx-tcr *::before,.fx-tcr *::after{box-sizing:border-box}
.fx-tcr__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(90% 85% at 50% 30%,#17212F 0%,#0C0F14 60%,#080B10 100%)}
.fx-tcr__card{display:flex;flex-direction:column;gap:10px;width:min(100%,440px);padding:16px 16px 14px;border-radius:22px;border:1px solid rgba(234,240,246,.13);background:linear-gradient(170deg,rgba(22,29,40,.95),rgba(10,14,20,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 22px 44px rgba(0,0,0,.46)}
.fx-tcr__top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.fx-tcr__head{margin:0;font-size:19px;font-weight:650;letter-spacing:-.04em;line-height:1.08;color:#F6F8FB}
.fx-tcr__sub{margin:4px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#B7C2CF}
.fx-tcr__read{flex:none;margin:0;padding-top:3px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.07em;color:#7DD3FC;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tcr__rows{display:flex;flex-direction:column;gap:4px}
.fx-tcr__row{appearance:none;display:grid;grid-template-columns:26px 18px 1fr auto;align-items:center;gap:8px;width:100%;min-height:44px;padding:6px 10px;border-radius:12px;border:1px solid transparent;background:rgba(234,240,246,.025);color:#EAF0F6;font-family:inherit;text-align:left;cursor:pointer;outline:none;touch-action:manipulation;transition:background .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-tcr__row:focus-visible{outline:2px solid #F59E0B;outline-offset:1px}
.fx-tcr__row:active{transform:scale(.985)}
@media (hover:hover){.fx-tcr__row:hover{background:rgba(245,158,11,.1);border-color:rgba(245,158,11,.32)}}
.fx-tcr__row.is-playing{background:rgba(125,211,252,.1);border-color:rgba(125,211,252,.44)}
.fx-tcr__side{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.05em;color:#F59E0B;font-variant-numeric:tabular-nums}
.fx-tcr__row.is-playing .fx-tcr__side{color:#7DD3FC}
.fx-tcr__eq{display:flex;align-items:flex-end;gap:2px;height:14px}
.fx-tcr__eq i{display:block;width:2.5px;height:4px;border-radius:1px;background:rgba(183,194,207,.4);transition:height .2s,background .2s}
.fx-tcr__row.is-playing .fx-tcr__eq i{background:#7DD3FC;animation:fx-tcr-bounce .62s ease-in-out infinite alternate}
.fx-tcr__row.is-playing .fx-tcr__eq i:nth-child(2){animation-delay:.14s}
.fx-tcr__row.is-playing .fx-tcr__eq i:nth-child(3){animation-delay:.28s}
.fx-tcr__row.is-playing .fx-tcr__eq i:nth-child(4){animation-delay:.07s}
@keyframes fx-tcr-bounce{from{height:4px}to{height:14px}}
.fx-tcr__title{font-size:12.5px;font-weight:550;letter-spacing:-.015em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-tcr__time{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.05em;color:#B7C2CF;font-variant-numeric:tabular-nums}
.fx-tcr__progress{height:4px;border-radius:2px;background:rgba(234,240,246,.1);overflow:hidden}
.fx-tcr__progress i{display:block;height:100%;width:0%;border-radius:2px;background:linear-gradient(90deg,#7DD3FC,#FDE68A,#F59E0B);transition:width .16s linear}
@container (max-width:390px){
  .fx-tcr__inner{padding:10px}
  .fx-tcr__card{padding:13px 12px 11px;border-radius:18px;gap:8px}
  .fx-tcr__head{font-size:16px}
  .fx-tcr__title{font-size:11.5px}
  .fx-tcr__row{grid-template-columns:22px 16px 1fr auto;gap:6px;padding:5px 8px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tcr__row,.fx-tcr__progress i,.fx-tcr__eq i{transition:none !important}
  .fx-tcr__row.is-playing .fx-tcr__eq i{animation:none;height:10px}
}
`;

const twHtml = `
<div class="fx-tcr__inner absolute inset-0 flex items-center justify-center p-4" data-root>
  <div class="fx-tcr__card flex w-full max-w-[440px] flex-col gap-2.5 rounded-3xl px-4 pb-3.5 pt-4">
    <div class="fx-tcr__top flex items-start justify-between gap-2.5">
      <div>
        <h3 class="fx-tcr__head m-0 text-[19px] font-semibold leading-none" data-name>Night Ferry — Side A / B</h3>
        <p class="fx-tcr__sub mb-0 mt-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">Clear vinyl · 33⅓ rpm · 18 min</p>
      </div>
      <p class="fx-tcr__read m-0 whitespace-nowrap pt-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.07em]" data-read>Cue idle</p>
    </div>
    <div class="fx-tcr__rows flex flex-col gap-1" data-rows>
${rowHtml}
    </div>
    <div class="fx-tcr__progress h-1 overflow-hidden rounded-sm" role="progressbar" aria-label="Cue progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i data-progress></i></div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const rows = Array.from(root.querySelectorAll('[data-row]'));
  const readEl = root.querySelector('[data-read]');
  const progress = root.querySelector('[data-progress]');
  const bar = root.querySelector('.fx-tcr__progress');
  const TITLES = rows.map(function (el) { return el.querySelector('.fx-tcr__title').textContent; });
  const DURATION = 9000;
  let playing = -1;
  let elapsed = 0;
  let timer = 0;

  function clearTimer() {
    if (timer) { window.clearInterval(timer); timer = 0; }
  }
  function tick() {
    elapsed += 120;
    if (elapsed >= DURATION) elapsed = 0;
    const pct = Math.round((elapsed / DURATION) * 100);
    progress.style.width = pct + '%';
    bar.setAttribute('aria-valuenow', String(pct));
  }
  function paint() {
    rows.forEach(function (el, i) {
      const on = i === playing;
      el.classList.toggle('is-playing', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (playing < 0) {
      readEl.textContent = elapsed > 0 ? 'Cue paused · ' + Math.round((elapsed / DURATION) * 100) + '%' : 'Cue idle';
      progress.style.width = Math.round((elapsed / DURATION) * 100) + '%';
      clearTimer();
    } else {
      readEl.textContent = 'Playing · ' + TITLES[playing];
      if (!timer) timer = window.setInterval(tick, 120);
    }
  }

  const handlers = rows.map(function (el, i) {
    const fn = function () {
      if (playing === i) {
        playing = -1;
      } else {
        playing = i;
        elapsed = 0;
        progress.style.width = '0%';
        bar.setAttribute('aria-valuenow', '0');
      }
      paint();
    };
    el.addEventListener('click', fn);
    return { el: el, fn: fn };
  });

  paint();
  return function () {
    clearTimer();
    handlers.forEach(function (h) { h.el.removeEventListener('click', h.fn); });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tcr',
  componentName: 'TracklistCueRow'
});

export const mount = component.mount;
export const code = component.code;
export default component;

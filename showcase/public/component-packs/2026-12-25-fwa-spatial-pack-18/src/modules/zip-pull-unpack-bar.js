import { define } from '../_kit.js';

/* 07 — Zip pull unpack bar
   A frosted zip folder whose zipper pull really drags: pointer-drag, click on
   the track, arrow keys or the Unzip button all move the same 0–100 state.
   The teeth part as the pull travels and three files lift out once the folder
   passes seventy percent unzipped. */

export const meta = {
  slug: 'zip-pull-unpack-bar',
  name: 'Zip pull unpack bar',
  group: 'Unzip & Desktop Metaphors',
  blurb: 'A frosted zip folder with a zipper pull you can really drag. Pointer drag, track click, arrow keys and the Unzip button move the same progress; the teeth part as the pull travels and three files lift out of the folder past seventy percent.',
  hint: 'drag the zipper pull right · or press Unzip for me'
};

const FILES = [
  { name: 'liner-notes.pdf', size: '2.4 MB', tone: 'a' },
  { name: 'tracklist.txt', size: '18 KB', tone: 'b' },
  { name: 'cover-art.png', size: '6.1 MB', tone: 'c' }
];

const fileHtml = FILES.map(function (f) {
  return '<span class="fx-zpu__file fx-zpu__file--' + f.tone + '"><i aria-hidden="true"></i><b>' + f.name + '</b><em>' + f.size + '</em></span>';
}).join('');

const html = `
<div class="fx-zpu__inner" data-root>
  <div class="fx-zpu__folder" data-folder>
    <div class="fx-zpu__papers" aria-hidden="true">
${fileHtml}
    </div>
    <div class="fx-zpu__top">
      <div class="fx-zpu__label">
        <strong>archive-2026.zip</strong>
        <span data-read>Zipped · 0%</span>
      </div>
      <button class="fx-zpu__auto" type="button" data-auto aria-pressed="false">Unzip for me</button>
    </div>
    <div class="fx-zpu__zip" data-track role="slider" tabindex="0" aria-label="Unzip progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <span class="fx-zpu__teeth fx-zpu__teeth--top" aria-hidden="true"></span>
      <span class="fx-zpu__teeth fx-zpu__teeth--bot" aria-hidden="true"></span>
      <button class="fx-zpu__pull" type="button" data-pull aria-label="Drag the zipper pull"><i></i><i></i><i></i></button>
    </div>
    <div class="fx-zpu__foot"><span>3 files</span><span>8.5 MB</span><span>Loose</span></div>
  </div>
</div>
`;

const css = `
.fx-zpu{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-zpu,.fx-zpu *,.fx-zpu *::before,.fx-zpu *::after{box-sizing:border-box}
.fx-zpu__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(80% 74% at 50% 34%,#162331 0%,#0C0F14 60%,#080B10 100%)}
.fx-zpu__folder{--p:0;position:relative;width:min(100%,410px);padding:14px 16px 12px;border-radius:24px;border:1px solid rgba(234,240,246,.15);background:linear-gradient(170deg,rgba(26,36,50,.95),rgba(11,16,23,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 24px 46px rgba(0,0,0,.48)}
.fx-zpu__papers{position:absolute;left:28px;right:28px;top:-62px;height:92px;display:flex;justify-content:center;gap:8px;pointer-events:none}
.fx-zpu__file{position:absolute;bottom:0;display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:98px;padding:8px 9px;border-radius:10px 10px 4px 4px;border:1px solid rgba(234,240,246,.2);background:linear-gradient(170deg,#233245,#121A26);box-shadow:0 10px 20px rgba(0,0,0,.35);transform:translateY(58px) rotate(0deg) scale(.92);opacity:0;transition:transform .6s cubic-bezier(.2,1.1,.3,1),opacity .4s}
.fx-zpu__file:nth-child(1){left:18%;--r:-7deg}
.fx-zpu__file:nth-child(2){left:50%;margin-left:-49px;--r:2deg;z-index:2}
.fx-zpu__file:nth-child(3){right:18%;--r:8deg}
.fx-zpu__file i{display:block;width:14px;height:16px;border-radius:3px;background:linear-gradient(160deg,#F59E0B,#B45309)}
.fx-zpu__file--b i{background:linear-gradient(160deg,#7DD3FC,#0369A1)}
.fx-zpu__file--c i{background:linear-gradient(160deg,#FDE68A,#D97706)}
.fx-zpu__file b{font-size:8.5px;font-weight:650;letter-spacing:-.01em;color:#F6F8FB;white-space:nowrap}
.fx-zpu__file em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;color:#B7C2CF}
.fx-zpu__folder.is-open .fx-zpu__file{opacity:1;transform:translateY(-14px) rotate(var(--r)) scale(1)}
.fx-zpu__folder.is-open .fx-zpu__file:nth-child(2){transform:translateY(-26px) rotate(var(--r)) scale(1)}
.fx-zpu__top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-zpu__label{display:flex;flex-direction:column;gap:2px;min-width:0}
.fx-zpu__label strong{font-size:14.5px;font-weight:650;letter-spacing:-.03em;color:#F6F8FB;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-zpu__label span{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.07em;color:#7DD3FC;font-variant-numeric:tabular-nums}
.fx-zpu__auto{appearance:none;flex:none;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(245,158,11,.5);background:rgba(245,158,11,.14);color:#FDE68A;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-zpu__auto:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-zpu__auto:active{transform:scale(.95)}
@media (hover:hover){.fx-zpu__auto:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-zpu__auto[aria-pressed="true"]{background:#7DD3FC;border-color:#7DD3FC;color:#082F49}
.fx-zpu__zip{position:relative;height:58px;margin:14px 4px 6px;cursor:pointer;touch-action:none;outline:none;border-radius:12px}
.fx-zpu__zip:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-zpu__teeth{position:absolute;left:0;right:0;height:10px;background-image:repeating-linear-gradient(90deg,#7DD3FC 0 6px,transparent 6px 14px);background-size:14px 100%;border-radius:3px;opacity:.9;transition:opacity .3s}
.fx-zpu__teeth--top{top:14px;background-position:calc(var(--p) * 0.3px) 0;mask-image:linear-gradient(90deg,#000 calc(var(--p) * 1%),transparent calc(var(--p) * 1% + 8%))}
.fx-zpu__teeth--bot{top:30px;left:6px;background-image:repeating-linear-gradient(90deg,transparent 0 7px,#F59E0B 7px 13px,transparent 13px 14px);background-position:calc(var(--p) * -0.3px) 0;mask-image:linear-gradient(90deg,transparent calc(var(--p) * 1% - 8%),#000 calc(var(--p) * 1%))}
.fx-zpu__pull{appearance:none;position:absolute;left:calc(var(--p) * 1%);top:50%;width:44px;height:44px;margin:-22px 0 0 -8px;padding:0;border-radius:12px;border:1px solid rgba(234,240,246,.42);background:linear-gradient(160deg,#FDE68A,#F59E0B 58%,#B45309);box-shadow:0 6px 14px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.6);cursor:grab;outline:none;touch-action:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;transition:box-shadow .25s,border-color .25s}
.fx-zpu__pull:active{cursor:grabbing}
.fx-zpu__pull:focus-visible{outline:2px solid #7DD3FC;outline-offset:2px}
.fx-zpu__pull i{display:block;width:14px;height:2px;border-radius:1px;background:rgba(26,18,6,.62)}
.fx-zpu__folder.is-open .fx-zpu__pull{background:linear-gradient(160deg,#E0F2FE,#7DD3FC 58%,#0369A1);border-color:rgba(125,211,252,.8)}
.fx-zpu__foot{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:rgba(183,194,207,.66);text-transform:uppercase}
@container (max-width:390px){
  .fx-zpu__inner{padding:10px}
  .fx-zpu__folder{padding:12px 12px 10px;border-radius:20px}
  .fx-zpu__label strong{font-size:13px}
  .fx-zpu__auto{padding:0 12px;font-size:11px}
  .fx-zpu__file{width:84px;padding:6px 7px}
  .fx-zpu__papers{top:-54px;left:18px;right:18px}
  .fx-zpu__foot span:last-child{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-zpu__file,.fx-zpu__teeth,.fx-zpu__pull,.fx-zpu__auto{transition:none !important}
}
`;

const twHtml = `
<div class="fx-zpu__inner absolute inset-0 flex items-center justify-center p-4" data-root>
  <div class="fx-zpu__folder relative w-full max-w-[410px] rounded-3xl px-4 pb-3 pt-3.5" data-folder>
    <div class="fx-zpu__papers pointer-events-none absolute" aria-hidden="true">
${fileHtml}
    </div>
    <div class="fx-zpu__top flex items-center justify-between gap-2.5">
      <div class="fx-zpu__label flex min-w-0 flex-col gap-0.5">
        <strong class="truncate text-[14.5px] font-semibold" data-name>archive-2026.zip</strong>
        <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.07em]" data-read>Zipped · 0%</span>
      </div>
      <button class="fx-zpu__auto min-h-11 flex-none cursor-pointer touch-manipulation rounded-full px-3.5 text-[11.5px] font-semibold" type="button" data-auto aria-pressed="false">Unzip for me</button>
    </div>
    <div class="fx-zpu__zip relative mx-1 my-3.5 h-[58px] cursor-pointer touch-none rounded-xl" data-track role="slider" tabindex="0" aria-label="Unzip progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <span class="fx-zpu__teeth fx-zpu__teeth--top absolute left-0 right-0 top-3.5 h-2.5" aria-hidden="true"></span>
      <span class="fx-zpu__teeth fx-zpu__teeth--bot absolute left-1.5 right-0 top-[30px] h-2.5" aria-hidden="true"></span>
      <button class="fx-zpu__pull absolute top-1/2 flex size-11 cursor-grab touch-none flex-col items-center justify-center gap-[3px] rounded-xl" type="button" data-pull aria-label="Drag the zipper pull"><i></i><i></i><i></i></button>
    </div>
    <div class="fx-zpu__foot flex justify-between font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.1em]"><span>3 files</span><span>8.5 MB</span><span>Loose</span></div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const folder = root.querySelector('[data-folder]');
  const track = root.querySelector('[data-track]');
  const pull = root.querySelector('[data-pull]');
  const readEl = root.querySelector('[data-read]');
  const autoBtn = root.querySelector('[data-auto]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let p = 0;
  let auto = 0;
  let dragging = false;

  function paint() {
    p = Math.max(0, Math.min(100, Math.round(p)));
    folder.style.setProperty('--p', String(p));
    folder.classList.toggle('is-open', p > 70);
    track.setAttribute('aria-valuenow', String(p));
    track.setAttribute('aria-valuetext', p + '% unzipped');
    readEl.textContent = (p > 70 ? 'Unzipped · ' : p > 0 ? 'Unzipping · ' : 'Zipped · ') + p + '%';
  }

  function setFromX(clientX) {
    const r = track.getBoundingClientRect();
    const usable = Math.max(1, r.width - 44);
    p = Math.round(Math.max(0, Math.min(1, (clientX - r.left - 22) / usable)) * 100);
    paint();
  }
  function onTrackDown(e) {
    if (e.target === pull) return;
    setFromX(e.clientX);
  }
  function onPullDown(e) {
    dragging = true;
    e.preventDefault();
    if (pull.setPointerCapture) pull.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
  }
  function onMove(e) { if (dragging) setFromX(e.clientX); }
  function onUp() { dragging = false; }
  function onKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { p += 8; paint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { p -= 8; paint(); e.preventDefault(); }
    if (e.key === 'Home') { p = 0; paint(); e.preventDefault(); }
    if (e.key === 'End') { p = 100; paint(); e.preventDefault(); }
  }
  function stopAuto() {
    if (auto) { window.clearInterval(auto); auto = 0; }
    autoBtn.setAttribute('aria-pressed', 'false');
    autoBtn.textContent = 'Unzip for me';
  }
  function onAuto() {
    const running = autoBtn.getAttribute('aria-pressed') === 'true';
    if (running) { stopAuto(); return; }
    autoBtn.setAttribute('aria-pressed', 'true');
    autoBtn.textContent = 'Stop';
    if (p >= 100) p = 0;
    auto = window.setInterval(function () {
      p += reduce ? 10 : 4;
      paint();
      if (p >= 100) stopAuto();
    }, reduce ? 120 : 30);
  }

  pull.addEventListener('pointerdown', onPullDown);
  pull.addEventListener('pointermove', onMove);
  pull.addEventListener('pointerup', onUp);
  pull.addEventListener('pointercancel', onUp);
  track.addEventListener('pointerdown', onTrackDown);
  track.addEventListener('keydown', onKey);
  autoBtn.addEventListener('click', onAuto);
  paint();

  return function () {
    stopAuto();
    pull.removeEventListener('pointerdown', onPullDown);
    pull.removeEventListener('pointermove', onMove);
    pull.removeEventListener('pointerup', onUp);
    pull.removeEventListener('pointercancel', onUp);
    track.removeEventListener('pointerdown', onTrackDown);
    track.removeEventListener('keydown', onKey);
    autoBtn.removeEventListener('click', onAuto);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-zpu',
  componentName: 'ZipPullUnpackBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;

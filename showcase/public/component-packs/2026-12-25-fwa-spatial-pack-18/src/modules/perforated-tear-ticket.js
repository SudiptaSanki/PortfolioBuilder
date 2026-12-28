import { define } from '../_kit.js';

/* 19 — Perforated tear ticket
   A print ticket with a dashed perforation. Drag along the perforation (or
   step with arrow keys, or press Tear) and the stub tears away along the
   line, tilts and drops; past sixty percent the tear completes on release.
   Reset folds the stub back intact. */

export const meta = {
  slug: 'perforated-tear-ticket',
  name: 'Perforated tear ticket',
  group: 'Print Tickets & Tactile Controls',
  blurb: 'A print ticket with a dashed perforation and a stub you can really tear. Drag along the perforation, step with the arrow keys or press Tear; the stub peels, tilts and drops past sixty percent, and Reset folds it back intact.',
  hint: 'drag along the perforation · or press Tear'
};

const html = `
<div class="fx-ptt__inner" data-root>
  <div class="fx-ptt__ticket" data-ticket>
    <div class="fx-ptt__body">
      <div class="fx-ptt__top">
        <span class="fx-ptt__brand">Unzipped Archive</span>
        <span class="fx-ptt__kind">ADMIT ONE</span>
      </div>
      <h3 class="fx-ptt__title">Night Ferry<br/><em>listening room</em></h3>
      <div class="fx-ptt__meta">
        <span><i>Door</i><b>19:30</b></span>
        <span><i>Room</i><b>Hall B</b></span>
        <span><i>Seat</i><b>12 / C</b></span>
      </div>
      <p class="fx-ptt__read" data-read>Ticket intact · tear 0%</p>
    </div>
    <div class="fx-ptt__stub" data-stub aria-hidden="true">
      <span class="fx-ptt__stubno">No. 0417</span>
      <i class="fx-ptt__bars"></i>
      <span class="fx-ptt__stubtext">KEEP THIS STUB</span>
    </div>
    <div class="fx-ptt__perf" data-perf role="slider" tabindex="0" aria-label="Tear along the perforation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <span class="fx-ptt__tearfill" data-tearfill aria-hidden="true"></span>
      <span class="fx-ptt__grip" data-grip aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
  </div>
  <div class="fx-ptt__bar">
    <button class="fx-ptt__btn fx-ptt__btn--tear" type="button" data-tear>Tear stub</button>
    <button class="fx-ptt__btn" type="button" data-reset>Reset</button>
  </div>
</div>
`;

const css = `
.fx-ptt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ptt,.fx-ptt *,.fx-ptt *::before,.fx-ptt *::after{box-sizing:border-box}
.fx-ptt__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;background:radial-gradient(86% 80% at 50% 38%,#172433 0%,#0C0F14 62%,#080B10 100%)}
.fx-ptt__ticket{--tear:0;position:relative;display:flex;width:min(100%,430px);border-radius:16px;background:#F3E9D2;color:#1D1A14;box-shadow:0 24px 44px rgba(0,0,0,.5),inset 0 0 0 1px rgba(120,96,52,.28);overflow:visible;font-family:'Commit Mono',ui-monospace,monospace}
.fx-ptt__body{flex:1;min-width:0;padding:16px 16px 14px;display:flex;flex-direction:column;gap:6px;background:repeating-linear-gradient(0deg,rgba(120,96,52,.06) 0 1px,transparent 1px 4px)}
.fx-ptt__top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.fx-ptt__brand{font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:#8A6A2E}
.fx-ptt__kind{font-size:7.5px;font-weight:700;letter-spacing:.16em;color:#F3E9D2;background:#B45309;padding:3px 7px;border-radius:3px}
.fx-ptt__title{margin:4px 0 2px;font-family:'Switzer','Segoe UI',system-ui,sans-serif;font-size:27px;font-weight:750;letter-spacing:-.05em;line-height:.94;color:#1D1A14}
.fx-ptt__title em{font-style:normal;font-weight:500;font-size:15px;letter-spacing:-.02em;color:#6B5326}
.fx-ptt__meta{display:flex;gap:16px;padding-top:6px;border-top:1px solid rgba(120,96,52,.3)}
.fx-ptt__meta span{display:flex;flex-direction:column;gap:1px}
.fx-ptt__meta i{font-style:normal;font-size:6.5px;letter-spacing:.12em;text-transform:uppercase;color:#8A6A2E}
.fx-ptt__meta b{font-size:11px;font-weight:700;letter-spacing:.02em;color:#1D1A14;font-variant-numeric:tabular-nums}
.fx-ptt__read{margin:4px 0 0;font-size:7.5px;letter-spacing:.06em;color:#6B5326;font-variant-numeric:tabular-nums}
.fx-ptt__stub{position:relative;flex:none;width:92px;padding:16px 8px 12px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:6px;border-radius:0 16px 16px 0;background:linear-gradient(180deg,#E9DDBF,#D8C59C);transform-origin:0% 50%;transform:translate(calc(var(--tear) * 0.22px),calc(var(--tear) * 0.1px)) rotate(calc(var(--tear) * 0.22deg));opacity:calc(1 - var(--tear) * 0.002);transition:transform .16s linear,opacity .16s linear}
.fx-ptt__ticket[data-torn="on"] .fx-ptt__stub{transform:translate(58px,26px) rotate(17deg);opacity:0}
.fx-ptt__stubno{font-size:8px;font-weight:700;letter-spacing:.08em;color:#6B5326;writing-mode:vertical-rl;transform:rotate(180deg)}
.fx-ptt__bars{display:block;width:52px;height:34px;background:repeating-linear-gradient(90deg,#1D1A14 0 2px,transparent 2px 4px,#1D1A14 4px 5px,transparent 5px 8px);opacity:.86}
.fx-ptt__stubtext{font-size:6px;letter-spacing:.14em;color:#6B5326;white-space:nowrap}
.fx-ptt__perf{position:absolute;left:calc(100% - 92px - 11px);top:0;bottom:0;width:22px;cursor:ew-resize;outline:none;touch-action:none;display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:4}
.fx-ptt__perf::before{content:"";position:absolute;left:50%;top:6px;bottom:6px;width:2px;margin-left:-1px;background:repeating-linear-gradient(180deg,#8A6A2E 0 5px,transparent 5px 10px)}
.fx-ptt__perf:focus-visible{outline:2px solid #B45309;outline-offset:2px;border-radius:6px}
.fx-ptt__tearfill{position:absolute;left:50%;top:0;width:6px;margin-left:-3px;height:calc(var(--tear) * 1%);background:linear-gradient(180deg,#B45309,#F59E0B);border-radius:3px;opacity:.85}
.fx-ptt__grip{position:relative;z-index:2;display:flex;flex-direction:column;gap:3px;padding:7px 5px;border-radius:7px;background:#F59E0B;box-shadow:0 4px 8px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.55);transform:translateY(calc(var(--tear) * -0.9px + 45px));transition:transform .1s linear}
.fx-ptt__grip i{display:block;width:10px;height:1.5px;border-radius:1px;background:rgba(26,18,6,.66)}
.fx-ptt__bar{display:flex;gap:8px}
.fx-ptt__btn{appearance:none;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(234,240,246,.22);background:rgba(234,240,246,.05);color:#EAF0F6;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-ptt__btn:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-ptt__btn:active{transform:scale(.95)}
@media (hover:hover){.fx-ptt__btn:hover{background:rgba(245,158,11,.16);border-color:rgba(245,158,11,.55);color:#FDE68A}}
.fx-ptt__btn--tear{background:#F59E0B;border-color:#F59E0B;color:#1A1206}
@media (hover:hover){.fx-ptt__btn--tear:hover{background:#FDE68A;border-color:#FDE68A;color:#1A1206}}
@container (max-width:390px){
  .fx-ptt__inner{padding:10px;gap:8px}
  .fx-ptt__body{padding:12px 12px 10px}
  .fx-ptt__title{font-size:22px}
  .fx-ptt__stub{width:74px;padding:12px 6px 10px}
  .fx-ptt__perf{left:calc(100% - 74px - 11px)}
  .fx-ptt__meta{gap:10px}
}
@media (prefers-reduced-motion:reduce){
  .fx-ptt__stub,.fx-ptt__grip,.fx-ptt__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ptt__inner absolute inset-0 flex flex-col items-center justify-center gap-3 p-4" data-root>
  <div class="fx-ptt__ticket relative flex w-full max-w-[430px] rounded-2xl" data-ticket>
    <div class="fx-ptt__body flex min-w-0 flex-1 flex-col gap-1.5 px-4 pb-3.5 pt-4">
      <div class="fx-ptt__top flex items-center justify-between gap-2">
        <span class="fx-ptt__brand font-[Commit_Mono,ui-monospace,monospace] text-[8px] uppercase tracking-[0.14em]">Unzipped Archive</span>
        <span class="fx-ptt__kind rounded-[3px] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold tracking-[0.16em]">ADMIT ONE</span>
      </div>
      <h3 class="fx-ptt__title my-1 text-[27px] font-bold leading-[0.94]">Night Ferry<br/><em class="text-[15px] font-medium not-italic">listening room</em></h3>
      <div class="fx-ptt__meta flex gap-4 border-t pt-1.5">
        <span class="flex flex-col gap-px"><i class="text-[6.5px] not-italic uppercase tracking-[0.12em]">Door</i><b class="text-[11px] font-bold">19:30</b></span>
        <span class="flex flex-col gap-px"><i class="text-[6.5px] not-italic uppercase tracking-[0.12em]">Room</i><b class="text-[11px] font-bold">Hall B</b></span>
        <span class="flex flex-col gap-px"><i class="text-[6.5px] not-italic uppercase tracking-[0.12em]">Seat</i><b class="text-[11px] font-bold">12 / C</b></span>
      </div>
      <p class="fx-ptt__read mb-0 mt-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.06em]" data-read>Ticket intact · tear 0%</p>
    </div>
    <div class="fx-ptt__stub relative flex w-[92px] flex-none flex-col items-center justify-between gap-1.5 rounded-r-2xl px-2 pb-3 pt-4" data-stub aria-hidden="true">
      <span class="fx-ptt__stubno text-[8px] font-bold tracking-[0.08em]">No. 0417</span>
      <i class="fx-ptt__bars block h-[34px] w-[52px]"></i>
      <span class="fx-ptt__stubtext whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[6px] tracking-[0.14em]">KEEP THIS STUB</span>
    </div>
    <div class="fx-ptt__perf absolute bottom-0 top-0 z-[4] flex w-[22px] cursor-ew-resize touch-none flex-col items-center justify-center" data-perf role="slider" tabindex="0" aria-label="Tear along the perforation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <span class="fx-ptt__tearfill absolute left-1/2 top-0 w-1.5 -translate-x-1/2" data-tearfill aria-hidden="true"></span>
      <span class="fx-ptt__grip relative z-[2] flex flex-col gap-[3px] rounded-[7px] px-1.5 py-2" data-grip aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
  </div>
  <div class="fx-ptt__bar flex gap-2">
    <button class="fx-ptt__btn fx-ptt__btn--tear min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-tear>Tear stub</button>
    <button class="fx-ptt__btn min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-reset>Reset</button>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const ticket = root.querySelector('[data-ticket]');
  const perf = root.querySelector('[data-perf]');
  const readEl = root.querySelector('[data-read]');
  const tearBtn = root.querySelector('[data-tear]');
  const resetBtn = root.querySelector('[data-reset]');
  const grip = root.querySelector('[data-grip]');
  const tearfill = root.querySelector('[data-tearfill]');
  let tear = 0;
  let torn = false;
  let dragging = false;

  function paint() {
    tear = Math.max(0, Math.min(100, Math.round(tear)));
    ticket.style.setProperty('--tear', String(tear));
    ticket.setAttribute('data-torn', torn ? 'on' : 'off');
    perf.setAttribute('aria-valuenow', String(torn ? 100 : tear));
    grip.style.transform = torn ? '' : '';
    tearfill.style.height = (torn ? 100 : tear) + '%';
    readEl.textContent = torn ? 'Torn · stub detached' : (tear > 0 ? 'Tearing · ' + tear + '%' : 'Ticket intact · tear 0%');
    tearBtn.textContent = torn ? 'Torn' : (tear > 0 ? 'Finish tear' : 'Tear stub');
    root.setAttribute('data-tear-pct', String(tear));
  }

  function updateFromClientY(clientY) {
    const r = perf.getBoundingClientRect();
    tear = Math.round(Math.max(0, Math.min(1, (clientY - r.top) / Math.max(1, r.height))) * 100);
    torn = false;
    paint();
  }
  function onDown(e) {
    dragging = true;
    e.preventDefault();
    if (perf.setPointerCapture) perf.setPointerCapture(e.pointerId);
    updateFromClientY(e.clientY);
  }
  function onMove(e) { if (dragging) updateFromClientY(e.clientY); }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    if (tear >= 60) { torn = true; tear = 100; paint(); }
    else if (tear < 60) { tear = 0; paint(); }
  }
  function onKey(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { tear += 10; torn = false; if (tear >= 100) { tear = 100; torn = true; } paint(); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { tear -= 10; torn = false; paint(); e.preventDefault(); }
  }
  function onTear() {
    if (torn) return;
    torn = true;
    tear = 100;
    paint();
  }
  function onReset() {
    torn = false;
    tear = 0;
    dragging = false;
    paint();
  }

  perf.addEventListener('pointerdown', onDown);
  perf.addEventListener('pointermove', onMove);
  perf.addEventListener('pointerup', onUp);
  perf.addEventListener('pointercancel', onUp);
  perf.addEventListener('keydown', onKey);
  tearBtn.addEventListener('click', onTear);
  resetBtn.addEventListener('click', onReset);
  paint();

  return function () {
    perf.removeEventListener('pointerdown', onDown);
    perf.removeEventListener('pointermove', onMove);
    perf.removeEventListener('pointerup', onUp);
    perf.removeEventListener('pointercancel', onUp);
    perf.removeEventListener('keydown', onKey);
    tearBtn.removeEventListener('click', onTear);
    resetBtn.removeEventListener('click', onReset);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ptt',
  componentName: 'PerforatedTearTicket'
});

export const mount = component.mount;
export const code = component.code;
export default component;

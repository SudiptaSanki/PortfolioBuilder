import { define } from '../_kit.js';

/* 12 — Dialog emerge trigger
   The dialog grows out of the button that opened it: the transform origin is
   measured from the trigger's centre, so the panel unfolds from that exact
   point instead of fading in at the middle of the screen. Focus is trapped,
   Escape closes, and the trigger keeps the result. */

export const meta = {
  slug: 'dialog-emerge-trigger',
  name: 'Dialog emerge trigger',
  group: 'ASCII & Kinetic Physics',
  blurb: 'A dialog that unfolds from the centre of the button that opened it, with the origin measured at open time, a real focus trap, Escape to close and an acknowledged state left on the trigger.',
  hint: 'open it · tab stays inside · escape closes'
};

const html = `
<div class="fx-dg" data-root>
  <div class="fx-dg__scene" aria-hidden="true">
    <span class="fx-dg__row"></span>
    <span class="fx-dg__row"></span>
    <span class="fx-dg__row"></span>
    <span class="fx-dg__row"></span>
  </div>

  <div class="fx-dg__log" aria-hidden="true">
    <p><b>04:12:07</b> write queue locked · shard 3</p>
    <p><b>04:12:09</b> retry 1/3 · backoff 200 ms</p>
    <p><b>04:12:14</b> pager · incident 4471 opened</p>
  </div>

  <div class="fx-dg__panel">
    <p class="fx-dg__kicker">INCIDENT 4471 · PAGER</p>
    <p class="fx-dg__line">A deploy locked the write queue at 04:12. The runbook is ready to acknowledge.</p>
    <button class="fx-dg__trigger" type="button" data-trigger aria-haspopup="dialog" aria-expanded="false">
      <span data-trigger-label>Open runbook</span>
      <svg viewBox="0 0 14 14" width="10" height="10" aria-hidden="true"><path d="M2 7h9M8 3.6 11.4 7 8 10.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </button>
  </div>

  <div class="fx-dg__scrim" data-scrim aria-hidden="true"></div>

  <div class="fx-dg__dialog" data-dialog role="dialog" aria-modal="true" aria-labelledby="fx-dg-title" aria-describedby="fx-dg-body" aria-hidden="true">
    <div class="fx-dg__head">
      <div>
        <p class="fx-dg__tag">RUNBOOK · STEP 1 OF 3</p>
        <h3 class="fx-dg__title" id="fx-dg-title">Release the write queue</h3>
      </div>
      <button class="fx-dg__close" type="button" data-close aria-label="Close dialog">
        <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" /></svg>
      </button>
    </div>
    <p class="fx-dg__body" id="fx-dg-body">Drain the queue to the replica, confirm the offset is under 40 ms, then re-enable writes. Nothing here is destructive.</p>
    <ol class="fx-dg__steps">
      <li><b>01</b> Drain to replica</li>
      <li><b>02</b> Check offset</li>
      <li><b>03</b> Re-enable writes</li>
    </ol>
    <div class="fx-dg__foot">
      <span class="fx-dg__risk"><i aria-hidden="true"></i>RISK · LOW</span>
      <div class="fx-dg__actions">
        <button class="fx-dg__ghost" type="button" data-later>Later</button>
        <button class="fx-dg__primary" type="button" data-ack>Acknowledge</button>
      </div>
    </div>
  </div>

  <p class="fx-dg__hint">OPEN IT · TAB STAYS INSIDE · ESCAPE CLOSES · FOCUS RETURNS</p>
</div>
`;

const css = `
.fx-dg{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-dg,.fx-dg *,.fx-dg *::before,.fx-dg *::after{box-sizing:border-box}
.fx-dg__scene{position:absolute;inset:0;padding:46px 18px 18px;display:flex;flex-direction:column;
  gap:9px;opacity:.5}
.fx-dg__row{display:block;height:9px;border-radius:2px;
  background:linear-gradient(90deg,rgba(244,244,245,.1),rgba(244,244,245,.03))}
.fx-dg__row:nth-child(1){width:42%}
.fx-dg__row:nth-child(2){width:68%}
.fx-dg__row:nth-child(3){width:56%}
.fx-dg__row:nth-child(4){width:74%}
.fx-dg__log{position:absolute;left:18px;right:18px;top:112px;display:grid;gap:7px;z-index:2}
.fx-dg__log p{margin:0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7.5px;
  letter-spacing:.06em;color:#3F3F46}
.fx-dg__log b{color:#71717A;font-weight:400}
.fx-dg__panel{position:absolute;left:16px;bottom:32px;right:16px;z-index:3;
  padding:14px 15px;border:1px solid rgba(244,244,245,.12);border-radius:5px;
  background:linear-gradient(160deg,rgba(17,17,20,.92),rgba(9,9,11,.82));backdrop-filter:blur(8px)}
.fx-dg__kicker{margin:0 0 7px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.2em;color:#A855F7;text-transform:uppercase}
.fx-dg__line{margin:0 0 12px;font-size:11.5px;line-height:1.5;color:#A1A1AA;max-width:46ch}
.fx-dg__trigger{appearance:none;display:inline-flex;align-items:center;gap:7px;border:1px solid #22D3EE;
  background:#22D3EE;color:#04181C;font-family:inherit;font-size:11.5px;font-weight:600;
  padding:7px 12px;border-radius:2px;cursor:pointer;
  transition:background .2s,box-shadow .2s,transform .16s}
.fx-dg__trigger:hover{background:#67E8F9;box-shadow:0 0 0 3px rgba(34,211,238,.16)}
.fx-dg__trigger:active{transform:scale(.97)}
.fx-dg__trigger:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-dg__trigger[data-done="true"]{background:transparent;color:#22D3EE;border-color:rgba(34,211,238,.5)}
.fx-dg__trigger svg{transition:transform .22s cubic-bezier(.16,1,.3,1)}
.fx-dg__trigger:hover svg{transform:translateX(3px)}
.fx-dg__scrim{position:absolute;inset:0;z-index:4;background:rgba(3,3,5,.62);backdrop-filter:blur(3px);
  opacity:0;pointer-events:none;transition:opacity .3s}
.fx-dg__scrim.is-open{opacity:1;pointer-events:auto}
.fx-dg__dialog{position:absolute;left:50%;top:50%;z-index:5;width:min(88%,382px);
  padding:16px 17px 15px;border:1px solid rgba(244,244,245,.16);border-radius:6px;
  background:linear-gradient(168deg,#131318,#0A0A0D 72%);
  box-shadow:0 34px 80px rgba(0,0,0,.72),0 0 0 1px rgba(34,211,238,.1);
  transform:translate(-50%,-50%) scale(.82);opacity:0;pointer-events:none;
  transform-origin:var(--ox,50%) var(--oy,50%);
  transition:transform .42s cubic-bezier(.16,1,.3,1),opacity .26s}
.fx-dg__dialog.is-open{transform:translate(-50%,-50%) scale(1);opacity:1;pointer-events:auto}
.fx-dg__head{display:flex;align-items:flex-start;gap:12px}
.fx-dg__tag{margin:0 0 6px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.2em;color:#22D3EE;text-transform:uppercase}
.fx-dg__title{margin:0;font-size:17px;font-weight:500;letter-spacing:-.03em;line-height:1.2}
.fx-dg__close{margin-left:auto;flex:none;width:24px;height:24px;display:grid;place-items:center;
  border:1px solid rgba(244,244,245,.16);background:transparent;border-radius:2px;color:#A1A1AA;
  cursor:pointer;transition:color .2s,border-color .2s,background .2s}
.fx-dg__close:hover{color:#F4F4F5;border-color:rgba(244,244,245,.4);background:rgba(244,244,245,.06)}
.fx-dg__close:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-dg__body{margin:11px 0 0;font-size:11.5px;line-height:1.55;color:#A1A1AA}
.fx-dg__steps{margin:13px 0 0;padding:0;list-style:none;display:grid;gap:5px;
  border-top:1px solid rgba(244,244,245,.1);padding-top:11px}
.fx-dg__steps li{display:flex;align-items:baseline;gap:8px;font-size:10.5px;color:#A1A1AA}
.fx-dg__steps b{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  font-weight:400;letter-spacing:.1em;color:#A855F7}
.fx-dg__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;
  margin-top:14px;padding-top:12px;border-top:1px solid rgba(244,244,245,.1);flex-wrap:wrap}
.fx-dg__risk{display:inline-flex;align-items:center;gap:6px;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.16em;
  color:#A1A1AA;text-transform:uppercase}
.fx-dg__risk i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-dg__actions{display:flex;gap:6px;margin-left:auto}
.fx-dg__ghost{appearance:none;border:1px solid rgba(244,244,245,.18);background:transparent;
  color:#A1A1AA;font-family:inherit;font-size:11px;padding:6px 10px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s}
.fx-dg__ghost:hover{color:#F4F4F5;border-color:rgba(244,244,245,.38);background:rgba(244,244,245,.05)}
.fx-dg__ghost:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-dg__primary{appearance:none;border:1px solid #A855F7;background:#A855F7;color:#0B0614;
  font-family:inherit;font-size:11px;font-weight:600;padding:6px 12px;border-radius:2px;cursor:pointer;
  transition:background .2s,transform .16s,box-shadow .2s}
.fx-dg__primary:hover{background:#C084FC;box-shadow:0 0 0 3px rgba(168,85,247,.2)}
.fx-dg__primary:active{transform:scale(.97)}
.fx-dg__primary:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
.fx-dg__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:6}
@container (max-width:430px){
  .fx-dg__panel{left:12px;right:12px;bottom:26px}
  .fx-dg__line{font-size:10.5px}
  .fx-dg__hint{display:none}
  .fx-dg__dialog{width:calc(100% - 28px);padding:14px}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="absolute inset-0 flex flex-col gap-[9px] px-[18px] pb-[18px] pt-[46px] opacity-50" aria-hidden="true">
    <span class="block h-[9px] w-[42%] rounded-sm bg-[linear-gradient(90deg,rgba(244,244,245,0.1),rgba(244,244,245,0.03))]"></span>
    <span class="block h-[9px] w-[68%] rounded-sm bg-[linear-gradient(90deg,rgba(244,244,245,0.1),rgba(244,244,245,0.03))]"></span>
    <span class="block h-[9px] w-[56%] rounded-sm bg-[linear-gradient(90deg,rgba(244,244,245,0.1),rgba(244,244,245,0.03))]"></span>
    <span class="block h-[9px] w-[74%] rounded-sm bg-[linear-gradient(90deg,rgba(244,244,245,0.1),rgba(244,244,245,0.03))]"></span>
  </div>

  <div class="absolute inset-x-[18px] top-28 z-[2] grid gap-[7px]" aria-hidden="true">
    <p class="m-0 font-mono text-[7.5px] tracking-[0.06em] text-[#3F3F46]"><b class="font-normal text-[#71717A]">04:12:07</b> write queue locked · shard 3</p>
    <p class="m-0 font-mono text-[7.5px] tracking-[0.06em] text-[#3F3F46]"><b class="font-normal text-[#71717A]">04:12:09</b> retry 1/3 · backoff 200 ms</p>
    <p class="m-0 font-mono text-[7.5px] tracking-[0.06em] text-[#3F3F46]"><b class="font-normal text-[#71717A]">04:12:14</b> pager · incident 4471 opened</p>
  </div>

  <div class="absolute inset-x-4 bottom-8 z-[3] rounded-[5px] border border-[#F4F4F51F] bg-[linear-gradient(160deg,rgba(17,17,20,0.92),rgba(9,9,11,0.82))] px-[15px] py-3.5 backdrop-blur-[8px]">
    <p class="mb-[7px] mt-0 text-[7px] uppercase tracking-[0.2em] text-[#A855F7]">INCIDENT 4471 · PAGER</p>
    <p class="mb-3 mt-0 max-w-[46ch] text-[11.5px] leading-normal text-[#A1A1AA]">A deploy locked the write queue at 04:12. The runbook is ready to acknowledge.</p>
    <button class="inline-flex cursor-pointer appearance-none items-center gap-[7px] rounded-sm border border-[#22D3EE] bg-[#22D3EE] px-3 py-[7px] text-[11.5px] font-semibold text-[#04181C] transition hover:bg-[#67E8F9] active:scale-[0.97]" type="button" data-trigger aria-haspopup="dialog" aria-expanded="false">
      <span data-trigger-label>Open runbook</span>
      <svg viewBox="0 0 14 14" width="10" height="10" aria-hidden="true"><path d="M2 7h9M8 3.6 11.4 7 8 10.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </button>
  </div>

  <div class="fx-dg__scrim absolute inset-0 z-[4] bg-[#0303059E] opacity-0 backdrop-blur-[3px] transition-opacity duration-300" data-scrim aria-hidden="true"></div>

  <div class="fx-dg__dialog absolute left-1/2 top-1/2 z-[5] w-[min(88%,382px)] rounded-md border border-[#F4F4F529] bg-[linear-gradient(168deg,#131318,#0A0A0D_72%)] px-[17px] py-4 shadow-[0_34px_80px_rgba(0,0,0,0.72)]" data-dialog role="dialog" aria-modal="true" aria-labelledby="fx-dg-title" aria-describedby="fx-dg-body" aria-hidden="true">
    <div class="flex items-start gap-3">
      <div>
        <p class="mb-1.5 mt-0 text-[7px] uppercase tracking-[0.2em] text-[#22D3EE]">RUNBOOK · STEP 1 OF 3</p>
        <h3 class="m-0 text-[17px] font-medium leading-tight tracking-[-0.03em]" id="fx-dg-title">Release the write queue</h3>
      </div>
      <button class="fx-dg__close ml-auto grid h-6 w-6 flex-none cursor-pointer place-items-center rounded-sm border border-[#F4F4F529] bg-transparent text-[#A1A1AA] transition hover:border-[#F4F4F566] hover:bg-[#F4F4F50F] hover:text-[#F4F4F5]" type="button" data-close aria-label="Close dialog">
        <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" /></svg>
      </button>
    </div>
    <p class="mb-0 mt-[11px] text-[11.5px] leading-normal text-[#A1A1AA]" id="fx-dg-body">Drain the queue to the replica, confirm the offset is under 40 ms, then re-enable writes. Nothing here is destructive.</p>
    <ol class="mt-[13px] grid list-none gap-1 border-t border-[#F4F4F51A] p-0 pt-[11px]">
      <li class="flex items-baseline gap-2 text-[10.5px] text-[#A1A1AA]"><b class="text-[8px] font-normal tracking-[0.1em] text-[#A855F7]">01</b>Drain to replica</li>
      <li class="flex items-baseline gap-2 text-[10.5px] text-[#A1A1AA]"><b class="text-[8px] font-normal tracking-[0.1em] text-[#A855F7]">02</b>Check offset</li>
      <li class="flex items-baseline gap-2 text-[10.5px] text-[#A1A1AA]"><b class="text-[8px] font-normal tracking-[0.1em] text-[#A855F7]">03</b>Re-enable writes</li>
    </ol>
    <div class="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#F4F4F51A] pt-3">
      <span class="inline-flex items-center gap-1.5 text-[7px] uppercase tracking-[0.16em] text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#22D3EE] shadow-[0_0_7px_#22D3EE]"></i>RISK · LOW</span>
      <div class="ml-auto flex gap-1.5">
        <button class="cursor-pointer appearance-none rounded-sm border border-[#F4F4F52E] bg-transparent px-2.5 py-1.5 text-[11px] text-[#A1A1AA] transition hover:border-[#F4F4F561] hover:bg-[#F4F4F50D] hover:text-[#F4F4F5]" type="button" data-later>Later</button>
        <button class="cursor-pointer appearance-none rounded-sm border border-[#A855F7] bg-[#A855F7] px-3 py-1.5 text-[11px] font-semibold text-[#0B0614] transition hover:bg-[#C084FC] active:scale-[0.97]" type="button" data-ack>Acknowledge</button>
      </div>
    </div>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">OPEN IT · TAB STAYS INSIDE · ESCAPE CLOSES · FOCUS RETURNS</p>
</div>
`;

const twCss = `
.fx-dg__scrim{transition:opacity 0.3s}
.fx-dg__scrim.is-open{opacity:1;pointer-events:auto}
.fx-dg__dialog{transform:translate(-50%,-50%) scale(0.82);opacity:0;pointer-events:none;transform-origin:var(--ox,50%) var(--oy,50%);transition:transform 0.42s cubic-bezier(0.16,1,0.3,1),opacity 0.26s}
.fx-dg__dialog.is-open{transform:translate(-50%,-50%) scale(1);opacity:1;pointer-events:auto}
.fx-dg__trigger[data-done="true"]{background:transparent;color:#22D3EE;border-color:rgba(34,211,238,0.5)}
.fx-dg__trigger svg{transition:transform 0.22s cubic-bezier(0.16,1,0.3,1)}
.fx-dg__trigger:hover svg{transform:translateX(3px)}
.fx-dg__trigger:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-dg__close:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-dg__ghost:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-dg__primary:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
`;

function setup(root) {
  const trigger = root.querySelector('[data-trigger]');
  const triggerLabel = root.querySelector('[data-trigger-label]');
  const dialog = root.querySelector('[data-dialog]');
  const scrim = root.querySelector('[data-scrim]');
  const closeBtn = root.querySelector('[data-close]');
  const laterBtn = root.querySelector('[data-later]');
  const ackBtn = root.querySelector('[data-ack]');
  const ac = new AbortController();
  const signal = ac.signal;

  let open = false;
  let lastFocus = null;

  function focusables() {
    return Array.prototype.slice
      .call(dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter((node) => !node.disabled && node.offsetParent !== null);
  }

  function openDialog() {
    if (open) return;
    open = true;
    lastFocus = document.activeElement;
    const rootRect = root.getBoundingClientRect();
    const rect = trigger.getBoundingClientRect();
    const midX = rect.left + rect.width / 2;
    const midY = rect.top + rect.height / 2;
    dialog.style.setProperty('--ox', ((midX - rootRect.left) / Math.max(1, rootRect.width)) * 100 + '%');
    dialog.style.setProperty('--oy', ((midY - rootRect.top) / Math.max(1, rootRect.height)) * 100 + '%');
    dialog.classList.add('is-open');
    dialog.setAttribute('aria-hidden', 'false');
    scrim.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    window.setTimeout(() => closeBtn.focus(), 60);
  }

  function closeDialog() {
    if (!open) return;
    open = false;
    dialog.classList.remove('is-open');
    dialog.setAttribute('aria-hidden', 'true');
    scrim.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    else trigger.focus();
  }

  trigger.addEventListener('click', openDialog, { signal });
  closeBtn.addEventListener('click', closeDialog, { signal });
  laterBtn.addEventListener('click', closeDialog, { signal });
  scrim.addEventListener('click', closeDialog, { signal });
  ackBtn.addEventListener('click', () => {
    triggerLabel.textContent = 'Acknowledged';
    trigger.dataset.done = 'true';
    closeDialog();
  }, { signal });

  root.addEventListener('keydown', (event) => {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDialog();
      return;
    }
    if (event.key !== 'Tab') return;
    const list = focusables();
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    }
  }, { signal });

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dg',
  componentName: 'DialogEmergeTrigger'
});

export const mount = component.mount;
export const code = component.code;
export default component;

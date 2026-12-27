import { define } from '../_kit.js';

/* 20 — Pop-up system alert dialog
   The 2001 interruption: a blue title bar, an exclamation tile, two buttons
   and a real focus trap. OK acknowledges and leaves the time on the trigger,
   Cancel dismisses and says so. Escape cancels; Tab cycles inside the box. */

export const meta = {
  slug: 'system-alert-dialog',
  name: 'Pop-up system alert',
  group: 'Navigation, Modals & Micro-UI',
  blurb: 'A 2001 interruption: blue title bar, exclamation tile, two buttons and a real focus trap. OK acknowledges and leaves the time on the trigger; Cancel dismisses. Escape cancels.',
  hint: 'open the alert · OK or Cancel · Escape'
};

const html = `
<div class="fx-al" data-root>
  <span class="fx-al__wall" aria-hidden="true"></span>

  <div class="fx-al__desk">
    <p class="fx-al__kicker">AQUA GLASS · SYSTEM MESSAGES</p>
    <button class="fx-al__trigger" type="button" data-open aria-haspopup="dialog">
      <span class="fx-al__tile" aria-hidden="true">!</span>
      <span class="fx-al__triggerText">Show alert<small data-stamp>NOT YET ACKNOWLEDGED</small></span>
    </button>
    <p class="fx-al__note" data-note>One message waiting. Open it to acknowledge.</p>
  </div>

  <div class="fx-al__scrim" data-scrim aria-hidden="true"></div>

  <div class="fx-al__dialog" role="dialog" aria-modal="true" aria-labelledby="fx-al-title" aria-describedby="fx-al-body" data-dialog hidden>
    <header class="fx-al__bar">
      <span class="fx-al__barTitle" id="fx-al-title">Aqua Glass</span>
      <button class="fx-al__close" type="button" data-close aria-label="Close alert">
        <svg viewBox="0 0 12 12" width="9" height="9" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
      </button>
    </header>

    <div class="fx-al__body">
      <span class="fx-al__tile fx-al__tile--big" aria-hidden="true">!</span>
      <div>
        <p class="fx-al__msg" id="fx-al-body">Your minidisc is about to eject.</p>
        <p class="fx-al__sub">Any unsaved track will be written as a 4-second fragment. Insert a new disc or press Cancel to keep spinning.</p>
      </div>
    </div>

    <footer class="fx-al__foot">
      <button class="fx-al__btn fx-al__btn--go" type="button" data-ok>OK</button>
      <button class="fx-al__btn" type="button" data-cancel>Cancel</button>
    </footer>
  </div>

  <p class="fx-al__hint">OPEN THE ALERT · TAB CYCLES INSIDE · ESCAPE CANCELS</p>
</div>
`;

const css = `
.fx-al{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:linear-gradient(178deg,#9FD9F0 0%,#C7EBF6 48%,#7FB9CF 100%);color:#05313F;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-al,.fx-al *,.fx-al *::before,.fx-al *::after{box-sizing:border-box}
.fx-al__wall{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(40% 30% at 22% 14%,rgba(255,255,255,.92),transparent 70%),
    repeating-linear-gradient(140deg,rgba(255,255,255,.16) 0 1px,transparent 1px 10px)}
.fx-al__desk{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:grid;gap:10px;
  justify-items:center;width:min(84%,330px)}
.fx-al__kicker{margin:0;font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;
  color:#3E7386;text-transform:uppercase}
.fx-al__trigger{appearance:none;cursor:pointer;display:flex;align-items:center;gap:9px;width:100%;
  padding:9px 12px 8px;border-radius:8px;
  background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(226,244,252,.75) 52%,rgba(198,228,242,.85));
  border:1px solid rgba(255,255,255,.95);text-align:left;
  box-shadow:0 1px 0 #fff inset,0 10px 22px rgba(6,60,86,.22),0 0 0 1px rgba(6,70,96,.16);
  transition:transform .18s,box-shadow .2s}
.fx-al__trigger:hover{transform:translateY(-1px);box-shadow:0 1px 0 #fff inset,0 14px 26px rgba(6,60,86,.28),0 0 0 1px rgba(6,70,96,.2)}
.fx-al__trigger:focus-visible{outline:2px solid #05313F;outline-offset:3px}
.fx-al__tile{display:grid;place-items:center;width:26px;height:26px;border-radius:5px;flex:none;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:13px;color:#6B4300;
  background:radial-gradient(circle at 34% 26%,#FFE9A8,#F5C43C 52%,#C08A0B 100%);
  border:1px solid rgba(255,255,255,.85);
  box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 2px 5px rgba(6,60,86,.3);
  text-shadow:0 1px 0 rgba(255,255,255,.55)}
.fx-al__triggerText{display:grid;font-size:11px;font-weight:600;color:#0B4A5E;letter-spacing:-.005em}
.fx-al__triggerText small{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;font-weight:400;
  letter-spacing:.05em;color:#6A93A4;margin-top:2px}
.fx-al__note{margin:0;font-size:10.5px;color:#2F6A7B}
.fx-al__scrim{position:absolute;inset:0;z-index:10;opacity:0;pointer-events:none;
  background:rgba(6,44,58,.32);backdrop-filter:blur(1.5px);transition:opacity .2s}
.fx-al__scrim.is-on{opacity:1;pointer-events:auto}
.fx-al__dialog{position:absolute;left:50%;top:50%;z-index:11;width:min(86%,352px);
  transform:translate(-50%,-50%) scale(.94);opacity:0;
  border-radius:9px;overflow:hidden;
  background:linear-gradient(180deg,#F4FBFE,#E2F1F9 62%,#D3E7F2);
  border:1px solid #7C9AA9;
  box-shadow:0 2px 0 #fff inset,0 26px 54px rgba(4,40,54,.44),0 0 0 1px rgba(6,70,96,.3);
  transition:opacity .2s,transform .24s cubic-bezier(.16,1,.3,1)}
.fx-al__dialog[hidden]{display:none}
.fx-al__dialog.is-on{opacity:1;transform:translate(-50%,-50%) scale(1)}
.fx-al__bar{display:flex;align-items:center;gap:8px;padding:5px 6px 5px 9px;
  background:linear-gradient(180deg,#2E7FA6,#0F5C80 46%,#0A4A69 52%,#1C6F94);
  border-bottom:1px solid rgba(255,255,255,.22);
  box-shadow:0 1px 0 rgba(255,255,255,.4) inset}
.fx-al__barTitle{font-size:10px;font-weight:600;color:#F2FBFF;letter-spacing:.01em;
  text-shadow:0 1px 1px rgba(0,40,60,.7)}
.fx-al__close{margin-left:auto;appearance:none;cursor:pointer;width:16px;height:15px;display:grid;place-items:center;
  border:1px solid rgba(255,255,255,.6);border-radius:3px;
  background:linear-gradient(180deg,#BFE3F4,#4E97B8 52%,#2C7A9C 56%,#8FC6DE);color:#04283A;
  box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 1px 2px rgba(0,30,44,.4)}
.fx-al__close:hover{filter:brightness(1.08)}
.fx-al__close:focus-visible{outline:2px solid #EAFEFF;outline-offset:1px}
.fx-al__body{display:grid;grid-template-columns:auto minmax(0,1fr);gap:11px;padding:16px 16px 12px;align-items:start}
.fx-al__tile--big{width:34px;height:34px;font-size:18px;border-radius:6px}
.fx-al__msg{margin:0;font-size:12.5px;font-weight:600;color:#0B3F52;line-height:1.35}
.fx-al__sub{margin:5px 0 0;font-size:12px;line-height:1.5;color:#2C6376}
.fx-al__foot{display:flex;justify-content:flex-end;gap:7px;padding:10px 14px 13px;
  border-top:1px solid rgba(6,70,96,.16);
  background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(214,236,248,.5))}
.fx-al__btn{appearance:none;cursor:pointer;min-width:70px;padding:6px 12px 5px;border-radius:5px;
  border:1px solid #8CA4B2;background:linear-gradient(180deg,#FFFFFF,#E7F2F8 50%,#CBDDE7 54%,#F6FBFD);
  color:#12495C;font-size:11px;font-weight:600;letter-spacing:.01em;
  box-shadow:0 1px 0 #fff inset,0 2px 4px rgba(6,60,86,.16);
  transition:filter .16s,box-shadow .16s}
.fx-al__btn:hover{filter:brightness(1.04)}
.fx-al__btn:focus-visible{outline:2px solid #05313F;outline-offset:2px;box-shadow:0 0 0 3px rgba(0,174,239,.4)}
.fx-al__btn--go{border-color:#1E7F8F;color:#04283A;
  background:linear-gradient(180deg,#CFF8FF,#5FD4F2 40%,#1A9EC4 100%);
  box-shadow:0 1px 0 rgba(255,255,255,.85) inset,0 3px 9px rgba(10,110,140,.34)}
.fx-al__hint{position:absolute;left:0;right:0;bottom:6px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#2C6076}
@container (max-width:430px){
  .fx-al__desk{width:min(90%,300px)}
  .fx-al__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[linear-gradient(178deg,#9FD9F0_0%,#C7EBF6_48%,#7FB9CF_100%)] text-[#05313F] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_30%_at_22%_14%,rgba(255,255,255,0.92),transparent_70%),repeating-linear-gradient(140deg,rgba(255,255,255,0.16)_0_1px,transparent_1px_10px)]" aria-hidden="true"></span>

  <div class="fx-al__desk absolute left-1/2 top-1/2 grid w-[min(84%,330px)] -translate-x-1/2 -translate-y-1/2 justify-items-center gap-2.5">
    <p class="m-0 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em] text-[#3E7386]">AQUA GLASS · SYSTEM MESSAGES</p>
    <button class="fx-al__trigger flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-white/95 px-3 pb-2 pt-[9px] text-left" type="button" data-open aria-haspopup="dialog">
      <span class="fx-al__tile grid size-[26px] shrink-0 place-items-center rounded-[5px] font-[Silkscreen,ui-monospace,monospace] text-[13px] text-[#6B4300]" aria-hidden="true">!</span>
      <span class="grid text-[11px] font-semibold tracking-[-0.005em] text-[#0B4A5E]">Show alert<small class="mt-0.5 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] font-normal tracking-[0.05em] text-[#6A93A4]" data-stamp>NOT YET ACKNOWLEDGED</small></span>
    </button>
    <p class="m-0 text-[10.5px] text-[#2F6A7B]" data-note>One message waiting. Open it to acknowledge.</p>
  </div>

  <div class="fx-al__scrim absolute inset-0 z-10 opacity-0" data-scrim aria-hidden="true"></div>

  <div class="fx-al__dialog absolute left-1/2 top-1/2 z-[11] w-[min(86%,352px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[9px] border border-[#7C9AA9]" role="dialog" aria-modal="true" aria-labelledby="fx-al-title" aria-describedby="fx-al-body" data-dialog hidden>
    <header class="fx-al__bar flex items-center gap-2 py-[5px] pl-[9px] pr-1.5">
      <span class="text-[10px] font-semibold tracking-[0.01em] text-[#F2FBFF] [text-shadow:0_1px_1px_rgba(0,40,60,0.7)]" id="fx-al-title">Aqua Glass</span>
      <button class="fx-al__close ml-auto grid size-4 cursor-pointer place-items-center rounded-[3px] border border-white/60" type="button" data-close aria-label="Close alert">
        <svg viewBox="0 0 12 12" width="9" height="9" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
      </button>
    </header>

    <div class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-[11px] px-4 pb-3 pt-4">
      <span class="fx-al__tile fx-al__tile--big grid size-[34px] place-items-center rounded-md font-[Silkscreen,ui-monospace,monospace] text-[18px] text-[#6B4300]" aria-hidden="true">!</span>
      <div>
        <p class="m-0 text-[12.5px] font-semibold leading-[1.35] text-[#0B3F52]" id="fx-al-body">Your minidisc is about to eject.</p>
        <p class="mb-0 mt-[5px] text-[12px] leading-[1.5] text-[#2C6376]">Any unsaved track will be written as a 4-second fragment. Insert a new disc or press Cancel to keep spinning.</p>
      </div>
    </div>

    <footer class="flex justify-end gap-[7px] border-t border-[rgba(6,70,96,0.16)] px-3.5 pb-[13px] pt-2.5">
      <button class="fx-al__btn fx-al__btn--go min-w-[70px] cursor-pointer rounded-[5px] border border-[#1E7F8F] px-3 pb-[5px] pt-1.5 text-[11px] font-semibold tracking-[0.01em] text-[#04283A]" type="button" data-ok>OK</button>
      <button class="fx-al__btn min-w-[70px] cursor-pointer rounded-[5px] border border-[#8CA4B2] bg-[linear-gradient(180deg,#FFFFFF,#E7F2F8_50%,#CBDDE7_54%,#F6FBFD)] px-3 pb-[5px] pt-1.5 text-[11px] font-semibold tracking-[0.01em] text-[#12495C]" type="button" data-cancel>Cancel</button>
    </footer>
  </div>

  <p class="absolute inset-x-0 bottom-1.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#2C6076]">OPEN THE ALERT · TAB CYCLES INSIDE · ESCAPE CANCELS</p>
</div>
`;

const twCss = `
.fx-al__trigger{appearance:none;background:linear-gradient(180deg,rgba(255,255,255,0.95),rgba(226,244,252,0.75)_52%,rgba(198,228,242,0.85));box-shadow:0_1px_0_#fff_inset,0_10px_22px_rgba(6,60,86,0.22),0_0_0_1px_rgba(6,70,96,0.16);transition:transform_0.18s,box-shadow_0.2s}
.fx-al__trigger:hover{transform:translateY(-1px);box-shadow:0_1px_0_#fff_inset,0_14px_26px_rgba(6,60,86,0.28),0_0_0_1px_rgba(6,70,96,0.2)}
.fx-al__trigger:focus-visible{outline:2px_solid_#05313F;outline-offset:3px}
.fx-al__tile{background:radial-gradient(circle_at_34%_26%,#FFE9A8,#F5C43C_52%,#C08A0B_100%);border:1px_solid_rgba(255,255,255,0.85);box-shadow:0_1px_0_rgba(255,255,255,0.8)_inset,0_2px_5px_rgba(6,60,86,0.3);text-shadow:0_1px_0_rgba(255,255,255,0.55)}
.fx-al__scrim{background:rgba(6,44,58,0.32);backdrop-filter:blur(1.5px);transition:opacity_0.2s}
.fx-al__scrim.is-on{opacity:1;pointer-events:auto}
.fx-al__dialog{background:linear-gradient(180deg,#F4FBFE,#E2F1F9_62%,#D3E7F2);box-shadow:0_2px_0_#fff_inset,0_26px_54px_rgba(4,40,54,0.44),0_0_0_1px_rgba(6,70,96,0.3);opacity:0;transform:translate(-50%,-50%)_scale(0.94);transition:opacity_0.2s,transform_0.24s_cubic-bezier(0.16,1,0.3,1)}
.fx-al__dialog[hidden]{display:none}
.fx-al__dialog.is-on{opacity:1;transform:translate(-50%,-50%)_scale(1)}
.fx-al__bar{background:linear-gradient(180deg,#2E7FA6,#0F5C80_46%,#0A4A69_52%,#1C6F94);border-bottom:1px_solid_rgba(255,255,255,0.22);box-shadow:0_1px_0_rgba(255,255,255,0.4)_inset}
.fx-al__close{appearance:none;background:linear-gradient(180deg,#BFE3F4,#4E97B8_52%,#2C7A9C_56%,#8FC6DE);color:#04283A;box-shadow:0_1px_0_rgba(255,255,255,0.7)_inset,0_1px_2px_rgba(0,30,44,0.4)}
.fx-al__close:hover{filter:brightness(1.08)}
.fx-al__close:focus-visible{outline:2px_solid_#EAFEFF;outline-offset:1px}
.fx-al__foot{background:linear-gradient(180deg,rgba(255,255,255,0.55),rgba(214,236,248,0.5))}
.fx-al__btn{appearance:none;box-shadow:0_1px_0_#fff_inset,0_2px_4px_rgba(6,60,86,0.16);transition:filter_0.16s,box-shadow_0.16s}
.fx-al__btn:hover{filter:brightness(1.04)}
.fx-al__btn:focus-visible{outline:2px_solid_#05313F;outline-offset:2px;box-shadow:0_0_0_3px_rgba(0,174,239,0.4)}
.fx-al__btn--go{background:linear-gradient(180deg,#CFF8FF,#5FD4F2_40%,#1A9EC4_100%);box-shadow:0_1px_0_rgba(255,255,255,0.85)_inset,0_3px_9px_rgba(10,110,140,0.34)}
@container (max-width:430px){
  .fx-al__dialog{width:min(90%,300px)}
}
`;

function setup(root) {
  const dialog = root.querySelector('[data-dialog]');
  const scrim = root.querySelector('[data-scrim]');
  const openBtn = root.querySelector('[data-open]');
  const stamp = root.querySelector('[data-stamp]');
  const note = root.querySelector('[data-note]');
  const okBtn = root.querySelector('[data-ok]');
  const cancelBtn = root.querySelector('[data-cancel]');
  const closeBtn = root.querySelector('[data-close]');
  let lastFocus = null;

  if (dialog.hasAttribute('hidden')) {
    dialog.style.opacity = '0';
  }

  function open() {
    lastFocus = document.activeElement;
    dialog.hidden = false;
    scrim.classList.add('is-on');
    window.requestAnimationFrame(() => dialog.classList.add('is-on'));
    window.setTimeout(() => okBtn.focus(), 70);
  }

  function close(state) {
    dialog.classList.remove('is-on');
    scrim.classList.remove('is-on');
    window.setTimeout(() => {
      dialog.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }, 200);
    if (state === 'ok') {
      const now = new Date();
      const time = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      stamp.textContent = 'ACKNOWLEDGED ' + time;
      note.textContent = 'Acknowledged at ' + time + '. The disc stays in.';
      openBtn.querySelector('.fx-al__tile').style.background = '';
    } else if (state === 'cancel') {
      stamp.textContent = 'DISMISSED · STILL WAITING';
      note.textContent = 'Dismissed. The message will come back in 5 minutes.';
    }
  }

  openBtn.addEventListener('click', open);
  okBtn.addEventListener('click', () => close('ok'));
  cancelBtn.addEventListener('click', () => close('cancel'));
  closeBtn.addEventListener('click', () => close('cancel'));
  scrim.addEventListener('click', () => close('cancel'));
  void note;

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close('cancel');
      return;
    }
    if (event.key !== 'Tab') return;
    const focusables = [okBtn, cancelBtn, closeBtn];
    const index = focusables.indexOf(document.activeElement);
    event.preventDefault();
    const dir = event.shiftKey ? -1 : 1;
    const next = (index + dir + focusables.length) % focusables.length;
    focusables[next].focus();
  });

  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-al',
  componentName: 'SystemAlertDialog'
});

export const mount = component.mount;
export const code = component.code;
export default component;

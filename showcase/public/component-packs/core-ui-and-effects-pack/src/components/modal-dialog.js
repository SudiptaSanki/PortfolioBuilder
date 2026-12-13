import { define } from '../_kit.js';

/* 03 — Modal dialog
   A centred dialog that scales in over a blurred backdrop, traps
   Tab, closes on Escape, and hands focus back to the button that
   opened it. */

export const meta = {
  slug: 'modal-dialog',
  name: 'Modal dialog',
  group: 'Overlays & Navigation',
  blurb: 'Centred confirmation with a blurred backdrop, scale-in, Tab trap, Escape to close, and focus returned to the trigger afterwards.',
  hint: 'open it, press Escape, open it again and confirm'
};

const rows = [
  ['P-118', 'Kerning pass, winter catalogue', 'Draft'],
  ['P-119', 'Plates for the riso series', 'Draft'],
  ['P-120', 'Imposition tests, 96pp', 'Draft']
];

const html = `
<div class="gx-md__stage" data-stage>
  <div class="gx-md__bar">
    <span class="gx-md__brand">PROJECTS</span>
    <span class="gx-md__read" data-read>DIALOG CLOSED</span>
  </div>

  <div class="gx-md__body">
    <p class="gx-md__kicker">DRAFTS / <span data-count>3</span></p>
    <ul class="gx-md__rows" data-rows>
${rows.map(([id, title, state]) => `      <li data-row><span class="gx-md__id">${id}</span><span class="gx-md__name">${title}</span><em>${state}</em></li>`).join('\n')}
    </ul>
    <button class="gx-md__trigger" type="button" data-trigger>Delete last draft</button>
  </div>

  <div class="gx-md__backdrop" data-backdrop></div>

  <div class="gx-md__dialog" data-dialog role="dialog" aria-modal="true" aria-label="Delete this draft?" tabindex="-1">
    <span class="gx-md__badge" aria-hidden="true">!</span>
    <h3 class="gx-md__title">Delete this draft?</h3>
    <p class="gx-md__copy">The last draft in the list goes away. Plates and history stay intact.</p>
    <div class="gx-md__actions">
      <button class="gx-md__btn" type="button" data-cancel>Cancel</button>
      <button class="gx-md__btn gx-md__btn--danger" type="button" data-confirm>Delete draft</button>
    </div>
  </div>
</div>
`;

const css = `
.gx-md{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-md *,.gx-md *::before,.gx-md *::after{box-sizing:border-box}
.gx-md__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-md__bar{display:flex;align-items:center;justify-content:space-between;padding:11px 15px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-md__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.22em;color:#8593A3}
.gx-md__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#35E0D0}
.gx-md__body{padding:16px 15px;flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}
.gx-md__kicker{margin:0 0 9px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.18em;color:#5C6B7C}
.gx-md__rows{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:1px;
  background:rgba(226,238,250,.07);border:1px solid rgba(226,238,250,.07)}
.gx-md__rows li{display:grid;grid-template-columns:38px 1fr auto;align-items:center;gap:8px;
  background:#0E1319;padding:8px 9px;transition:opacity .3s,transform .3s}
.gx-md__rows li.is-out{opacity:0;transform:translateX(12px)}
.gx-md__id{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;color:#5C6B7C;letter-spacing:.06em}
.gx-md__name{font-size:10.5px;color:#C6D1DC;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gx-md__rows em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.1em;color:#5C6B7C}
.gx-md__trigger{appearance:none;width:100%;border:1px solid rgba(255,123,168,.5);background:rgba(255,123,168,.08);
  color:#FFB7CC;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.12em;
  text-transform:uppercase;padding:9px;border-radius:2px;cursor:pointer;transition:background .2s}
.gx-md__trigger:hover{background:rgba(255,123,168,.17)}
.gx-md__trigger:disabled{opacity:.4;cursor:not-allowed}
.gx-md__backdrop{position:absolute;inset:0;z-index:2;background:rgba(6,9,13,.7);backdrop-filter:blur(5px);
  opacity:0;pointer-events:none;transition:opacity .28s}
.gx-md__backdrop.is-on{opacity:1;pointer-events:auto}
.gx-md__dialog{position:absolute;z-index:3;left:50%;top:50%;width:min(310px,86%);padding:20px 18px 16px;
  background:#141A21;border:1px solid rgba(226,238,250,.16);border-radius:6px;
  box-shadow:0 30px 70px rgba(0,0,0,.6);
  transform:translate(-50%,-46%) scale(.94);opacity:0;pointer-events:none;
  transition:transform .34s cubic-bezier(.16,1,.3,1),opacity .24s}
.gx-md__dialog.is-open{transform:translate(-50%,-50%) scale(1);opacity:1;pointer-events:auto}
.gx-md__dialog:focus{outline:none}
.gx-md__badge{display:grid;place-items:center;width:26px;height:26px;margin-bottom:12px;
  border:1px solid rgba(255,123,168,.5);color:#FF7BA8;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:12px;border-radius:50%}
.gx-md__title{margin:0 0 7px;font-size:17px;letter-spacing:-.03em;font-weight:500}
.gx-md__copy{margin:0 0 16px;font-size:11.5px;line-height:1.6;color:#8593A3}
.gx-md__actions{display:flex;gap:7px}
.gx-md__btn{flex:1;appearance:none;border:1px solid rgba(226,238,250,.18);background:transparent;color:#E9EFF6;
  padding:9px;font-size:11px;border-radius:3px;cursor:pointer;transition:background .2s,border-color .2s}
.gx-md__btn:hover{background:#1B232C}
.gx-md__btn--danger{background:#FF7BA8;border-color:#FF7BA8;color:#2A0713;font-weight:600}
.gx-md__btn--danger:hover{filter:brightness(1.08);background:#FF7BA8}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-4 py-2.5">
    <span class="font-mono text-[9px] tracking-[0.22em] text-[#8593A3]">PROJECTS</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#35E0D0]" data-read>DIALOG CLOSED</span>
  </div>
  <div class="px-4 py-4">
    <p class="mb-2.5 font-mono text-[8px] tracking-[0.18em] text-[#5C6B7C]">DRAFTS / <span data-count>3</span></p>
    <ul class="mb-3.5 grid list-none gap-px border border-[rgba(226,238,250,0.07)] bg-[rgba(226,238,250,0.07)] p-0" data-rows>
${rows.map(([id, title, state]) => `      <li class="grid grid-cols-[38px_1fr_auto] items-center gap-2 bg-[#0E1319] px-2.5 py-2" data-row><span class="font-mono text-[8px] tracking-[0.06em] text-[#5C6B7C]">${id}</span><span class="truncate text-[10.5px] text-[#C6D1DC]">${title}</span><em class="font-mono text-[7.5px] not-italic tracking-[0.1em] text-[#5C6B7C]">${state}</em></li>`).join('\n')}
    </ul>
    <button class="w-full rounded-sm border border-[rgba(255,123,168,0.5)] bg-[rgba(255,123,168,0.08)] py-2.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#FFB7CC] hover:bg-[rgba(255,123,168,0.17)]" type="button" data-trigger>Delete last draft</button>
  </div>
  <div class="gx-md__backdrop absolute inset-0 z-[2] bg-[rgba(6,9,13,0.7)] opacity-0 backdrop-blur-[5px]" data-backdrop></div>
  <div class="gx-md__dialog absolute left-1/2 top-1/2 z-[3] w-[86%] max-w-[310px] rounded-md border border-[rgba(226,238,250,0.16)] bg-[#141A21] px-[18px] pb-4 pt-5 shadow-[0_30px_70px_rgba(0,0,0,0.6)]" data-dialog role="dialog" aria-modal="true" aria-label="Delete this draft?" tabindex="-1">
    <span class="mb-3 grid h-[26px] w-[26px] place-items-center rounded-full border border-[rgba(255,123,168,0.5)] font-mono text-xs text-[#FF7BA8]" aria-hidden="true">!</span>
    <h3 class="mb-2 text-[17px] font-medium tracking-[-0.03em]">Delete this draft?</h3>
    <p class="mb-4 text-[11.5px] leading-relaxed text-[#8593A3]">The last draft in the list goes away. Plates and history stay intact.</p>
    <div class="flex gap-2">
      <button class="flex-1 rounded-sm border border-[rgba(226,238,250,0.18)] py-2.5 text-[11px] hover:bg-[#1B232C]" type="button" data-cancel>Cancel</button>
      <button class="flex-1 rounded-sm border border-[#FF7BA8] bg-[#FF7BA8] py-2.5 text-[11px] font-semibold text-[#2A0713] hover:brightness-110" type="button" data-confirm>Delete draft</button>
    </div>
  </div>
</div>
`;

const twCss = `
div[data-gx="modal-dialog"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-md__dialog{transform:translate(-50%,-46%) scale(.94);opacity:0;pointer-events:none;transition:transform .34s cubic-bezier(.16,1,.3,1),opacity .24s}
.gx-md__dialog.is-open{transform:translate(-50%,-50%) scale(1);opacity:1;pointer-events:auto}
.gx-md__backdrop.is-on{opacity:1;pointer-events:auto}
.gx-md__rows li.is-out{opacity:0;transform:translateX(12px)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const dialog = root.querySelector('[data-dialog]');
  const backdrop = root.querySelector('[data-backdrop]');
  const read = root.querySelector('[data-read]');
  const trigger = root.querySelector('[data-trigger]');
  const count = root.querySelector('[data-count]');
  const list = root.querySelector('[data-rows]');
  const ac = new AbortController();
  const signal = ac.signal;

  let open = false;
  let lastFocus = null;

  function openDialog() {
    open = true;
    lastFocus = document.activeElement;
    dialog.classList.add('is-open');
    backdrop.classList.add('is-on');
    stage.dataset.state = 'open';
    read.textContent = 'DIALOG OPEN';
    window.setTimeout(() => {
      const cancel = root.querySelector('[data-cancel]');
      if (cancel) cancel.focus();
    }, 40);
  }

  function closeDialog(message) {
    if (!open) return;
    open = false;
    dialog.classList.remove('is-open');
    backdrop.classList.remove('is-on');
    stage.dataset.state = 'closed';
    read.textContent = message || 'DIALOG CLOSED';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  trigger.addEventListener('click', openDialog, { signal });
  root.querySelector('[data-cancel]').addEventListener('click', () => closeDialog(), { signal });
  backdrop.addEventListener('click', () => closeDialog(), { signal });

  root.querySelector('[data-confirm]').addEventListener('click', () => {
    const rows = Array.from(list.querySelectorAll('[data-row]'));
    const last = rows[rows.length - 1];
    if (!last) { closeDialog('NOTHING LEFT TO DELETE'); return; }
    last.classList.add('is-out');
    window.setTimeout(() => {
      last.remove();
      const left = list.querySelectorAll('[data-row]').length;
      count.textContent = String(left);
      trigger.disabled = left === 0;
      trigger.textContent = left === 0 ? 'No drafts left' : 'Delete last draft';
    }, 260);
    closeDialog('DRAFT DELETED · ' + (rows.length - 1) + ' LEFT');
  }, { signal });

  root.addEventListener('keydown', (event) => {
    if (!open) return;
    if (event.key === 'Escape') {
      event.stopPropagation();
      closeDialog();
      return;
    }
    if (event.key !== 'Tab') return;
    const list2 = Array.from(dialog.querySelectorAll('button')).filter((el) => el.offsetParent !== null);
    if (!list2.length) return;
    const first = list2[0];
    const last = list2[list2.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }, { signal });

  stage.dataset.state = 'closed';
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-md',
  componentName: 'ModalDialog'
});

export const mount = component.mount;
export const code = component.code;
export default component;

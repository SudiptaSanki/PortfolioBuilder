import { define } from '../_kit.js';

/* 22 — Keyboard-accessible dialog shell
   A scoped modal dialog with the full keyboard contract: the trigger
   opens it, focus moves inside, Tab and Shift+Tab wrap between the
   dialog's controls, Escape or the backdrop closes it and focus returns
   to the trigger, which reports what was acknowledged. */

export const meta = {
  slug: 'keyboard-accessible-dialog-shell',
  name: 'Keyboard-accessible dialog shell',
  group: 'Editorial & Telemetry Micro-UI',
  blurb: 'A scoped modal with the whole keyboard contract: trigger opens, focus moves inside, Tab and Shift+Tab wrap between controls, Escape or backdrop closes and focus returns to the trigger, which reports Keep or Discard.',
  hint: 'click trigger · Tab traps · Esc closes'
};

const html = `
<div class="fx-dlg" data-root>
  <span class="fx-dlg__bg" aria-hidden="true"></span>

  <div class="fx-dlg__rest">
    <p class="fx-dlg__kicker">DIALOG SHELL · FOCUS TRAP</p>
    <h3 class="fx-dlg__heading">Exposure notes</h3>
    <p class="fx-dlg__lede">Two frames were metered hot on the harbour take. Keep the notes or discard them before the next slate.</p>
    <button class="fx-dlg__trigger" type="button" data-trigger aria-haspopup="dialog" aria-expanded="false">Open exposure notes</button>
    <p class="fx-dlg__status" data-status role="status" aria-live="polite">No notes acknowledged yet.</p>
  </div>

  <div class="fx-dlg__overlay" data-overlay aria-hidden="true"></div>
  <div class="fx-dlg__dialog" role="dialog" aria-modal="true" aria-labelledby="fx-dlg-title" aria-describedby="fx-dlg-desc" data-dialog aria-hidden="true">
    <div class="fx-dlg__head">
      <span class="fx-dlg__icon" aria-hidden="true">!</span>
      <div>
        <h4 class="fx-dlg__title" id="fx-dlg-title">Keep these exposure notes?</h4>
        <p class="fx-dlg__desc" id="fx-dlg-desc">Take 3 at 18:42 metered +1.7 EV on the harbour lights. Saved notes go to the camera log for the next operator.</p>
      </div>
      <button class="fx-dlg__x" type="button" data-close aria-label="Close dialog">✕</button>
    </div>
    <div class="fx-dlg__actions">
      <button class="fx-dlg__btn" type="button" data-discard>Discard</button>
      <button class="fx-dlg__btn fx-dlg__btn--go" type="button" data-keep>Keep notes</button>
    </div>
  </div>

  <div class="fx-dlg__hud">
    <span class="fx-dlg__tag"><i aria-hidden="true"></i>DIALOG SHELL · ARIA-MODAL</span>
    <span class="fx-dlg__read" data-read>CLOSED · FOCUS ON TRIGGER</span>
  </div>
</div>
`;

const css = `
.fx-dlg{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(74% 66% at 50% 42%,#17151A,#0A090C 78%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-dlg,.fx-dlg *,.fx-dlg *::before,.fx-dlg *::after{box-sizing:border-box}
.fx-dlg [data-root]{position:absolute;inset:0}
.fx-dlg__bg{position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(112deg,rgba(245,240,230,.028) 0 1px,transparent 1px 8px)}
.fx-dlg__rest{position:absolute;left:50%;top:50%;transform:translate(-50%,-54%);width:min(66%,420px);text-align:center;z-index:2}
.fx-dlg__kicker{margin:0 0 8px;font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.11em;color:#F4B860}
.fx-dlg__heading{margin:0;font-size:clamp(20px,3.6cqw,28px);letter-spacing:-.035em;font-weight:600}
.fx-dlg__lede{margin:10px auto 18px;max-width:42ch;font-size:11.5px;line-height:1.6;color:#BDB5A6}
.fx-dlg__trigger{appearance:none;cursor:pointer;padding:10px 16px 9px;border-radius:3px;
  border:1px solid #F4B860;background:rgba(244,184,96,.14);color:#F4B860;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:7px;letter-spacing:.08em;text-transform:uppercase;
  transition:background .2s,color .2s,transform .2s,box-shadow .2s}
.fx-dlg__trigger:hover{background:#F4B860;color:#1A1206;transform:translateY(-1px);box-shadow:0 0 22px rgba(244,184,96,.35)}
.fx-dlg__trigger:active{transform:translateY(0) scale(.97)}
.fx-dlg__trigger.is-acked{border-color:#6FE3F2;color:#6FE3F2;background:rgba(111,227,242,.12)}
.fx-dlg__status{margin:12px 0 0;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.55)}
.fx-dlg__overlay{position:absolute;inset:0;z-index:5;background:rgba(6,5,8,.66);backdrop-filter:blur(5px);
  opacity:0;pointer-events:none;transition:opacity .28s ease}
.fx-dlg__dialog{position:absolute;left:50%;top:50%;z-index:6;width:min(74%,470px);transform:translate(-50%,-46%) scale(.94);
  transform-origin:var(--ox,50%) var(--oy,60%);
  border-radius:8px;padding:18px 18px 16px;
  background:linear-gradient(168deg,#1E1921,#110E13);border:1px solid rgba(245,240,230,.2);
  box-shadow:0 32px 66px rgba(0,0,0,.7),inset 0 1px 0 rgba(245,240,230,.14);
  opacity:0;pointer-events:none;visibility:hidden;
  transition:opacity .26s ease,transform .38s cubic-bezier(.22,1,.36,1),visibility 0s linear .3s}
.fx-dlg.is-open .fx-dlg__overlay{opacity:1;pointer-events:auto}
.fx-dlg.is-open .fx-dlg__dialog{opacity:1;pointer-events:auto;visibility:visible;transform:translate(-50%,-50%) scale(1);
  transition:opacity .26s ease,transform .38s cubic-bezier(.22,1,.36,1),visibility 0s}
.fx-dlg__head{display:flex;align-items:flex-start;gap:12px}
.fx-dlg__icon{flex:none;width:26px;height:26px;display:grid;place-items:center;border-radius:50%;
  background:rgba(244,184,96,.16);border:1px solid rgba(244,184,96,.6);color:#F4B860;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:10px}
.fx-dlg__title{margin:0;font-size:15px;letter-spacing:-.02em;font-weight:600}
.fx-dlg__desc{margin:6px 0 0;font-size:11px;line-height:1.55;color:#BDB5A6}
.fx-dlg__x{flex:none;margin-left:auto;appearance:none;cursor:pointer;width:24px;height:24px;border-radius:50%;
  border:1px solid rgba(245,240,230,.2);background:rgba(10,9,12,.6);color:#A69F92;font-size:10px;line-height:1;
  transition:border-color .2s,color .2s,background .2s}
.fx-dlg__x:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12)}
.fx-dlg__x:focus-visible,.fx-dlg__btn:focus-visible,.fx-dlg__trigger:focus-visible{outline:2px solid #6FE3F2;outline-offset:2px}
.fx-dlg__actions{display:flex;justify-content:flex-end;gap:8px;margin-top:16px}
.fx-dlg__btn{appearance:none;cursor:pointer;padding:8px 13px 7px;border-radius:3px;
  border:1px solid rgba(245,240,230,.26);background:rgba(10,9,12,.6);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-dlg__btn:hover{border-color:#F4B860;color:#F4B860;transform:translateY(-1px)}
.fx-dlg__btn--go{border-color:#F4B860;background:#F4B860;color:#1A1206}
.fx-dlg__btn--go:hover{background:#FFD083;color:#1A1206}
.fx-dlg__hud{position:absolute;left:14px;right:14px;top:13px;z-index:8;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-dlg__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2)}
.fx-dlg__tag i{width:5px;height:5px;border-radius:50%;background:#6FE3F2;box-shadow:0 0 7px #6FE3F2}
.fx-dlg__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
@container (max-width:460px){
  .fx-dlg__rest{width:82%}
  .fx-dlg__dialog{width:88%;padding:14px 13px 13px}
  .fx-dlg__desc{font-size:10px}
}
@media (prefers-reduced-motion: reduce){
  .fx-dlg__overlay,.fx-dlg__dialog,.fx-dlg__trigger,.fx-dlg__btn,.fx-dlg__x{transition:none}
}
`;

const twHtml = `
<div class="fx-dlg relative h-full w-full overflow-hidden bg-[radial-gradient(74%_66%_at_50%_42%,#17151A,#0A090C_78%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(112deg,rgba(245,240,230,0.028)_0_1px,transparent_1px_8px)]" aria-hidden="true"></span>

  <div class="absolute left-1/2 top-1/2 z-[2] w-[min(66%,420px)] -translate-x-1/2 -translate-y-[54%] text-center">
    <p class="m-0 mb-2 font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.11em] text-[#F4B860]">DIALOG SHELL · FOCUS TRAP</p>
    <h3 class="m-0 text-[clamp(20px,3.6cqw,28px)] font-semibold tracking-[-0.035em]">Exposure notes</h3>
    <p class="mx-auto mb-[18px] mt-2.5 max-w-[42ch] text-[11.5px] leading-normal text-[#BDB5A6]">Two frames were metered hot on the harbour take. Keep the notes or discard them before the next slate.</p>
    <button class="fx-dlg__trigger cursor-pointer appearance-none rounded-sm border border-[#F4B860] bg-[rgba(244,184,96,0.14)] px-4 pb-[9px] pt-2.5 font-[Silkscreen,ui-monospace,monospace] text-[7px] uppercase tracking-[0.08em] text-[#F4B860]" type="button" data-trigger aria-haspopup="dialog" aria-expanded="false">Open exposure notes</button>
    <p class="m-0 mt-3 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/55" data-status role="status" aria-live="polite">No notes acknowledged yet.</p>
  </div>

  <div class="fx-dlg__overlay absolute inset-0 z-[5] bg-[rgba(6,5,8,0.66)] opacity-0 backdrop-blur-[5px]" data-overlay aria-hidden="true"></div>
  <div class="fx-dlg__dialog absolute left-1/2 top-1/2 z-[6] w-[min(74%,470px)] rounded-lg border border-white/20 bg-[linear-gradient(168deg,#1E1921,#110E13)] px-[18px] pb-4 pt-[18px] opacity-0" role="dialog" aria-modal="true" aria-labelledby="fx-dlg-title" aria-describedby="fx-dlg-desc" data-dialog aria-hidden="true">
    <div class="flex items-start gap-3">
      <span class="grid size-[26px] flex-none place-items-center rounded-full border border-[rgba(244,184,96,0.6)] bg-[rgba(244,184,96,0.16)] font-[Silkscreen,ui-monospace,monospace] text-[10px] text-[#F4B860]" aria-hidden="true">!</span>
      <div>
        <h4 class="m-0 text-[15px] font-semibold tracking-[-0.02em]" id="fx-dlg-title">Keep these exposure notes?</h4>
        <p class="m-0 mt-1.5 text-[11px] leading-normal text-[#BDB5A6]" id="fx-dlg-desc">Take 3 at 18:42 metered +1.7 EV on the harbour lights. Saved notes go to the camera log for the next operator.</p>
      </div>
      <button class="fx-dlg__x ml-auto size-6 flex-none cursor-pointer appearance-none rounded-full border border-white/20 bg-[rgba(10,9,12,0.6)] text-[10px] leading-none text-[#A69F92]" type="button" data-close aria-label="Close dialog">✕</button>
    </div>
    <div class="mt-4 flex justify-end gap-2">
      <button class="fx-dlg__btn cursor-pointer appearance-none rounded-sm border border-white/25 bg-[rgba(10,9,12,0.6)] px-[13px] pb-[7px] pt-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-discard>Discard</button>
      <button class="fx-dlg__btn fx-dlg__btn--go cursor-pointer appearance-none rounded-sm border border-[#F4B860] bg-[#F4B860] px-[13px] pb-[7px] pt-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em] text-[#1A1206]" type="button" data-keep>Keep notes</button>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[8] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#6FE3F2] shadow-[0_0_7px_#6FE3F2]" aria-hidden="true"></i>DIALOG SHELL · ARIA-MODAL</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>CLOSED · FOCUS ON TRIGGER</span>
  </div>
</div>
`;

const twCss = `
.fx-dlg__trigger{transition:background_0.2s,color_0.2s,transform_0.2s,box-shadow_0.2s}
.fx-dlg__trigger:hover{background:#F4B860;color:#1A1206;transform:translateY(-1px);box-shadow:0_0_22px_rgba(244,184,96,0.35)}
.fx-dlg__trigger.is-acked{border-color:#6FE3F2;color:#6FE3F2;background:rgba(111,227,242,0.12)}
.fx-dlg__overlay{transition:opacity_0.28s_ease;pointer-events:none}
.fx-dlg__dialog{transform:translate(-50%,-46%)_scale(0.94);transform-origin:var(--ox,50%)_var(--oy,60%);box-shadow:0_32px_66px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(245,240,230,0.14);pointer-events:none;visibility:hidden;transition:opacity_0.26s_ease,transform_0.38s_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_0.3s}
.fx-dlg.is-open .fx-dlg__overlay{opacity:1;pointer-events:auto}
.fx-dlg.is-open .fx-dlg__dialog{opacity:1;pointer-events:auto;visibility:visible;transform:translate(-50%,-50%)_scale(1);transition:opacity_0.26s_ease,transform_0.38s_cubic-bezier(0.22,1,0.36,1),visibility_0s}
.fx-dlg__x{transition:border-color_0.2s,color_0.2s,background_0.2s}
.fx-dlg__x:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12)}
.fx-dlg__x:focus-visible,.fx-dlg__btn:focus-visible,.fx-dlg__trigger:focus-visible{outline:2px_solid_#6FE3F2;outline-offset:2px}
.fx-dlg__btn{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-dlg__btn:hover{border-color:#F4B860;color:#F4B860;transform:translateY(-1px)}
.fx-dlg__btn--go:hover{background:#FFD083;color:#1A1206}
@media (prefers-reduced-motion: reduce){.fx-dlg__overlay,.fx-dlg__dialog,.fx-dlg__trigger,.fx-dlg__btn,.fx-dlg__x{transition:none}}
`;

function setup(root) {
  const trigger = root.querySelector('[data-trigger]');
  const overlay = root.querySelector('[data-overlay]');
  const dialog = root.querySelector('[data-dialog]');
  const closeBtn = root.querySelector('[data-close]');
  const discard = root.querySelector('[data-discard]');
  const keep = root.querySelector('[data-keep]');
  const status = root.querySelector('[data-status]');
  const read = root.querySelector('[data-read]');
  let open = false;

  function focusables() {
    return Array.from(dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter((el) => !el.disabled && el.offsetParent !== null);
  }

  function paint() {
    root.classList.toggle('is-open', open);
    dialog.setAttribute('aria-hidden', open ? 'false' : 'true');
    overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    read.textContent = open ? 'OPEN · ' + focusables().length + ' FOCUSABLE · TAB TRAPPED' : 'CLOSED · FOCUS ON TRIGGER';
  }

  function openDialog() {
    if (open) return;
    open = true;
    const tr = trigger.getBoundingClientRect();
    const dr = dialog.getBoundingClientRect();
    if (tr.width && dr.width) {
      const ox = Math.max(0, Math.min(100, ((tr.left + tr.width / 2 - dr.left) / dr.width) * 100));
      const oy = Math.max(0, Math.min(100, ((tr.top + tr.height / 2 - dr.top) / dr.height) * 100));
      dialog.style.setProperty('--ox', ox.toFixed(1) + '%');
      dialog.style.setProperty('--oy', oy.toFixed(1) + '%');
    }
    paint();
    window.setTimeout(() => {
      const list = focusables();
      if (list.length) list[0].focus();
    }, 40);
  }

  function closeDialog(ack) {
    if (!open) return;
    open = false;
    paint();
    if (ack === 'keep') {
      status.textContent = 'KEPT · notes saved to the camera log at 18:42.';
      trigger.classList.add('is-acked');
      trigger.textContent = 'Notes kept ✓';
    } else if (ack === 'discard') {
      status.textContent = 'DISCARDED · notes cleared, slate ready.';
      trigger.classList.remove('is-acked');
      trigger.textContent = 'Open exposure notes';
    }
    if (trigger.focus) trigger.focus();
  }

  function onKey(event) {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDialog();
      return;
    }
    if (event.key === 'Tab') {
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
      } else if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function onOverlay() { closeDialog(); }
  function onClose() { closeDialog(); }
  function onDiscard() { closeDialog('discard'); }
  function onKeep() { closeDialog('keep'); }

  trigger.addEventListener('click', openDialog);
  closeBtn.addEventListener('click', onClose);
  discard.addEventListener('click', onDiscard);
  keep.addEventListener('click', onKeep);
  overlay.addEventListener('click', onOverlay);
  root.addEventListener('keydown', onKey);

  paint();
  return () => {
    trigger.removeEventListener('click', openDialog);
    closeBtn.removeEventListener('click', onClose);
    discard.removeEventListener('click', onDiscard);
    keep.removeEventListener('click', onKeep);
    overlay.removeEventListener('click', onOverlay);
    root.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dlg',
  componentName: 'KeyboardDialogShell'
});

export const mount = component.mount;
export const code = component.code;
export default component;

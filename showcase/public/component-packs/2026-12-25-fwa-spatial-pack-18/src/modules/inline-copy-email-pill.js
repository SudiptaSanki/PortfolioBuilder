import { define } from '../_kit.js';

/* 24 — Inline copy email pill
   A pill that shows an email address, a Copy button that copies it (with a
   selectable fallback when the clipboard is unavailable) and a mailto link
   beside it. The copy button morphs to a checking "Copied" state for a moment
   and the readout confirms the address. */

export const meta = {
  slug: 'inline-copy-email-pill',
  name: 'Inline copy email pill',
  group: 'Print Tickets & Tactile Controls',
  blurb: 'A pill holding an email address, a Copy button with a real clipboard write (and a selectable fallback) and a mailto link beside it. Copy morphs into a checking "Copied" state for a moment while the readout confirms the address.',
  hint: 'press Copy · or open the mail draft'
};

const EMAIL = 'hello@unzipped.archive';

const html = `
<div class="fx-ice__inner" data-root>
  <div class="fx-ice__card">
    <p class="fx-ice__kicker">Booking & press</p>
    <h3 class="fx-ice__head">Write to the archive</h3>
    <p class="fx-ice__copy">For press copies, listening-room bookings or a lost-download reissue, the same inbox reads everything.</p>
    <div class="fx-ice__pill">
      <span class="fx-ice__dot" aria-hidden="true"></span>
      <span class="fx-ice__email" data-email>${EMAIL}</span>
      <button class="fx-ice__copy" type="button" data-copy aria-label="Copy email address">
        <span class="fx-ice__copyicon" aria-hidden="true"><i></i></span>
        <span class="fx-ice__copylabel" data-copylabel>Copy</span>
      </button>
      <a class="fx-ice__write" href="mailto:${EMAIL}?subject=Archive%20enquiry" data-write>Write</a>
    </div>
    <p class="fx-ice__read" data-read>Ready · press Copy to copy the address</p>
  </div>
  <p class="fx-ice__hint">Copy uses the clipboard · Write opens a mail draft</p>
</div>
`;

const css = `
.fx-ice{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ice,.fx-ice *,.fx-ice *::before,.fx-ice *::after{box-sizing:border-box}
.fx-ice__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;background:radial-gradient(86% 80% at 50% 36%,#172433 0%,#0C0F14 62%,#080B10 100%)}
.fx-ice__card{width:min(100%,430px);display:flex;flex-direction:column;gap:8px;padding:20px 20px 16px;border-radius:22px;border:1px solid rgba(234,240,246,.13);background:linear-gradient(170deg,rgba(22,30,42,.95),rgba(10,14,20,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 22px 44px rgba(0,0,0,.46)}
.fx-ice__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:#F59E0B}
.fx-ice__head{margin:0;font-size:22px;font-weight:650;letter-spacing:-.045em;line-height:1.05;color:#F6F8FB}
.fx-ice__copy{margin:0;font-size:12px;line-height:1.55;color:#B7C2CF;max-width:42ch}
.fx-ice__pill{display:flex;align-items:center;gap:8px;margin-top:8px;padding:6px 6px 6px 14px;border-radius:999px;border:1px solid rgba(234,240,246,.16);background:rgba(8,12,18,.72);box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
.fx-ice__dot{flex:none;width:7px;height:7px;border-radius:50%;background:#7DD3FC;box-shadow:0 0 0 3px rgba(125,211,252,.18),0 0 10px rgba(125,211,252,.6)}
.fx-ice__email{flex:1;min-width:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:11px;letter-spacing:.01em;color:#EAF0F6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;user-select:all}
.fx-ice__copy{appearance:none;flex:none;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(245,158,11,.55);background:rgba(245,158,11,.16);color:#FDE68A;font-family:inherit;font-size:11.5px;font-weight:650;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .24s cubic-bezier(.2,1.4,.4,1)}
.fx-ice__copy:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-ice__copy:active{transform:scale(.95)}
@media (hover:hover){.fx-ice__copy:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-ice__copyicon{position:relative;display:block;width:11px;height:12px;border:1.5px solid currentColor;border-radius:2px}
.fx-ice__copyicon::before{content:"";position:absolute;left:2px;top:-4px;width:9px;height:11px;border:1.5px solid currentColor;border-radius:2px;background:transparent;opacity:0;transition:opacity .2s,transform .24s cubic-bezier(.2,1.5,.4,1);transform:translate(-2px,2px)}
.fx-ice__copy i{position:absolute;left:50%;top:50%;width:8px;height:4px;margin:-3px 0 0 -4px;border-left:1.6px solid currentColor;border-bottom:1.6px solid currentColor;transform:rotate(-45deg) scale(0);opacity:0;transition:transform .26s cubic-bezier(.2,1.6,.4,1),opacity .18s;font-style:normal}
.fx-ice__copy.is-copied{background:#7DD3FC;border-color:#7DD3FC;color:#082F49}
.fx-ice__copy.is-copied .fx-ice__copyicon{border-color:transparent}
.fx-ice__copy.is-copied .fx-ice__copyicon::before{opacity:0}
.fx-ice__copy.is-copied i{transform:rotate(-45deg) scale(1);opacity:1}
.fx-ice__write{appearance:none;flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(125,211,252,.45);background:rgba(125,211,252,.1);color:#E0F2FE;font-family:inherit;font-size:11.5px;font-weight:600;text-decoration:none;transition:background .22s,color .22s,border-color .22s,transform .24s cubic-bezier(.2,1.4,.4,1)}
.fx-ice__write:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-ice__write:active{transform:scale(.95)}
@media (hover:hover){.fx-ice__write:hover{background:#7DD3FC;border-color:#7DD3FC;color:#082F49}}
.fx-ice__read{margin:2px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.05em;color:#7DD3FC;font-variant-numeric:tabular-nums}
.fx-ice__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-ice__inner{padding:10px}
  .fx-ice__card{padding:15px 13px 12px;border-radius:18px}
  .fx-ice__head{font-size:19px}
  .fx-ice__pill{padding:5px 5px 5px 11px;gap:6px}
  .fx-ice__email{font-size:9.5px}
  .fx-ice__copy,.fx-ice__write{padding:0 11px;font-size:10.5px}
  .fx-ice__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-ice__copy,.fx-ice__copyicon::before,.fx-ice__copy i,.fx-ice__write{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ice__inner absolute inset-0 flex flex-col items-center justify-center gap-2.5 p-4" data-root>
  <div class="fx-ice__card flex w-full max-w-[430px] flex-col gap-2 rounded-3xl px-5 pb-4 pt-5">
    <p class="fx-ice__kicker m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8px] uppercase tracking-[0.14em]">Booking &amp; press</p>
    <h3 class="fx-ice__head m-0 text-[22px] font-semibold leading-none" data-name>Write to the archive</h3>
    <p class="fx-ice__copy m-0 max-w-[42ch] text-xs leading-normal">For press copies, listening-room bookings or a lost-download reissue, the same inbox reads everything.</p>
    <div class="fx-ice__pill mt-2 flex items-center gap-2 rounded-full border py-1.5 pl-3.5 pr-1.5">
      <span class="fx-ice__dot size-[7px] flex-none rounded-full" aria-hidden="true"></span>
      <span class="fx-ice__email min-w-0 flex-1 truncate font-[Commit_Mono,ui-monospace,monospace] text-[11px]" data-email>${EMAIL}</span>
      <button class="fx-ice__copy inline-flex min-h-11 flex-none cursor-pointer touch-manipulation items-center gap-1.5 rounded-full px-3.5 text-[11.5px] font-semibold" type="button" data-copy aria-label="Copy email address">
        <span class="fx-ice__copyicon relative block" aria-hidden="true"><i></i></span>
        <span class="fx-ice__copylabel" data-copylabel>Copy</span>
      </button>
      <a class="fx-ice__write inline-flex min-h-11 flex-none items-center rounded-full px-3.5 text-[11.5px] font-semibold no-underline" href="mailto:${EMAIL}?subject=Archive%20enquiry" data-write>Write</a>
    </div>
    <p class="fx-ice__read mb-0 mt-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.05em]" data-read>Ready · press Copy to copy the address</p>
  </div>
  <p class="fx-ice__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Copy uses the clipboard · Write opens a mail draft</p>
</div>
`;

const twCss = css;

function setup(root) {
  const copyBtn = root.querySelector('[data-copy]');
  const labelEl = root.querySelector('[data-copylabel]');
  const readEl = root.querySelector('[data-read]');
  const emailEl = root.querySelector('[data-email]');
  let resetTimer = 0;

  function webCopy(text) {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-9999px';
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      area.remove();
      return ok;
    } catch (e) { return false; }
  }

  async function onCopy() {
    const text = (emailEl.textContent || '').trim();
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (e) { ok = false; }
    if (!ok) ok = webCopy(text);
    copyBtn.classList.toggle('is-copied', ok);
    labelEl.textContent = ok ? 'Copied' : 'Select';
    readEl.textContent = ok ? 'Copied · ' + text : 'Clipboard blocked · the address is selected for you';
    root.setAttribute('data-copied', ok ? 'true' : 'false');
    if (!ok) {
      try {
        const range = document.createRange();
        range.selectNodeContents(emailEl);
        const sel = window.getSelection();
        if (sel) { sel.removeAllRanges(); sel.addRange(range); }
      } catch (e) { /* noop */ }
    }
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(function () {
      copyBtn.classList.remove('is-copied');
      labelEl.textContent = 'Copy';
      readEl.textContent = 'Ready · press Copy to copy the address';
      root.setAttribute('data-copied', 'idle');
    }, 1800);
  }

  copyBtn.addEventListener('click', onCopy);
  root.setAttribute('data-copied', 'idle');
  return function () {
    window.clearTimeout(resetTimer);
    copyBtn.removeEventListener('click', onCopy);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ice',
  componentName: 'InlineCopyEmailPill'
});

export const mount = component.mount;
export const code = component.code;
export default component;

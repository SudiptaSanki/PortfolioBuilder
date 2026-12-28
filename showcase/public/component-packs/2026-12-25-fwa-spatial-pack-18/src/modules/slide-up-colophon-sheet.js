import { define } from '../_kit.js';

/* 22 — Slide-up colophon sheet
   A quiet "Colophon" button opens a bottom sheet that slides up over the
   card. The sheet is a real dialog layer: focus moves to Close, Escape and
   the backdrop close it, focus returns to the trigger, and the sheet carries
   overscroll-behavior: contain. */

export const meta = {
  slug: 'slide-up-colophon-sheet',
  name: 'Slide-up colophon sheet',
  group: 'Print Tickets & Tactile Controls',
  blurb: 'A quiet Colophon button opens a bottom sheet that slides up over the card. Focus moves to Close, Escape and the backdrop dismiss it, focus returns to the trigger, and the sheet carries overscroll-behavior: contain so its scroll never chains.',
  hint: 'press Colophon · press Escape or the scrim to close'
};

const html = `
<div class="fx-suc__inner" data-root>
  <div class="fx-suc__stage" data-stage>
    <div class="fx-suc__card">
      <p class="fx-suc__kicker">Edition notes</p>
      <h3 class="fx-suc__head">Printed, pressed,<br/>then unzipped.</h3>
      <p class="fx-suc__copy">Every record in the archive ships with a colophon card: typefaces, paper stock and the run size, set in one small table.</p>
      <button class="fx-suc__open" type="button" data-open-btn aria-haspopup="dialog" aria-expanded="false">Colophon</button>
    </div>
    <div class="fx-suc__scrim" data-scrim aria-hidden="true"></div>
    <section class="fx-suc__sheet" data-sheet role="dialog" aria-modal="true" aria-labelledby="fx-suc-title" aria-hidden="true" tabindex="-1">
      <div class="fx-suc__grab" aria-hidden="true"></div>
      <div class="fx-suc__shead">
        <div>
          <p class="fx-suc__skicker">Colophon</p>
          <h4 class="fx-suc__stitle" id="fx-suc-title">How this edition was made</h4>
        </div>
        <button class="fx-suc__close" type="button" data-close aria-label="Close colophon">Close</button>
      </div>
      <div class="fx-suc__sbody">
        <dl class="fx-suc__dl">
          <div><dt>Display</dt><dd>Switzer · 650 / 750</dd></div>
          <div><dt>Mono</dt><dd>Commit Mono · 400</dd></div>
          <div><dt>Stock</dt><dd>320 gsm warm uncoated</dd></div>
          <div><dt>Seal</dt><dd>Double-ring rubber, amber ink</dd></div>
          <div><dt>Run</dt><dd>300 numbered copies</dd></div>
          <div><dt>Archive</dt><dd>Unzipped, December 2026</dd></div>
        </dl>
        <p class="fx-suc__sfoot">Everything here is set to be handled: tear the stub, open the lid, press the seal.</p>
      </div>
    </section>
  </div>
  <p class="fx-suc__read" data-read>Sheet closed</p>
</div>
`;

const css = `
.fx-suc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-suc,.fx-suc *,.fx-suc *::before,.fx-suc *::after{box-sizing:border-box}
.fx-suc__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:16px;background:radial-gradient(86% 80% at 50% 36%,#172433 0%,#0C0F14 62%,#080B10 100%)}
.fx-suc__stage{position:relative;width:min(100%,400px);height:280px;border-radius:22px;overflow:hidden;border:1px solid rgba(234,240,246,.13);background:linear-gradient(170deg,#17222F,#0B1017);box-shadow:0 24px 46px rgba(0,0,0,.46)}
.fx-suc__card{position:relative;z-index:1;height:100%;padding:22px 20px 18px;display:flex;flex-direction:column;gap:8px;justify-content:center}
.fx-suc__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:#F59E0B}
.fx-suc__head{margin:0;font-size:29px;font-weight:700;letter-spacing:-.05em;line-height:.98;color:#F6F8FB}
.fx-suc__copy{margin:0;font-size:12.5px;line-height:1.58;color:#B7C2CF;max-width:36ch}
.fx-suc__open{appearance:none;align-self:flex-start;margin-top:6px;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(245,158,11,.55);background:rgba(245,158,11,.15);color:#FDE68A;font-family:inherit;font-size:12px;font-weight:650;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-suc__open:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-suc__open:active{transform:scale(.95)}
@media (hover:hover){.fx-suc__open:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-suc__scrim{position:absolute;inset:0;z-index:2;background:rgba(5,8,12,.6);opacity:0;pointer-events:none;transition:opacity .3s}
.fx-suc__stage.is-open .fx-suc__scrim{opacity:1;pointer-events:auto}
.fx-suc__sheet{position:absolute;left:0;right:0;bottom:0;z-index:3;max-height:88%;display:flex;flex-direction:column;gap:10px;padding:10px 18px 16px;border-radius:20px 20px 0 0;background:linear-gradient(180deg,#1C2A3A,#0E1621);border:1px solid rgba(234,240,246,.2);border-bottom:0;box-shadow:0 -18px 40px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.14);transform:translateY(104%);transition:transform .46s cubic-bezier(.22,1.02,.3,1);overscroll-behavior:contain;outline:none;visibility:hidden}
.fx-suc__stage.is-open .fx-suc__sheet{transform:none;visibility:visible}
.fx-suc__grab{flex:none;width:44px;height:4px;margin:0 auto 2px;border-radius:2px;background:rgba(234,240,246,.28)}
.fx-suc__shead{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.fx-suc__skicker{margin:0 0 3px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.14em;text-transform:uppercase;color:#7DD3FC}
.fx-suc__stitle{margin:0;font-size:18px;font-weight:650;letter-spacing:-.04em;line-height:1.1;color:#F6F8FB}
.fx-suc__close{appearance:none;flex:none;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(234,240,246,.22);background:rgba(234,240,246,.06);color:#EAF0F6;font-family:inherit;font-size:11px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .2s,border-color .2s,transform .24s cubic-bezier(.2,1.4,.4,1)}
.fx-suc__close:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-suc__close:active{transform:scale(.95)}
@media (hover:hover){.fx-suc__close:hover{background:rgba(125,211,252,.18);border-color:rgba(125,211,252,.55);color:#E0F2FE}}
.fx-suc__sbody{overflow-y:auto;overscroll-behavior:contain;min-height:0}
.fx-suc__dl{margin:0;display:grid;grid-template-columns:1fr 1fr;gap:6px 16px}
.fx-suc__dl div{display:flex;flex-direction:column;gap:1px;padding:5px 0;border-top:1px solid rgba(234,240,246,.09)}
.fx-suc__dl dt{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;text-transform:uppercase;color:rgba(183,194,207,.66)}
.fx-suc__dl dd{margin:0;font-size:11.5px;font-weight:550;color:#EAF0F6}
.fx-suc__sfoot{margin:9px 0 0;font-size:10.5px;line-height:1.5;color:#B7C2CF}
.fx-suc__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7DD3FC;text-transform:uppercase;font-variant-numeric:tabular-nums}
@container (max-width:390px){
  .fx-suc__inner{padding:10px}
  .fx-suc__stage{height:250px}
  .fx-suc__card{padding:16px 14px 12px}
  .fx-suc__head{font-size:24px}
  .fx-suc__sheet{padding:8px 14px 12px}
  .fx-suc__stitle{font-size:16px}
  .fx-suc__dl{grid-template-columns:1fr;gap:3px}
}
@media (prefers-reduced-motion:reduce){
  .fx-suc__sheet,.fx-suc__scrim,.fx-suc__open,.fx-suc__close{transition:none !important}
}
`;

const twHtml = `
<div class="fx-suc__inner absolute inset-0 flex flex-col items-center justify-center gap-2 p-4" data-root>
  <div class="fx-suc__stage relative h-[280px] w-full max-w-[400px] overflow-hidden rounded-3xl" data-stage>
    <div class="fx-suc__card relative z-[1] flex h-full flex-col justify-center gap-2 px-5 pb-4 pt-5">
      <p class="fx-suc__kicker m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8px] uppercase tracking-[0.14em]">Edition notes</p>
      <h3 class="fx-suc__head m-0 text-[29px] font-bold leading-[0.98]">Printed, pressed,<br/>then unzipped.</h3>
      <p class="fx-suc__copy m-0 max-w-[36ch] text-[12.5px] leading-normal">Every record in the archive ships with a colophon card: typefaces, paper stock and the run size, set in one small table.</p>
      <button class="fx-suc__open mt-1.5 min-h-11 cursor-pointer touch-manipulation self-start rounded-full px-4 text-xs font-semibold" type="button" data-open-btn aria-haspopup="dialog" aria-expanded="false">Colophon</button>
    </div>
    <div class="fx-suc__scrim absolute inset-0 z-[2]" data-scrim aria-hidden="true"></div>
    <section class="fx-suc__sheet absolute bottom-0 left-0 right-0 z-[3] flex flex-col gap-2.5 rounded-t-3xl px-4 pb-4 pt-2.5" data-sheet role="dialog" aria-modal="true" aria-labelledby="fx-suc-title" aria-hidden="true" tabindex="-1">
      <div class="fx-suc__grab mx-auto h-1 w-11 flex-none rounded-sm" aria-hidden="true"></div>
      <div class="fx-suc__shead flex items-start justify-between gap-2.5">
        <div>
          <p class="fx-suc__skicker mb-0.5 mt-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.14em]">Colophon</p>
          <h4 class="fx-suc__stitle m-0 text-lg font-semibold leading-none" id="fx-suc-title">How this edition was made</h4>
        </div>
        <button class="fx-suc__close min-h-11 flex-none cursor-pointer touch-manipulation rounded-full px-3.5 text-[11px] font-semibold" type="button" data-close aria-label="Close colophon">Close</button>
      </div>
      <div class="fx-suc__sbody min-h-0 overflow-y-auto">
        <dl class="fx-suc__dl m-0 grid grid-cols-2 gap-x-4 gap-y-1.5">
          <div class="flex flex-col gap-px py-1"><dt class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] uppercase tracking-[0.12em]">Display</dt><dd class="m-0 text-[11.5px] font-medium">Switzer · 650 / 750</dd></div>
          <div class="flex flex-col gap-px py-1"><dt class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] uppercase tracking-[0.12em]">Mono</dt><dd class="m-0 text-[11.5px] font-medium">Commit Mono · 400</dd></div>
          <div class="flex flex-col gap-px py-1"><dt class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] uppercase tracking-[0.12em]">Stock</dt><dd class="m-0 text-[11.5px] font-medium">320 gsm warm uncoated</dd></div>
          <div class="flex flex-col gap-px py-1"><dt class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] uppercase tracking-[0.12em]">Seal</dt><dd class="m-0 text-[11.5px] font-medium">Double-ring rubber, amber ink</dd></div>
          <div class="flex flex-col gap-px py-1"><dt class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] uppercase tracking-[0.12em]">Run</dt><dd class="m-0 text-[11.5px] font-medium">300 numbered copies</dd></div>
          <div class="flex flex-col gap-px py-1"><dt class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] uppercase tracking-[0.12em]">Archive</dt><dd class="m-0 text-[11.5px] font-medium">Unzipped, December 2026</dd></div>
        </dl>
        <p class="fx-suc__sfoot mb-0 mt-2 text-[10.5px] leading-normal">Everything here is set to be handled: tear the stub, open the lid, press the seal.</p>
      </div>
    </section>
  </div>
  <p class="fx-suc__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8px] uppercase tracking-[0.08em]" data-read>Sheet closed</p>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const sheet = root.querySelector('[data-sheet]');
  const openBtn = root.querySelector('[data-open-btn]');
  const closeBtn = root.querySelector('[data-close]');
  const scrim = root.querySelector('[data-scrim]');
  const readEl = root.querySelector('[data-read]');
  let open = false;

  function paint() {
    stage.classList.toggle('is-open', open);
    sheet.setAttribute('aria-hidden', open ? 'false' : 'true');
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    readEl.textContent = open ? 'Sheet open · colophon' : 'Sheet closed';
    root.setAttribute('data-open', open ? 'on' : 'off');
  }
  function openSheet() {
    open = true;
    paint();
    window.setTimeout(function () { try { closeBtn.focus(); } catch (e) { /* noop */ } }, 40);
  }
  function closeSheet() {
    if (!open) return;
    open = false;
    paint();
    try { openBtn.focus(); } catch (e) { /* noop */ }
  }
  function onKey(e) {
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      e.stopPropagation();
      closeSheet();
    }
  }

  openBtn.addEventListener('click', openSheet);
  closeBtn.addEventListener('click', closeSheet);
  scrim.addEventListener('click', closeSheet);
  root.addEventListener('keydown', onKey);
  paint();

  return function () {
    openBtn.removeEventListener('click', openSheet);
    closeBtn.removeEventListener('click', closeSheet);
    scrim.removeEventListener('click', closeSheet);
    root.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-suc',
  componentName: 'SlideUpColophonSheet'
});

export const mount = component.mount;
export const code = component.code;
export default component;

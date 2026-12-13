import { define } from '../_kit.js';

/* 01 — Bottom sheet
   A mobile sheet that rides in from the bottom edge with a backdrop,
   a drag handle that dismisses it when pulled down, Escape to close,
   and a focus trap while it is open. */

export const meta = {
  slug: 'bottom-sheet',
  name: 'Bottom sheet',
  group: 'Overlays & Navigation',
  blurb: 'Draggable sheet on a dimmed backdrop. Pull the handle to dismiss, press Escape, or trap focus inside while it is open.',
  hint: 'open the sheet, then drag the handle'
};

const html = `
<div class="gx-bs__stage" data-stage>
  <div class="gx-bs__bar">
    <span class="gx-bs__brand">SHELF</span>
    <span class="gx-bs__read" data-read>SHEET CLOSED</span>
  </div>
  <div class="gx-bs__content">
    <p class="gx-bs__kicker">READING LIST</p>
    <p class="gx-bs__title">Nine short essays</p>
    <p class="gx-bs__copy">Anything you save lands on a shelf you pick. Drag the handle down to dismiss, or press Escape.</p>
    <button class="gx-bs__trigger" type="button" data-open>Open sheet</button>
  </div>

  <div class="gx-bs__backdrop" data-backdrop></div>

  <section class="gx-bs__sheet" data-sheet role="dialog" aria-modal="true" aria-label="Save to a shelf" tabindex="-1">
    <div class="gx-bs__grab" data-grab aria-hidden="true"><i></i></div>
    <p class="gx-bs__kicker">SAVE TO</p>
    <h3 class="gx-bs__sheetTitle">Three shelves</h3>
    <div class="gx-bs__rows">
      <button class="gx-bs__row" type="button" data-pick="Reading now"><span>Reading now</span><em>12 items</em></button>
      <button class="gx-bs__row" type="button" data-pick="Later"><span>Later</span><em>4 items</em></button>
      <button class="gx-bs__row" type="button" data-pick="Reference"><span>Reference</span><em>31 items</em></button>
    </div>
    <button class="gx-bs__done" type="button" data-close>Done</button>
  </section>
</div>
`;

const css = `
.gx-bs{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bs *,.gx-bs *::before,.gx-bs *::after{box-sizing:border-box}
.gx-bs__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-bs__bar{display:flex;align-items:center;justify-content:space-between;padding:11px 16px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-bs__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.22em;color:#8593A3}
.gx-bs__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.12em;color:#35E0D0}
.gx-bs__content{padding:22px 18px;max-width:300px;margin:auto 0}
.gx-bs__kicker{margin:0 0 8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.2em;color:#5C6B7C}
.gx-bs__title{margin:0 0 8px;font-size:22px;line-height:1.05;letter-spacing:-.035em;font-weight:500}
.gx-bs__copy{margin:0 0 18px;font-size:11.5px;line-height:1.6;color:#8593A3}
.gx-bs__trigger{appearance:none;border:1px solid #35E0D0;background:#35E0D0;color:#04120F;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.14em;text-transform:uppercase;
  padding:9px 14px;cursor:pointer;border-radius:2px;font-weight:600}
.gx-bs__trigger:hover{filter:brightness(1.08)}
.gx-bs__backdrop{position:absolute;inset:0;background:rgba(4,7,10,.62);backdrop-filter:blur(2px);
  opacity:0;pointer-events:none;transition:opacity .32s}
.gx-bs__backdrop.is-on{opacity:1;pointer-events:auto}
.gx-bs__sheet{position:absolute;left:0;right:0;bottom:0;z-index:3;background:#11161C;
  border-top:1px solid rgba(226,238,250,.2);border-radius:12px 12px 0 0;padding:0 18px 16px;
  transform:translateY(102%);transition:transform .42s cubic-bezier(.16,1,.3,1);
  box-shadow:0 -24px 60px rgba(0,0,0,.5);max-height:88%;overflow:auto}
.gx-bs__sheet.is-open{transform:none}
.gx-bs__sheet.is-drag{transition:none}
.gx-bs__sheet:focus{outline:none}
.gx-bs__sheet:focus-visible{outline:2px solid #35E0D0;outline-offset:-2px}
.gx-bs__grab{display:grid;place-items:center;height:26px;cursor:grab;touch-action:none;margin:0 -18px 6px}
.gx-bs__grab:active{cursor:grabbing}
.gx-bs__grab i{width:38px;height:3px;border-radius:2px;background:rgba(226,238,250,.24)}
.gx-bs__sheetTitle{margin:0 0 12px;font-size:17px;letter-spacing:-.03em;font-weight:500}
.gx-bs__rows{display:grid;gap:1px;background:rgba(226,238,250,.08);border:1px solid rgba(226,238,250,.08)}
.gx-bs__row{appearance:none;border:0;background:#0F141A;color:#E9EFF6;display:flex;align-items:center;
  justify-content:space-between;padding:11px 12px;font-size:12px;cursor:pointer;text-align:left;
  transition:background .2s}
.gx-bs__row:hover{background:#171E26}
.gx-bs__row em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;color:#5C6B7C}
.gx-bs__row.is-pick{background:rgba(53,224,208,.12);color:#8FF3E9}
.gx-bs__done{width:100%;margin-top:12px;appearance:none;border:1px solid rgba(226,238,250,.18);
  background:transparent;color:#E9EFF6;padding:10px;border-radius:2px;cursor:pointer;font-size:11.5px}
.gx-bs__done:hover{border-color:rgba(53,224,208,.6);color:#8FF3E9}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-4 py-2.5">
    <span class="font-mono text-[9px] tracking-[0.22em] text-[#8593A3]">SHELF</span>
    <span class="font-mono text-[8.5px] tracking-[0.12em] text-[#35E0D0]" data-read>SHEET CLOSED</span>
  </div>
  <div class="max-w-[300px] px-4 py-5">
    <p class="mb-2 font-mono text-[8px] tracking-[0.2em] text-[#5C6B7C]">READING LIST</p>
    <p class="mb-2 text-[22px] font-medium leading-none tracking-[-0.035em]">Nine short essays</p>
    <p class="mb-4 text-[11.5px] leading-relaxed text-[#8593A3]">Anything you save lands on a shelf you pick. Drag the handle down to dismiss, or press Escape.</p>
    <button class="rounded-sm border border-[#35E0D0] bg-[#35E0D0] px-3.5 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#04120F] hover:brightness-110" type="button" data-open>Open sheet</button>
  </div>
  <div class="gx-bs__backdrop absolute inset-0 bg-[rgba(4,7,10,0.62)] opacity-0 backdrop-blur-[2px]" data-backdrop></div>
  <section class="gx-bs__sheet absolute inset-x-0 bottom-0 z-[3] max-h-[88%] overflow-auto rounded-t-xl border-t border-[rgba(226,238,250,0.2)] bg-[#11161C] px-[18px] pb-4 shadow-[0_-24px_60px_rgba(0,0,0,0.5)]" data-sheet role="dialog" aria-modal="true" aria-label="Save to a shelf" tabindex="-1">
    <div class="gx-bs__grab -mx-[18px] mb-1.5 grid h-[26px] cursor-grab place-items-center" data-grab aria-hidden="true"><i class="h-[3px] w-[38px] rounded-sm bg-[rgba(226,238,250,0.24)]"></i></div>
    <p class="mb-2 font-mono text-[8px] tracking-[0.2em] text-[#5C6B7C]">SAVE TO</p>
    <h3 class="mb-3 text-[17px] font-medium tracking-[-0.03em]">Three shelves</h3>
    <div class="grid gap-px border border-[rgba(226,238,250,0.08)] bg-[rgba(226,238,250,0.08)]">
      <button class="flex items-center justify-between bg-[#0F141A] px-3 py-2.5 text-left text-xs hover:bg-[#171E26]" type="button" data-pick="Reading now"><span>Reading now</span><em class="font-mono text-[9px] not-italic text-[#5C6B7C]">12 items</em></button>
      <button class="flex items-center justify-between bg-[#0F141A] px-3 py-2.5 text-left text-xs hover:bg-[#171E26]" type="button" data-pick="Later"><span>Later</span><em class="font-mono text-[9px] not-italic text-[#5C6B7C]">4 items</em></button>
      <button class="flex items-center justify-between bg-[#0F141A] px-3 py-2.5 text-left text-xs hover:bg-[#171E26]" type="button" data-pick="Reference"><span>Reference</span><em class="font-mono text-[9px] not-italic text-[#5C6B7C]">31 items</em></button>
    </div>
    <button class="mt-3 w-full rounded-sm border border-[rgba(226,238,250,0.18)] bg-transparent py-2.5 text-[11.5px] hover:border-[rgba(53,224,208,0.6)] hover:text-[#8FF3E9]" type="button" data-close>Done</button>
  </section>
</div>
`;

const twCss = `
div[data-gx="bottom-sheet"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bs__sheet{transform:translateY(102%);transition:transform .42s cubic-bezier(.16,1,.3,1)}
.gx-bs__sheet.is-open{transform:none}
.gx-bs__sheet.is-drag{transition:none}
.gx-bs__backdrop.is-on{opacity:1;pointer-events:auto}
.gx-bs__row.is-pick{background:rgba(53,224,208,0.12);color:#8FF3E9}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const sheet = root.querySelector('[data-sheet]');
  const backdrop = root.querySelector('[data-backdrop]');
  const grab = root.querySelector('[data-grab]');
  const read = root.querySelector('[data-read]');
  const openBtn = root.querySelector('[data-open]');
  const ac = new AbortController();
  const signal = ac.signal;

  let open = false;
  let lastFocus = null;
  let dragging = false;
  let startY = 0;
  let dy = 0;

  const focusables = () =>
    Array.from(sheet.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter((el) => el.offsetParent !== null);

  function openSheet() {
    open = true;
    lastFocus = document.activeElement;
    sheet.classList.add('is-open');
    backdrop.classList.add('is-on');
    stage.dataset.state = 'open';
    read.textContent = 'SHEET OPEN · TRAPPED';
    window.setTimeout(() => sheet.focus(), 40);
  }

  function closeSheet() {
    if (!open) return;
    open = false;
    sheet.classList.remove('is-open');
    backdrop.classList.remove('is-on');
    stage.dataset.state = 'closed';
    read.textContent = 'SHEET CLOSED';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  openBtn.addEventListener('click', openSheet, { signal });
  backdrop.addEventListener('click', closeSheet, { signal });
  root.querySelectorAll('[data-close]').forEach((btn) => btn.addEventListener('click', closeSheet, { signal }));
  root.querySelectorAll('[data-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-pick]').forEach((other) => other.classList.remove('is-pick'));
      btn.classList.add('is-pick');
      read.textContent = 'SAVED · ' + btn.dataset.pick.toUpperCase();
      window.setTimeout(closeSheet, 420);
    }, { signal });
  });

  grab.addEventListener('pointerdown', (event) => {
    dragging = true;
    startY = event.clientY;
    dy = 0;
    sheet.classList.add('is-drag');
    if (grab.setPointerCapture) {
      try { grab.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  document.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    dy = Math.max(0, event.clientY - startY);
    sheet.style.transform = 'translateY(' + dy + 'px)';
  }, { signal });

  document.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    sheet.classList.remove('is-drag');
    sheet.style.transform = '';
    if (dy > 64) closeSheet();
    dy = 0;
  }, { signal });

  root.addEventListener('keydown', (event) => {
    if (!open) return;
    if (event.key === 'Escape') {
      event.stopPropagation();
      closeSheet();
      return;
    }
    if (event.key !== 'Tab') return;
    const list = focusables();
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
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
  rootClass: 'gx-bs',
  componentName: 'BottomSheet'
});

export const mount = component.mount;
export const code = component.code;
export default component;

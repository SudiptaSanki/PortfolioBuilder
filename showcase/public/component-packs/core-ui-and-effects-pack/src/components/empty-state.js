import { define } from '../_kit.js';

/* 20 — Empty state
   A drawn-in-SVG empty illustration, one clear action, and a retry
   that moves through loading into a recovered list and back again. */

export const meta = {
  slug: 'empty-state',
  name: 'Empty state',
  group: 'Controls & Feedback',
  blurb: 'An inline SVG drawing, a title that says what is missing, one primary action and a retry that goes through loading into a recovered list.',
  hint: 'press the primary action'
};

const html = `
<div class="gx-es__stage" data-stage data-state="empty">
  <div class="gx-es__bar">
    <span class="gx-es__brand">PROOFS</span>
    <span class="gx-es__read" data-read>EMPTY</span>
  </div>

  <div class="gx-es__body">
    <svg class="gx-es__art" viewBox="0 0 152 116" fill="none" aria-hidden="true">
      <circle cx="76" cy="58" r="50" stroke="rgba(226,238,250,.14)" stroke-dasharray="3 5" />
      <path d="M50 44h20l6 8h26v30a4 4 0 0 1-4 4H54a4 4 0 0 1-4-4V44Z" fill="rgba(53,224,208,.07)" stroke="#35E0D0" stroke-width="1.2" />
      <path d="M50 52h52" stroke="rgba(53,224,208,.5)" stroke-width="1" />
      <circle cx="112" cy="34" r="2" fill="#9E8CFF" />
      <circle cx="40" cy="74" r="1.6" fill="#FF7BA8" />
      <circle cx="120" cy="80" r="1.6" fill="#35E0D0" />
      <path d="M62 66h20M62 72h12" stroke="rgba(226,238,250,.28)" stroke-width="1.2" stroke-linecap="round" />
    </svg>

    <h3 class="gx-es__title" data-title>No proofs yet</h3>
    <p class="gx-es__copy" data-copy>Four plates are waiting for a first pull. It takes about a minute to run one.</p>

    <div class="gx-es__actions" data-actions>
      <button class="gx-es__cta" type="button" data-cta>Create the first proof</button>
      <button class="gx-es__ghost" type="button" data-retry>Retry import</button>
    </div>

    <p class="gx-es__load" data-loading hidden><i aria-hidden="true"></i>Pulling plate one…</p>

    <ul class="gx-es__list" data-list hidden>
      <li><span>Proof 01</span><em>Blue plate</em></li>
      <li><span>Proof 02</span><em>Second pull</em></li>
    </ul>

    <button class="gx-es__ghost gx-es__reset" type="button" data-reset hidden>Start over</button>
  </div>
</div>
`;

const css = `
.gx-es{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-es *,.gx-es *::before,.gx-es *::after{box-sizing:border-box}
.gx-es__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-es__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-es__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-es__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#9E8CFF}
.gx-es__body{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
  text-align:center;padding:14px 20px}
.gx-es__art{width:132px;height:auto;flex:none}
.gx-es__title{margin:8px 0 6px;font-size:17px;letter-spacing:-.03em;font-weight:500}
.gx-es__copy{margin:0 0 14px;font-size:10.5px;line-height:1.6;color:#8593A3;max-width:30ch}
.gx-es__actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center}
.gx-es__cta{appearance:none;border:1px solid #9E8CFF;background:#9E8CFF;color:#140D2A;font-size:10.5px;
  font-weight:600;padding:8px 13px;border-radius:3px;cursor:pointer;transition:filter .2s}
.gx-es__cta:hover{filter:brightness(1.08)}
.gx-es__ghost{appearance:none;background:transparent;border:1px solid rgba(226,238,250,.2);color:#A9B8C7;
  font-size:10px;padding:7px 11px;border-radius:3px;cursor:pointer;transition:border-color .2s,color .2s}
.gx-es__ghost:hover{border-color:rgba(226,238,250,.42);color:#E9EFF6}
.gx-es__load{display:flex;align-items:center;gap:7px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8.5px;letter-spacing:.1em;color:#C9BFFF;text-transform:uppercase}
.gx-es__load[hidden]{display:none}
.gx-es__load i{width:10px;height:10px;border-radius:50%;border:1.5px solid rgba(158,140,255,.3);
  border-top-color:#9E8CFF;animation:gx-es-spin .7s linear infinite}
@keyframes gx-es-spin{to{transform:rotate(360deg)}}
.gx-es__list{list-style:none;margin:0;padding:0;width:100%;max-width:230px;display:grid;gap:1px;
  background:rgba(226,238,250,.07);border:1px solid rgba(226,238,250,.07)}
.gx-es__list[hidden]{display:none}
.gx-es__list li{display:flex;justify-content:space-between;background:#0F141A;padding:7px 9px;text-align:left}
.gx-es__list span{font-size:10.5px;color:#C6D1DC}
.gx-es__list em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;color:#5C6B7C}
.gx-es__reset{margin-top:12px}
.gx-es__reset[hidden]{display:none}
@media (prefers-reduced-motion:reduce){.gx-es__load i{animation:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage data-state="empty">
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">PROOFS</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#9E8CFF]" data-read>EMPTY</span>
  </div>
  <div class="flex min-h-0 flex-1 flex-col items-center justify-center px-5 py-3.5 text-center">
    <svg class="h-auto w-[132px] flex-none" viewBox="0 0 152 116" fill="none" aria-hidden="true">
      <circle cx="76" cy="58" r="50" stroke="rgba(226,238,250,.14)" stroke-dasharray="3 5" />
      <path d="M50 44h20l6 8h26v30a4 4 0 0 1-4 4H54a4 4 0 0 1-4-4V44Z" fill="rgba(53,224,208,.07)" stroke="#35E0D0" stroke-width="1.2" />
      <path d="M50 52h52" stroke="rgba(53,224,208,.5)" stroke-width="1" />
      <circle cx="112" cy="34" r="2" fill="#9E8CFF" />
      <circle cx="40" cy="74" r="1.6" fill="#FF7BA8" />
      <circle cx="120" cy="80" r="1.6" fill="#35E0D0" />
      <path d="M62 66h20M62 72h12" stroke="rgba(226,238,250,.28)" stroke-width="1.2" stroke-linecap="round" />
    </svg>
    <h3 class="mb-1.5 mt-2 text-[17px] font-medium tracking-[-0.03em]" data-title>No proofs yet</h3>
    <p class="m-0 mb-3.5 max-w-[30ch] text-[10.5px] leading-relaxed text-[#8593A3]" data-copy>Four plates are waiting for a first pull. It takes about a minute to run one.</p>
    <div class="flex flex-wrap items-center justify-center gap-2" data-actions>
      <button class="rounded-sm border border-[#9E8CFF] bg-[#9E8CFF] px-3 py-2 text-[10.5px] font-semibold text-[#140D2A] hover:brightness-110" type="button" data-cta>Create the first proof</button>
      <button class="rounded-sm border border-[rgba(226,238,250,0.2)] px-3 py-1.5 text-[10px] text-[#A9B8C7] hover:text-[#E9EFF6]" type="button" data-retry>Retry import</button>
    </div>
    <p class="m-0 flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-[#C9BFFF]" data-loading hidden><i class="gx-es__spin h-2.5 w-2.5 rounded-full border-[1.5px] border-[rgba(158,140,255,0.3)] border-t-[#9E8CFF]" aria-hidden="true"></i>Pulling plate one…</p>
    <ul class="m-0 grid w-full max-w-[230px] list-none gap-px border border-[rgba(226,238,250,0.07)] bg-[rgba(226,238,250,0.07)] p-0" data-list hidden>
      <li class="flex justify-between bg-[#0F141A] px-2.5 py-2 text-left"><span class="text-[10.5px] text-[#C6D1DC]">Proof 01</span><em class="font-mono text-[7.5px] not-italic text-[#5C6B7C]">Blue plate</em></li>
      <li class="flex justify-between bg-[#0F141A] px-2.5 py-2 text-left"><span class="text-[10.5px] text-[#C6D1DC]">Proof 02</span><em class="font-mono text-[7.5px] not-italic text-[#5C6B7C]">Second pull</em></li>
    </ul>
    <button class="mt-3 rounded-sm border border-[rgba(226,238,250,0.2)] px-3 py-1.5 text-[10px] text-[#A9B8C7]" type="button" data-reset hidden>Start over</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="empty-state"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-es__spin{animation:gx-es-spin .7s linear infinite}
@keyframes gx-es-spin{to{transform:rotate(360deg)}}
[data-loading][hidden],[data-list][hidden],[data-reset][hidden],[data-actions][hidden]{display:none}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const title = root.querySelector('[data-title]');
  const copy = root.querySelector('[data-copy]');
  const actions = root.querySelector('[data-actions]');
  const loading = root.querySelector('[data-loading]');
  const list = root.querySelector('[data-list]');
  const reset = root.querySelector('[data-reset]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let timer = 0;
  let state = 'empty';

  function paint(next) {
    state = next;
    stage.dataset.state = next;
    read.textContent = next.toUpperCase();
    const idle = next === 'empty';
    actions.hidden = !idle;
    loading.hidden = next !== 'loading';
    list.hidden = next !== 'recovered';
    reset.hidden = next !== 'recovered';
    title.textContent = next === 'recovered' ? 'Two proofs landed' : 'No proofs yet';
    copy.textContent = next === 'recovered'
      ? 'Both pulls finished. Open one to check the ink density.'
      : next === 'loading'
        ? 'Holding the plate while the first pull runs.'
        : 'Four plates are waiting for a first pull. It takes about a minute to run one.';
  }

  function run() {
    window.clearTimeout(timer);
    paint('loading');
    timer = window.setTimeout(() => paint('recovered'), 850);
  }

  root.querySelector('[data-cta]').addEventListener('click', run, { signal });
  root.querySelector('[data-retry]').addEventListener('click', run, { signal });
  reset.addEventListener('click', () => paint('empty'), { signal });

  paint('empty');
  return () => {
    ac.abort();
    window.clearTimeout(timer);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-es',
  componentName: 'EmptyState'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 23 — Workflow run timeline
   A vertical run: sequential steps, a fan-out with two parallel branches
   drawn off the spine, a retried step and a queued tail. Selecting a step
   writes its own detail into the panel below. */

export const meta = {
  slug: 'workflow-run-timeline',
  name: 'Workflow run timeline',
  group: 'Agent & Telemetry UI',
  blurb: 'A vertical run with a real fan-out: two parallel branches drawn off the spine, a retried step and a queued tail. Selecting a step writes its own detail into the panel.',
  hint: 'select a step · arrows walk the run'
};

const STEPS = [
  { id: 'trigger', title: 'Trigger · webhook', state: 'done', time: '120 ms', parallel: false, detail: 'Signed payload verified against the deploy key. Actor service-deploy.', meta: 'attempt 1 of 1' },
  { id: 'validate', title: 'Validate payload', state: 'done', time: '84 ms', parallel: false, detail: 'Schema v3 accepted 14 fields; two unknown keys dropped with a warning.', meta: 'attempt 1 of 1' },
  { id: 'fanout', title: 'Fan out · 3 targets', state: 'running', time: '—', parallel: false, detail: 'Dispatcher opened two branches. The third target is the join step and waits on both.', meta: 'live' },
  { id: 'branch-a', title: 'Branch A · schema diff', state: 'done', time: '640 ms', parallel: true, detail: 'Compared 118 columns; one narrowing migration and one index drop.', meta: 'attempt 1 of 1' },
  { id: 'branch-b', title: 'Branch B · migrate', state: 'retry', time: '1.2 s', parallel: true, detail: 'First attempt hit a lock timeout on the replica. Backed off 400 ms and retried.', meta: 'attempt 2 of 3' },
  { id: 'join', title: 'Join · notify', state: 'queued', time: '—', parallel: false, detail: 'Waiting for both branches. Posts the release note to the on-call channel.', meta: 'waiting on 1' }
];

const itemsHtml = STEPS.map((step) => `
      <li class="fx-wt__item is-${step.state}${step.parallel ? ' is-parallel' : ''}" data-item="${step.id}">
        <button class="fx-wt__row" type="button" data-row aria-label="${step.title}, ${step.state}">
          <i class="fx-wt__dot" aria-hidden="true"></i>
          <span class="fx-wt__name">${step.title}</span>
          <span class="fx-wt__time">${step.time}</span>
        </button>
      </li>`).join('');

const html = `
<div class="fx-wt" data-root>
  <div class="fx-wt__head">
    <p class="fx-wt__title">Run <em>#4471</em></p>
    <p class="fx-wt__read" data-read>06 STEPS · 1 RUNNING</p>
  </div>

  <ol class="fx-wt__list" data-list>${itemsHtml}
  </ol>

  <div class="fx-wt__detail">
    <p class="fx-wt__dtitle" data-dtitle>Trigger · webhook</p>
    <p class="fx-wt__dbody" data-dbody>Signed payload verified against the deploy key. Actor service-deploy.</p>
    <div class="fx-wt__dmeta">
      <span data-dmeta>attempt 1 of 1</span>
      <span class="fx-wt__dstate" data-dstate>DONE</span>
    </div>
  </div>

  <p class="fx-wt__hint">SELECT A STEP · ARROWS WALK THE RUN · ENTER PINS THE DETAIL</p>
</div>
`;

const css = `
.fx-wt{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate;
  display:flex;flex-direction:column;padding:38px 16px 34px}
.fx-wt,.fx-wt *,.fx-wt *::before,.fx-wt *::after{box-sizing:border-box}
.fx-wt__head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:9px}
.fx-wt__title{margin:0;font-size:15px;font-weight:500;letter-spacing:-.03em}
.fx-wt__title em{font-style:normal;color:#22D3EE;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:11px}
.fx-wt__read{margin:0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.14em;color:#52525B;text-transform:uppercase}
.fx-wt__list{margin:0;padding:0 0 0 2px;list-style:none;position:relative;flex:1;min-height:0;
  overflow:hidden;display:flex;flex-direction:column;justify-content:space-between}
.fx-wt__list::before{content:"";position:absolute;left:6px;top:6px;bottom:6px;width:1px;
  background:linear-gradient(180deg,rgba(34,211,238,.5),rgba(168,85,247,.34))}
.fx-wt__item{position:relative;padding-left:20px}
.fx-wt__item.is-parallel{padding-left:34px}
.fx-wt__item.is-parallel::before{content:"";position:absolute;left:7px;top:-8px;width:18px;height:16px;
  border-left:1px solid rgba(244,244,245,.16);border-bottom:1px solid rgba(244,244,245,.16);
  border-bottom-left-radius:5px}
.fx-wt__row{appearance:none;display:flex;align-items:baseline;gap:8px;width:100%;
  border:1px solid transparent;border-radius:3px;background:transparent;padding:4px 6px;
  cursor:pointer;text-align:left;transition:background .2s,border-color .2s}
.fx-wt__row:hover{background:rgba(244,244,245,.05);border-color:rgba(244,244,245,.1)}
.fx-wt__row:focus-visible{outline:2px solid #A855F7;outline-offset:1px}
.fx-wt__item.is-selected .fx-wt__row{background:rgba(34,211,238,.09);border-color:rgba(34,211,238,.4)}
.fx-wt__dot{position:absolute;left:-17px;top:9px;width:7px;height:7px;border-radius:50%;
  background:#52525B;box-shadow:0 0 0 3px #09090B;transition:background .25s,box-shadow .25s}
.fx-wt__item.is-parallel .fx-wt__dot{left:-31px;top:9px}
.fx-wt__item.is-done .fx-wt__dot{background:#22D3EE;box-shadow:0 0 0 3px #09090B,0 0 8px rgba(34,211,238,.6)}
.fx-wt__item.is-running .fx-wt__dot{background:#F4F4F5;animation:fx-wt-pulse 1.4s ease-in-out infinite}
.fx-wt__item.is-retry .fx-wt__dot{background:#A855F7;box-shadow:0 0 0 3px #09090B,0 0 9px rgba(168,85,247,.7)}
.fx-wt__item.is-queued .fx-wt__dot{background:transparent;box-shadow:0 0 0 3px #09090B,inset 0 0 0 1px #52525B}
@keyframes fx-wt-pulse{
  0%,100%{box-shadow:0 0 0 3px #09090B,0 0 0 0 rgba(244,244,245,.5)}
  60%{box-shadow:0 0 0 3px #09090B,0 0 0 5px rgba(244,244,245,0)}
}
.fx-wt__name{font-size:10.5px;color:#F4F4F5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-wt__item.is-queued .fx-wt__name{color:#A1A1AA}
.fx-wt__time{margin-left:auto;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.1em;color:#52525B;font-variant-numeric:tabular-nums;flex:none}
.fx-wt__item.is-retry .fx-wt__time{color:#A855F7}
.fx-wt__detail{margin-top:8px;border-top:1px solid rgba(244,244,245,.09);padding-top:9px}
.fx-wt__dtitle{margin:0;font-size:11.5px;font-weight:500;letter-spacing:-.02em}
.fx-wt__dbody{margin:4px 0 0;font-size:9.5px;line-height:1.5;color:#A1A1AA}
.fx-wt__dmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:7px;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6.5px;letter-spacing:.14em;
  color:#52525B;text-transform:uppercase}
.fx-wt__dstate{color:#22D3EE}
.fx-wt__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none}
@container (max-width:430px){
  .fx-wt{padding:36px 12px 30px}
  .fx-wt__hint{display:none}
  .fx-wt__dbody{display:none}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#09090B] px-4 pb-[34px] pt-[38px] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="mb-[9px] flex items-baseline justify-between gap-2.5">
    <p class="m-0 text-[15px] font-medium tracking-[-0.03em]">Run <em class="not-italic text-[#22D3EE] [font-family:ui-monospace,Menlo,monospace] text-[11px]">#4471</em></p>
    <p class="m-0 text-[7px] uppercase tracking-[0.14em] text-[#52525B]" data-read>06 STEPS · 1 RUNNING</p>
  </div>

  <ol class="fx-wt__list relative m-0 flex min-h-0 flex-1 list-none flex-col justify-between overflow-hidden p-0 pl-0.5" data-list>${itemsHtml}
  </ol>

  <div class="mt-2 border-t border-[#F4F4F517] pt-[9px]">
    <p class="m-0 text-[11.5px] font-medium tracking-[-0.02em]" data-dtitle>Trigger · webhook</p>
    <p class="mb-0 mt-1 text-[9.5px] leading-normal text-[#A1A1AA]" data-dbody>Signed payload verified against the deploy key. Actor service-deploy.</p>
    <div class="mt-[7px] flex items-center justify-between gap-2 text-[6.5px] uppercase tracking-[0.14em] text-[#52525B]">
      <span data-dmeta>attempt 1 of 1</span>
      <span class="text-[#22D3EE]" data-dstate>DONE</span>
    </div>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">SELECT A STEP · ARROWS WALK THE RUN · ENTER PINS THE DETAIL</p>
</div>
`;

const twCss = `
.fx-wt__list::before{content:"";position:absolute;left:6px;top:6px;bottom:6px;width:1px;background:linear-gradient(180deg,rgba(34,211,238,0.5),rgba(168,85,247,0.34))}
.fx-wt__item{position:relative;padding-left:20px}
.fx-wt__item.is-parallel{padding-left:34px}
.fx-wt__item.is-parallel::before{content:"";position:absolute;left:7px;top:-8px;width:18px;height:16px;border-left:1px_solid_rgba(244,244,245,0.16);border-bottom:1px_solid_rgba(244,244,245,0.16);border-bottom-left-radius:5px}
.fx-wt__row{appearance:none;display:flex;align-items:baseline;gap:2;gap:8px;width:100%;border:1px_solid_transparent;border-radius:3px;background:transparent;padding:4px_6px;cursor:pointer;text-align:left;transition:background_0.2s,border-color_0.2s}
.fx-wt__row:hover{background:rgba(244,244,245,0.05);border-color:rgba(244,244,245,0.1)}
.fx-wt__item.is-selected .fx-wt__row{background:rgba(34,211,238,0.09);border-color:rgba(34,211,238,0.4)}
.fx-wt__dot{position:absolute;left:-17px;top:9px;width:7px;height:7px;border-radius:50%;background:#52525B;box-shadow:0_0_0_3px_#09090B;transition:background_0.25s,box-shadow_0.25s}
.fx-wt__item.is-parallel .fx-wt__dot{left:-31px}
.fx-wt__item.is-done .fx-wt__dot{background:#22D3EE;box-shadow:0_0_0_3px_#09090B,0_0_8px_rgba(34,211,238,0.6)}
.fx-wt__item.is-running .fx-wt__dot{background:#F4F4F5;animation:fx-wt-pulse_1.4s_ease-in-out_infinite}
.fx-wt__item.is-retry .fx-wt__dot{background:#A855F7;box-shadow:0_0_0_3px_#09090B,0_0_9px_rgba(168,85,247,0.7)}
.fx-wt__item.is-queued .fx-wt__dot{background:transparent;box-shadow:0_0_0_3px_#09090B,inset_0_0_0_1px_#52525B}
@keyframes fx-wt-pulse{0%,100%{box-shadow:0_0_0_3px_#09090B,0_0_0_0_rgba(244,244,245,0.5)}60%{box-shadow:0_0_0_3px_#09090B,0_0_0_5px_rgba(244,244,245,0)}}
.fx-wt__name{font-size:10.5px;color:#F4F4F5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-wt__item.is-queued .fx-wt__name{color:#A1A1AA}
.fx-wt__time{margin-left:auto;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.1em;color:#52525B;font-variant-numeric:tabular-nums;flex:none}
.fx-wt__item.is-retry .fx-wt__time{color:#A855F7}
.fx-wt__row:focus-visible{outline:2px solid #A855F7;outline-offset:1px}
`;

function setup(root) {
  const list = root.querySelector('[data-list]');
  const read = root.querySelector('[data-read]');
  const dTitle = root.querySelector('[data-dtitle]');
  const dBody = root.querySelector('[data-dbody]');
  const dMeta = root.querySelector('[data-dmeta]');
  const dState = root.querySelector('[data-dstate]');
  /* Inside setup: setup is serialised into the drop-in snippets. */
  const STEPS = [
    { id: 'trigger', title: 'Trigger · webhook', state: 'done', time: '120 ms', parallel: false, detail: 'Signed payload verified against the deploy key. Actor service-deploy.', meta: 'attempt 1 of 1' },
    { id: 'validate', title: 'Validate payload', state: 'done', time: '84 ms', parallel: false, detail: 'Schema v3 accepted 14 fields; two unknown keys dropped with a warning.', meta: 'attempt 1 of 1' },
    { id: 'fanout', title: 'Fan out · 3 targets', state: 'running', time: '—', parallel: false, detail: 'Dispatcher opened two branches. The third target is the join step and waits on both.', meta: 'live' },
    { id: 'branch-a', title: 'Branch A · schema diff', state: 'done', time: '640 ms', parallel: true, detail: 'Compared 118 columns; one narrowing migration and one index drop.', meta: 'attempt 1 of 1' },
    { id: 'branch-b', title: 'Branch B · migrate', state: 'retry', time: '1.2 s', parallel: true, detail: 'First attempt hit a lock timeout on the replica. Backed off 400 ms and retried.', meta: 'attempt 2 of 3' },
    { id: 'join', title: 'Join · notify', state: 'queued', time: '—', parallel: false, detail: 'Waiting for both branches. Posts the release note to the on-call channel.', meta: 'waiting on 1' }
  ];
  const ac = new AbortController();
  const signal = ac.signal;

  const items = Array.prototype.slice.call(root.querySelectorAll('[data-item]'));
  let selected = 0;

  function paint() {
    items.forEach((item, index) => {
      item.classList.toggle('is-selected', index === selected);
    });
    const step = STEPS[selected];
    dTitle.textContent = step.title;
    dBody.textContent = step.detail;
    dMeta.textContent = step.meta;
    dState.textContent = step.state.toUpperCase();
    const running = STEPS.filter((s) => s.state === 'running').length;
    read.textContent = STEPS.length + ' STEPS · ' + running + ' RUNNING';
  }

  items.forEach((item, index) => {
    const row = item.querySelector('[data-row]');
    row.addEventListener('click', () => {
      selected = index;
      paint();
    }, { signal });
    row.addEventListener('focus', () => {
      selected = index;
      paint();
    }, { signal });
  });

  list.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowDown') selected = Math.min(items.length - 1, selected + 1);
    else if (event.key === 'ArrowUp') selected = Math.max(0, selected - 1);
    else if (event.key === 'Home') selected = 0;
    else if (event.key === 'End') selected = items.length - 1;
    else used = false;
    if (!used) return;
    event.preventDefault();
    paint();
    const row = items[selected].querySelector('[data-row]');
    if (row) row.focus();
  });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-wt',
  componentName: 'WorkflowRunTimeline'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 19 — Agent task queue
   A real queue: one task runs at a time, progress is integrated per frame,
   finishing starts the next queued item, and a failed task stays failed
   until it is retried. Pausing holds the bar where it is. */

export const meta = {
  slug: 'agent-task-queue',
  name: 'Agent task queue',
  group: 'Agent & Telemetry UI',
  blurb: 'A working queue, not a mock: one task runs at a time, progress is integrated per frame, finishing promotes the next item, and a failed task holds until it is retried. Pause keeps the bar where it stands.',
  hint: 'pause, retry or step the queue · it promotes the next item'
};

const TASKS = [
  { id: '01', name: 'Index the corpus', eta: 5200, status: 'done', progress: 100 },
  { id: '02', name: 'Chunk + embed 12 docs', eta: 4200, status: 'queued', progress: 0 },
  { id: '03', name: 'Resolve function graph', eta: 3600, status: 'queued', progress: 0 },
  { id: '04', name: 'Migrate schema diff', eta: 2800, status: 'failed', progress: 46 },
  { id: '05', name: 'Write the release note', eta: 3000, status: 'queued', progress: 0 }
];

const html = `
<div class="fx-aq" data-root>
  <div class="fx-aq__head">
    <p class="fx-aq__title">Queue <em data-count>05</em></p>
    <p class="fx-aq__sum" data-sum>1 DONE · 3 QUEUED · 1 FAILED</p>
  </div>

  <ul class="fx-aq__list" data-list></ul>

  <div class="fx-aq__foot">
    <button class="fx-aq__run" type="button" data-run>Pause queue</button>
    <span class="fx-aq__note">2 workers · 1 retry budget</span>
  </div>

  <p class="fx-aq__hint">PAUSE OR RESUME THE QUEUE · RETRY A FAILED ITEM · ARROWS STEP THE FOCUS</p>
</div>
`;

const css = `
.fx-aq{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate;
  display:flex;flex-direction:column;padding:38px 16px 34px}
.fx-aq,.fx-aq *,.fx-aq *::before,.fx-aq *::after{box-sizing:border-box}
.fx-aq__head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;
  margin-bottom:9px}
.fx-aq__title{margin:0;font-size:15px;font-weight:500;letter-spacing:-.03em}
.fx-aq__title em{font-style:normal;color:#A855F7}
.fx-aq__sum{margin:0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.14em;color:#52525B;text-transform:uppercase}
.fx-aq__list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:5px;
  overflow:hidden;flex:1;min-height:0}
.fx-aq__row{display:grid;grid-template-columns:16px minmax(0,1fr) auto;
  align-items:center;gap:7px;padding:7px 8px;border:1px solid rgba(244,244,245,.08);
  border-radius:3px;background:rgba(17,17,20,.6);
  transition:border-color .25s,background .25s}
.fx-aq__row.is-running{border-color:rgba(34,211,238,.4);background:rgba(34,211,238,.07)}
.fx-aq__row.is-failed{border-color:rgba(168,85,247,.42);background:rgba(168,85,247,.08)}
.fx-aq__row.is-done{opacity:.72}
.fx-aq__idx{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7.5px;
  letter-spacing:.1em;color:#52525B}
.fx-aq__row.is-running .fx-aq__idx{color:#22D3EE}
.fx-aq__row.is-failed .fx-aq__idx{color:#A855F7}
.fx-aq__mid{min-width:0}
.fx-aq__name{display:block;font-size:10.5px;color:#F4F4F5;overflow:hidden;
  text-overflow:ellipsis;white-space:nowrap}
.fx-aq__track{display:block;position:relative;height:2px;margin-top:5px;border-radius:2px;
  background:rgba(244,244,245,.12);overflow:hidden}
.fx-aq__bar{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:2px;
  background:linear-gradient(90deg,#22D3EE,#A855F7);transition:width .12s linear}
.fx-aq__row.is-done .fx-aq__bar{background:#22D3EE}
.fx-aq__row.is-failed .fx-aq__bar{background:#A855F7}
.fx-aq__side{display:flex;align-items:center;gap:6px}
.fx-aq__pct{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7.5px;
  letter-spacing:.06em;color:#A1A1AA;font-variant-numeric:tabular-nums;min-width:26px;text-align:right}
.fx-aq__act{appearance:none;border:1px solid rgba(244,244,245,.16);background:transparent;
  color:#A1A1AA;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.1em;text-transform:uppercase;padding:3px 6px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s,transform .14s}
.fx-aq__act:hover{color:#F4F4F5;border-color:rgba(34,211,238,.6);background:rgba(34,211,238,.1)}
.fx-aq__act:active{transform:scale(.94)}
.fx-aq__act:focus-visible{outline:2px solid #A855F7;outline-offset:1px}
.fx-aq__act--retry{border-color:rgba(168,85,247,.55);color:#EDE9FE}
.fx-aq__foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:9px}
.fx-aq__run{appearance:none;border:1px solid #22D3EE;background:#22D3EE;color:#04181C;
  font-family:inherit;font-size:10.5px;font-weight:600;padding:5px 10px;border-radius:2px;
  cursor:pointer;transition:background .2s,color .2s,transform .14s}
.fx-aq__run:hover{background:#67E8F9}
.fx-aq__run:active{transform:scale(.96)}
.fx-aq__run:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-aq__run[aria-pressed="true"]{background:transparent;color:#22D3EE;border-color:rgba(34,211,238,.6)}
.fx-aq__note{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.12em;color:#52525B;text-transform:uppercase}
.fx-aq__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none}
@container (max-width:430px){
  .fx-aq{padding:36px 12px 30px}
  .fx-aq__hint{display:none}
  .fx-aq__sum{display:none}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#09090B] px-4 pb-[34px] pt-[38px] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="mb-[9px] flex items-baseline justify-between gap-2.5">
    <p class="m-0 text-[15px] font-medium tracking-[-0.03em]">Queue <em class="not-italic text-[#A855F7]" data-count>05</em></p>
    <p class="m-0 text-[7px] uppercase tracking-[0.14em] text-[#52525B]" data-sum>1 DONE · 3 QUEUED · 1 FAILED</p>
  </div>

  <ul class="m-0 flex min-h-0 flex-1 list-none flex-col gap-1 overflow-hidden p-0" data-list></ul>

  <div class="mt-[9px] flex items-center justify-between gap-2">
    <button class="cursor-pointer appearance-none rounded-sm border border-[#22D3EE] bg-[#22D3EE] px-2.5 py-1 text-[10.5px] font-semibold text-[#04181C] transition hover:bg-[#67E8F9] active:scale-[0.96]" type="button" data-run>Pause queue</button>
    <span class="text-[7px] uppercase tracking-[0.12em] text-[#52525B]">2 workers · 1 retry budget</span>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">PAUSE OR RESUME THE QUEUE · RETRY A FAILED ITEM · ARROWS STEP THE FOCUS</p>
</div>
`;

const twCss = `
.fx-aq__row{display:grid;grid-template-columns:16px_minmax(0,1fr)_auto;align-items:center;gap:7px;padding:7px_8px;border:1px_solid_rgba(244,244,245,0.08);border-radius:3px;background:rgba(17,17,20,0.6);transition:border-color_0.25s,background_0.25s}
.fx-aq__row.is-running{border-color:rgba(34,211,238,0.4);background:rgba(34,211,238,0.07)}
.fx-aq__row.is-failed{border-color:rgba(168,85,247,0.42);background:rgba(168,85,247,0.08)}
.fx-aq__row.is-done{opacity:0.72}
.fx-aq__idx{font-family:ui-monospace,Menlo,monospace;font-size:7.5px;letter-spacing:0.1em;color:#52525B}
.fx-aq__row.is-running .fx-aq__idx{color:#22D3EE}
.fx-aq__row.is-failed .fx-aq__idx{color:#A855F7}
.fx-aq__name{display:block;font-size:10.5px;color:#F4F4F5;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fx-aq__track{display:block;position:relative;height:2px;margin-top:5px;border-radius:2px;background:rgba(244,244,245,0.12);overflow:hidden}
.fx-aq__bar{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:2px;background:linear-gradient(90deg,#22D3EE,#A855F7);transition:width_0.12s_linear}
.fx-aq__row.is-done .fx-aq__bar{background:#22D3EE}
.fx-aq__row.is-failed .fx-aq__bar{background:#A855F7}
.fx-aq__pct{font-family:ui-monospace,Menlo,monospace;font-size:7.5px;color:#A1A1AA;font-variant-numeric:tabular-nums;min-width:26px;text-align:right}
.fx-aq__act{cursor:pointer;appearance:none;border:1px_solid_rgba(244,244,245,0.16);background:transparent;color:#A1A1AA;font-family:ui-monospace,Menlo,monospace;font-size:7px;text-transform:uppercase;letter-spacing:0.1em;padding:3px_6px;border-radius:2px;transition:color_0.2s,border-color_0.2s,background_0.2s}
.fx-aq__act--retry{border-color:rgba(168,85,247,0.55);color:#EDE9FE}
.fx-aq__run[aria-pressed="true"]{background:transparent;color:#22D3EE;border-color:rgba(34,211,238,0.6)}
.fx-aq__run:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-aq__act:focus-visible{outline:2px solid #A855F7;outline-offset:1px}
`;

function setup(root) {
  const list = root.querySelector('[data-list]');
  const sum = root.querySelector('[data-sum]');
  const runBtn = root.querySelector('[data-run]');
  /* Kept inside setup because setup is serialised into the copy-out code. */
  const TASKS = [
    { id: '01', name: 'Index the corpus', eta: 5200, status: 'done', progress: 100 },
    { id: '02', name: 'Chunk + embed 12 docs', eta: 4200, status: 'queued', progress: 0 },
    { id: '03', name: 'Resolve function graph', eta: 3600, status: 'queued', progress: 0 },
    { id: '04', name: 'Migrate schema diff', eta: 2800, status: 'failed', progress: 46 },
    { id: '05', name: 'Write the release note', eta: 3000, status: 'queued', progress: 0 }
  ];
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const tasks = TASKS.map((task) => Object.assign({}, task));
  const rows = [];
  let paused = false;
  let last = 0;
  let raf = 0;

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'fx-aq__row is-' + task.status;
    li.dataset.status = task.status;

    const idx = document.createElement('span');
    idx.className = 'fx-aq__idx';
    idx.textContent = task.id;

    const mid = document.createElement('span');
    mid.className = 'fx-aq__mid';
    const name = document.createElement('span');
    name.className = 'fx-aq__name';
    name.textContent = task.name;
    const track = document.createElement('span');
    track.className = 'fx-aq__track';
    const bar = document.createElement('i');
    bar.className = 'fx-aq__bar';
    track.appendChild(bar);
    mid.append(name, track);

    const side = document.createElement('span');
    side.className = 'fx-aq__side';
    const pct = document.createElement('span');
    pct.className = 'fx-aq__pct';
    const act = document.createElement('button');
    act.type = 'button';
    act.className = 'fx-aq__act';
    act.dataset.index = String(index);
    side.append(pct, act);

    li.append(idx, mid, side);
    list.appendChild(li);
    rows.push({ li, bar, pct, act, task });

    act.addEventListener('click', () => {
      if (task.status === 'running') task.status = 'paused';
      else if (task.status === 'paused') task.status = 'queued';
      else if (task.status === 'failed') {
        task.status = 'queued';
        task.progress = 0;
      }
      paint();
      promote();
    }, { signal });
  });

  function promote() {
    if (paused) return;
    const running = tasks.filter((task) => task.status === 'running').length;
    if (running > 0) return;
    const next = tasks.find((task) => task.status === 'queued');
    if (next) next.status = 'running';
    paint();
  }

  function paint() {
    let done = 0;
    let queued = 0;
    let failed = 0;
    let running = 0;
    rows.forEach((row) => {
      const task = row.task;
      row.li.className = 'fx-aq__row is-' + task.status;
      row.bar.style.width = Math.max(0, Math.min(100, task.progress)).toFixed(1) + '%';
      row.pct.textContent = Math.round(task.progress) + '%';
      if (task.status === 'running') {
        row.act.textContent = 'Pause';
        running += 1;
      } else if (task.status === 'paused') {
        row.act.textContent = 'Resume';
      } else if (task.status === 'failed') {
        row.act.textContent = 'Retry';
        row.act.classList.add('fx-aq__act--retry');
        failed += 1;
      } else if (task.status === 'done') {
        row.act.textContent = 'Done';
        row.act.disabled = true;
        done += 1;
      } else {
        row.act.textContent = 'Run';
        queued += 1;
      }
      if (task.status !== 'failed') row.act.classList.remove('fx-aq__act--retry');
      row.act.disabled = task.status === 'done';
    });
    sum.textContent = done + ' DONE · ' + queued + ' QUEUED · ' + running + ' RUNNING' + (failed ? ' · ' + failed + ' FAILED' : '');
    runBtn.textContent = paused ? 'Resume queue' : 'Pause queue';
    runBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
  }

  runBtn.addEventListener('click', () => {
    paused = !paused;
    paint();
    if (!paused) promote();
  }, { signal });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      const active = document.activeElement;
      if (active && active.dataset && active.dataset.index !== undefined) return;
      event.preventDefault();
      paused = !paused;
      paint();
      if (!paused) promote();
    }
  });

  function tick(now) {
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    if (!paused && !reduce) {
      tasks.forEach((task) => {
        if (task.status !== 'running') return;
        task.progress += (100 / (task.eta / dt));
        if (task.progress >= 100) {
          task.progress = 100;
          task.status = 'done';
        }
      });
      promote();
    }
    rows.forEach((row) => {
      row.bar.style.width = Math.max(0, Math.min(100, row.task.progress)).toFixed(1) + '%';
      row.pct.textContent = Math.round(row.task.progress) + '%';
    });
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  tasks[1].status = 'running';
  paint();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-aq',
  componentName: 'AgentTaskQueue'
});

export const mount = component.mount;
export const code = component.code;
export default component;

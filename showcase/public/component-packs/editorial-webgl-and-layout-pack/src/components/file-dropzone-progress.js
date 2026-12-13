import { define } from '../_kit.js';

/* 24 — File dropzone progress
   A drop target with a per-file queue. Dropped or sample files get their
   own progress row, cancel and retry, and the summary counts what is done.
   Nothing leaves the page: the transfer is simulated. */

export const meta = {
  slug: 'file-dropzone-progress',
  name: 'File dropzone progress',
  group: 'Forms, Inputs & Micro-Feedback',
  blurb: 'A drop target with a per-file queue: dropped or sample files each get a progress row with cancel and retry, and the summary counts what has finished. The transfer is simulated locally.',
  hint: 'drop · add sample'
};

const html = `
<div class="gx-fdp__stage" data-stage>
  <div class="gx-fdp__meta"><span>UPLOAD / 24</span><span data-read>NO FILES</span></div>
  <div class="gx-fdp__zone" data-zone tabindex="0" role="button" aria-label="Drop files here or add a sample file">
    <span class="gx-fdp__icon" aria-hidden="true"><i></i><i></i></span>
    <p class="gx-fdp__title">Drop files here</p>
    <p class="gx-fdp__sub">PDF, PNG or CSV · up to 25 MB each</p>
    <span class="gx-fdp__add" data-sample>ADD SAMPLE FILE</span>
  </div>
  <ul class="gx-fdp__list" data-list></ul>
  <div class="gx-fdp__foot">
    <span data-summary>0 OF 0 COMPLETE</span>
    <button class="gx-fdp__btn" type="button" data-clear>CLEAR</button>
  </div>
</div>
`;

const css = `
.gx-fdp{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;background:#0E0E0E;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-fdp *,.gx-fdp *::before,.gx-fdp *::after{box-sizing:border-box}
.gx-fdp__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:22px 20px 14px;gap:8px}
.gx-fdp__meta{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;
  letter-spacing:.15em;color:#5D5E58}
.gx-fdp__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-fdp__zone{position:relative;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;
  min-height:110px;padding:12px;border:1px dashed rgba(242,239,233,.24);background:#121212;text-align:center;
  cursor:pointer;transition:border-color .25s,background .25s;outline:none}
.gx-fdp__zone:hover,.gx-fdp__zone:focus-visible{border-color:rgba(255,92,57,.65);background:#151210}
.gx-fdp__zone:focus-visible{box-shadow:inset 0 0 0 1px #FF5C39}
.gx-fdp__zone.is-over{border-color:#FF5C39;background:rgba(255,92,57,.1)}
.gx-fdp__icon{position:relative;display:block;width:22px;height:22px;margin-bottom:2px}
.gx-fdp__icon i{position:absolute;left:50%;background:#FF5C39}
.gx-fdp__icon i:first-child{top:0;width:1px;height:14px;transform:translateX(-50%)}
.gx-fdp__icon i:last-child{top:9px;width:9px;height:9px;border-right:1px solid #FF5C39;border-bottom:1px solid #FF5C39;
  background:transparent;transform:translateX(-50%) rotate(45deg)}
.gx-fdp__title{margin:0;font-size:12px;font-weight:500;letter-spacing:-.01em}
.gx-fdp__sub{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8A8B84}
.gx-fdp__add{margin-top:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#FF5C39;
  border-bottom:1px solid rgba(255,92,57,.4);padding-bottom:1px}
.gx-fdp__list{list-style:none;margin:0;padding:0;flex:1;min-height:0;overflow-y:auto;scrollbar-width:thin}
.gx-fdp__row{display:grid;grid-template-columns:1fr auto;gap:2px 8px;padding:7px 0;border-bottom:1px solid rgba(242,239,233,.08);
  animation:gx-fdp-in .35s cubic-bezier(.16,1,.3,1)}
.gx-fdp__name{font-size:9.5px;letter-spacing:-.005em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gx-fdp__size{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#5D5E58}
.gx-fdp__state{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:#8A8B84;
  grid-column:2;grid-row:1;text-align:right}
.gx-fdp__row.is-done .gx-fdp__state{color:#C8F065}
.gx-fdp__bar{grid-column:1 / -1;height:2px;margin-top:3px;background:rgba(242,239,233,.12);overflow:hidden}
.gx-fdp__bar i{display:block;height:100%;width:0;background:#FF5C39;transition:width .18s linear}
.gx-fdp__row.is-done .gx-fdp__bar i{background:#C8F065}
.gx-fdp__kill{grid-column:2;grid-row:2;align-self:center;appearance:none;border:0;background:transparent;color:#5D5E58;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;cursor:pointer;padding:2px 0;
  text-align:right}
.gx-fdp__kill:hover{color:#FF5C39}
.gx-fdp__foot{display:flex;justify-content:space-between;align-items:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7.5px;letter-spacing:.14em;color:#5D5E58}
.gx-fdp__btn{appearance:none;border:1px solid rgba(242,239,233,.16);background:transparent;color:#8A8B84;
  font-family:inherit;font-size:7.5px;letter-spacing:.14em;padding:4px 6px;cursor:pointer;transition:.2s}
.gx-fdp__btn:hover{color:#F2EFE9;border-color:rgba(242,239,233,.4)}
.gx-fdp__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
@keyframes gx-fdp-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (max-width:520px){.gx-fdp__stage{padding:20px 14px 12px}.gx-fdp__zone{min-height:96px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col gap-2 overflow-hidden bg-[#0E0E0E] px-5 pb-3.5 pt-[22px] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>UPLOAD / 24</span><span class="tabular-nums text-[#C8F065]" data-read>NO FILES</span>
  </div>
  <div class="relative flex min-h-[110px] flex-none cursor-pointer flex-col items-center justify-center gap-1 border border-dashed border-[rgba(242,239,233,0.24)] bg-[#121212] p-3 text-center transition hover:border-[rgba(255,92,57,0.65)] hover:bg-[#151210]" data-zone tabindex="0" role="button" aria-label="Drop files here or add a sample file">
    <span class="relative mb-0.5 block h-[22px] w-[22px]" aria-hidden="true"><i class="absolute left-1/2 top-0 h-3.5 w-px -translate-x-1/2 bg-[#FF5C39]"></i><i class="absolute left-1/2 top-[9px] h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b border-r border-[#FF5C39]"></i></span>
    <p class="m-0 text-[12px] font-medium tracking-[-0.01em]">Drop files here</p>
    <p class="m-0 font-mono text-[7.5px] tracking-[0.08em] text-[#8A8B84]">PDF, PNG or CSV · up to 25 MB each</p>
    <span class="mt-1.5 border-b border-[rgba(255,92,57,0.4)] pb-px font-mono text-[8px] tracking-[0.16em] text-[#FF5C39]" data-sample>ADD SAMPLE FILE</span>
  </div>
  <ul class="m-0 min-h-0 flex-1 list-none overflow-y-auto p-0" data-list></ul>
  <div class="flex items-center justify-between font-mono text-[7.5px] tracking-[0.14em] text-[#5D5E58]">
    <span data-summary>0 OF 0 COMPLETE</span>
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[7.5px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-clear>CLEAR</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="file-dropzone-progress"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="file-dropzone-progress"] [data-zone].is-over{border-color:#FF5C39;background:rgba(255,92,57,0.1)}
div[data-gx="file-dropzone-progress"] .gx-fdp__row{display:grid;grid-template-columns:1fr auto;gap:2px 8px;padding:7px 0;border-bottom:1px solid rgba(242,239,233,0.08);animation:gx-fdp-in .35s cubic-bezier(.16,1,.3,1)}
div[data-gx="file-dropzone-progress"] .gx-fdp__bar{grid-column:1/-1;height:2px;margin-top:3px;background:rgba(242,239,233,0.12);overflow:hidden}
div[data-gx="file-dropzone-progress"] .gx-fdp__bar i{display:block;height:100%;width:0;background:#FF5C39;transition:width .18s linear}
div[data-gx="file-dropzone-progress"] .gx-fdp__row.is-done .gx-fdp__bar i{background:#C8F065}
div[data-gx="file-dropzone-progress"] .gx-fdp__row.is-done .gx-fdp__state{color:#C8F065}
@keyframes gx-fdp-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
`;

function setup(root) {
  const zone = root.querySelector('[data-zone]');
  const list = root.querySelector('[data-list]');
  const read = root.querySelector('[data-read]');
  const summary = root.querySelector('[data-summary]');
  const sample = root.querySelector('[data-sample]');
  const clear = root.querySelector('[data-clear]');
  if (!zone || !list) return () => {};
  const ac = new AbortController();
  const timers = new Set();
  const files = [];
  let serial = 0;

  const sizeLabel = (bytes) => (bytes > 1048576 ? (bytes / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(bytes / 1024)) + ' KB');

  const paint = () => {
    const done = files.filter((file) => file.done).length;
    read.textContent = files.length ? files.length + (files.length === 1 ? ' FILE' : ' FILES') : 'NO FILES';
    read.style.color = files.length && done === files.length ? '#C8F065' : '#FF5C39';
    summary.textContent = done + ' OF ' + files.length + ' COMPLETE';
  };

  const tick = (file) => {
    const id = setInterval(() => {
      if (file.cancelled) return;
      file.progress = Math.min(100, file.progress + 6 + Math.random() * 13);
      file.bar.style.width = file.progress.toFixed(1) + '%';
      if (file.progress >= 100) {
        file.progress = 100;
        file.done = true;
        file.row.classList.add('is-done');
        file.state.textContent = 'DONE';
        file.kill.textContent = 'REMOVE';
        clearInterval(id);
        timers.delete(id);
        paint();
      } else {
        file.state.textContent = Math.round(file.progress) + '%';
        paint();
      }
    }, 150);
    timers.add(id);
  };

  const add = (name, bytes) => {
    serial += 1;
    const row = document.createElement('li');
    row.className = 'gx-fdp__row';
    row.innerHTML = ''
      + '<span class="gx-fdp__name"></span>'
      + '<span class="gx-fdp__state">0%</span>'
      + '<span class="gx-fdp__bar"><i></i></span>'
      + '<span class="gx-fdp__size"></span>'
      + '<button class="gx-fdp__kill" type="button">CANCEL</button>';
    row.querySelector('.gx-fdp__name').textContent = name;
    row.querySelector('.gx-fdp__size').textContent = sizeLabel(bytes);
    list.appendChild(row);
    const file = {
      name, bytes, progress: 0, done: false, cancelled: false,
      row,
      bar: row.querySelector('.gx-fdp__bar i'),
      state: row.querySelector('.gx-fdp__state'),
      kill: row.querySelector('.gx-fdp__kill')
    };
    file.kill.addEventListener('click', () => {
      if (file.done) {
        row.remove();
        const index = files.indexOf(file);
        if (index >= 0) files.splice(index, 1);
        paint();
        return;
      }
      file.cancelled = true;
      row.remove();
      const index = files.indexOf(file);
      if (index >= 0) files.splice(index, 1);
      paint();
    });
    files.push(file);
    tick(file);
    paint();
  };

  const samples = [
    ['editorial-system.pdf', 2411724],
    ['vermilion-plates.png', 865075],
    ['masonry-notes.csv', 48128],
    ['canvas-weather.mp4', 15728640]
  ];

  sample.addEventListener('click', (event) => {
    event.stopPropagation();
    const next = samples[serial % samples.length];
    add(next[0], next[1]);
  }, { signal: ac.signal });

  zone.addEventListener('click', () => {
    const next = samples[serial % samples.length];
    add(next[0], next[1]);
  }, { signal: ac.signal });

  zone.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      add(samples[serial % samples.length][0], samples[serial % samples.length][1]);
    }
  }, { signal: ac.signal });

  ['dragover', 'dragenter'].forEach((type) => {
    zone.addEventListener(type, (event) => {
      event.preventDefault();
      zone.classList.add('is-over');
    }, { signal: ac.signal });
  });
  ['dragleave', 'dragend'].forEach((type) => {
    zone.addEventListener(type, () => zone.classList.remove('is-over'), { signal: ac.signal });
  });
  zone.addEventListener('drop', (event) => {
    event.preventDefault();
    zone.classList.remove('is-over');
    const dropped = event.dataTransfer ? Array.from(event.dataTransfer.files || []) : [];
    if (dropped.length) dropped.forEach((file) => add(file.name, file.size || 1024));
    else add(samples[serial % samples.length][0], samples[serial % samples.length][1]);
  }, { signal: ac.signal });

  clear.addEventListener('click', () => {
    timers.forEach((id) => clearInterval(id));
    timers.clear();
    files.length = 0;
    list.textContent = '';
    paint();
  }, { signal: ac.signal });

  paint();

  return () => {
    ac.abort();
    timers.forEach((id) => clearInterval(id));
    timers.clear();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-fdp',
  componentName: 'FileDropzoneProgress'
});

export const mount = component.mount;
export const code = component.code;
export default component;

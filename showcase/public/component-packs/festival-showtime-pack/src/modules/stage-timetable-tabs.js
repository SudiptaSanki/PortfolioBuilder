import { define } from '../_kit.js';

/* 15 — Stage timetable tabs
   Three stage tabs with a sliding underline and a timetable that swaps
   per stage, marks the set playing now, and opens a detail strip. */

export const meta = {
  slug: 'stage-timetable-tabs',
  name: 'Stage timetable tabs',
  group: 'Schedule & Rules',
  blurb: 'Stage tabs with a sliding underline, per-stage timetables, a live "now" marker, and a detail strip on row select.',
  hint: 'switch stages, pick a set'
};

const STAGES = [
  {
    name: 'Riverside',
    rows: [
      ['18:30', 'Brass collective', 'Brass · 9 pieces'],
      ['20:00', 'Mira Vale', 'Soul · vocals'],
      ['21:30', 'Low Fog', 'Headline · 70 min'],
      ['23:15', 'Encore jam', 'Open to pass holders']
    ]
  },
  {
    name: 'Kiln Yard',
    rows: [
      ['18:00', 'Doors + warm-up', 'Records only'],
      ['19:30', 'Plate Reverb', 'Dub · live'],
      ['21:00', 'Ember', 'DJ · 90 min'],
      ['23:00', 'Close', 'Lights up']
    ]
  },
  {
    name: 'Attic',
    rows: [
      ['17:30', 'Open mic', 'Sign-up at door'],
      ['19:00', 'Slam heat', 'Poetry · 12 slots'],
      ['20:30', 'Panel', 'Making a scene'],
      ['22:00', 'Quiet set', 'Acoustic · 40 min']
    ]
  }
];

const NOW = '21:12';

const tabs = STAGES.map(
  (stage, i) => `    <button class="fx-tt__tab${i === 0 ? ' is-on' : ''}" type="button" role="tab" data-stage="${i}" aria-selected="${i === 0 ? 'true' : 'false'}">${stage.name}</button>`
).join('\n');

const rows = STAGES[0].rows.map(
  (row, i) => `      <li class="fx-tt__row${i === 2 ? ' is-now' : ''}" data-row="${i}">
        <button class="fx-tt__rowBtn" type="button" data-pick="${STAGES[0].name}|${row[0]}|${row[1]}|${row[2]}">
          <span class="fx-tt__time">${row[0]}</span>
          <span class="fx-tt__act">${row[1]}</span>
          <span class="fx-tt__kind">${row[2]}</span>
          <span class="fx-tt__live" aria-hidden="true"></span>
        </button>
      </li>`
).join('\n');

const html = `
<div class="fx-tt">
  <div class="fx-tt__top">
    <p class="fx-tt__kicker">TIMETABLE · DAY 01</p>
    <p class="fx-tt__clock">NOW ${NOW}</p>
  </div>

  <div class="fx-tt__tabs" role="tablist" aria-label="Stages">
${tabs}
    <span class="fx-tt__ind" data-ind aria-hidden="true"></span>
  </div>

  <ul class="fx-tt__list" data-list>
${rows}
  </ul>

  <p class="fx-tt__detail" data-detail>Pick a set for the running order.</p>
</div>
`;

const css = `
.fx-tt{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  padding:14px 18px 12px}
.fx-tt *,.fx-tt *::before,.fx-tt *::after{box-sizing:border-box}
.fx-tt__top{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px}
.fx-tt__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.22em;
  color:#8492A2}
.fx-tt__clock{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;
  color:#C8FF00}
.fx-tt__tabs{position:relative;display:flex;gap:2px;border-bottom:1px solid rgba(233,239,246,.14);
  padding-bottom:0;margin-bottom:6px}
.fx-tt__tab{appearance:none;border:0;background:transparent;color:#8492A2;cursor:pointer;padding:7px 10px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;
  transition:color .2s;white-space:nowrap}
.fx-tt__tab:hover{color:#E9EFF6}
.fx-tt__tab.is-on{color:#0D1117}
.fx-tt__tab:focus-visible{outline:2px solid #C8FF00;outline-offset:-2px}
.fx-tt__ind{position:absolute;left:0;top:0;bottom:0;border-radius:2px;background:#C8FF00;
  z-index:-1;transition:transform .3s cubic-bezier(.2,.7,.2,1),width .3s cubic-bezier(.2,.7,.2,1)}
.fx-tt__tabs{isolation:isolate}
.fx-tt__list{list-style:none;margin:0;padding:0;flex:1;min-height:0;overflow:auto;scrollbar-width:none}
.fx-tt__list::-webkit-scrollbar{display:none}
.fx-tt__row{border-top:1px solid rgba(233,239,246,.09)}
.fx-tt__row:first-child{border-top:0}
.fx-tt__rowBtn{appearance:none;width:100%;border:0;background:transparent;color:inherit;cursor:pointer;
  display:grid;grid-template-columns:38px 1fr auto 8px;gap:8px;align-items:baseline;padding:7px 2px;
  text-align:left;transition:background .2s}
.fx-tt__rowBtn:hover{background:rgba(233,239,246,.05)}
.fx-tt__rowBtn:focus-visible{outline:2px solid #C8FF00;outline-offset:-2px}
.fx-tt__time{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.04em;color:#8492A2}
.fx-tt__act{font-size:11.5px;font-weight:500;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;
  text-overflow:ellipsis}
.fx-tt__kind{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.06em;
  color:#5B6878;text-transform:uppercase;white-space:nowrap}
.fx-tt__live{width:5px;height:5px;border-radius:50%;background:transparent;align-self:center}
.fx-tt__row.is-now .fx-tt__time{color:#C8FF00}
.fx-tt__row.is-now .fx-tt__live{background:#EC4899;box-shadow:0 0 0 3px rgba(236,72,153,.2);
  animation:fx-tt-pulse 1.8s ease-in-out infinite}
.fx-tt__row.is-pick .fx-tt__act{color:#C8FF00}
.fx-tt__detail{margin:8px 0 0;padding-top:8px;border-top:1px solid rgba(233,239,246,.14);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;line-height:1.5;letter-spacing:.06em;
  color:#5B6878;min-height:28px}
.fx-tt__detail.is-on{color:#C7D3E0}
@keyframes fx-tt-pulse{0%,100%{opacity:.5}50%{opacity:1}}
.fx-tt__list.is-swap{animation:fx-tt-fade .28s ease-out}
@keyframes fx-tt-fade{0%{opacity:0;transform:translateY(4px)}100%{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  .fx-tt__ind,.fx-tt__rowBtn{transition:none}
  .fx-tt__row.is-now .fx-tt__live,.fx-tt__list.is-swap{animation:none}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0D1117] px-[18px] pb-3 pt-3.5 text-[#E9EFF6] font-sans">
  <div class="mb-2.5 flex items-baseline justify-between">
    <p class="m-0 font-mono text-[7px] tracking-[0.22em] text-[#8492A2]">TIMETABLE · DAY 01</p>
    <p class="m-0 font-mono text-[7px] tracking-[0.12em] text-[#C8FF00]">NOW ${NOW}</p>
  </div>

  <div class="relative mb-1.5 flex gap-0.5 border-b border-[rgba(233,239,246,0.14)]" role="tablist" aria-label="Stages">
${tabs}
    <span class="fx-tt__ind absolute inset-y-0 left-0 rounded-sm bg-[#C8FF00]" data-ind aria-hidden="true"></span>
  </div>

  <ul class="fx-tt__list m-0 flex-1 list-none overflow-auto p-0" data-list>
${rows}
  </ul>

  <p class="fx-tt__detail mb-0 mt-2 min-h-[28px] border-t border-[rgba(233,239,246,0.14)] pt-2 font-mono text-[6.5px] leading-relaxed tracking-[0.06em] text-[#5B6878]" data-detail>Pick a set for the running order.</p>
</div>
`;

const twCss = `
.fx-tt__tabs{isolation:isolate}
.fx-tt__tab{appearance:none;border:0;background:transparent;color:#8492A2;cursor:pointer;padding:7px 10px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;transition:color .2s;white-space:nowrap}
.fx-tt__tab:hover{color:#E9EFF6}
.fx-tt__tab.is-on{color:#0D1117}
.fx-tt__tab:focus-visible{outline:2px solid #C8FF00;outline-offset:-2px}
.fx-tt__ind{z-index:-1;transition:transform .3s cubic-bezier(.2,.7,.2,1),width .3s cubic-bezier(.2,.7,.2,1)}
.fx-tt__list{scrollbar-width:none}
.fx-tt__list::-webkit-scrollbar{display:none}
.fx-tt__row{border-top:1px solid rgba(233,239,246,0.09)}
.fx-tt__row:first-child{border-top:0}
.fx-tt__rowBtn{appearance:none;width:100%;border:0;background:transparent;color:inherit;cursor:pointer;display:grid;grid-template-columns:38px 1fr auto 8px;gap:8px;align-items:baseline;padding:7px 2px;text-align:left;transition:background .2s}
.fx-tt__rowBtn:hover{background:rgba(233,239,246,0.05)}
.fx-tt__rowBtn:focus-visible{outline:2px solid #C8FF00;outline-offset:-2px}
.fx-tt__time{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.04em;color:#8492A2}
.fx-tt__act{font-size:11.5px;font-weight:500;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-tt__kind{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.06em;color:#5B6878;text-transform:uppercase;white-space:nowrap}
.fx-tt__live{width:5px;height:5px;border-radius:50%;background:transparent;align-self:center}
.fx-tt__row.is-now .fx-tt__time{color:#C8FF00}
.fx-tt__row.is-now .fx-tt__live{background:#EC4899;box-shadow:0 0 0 3px rgba(236,72,153,0.2);animation:fx-tt-pulse 1.8s ease-in-out infinite}
.fx-tt__row.is-pick .fx-tt__act{color:#C8FF00}
.fx-tt__detail.is-on{color:#C7D3E0}
.fx-tt__list.is-swap{animation:fx-tt-fade .28s ease-out}
@keyframes fx-tt-pulse{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes fx-tt-fade{0%{opacity:0;transform:translateY(4px)}100%{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.fx-tt__ind,.fx-tt__rowBtn{transition:none}.fx-tt__row.is-now .fx-tt__live,.fx-tt__list.is-swap{animation:none}}
`;

function setup(root) {
  const tabs = Array.from(root.querySelectorAll('.fx-tt__tab'));
  const ind = root.querySelector('[data-ind]');
  const list = root.querySelector('[data-list]');
  const detail = root.querySelector('[data-detail]');
  const ac = new AbortController();
  const signal = ac.signal;
  let active = 0;

  const DATA = [
  {
    name: 'Riverside',
    rows: [
      ['18:30', 'Brass collective', 'Brass · 9 pieces'],
      ['20:00', 'Mira Vale', 'Soul · vocals'],
      ['21:30', 'Low Fog', 'Headline · 70 min'],
      ['23:15', 'Encore jam', 'Open to pass holders']
    ]
  },
  {
    name: 'Kiln Yard',
    rows: [
      ['18:00', 'Doors + warm-up', 'Records only'],
      ['19:30', 'Plate Reverb', 'Dub · live'],
      ['21:00', 'Ember', 'DJ · 90 min'],
      ['23:00', 'Close', 'Lights up']
    ]
  },
  {
    name: 'Attic',
    rows: [
      ['17:30', 'Open mic', 'Sign-up at door'],
      ['19:00', 'Slam heat', 'Poetry · 12 slots'],
      ['20:30', 'Panel', 'Making a scene'],
      ['22:00', 'Quiet set', 'Acoustic · 40 min']
    ]
  }
];

  function place() {
    const tab = tabs[active];
    if (!tab || !ind) return;
    ind.style.width = tab.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
  }

  function render(index) {
    active = index;
    const stage = DATA[index];
    tabs.forEach((tab, i) => {
      tab.classList.toggle('is-on', i === index);
      tab.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });
    place();
    list.innerHTML = stage.rows.map((row, i) =>
      '<li class="fx-tt__row' + (i === 2 ? ' is-now' : '') + '">' +
      '<button class="fx-tt__rowBtn" type="button" data-pick="' + stage.name + '|' + row[0] + '|' + row[1] + '|' + row[2] + '">' +
      '<span class="fx-tt__time">' + row[0] + '</span>' +
      '<span class="fx-tt__act">' + row[1] + '</span>' +
      '<span class="fx-tt__kind">' + row[2] + '</span>' +
      '<span class="fx-tt__live" aria-hidden="true"></span></button></li>'
    ).join('');
    detail.textContent = 'Pick a set for the running order.';
    detail.classList.remove('is-on');
    list.classList.remove('is-swap');
    void list.offsetWidth;
    list.classList.add('is-swap');
    list.scrollTop = 0;
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => render(i), { signal });
  });

  list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-pick]');
    if (!button) return;
    const parts = button.dataset.pick.split('|');
    root.querySelectorAll('.fx-tt__row').forEach((row) => row.classList.remove('is-pick'));
    button.closest('.fx-tt__row').classList.add('is-pick');
    detail.textContent = parts[0].toUpperCase() + ' · ' + parts[1] + ' · ' + parts[2] + ' — ' + parts[3];
    detail.classList.add('is-on');
  }, { signal });

  window.setTimeout(place, 30);
  window.addEventListener('resize', place, { signal });

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tt',
  componentName: 'StageTimetableTabs'
});

export const mount = component.mount;
export const code = component.code;
export default component;

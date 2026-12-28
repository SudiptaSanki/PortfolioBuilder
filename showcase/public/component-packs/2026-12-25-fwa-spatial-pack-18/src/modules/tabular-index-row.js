import { define } from '../_kit.js';

/* 18 — Tabular index row
   A tabular archive index with strict tabular numerals. Each row opens its
   own inline note with a grid-row reveal; the Sort button reorders the rows
   by year and flips direction, and the readout confirms the current order. */

export const meta = {
  slug: 'tabular-index-row',
  name: 'Tabular index row',
  group: 'ASCII & Generative Type',
  blurb: 'A tabular archive index with tabular numerals: each row opens its own inline note with a grid-row reveal, and the Sort button reorders rows by year in either direction while the readout confirms the current order.',
  hint: 'open a row · press Sort to reorder by year'
};

const ROWS = [
  { no: '01', title: 'Afterglow Tapes', year: 2021, run: 'MiniDisc · 60', note: 'The first studio archive, pressed before the band had a name.' },
  { no: '02', title: 'Glass Orchard', year: 2022, run: '2×LP · 300', note: 'Strings, tape delay and a slow suite recorded in one take.' },
  { no: '03', title: 'Low Tide Radio', year: 2023, run: 'Cassette · 120', note: 'Forty minutes of harbour-wall field loops and half-sung notes.' },
  { no: '04', title: 'Night Ferry', year: 2024, run: 'Clear vinyl · 250', note: 'Mastered twice — once for the crossing, once for the shore.' },
  { no: '05', title: 'Paper Satellites', year: 2025, run: 'Jewel case + zine', note: 'Twelve short transmissions about distance, sealed with a stamp.' }
];

const rowHtml = ROWS.map(function (r, i) {
  return '<li class="fx-tir__row" data-row="' + i + '" data-year="' + r.year + '" data-no="' + r.no + '">' +
    '<button class="fx-tir__head" type="button" data-head="' + i + '" aria-expanded="false" aria-controls="fx-tir-panel-' + i + '">' +
      '<span class="fx-tir__no">' + r.no + '</span>' +
      '<span class="fx-tir__title">' + r.title + '</span>' +
      '<span class="fx-tir__run">' + r.run + '</span>' +
      '<span class="fx-tir__year">' + r.year + '</span>' +
      '<span class="fx-tir__chev" aria-hidden="true"><i></i></span>' +
    '</button>' +
    '<div class="fx-tir__panel" id="fx-tir-panel-' + i + '" role="region"><div class="fx-tir__pinner"><p>' + r.note + '</p></div></div>' +
  '</li>';
}).join('');

const html = `
<div class="fx-tir__inner" data-root>
  <div class="fx-tir__card">
    <div class="fx-tir__top">
      <div>
        <h3 class="fx-tir__heading">Archive index</h3>
        <p class="fx-tir__read" data-read>Index order · ascending</p>
      </div>
      <button class="fx-tir__sort" type="button" data-sort aria-pressed="false">Sort by year</button>
    </div>
    <div class="fx-tir__cols" aria-hidden="true"><span>No.</span><span>Title</span><span>Edition</span><span>Year</span><span></span></div>
    <ul class="fx-tir__list" data-list>
${rowHtml}
    </ul>
  </div>
</div>
`;

const css = `
.fx-tir{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tir,.fx-tir *,.fx-tir *::before,.fx-tir *::after{box-sizing:border-box}
.fx-tir__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(88% 82% at 50% 34%,#172432 0%,#0C0F14 62%,#080B10 100%)}
.fx-tir__card{width:min(100%,450px);display:flex;flex-direction:column;gap:8px;padding:16px 16px 12px;border-radius:22px;border:1px solid rgba(234,240,246,.13);background:linear-gradient(170deg,rgba(22,30,42,.95),rgba(10,14,20,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 22px 44px rgba(0,0,0,.46)}
.fx-tir__top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.fx-tir__heading{margin:0;font-size:19px;font-weight:650;letter-spacing:-.04em;line-height:1.08;color:#F6F8FB}
.fx-tir__read{margin:4px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums}
.fx-tir__sort{appearance:none;flex:none;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(245,158,11,.5);background:rgba(245,158,11,.14);color:#FDE68A;font-family:inherit;font-size:11px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-tir__sort:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-tir__sort:active{transform:scale(.95)}
@media (hover:hover){.fx-tir__sort:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-tir__sort[aria-pressed="true"]{background:#7DD3FC;border-color:#7DD3FC;color:#082F49}
.fx-tir__cols,.fx-tir__head{display:grid;grid-template-columns:24px 1fr auto 40px 20px;align-items:center;gap:8px}
.fx-tir__cols{padding:0 10px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;text-transform:uppercase;color:rgba(183,194,207,.6)}
.fx-tir__cols span:last-child{display:block}
.fx-tir__list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
.fx-tir__row{border-radius:12px;border:1px solid transparent;background:rgba(234,240,246,.03);overflow:hidden;transition:border-color .25s,background .25s}
.fx-tir__row.is-open{border-color:rgba(245,158,11,.36);background:rgba(245,158,11,.07)}
.fx-tir__head{appearance:none;width:100%;min-height:44px;padding:6px 10px;border:0;background:transparent;color:#EAF0F6;font-family:inherit;text-align:left;cursor:pointer;outline:none;touch-action:manipulation;transition:background .2s}
.fx-tir__head:focus-visible{outline:2px solid #F59E0B;outline-offset:-2px;border-radius:10px}
.fx-tir__head:active{background:rgba(125,211,252,.08)}
@media (hover:hover){.fx-tir__row:hover{border-color:rgba(125,211,252,.3)}.fx-tir__row:hover .fx-tir__title{color:#FDE68A}}
.fx-tir__no{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.04em;color:#F59E0B;font-variant-numeric:tabular-nums}
.fx-tir__title{font-size:12.5px;font-weight:600;letter-spacing:-.015em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color .2s}
.fx-tir__run{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.02em;color:#B7C2CF;white-space:nowrap}
.fx-tir__year{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.03em;color:#7DD3FC;font-variant-numeric:tabular-nums;text-align:right}
.fx-tir__chev{display:grid;place-items:center;width:18px;height:18px;border-radius:6px;border:1px solid rgba(234,240,246,.16);transition:transform .36s cubic-bezier(.2,1.3,.35,1),background .22s,border-color .22s}
.fx-tir__chev i{display:block;width:7px;height:7px;border-right:1.5px solid #C6D4E2;border-bottom:1.5px solid #C6D4E2;transform:rotate(45deg) translate(-1px,-1px);transition:border-color .22s}
.fx-tir__row.is-open .fx-tir__chev{transform:rotate(180deg);background:rgba(245,158,11,.16);border-color:rgba(245,158,11,.5)}
.fx-tir__row.is-open .fx-tir__chev i{border-color:#FDE68A}
.fx-tir__panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.2,.9,.25,1)}
.fx-tir__row.is-open .fx-tir__panel{grid-template-rows:1fr}
.fx-tir__pinner{overflow:hidden;min-height:0}
.fx-tir__pinner p{margin:0;padding:0 10px 11px 42px;font-size:11.5px;line-height:1.5;color:#B7C2CF}
.fx-tir__row.is-enter{animation:fx-tir-in .4s cubic-bezier(.2,.9,.25,1)}
@keyframes fx-tir-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@container (max-width:390px){
  .fx-tir__inner{padding:10px}
  .fx-tir__card{padding:13px 11px 9px;border-radius:18px}
  .fx-tir__heading{font-size:16px}
  .fx-tir__run{display:none}
  .fx-tir__cols,.fx-tir__head{grid-template-columns:22px 1fr 38px 18px;gap:6px}
  .fx-tir__cols span:nth-child(3){display:none}
  .fx-tir__title{font-size:11.5px}
  .fx-tir__pinner p{padding-left:38px;font-size:11px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tir__row,.fx-tir__panel,.fx-tir__chev,.fx-tir__head,.fx-tir__sort{transition:none !important}
  .fx-tir__row.is-enter{animation:none}
}
`;

const twHtml = `
<div class="fx-tir__inner absolute inset-0 flex items-center justify-center p-4" data-root>
  <div class="fx-tir__card flex w-full max-w-[450px] flex-col gap-2 rounded-3xl px-4 pb-3 pt-4">
    <div class="fx-tir__top flex items-start justify-between gap-2.5">
      <div>
        <h3 class="fx-tir__heading m-0 text-[19px] font-semibold leading-none" data-name>Archive index</h3>
        <p class="fx-tir__read mb-0 mt-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em]" data-read>Index order · ascending</p>
      </div>
      <button class="fx-tir__sort min-h-11 flex-none cursor-pointer touch-manipulation rounded-full px-3.5 text-[11px] font-semibold" type="button" data-sort aria-pressed="false">Sort by year</button>
    </div>
    <div class="fx-tir__cols" aria-hidden="true"><span>No.</span><span>Title</span><span>Edition</span><span>Year</span><span></span></div>
    <ul class="fx-tir__list m-0 flex list-none flex-col gap-1 p-0" data-list>
${rowHtml}
    </ul>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const list = root.querySelector('[data-list]');
  const rows = Array.from(root.querySelectorAll('[data-row]'));
  const heads = Array.from(root.querySelectorAll('[data-head]'));
  const sortBtn = root.querySelector('[data-sort]');
  const readEl = root.querySelector('[data-read]');
  let openIndex = -1;
  let sorted = false; /* false = index order, true = year order */
  let dir = 1;

  function paint() {
    rows.forEach(function (row, i) {
      const isOpen = i === openIndex;
      row.classList.toggle('is-open', isOpen);
      const head = row.querySelector('[data-head]');
      head.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    sortBtn.setAttribute('aria-pressed', sorted ? 'true' : 'false');
    sortBtn.textContent = sorted ? (dir === 1 ? 'Year · ascending' : 'Year · descending') : 'Sort by year';
    readEl.textContent = sorted ? (dir === 1 ? 'Year order · ascending' : 'Year order · descending') : 'Index order · ascending';
  }

  function reorder() {
    const ordered = rows.slice().sort(function (a, b) {
      if (!sorted) return Number(a.dataset.no) - Number(b.dataset.no);
      return (Number(a.dataset.year) - Number(b.dataset.year)) * dir;
    });
    list.innerHTML = '';
    ordered.forEach(function (row) {
      list.appendChild(row);
      row.classList.remove('is-enter');
      row.classList.add('is-enter');
    });
    /* keep row references in the new order */
    rows.length = 0;
    ordered.forEach(function (row, i) { rows.push(row); });
    openIndex = -1;
    paint();
  }

  const headHandlers = heads.map(function (head) {
    const fn = function () {
      const row = head.closest('[data-row]');
      const idx = rows.indexOf(row);
      openIndex = openIndex === idx ? -1 : idx;
      paint();
    };
    head.addEventListener('click', fn);
    return { head: head, fn: fn };
  });

  function onSort() {
    if (!sorted) { sorted = true; dir = 1; }
    else if (dir === 1) { dir = -1; }
    else { sorted = false; dir = 1; }
    reorder();
  }
  sortBtn.addEventListener('click', onSort);
  paint();

  return function () {
    sortBtn.removeEventListener('click', onSort);
    headHandlers.forEach(function (h) { h.head.removeEventListener('click', h.fn); });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tir',
  componentName: 'TabularIndexRow'
});

export const mount = component.mount;
export const code = component.code;
export default component;

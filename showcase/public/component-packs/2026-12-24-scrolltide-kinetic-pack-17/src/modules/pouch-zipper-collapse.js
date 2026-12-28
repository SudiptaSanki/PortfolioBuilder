import { define } from '../_kit.js';

/* 21 — Pouch zipper collapse
   A pack-list accordion with a tactile zipper teeth track above each
   section. Opening a section opens its grid row from 0fr to 1fr while the
   two interlocking tooth rows part, the slider pull travels across the
   track and the content lifts in. Only one section stays unzipped at a time;
   header buttons carry aria-expanded / aria-controls. */

export const meta = {
  slug: 'pouch-zipper-collapse',
  name: 'Pouch zipper collapse',
  group: 'Inputs, Toggles & Micro-Flows',
  blurb: 'A pack-list accordion with a tactile zipper-teeth reveal track. Opening a section animates its grid row from 0fr to 1fr while two interlocking rows of zipper teeth part, the slider pull glides across the track and the contents lift into view; only one compartment stays unzipped at a time. Header buttons carry aria-expanded and aria-controls, and each compartment lists its packed items.',
  hint: 'open a compartment · watch the zipper teeth part as the pull slides across'
};

const SECTIONS = [
  {
    title: 'Main compartment', meta: '8 items · 4.2 kg',
    items: ['Shelter fly', 'Sleeping quilt', 'Inflatable mat', 'Two stove canisters', 'Cook pot + lid', 'Rain shell', 'Repair roll', 'Dry bag 10 L']
  },
  {
    title: 'Front pocket', meta: '4 items · 0.6 kg',
    items: ['Headlamp + spare cells', 'Trail map 04', 'Snack pouch', 'Sunglasses']
  },
  {
    title: 'Lid mesh', meta: '3 items · 0.2 kg',
    items: ['Passport wallet', 'Keys + whistle', 'Lip balm']
  }
];

const secHtml = SECTIONS.map(function (s, i) {
  const items = s.items.map(function (it) { return '<li>' + it + '</li>'; }).join('');
  return '<section class="fx-pzc__sec" data-sec="' + i + '">' +
    '<button class="fx-pzc__head" type="button" aria-expanded="' + (i === 0 ? 'true' : 'false') + '" aria-controls="fx-pzc-panel-' + i + '" data-head="' + i + '">' +
      '<span class="fx-pzc__titlewrap"><span class="fx-pzc__title">' + s.title + '</span><span class="fx-pzc__meta">' + s.meta + '</span></span>' +
      '<span class="fx-pzc__chev" aria-hidden="true"><i></i><i></i></span>' +
    '</button>' +
    '<div class="fx-pzc__zip" data-zip aria-hidden="true">' +
      '<i class="fx-pzc__teeth fx-pzc__teeth--top"></i>' +
      '<i class="fx-pzc__teeth fx-pzc__teeth--bot"></i>' +
      '<span class="fx-pzc__pull"><i></i></span>' +
    '</div>' +
    '<div class="fx-pzc__panel" id="fx-pzc-panel-' + i + '" role="region">' +
      '<div class="fx-pzc__panelinner"><ul class="fx-pzc__list">' + items + '</ul></div>' +
    '</div>' +
  '</section>';
}).join('');

const html = `
<div class="fx-pzc__inner" data-root>
  <div class="fx-pzc__card">
    <div class="fx-pzc__top">
      <div>
        <p class="fx-pzc__kicker">POUCH · PACK LIST</p>
        <h3 class="fx-pzc__heading">Three compartments</h3>
      </div>
      <span class="fx-pzc__read" data-read>OPEN 01 · MAIN COMPARTMENT</span>
    </div>
    <div class="fx-pzc__stack" data-stack>
${secHtml}
    </div>
    <p class="fx-pzc__hint">ZIPPER TEETH PART 4 PX · ONLY ONE COMPARTMENT OPEN AT ONCE</p>
  </div>
</div>
`;

const css = `
.fx-pzc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-pzc,.fx-pzc *,.fx-pzc *::before,.fx-pzc *::after{box-sizing:border-box}
.fx-pzc__inner{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(90% 85% at 50% 34%,#15122A 0%,#08090C 58%,#05060A 100%)}
.fx-pzc__card{display:flex;flex-direction:column;gap:12px;width:min(100%,420px);padding:18px 18px 14px;border-radius:24px;border:1px solid rgba(244,244,241,.14);background:linear-gradient(170deg,rgba(24,21,42,.94),rgba(10,10,16,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 24px 50px rgba(0,0,0,.48)}
.fx-pzc__top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.fx-pzc__kicker{margin:0 0 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.4px;letter-spacing:.16em;color:#A78BFA}
.fx-pzc__heading{margin:0;font-size:21px;font-weight:600;letter-spacing:-.04em;line-height:1.05;color:#F4F4F1}
.fx-pzc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.2px;letter-spacing:.08em;color:#A3E635;font-variant-numeric:tabular-nums;white-space:nowrap;padding-top:3px}
.fx-pzc__stack{display:flex;flex-direction:column;gap:8px}
.fx-pzc__sec{border-radius:16px;border:1px solid rgba(244,244,241,.1);background:rgba(8,9,14,.6);overflow:hidden}
.fx-pzc__head{appearance:none;display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:48px;padding:8px 12px 8px 14px;border:0;background:transparent;color:#F4F4F1;font-family:inherit;text-align:left;cursor:pointer;outline:none;touch-action:manipulation;transition:background .25s}
.fx-pzc__head:focus-visible{outline:2px solid #A3E635;outline-offset:-2px;border-radius:14px}
.fx-pzc__titlewrap{display:flex;flex-direction:column;gap:2px;min-width:0}
.fx-pzc__title{font-size:13.5px;font-weight:600;letter-spacing:-.02em;color:#F4F4F1}
.fx-pzc__meta{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.09em;color:#9BA3B4}
.fx-pzc__chev{position:relative;display:block;width:26px;height:26px;flex:none;border-radius:8px;border:1px solid rgba(244,244,241,.14);background:rgba(244,244,241,.04);transition:transform .42s cubic-bezier(.2,1.3,.35,1),background .25s,border-color .25s}
.fx-pzc__chev i{position:absolute;left:50%;top:50%;width:9px;height:1.5px;margin:-0.75px 0 0 -4.5px;border-radius:2px;background:#C4B5FD}
.fx-pzc__chev i:nth-child(2){transform:rotate(90deg);transition:transform .42s cubic-bezier(.2,1.3,.35,1),opacity .3s}
.fx-pzc__sec.is-open .fx-pzc__chev{transform:rotate(180deg);border-color:rgba(163,230,53,.5);background:rgba(163,230,53,.12)}
.fx-pzc__sec.is-open .fx-pzc__chev i{background:#A3E635}
.fx-pzc__sec.is-open .fx-pzc__chev i:nth-child(2){transform:rotate(0deg);opacity:0}
@media (hover:hover){
  .fx-pzc__head:hover{background:rgba(167,139,250,.1)}
  .fx-pzc__head:hover .fx-pzc__chev{border-color:rgba(167,139,250,.5)}
}
/* zipper track */
.fx-pzc__zip{position:relative;height:14px;margin:0 12px;transition:opacity .3s}
.fx-pzc__teeth{position:absolute;left:0;right:22px;height:5px;display:block;background:repeating-linear-gradient(90deg,#C4B5FD 0 4px,transparent 4px 9px);transition:transform .46s cubic-bezier(.2,1.2,.3,1),opacity .4s}
.fx-pzc__teeth--top{top:0;border-radius:2px 2px 0 0}
.fx-pzc__teeth--bot{top:7px;left:4px;background:repeating-linear-gradient(90deg,transparent 0 3px,#A3E635 3px 7px,transparent 7px 9px);border-radius:0 0 2px 2px}
.fx-pzc__pull{position:absolute;top:-4px;left:2px;width:20px;height:20px;border-radius:7px;border:1px solid rgba(244,244,241,.34);background:linear-gradient(160deg,#EDE9FE,#A78BFA 58%,#6D28D9);box-shadow:0 3px 8px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.55);transition:left .46s cubic-bezier(.2,1.15,.3,1),background .3s,border-color .3s}
.fx-pzc__pull i{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:rgba(18,10,36,.7)}
.fx-pzc__sec.is-open .fx-pzc__teeth--top{transform:translateY(-4px);opacity:.5}
.fx-pzc__sec.is-open .fx-pzc__teeth--bot{transform:translateY(4px);opacity:.5}
.fx-pzc__sec.is-open .fx-pzc__pull{left:calc(100% - 22px);background:linear-gradient(160deg,#F7FEE7,#A3E635 58%,#4D7C0F);border-color:rgba(163,230,53,.7)}
/* collapsible panel using grid rows */
.fx-pzc__panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .46s cubic-bezier(.2,.9,.25,1)}
.fx-pzc__sec.is-open .fx-pzc__panel{grid-template-rows:1fr}
.fx-pzc__panelinner{overflow:hidden;min-height:0;opacity:0;transform:translateY(-5px);transition:opacity .34s ease,transform .42s cubic-bezier(.2,.9,.25,1)}
.fx-pzc__sec.is-open .fx-pzc__panelinner{opacity:1;transform:none;transition-delay:.08s}
.fx-pzc__list{list-style:none;margin:0;padding:4px 14px 12px;display:grid;grid-template-columns:1fr 1fr;gap:5px 12px}
.fx-pzc__list li{position:relative;padding-left:13px;font-size:11.5px;line-height:1.5;color:#BDB8D4}
.fx-pzc__list li::before{content:"";position:absolute;left:0;top:7px;width:5px;height:5px;border-radius:1.5px;background:#A3E635;opacity:.8}
.fx-pzc__hint{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6);text-align:center}
@container (max-width:390px){
  .fx-pzc__inner{padding:8px}
  .fx-pzc__card{padding:14px 12px 11px;border-radius:20px}
  .fx-pzc__heading{font-size:18px}
  .fx-pzc__read,.fx-pzc__hint{display:none}
  .fx-pzc__list{font-size:11px;gap:4px 8px}
}
@media (prefers-reduced-motion:reduce){
  .fx-pzc__panel,.fx-pzc__panelinner,.fx-pzc__teeth,.fx-pzc__pull,.fx-pzc__chev,.fx-pzc__chev i,.fx-pzc__head{transition:none !important}
}
`;

const secTw = SECTIONS.map(function (s, i) {
  const items = s.items.map(function (it) { return '<li>' + it + '</li>'; }).join('');
  return '<section class="fx-pzc__sec overflow-hidden rounded-2xl" data-sec="' + i + '">' +
    '<button class="fx-pzc__head flex min-h-12 w-full cursor-pointer touch-manipulation items-center justify-between gap-2.5 px-3.5 py-2 text-left" type="button" aria-expanded="' + (i === 0 ? 'true' : 'false') + '" aria-controls="fx-pzc-panel-' + i + '" data-head="' + i + '">' +
      '<span class="fx-pzc__titlewrap flex min-w-0 flex-col gap-0.5"><span class="fx-pzc__title text-[13.5px] font-semibold">' + s.title + '</span><span class="fx-pzc__meta font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.09em]">' + s.meta + '</span></span>' +
      '<span class="fx-pzc__chev relative block size-[26px] flex-none rounded-lg" aria-hidden="true"><i></i><i></i></span>' +
    '</button>' +
    '<div class="fx-pzc__zip relative mx-3 h-3.5" data-zip aria-hidden="true">' +
      '<i class="fx-pzc__teeth fx-pzc__teeth--top absolute left-0 right-[22px] top-0 block h-[5px]"></i>' +
      '<i class="fx-pzc__teeth fx-pzc__teeth--bot absolute left-1 right-[22px] top-[7px] block h-[5px]"></i>' +
      '<span class="fx-pzc__pull absolute -top-1 left-0.5 size-5 rounded-[7px]"><i></i></span>' +
    '</div>' +
    '<div class="fx-pzc__panel grid" id="fx-pzc-panel-' + i + '" role="region">' +
      '<div class="fx-pzc__panelinner min-h-0 overflow-hidden"><ul class="fx-pzc__list m-0 grid list-none grid-cols-2 gap-x-3 gap-y-1 px-3.5 pb-3 pt-1">' + items + '</ul></div>' +
    '</div>' +
  '</section>';
}).join('\n      ');

const twHtml = `
<div class="fx-pzc__inner absolute inset-0 flex items-center justify-center overflow-hidden p-4" data-root>
  <div class="fx-pzc__card flex w-[min(100%,420px)] flex-col gap-3 rounded-3xl px-[18px] pb-3.5 pt-[18px]">
    <div class="fx-pzc__top flex items-start justify-between gap-2.5">
      <div>
        <p class="fx-pzc__kicker m-0 mb-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.4px] tracking-[0.16em]">POUCH · PACK LIST</p>
        <h3 class="fx-pzc__heading m-0 text-[21px] font-semibold" data-name>Three compartments</h3>
      </div>
      <span class="fx-pzc__read whitespace-nowrap pt-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.2px] tracking-[0.08em]" data-read>OPEN 01 · MAIN COMPARTMENT</span>
    </div>
    <div class="fx-pzc__stack flex flex-col gap-2" data-stack>
      ${secTw}
    </div>
    <p class="fx-pzc__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">ZIPPER TEETH PART 4 PX · ONLY ONE COMPARTMENT OPEN AT ONCE</p>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const readEl = root.querySelector('[data-read]');
  const sections = Array.from(root.querySelectorAll('[data-sec]'));
  const TITLES = sections.map(function (sec) { return (sec.querySelector('.fx-pzc__title') || { textContent: '' }).textContent; });
  let openIdx = 0;

  function paint() {
    sections.forEach(function (sec, i) {
      const on = i === openIdx;
      sec.classList.toggle('is-open', on);
      const head = sec.querySelector('[data-head]');
      head.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    const title = TITLES[openIdx];
    readEl.textContent = title ? 'OPEN 0' + (openIdx + 1) + ' · ' + title.toUpperCase() : 'ALL ZIPPED';
  }

  function toggle(i) {
    openIdx = openIdx === i ? -1 : i;
    paint();
  }

  const handlers = sections.map(function (sec, i) {
    const head = sec.querySelector('[data-head]');
    const fn = function () { toggle(i); };
    head.addEventListener('click', fn);
    return { head: head, fn: fn };
  });

  paint();

  return function () {
    handlers.forEach(function (h) { h.head.removeEventListener('click', h.fn); });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pzc',
  componentName: 'PouchZipperCollapse'
});

export const mount = component.mount;
export const code = component.code;
export default component;

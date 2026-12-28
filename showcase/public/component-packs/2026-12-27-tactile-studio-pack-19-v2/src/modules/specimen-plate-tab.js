import { define } from '../_kit.js';

/* 07 — Specimen plate tab
   A herbarium sheet index with four pressed tab dividers. Each tab sits half
   tucked behind the next plate; choosing one presses it down into the stack
   and swaps the plate — fern, oak, moth, umbel — with the caption, sheet number
   and pressing date. Arrow keys walk the tabs like a real ledger. */

export const meta = {
  slug: 'specimen-plate-tab',
  name: 'Specimen plate tab',
  group: 'Analog Print, Fabric & Lab Controls',
  use: 'Reference / documentation tabs',
  pairing: 'Switch between specimen sheets, asset versions or product dossiers with a pressed tab stack that swaps the full plate and caption.',
  blurb: 'A herbarium sheet index with four pressed tab dividers. Choosing a tab presses it into the stack and swaps the specimen plate — fern, oak, moth or umbel — while the sheet number, binomial and pressing date ink in on the caption.',
  hint: 'press a tab divider · or arrow through the ledger',
  keyboard: 'Arrow keys move to next / previous tab; Home / End select first / last; selection follows focus (tablist pattern).',
  recipe: 'TABS at the top of setup() drives tabs, readout and caption. Replace the tab buttons and the four <g> plates in the markup; the panel aria-labelledby follows the active tab.'
};

const TABS = [
  { no: 'Pl. 01', tab: 'Fern', name: 'Dryopteris filix-mas', meta: 'Male fern · frond 42 cm · pressed 1908' },
  { no: 'Pl. 02', tab: 'Oak', name: 'Quercus robur', meta: 'Pedunculate oak · leaf 11 cm · pressed 1911' },
  { no: 'Pl. 03', tab: 'Moth', name: 'Saturnia pavonia', meta: 'Emperor moth · wingspan 64 mm · 1924' },
  { no: 'Pl. 04', tab: 'Umbel', name: 'Daucus carota', meta: 'Wild carrot · umbel 9 cm · pressed 1930' }
];

const FERN = (function () {
  var s = '';
  var i;
  for (i = 0; i < 10; i += 1) {
    var y = 168 - i * 13;
    var w = Math.round(56 * (1 - i / 11) + 7);
    s += '<path d="M150 ' + y + ' C ' + (150 - w * 0.45) + ' ' + (y - 5) + ', ' + (150 - w) + ' ' + (y - 11) + ', ' + (150 - w) + ' ' + (y - 18) + '"/>';
    s += '<path d="M150 ' + y + ' C ' + (150 + w * 0.45) + ' ' + (y - 5) + ', ' + (150 + w) + ' ' + (y - 11) + ', ' + (150 + w) + ' ' + (y - 18) + '"/>';
  }
  return s;
})();

const UMBEL = (function () {
  var s = '';
  var i;
  for (i = 0; i < 9; i += 1) {
    var a = (-72 + i * 18) * Math.PI / 180;
    var x = (150 + Math.sin(a) * 74).toFixed(1);
    var y = (186 - Math.cos(a) * 74).toFixed(1);
    s += '<path d="M150 186 Q ' + (150 + Math.sin(a) * 30).toFixed(1) + ' 140 ' + x + ' ' + y + '"/>';
    s += '<circle cx="' + x + '" cy="' + y + '" r="5.5"/>';
  }
  return s;
})();

const ART = (
  '<svg class="fx-tsst__art" viewBox="0 0 300 190" aria-hidden="true">' +
  '<g class="fx-tsst__g" data-g="0" fill="none" stroke="currentColor" stroke-linecap="round">' +
  '<path class="fx-tsst__stem" d="M150 182 C 148 124, 150 66, 155 14"/>' + FERN +
  '</g>' +
  '<g class="fx-tsst__g" data-g="1" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
  '<path d="M150 180 C 148 150, 150 132, 152 118" stroke-width="2.4"/>' +
  '<path d="M152 16 C 128 30, 118 50, 126 66 C 104 68, 96 86, 108 100 C 86 108, 84 130, 104 140 C 86 152, 92 172, 118 172 C 136 172, 152 160, 152 140 C 156 108, 158 62, 152 16 Z" stroke-width="2"/>' +
  '<path d="M152 24 V164 M152 58 L124 46 M152 76 L114 70 M152 100 L106 100 M152 126 L104 128 M152 148 L116 154" stroke-width="1.2"/>' +
  '</g>' +
  '<g class="fx-tsst__g" data-g="2" fill="none" stroke="currentColor" stroke-linecap="round">' +
  '<path d="M146 52 C 108 26, 58 30, 44 58 C 34 80, 58 102, 96 108 C 122 112, 140 102, 148 94 Z" stroke-width="2"/>' +
  '<path d="M154 52 C 192 26, 242 30, 256 58 C 266 80, 242 102, 204 108 C 178 112, 160 102, 152 94 Z" stroke-width="2"/>' +
  '<path d="M144 100 C 118 112, 100 138, 108 156 C 116 170, 138 158, 146 132 Z" stroke-width="1.8"/>' +
  '<path d="M156 100 C 182 112, 200 138, 192 156 C 184 170, 162 158, 154 132 Z" stroke-width="1.8"/>' +
  '<path d="M150 48 C 148 80, 148 118, 150 156" stroke-width="7"/>' +
  '<circle cx="150" cy="42" r="7" fill="currentColor" stroke="none"/>' +
  '<path d="M147 36 C 138 20, 126 12, 114 8 M153 36 C 162 20, 174 12, 186 8" stroke-width="1.6"/>' +
  '<circle cx="76" cy="62" r="7" stroke-width="1.4"/><circle cx="224" cy="62" r="7" stroke-width="1.4"/>' +
  '<path d="M60 56 L92 70 M240 56 L208 70" stroke-width="1.2"/>' +
  '</g>' +
  '<g class="fx-tsst__g" data-g="3" fill="none" stroke="currentColor" stroke-linecap="round">' +
  UMBEL +
  '<path d="M110 178 C 132 160, 168 160, 190 178" stroke-width="1.6"/>' +
  '<path d="M42 90 h20 M238 90 h20 M40 96 h14 M246 96 h14" stroke-width="1.2" opacity=".7"/>' +
  '</g>' +
  '</svg>'
);

const tabHtml = TABS.map(function (t, i) {
  return '<button class="fx-tsst__tab" type="button" role="tab" id="fx-tsst-t' + i + '" aria-selected="' + (i === 0 ? 'true' : 'false') + '" aria-controls="fx-tsst-panel" data-tab="' + i + '" tabindex="' + (i === 0 ? '0' : '-1') + '"><span>' + t.no + '</span><b>' + t.tab + '</b></button>';
}).join('\n    ');

const html = `
<div class="fx-tsst__inner" data-root>
  <div class="fx-tsst__top">
    <p class="fx-tsst__read" data-read aria-live="polite">Sheet 01 / 04 · Dryopteris filix-mas</p>
    <span class="fx-tsst__tag">Herbarium · box 12</span>
  </div>
  <div class="fx-tsst__tabs" role="tablist" aria-label="Specimen plates">
    ${tabHtml}
  </div>
  <div class="fx-tsst__plate" id="fx-tsst-panel" role="tabpanel" aria-labelledby="fx-tsst-t0" data-plate data-active="0">
    <span class="fx-tsst__tape fx-tsst__tape--l" aria-hidden="true"></span>
    <span class="fx-tsst__tape fx-tsst__tape--r" aria-hidden="true"></span>
    ${ART}
    <div class="fx-tsst__label">
      <span class="fx-tsst__no" data-no>PL. 01</span>
      <b class="fx-tsst__name" data-name>Dryopteris filix-mas</b>
      <em class="fx-tsst__meta" data-meta>Male fern · frond 42 cm · pressed 1908</em>
    </div>
  </div>
</div>
`;

const css = `
.fx-tsst{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsst,.fx-tsst *,.fx-tsst *::before,.fx-tsst *::after{box-sizing:border-box}
.fx-tsst__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:14px 16px 13px;background:radial-gradient(86% 80% at 50% 36%,#1C232A 0%,#13171C 60%,#0C0F13 100%)}
.fx-tsst__top{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-tsst__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-tsst__tag{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;color:rgba(196,207,216,.54);white-space:nowrap}
.fx-tsst__tabs{display:flex;align-items:flex-end;gap:5px;padding-left:10px;margin-bottom:-1px;position:relative;z-index:3}
.fx-tsst__tab{appearance:none;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;min-height:48px;padding:5px 11px 7px;border:1px solid rgba(30,40,38,.22);border-bottom-color:transparent;border-radius:8px 8px 0 0;background:linear-gradient(180deg,#D4D1C5,#BCB9AC);color:#2A332F;font-family:inherit;cursor:pointer;touch-action:manipulation;outline:none;transform-origin:50% 100%;transition:background .24s,color .24s,transform .3s cubic-bezier(.2,1.5,.4,1),box-shadow .24s}
.fx-tsst__tab span{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:#5C625A}
.fx-tsst__tab b{font-size:11px;font-weight:700;letter-spacing:-.01em;white-space:nowrap}
.fx-tsst__tab:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px;z-index:4}
.fx-tsst__tab:active{transform:translateY(1px) scale(.97)}
.fx-tsst__tab[aria-selected="true"]{background:linear-gradient(180deg,#ECEAE1,#E2E0D6);transform:translateY(2px);box-shadow:inset 0 2px 3px rgba(0,0,0,.14),0 -1px 0 rgba(255,255,255,.4)}
.fx-tsst__tab[aria-selected="true"] span{color:#8A5A22}
@media (hover:hover){
  .fx-tsst__tab:hover{transform:translateY(-2px);background:linear-gradient(180deg,#DDDBD0,#C9C7BB)}
  .fx-tsst__tab[aria-selected="true"]:hover{transform:translateY(2px);background:linear-gradient(180deg,#ECEAE1,#E2E0D6)}
}
.fx-tsst__plate{position:relative;flex:1;min-height:0;border-radius:4px 12px 12px 12px;border:1px solid rgba(30,40,38,.24);background:linear-gradient(168deg,#ECEAE1 0%,#DFDDD2 100%);color:#1E2A28;overflow:hidden;box-shadow:0 20px 36px rgba(0,0,0,.46),inset 0 0 0 1px rgba(255,255,255,.36),inset 0 0 60px rgba(60,50,30,.08)}
.fx-tsst__plate::before{content:"";position:absolute;inset:10px;border:1px solid rgba(30,40,38,.16);border-radius:2px;pointer-events:none}
.fx-tsst__tape{position:absolute;top:-6px;width:52px;height:18px;background:linear-gradient(180deg,rgba(214,180,120,.72),rgba(190,150,90,.62));box-shadow:0 2px 4px rgba(0,0,0,.2);z-index:2}
.fx-tsst__tape--l{left:20px;transform:rotate(-8deg)}
.fx-tsst__tape--r{right:20px;transform:rotate(7deg)}
.fx-tsst__art{position:absolute;left:0;right:0;top:2px;width:100%;height:76%;display:block}
.fx-tsst__g{opacity:0;transform:scale(.94) translateY(8px);transform-origin:150px 110px;transition:opacity .32s ease-out,transform .46s cubic-bezier(.2,1.3,.35,1)}
.fx-tsst__plate[data-active="0"] [data-g="0"],.fx-tsst__plate[data-active="1"] [data-g="1"],.fx-tsst__plate[data-active="2"] [data-g="2"],.fx-tsst__plate[data-active="3"] [data-g="3"]{opacity:1;transform:none}
.fx-tsst__gs{stroke-width:1.3}
.fx-tsst__label{position:absolute;left:14px;right:14px;bottom:10px;display:grid;grid-template-columns:auto 1fr;grid-template-areas:"no name" "no meta";column-gap:10px;align-items:center;padding-top:8px;border-top:1px solid rgba(30,40,38,.22)}
.fx-tsst__no{grid-area:no;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;font-weight:700;letter-spacing:.1em;color:#8A5A22;border:1px solid rgba(138,90,34,.44);padding:3px 5px;border-radius:4px;font-variant-numeric:tabular-nums}
.fx-tsst__name{grid-area:name;font-family:Georgia,'Times New Roman',serif;font-size:15px;font-weight:700;font-style:italic;letter-spacing:-.01em;line-height:1.1;color:#1B2622}
.fx-tsst__meta{grid-area:meta;font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.04em;color:#4E5B56;font-variant-numeric:tabular-nums}
@container (max-width:390px){
  .fx-tsst__inner{padding:10px;gap:6px}
  .fx-tsst__read{font-size:7.5px}
  .fx-tsst__tag{display:none}
  .fx-tsst__tabs{gap:4px;padding-left:4px}
  .fx-tsst__tab{padding:4px 7px 6px;min-height:46px}
  .fx-tsst__tab span{font-size:5.5px}
  .fx-tsst__tab b{font-size:9.5px}
  .fx-tsst__name{font-size:13px}
  .fx-tsst__meta{font-size:6.5px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsst__tab,.fx-tsst__g{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tsst__inner absolute inset-0 flex flex-col gap-2 px-4 pb-3 pt-3.5" data-root>
  <div class="fx-tsst__top flex items-baseline justify-between gap-2.5">
    <p class="fx-tsst__read m-0 truncate font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Sheet 01 / 04 · Dryopteris filix-mas</p>
    <span class="fx-tsst__tag font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.12em]">Herbarium · box 12</span>
  </div>
  <div class="fx-tsst__tabs relative z-[3] -mb-px flex items-end gap-[5px] pl-2.5" role="tablist" aria-label="Specimen plates">
    ${tabHtml}
  </div>
  <div class="fx-tsst__plate relative min-h-0 flex-1 overflow-hidden rounded-b-xl rounded-tr-xl" id="fx-tsst-panel" role="tabpanel" aria-labelledby="fx-tsst-t0" data-plate data-active="0">
    <span class="fx-tsst__tape fx-tsst__tape--l absolute" aria-hidden="true"></span>
    <span class="fx-tsst__tape fx-tsst__tape--r absolute" aria-hidden="true"></span>
    ${ART}
    <div class="fx-tsst__label absolute bottom-2.5 left-3.5 right-3.5 grid grid-cols-[auto_1fr] items-center gap-x-2.5">
      <span class="fx-tsst__no font-[Commit_Mono,ui-monospace,monospace] text-[8px] font-bold tracking-[0.1em]" data-no>PL. 01</span>
      <b class="fx-tsst__name font-serif text-[15px] font-bold italic leading-none" data-name>Dryopteris filix-mas</b>
      <em class="fx-tsst__meta font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] not-italic tracking-[0.04em]" data-meta>Male fern · frond 42 cm · pressed 1908</em>
    </div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
const TABS = [
    { no: 'Pl. 01', tab: 'Fern', name: 'Dryopteris filix-mas', meta: 'Male fern · frond 42 cm · pressed 1908' },
    { no: 'Pl. 02', tab: 'Oak', name: 'Quercus robur', meta: 'Pedunculate oak · leaf 11 cm · pressed 1911' },
    { no: 'Pl. 03', tab: 'Moth', name: 'Saturnia pavonia', meta: 'Emperor moth · wingspan 64 mm · 1924' },
    { no: 'Pl. 04', tab: 'Umbel', name: 'Daucus carota', meta: 'Wild carrot · umbel 9 cm · pressed 1930' }
  ];

  const tabs = Array.from(root.querySelectorAll('[data-tab]'));
  const plate = root.querySelector('[data-plate]');
  const readEl = root.querySelector('[data-read]');
  const noEl = root.querySelector('[data-no]');
  const nameEl = root.querySelector('[data-name]');
  const metaEl = root.querySelector('[data-meta]');
  let active = 0;

  function select(i, focus) {
    active = Math.max(0, Math.min(TABS.length - 1, i));
    const t = TABS[active];
    tabs.forEach(function (tab, k) {
      const on = k === active;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.setAttribute('tabindex', on ? '0' : '-1');
      if (on && focus) tab.focus();
    });
    plate.setAttribute('data-active', String(active));
    plate.setAttribute('aria-labelledby', 'fx-tsst-t' + active);
    noEl.textContent = t.no;
    nameEl.textContent = t.name;
    metaEl.textContent = t.meta;
    readEl.textContent = 'Sheet 0' + (active + 1) + ' / 04 · ' + t.name;
    root.setAttribute('data-plate', String(active));
  }
  function onClick(e) { select(Number(e.currentTarget.dataset.tab), false); }
  function onKey(e) {
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (active + 1) % TABS.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (active + TABS.length - 1) % TABS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = TABS.length - 1;
    if (next >= 0) { e.preventDefault(); select(next, true); }
  }
  tabs.forEach(function (tab) {
    tab.addEventListener('click', onClick);
    tab.addEventListener('keydown', onKey);
  });
  select(0, false);

  return function () {
    tabs.forEach(function (tab) {
      tab.removeEventListener('click', onClick);
      tab.removeEventListener('keydown', onKey);
    });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsst',
  componentName: 'SpecimenPlateTab'
});

export const mount = component.mount;
export const code = component.code;
export default component;

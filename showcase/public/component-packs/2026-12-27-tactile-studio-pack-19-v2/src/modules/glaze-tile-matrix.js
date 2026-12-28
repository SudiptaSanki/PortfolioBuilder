import { define } from '../_kit.js';

/* 11 — Glaze tile matrix
   A 4 × 3 tray of fired ceramic test tiles with a brass cursor that slides
   between them. Click a tile or move with the arrow keys; the cursor eases to
   the new tile, the big swatch cross-cuts to that glaze and the name, formula
   and cone temperature update. */

export const meta = {
  slug: 'glaze-tile-matrix',
  name: 'Glaze tile matrix',
  group: 'Analog Print, Fabric & Lab Controls',
  use: 'Colour palette / material picker',
  pairing: 'A 4 × 3 matrix of glaze, finish or colour swatches with a sliding cursor and a live detail panel for name, formula and temperature.',
  blurb: 'A 4 × 3 tray of fired ceramic test tiles with a brass cursor that slides between them. Click a tile or walk with the arrow keys — the cursor eases across, the large swatch re-glazes and the name, oxide formula and cone temperature update.',
  hint: 'click a tile · or arrow around the 4 × 3 tray',
  keyboard: 'Arrow keys move left / right ±1 and up / down ±4 in the 4-column grid; Home / End jump to first / last; focus follows selection.',
  recipe: 'GLAZES in setup() holds the 12 entries; add a .gN background in CSS for each. Root[data-sel] carries the active index and the cursor re-measures with ResizeObserver.'
};

const GLAZES = [
  { name: 'Celadon', formula: 'CaO 14% · Fe₂O₃ 1%', temp: 'Cone 10 · 1290 °C' },
  { name: 'Shino', formula: 'Feldspar 60% · Fe₂O₃ 2%', temp: 'Cone 10 · 1290 °C' },
  { name: 'Tenmoku', formula: 'Fe₂O₃ 8% · CaO 12%', temp: 'Cone 9 · 1280 °C' },
  { name: 'Jun', formula: 'P₂O₅ 1% · Fe₂O₃ 2%', temp: 'Cone 9 · 1280 °C' },
  { name: 'Copper Red', formula: 'CuO 1% · Fe₂O₃ 1%', temp: 'Cone 10 · 1300 °C' },
  { name: 'Ash', formula: 'Wood ash 30% · Fe₂O₃ 3%', temp: 'Cone 11 · 1310 °C' },
  { name: 'Cobalt', formula: 'CoO 2% · CaO 8%', temp: 'Cone 10 · 1290 °C' },
  { name: 'Oribe', formula: 'CuO 3% · CaO 10%', temp: 'Cone 9 · 1270 °C' },
  { name: 'Chun', formula: 'P₂O₅ 2% · K₂O 5%', temp: 'Cone 9 · 1280 °C' },
  { name: 'Iron Satin', formula: 'Fe₂O₃ 10% · K₂O 6%', temp: 'Cone 8 · 1260 °C' },
  { name: 'Raspberry', formula: 'CoO 1% · MnO₂ 6%', temp: 'Cone 9 · 1280 °C' },
  { name: 'Bone', formula: 'Bone ash 8% · Kaolin 25%', temp: 'Cone 10 · 1290 °C' }
];

const tileHtml = GLAZES.map(function (g, i) {
  return '<button class="fx-tsgt__tile" type="button" data-tile="' + i + '" aria-pressed="' + (i === 2 ? 'true' : 'false') + '" tabindex="' + (i === 2 ? '0' : '-1') + '" aria-label="' + g.name + ' glaze tile"><i class="fx-tsgt__glaze g' + i + '" aria-hidden="true"></i></button>';
}).join('\n      ');

const html = `
<div class="fx-tsgt__inner" data-root>
  <div class="fx-tsgt__top">
    <p class="fx-tsgt__read" data-read aria-live="polite">Tile 03 · Tenmoku · 1280 °C</p>
    <span class="fx-tsgt__tag">Test kiln · cone 8–11</span>
  </div>
  <div class="fx-tsgt__body">
    <div class="fx-tsgt__grid" data-grid role="group" aria-label="Glaze test tiles">
      ${tileHtml}
      <span class="fx-tsgt__cursor" data-cursor aria-hidden="true"><i></i><i></i><i></i><i></i></span>
    </div>
    <div class="fx-tsgt__detail">
      <div class="fx-tsgt__swatch"><i class="fx-tsgt__glaze g2" data-swatch aria-hidden="true"></i><span class="fx-tsgt__sheen" aria-hidden="true"></span></div>
      <b class="fx-tsgt__name" data-name>Tenmoku</b>
      <em class="fx-tsgt__formula" data-formula>Fe₂O₃ 8% · CaO 12%</em>
      <span class="fx-tsgt__temp" data-temp>Cone 9 · 1280 °C</span>
    </div>
  </div>
</div>
`;

const css = `
.fx-tsgt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsgt,.fx-tsgt *,.fx-tsgt *::before,.fx-tsgt *::after{box-sizing:border-box}
.fx-tsgt__inner{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:14px 16px;background:radial-gradient(86% 80% at 50% 36%,#1D242B 0%,#13171C 60%,#0B0E12 100%)}
.fx-tsgt__top{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:0 2px}
.fx-tsgt__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tsgt__tag{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;color:rgba(196,207,216,.54);white-space:nowrap}
.fx-tsgt__body{display:flex;align-items:center;justify-content:center;gap:20px;min-height:0}
.fx-tsgt__grid{position:relative;display:grid;grid-template-columns:repeat(4,56px);grid-auto-rows:56px;gap:8px;flex:none}
.fx-tsgt__tile{appearance:none;position:relative;padding:0;border:0;border-radius:9px;background:transparent;cursor:pointer;outline:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .28s cubic-bezier(.2,1.5,.4,1),filter .24s}
.fx-tsgt__tile:focus-visible{outline:2px solid #2DD4BF;outline-offset:3px;z-index:1}
.fx-tsgt__tile:active{transform:scale(.93)}
@media (hover:hover){.fx-tsgt__tile:hover{transform:translateY(-2px);filter:brightness(1.12)}}
.fx-tsgt__glaze{position:absolute;inset:0;border-radius:9px;display:block;box-shadow:inset 0 1px 0 rgba(255,255,255,.42),inset 0 -6px 8px rgba(0,0,0,.34),0 6px 10px rgba(0,0,0,.4)}
.fx-tsgt__glaze::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(122deg,rgba(255,255,255,.3) 0%,rgba(255,255,255,.04) 30%,transparent 52%)}
.g0{background:radial-gradient(circle at 34% 28%,#E9F2DC 0%,#B7D2B0 40%,#7FA58C 100%)}
.g1{background:radial-gradient(circle at 36% 30%,#F4D9BC 0%,#E0A077 46%,#B5603A 100%)}
.g2{background:radial-gradient(circle at 34% 26%,#C98A4A 0%,#6B3A20 34%,#2B1A14 72%,#120C0A 100%)}
.g3{background:radial-gradient(circle at 36% 28%,#D9E6F2 0%,#8FB4D8 34%,#5C86C0 66%,#3A5B96 100%)}
.g4{background:radial-gradient(circle at 34% 28%,#E8A0A0 0%,#B54A4A 40%,#7A1E22 100%)}
.g5{background:radial-gradient(circle at 36% 30%,#C9B58E 0%,#8A7A4E 42%,#4F5A34 100%)}
.g6{background:radial-gradient(circle at 34% 28%,#B8C6F0 0%,#4A5BC0 44%,#1E2870 100%)}
.g7{background:radial-gradient(circle at 36% 28%,#BFEAD9 0%,#4FB89A 42%,#1F7A66 100%)}
.g8{background:radial-gradient(circle at 34% 28%,#E6EEF6 0%,#A7C4DC 40%,#6A8FB4 100%)}
.g9{background:radial-gradient(circle at 36% 30%,#9E8A6A 0%,#5A4A34 46%,#2A2118 100%)}
.g10{background:radial-gradient(circle at 34% 28%,#E8A6B8 0%,#C2507A 42%,#7C2A4E 100%)}
.g11{background:radial-gradient(circle at 36% 30%,#F4F0E4 0%,#D8CFB8 44%,#A79A7E 100%)}
.fx-tsgt__cursor{position:absolute;left:0;top:0;border:2px solid #F4A261;border-radius:11px;pointer-events:none;z-index:2;box-shadow:0 0 0 3px rgba(244,162,97,.18),0 10px 18px rgba(0,0,0,.4);transition:transform .36s cubic-bezier(.2,1.35,.3,1),width .36s cubic-bezier(.2,1.35,.3,1),height .36s cubic-bezier(.2,1.35,.3,1);will-change:transform,width,height}
.fx-tsgt__cursor.is-pulse{animation:fx-tsgt-pulse .34s ease-out}
@keyframes fx-tsgt-pulse{0%{box-shadow:0 0 0 0 rgba(244,162,97,.55),0 10px 18px rgba(0,0,0,.4)}100%{box-shadow:0 0 0 12px rgba(244,162,97,0),0 10px 18px rgba(0,0,0,.4)}}
.fx-tsgt__cursor i{position:absolute;width:8px;height:8px;border:2px solid #FFF1DF}
.fx-tsgt__cursor i:nth-child(1){left:-5px;top:-5px;border-right:0;border-bottom:0}
.fx-tsgt__cursor i:nth-child(2){right:-5px;top:-5px;border-left:0;border-bottom:0}
.fx-tsgt__cursor i:nth-child(3){left:-5px;bottom:-5px;border-right:0;border-top:0}
.fx-tsgt__cursor i:nth-child(4){right:-5px;bottom:-5px;border-left:0;border-top:0}
.fx-tsgt__detail{display:flex;flex-direction:column;gap:4px;width:164px;flex:none}
.fx-tsgt__swatch{position:relative;width:118px;height:118px;border-radius:18px;margin-bottom:6px;box-shadow:0 18px 30px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.4)}
.fx-tsgt__swatch .fx-tsgt__glaze{position:absolute;inset:0;border-radius:18px;box-shadow:inset 0 2px 0 rgba(255,255,255,.42),inset 0 -10px 16px rgba(0,0,0,.36)}
.fx-tsgt__sheen{position:absolute;inset:0;border-radius:18px;background:linear-gradient(128deg,rgba(255,255,255,.34) 0%,rgba(255,255,255,.05) 32%,transparent 54%);pointer-events:none}
.fx-tsgt__name{font-size:15px;font-weight:700;letter-spacing:-.02em;color:#E6EDF3;line-height:1.1}
.fx-tsgt__formula{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.04em;color:#2DD4BF;font-variant-numeric:tabular-nums}
.fx-tsgt__temp{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.06em;color:rgba(196,207,216,.66);font-variant-numeric:tabular-nums}
@container (max-width:470px){
  .fx-tsgt__inner{padding:10px;gap:7px}
  .fx-tsgt__read{font-size:7.5px}
  .fx-tsgt__tag{display:none}
  .fx-tsgt__body{gap:12px}
  .fx-tsgt__grid{grid-template-columns:repeat(4,46px);grid-auto-rows:46px;gap:6px}
  .fx-tsgt__detail{width:104px}
  .fx-tsgt__swatch{width:84px;height:84px;border-radius:14px}
  .fx-tsgt__name{font-size:12px}
  .fx-tsgt__formula{font-size:6.5px}
  .fx-tsgt__temp{font-size:6px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsgt__tile,.fx-tsgt__cursor{transition:none !important}
  .fx-tsgt__cursor.is-pulse{animation:none}
}
`;

const twHtml = `
<div class="fx-tsgt__inner absolute inset-0 flex flex-col justify-center gap-2.5 px-4 py-3.5" data-root>
  <div class="fx-tsgt__top flex items-baseline justify-between gap-2.5 px-0.5">
    <p class="fx-tsgt__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Tile 03 · Tenmoku · 1280 °C</p>
    <span class="fx-tsgt__tag font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.12em]">Test kiln · cone 8–11</span>
  </div>
  <div class="fx-tsgt__body flex min-h-0 items-center justify-center gap-5">
    <div class="fx-tsgt__grid relative grid flex-none grid-cols-4 gap-2" data-grid role="group" aria-label="Glaze test tiles">
      ${tileHtml}
      <span class="fx-tsgt__cursor pointer-events-none absolute" data-cursor aria-hidden="true"><i></i><i></i><i></i><i></i></span>
    </div>
    <div class="fx-tsgt__detail flex w-[164px] flex-none flex-col gap-1">
      <div class="fx-tsgt__swatch relative mb-1.5 size-[118px] rounded-[18px]"><i class="fx-tsgt__glaze g2" data-swatch aria-hidden="true"></i><span class="fx-tsgt__sheen absolute inset-0 rounded-[18px]" aria-hidden="true"></span></div>
      <b class="fx-tsgt__name text-[15px] font-bold leading-none" data-name>Tenmoku</b>
      <em class="fx-tsgt__formula font-[Commit_Mono,ui-monospace,monospace] text-[8px] not-italic tracking-[0.04em]" data-formula>Fe₂O₃ 8% · CaO 12%</em>
      <span class="fx-tsgt__temp font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.06em]" data-temp>Cone 9 · 1280 °C</span>
    </div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
const GLAZES = [
    { name: 'Celadon', formula: 'CaO 14% · Fe₂O₃ 1%', temp: 'Cone 10 · 1290 °C' },
    { name: 'Shino', formula: 'Feldspar 60% · Fe₂O₃ 2%', temp: 'Cone 10 · 1290 °C' },
    { name: 'Tenmoku', formula: 'Fe₂O₃ 8% · CaO 12%', temp: 'Cone 9 · 1280 °C' },
    { name: 'Jun', formula: 'P₂O₅ 1% · Fe₂O₃ 2%', temp: 'Cone 9 · 1280 °C' },
    { name: 'Copper Red', formula: 'CuO 1% · Fe₂O₃ 1%', temp: 'Cone 10 · 1300 °C' },
    { name: 'Ash', formula: 'Wood ash 30% · Fe₂O₃ 3%', temp: 'Cone 11 · 1310 °C' },
    { name: 'Cobalt', formula: 'CoO 2% · CaO 8%', temp: 'Cone 10 · 1290 °C' },
    { name: 'Oribe', formula: 'CuO 3% · CaO 10%', temp: 'Cone 9 · 1270 °C' },
    { name: 'Chun', formula: 'P₂O₅ 2% · K₂O 5%', temp: 'Cone 9 · 1280 °C' },
    { name: 'Iron Satin', formula: 'Fe₂O₃ 10% · K₂O 6%', temp: 'Cone 8 · 1260 °C' },
    { name: 'Raspberry', formula: 'CoO 1% · MnO₂ 6%', temp: 'Cone 9 · 1280 °C' },
    { name: 'Bone', formula: 'Bone ash 8% · Kaolin 25%', temp: 'Cone 10 · 1290 °C' }
  ];

  const grid = root.querySelector('[data-grid]');
  const cursor = root.querySelector('[data-cursor]');
  const tiles = Array.from(root.querySelectorAll('[data-tile]'));
  const swatch = root.querySelector('[data-swatch]');
  const nameEl = root.querySelector('[data-name]');
  const formulaEl = root.querySelector('[data-formula]');
  const tempEl = root.querySelector('[data-temp]');
  const readEl = root.querySelector('[data-read]');
  let sel = 2;
  let pulseTimer = 0;

  function placeCursor() {
    const tile = tiles[sel];
    if (!tile) return;
    const pad = 3;
    cursor.style.width = (tile.offsetWidth + pad * 2) + 'px';
    cursor.style.height = (tile.offsetHeight + pad * 2) + 'px';
    cursor.style.transform = 'translate(' + (tile.offsetLeft - pad) + 'px,' + (tile.offsetTop - pad) + 'px)';
  }
  function select(i, focus) {
    sel = Math.max(0, Math.min(GLAZES.length - 1, i));
    const g = GLAZES[sel];
    tiles.forEach(function (t, k) {
      t.setAttribute('aria-pressed', k === sel ? 'true' : 'false');
      t.setAttribute('tabindex', k === sel ? '0' : '-1');
      if (k === sel && focus) t.focus();
    });
    swatch.className = 'fx-tsgt__glaze g' + sel;
    nameEl.textContent = g.name;
    formulaEl.textContent = g.formula;
    tempEl.textContent = g.temp;
    const pad2 = (sel + 1 < 10 ? '0' : '') + (sel + 1);
    readEl.textContent = 'Tile ' + pad2 + ' · ' + g.name + ' · ' + g.temp.replace('Cone ', 'Cone ').split(' · ')[1];
    root.setAttribute('data-sel', String(sel));
    placeCursor();
    cursor.classList.remove('is-pulse');
    void cursor.offsetWidth;
    cursor.classList.add('is-pulse');
    if (pulseTimer) window.clearTimeout(pulseTimer);
    pulseTimer = window.setTimeout(function () { cursor.classList.remove('is-pulse'); }, 380);
  }
  function onClick(e) { select(Number(e.currentTarget.dataset.tile), false); }
  function onKey(e) {
    let next = sel;
    if (e.key === 'ArrowRight') next = Math.min(GLAZES.length - 1, sel + 1);
    else if (e.key === 'ArrowLeft') next = Math.max(0, sel - 1);
    else if (e.key === 'ArrowDown') next = Math.min(GLAZES.length - 1, sel + 4);
    else if (e.key === 'ArrowUp') next = Math.max(0, sel - 4);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = GLAZES.length - 1;
    else return;
    e.preventDefault();
    select(next, true);
  }

  tiles.forEach(function (t) {
    t.addEventListener('click', onClick);
    t.addEventListener('keydown', onKey);
  });
  select(2, false);

  let ro = null;
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(placeCursor);
    ro.observe(grid);
  } else {
    window.addEventListener('resize', placeCursor);
  }

  return function () {
    if (pulseTimer) window.clearTimeout(pulseTimer);
    tiles.forEach(function (t) {
      t.removeEventListener('click', onClick);
      t.removeEventListener('keydown', onKey);
    });
    if (ro) ro.disconnect(); else window.removeEventListener('resize', placeCursor);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsgt',
  componentName: 'GlazeTileMatrix'
});

export const mount = component.mount;
export const code = component.code;
export default component;

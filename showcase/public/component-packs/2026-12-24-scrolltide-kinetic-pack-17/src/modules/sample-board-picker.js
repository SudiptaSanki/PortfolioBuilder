import { define } from '../_kit.js';

/* 20 — Sample board picker
   A tactile material picker with five CSS-textured swatches — Brushed
   Steel, Linen, Slate, Oak and Glass — in a radiogroup with roving tabindex
   and arrow-key support. The selected swatch lifts on a ring of signal lime,
   shows a check pip and updates the sample card beneath with its code,
   finish and note. */

export const meta = {
  slug: 'sample-board-picker',
  name: 'Sample board picker',
  group: 'Inputs, Toggles & Micro-Flows',
  blurb: 'Five-swatch tactile material picker — Brushed Steel, Linen, Slate, Oak and Glass — built as a keyboard-complete radiogroup. Each swatch is a pure CSS texture (hairline metal grain, woven linen crosshatch, split slate, oak stripes, translucent glass); the selected swatch lifts on a signal-lime ring with a check pip and the sample card beneath swaps its code, finish and note.',
  hint: 'pick a swatch · use arrow keys to move across the board'
};

const MATERIALS = [
  { id: 'steel', name: 'Brushed Steel', code: 'S-01', finish: 'Cold-rolled 304 · hairline grain', note: 'Low sheen, cool to the touch, holds a soft reflection at grazing angles.', cls: 'is-steel' },
  { id: 'linen', name: 'Linen', code: 'S-02', finish: 'Washed flax · 240 gsm', note: 'Matte weave with a dry hand. Softens every edge it is wrapped around.', cls: 'is-linen' },
  { id: 'slate', name: 'Slate', code: 'S-03', finish: 'Split face · honed edge', note: 'Cool blue-grey stone, split along the grain and honed smooth on the face.', cls: 'is-slate' },
  { id: 'oak', name: 'Oak', code: 'S-04', finish: 'Quarter-sawn · oiled', note: 'Open straight grain that darkens slowly with light and handling.', cls: 'is-oak' },
  { id: 'glass', name: 'Glass', code: 'S-05', finish: 'Low-iron · satin etched', note: 'Near-colourless pane with a bloom of satin etch that catches the room.', cls: 'is-glass' }
];

const swatchHtml = MATERIALS.map(function (m, i) {
  return '<button class="fx-sbp__swatch ' + m.cls + '" type="button" role="radio" aria-checked="' + (i === 1 ? 'true' : 'false') + '" tabindex="' + (i === 1 ? '0' : '-1') + '" data-mat="' + m.id + '" aria-label="' + m.name + ' sample">' +
    '<span class="fx-sbp__chip"><i class="fx-sbp__tex" aria-hidden="true"></i><i class="fx-sbp__pip" aria-hidden="true"></i></span>' +
    '<span class="fx-sbp__label">' + m.name.split(' ')[0] + '</span>' +
  '</button>';
}).join('');

const html = `
<div class="fx-sbp__inner" data-root>
  <div class="fx-sbp__card">
    <div class="fx-sbp__head">
      <div>
        <p class="fx-sbp__kicker">SAMPLE BOARD · 05 MATERIALS</p>
        <h3 class="fx-sbp__title">Pick a finish</h3>
      </div>
      <span class="fx-sbp__read" data-read>SELECTED · LINEN · S-02</span>
    </div>

    <div class="fx-sbp__rail" role="radiogroup" aria-label="Material samples" data-rail>
${swatchHtml}
    </div>

    <div class="fx-sbp__note">
      <span class="fx-sbp__code" data-code>S-02</span>
      <div class="fx-sbp__notetext">
        <p class="fx-sbp__name" data-name>Linen</p>
        <p class="fx-sbp__finish" data-finish>Washed flax · 240 gsm</p>
        <p class="fx-sbp__desc" data-desc>Matte weave with a dry hand. Softens every edge it is wrapped around.</p>
      </div>
    </div>

    <p class="fx-sbp__hint">PURE CSS TEXTURES · ROVING RADIOGROUP · ARROW KEYS MOVE</p>
  </div>
</div>
`;

const css = `
.fx-sbp{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-sbp,.fx-sbp *,.fx-sbp *::before,.fx-sbp *::after{box-sizing:border-box}
.fx-sbp__inner{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(90% 85% at 50% 34%,#15122A 0%,#08090C 58%,#05060A 100%)}
.fx-sbp__card{display:flex;flex-direction:column;gap:14px;width:min(100%,420px);padding:18px 18px 14px;border-radius:24px;border:1px solid rgba(244,244,241,.14);background:linear-gradient(170deg,rgba(24,21,42,.94),rgba(10,10,16,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 24px 50px rgba(0,0,0,.48)}
.fx-sbp__head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.fx-sbp__kicker{margin:0 0 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.4px;letter-spacing:.16em;color:#A78BFA}
.fx-sbp__title{margin:0;font-size:21px;font-weight:600;letter-spacing:-.04em;line-height:1.05;color:#F4F4F1}
.fx-sbp__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.2px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap;padding-top:3px}
.fx-sbp__rail{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.fx-sbp__swatch{appearance:none;display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 2px 4px;min-height:88px;border:0;border-radius:16px;background:transparent;color:#B9B4CF;font-family:inherit;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .34s cubic-bezier(.2,1.5,.4,1),color .25s,background .25s}
.fx-sbp__chip{position:relative;display:block;width:100%;aspect-ratio:1/1;max-width:60px;border-radius:14px;overflow:hidden;border:1px solid rgba(244,244,241,.2);box-shadow:0 8px 16px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.24);transition:transform .34s cubic-bezier(.2,1.5,.4,1),border-color .25s,box-shadow .3s}
.fx-sbp__tex{position:absolute;inset:0;display:block;transform:scale(1.02);transition:transform .5s cubic-bezier(.2,1.2,.3,1)}
.fx-sbp__pip{position:absolute;right:5px;bottom:5px;width:14px;height:14px;border-radius:50%;background:#A3E635;opacity:0;transform:scale(.5);transition:opacity .25s,transform .34s cubic-bezier(.2,1.6,.4,1);box-shadow:0 0 0 2px rgba(8,9,12,.5)}
.fx-sbp__pip::after{content:"";position:absolute;left:4px;top:2.5px;width:4px;height:7px;border-right:1.7px solid #14200A;border-bottom:1.7px solid #14200A;transform:rotate(42deg)}
.fx-sbp__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.8px;letter-spacing:.09em;text-transform:uppercase;white-space:nowrap}
/* pure-CSS material textures */
.is-steel .fx-sbp__tex{background:repeating-linear-gradient(90deg,rgba(255,255,255,.26) 0 1px,rgba(255,255,255,0) 1px 3px),linear-gradient(156deg,#DCE3EA 0%,#8C97A6 34%,#E9EEF3 52%,#77828F 76%,#C3CBD5 100%)}
.is-linen .fx-sbp__tex{background:repeating-linear-gradient(0deg,rgba(255,255,255,.16) 0 1px,rgba(0,0,0,.14) 1px 3px),repeating-linear-gradient(90deg,rgba(255,255,255,.13) 0 1px,rgba(0,0,0,.15) 1px 3px),linear-gradient(160deg,#E9DFCB,#BBA98B)}
.is-slate .fx-sbp__tex{background:repeating-linear-gradient(104deg,rgba(255,255,255,.07) 0 3px,rgba(0,0,0,.16) 3px 9px),linear-gradient(158deg,#6F7C8C 0%,#3A4350 44%,#5B6776 60%,#2A313C 100%)}
.is-oak .fx-sbp__tex{background:repeating-linear-gradient(87deg,rgba(58,30,10,.34) 0 2px,rgba(255,210,160,.14) 2px 6px,rgba(58,30,10,.2) 6px 9px),linear-gradient(165deg,#D6A469,#8C5A2E)}
.is-glass .fx-sbp__tex{background:linear-gradient(140deg,rgba(221,244,255,.9) 0%,rgba(167,139,250,.36) 34%,rgba(255,255,255,.18) 52%,rgba(163,230,53,.28) 74%,rgba(221,244,255,.6) 100%)}
.is-glass .fx-sbp__chip{background:rgba(8,9,12,.4);backdrop-filter:blur(2px)}
.fx-sbp__swatch:focus-visible .fx-sbp__chip{outline:2px solid #A3E635;outline-offset:3px}
.fx-sbp__swatch[aria-checked="true"]{color:#F4F4F1;background:rgba(167,139,250,.1)}
.fx-sbp__swatch[aria-checked="true"] .fx-sbp__chip{transform:translateY(-5px) scale(1.04);border-color:#A3E635;box-shadow:0 14px 24px rgba(0,0,0,.5),0 0 0 2px rgba(163,230,53,.4),0 0 22px rgba(163,230,53,.24)}
.fx-sbp__swatch[aria-checked="true"] .fx-sbp__tex{transform:scale(1.08)}
.fx-sbp__swatch[aria-checked="true"] .fx-sbp__pip{opacity:1;transform:scale(1)}
@media (hover:hover){
  .fx-sbp__swatch:hover .fx-sbp__chip{transform:translateY(-3px);border-color:rgba(167,139,250,.6)}
  .fx-sbp__swatch[aria-checked="true"]:hover .fx-sbp__chip{transform:translateY(-6px) scale(1.05)}
  .fx-sbp__swatch:hover{color:#F4F4F1}
}
.fx-sbp__note{display:flex;gap:12px;align-items:flex-start;padding:12px 13px;border-radius:16px;border:1px solid rgba(244,244,241,.1);background:rgba(8,9,14,.66)}
.fx-sbp__code{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:44px;border-radius:12px;border:1px solid rgba(167,139,250,.4);background:rgba(167,139,250,.14);color:#DDD6FE;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;font-weight:700;letter-spacing:.06em}
.fx-sbp__notetext{min-width:0}
.fx-sbp__name{margin:0 0 2px;font-size:15px;font-weight:600;letter-spacing:-.025em;color:#F4F4F1}
.fx-sbp__finish{margin:0 0 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#A3E635}
.fx-sbp__desc{margin:0;font-size:11.5px;line-height:1.5;color:#A9A4C0;text-wrap:pretty}
.fx-sbp__hint{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6);text-align:center}
@container (max-width:400px){
  .fx-sbp__inner{padding:10px}
  .fx-sbp__card{padding:14px 13px 12px;gap:11px;border-radius:20px}
  .fx-sbp__rail{gap:5px}
  .fx-sbp__swatch{min-height:78px}
  .fx-sbp__chip{border-radius:12px}
  .fx-sbp__label{font-size:6.2px;letter-spacing:.04em}
  .fx-sbp__read{display:none}
  .fx-sbp__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-sbp__swatch,.fx-sbp__chip,.fx-sbp__tex,.fx-sbp__pip{transition:none !important}
}
`;

const swatchTw = MATERIALS.map(function (m, i) {
  return '<button class="fx-sbp__swatch ' + m.cls + ' flex min-h-[88px] cursor-pointer touch-manipulation flex-col items-center gap-1.5 rounded-2xl px-0.5 pb-1 pt-1.5" type="button" role="radio" aria-checked="' + (i === 1 ? 'true' : 'false') + '" tabindex="' + (i === 1 ? '0' : '-1') + '" data-mat="' + m.id + '" aria-label="' + m.name + ' sample">' +
    '<span class="fx-sbp__chip relative block aspect-square w-full max-w-[60px] overflow-hidden rounded-[14px]"><i class="fx-sbp__tex absolute inset-0 block" aria-hidden="true"></i><i class="fx-sbp__pip absolute bottom-[5px] right-[5px] size-3.5 rounded-full" aria-hidden="true"></i></span>' +
    '<span class="fx-sbp__label whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[6.8px] uppercase tracking-[0.09em]">' + m.name.split(' ')[0] + '</span>' +
  '</button>';
}).join('\n      ');

const twHtml = `
<div class="fx-sbp__inner absolute inset-0 flex items-center justify-center overflow-hidden p-4" data-root>
  <div class="fx-sbp__card flex w-[min(100%,420px)] flex-col gap-3.5 rounded-3xl px-[18px] pb-3.5 pt-[18px]">
    <div class="fx-sbp__head flex items-start justify-between gap-2.5">
      <div>
        <p class="fx-sbp__kicker m-0 mb-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.4px] tracking-[0.16em]">SAMPLE BOARD · 05 MATERIALS</p>
        <h3 class="fx-sbp__title m-0 text-[21px] font-semibold" data-name-head>Pick a finish</h3>
      </div>
      <span class="fx-sbp__read whitespace-nowrap pt-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.2px] tracking-[0.08em]" data-read>SELECTED · LINEN · S-02</span>
    </div>

    <div class="fx-sbp__rail grid grid-cols-5 gap-2" role="radiogroup" aria-label="Material samples" data-rail>
      ${swatchTw}
    </div>

    <div class="fx-sbp__note flex items-start gap-3 rounded-2xl px-[13px] py-3">
      <span class="fx-sbp__code inline-flex h-11 min-w-11 flex-none items-center justify-center rounded-xl font-[Commit_Mono,ui-monospace,monospace] text-[9px] font-bold tracking-[0.06em]" data-code>S-02</span>
      <div class="fx-sbp__notetext min-w-0">
        <p class="fx-sbp__name m-0 mb-0.5 text-[15px] font-semibold" data-name>Linen</p>
        <p class="fx-sbp__finish m-0 mb-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-finish>Washed flax · 240 gsm</p>
        <p class="fx-sbp__desc m-0 text-[11.5px]" data-desc>Matte weave with a dry hand. Softens every edge it is wrapped around.</p>
      </div>
    </div>

    <p class="fx-sbp__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">PURE CSS TEXTURES · ROVING RADIOGROUP · ARROW KEYS MOVE</p>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const rail = root.querySelector('[data-rail]');
  const readEl = root.querySelector('[data-read]');
  const codeEl = root.querySelector('[data-code]');
  const nameEl = root.querySelector('[data-name]');
  const finishEl = root.querySelector('[data-finish]');
  const descEl = root.querySelector('[data-desc]');
  const swatches = Array.from(root.querySelectorAll('[role="radio"]'));

  const MATERIALS = [
    { name: 'Brushed Steel', code: 'S-01', finish: 'Cold-rolled 304 · hairline grain', note: 'Low sheen, cool to the touch, holds a soft reflection at grazing angles.' },
    { name: 'Linen', code: 'S-02', finish: 'Washed flax · 240 gsm', note: 'Matte weave with a dry hand. Softens every edge it is wrapped around.' },
    { name: 'Slate', code: 'S-03', finish: 'Split face · honed edge', note: 'Cool blue-grey stone, split along the grain and honed smooth on the face.' },
    { name: 'Oak', code: 'S-04', finish: 'Quarter-sawn · oiled', note: 'Open straight grain that darkens slowly with light and handling.' },
    { name: 'Glass', code: 'S-05', finish: 'Low-iron · satin etched', note: 'Near-colourless pane with a bloom of satin etch that catches the room.' }
  ];

  let active = 1;

  function paint() {
    swatches.forEach(function (btn, i) {
      const on = i === active;
      btn.setAttribute('aria-checked', on ? 'true' : 'false');
      btn.setAttribute('tabindex', on ? '0' : '-1');
    });
    const m = MATERIALS[active];
    readEl.textContent = 'SELECTED · ' + m.name.toUpperCase() + ' · ' + m.code;
    codeEl.textContent = m.code;
    nameEl.textContent = m.name;
    finishEl.textContent = m.finish;
    descEl.textContent = m.note;
  }

  function select(i, focus) {
    active = (i + swatches.length) % swatches.length;
    paint();
    if (focus) swatches[active].focus();
  }

  swatches.forEach(function (btn, i) {
    btn.addEventListener('click', function () { select(i, false); });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); select(active + 1, true); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); select(active - 1, true); }
      else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      else if (e.key === 'End') { e.preventDefault(); select(swatches.length - 1, true); }
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); select(i, true); }
    });
  });

  paint();

  return function () {
    /* listeners live on removed nodes; nothing global to detach */
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sbp',
  componentName: 'SampleBoardPicker'
});

export const mount = component.mount;
export const code = component.code;
export default component;

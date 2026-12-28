import { define } from '../_kit.js';

/* 08 — Fabric swatch fan
   Five cloth swatches pinned to one brass rivet that fan out like a sample
   deck. Closed they sit in a neat pile; open, each turns around the rivet and
   the chosen swatch lifts forward with its weave, weight and name in the
   readout. Every swatch is drawn with layered CSS threads, no images. */

export const meta = {
  slug: 'fabric-swatch-fan',
  name: 'Fabric swatch fan',
  group: 'Analog Print, Fabric & Lab Controls',
  use: 'E-commerce variant picker',
  pairing: 'Fan out textile or material swatches on a product page; picking one lifts it forward and reports weave, weight and fibre.',
  blurb: 'Five cloth swatches pinned on one brass rivet that fan out like a sample deck. Press Fan out to spread them around the pivot; choosing a swatch lifts it forward and reports its weave, weight and fibre in the readout.',
  hint: 'press Fan out · choose a swatch to lift it',
  keyboard: 'Tab to Fan out and to each swatch; Space or Enter activates. Root[data-fan=\"on|off\"] and root[data-sel] expose the state.',
  recipe: 'SWATCHES in setup() holds name, weave and weight; replace each .fx-tsfa__sw--N weave background with a real product image and keep the same button markup.'
};

const SWATCHES = [
  { name: 'Oat Tweed', weave: 'herringbone', gsm: '380 gsm' },
  { name: 'Oxblood Wool', weave: '2×2 twill', gsm: '420 gsm' },
  { name: 'Sea Silk', weave: 'satin weft', gsm: '110 gsm' },
  { name: 'Charcoal Felt', weave: 'needle felt', gsm: '520 gsm' },
  { name: 'Moss Corduroy', weave: '8-wale cord', gsm: '340 gsm' }
];

const swHtml = SWATCHES.map(function (s, i) {
  return '<button class="fx-tsfa__sw fx-tsfa__sw--' + i + '" type="button" data-sw="' + i + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '" aria-label="' + s.name + ' swatch"><i class="fx-tsfa__weave" aria-hidden="true"></i><span class="fx-tsfa__tag"><b>' + s.name + '</b><em>' + s.weave + '</em></span></button>';
}).join('\n    ');

const html = `
<div class="fx-tsfa__inner" data-root>
  <div class="fx-tsfa__top">
    <p class="fx-tsfa__read" data-read aria-live="polite">Oat Tweed · herringbone · 380 gsm</p>
    <button class="fx-tsfa__toggle" type="button" data-toggle aria-pressed="false">Fan out</button>
  </div>
  <div class="fx-tsfa__deck" data-deck>
    ${swHtml}
    <span class="fx-tsfa__rivet" aria-hidden="true"><i></i></span>
  </div>
  <p class="fx-tsfa__hint">Five weave samples pinned on one brass rivet</p>
</div>
`;

const css = `
.fx-tsfa{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsfa,.fx-tsfa *,.fx-tsfa *::before,.fx-tsfa *::after{box-sizing:border-box}
.fx-tsfa__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:14px 16px 12px;background:radial-gradient(86% 80% at 50% 34%,#1D242B 0%,#13171C 60%,#0B0E12 100%)}
.fx-tsfa__top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-tsfa__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-tsfa__toggle{appearance:none;flex:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,162,97,.5);background:rgba(244,162,97,.13);color:#FBD3A8;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tsfa__toggle:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsfa__toggle:active{transform:scale(.95)}
@media (hover:hover){.fx-tsfa__toggle:hover{background:#F4A261;border-color:#F4A261;color:#26170B}}
.fx-tsfa__deck{position:relative;flex:1;min-height:0}
.fx-tsfa__sw{--open:0deg;appearance:none;position:absolute;left:50%;top:2px;width:148px;height:196px;margin-left:-74px;padding:0;border:0;border-radius:10px 10px 6px 6px;background:transparent;cursor:pointer;outline:none;touch-action:manipulation;transform-origin:50% 252px;-webkit-tap-highlight-color:transparent;
  transform:rotate(calc((var(--i) - 2) * 2.2deg)) translateY(calc(var(--i) * 1.5px));transition:transform .52s cubic-bezier(.2,1.25,.3,1),filter .3s,box-shadow .3s;box-shadow:0 10px 18px rgba(0,0,0,.42)}
.fx-tsfa__sw--0{--i:0;--open:-43deg;z-index:1}
.fx-tsfa__sw--1{--i:1;--open:-21.5deg;z-index:2}
.fx-tsfa__sw--2{--i:2;--open:0deg;z-index:3}
.fx-tsfa__sw--3{--i:3;--open:21.5deg;z-index:4}
.fx-tsfa__sw--4{--i:4;--open:43deg;z-index:5}
.fx-tsfa[data-fan="on"] .fx-tsfa__sw{transform:rotate(var(--open))}
.fx-tsfa[data-fan="on"] .fx-tsfa__sw.is-on{z-index:9;transform:rotate(var(--open)) scale(1.06) translateY(-4px);box-shadow:0 20px 30px rgba(0,0,0,.55),0 0 0 2px #F4A261,0 0 0 3px rgba(18,21,26,.8)}
.fx-tsfa__sw:focus-visible{outline:2px solid #2DD4BF;outline-offset:3px;z-index:10}
.fx-tsfa__sw:active{filter:brightness(1.06)}
@media (hover:hover){
  .fx-tsfa[data-fan="on"] .fx-tsfa__sw:hover{transform:rotate(var(--open)) scale(1.035) translateY(-2px);z-index:8}
  .fx-tsfa[data-fan="on"] .fx-tsfa__sw.is-on:hover{transform:rotate(var(--open)) scale(1.06) translateY(-4px)}
  .fx-tsfa__sw:hover .fx-tsfa__tag b{color:#fff}
}
.fx-tsfa__weave{position:absolute;inset:0;border-radius:inherit;overflow:hidden;display:block;box-shadow:inset 0 1px 0 rgba(255,255,255,.32),inset 0 -10px 16px rgba(0,0,0,.28),inset 0 0 0 1px rgba(0,0,0,.24)}
.fx-tsfa__weave::after{content:"";position:absolute;inset:7px;border-radius:5px;border:1px dashed rgba(255,255,255,.32);pointer-events:none}
.fx-tsfa__weave::before{content:"";position:absolute;left:50%;bottom:9px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:radial-gradient(circle at 40% 36%,#FBD3A8,#F4A261 56%,#8A5226);box-shadow:0 1px 2px rgba(0,0,0,.6),0 0 0 2px rgba(20,20,20,.4);z-index:2}
.fx-tsfa__sw--0 .fx-tsfa__weave{background:repeating-linear-gradient(45deg,rgba(88,68,40,.36) 0 2px,transparent 2px 6px),repeating-linear-gradient(-45deg,rgba(255,250,236,.34) 0 2px,transparent 2px 6px),radial-gradient(circle at 30% 18%,#E4D6BC 0%,#C3B194 48%,#93815F 100%)}
.fx-tsfa__sw--1 .fx-tsfa__weave{background:repeating-linear-gradient(45deg,rgba(0,0,0,.3) 0 3px,transparent 3px 6px),repeating-linear-gradient(-45deg,rgba(255,150,130,.16) 0 3px,transparent 3px 6px),radial-gradient(circle at 32% 20%,#9A3E3A 0%,#7B2C2A 52%,#4A1716 100%)}
.fx-tsfa__sw--2 .fx-tsfa__weave{background:linear-gradient(118deg,#175A59 0%,#3E9E9A 24%,#B6EBE1 40%,#2F8885 54%,#17504F 76%,#0E3A3A 100%)}
.fx-tsfa__sw--3 .fx-tsfa__weave{background:radial-gradient(circle at 20% 24%,rgba(255,255,255,.14) 0 1px,transparent 1.6px),radial-gradient(circle at 68% 64%,rgba(0,0,0,.42) 0 1px,transparent 1.6px),radial-gradient(circle at 30% 20%,#454B52 0%,#33383E 50%,#1E2226 100%);background-size:5px 5px,6px 6px,100% 100%}
.fx-tsfa__sw--4 .fx-tsfa__weave{background:repeating-linear-gradient(90deg,#7A8C4E 0 3px,#3F4C26 3px 7px,#5A6B38 7px 9px)}
.fx-tsfa__tag{position:absolute;left:8px;right:8px;bottom:24px;display:flex;flex-direction:column;gap:1px;text-align:left;pointer-events:none;text-shadow:0 1px 2px rgba(0,0,0,.55)}
.fx-tsfa__tag b{font-size:10.5px;font-weight:700;letter-spacing:-.01em;color:#F4F6F7;line-height:1.15}
.fx-tsfa__tag em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;color:rgba(244,246,247,.82)}
.fx-tsfa__rivet{position:absolute;left:50%;bottom:2px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FBD3A8 0%,#F4A261 40%,#9A5526 78%,#5E3214 100%);box-shadow:0 8px 14px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,240,220,.7);z-index:11;display:grid;place-items:center}
.fx-tsfa__rivet i{display:block;width:10px;height:10px;border-radius:50%;background:rgba(50,24,8,.42);box-shadow:inset 0 1px 2px rgba(0,0,0,.6)}
.fx-tsfa__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:rgba(196,207,216,.56)}
@container (max-width:390px){
  .fx-tsfa__inner{padding:10px;gap:6px}
  .fx-tsfa__read{font-size:7.5px}
  .fx-tsfa__toggle{min-height:44px;padding:0 12px;font-size:10.5px}
  .fx-tsfa__sw{width:112px;height:150px;margin-left:-56px;transform-origin:50% 196px}
  .fx-tsfa__sw--0{--open:-40deg}
  .fx-tsfa__sw--1{--open:-20deg}
  .fx-tsfa__sw--3{--open:20deg}
  .fx-tsfa__sw--4{--open:40deg}
  .fx-tsfa__rivet{width:22px;height:22px;margin-left:-11px}
  .fx-tsfa__tag b{font-size:9px}
  .fx-tsfa__tag em{font-size:5.5px}
  .fx-tsfa__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsfa__sw,.fx-tsfa__toggle{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tsfa__inner absolute inset-0 flex flex-col gap-2 px-4 pb-3 pt-3.5" data-root>
  <div class="fx-tsfa__top flex items-center justify-between gap-2.5">
    <p class="fx-tsfa__read m-0 truncate font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Oat Tweed · herringbone · 380 gsm</p>
    <button class="fx-tsfa__toggle min-h-11 flex-none cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-toggle aria-pressed="false">Fan out</button>
  </div>
  <div class="fx-tsfa__deck relative min-h-0 flex-1" data-deck>
    ${swHtml}
    <span class="fx-tsfa__rivet absolute" aria-hidden="true"><i></i></span>
  </div>
  <p class="fx-tsfa__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]">Five weave samples pinned on one brass rivet</p>
</div>
`;

const twCss = css;

function setup(root) {
const SWATCHES = [
    { name: 'Oat Tweed', weave: 'herringbone', gsm: '380 gsm' },
    { name: 'Oxblood Wool', weave: '2×2 twill', gsm: '420 gsm' },
    { name: 'Sea Silk', weave: 'satin weft', gsm: '110 gsm' },
    { name: 'Charcoal Felt', weave: 'needle felt', gsm: '520 gsm' },
    { name: 'Moss Corduroy', weave: '8-wale cord', gsm: '340 gsm' }
  ];

  const toggle = root.querySelector('[data-toggle]');
  const readEl = root.querySelector('[data-read]');
  const sws = Array.from(root.querySelectorAll('[data-sw]'));
  let fan = false;
  let sel = 0;

  function paint() {
    root.setAttribute('data-fan', fan ? 'on' : 'off');
    root.setAttribute('data-sel', String(sel));
    toggle.setAttribute('aria-pressed', fan ? 'true' : 'false');
    toggle.textContent = fan ? 'Close fan' : 'Fan out';
    const s = SWATCHES[sel];
    sws.forEach(function (b, i) {
      b.classList.toggle('is-on', i === sel);
      b.setAttribute('aria-pressed', i === sel ? 'true' : 'false');
    });
    readEl.textContent = s.name + ' · ' + s.weave + ' · ' + s.gsm;
  }
  function onToggle() { fan = !fan; paint(); }
  function onSw(e) {
    const i = Number(e.currentTarget.dataset.sw);
    sel = i;
    if (!fan) fan = true;
    paint();
  }

  toggle.addEventListener('click', onToggle);
  sws.forEach(function (b) { b.addEventListener('click', onSw); });
  paint();

  return function () {
    toggle.removeEventListener('click', onToggle);
    sws.forEach(function (b) { b.removeEventListener('click', onSw); });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsfa',
  componentName: 'FabricSwatchFan'
});

export const mount = component.mount;
export const code = component.code;
export default component;

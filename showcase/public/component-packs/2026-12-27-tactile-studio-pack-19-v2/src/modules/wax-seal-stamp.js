import { define } from '../_kit.js';

/* 04 — Wax seal stamp
   A brass hand stamp that presses into a letter and lifts on a spring, leaving
   an embossed oxblood wax seal behind. Each press replays the crimp: the die
   drops, the wax pool blooms, the monogram settles and the readout counts the
   impressions. Keyboard Space or Enter presses it too. */

export const meta = {
  slug: 'wax-seal-stamp',
  name: 'Wax seal stamp',
  group: 'Studio Instruments & Switches',
  use: 'Approve & seal confirmation',
  pairing: 'Make “Approve & seal” feel final on invoices, contracts and sign-off sheets — each press lands a wax seal and counts impressions.',
  blurb: 'A brass hand stamp that drops onto a letter and lifts again, leaving an embossed oxblood wax seal. Each press replays the impression, warms the die and counts each sealing.',
  hint: 'press the stamp · Space or Enter presses it too',
  keyboard: 'Tab to the stamp; Space or Enter presses. Root[data-sealed=\"on|off\"] and root[data-press=\"on|off\"] expose both phases.',
  recipe: 'Replace the TS monogram and letter copy in the markup; listen for root[data-sealed] changes or hook your own click handler on [data-stamp].'
};

const html = `
<div class="fx-tsws__inner" data-root>
  <div class="fx-tsws__letter">
    <div class="fx-tsws__head">
      <span class="fx-tsws__from">Tactile Studio</span>
      <span class="fx-tsws__rule" aria-hidden="true"></span>
      <span class="fx-tsws__date">27 · xii · 26</span>
    </div>
    <p class="fx-tsws__line">Sketch enclosed —<br/>with the press notes for sheet four.</p>
    <div class="fx-tsws__seal" data-seal aria-hidden="true">
      <span class="fx-tsws__wax"><b>TS</b><em>studio</em></span>
    </div>
    <div class="fx-tsws__pool" data-pool aria-hidden="true"></div>
  </div>
  <button class="fx-tsws__stamp" type="button" data-stamp aria-label="Press the stamp to seal the letter">
    <span class="fx-tsws__handle" aria-hidden="true"><i></i></span>
    <span class="fx-tsws__stem" aria-hidden="true"></span>
    <span class="fx-tsws__die" aria-hidden="true"><b>TS</b></span>
    <span class="fx-tsws__shadow" aria-hidden="true"></span>
  </button>
  <p class="fx-tsws__read" data-read aria-live="polite">Unsealed · press the stamp</p>
</div>
`;

const css = `
.fx-tsws{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsws,.fx-tsws *,.fx-tsws *::before,.fx-tsws *::after{box-sizing:border-box}
.fx-tsws__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;background:radial-gradient(84% 80% at 50% 36%,#20272F 0%,#13171C 58%,#0B0E12 100%)}
.fx-tsws__letter{position:relative;width:min(100%,300px);height:196px;padding:14px 16px;border-radius:4px;background:linear-gradient(170deg,#E9E7DF 0%,#DDDAD0 100%);color:#232A28;box-shadow:0 22px 40px rgba(0,0,0,.5),inset 0 0 0 1px rgba(30,40,38,.14);transform:rotate(-1deg);flex:none}
.fx-tsws__head{display:flex;align-items:center;gap:8px}
.fx-tsws__from{font-size:11px;font-weight:700;letter-spacing:-.02em}
.fx-tsws__rule{flex:1;height:1px;background:rgba(35,42,40,.28)}
.fx-tsws__date{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#55625E}
.fx-tsws__line{margin:10px 0 0;font-size:11.5px;line-height:1.5;color:#3A4542;max-width:170px}
.fx-tsws__seal{position:absolute;right:22px;bottom:20px;width:96px;height:96px;opacity:0;transform:scale(1.4) rotate(-8deg);transform-origin:50% 50%}
.fx-tsws[data-sealed="on"] .fx-tsws__seal{opacity:1;transform:scale(1) rotate(-8deg);transition:transform .5s cubic-bezier(.2,1.55,.35,1),opacity .12s}
.fx-tsws__seal.is-fresh{animation:fx-tsws-crimp .55s cubic-bezier(.2,1.3,.3,1) both}
@keyframes fx-tsws-crimp{0%{transform:scale(1.34) rotate(-4deg);filter:brightness(1.2)}55%{transform:scale(.95) rotate(-9deg)}100%{transform:scale(1) rotate(-8deg);filter:brightness(1)}}
.fx-tsws__wax{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;border-radius:46% 54% 52% 48% / 54% 46% 54% 46%;background:radial-gradient(circle at 34% 28%,#D0664A 0%,#9A3A2C 34%,#6E2119 70%,#4A110D 100%);box-shadow:0 8px 14px rgba(0,0,0,.4),inset 0 2px 3px rgba(255,190,160,.42),inset 0 -4px 6px rgba(40,6,4,.55),inset 0 0 0 5px rgba(74,17,13,.45)}
.fx-tsws__wax::before{content:"";position:absolute;inset:13px;border-radius:50%;border:2px solid rgba(255,190,160,.34);box-shadow:inset 0 0 0 1px rgba(50,8,6,.5),0 1px 0 rgba(50,8,6,.5)}
.fx-tsws__wax b{position:relative;font-family:Georgia,'Times New Roman',serif;font-size:27px;font-weight:700;letter-spacing:.02em;color:#F0B9A2;text-shadow:0 -1px 0 rgba(50,8,6,.7),0 1px 0 rgba(255,200,170,.35)}
.fx-tsws__wax em{position:relative;font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.24em;color:rgba(240,185,162,.85)}
.fx-tsws__pool{position:absolute;right:44px;bottom:42px;width:52px;height:52px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(244,120,86,.55),rgba(244,120,86,0) 70%);opacity:0;transform:scale(.4)}
.fx-tsws[data-press="on"] .fx-tsws__pool{opacity:1;transform:scale(1.5);transition:transform .2s ease-out,opacity .2s}
.fx-tsws__stamp{appearance:none;position:relative;width:116px;height:132px;flex:none;margin-top:-26px;padding:0;border:0;background:transparent;cursor:pointer;outline:none;touch-action:manipulation;z-index:3;-webkit-tap-highlight-color:transparent;transition:transform .4s cubic-bezier(.2,1.6,.35,1)}
.fx-tsws__stamp:focus-visible{outline:2px solid #2DD4BF;outline-offset:4px;border-radius:18px}
.fx-tsws__stamp:active{transform:translateY(4px) scale(.97)}
.fx-tsws[data-press="on"] .fx-tsws__stamp{transform:translateY(34px) scale(.98);transition:transform .18s cubic-bezier(.3,.9,.4,1)}
.fx-tsws__handle{position:absolute;left:50%;top:0;width:66px;height:52px;margin-left:-33px;border-radius:48% 48% 42% 42% / 60% 60% 40% 40%;background:radial-gradient(circle at 34% 26%,#FBD3A8 0%,#F4A261 36%,#B4652E 74%,#6E3A18 100%);box-shadow:0 8px 14px rgba(0,0,0,.5),inset 0 2px 2px rgba(255,235,210,.6),inset 0 -5px 8px rgba(70,34,12,.6)}
.fx-tsws__handle i{position:absolute;left:50%;top:12px;width:26px;height:16px;margin-left:-13px;border-radius:50%;border:1px solid rgba(70,34,12,.4);background:rgba(70,34,12,.14)}
.fx-tsws__stem{position:absolute;left:50%;top:46px;width:30px;height:30px;margin-left:-15px;background:linear-gradient(90deg,#7C4A22,#F4A261 42%,#8A5226);box-shadow:inset 0 1px 0 rgba(255,220,180,.5)}
.fx-tsws__die{position:absolute;left:50%;top:74px;width:84px;height:30px;margin-left:-42px;border-radius:6px 6px 10px 10px;background:linear-gradient(180deg,#F4A261 0%,#B4652E 60%,#5E2F12 100%);box-shadow:0 10px 16px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,235,210,.6),inset 0 -3px 5px rgba(50,22,8,.6);display:grid;place-items:center}
.fx-tsws__die b{font-family:Georgia,'Times New Roman',serif;font-size:13px;font-weight:700;color:#4A2410;letter-spacing:.04em}
.fx-tsws[data-press="on"] .fx-tsws__die{box-shadow:0 4px 8px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,235,210,.6),0 0 22px rgba(244,120,86,.55)}
.fx-tsws__shadow{position:absolute;left:50%;bottom:-4px;width:96px;height:14px;margin-left:-48px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.55),transparent 70%);filter:blur(2px);transition:transform .3s,opacity .3s}
.fx-tsws[data-press="on"] .fx-tsws__shadow{transform:scale(.8);opacity:.7}
.fx-tsws__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.07em;color:#2DD4BF;font-variant-numeric:tabular-nums;text-align:center}
.fx-tsws[data-press="on"] .fx-tsws__read{color:#F4A261}
@container (max-width:390px){
  .fx-tsws__inner{padding:10px;gap:6px}
  .fx-tsws__letter{height:170px;width:min(100%,256px);padding:12px 13px}
  .fx-tsws__line{font-size:10.5px}
  .fx-tsws__seal{width:82px;height:82px;right:16px;bottom:16px}
  .fx-tsws__wax b{font-size:23px}
  .fx-tsws__stamp{width:100px;height:118px;margin-top:-22px}
  .fx-tsws__handle{width:58px;height:46px;margin-left:-29px}
  .fx-tsws__stem{top:42px;height:26px}
  .fx-tsws__die{top:66px;width:74px;margin-left:-37px}
  .fx-tsws__read{font-size:7.5px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsws__stamp,.fx-tsws__seal,.fx-tsws[data-sealed="on"] .fx-tsws__seal,.fx-tsws__pool,.fx-tsws__shadow{transition:none !important}
  .fx-tsws__seal.is-fresh{animation:none}
}
`;

const twHtml = `
<div class="fx-tsws__inner absolute inset-0 flex flex-col items-center justify-center gap-2.5 p-4" data-root>
  <div class="fx-tsws__letter relative h-[196px] w-full max-w-[300px] flex-none rounded-[4px] px-4 py-3.5" data-letter>
    <div class="fx-tsws__head flex items-center gap-2">
      <span class="fx-tsws__from text-[11px] font-bold">Tactile Studio</span>
      <span class="fx-tsws__rule h-px flex-1" aria-hidden="true"></span>
      <span class="fx-tsws__date font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">27 · xii · 26</span>
    </div>
    <p class="fx-tsws__line mb-0 mt-2.5 max-w-[170px] text-[11.5px] leading-normal">Sketch enclosed —<br/>with the press notes for sheet four.</p>
    <div class="fx-tsws__seal absolute bottom-5 right-5 size-24" data-seal aria-hidden="true">
      <span class="fx-tsws__wax absolute inset-0 flex flex-col items-center justify-center gap-px rounded-full"><b class="relative text-[27px] font-bold">TS</b><em class="relative font-[Commit_Mono,ui-monospace,monospace] text-[5.5px] not-italic tracking-[0.24em]">studio</em></span>
    </div>
    <div class="fx-tsws__pool pointer-events-none absolute" data-pool aria-hidden="true"></div>
  </div>
  <button class="fx-tsws__stamp relative z-[3] -mt-6 h-[132px] w-[116px] flex-none cursor-pointer touch-manipulation border-0 bg-transparent p-0" type="button" data-stamp aria-label="Press the stamp to seal the letter">
    <span class="fx-tsws__handle absolute left-1/2 top-0 h-[52px] w-[66px] -translate-x-1/2" aria-hidden="true"><i></i></span>
    <span class="fx-tsws__stem absolute left-1/2 top-[46px] h-[30px] w-[30px] -translate-x-1/2" aria-hidden="true"></span>
    <span class="fx-tsws__die absolute left-1/2 top-[74px] grid h-[30px] w-[84px] -translate-x-1/2 place-items-center rounded-b-[10px] rounded-t-md" aria-hidden="true"><b class="text-[13px] font-bold">TS</b></span>
    <span class="fx-tsws__shadow absolute" aria-hidden="true"></span>
  </button>
  <p class="fx-tsws__read m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.07em]" data-read aria-live="polite">Unsealed · press the stamp</p>
</div>
`;

const twCss = css;

function setup(root) {
  const stamp = root.querySelector('[data-stamp]');
  const seal = root.querySelector('[data-seal]');
  const readEl = root.querySelector('[data-read]');
  let count = 0;
  let sealed = false;
  let busy = false;
  let timer = 0;

  function press() {
    if (busy) return;
    busy = true;
    root.setAttribute('data-press', 'on');
    readEl.textContent = 'Pressing · die warm';
    timer = window.setTimeout(function () {
      root.setAttribute('data-press', 'off');
      sealed = true;
      count += 1;
      root.setAttribute('data-sealed', 'on');
      seal.classList.remove('is-fresh');
      void seal.offsetWidth;
      seal.classList.add('is-fresh');
      readEl.textContent = 'Sealed · impression ' + count + ' · TS monogram';
      busy = false;
    }, 210);
  }

  stamp.addEventListener('click', press);
  paint();

  function paint() {
    root.setAttribute('data-sealed', sealed ? 'on' : 'off');
    root.setAttribute('data-press', 'off');
  }

  return function () {
    if (timer) window.clearTimeout(timer);
    stamp.removeEventListener('click', press);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsws',
  componentName: 'WaxSealStamp'
});

export const mount = component.mount;
export const code = component.code;
export default component;

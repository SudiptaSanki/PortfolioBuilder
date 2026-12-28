import { define } from '../_kit.js';

/* 20 — Spring drawer pill
   A compact pill that springs open a four-row FX drawer — Bloom, Grade, Grain
   and Vignette — on a grid-template-rows 0fr → 1fr spring with an opacity
   fade. Every switch is live: the little render tile beside the pill gains or
   loses a real glow, tint, grain layer and vignette as you flip them, and the
   pill badge counts what is on. The drawer starts closed. */

export const meta = {
  slug: 'spring-drawer-pill',
  name: 'Spring drawer pill',
  group: 'Kinetic Feedback & Micro-Physics',
  use: 'Filter / effects drawer toggle',
  pairing: 'A compact pill that expands a four-switch settings or filter drawer with a live preview tile and an on-count badge — header utility panels and mobile sheets.',
  blurb: 'A compact pill that springs open a four-row effects drawer — Bloom, Grade, Grain and Vignette — on a real grid-template-rows 0fr → 1fr spring with an opacity fade. Every switch drives a live render tile: glow, tint, grain layer and vignette appear and the badge counts what is on.',
  hint: 'press the Effects pill to open the drawer · flip the four switches · Esc closes',
  keyboard: 'Enter / Space on the pill toggles the drawer; Escape closes it; Tab reaches each switch and Space / Enter flips it. aria-expanded and aria-controls are wired to the drawer id.',
  recipe: 'state = { bloom, grade, grain, vignette } in setup() is the single source of truth — map each key to your own filter pipeline and read root[data-open] for the panel state.'
};

const html = `
<div class="fx-tsdr__inner" data-root>
  <div class="fx-tsdr__pillrow">
    <button class="fx-tsdr__trigger" type="button" data-trigger aria-expanded="false" aria-controls="fx-tsdr-drawer">
      <span class="fx-tsdr__badge" data-badge>Effects · 3 on</span>
      <i class="fx-tsdr__chev" aria-hidden="true"></i>
    </button>
    <div class="fx-tsdr__preview" aria-hidden="true"><span class="fx-tsdr__orb"></span></div>
  </div>
  <div class="fx-tsdr__drawer" id="fx-tsdr-drawer" data-drawer>
    <div class="fx-tsdr__clip">
      <div class="fx-tsdr__list">
        <div class="fx-tsdr__row"><span>Bloom</span><button class="fx-tsdr__sw" type="button" role="switch" aria-checked="true" data-fx="bloom" aria-label="Bloom"><i></i></button></div>
        <div class="fx-tsdr__row"><span>Grade</span><button class="fx-tsdr__sw" type="button" role="switch" aria-checked="true" data-fx="grade" aria-label="Grade"><i></i></button></div>
        <div class="fx-tsdr__row"><span>Grain</span><button class="fx-tsdr__sw" type="button" role="switch" aria-checked="false" data-fx="grain" aria-label="Grain"><i></i></button></div>
        <div class="fx-tsdr__row"><span>Vignette</span><button class="fx-tsdr__sw" type="button" role="switch" aria-checked="true" data-fx="vignette" aria-label="Vignette"><i></i></button></div>
      </div>
    </div>
  </div>
  <p class="fx-tsdr__read" data-read aria-live="polite">3 of 4 effects active · drawer closed</p>
</div>
`;

const css = `
.fx-tsdr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsdr,.fx-tsdr *,.fx-tsdr *::before,.fx-tsdr *::after{box-sizing:border-box}
.fx-tsdr__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;padding:16px;background:radial-gradient(86% 82% at 50% 40%,#1E252C 0%,#13171C 60%,#0B0E12 100%)}
.fx-tsdr__pillrow{display:flex;align-items:center;gap:12px}
.fx-tsdr__trigger{appearance:none;display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 16px 0 18px;border-radius:999px;border:1px solid rgba(45,212,191,.5);background:linear-gradient(180deg,rgba(45,212,191,.2),rgba(45,212,191,.06));color:#C8FBF4;font-family:inherit;font-size:12.5px;font-weight:600;letter-spacing:-.01em;cursor:pointer;touch-action:manipulation;outline:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 10px 22px rgba(0,0,0,.44);transition:background .24s,border-color .24s,transform .3s cubic-bezier(.2,1.5,.4,1),box-shadow .24s}
.fx-tsdr__trigger:focus-visible{outline:2px solid #2DD4BF;outline-offset:3px}
.fx-tsdr__trigger:active{transform:scale(.96)}
@media (hover:hover){.fx-tsdr__trigger:hover{transform:translateY(-1px);background:linear-gradient(180deg,rgba(45,212,191,.3),rgba(45,212,191,.1));border-color:rgba(45,212,191,.8)}}
.fx-tsdr__badge{font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tsdr__chev{display:block;width:9px;height:9px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:transform .36s cubic-bezier(.2,1.5,.4,1)}
.fx-tsdr[data-open="on"] .fx-tsdr__trigger{border-color:rgba(244,162,97,.6);background:linear-gradient(180deg,rgba(244,162,97,.22),rgba(244,162,97,.06));color:#FBE2C6}
.fx-tsdr[data-open="on"] .fx-tsdr__chev{transform:rotate(-135deg) translateY(-2px)}
.fx-tsdr__preview{position:relative;width:64px;height:64px;border-radius:14px;overflow:hidden;border:1px solid rgba(230,237,243,.16);background:radial-gradient(circle at 50% 40%,#2A3742 0%,#141A20 78%);flex:none;box-shadow:0 10px 20px rgba(0,0,0,.44);transition:background .3s}
.fx-tsdr__orb{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FFF2DC 0%,#F4A261 46%,#9A5226 100%);box-shadow:0 4px 8px rgba(0,0,0,.5);transition:box-shadow .3s,filter .3s}
.fx-tsdr[data-bloom="on"] .fx-tsdr__orb{box-shadow:0 4px 8px rgba(0,0,0,.5),0 0 16px 4px rgba(244,162,97,.7),0 0 30px 8px rgba(45,212,191,.34)}
.fx-tsdr[data-grade="on"] .fx-tsdr__preview{background:radial-gradient(circle at 50% 40%,#253A3E 0%,#11191C 78%)}
.fx-tsdr[data-grade="on"] .fx-tsdr__orb{filter:saturate(1.25) hue-rotate(-12deg)}
.fx-tsdr__preview::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 22px 8px rgba(6,8,12,.85);opacity:0;transition:opacity .3s}
.fx-tsdr[data-vignette="on"] .fx-tsdr__preview::before{opacity:1}
.fx-tsdr__preview::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background-image:radial-gradient(circle,rgba(255,255,255,.5) 0 0.7px,transparent 1px),radial-gradient(circle,rgba(0,0,0,.55) 0 0.8px,transparent 1.1px);background-size:5px 5px,7px 7px;background-position:0 0,2px 3px;mix-blend-mode:overlay;opacity:0;transition:opacity .3s}
.fx-tsdr[data-grain="on"] .fx-tsdr__preview::after{opacity:.9}
.fx-tsdr__drawer{display:grid;grid-template-rows:0fr;width:min(100%,292px);transition:grid-template-rows .44s cubic-bezier(.2,1.15,.3,1)}
.fx-tsdr[data-open="on"] .fx-tsdr__drawer{grid-template-rows:1fr}
.fx-tsdr__clip{overflow:hidden;min-height:0;border-radius:16px}
.fx-tsdr__list{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:16px;border:1px solid rgba(230,237,243,.14);background:linear-gradient(180deg,rgba(32,40,48,.96),rgba(18,23,29,.96));box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 18px 30px rgba(0,0,0,.42);opacity:0;transform:translateY(-6px);transition:opacity .3s ease-out,transform .4s cubic-bezier(.2,1.2,.3,1)}
.fx-tsdr[data-open="on"] .fx-tsdr__list{opacity:1;transform:none}
.fx-tsdr__row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;padding:0 4px 0 8px;border-bottom:1px solid rgba(230,237,243,.07)}
.fx-tsdr__row:last-child{border-bottom:0}
.fx-tsdr__row span{font-size:12.5px;font-weight:600;letter-spacing:-.01em;color:#E4EBEF}
.fx-tsdr__sw{appearance:none;position:relative;flex:none;width:52px;height:44px;padding:0;border:0;background:transparent;cursor:pointer;touch-action:manipulation;outline:none;-webkit-tap-highlight-color:transparent}
.fx-tsdr__sw:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px;border-radius:12px}
.fx-tsdr__sw::before{content:"";position:absolute;left:5px;top:50%;width:42px;height:24px;margin-top:-12px;border-radius:999px;background:rgba(230,237,243,.14);box-shadow:inset 0 1px 3px rgba(0,0,0,.5);transition:background .26s}
.fx-tsdr__sw i{position:absolute;left:8px;top:50%;width:18px;height:18px;margin-top:-9px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FFFFFF,#C9D4DC 46%,#7B8894);box-shadow:0 2px 5px rgba(0,0,0,.5);transition:transform .32s cubic-bezier(.2,1.6,.35,1),background .26s}
.fx-tsdr__sw[aria-checked="true"]::before{background:linear-gradient(90deg,#0F766E,#2DD4BF)}
.fx-tsdr__sw[aria-checked="true"] i{transform:translateX(18px);background:radial-gradient(circle at 36% 30%,#FFFFFF,#FBD3A8 50%,#F4A261)}
.fx-tsdr__sw:active i{width:21px}
.fx-tsdr__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;text-align:center}
@container (max-width:390px){
  .fx-tsdr__inner{padding:10px;gap:6px}
  .fx-tsdr__drawer{width:min(100%,268px)}
  .fx-tsdr__row{min-height:46px}
  .fx-tsdr__row span{font-size:11.5px}
  .fx-tsdr__read{font-size:7.5px}
  .fx-tsdr__preview{width:54px;height:54px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsdr__drawer,.fx-tsdr__list,.fx-tsdr__trigger,.fx-tsdr__chev,.fx-tsdr__orb,.fx-tsdr__sw::before,.fx-tsdr__sw i,.fx-tsdr__preview::before,.fx-tsdr__preview::after{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tsdr__inner absolute inset-0 flex flex-col items-center justify-center gap-[9px] p-4" data-root>
  <div class="fx-tsdr__pillrow flex items-center gap-3">
    <button class="fx-tsdr__trigger inline-flex min-h-12 cursor-pointer touch-manipulation items-center gap-2.5 rounded-full pl-[18px] pr-4 text-[12.5px] font-semibold" type="button" data-trigger aria-expanded="false" aria-controls="fx-tsdr-drawer">
      <span class="fx-tsdr__badge whitespace-nowrap" data-badge>Effects · 3 on</span>
      <i class="fx-tsdr__chev block size-[9px]" aria-hidden="true"></i>
    </button>
    <div class="fx-tsdr__preview relative size-16 flex-none overflow-hidden rounded-[14px]" aria-hidden="true"><span class="fx-tsdr__orb absolute rounded-full"></span></div>
  </div>
  <div class="fx-tsdr__drawer grid w-full max-w-[292px]" id="fx-tsdr-drawer" data-drawer>
    <div class="fx-tsdr__clip min-h-0 overflow-hidden rounded-2xl">
      <div class="fx-tsdr__list flex flex-col gap-0.5 rounded-2xl px-2.5 py-2">
        <div class="fx-tsdr__row flex min-h-12 items-center justify-between gap-3 pl-2 pr-1"><span class="text-[12.5px] font-semibold">Bloom</span><button class="fx-tsdr__sw relative h-11 w-[52px] flex-none cursor-pointer touch-manipulation border-0 bg-transparent p-0" type="button" role="switch" aria-checked="true" data-fx="bloom" aria-label="Bloom"><i></i></button></div>
        <div class="fx-tsdr__row flex min-h-12 items-center justify-between gap-3 pl-2 pr-1"><span class="text-[12.5px] font-semibold">Grade</span><button class="fx-tsdr__sw relative h-11 w-[52px] flex-none cursor-pointer touch-manipulation border-0 bg-transparent p-0" type="button" role="switch" aria-checked="true" data-fx="grade" aria-label="Grade"><i></i></button></div>
        <div class="fx-tsdr__row flex min-h-12 items-center justify-between gap-3 pl-2 pr-1"><span class="text-[12.5px] font-semibold">Grain</span><button class="fx-tsdr__sw relative h-11 w-[52px] flex-none cursor-pointer touch-manipulation border-0 bg-transparent p-0" type="button" role="switch" aria-checked="false" data-fx="grain" aria-label="Grain"><i></i></button></div>
        <div class="fx-tsdr__row flex min-h-12 items-center justify-between gap-3 pl-2 pr-1"><span class="text-[12.5px] font-semibold">Vignette</span><button class="fx-tsdr__sw relative h-11 w-[52px] flex-none cursor-pointer touch-manipulation border-0 bg-transparent p-0" type="button" role="switch" aria-checked="true" data-fx="vignette" aria-label="Vignette"><i></i></button></div>
      </div>
    </div>
  </div>
  <p class="fx-tsdr__read m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">3 of 4 effects active · drawer closed</p>
</div>
`;

const twCss = css;

function setup(root) {
  const trigger = root.querySelector('[data-trigger]');
  const drawer = root.querySelector('[data-drawer]');
  const badge = root.querySelector('[data-badge]');
  const readEl = root.querySelector('[data-read]');
  const switches = Array.from(root.querySelectorAll('[data-fx]'));
  const state = { bloom: true, grade: true, grain: false, vignette: true };
  let open = false;
  if (drawer) {
    const uid = 'fx-tsdr-drawer-' + Math.random().toString(36).slice(2, 8);
    drawer.id = uid;
    trigger.setAttribute('aria-controls', uid);
    drawer.setAttribute('aria-label', 'Effect switches');
  }

  function paint() {
    let on = 0;
    Object.keys(state).forEach(function (k) {
      root.setAttribute('data-' + k, state[k] ? 'on' : 'off');
      if (state[k]) on += 1;
    });
    switches.forEach(function (b) { b.setAttribute('aria-checked', state[b.dataset.fx] ? 'true' : 'false'); });
    root.setAttribute('data-open', open ? 'on' : 'off');
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    badge.textContent = 'Effects · ' + on + ' on';
    readEl.textContent = on + ' of 4 effects active · drawer ' + (open ? 'open' : 'closed');
  }
  function onTrigger() { open = !open; paint(); }
  function onKey(e) {
    if (e.key === 'Escape' && open) { e.preventDefault(); open = false; paint(); trigger.focus(); }
  }
  function onSwitch(e) {
    const k = e.currentTarget.dataset.fx;
    state[k] = !state[k];
    paint();
  }
  trigger.addEventListener('click', onTrigger);
  switches.forEach(function (b) { b.addEventListener('click', onSwitch); });
  root.addEventListener('keydown', onKey);
  paint();

  return function () {
    trigger.removeEventListener('click', onTrigger);
    switches.forEach(function (b) { b.removeEventListener('click', onSwitch); });
    root.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsdr',
  componentName: 'SpringDrawerPill'
});

export const mount = component.mount;
export const code = component.code;
export default component;

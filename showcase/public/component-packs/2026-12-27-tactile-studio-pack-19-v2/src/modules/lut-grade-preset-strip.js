import { define } from '../_kit.js';

/* 18 — LUT grade preset strip
   A filmstrip of four cinema looks — Neutral, Teal & Amber, Nordic Mist and
   Dusk Rose — above a live sample frame of a ridge road at last light.
   Choosing a preset slides the brass playhead, the strength slider blends the
   colour grade between untouched and full, and every filter value is computed
   live on the frame. */

export const meta = {
  slug: 'lut-grade-preset-strip',
  name: 'LUT grade preset strip',
  group: '7-FX Rendering Inspector Controls',
  use: 'Photo / video colour-grade picker',
  pairing: 'Pick a cinema look and blend its strength live over a sample frame — a LUT preset strip for photo editors, video tools and colour-preview panels.',
  blurb: 'A filmstrip of four cinema looks — Neutral, Teal & Amber, Nordic Mist and Dusk Rose — above a live ridge-road sample frame. Choosing a preset slides the brass playhead and the strength slider blends the grade live: filter curve and tint overlay both follow.',
  hint: 'pick a look on the filmstrip · drag Strength to blend the LUT',
  keyboard: 'Arrow keys move between looks (Home / End first / last); Strength: Arrow keys ±5%, Home / End 0 / 100%; root[data-lut] and root[data-strength] expose state.',
  recipe: 'LUTS in setup() holds sat / con / sep / hue / bri plus a tint gradient. Point [data-sample] at an <img> to grade your own footage with the same filter string.'
};

const LUTS = [
  { name: 'Neutral', sat: 1, con: 1, sep: 0, hue: 0, bri: 1, tint: 'transparent', mix: 'normal' },
  { name: 'Teal & Amber', sat: 1.08, con: 1.15, sep: 0.3, hue: -16, bri: 1.0, tint: 'linear-gradient(180deg,rgba(45,212,191,.36) 0%,rgba(244,162,97,.36) 100%)', mix: 'soft-light' },
  { name: 'Nordic Mist', sat: 0.7, con: 0.93, sep: 0.08, hue: 6, bri: 1.12, tint: 'linear-gradient(180deg,rgba(190,220,235,.4) 0%,rgba(190,220,235,.12) 100%)', mix: 'screen' },
  { name: 'Dusk Rose', sat: 1.24, con: 1.08, sep: 0.36, hue: 312, bri: 0.98, tint: 'linear-gradient(180deg,rgba(244,120,170,.34) 0%,rgba(120,80,200,.28) 100%)', mix: 'soft-light' }
];

const lutHtml = LUTS.map(function (l, i) {
  return '<button class="fx-tslg__lut" type="button" role="radio" aria-checked="' + (i === 1 ? 'true' : 'false') + '" data-lut="' + i + '" tabindex="' + (i === 1 ? '0' : '-1') + '"><i class="fx-tslg__thumb lt' + i + '" aria-hidden="true"></i><span>' + l.name.replace('&', '&amp;') + '</span></button>';
}).join('\n    ');

const html = `
<div class="fx-tslg__inner" data-root>
  <div class="fx-tslg__top">
    <p class="fx-tslg__read" data-read aria-live="polite">Teal &amp; Amber · strength 75%</p>
    <span class="fx-tslg__tag">LUT · 4 looks</span>
  </div>
  <div class="fx-tslg__sample" data-sample>
    <span class="fx-tslg__sun" aria-hidden="true"></span>
    <span class="fx-tslg__hill fx-tslg__hill--far" aria-hidden="true"></span>
    <span class="fx-tslg__hill fx-tslg__hill--mid" aria-hidden="true"></span>
    <span class="fx-tslg__hill fx-tslg__hill--near" aria-hidden="true"></span>
    <span class="fx-tslg__road" aria-hidden="true"></span>
    <span class="fx-tslg__tint" data-tint aria-hidden="true"></span>
    <span class="fx-tslg__vg" aria-hidden="true"></span>
    <span class="fx-tslg__title">Last light, ridge road</span>
  </div>
  <div class="fx-tslg__strip" role="radiogroup" aria-label="Grade presets" data-strip>
    ${lutHtml}
    <span class="fx-tslg__head" data-head aria-hidden="true"></span>
  </div>
  <div class="fx-tslg__row">
    <span class="fx-tslg__lab">Strength</span>
    <div class="fx-tslg__slider" data-slider role="slider" tabindex="0" aria-label="Grade strength" aria-valuemin="0" aria-valuemax="100" aria-valuenow="75">
      <span class="fx-tslg__track" aria-hidden="true"></span>
      <span class="fx-tslg__fill" aria-hidden="true"></span>
      <span class="fx-tslg__thumb" aria-hidden="true"></span>
    </div>
    <span class="fx-tslg__val" data-val>75%</span>
  </div>
</div>
`;

const css = `
.fx-tslg{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tslg,.fx-tslg *,.fx-tslg *::before,.fx-tslg *::after{box-sizing:border-box}
.fx-tslg__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:7px;padding:12px 16px 10px;background:radial-gradient(86% 82% at 50% 34%,#1E252C 0%,#13171C 60%,#0B0E12 100%)}
.fx-tslg__top{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-tslg__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-tslg__tag{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;color:rgba(196,207,216,.54);white-space:nowrap}
.fx-tslg__sample{position:relative;flex:1;min-height:0;border-radius:13px;overflow:hidden;border:1px solid rgba(230,237,243,.14);background:linear-gradient(180deg,#22344F 0%,#3A5474 30%,#9C6458 54%,#E8A566 66%,#2A303C 66.2%,#151A22 100%);box-shadow:0 16px 28px rgba(0,0,0,.4);will-change:filter}
.fx-tslg__sun{position:absolute;left:68%;top:38%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;z-index:2;background:radial-gradient(circle at 40% 36%,#FFF2D2 0%,#FFC77E 48%,#F08E4B 100%);box-shadow:0 0 30px 8px rgba(255,190,120,.55)}
.fx-tslg__hill{position:absolute;border-radius:50%;display:block}
.fx-tslg__hill--far{left:-8%;bottom:31%;width:68%;height:30%;background:#34465B}
.fx-tslg__hill--mid{right:-12%;bottom:31%;width:74%;height:25%;background:#253347}
.fx-tslg__hill--near{left:6%;bottom:-12%;width:92%;height:36%;background:#151A24}
.fx-tslg__road{position:absolute;left:42%;bottom:0;width:17%;height:34%;background:linear-gradient(180deg,rgba(24,26,32,0) 0%,rgba(22,24,30,.92) 26%,#11141A 100%);clip-path:polygon(42% 0,58% 0,100% 100%,0 100%)}
.fx-tslg__tint{position:absolute;inset:0;pointer-events:none;mix-blend-mode:soft-light}
.fx-tslg__vg{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 100% at 50% 46%,transparent 52%,rgba(8,10,14,.5) 100%)}
.fx-tslg__title{position:absolute;left:11px;bottom:8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.02em;color:rgba(255,248,238,.9);text-shadow:0 1px 3px rgba(0,0,0,.7)}
.fx-tslg__strip{position:relative;display:flex;gap:6px;padding-top:9px;flex:none}
.fx-tslg__lut{appearance:none;flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;min-height:44px;padding:4px 4px 5px;border-radius:9px;border:1px solid rgba(230,237,243,.14);background:rgba(230,237,243,.04);color:#AEB9C4;font-family:inherit;font-size:8.5px;font-weight:600;letter-spacing:-.005em;cursor:pointer;touch-action:manipulation;outline:none;white-space:nowrap;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tslg__lut:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tslg__lut:active{transform:scale(.95)}
@media (hover:hover){.fx-tslg__lut:hover{transform:translateY(-1px);border-color:rgba(230,237,243,.36);color:#F4F7F8}}
.fx-tslg__lut[aria-checked="true"]{color:#F4F7F8;border-color:rgba(244,162,97,.7);background:linear-gradient(180deg,rgba(244,162,97,.2),rgba(244,162,97,.06));box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 6px 14px rgba(0,0,0,.3)}
.fx-tslg__thumb{display:block;width:100%;height:22px;border-radius:5px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.22),inset 0 1px 0 rgba(255,255,255,.28)}
.lt0{background:linear-gradient(180deg,#3F5A7C 0%,#7C8CA8 46%,#D49A6C 56%,#3A3E4C 57%,#1B1A22 100%)}
.lt1{background:linear-gradient(180deg,#1F6E70 0%,#3E9E98 42%,#F0A45C 58%,#422C1F 60%,#141117 100%)}
.lt2{background:linear-gradient(180deg,#9CB2C4 0%,#C3D2DE 44%,#DDE2E2 58%,#5A6672 60%,#2A313A 100%)}
.lt3{background:linear-gradient(180deg,#7A3F7C 0%,#C2608E 42%,#F0A08C 58%,#4A2A44 60%,#1A1220 100%)}
.fx-tslg__head{position:absolute;top:0;left:0;width:30px;height:4px;border-radius:2px;background:linear-gradient(90deg,#FBD3A8,#F4A261);box-shadow:0 0 10px rgba(244,162,97,.7);transition:transform .34s cubic-bezier(.2,1.35,.3,1);pointer-events:none}
.fx-tslg__head::after{content:"";position:absolute;left:50%;top:3px;width:0;height:0;margin-left:-4px;border-left:4px solid transparent;border-right:4px solid transparent;border-top:4px solid #F4A261}
.fx-tslg__row{display:flex;align-items:center;gap:9px}
.fx-tslg__lab{width:52px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.02em;color:rgba(196,207,216,.7)}
.fx-tslg__slider{position:relative;flex:1;height:44px;cursor:pointer;outline:none;touch-action:none;border-radius:10px}
.fx-tslg__slider:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tslg__track,.fx-tslg__fill{position:absolute;left:0;top:50%;height:4px;margin-top:-2px;border-radius:2px}
.fx-tslg__track{right:0;background:rgba(230,237,243,.14)}
.fx-tslg__fill{width:calc(var(--v,75) * 1%);background:linear-gradient(90deg,#2DD4BF,#F4A261)}
.fx-tslg__thumb{position:absolute;left:calc(var(--v,75) * 1%);top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FBD3A8,#F4A261 56%,#9A5526);box-shadow:0 6px 12px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,240,220,.7);transition:transform .22s cubic-bezier(.2,1.5,.4,1)}
.fx-tslg__slider:active .fx-tslg__thumb{transform:scale(1.15)}
@media (hover:hover){.fx-tslg__slider:hover .fx-tslg__thumb{transform:scale(1.1)}}
.fx-tslg__val{width:34px;text-align:right;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.03em;color:#F4A261;font-variant-numeric:tabular-nums}
@container (max-width:390px){
  .fx-tslg__inner{padding:9px 10px 8px;gap:5px}
  .fx-tslg__read{font-size:7.5px}
  .fx-tslg__tag{display:none}
  .fx-tslg__lut{font-size:7px;padding:3px 2px 4px;gap:3px}
  .fx-tslg__thumb{height:17px}
  .fx-tslg__lab{width:46px;font-size:6.5px}
  .fx-tslg__val{width:28px;font-size:7px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tslg__lut,.fx-tslg__head,.fx-tslg__thumb{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tslg__inner absolute inset-0 flex flex-col gap-[7px] px-4 pb-2.5 pt-3" data-root>
  <div class="fx-tslg__top flex items-baseline justify-between gap-2.5">
    <p class="fx-tslg__read m-0 truncate font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Teal &amp; Amber · strength 75%</p>
    <span class="fx-tslg__tag font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.12em]">LUT · 4 looks</span>
  </div>
  <div class="fx-tslg__sample relative min-h-0 flex-1 overflow-hidden rounded-[13px]" data-sample>
    <span class="fx-tslg__sun absolute rounded-full" aria-hidden="true"></span>
    <span class="fx-tslg__hill fx-tslg__hill--far absolute" aria-hidden="true"></span>
    <span class="fx-tslg__hill fx-tslg__hill--mid absolute" aria-hidden="true"></span>
    <span class="fx-tslg__hill fx-tslg__hill--near absolute" aria-hidden="true"></span>
    <span class="fx-tslg__road absolute" aria-hidden="true"></span>
    <span class="fx-tslg__tint absolute inset-0" data-tint aria-hidden="true"></span>
    <span class="fx-tslg__vg absolute inset-0" aria-hidden="true"></span>
    <span class="fx-tslg__title absolute font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.02em]">Last light, ridge road</span>
  </div>
  <div class="fx-tslg__strip relative flex flex-none gap-1.5 pt-[9px]" role="radiogroup" aria-label="Grade presets" data-strip>
    ${lutHtml}
    <span class="fx-tslg__head absolute" data-head aria-hidden="true"></span>
  </div>
  <div class="fx-tslg__row flex items-center gap-[9px]">
    <span class="fx-tslg__lab w-[52px] font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.02em]">Strength</span>
    <div class="fx-tslg__slider relative h-11 flex-1 cursor-pointer touch-none rounded-[10px]" data-slider role="slider" tabindex="0" aria-label="Grade strength" aria-valuemin="0" aria-valuemax="100" aria-valuenow="75">
      <span class="fx-tslg__track absolute" aria-hidden="true"></span>
      <span class="fx-tslg__fill absolute" aria-hidden="true"></span>
      <span class="fx-tslg__thumb absolute size-[26px] rounded-full" aria-hidden="true"></span>
    </div>
    <span class="fx-tslg__val w-[34px] text-right font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.03em]" data-val>75%</span>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
const LUTS = [
    { name: 'Neutral', sat: 1, con: 1, sep: 0, hue: 0, bri: 1, tint: 'transparent', mix: 'normal' },
    { name: 'Teal & Amber', sat: 1.08, con: 1.15, sep: 0.3, hue: -16, bri: 1.0, tint: 'linear-gradient(180deg,rgba(45,212,191,.36) 0%,rgba(244,162,97,.36) 100%)', mix: 'soft-light' },
    { name: 'Nordic Mist', sat: 0.7, con: 0.93, sep: 0.08, hue: 6, bri: 1.12, tint: 'linear-gradient(180deg,rgba(190,220,235,.4) 0%,rgba(190,220,235,.12) 100%)', mix: 'screen' },
    { name: 'Dusk Rose', sat: 1.24, con: 1.08, sep: 0.36, hue: 312, bri: 0.98, tint: 'linear-gradient(180deg,rgba(244,120,170,.34) 0%,rgba(120,80,200,.28) 100%)', mix: 'soft-light' }
  ];

  const sample = root.querySelector('[data-sample]');
  const tint = root.querySelector('[data-tint]');
  const strip = root.querySelector('[data-strip]');
  const head = root.querySelector('[data-head]');
  const lutBtns = Array.from(root.querySelectorAll('[data-lut]'));
  const slider = root.querySelector('[data-slider]');
  const readEl = root.querySelector('[data-read]');
  const valEl = root.querySelector('[data-val]');
  let sel = 1;
  let strength = 75;
  let dragging = false;

  function placeHead() {
    const b = lutBtns[sel];
    if (!b) return;
    head.style.transform = 'translateX(' + (b.offsetLeft + b.offsetWidth / 2 - 15) + 'px)';
  }
  function paint() {
    const lut = LUTS[sel];
    const s = strength / 100;
    const sat = 1 + (lut.sat - 1) * s;
    const con = 1 + (lut.con - 1) * s;
    const sep = lut.sep * s;
    const hue = lut.hue * s;
    const bri = 1 + (lut.bri - 1) * s;
    sample.style.filter = 'saturate(' + sat.toFixed(3) + ') contrast(' + con.toFixed(3) + ') sepia(' + sep.toFixed(3) + ') hue-rotate(' + hue.toFixed(1) + 'deg) brightness(' + bri.toFixed(3) + ')';
    tint.style.background = lut.tint;
    tint.style.mixBlendMode = lut.mix;
    tint.style.opacity = lut.mix === 'normal' ? '0' : (s * 0.95).toFixed(3);
    lutBtns.forEach(function (b, i) {
      b.setAttribute('aria-checked', i === sel ? 'true' : 'false');
      b.setAttribute('tabindex', i === sel ? '0' : '-1');
    });
    slider.style.setProperty('--v', String(strength));
    slider.setAttribute('aria-valuenow', String(strength));
    slider.setAttribute('aria-valuetext', 'Grade strength ' + strength + ' percent');
    valEl.textContent = strength + '%';
    readEl.textContent = lut.name.replace('&', '&') + ' · strength ' + strength + '%';
    root.setAttribute('data-lut', String(sel));
    root.setAttribute('data-strength', String(strength));
    placeHead();
  }
  function pick(i, focus) {
    sel = Math.max(0, Math.min(LUTS.length - 1, i));
    paint();
    if (focus) lutBtns[sel].focus();
  }
  function onLutClick(e) { pick(Number(e.currentTarget.dataset.lut), false); }
  function onLutKey(e) {
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (sel + 1) % LUTS.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (sel + LUTS.length - 1) % LUTS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = LUTS.length - 1;
    if (next >= 0) { e.preventDefault(); pick(next, true); }
  }
  function setFromX(clientX) {
    const r = slider.getBoundingClientRect();
    const usable = Math.max(1, r.width - 26);
    strength = Math.round(Math.max(0, Math.min(1, (clientX - r.left - 13) / usable)) * 100);
    paint();
  }
  function onDown(e) {
    dragging = true;
    if (slider.setPointerCapture) slider.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
    e.preventDefault();
  }
  function onMove(e) { if (dragging) setFromX(e.clientX); }
  function onUp() { dragging = false; }
  function onKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { strength = Math.min(100, strength + 5); paint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { strength = Math.max(0, strength - 5); paint(); e.preventDefault(); }
    if (e.key === 'Home') { strength = 0; paint(); e.preventDefault(); }
    if (e.key === 'End') { strength = 100; paint(); e.preventDefault(); }
  }

  lutBtns.forEach(function (b) {
    b.addEventListener('click', onLutClick);
    b.addEventListener('keydown', onLutKey);
  });
  slider.addEventListener('pointerdown', onDown);
  slider.addEventListener('pointermove', onMove);
  slider.addEventListener('pointerup', onUp);
  slider.addEventListener('pointercancel', onUp);
  slider.addEventListener('keydown', onKey);
  paint();

  let ro = null;
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(placeHead);
    ro.observe(strip);
  } else {
    window.addEventListener('resize', placeHead);
  }

  return function () {
    lutBtns.forEach(function (b) {
      b.removeEventListener('click', onLutClick);
      b.removeEventListener('keydown', onLutKey);
    });
    slider.removeEventListener('pointerdown', onDown);
    slider.removeEventListener('pointermove', onMove);
    slider.removeEventListener('pointerup', onUp);
    slider.removeEventListener('pointercancel', onUp);
    slider.removeEventListener('keydown', onKey);
    if (ro) ro.disconnect(); else window.removeEventListener('resize', placeHead);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tslg',
  componentName: 'LutGradePresetStrip'
});

export const mount = component.mount;
export const code = component.code;
export default component;

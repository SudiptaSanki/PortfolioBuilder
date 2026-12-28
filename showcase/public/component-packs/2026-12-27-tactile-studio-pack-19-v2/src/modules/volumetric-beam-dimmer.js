import { define } from '../_kit.js';

/* 17 — Volumetric beam dimmer
   A dark room with a window slit and a diagonal shaft of dusty light. Two
   sliders drive it live: Beam sets the shaft opacity and floor pool, Spread
   opens or narrows the cone, and the colour pill flips the source between
   tungsten 3200 K and daylight 5600 K. Dust motes drift inside the cone. */

export const meta = {
  slug: 'volumetric-beam-dimmer',
  name: 'Volumetric beam dimmer',
  group: '7-FX Rendering Inspector Controls',
  use: 'Stage / atmosphere lighting control',
  pairing: 'Control beam intensity, cone spread and colour temperature for stage, window-light or fog presets with a live preview scene.',
  blurb: 'A dark room with a window slit and a diagonal shaft of dusty light. Drive it live — Beam sets shaft opacity and floor pool, Spread opens or narrows the cone, and the colour button flips the source between tungsten 3200 K and daylight 5600 K while dust drifts inside the cone.',
  hint: 'drag Beam and Spread · arrow keys step · flip the colour temperature',
  keyboard: 'Arrow keys step Beam ±4% and Spread ±2°; Home / End jump to min / max; the temperature button is a toggle with aria-pressed.',
  recipe: 'Both sliders expose aria-valuenow; the root sets data-temp (tung | day) and --beam RGB. Read those to drive your own renderer or CSS variables.'
};

const html = `
<div class="fx-tsvb__inner" data-root>
  <div class="fx-tsvb__top">
    <p class="fx-tsvb__read" data-read aria-live="polite">Beam 68% · spread 24° · tungsten</p>
    <button class="fx-tsvb__temp" type="button" data-temp aria-pressed="false">Tungsten 3200 K</button>
  </div>
  <div class="fx-tsvb__scene" aria-hidden="true">
    <span class="fx-tsvb__wall"></span>
    <span class="fx-tsvb__window"><i></i><i></i></span>
    <span class="fx-tsvb__beam" data-beam><i class="fx-tsvb__dust"></i></span>
    <span class="fx-tsvb__pool"></span>
    <span class="fx-tsvb__floor"></span>
  </div>
  <div class="fx-tsvb__controls">
    <div class="fx-tsvb__row">
      <span class="fx-tsvb__lab">Beam</span>
      <div class="fx-tsvb__slider" data-slider="intensity" role="slider" tabindex="0" aria-label="Beam intensity" aria-valuemin="0" aria-valuemax="100" aria-valuenow="68">
        <span class="fx-tsvb__track" aria-hidden="true"></span><span class="fx-tsvb__fill" aria-hidden="true"></span><span class="fx-tsvb__thumb" aria-hidden="true"></span>
      </div>
      <span class="fx-tsvb__val" data-val="intensity">68%</span>
    </div>
    <div class="fx-tsvb__row">
      <span class="fx-tsvb__lab">Spread</span>
      <div class="fx-tsvb__slider" data-slider="spread" role="slider" tabindex="0" aria-label="Beam spread" aria-valuemin="8" aria-valuemax="46" aria-valuenow="24">
        <span class="fx-tsvb__track" aria-hidden="true"></span><span class="fx-tsvb__fill" aria-hidden="true"></span><span class="fx-tsvb__thumb" aria-hidden="true"></span>
      </div>
      <span class="fx-tsvb__val" data-val="spread">24°</span>
    </div>
  </div>
</div>
`;

const css = `
.fx-tsvb{--beam:255,206,150;position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsvb,.fx-tsvb *,.fx-tsvb *::before,.fx-tsvb *::after{box-sizing:border-box}
.fx-tsvb__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:7px;padding:12px 16px 11px;background:radial-gradient(86% 82% at 50% 34%,#1C232A 0%,#12161B 60%,#0A0D11 100%)}
.fx-tsvb[data-temp="day"]{--beam:205,232,255}
.fx-tsvb__top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-tsvb__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-tsvb__temp{appearance:none;flex:none;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(244,162,97,.5);background:rgba(244,162,97,.13);color:#FBD3A8;font-family:inherit;font-size:11px;font-weight:600;white-space:nowrap;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tsvb__temp:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsvb__temp:active{transform:scale(.95)}
@media (hover:hover){.fx-tsvb__temp:hover{transform:translateY(-1px);background:rgba(230,237,243,.12);color:#F4F7F8}}
.fx-tsvb[data-temp="day"] .fx-tsvb__temp{border-color:rgba(125,211,252,.55);background:rgba(125,211,252,.14);color:#D8EEFF}
.fx-tsvb__scene{position:relative;flex:1;min-height:0;border-radius:14px;overflow:hidden;border:1px solid rgba(230,237,243,.1);background:linear-gradient(180deg,#161C24 0%,#10151B 100%)}
.fx-tsvb__wall{position:absolute;left:0;right:0;top:0;bottom:24%;background:linear-gradient(180deg,#1A212A 0%,#12171E 100%)}
.fx-tsvb__floor{position:absolute;left:-10%;right:-10%;bottom:-14%;height:44%;background:radial-gradient(ellipse at 50% 0%,#1D252E 0%,#0D1116 70%);transform:perspective(200px) rotateX(52deg);transform-origin:50% 0;border-top:1px solid rgba(230,237,243,.1)}
.fx-tsvb__window{position:absolute;left:7%;top:13%;width:18px;height:76px;display:flex;flex-direction:column;gap:5px;z-index:4}
.fx-tsvb__window i{display:block;flex:1;border-radius:3px;background:linear-gradient(180deg,#FFF9EF,var(--beam));box-shadow:0 0 22px 8px rgba(var(--beam),.85)}
.fx-tsvb__beam{--i:.68;--hw:24;position:absolute;left:8.5%;top:19%;width:104%;height:176px;transform-origin:0 50%;transform:rotate(16deg);clip-path:polygon(0 46%,0 54%,100% calc(50% - var(--hw) * 1.1%),100% calc(50% + var(--hw) * 1.1%));background:linear-gradient(90deg,rgba(var(--beam),1) 0%,rgba(var(--beam),.66) 22%,rgba(var(--beam),.24) 60%,rgba(var(--beam),0) 100%);opacity:var(--i);filter:blur(.7px);mix-blend-mode:screen;z-index:2;transition:opacity .28s ease-out,clip-path .28s ease-out;overflow:hidden}
.fx-tsvb__dust{position:absolute;inset:0;display:block;background-image:radial-gradient(circle,rgba(255,246,232,.9) 0 1px,transparent 1.7px),radial-gradient(circle,rgba(255,246,232,.6) 0 1px,transparent 1.6px);background-size:38px 27px,53px 41px;background-position:0 0,17px 11px;opacity:.62;animation:fx-tsvb-drift 9s linear infinite}
@keyframes fx-tsvb-drift{0%{transform:translate(0,0)}50%{transform:translate(22px,-7px)}100%{transform:translate(44px,0)}}
.fx-tsvb__pool{position:absolute;right:4%;bottom:6%;width:170px;height:38px;border-radius:50%;background:radial-gradient(ellipse,rgba(var(--beam),.6) 0%,rgba(var(--beam),.16) 48%,transparent 74%);filter:blur(7px);opacity:calc(var(--i) * .9);mix-blend-mode:screen;z-index:2;transition:opacity .28s ease-out}
.fx-tsvb__controls{display:flex;flex-direction:column;gap:0}
.fx-tsvb__row{display:flex;align-items:center;gap:9px}
.fx-tsvb__lab{width:46px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.02em;color:rgba(196,207,216,.7)}
.fx-tsvb__slider{position:relative;flex:1;height:44px;cursor:pointer;outline:none;touch-action:none;border-radius:10px}
.fx-tsvb__slider:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsvb__track,.fx-tsvb__fill{position:absolute;left:0;top:50%;height:4px;margin-top:-2px;border-radius:2px}
.fx-tsvb__track{right:0;background:rgba(230,237,243,.14)}
.fx-tsvb__fill{width:calc(var(--p,50) * 1%);background:linear-gradient(90deg,rgba(var(--beam),.35),rgb(var(--beam)))}
.fx-tsvb__thumb{position:absolute;left:calc(var(--p,50) * 1%);top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FFFFFF,#C9D4DC 44%,#7B8894 100%);box-shadow:0 6px 12px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.8);transition:transform .22s cubic-bezier(.2,1.5,.4,1)}
.fx-tsvb__slider:active .fx-tsvb__thumb{transform:scale(1.15)}
@media (hover:hover){.fx-tsvb__slider:hover .fx-tsvb__thumb{transform:scale(1.1)}}
.fx-tsvb__val{width:36px;text-align:right;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.03em;color:#F4A261;font-variant-numeric:tabular-nums}
.fx-tsvb[data-temp="day"] .fx-tsvb__val{color:#9BD8FF}
@container (max-width:390px){
  .fx-tsvb__inner{padding:9px 10px 8px;gap:5px}
  .fx-tsvb__read{font-size:7px}
  .fx-tsvb__temp{padding:0 11px;font-size:10px}
  .fx-tsvb__lab{width:40px;font-size:6.5px}
  .fx-tsvb__val{width:30px;font-size:7px}
  .fx-tsvb__beam{height:150px;top:18%}
  .fx-tsvb__pool{width:130px;height:30px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsvb__dust{animation:none}
  .fx-tsvb__beam,.fx-tsvb__pool,.fx-tsvb__temp,.fx-tsvb__thumb{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tsvb__inner absolute inset-0 flex flex-col gap-[7px] px-4 pb-[11px] pt-3" data-root>
  <div class="fx-tsvb__top flex items-center justify-between gap-2.5">
    <p class="fx-tsvb__read m-0 truncate font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Beam 68% · spread 24° · tungsten</p>
    <button class="fx-tsvb__temp min-h-11 flex-none cursor-pointer touch-manipulation whitespace-nowrap rounded-full px-3.5 text-[11px] font-semibold" type="button" data-temp aria-pressed="false">Tungsten 3200 K</button>
  </div>
  <div class="fx-tsvb__scene relative min-h-0 flex-1 overflow-hidden rounded-[14px]" aria-hidden="true">
    <span class="fx-tsvb__wall absolute"></span>
    <span class="fx-tsvb__window absolute flex flex-col gap-[5px]"><i></i><i></i></span>
    <span class="fx-tsvb__beam absolute" data-beam><i class="fx-tsvb__dust block"></i></span>
    <span class="fx-tsvb__pool absolute"></span>
    <span class="fx-tsvb__floor absolute"></span>
  </div>
  <div class="fx-tsvb__controls flex flex-col">
    <div class="fx-tsvb__row flex items-center gap-[9px]">
      <span class="fx-tsvb__lab w-[46px] font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.02em]">Beam</span>
      <div class="fx-tsvb__slider relative h-11 flex-1 cursor-pointer touch-none rounded-[10px]" data-slider="intensity" role="slider" tabindex="0" aria-label="Beam intensity" aria-valuemin="0" aria-valuemax="100" aria-valuenow="68">
        <span class="fx-tsvb__track absolute" aria-hidden="true"></span><span class="fx-tsvb__fill absolute" aria-hidden="true"></span><span class="fx-tsvb__thumb absolute size-[26px] rounded-full" aria-hidden="true"></span>
      </div>
      <span class="fx-tsvb__val w-9 text-right font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.03em]" data-val="intensity">68%</span>
    </div>
    <div class="fx-tsvb__row flex items-center gap-[9px]">
      <span class="fx-tsvb__lab w-[46px] font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.02em]">Spread</span>
      <div class="fx-tsvb__slider relative h-11 flex-1 cursor-pointer touch-none rounded-[10px]" data-slider="spread" role="slider" tabindex="0" aria-label="Beam spread" aria-valuemin="8" aria-valuemax="46" aria-valuenow="24">
        <span class="fx-tsvb__track absolute" aria-hidden="true"></span><span class="fx-tsvb__fill absolute" aria-hidden="true"></span><span class="fx-tsvb__thumb absolute size-[26px] rounded-full" aria-hidden="true"></span>
      </div>
      <span class="fx-tsvb__val w-9 text-right font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.03em]" data-val="spread">24°</span>
    </div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const beam = root.querySelector('[data-beam]');
  const tempBtn = root.querySelector('[data-temp]');
  const readEl = root.querySelector('[data-read]');
  const sliders = {
    intensity: { el: root.querySelector('[data-slider="intensity"]'), min: 0, max: 100, v: 68 },
    spread: { el: root.querySelector('[data-slider="spread"]'), min: 8, max: 46, v: 24 }
  };
  const vals = {
    intensity: root.querySelector('[data-val="intensity"]'),
    spread: root.querySelector('[data-val="spread"]')
  };
  let day = false;
  const drag = { intensity: false, spread: false };

  function paint() {
    const i = sliders.intensity.v;
    const s = sliders.spread.v;
    beam.style.setProperty('--i', (i / 100).toFixed(2));
    beam.style.setProperty('--hw', String(s));
    root.style.setProperty('--i', (i / 100).toFixed(2));
    Object.keys(sliders).forEach(function (k) {
      const sl = sliders[k];
      const pct = ((sl.v - sl.min) / (sl.max - sl.min)) * 100;
      sl.el.style.setProperty('--p', pct.toFixed(1));
      sl.el.setAttribute('aria-valuenow', String(sl.v));
    });
    vals.intensity.textContent = i + '%';
    vals.spread.textContent = s + '°';
    root.setAttribute('data-temp', day ? 'day' : 'tung');
    tempBtn.setAttribute('aria-pressed', day ? 'true' : 'false');
    tempBtn.textContent = day ? 'Daylight 5600 K' : 'Tungsten 3200 K';
    readEl.textContent = 'Beam ' + i + '% · spread ' + s + '° · ' + (day ? 'daylight' : 'tungsten');
  }
  function setFromX(key, clientX) {
    const sl = sliders[key];
    const r = sl.el.getBoundingClientRect();
    const usable = Math.max(1, r.width - 26);
    const t = Math.max(0, Math.min(1, (clientX - r.left - 13) / usable));
    sl.v = Math.round(sl.min + t * (sl.max - sl.min));
    paint();
  }
  function bind(key) {
    const sl = sliders[key];
    sl.down = function (e) {
      drag[key] = true;
      if (sl.el.setPointerCapture) sl.el.setPointerCapture(e.pointerId);
      setFromX(key, e.clientX);
      e.preventDefault();
    };
    sl.move = function (e) { if (drag[key]) setFromX(key, e.clientX); };
    sl.up = function () { drag[key] = false; };
    sl.keys = function (e) {
      const step = key === 'intensity' ? 4 : 2;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { sl.v = Math.min(sl.max, sl.v + step); paint(); e.preventDefault(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { sl.v = Math.max(sl.min, sl.v - step); paint(); e.preventDefault(); }
      if (e.key === 'Home') { sl.v = sl.min; paint(); e.preventDefault(); }
      if (e.key === 'End') { sl.v = sl.max; paint(); e.preventDefault(); }
    };
    sl.el.addEventListener('pointerdown', sl.down);
    sl.el.addEventListener('pointermove', sl.move);
    sl.el.addEventListener('pointerup', sl.up);
    sl.el.addEventListener('pointercancel', sl.up);
    sl.el.addEventListener('keydown', sl.keys);
  }
  function onTemp() { day = !day; paint(); }
  bind('intensity');
  bind('spread');
  tempBtn.addEventListener('click', onTemp);
  paint();

  return function () {
    Object.keys(sliders).forEach(function (k) {
      const sl = sliders[k];
      sl.el.removeEventListener('pointerdown', sl.down);
      sl.el.removeEventListener('pointermove', sl.move);
      sl.el.removeEventListener('pointerup', sl.up);
      sl.el.removeEventListener('pointercancel', sl.up);
      sl.el.removeEventListener('keydown', sl.keys);
    });
    tempBtn.removeEventListener('click', onTemp);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsvb',
  componentName: 'VolumetricBeamDimmer'
});

export const mount = component.mount;
export const code = component.code;
export default component;

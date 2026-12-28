import { define } from '../_kit.js';

/* 05 — Ink drum toggle bar
   A risograph drum proof split into three real ink passes — Pink, Blue and
   Yellow — each with its own switch, plus a live drift slider that registers
   the drums off-centre. Layers multiply over the paper, so switching inks
   genuinely reprints the sheet. */

export const meta = {
  slug: 'ink-drum-toggle-bar',
  name: 'Ink drum toggle bar',
  group: 'Studio Instruments & Switches',
  use: 'Print layer / channel mixer',
  pairing: 'Let users switch ink plates or image channels on and off, and nudge a registration offset — a riso-proof layer mixer.',
  blurb: 'A risograph drum proof built from three multiply-blended ink passes — Pink, Blue and Yellow — each on its own switch, plus a drift slider that registers the drums off-centre. Toggle an ink and the paper reprints live; drag Drift to misalign every pass.',
  hint: 'flip the ink switches · drag Drift or use arrow keys',
  keyboard: 'Space / Enter toggles each ink switch; Arrow keys step Drift by 1 px; Home / End jump to 0 / 12 px.',
  recipe: 'Root exposes data-pink, data-blue and data-yellow (on | off); the slider sets aria-valuenow. Swap the --c values to recolour each ink pass without touching setup().'
};

const ART = (
  '<svg class="fx-tsid__art" viewBox="0 0 300 170" aria-hidden="true">' +
  '<circle cx="128" cy="84" r="52" fill="none" stroke="currentColor" stroke-width="15"/>' +
  '<circle cx="128" cy="84" r="24" fill="currentColor"/>' +
  '<circle cx="128" cy="84" r="40" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 6"/>' +
  '<path d="M34 84 H262 M128 20 V154" stroke="currentColor" stroke-width="2.4"/>' +
  '<path d="M52 40 L216 132 M216 40 L52 132" stroke="currentColor" stroke-width="1.6" opacity=".75"/>' +
  '<g fill="currentColor"><circle cx="228" cy="34" r="4"/><circle cx="242" cy="34" r="4"/><circle cx="256" cy="34" r="4"/><circle cx="270" cy="34" r="4"/><circle cx="228" cy="48" r="4"/><circle cx="242" cy="48" r="4"/><circle cx="256" cy="48" r="4"/><circle cx="270" cy="48" r="4"/><circle cx="228" cy="62" r="4"/><circle cx="242" cy="62" r="4"/><circle cx="256" cy="62" r="4"/><circle cx="270" cy="62" r="4"/></g>' +
  '<path d="M228 128 h46 M228 136 h34 M228 144 h40" stroke="currentColor" stroke-width="4"/>' +
  '<text x="228" y="116" font-size="11" font-weight="700" letter-spacing="2" fill="currentColor" font-family="ui-monospace,monospace">RISO 05</text>' +
  '</svg>'
);

const html = `
<div class="fx-tsid__inner" data-root>
  <div class="fx-tsid__top">
    <p class="fx-tsid__read" data-read aria-live="polite">Pink + Yellow · 2 passes · drift 3px</p>
    <span class="fx-tsid__stock">Stock 120 gsm</span>
  </div>
  <div class="fx-tsid__stage">
    <div class="fx-tsid__paper" data-paper>
      <div class="fx-tsid__ink fx-tsid__ink--pink" data-ink="pink" aria-hidden="true">${ART}</div>
      <div class="fx-tsid__ink fx-tsid__ink--blue" data-ink="blue" aria-hidden="true">${ART}</div>
      <div class="fx-tsid__ink fx-tsid__ink--yellow" data-ink="yellow" aria-hidden="true">${ART}</div>
      <span class="fx-tsid__reg" aria-hidden="true"></span>
    </div>
  </div>
  <div class="fx-tsid__inks" role="group" aria-label="Ink passes">
    <button class="fx-tsid__chip fx-tsid__chip--pink" type="button" role="switch" aria-checked="true" data-ink-btn="pink"><i aria-hidden="true"></i>Pink</button>
    <button class="fx-tsid__chip fx-tsid__chip--blue" type="button" role="switch" aria-checked="false" data-ink-btn="blue"><i aria-hidden="true"></i>Blue</button>
    <button class="fx-tsid__chip fx-tsid__chip--yellow" type="button" role="switch" aria-checked="true" data-ink-btn="yellow"><i aria-hidden="true"></i>Yellow</button>
  </div>
  <div class="fx-tsid__drift">
    <span class="fx-tsid__dlabel">Drift</span>
    <div class="fx-tsid__slider" data-slider role="slider" tabindex="0" aria-label="Plate registration drift in pixels" aria-valuemin="0" aria-valuemax="12" aria-valuenow="3">
      <span class="fx-tsid__track" aria-hidden="true"></span>
      <span class="fx-tsid__fill" aria-hidden="true"></span>
      <span class="fx-tsid__thumb" aria-hidden="true"></span>
    </div>
    <span class="fx-tsid__dval" data-dval>3 px</span>
  </div>
</div>
`;

const css = `
.fx-tsid{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsid,.fx-tsid *,.fx-tsid *::before,.fx-tsid *::after{box-sizing:border-box}
.fx-tsid__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:9px;padding:14px 16px 13px;background:radial-gradient(86% 80% at 50% 34%,#1C232A 0%,#13171C 60%,#0C0F13 100%)}
.fx-tsid__top{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-tsid__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-tsid__stock{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;color:rgba(196,207,216,.54);white-space:nowrap}
.fx-tsid__stage{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.fx-tsid__paper{--d:3;position:relative;width:min(100%,372px);aspect-ratio:300/170;max-height:100%;border-radius:5px;background:linear-gradient(170deg,#F3F1EA 0%,#E7E4DB 100%);box-shadow:0 20px 36px rgba(0,0,0,.46),inset 0 0 0 1px rgba(30,40,38,.14);overflow:hidden}
.fx-tsid__paper::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 90% at 20% 0%,rgba(255,255,255,.3),transparent 46%),linear-gradient(180deg,transparent 70%,rgba(50,44,30,.08))}
.fx-tsid__paper.is-jolt{animation:fx-tsid-jolt .32s ease-out}
@keyframes fx-tsid-jolt{0%{transform:translate(0,0) rotate(0)}30%{transform:translate(1.5px,-1px) rotate(-.3deg)}60%{transform:translate(-1px,1px) rotate(.2deg)}100%{transform:translate(0,0) rotate(0)}}
.fx-tsid__ink{position:absolute;inset:0;color:var(--c);mix-blend-mode:multiply;opacity:0;transform:translate(calc(var(--d) * var(--k) * 1px),calc(var(--d) * var(--k) * .55px));transition:opacity .3s ease-out,transform .28s cubic-bezier(.2,1.2,.3,1);will-change:transform}
.fx-tsid__ink--pink{--c:#FF4FA3;--k:-1}
.fx-tsid__ink--blue{--c:#2E7BE6;--k:.45}
.fx-tsid__ink--yellow{--c:#FFD23F;--k:1.35}
.fx-tsid[data-pink="on"] .fx-tsid__ink--pink,.fx-tsid[data-blue="on"] .fx-tsid__ink--blue,.fx-tsid[data-yellow="on"] .fx-tsid__ink--yellow{opacity:.92}
.fx-tsid__art{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-tsid__reg{position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;border:1px solid rgba(20,30,28,.34)}
.fx-tsid__inks{display:flex;gap:7px}
.fx-tsid__chip{appearance:none;flex:1;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 8px;border-radius:12px;border:1px solid rgba(230,237,243,.14);background:rgba(230,237,243,.04);color:#AEB9C4;font-family:inherit;font-size:11.5px;font-weight:600;letter-spacing:-.01em;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1),box-shadow .22s}
.fx-tsid__chip i{display:block;width:11px;height:11px;border-radius:3px;background:var(--c);opacity:.36;transition:opacity .22s,transform .3s cubic-bezier(.2,1.5,.4,1)}
.fx-tsid__chip--pink{--c:#FF4FA3}
.fx-tsid__chip--blue{--c:#2E7BE6}
.fx-tsid__chip--yellow{--c:#FFD23F}
.fx-tsid__chip[aria-checked="true"]{color:#F4F7F8;border-color:var(--c);background:linear-gradient(180deg,rgba(230,237,243,.12),rgba(230,237,243,.04));box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 6px 14px rgba(0,0,0,.34)}
.fx-tsid__chip[aria-checked="true"] i{opacity:1;transform:scale(1.12);box-shadow:0 0 0 2px rgba(18,21,26,.6),0 0 10px var(--c)}
.fx-tsid__chip:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsid__chip:active{transform:scale(.95)}
@media (hover:hover){.fx-tsid__chip:hover{transform:translateY(-1px);border-color:rgba(230,237,243,.34);color:#F4F7F8}}
.fx-tsid__drift{display:flex;align-items:center;gap:9px}
.fx-tsid__dlabel{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(196,207,216,.66)}
.fx-tsid__slider{position:relative;flex:1;height:44px;cursor:pointer;outline:none;touch-action:none;border-radius:10px}
.fx-tsid__slider:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsid__track,.fx-tsid__fill{position:absolute;left:0;right:0;top:50%;height:4px;margin-top:-2px;border-radius:2px}
.fx-tsid__track{background:rgba(230,237,243,.14)}
.fx-tsid__fill{background:linear-gradient(90deg,#2DD4BF,#F4A261);right:auto;width:calc(var(--v,3) / 12 * 100%)}
.fx-tsid__thumb{position:absolute;top:50%;left:calc(var(--v,3) / 12 * 100%);width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FBD3A8,#F4A261 56%,#9A5526);box-shadow:0 6px 12px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,240,220,.7);transition:transform .22s cubic-bezier(.2,1.5,.4,1)}
.fx-tsid__slider:active .fx-tsid__thumb{transform:scale(1.16)}
.fx-tsid__dval{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;color:#F4A261;min-width:34px;text-align:right;font-variant-numeric:tabular-nums}
@container (max-width:390px){
  .fx-tsid__inner{padding:10px;gap:7px}
  .fx-tsid__read{font-size:7.5px}
  .fx-tsid__stock{display:none}
  .fx-tsid__chip{font-size:10.5px;gap:5px;min-height:44px}
  .fx-tsid__dval{font-size:7.5px;min-width:28px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsid__ink,.fx-tsid__chip,.fx-tsid__chip i,.fx-tsid__thumb{transition:none !important}
  .fx-tsid__paper.is-jolt{animation:none}
}
`;

const twHtml = `
<div class="fx-tsid__inner absolute inset-0 flex flex-col gap-2 px-4 pb-3 pt-3.5" data-root>
  <div class="fx-tsid__top flex items-baseline justify-between gap-2.5">
    <p class="fx-tsid__read m-0 truncate font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Pink + Yellow · 2 passes · drift 3px</p>
    <span class="fx-tsid__stock font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.12em]">Stock 120 gsm</span>
  </div>
  <div class="fx-tsid__stage relative flex min-h-0 flex-1 items-center justify-center">
    <div class="fx-tsid__paper relative aspect-[300/170] max-h-full w-full max-w-[372px] overflow-hidden rounded-[5px]" data-paper>
      <div class="fx-tsid__ink fx-tsid__ink--pink absolute inset-0" data-ink="pink" aria-hidden="true">${ART}</div>
      <div class="fx-tsid__ink fx-tsid__ink--blue absolute inset-0" data-ink="blue" aria-hidden="true">${ART}</div>
      <div class="fx-tsid__ink fx-tsid__ink--yellow absolute inset-0" data-ink="yellow" aria-hidden="true">${ART}</div>
      <span class="fx-tsid__reg absolute left-1/2 top-1/2" aria-hidden="true"></span>
    </div>
  </div>
  <div class="fx-tsid__inks flex gap-[7px]" role="group" aria-label="Ink passes">
    <button class="fx-tsid__chip fx-tsid__chip--pink inline-flex min-h-11 flex-1 cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-xl px-2 text-[11.5px] font-semibold" type="button" role="switch" aria-checked="true" data-ink-btn="pink"><i aria-hidden="true"></i>Pink</button>
    <button class="fx-tsid__chip fx-tsid__chip--blue inline-flex min-h-11 flex-1 cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-xl px-2 text-[11.5px] font-semibold" type="button" role="switch" aria-checked="false" data-ink-btn="blue"><i aria-hidden="true"></i>Blue</button>
    <button class="fx-tsid__chip fx-tsid__chip--yellow inline-flex min-h-11 flex-1 cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-xl px-2 text-[11.5px] font-semibold" type="button" role="switch" aria-checked="true" data-ink-btn="yellow"><i aria-hidden="true"></i>Yellow</button>
  </div>
  <div class="fx-tsid__drift flex items-center gap-2.5">
    <span class="fx-tsid__dlabel font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.12em]">Drift</span>
    <div class="fx-tsid__slider relative h-11 flex-1 cursor-pointer touch-none rounded-[10px]" data-slider role="slider" tabindex="0" aria-label="Plate registration drift in pixels" aria-valuemin="0" aria-valuemax="12" aria-valuenow="3">
      <span class="fx-tsid__track absolute left-0 right-0 top-1/2 h-1 rounded-sm" aria-hidden="true"></span>
      <span class="fx-tsid__fill absolute top-1/2 h-1 rounded-sm" aria-hidden="true"></span>
      <span class="fx-tsid__thumb absolute top-1/2 size-[26px] rounded-full" aria-hidden="true"></span>
    </div>
    <span class="fx-tsid__dval min-w-[34px] text-right font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.04em]" data-dval>3 px</span>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const paper = root.querySelector('[data-paper]');
  const slider = root.querySelector('[data-slider]');
  const dvalEl = root.querySelector('[data-dval]');
  const readEl = root.querySelector('[data-read]');
  const inks = { pink: true, blue: false, yellow: true };
  const NAMES = { pink: 'Pink', blue: 'Blue', yellow: 'Yellow' };
  let drift = 3;
  let dragging = false;
  let joltTimer = 0;

  function jolt() {
    paper.classList.remove('is-jolt');
    void paper.offsetWidth;
    paper.classList.add('is-jolt');
    if (joltTimer) window.clearTimeout(joltTimer);
    joltTimer = window.setTimeout(function () { paper.classList.remove('is-jolt'); }, 360);
  }
  function paint() {
    root.setAttribute('data-pink', inks.pink ? 'on' : 'off');
    root.setAttribute('data-blue', inks.blue ? 'on' : 'off');
    root.setAttribute('data-yellow', inks.yellow ? 'on' : 'off');
    root.querySelectorAll('[data-ink-btn]').forEach(function (b) {
      b.setAttribute('aria-checked', inks[b.dataset.inkBtn] ? 'true' : 'false');
    });
    paper.style.setProperty('--d', String(drift));
    slider.style.setProperty('--v', String(drift));
    slider.setAttribute('aria-valuenow', String(drift));
    slider.setAttribute('aria-valuetext', drift + ' pixels drift');
    dvalEl.textContent = drift + ' px';
    const on = ['pink', 'blue', 'yellow'].filter(function (k) { return inks[k]; }).map(function (k) { return NAMES[k]; });
    readEl.textContent = on.length ? on.join(' + ') + ' · ' + on.length + (on.length === 1 ? ' pass' : ' passes') + ' · drift ' + drift + 'px' : 'Blank sheet · 0 passes · drift ' + drift + 'px';
  }
  function onInk(e) {
    const k = e.currentTarget.dataset.inkBtn;
    inks[k] = !inks[k];
    paint();
    jolt();
  }
  function setFromX(clientX) {
    const r = slider.getBoundingClientRect();
    const usable = Math.max(1, r.width - 26);
    drift = Math.round(Math.max(0, Math.min(1, (clientX - r.left - 13) / usable)) * 12);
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
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { drift = Math.min(12, drift + 1); paint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { drift = Math.max(0, drift - 1); paint(); e.preventDefault(); }
    if (e.key === 'Home') { drift = 0; paint(); e.preventDefault(); }
    if (e.key === 'End') { drift = 12; paint(); e.preventDefault(); }
  }

  const chips = root.querySelectorAll('[data-ink-btn]');
  chips.forEach(function (b) { b.addEventListener('click', onInk); });
  slider.addEventListener('pointerdown', onDown);
  slider.addEventListener('pointermove', onMove);
  slider.addEventListener('pointerup', onUp);
  slider.addEventListener('pointercancel', onUp);
  slider.addEventListener('keydown', onKey);
  slider.style.setProperty('--v', String(drift));
  paint();

  return function () {
    if (joltTimer) window.clearTimeout(joltTimer);
    chips.forEach(function (b) { b.removeEventListener('click', onInk); });
    slider.removeEventListener('pointerdown', onDown);
    slider.removeEventListener('pointermove', onMove);
    slider.removeEventListener('pointerup', onUp);
    slider.removeEventListener('pointercancel', onUp);
    slider.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsid',
  componentName: 'InkDrumToggleBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;

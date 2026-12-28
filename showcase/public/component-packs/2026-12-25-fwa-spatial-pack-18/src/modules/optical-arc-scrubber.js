import { define } from '../_kit.js';

/* 04 — Optical arc scrubber
   A curved optical timeline: the arc fills with light as the pointer drags
   across it or the arrow keys step, and six chapter ticks sit on the curve.
   Ticking a chapter jumps the scrubber and updates the large label. */

export const meta = {
  slug: 'optical-arc-scrubber',
  name: 'Optical arc scrubber',
  group: 'Spatial Archives & Media Cases',
  blurb: 'A curved optical timeline that fills with light as you drag across the arc or step with the arrow keys. Six chapter ticks sit along the curve; picking one jumps the scrubber and updates the large year and chapter line.',
  hint: 'drag across the arc · click a tick · arrow keys step'
};

const STOPS = [
  { label: 'First press', year: '2021', note: 'MiniDisc run of 60' },
  { label: 'Harbour loops', year: '2022', note: 'Glass Orchard sessions' },
  { label: 'Low tide', year: '2023', note: 'Cassette + field notes' },
  { label: 'Night ferry', year: '2024', note: 'Clear vinyl, mastered twice' },
  { label: 'Paper satellites', year: '2025', note: 'Jewel case + 24-page zine' },
  { label: 'Open archive', year: '2026', note: 'Everything, unzipped' }
];

const tickHtml = STOPS.map(function (s, i) {
  return '<button class="fx-oas__tick" type="button" data-tick="' + i + '" aria-label="' + s.label + ', ' + s.year + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '"><i></i></button>';
}).join('');

const html = `
<div class="fx-oas__inner" data-root>
  <div class="fx-oas__head">
    <p class="fx-oas__year" data-year>2021</p>
    <div class="fx-oas__lines">
      <strong data-label>First press</strong>
      <span data-note>MiniDisc run of 60</span>
    </div>
  </div>
  <div class="fx-oas__arcwrap" data-arc tabindex="0" role="slider" aria-label="Archive timeline" aria-valuemin="0" aria-valuemax="5" aria-valuenow="0">
    <svg class="fx-oas__svg" viewBox="0 0 600 210" preserveAspectRatio="none" aria-hidden="true">
      <path class="fx-oas__track" d="M 24 186 Q 300 -34 576 186" pathLength="100" fill="none" stroke="rgba(234,240,246,.16)" stroke-width="3" stroke-linecap="round"/>
      <path class="fx-oas__fill" data-fill d="M 24 186 Q 300 -34 576 186" pathLength="100" fill="none" stroke="url(#fx-oas-grad)" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 100"/>
      <defs>
        <linearGradient id="fx-oas-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#7DD3FC"/>
          <stop offset="0.55" stop-color="#FDE68A"/>
          <stop offset="1" stop-color="#F59E0B"/>
        </linearGradient>
      </defs>
    </svg>
    <div class="fx-oas__ticks">
${tickHtml}
    </div>
    <span class="fx-oas__knob" data-knob aria-hidden="true"></span>
  </div>
  <p class="fx-oas__hint">Drag the arc or pick a chapter tick</p>
</div>
`;

const css = `
.fx-oas{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-oas,.fx-oas *,.fx-oas *::before,.fx-oas *::after{box-sizing:border-box}
.fx-oas__inner{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;gap:8px;padding:18px 18px 14px;background:radial-gradient(86% 78% at 50% 30%,#162130 0%,#0C0F14 60%,#080B10 100%)}
.fx-oas__head{display:flex;align-items:flex-end;gap:16px}
.fx-oas__year{margin:0;font-size:54px;line-height:.86;font-weight:700;letter-spacing:-.055em;color:#F6F8FB;font-variant-numeric:tabular-nums}
.fx-oas__lines{display:flex;flex-direction:column;gap:3px;padding-bottom:4px;min-width:0}
.fx-oas__lines strong{font-size:14px;font-weight:650;letter-spacing:-.025em;color:#FDE68A}
.fx-oas__lines span{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;color:#7DD3FC;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-oas__arcwrap{position:relative;height:192px;flex:none;cursor:ew-resize;outline:none;touch-action:none;border-radius:16px;border:1px solid rgba(234,240,246,.07);background:repeating-linear-gradient(0deg,rgba(234,240,246,.035) 0 1px,transparent 1px 32px)}
.fx-oas__arcwrap:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-oas__svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.fx-oas__fill{transition:stroke-dasharray .26s cubic-bezier(.2,.9,.25,1)}
.fx-oas__ticks{position:absolute;inset:0}
.fx-oas__tick{appearance:none;position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;outline:none;display:grid;place-items:center;touch-action:manipulation}
.fx-oas__tick i{display:block;width:11px;height:11px;border-radius:50%;border:1.5px solid rgba(234,240,246,.5);background:#0C0F14;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,box-shadow .3s}
.fx-oas__tick:focus-visible i{outline:2px solid #F59E0B;outline-offset:3px}
@media (hover:hover){.fx-oas__tick:hover i{transform:scale(1.35);border-color:#FDE68A;background:#2A1D08}}
.fx-oas__tick[aria-pressed="true"] i{transform:scale(1.3);background:#F59E0B;border-color:#FDE68A;box-shadow:0 0 0 4px rgba(245,158,11,.22),0 0 14px rgba(245,158,11,.6)}
.fx-oas__knob{position:absolute;left:0;top:0;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#FEF3C7;border:2px solid #F59E0B;box-shadow:0 0 0 5px rgba(245,158,11,.2),0 0 22px rgba(245,158,11,.7);pointer-events:none;transition:left .22s cubic-bezier(.2,.9,.25,1),top .22s cubic-bezier(.2,.9,.25,1)}
.fx-oas__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-oas__inner{padding:12px 12px 10px}
  .fx-oas__year{font-size:42px}
  .fx-oas__arcwrap{height:164px}
  .fx-oas__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-oas__fill,.fx-oas__knob,.fx-oas__tick i{transition:none !important}
}
`;

const twHtml = `
<div class="fx-oas__inner absolute inset-0 flex flex-col justify-between gap-2 p-4" data-root>
  <div class="fx-oas__head flex items-end gap-4">
    <p class="fx-oas__year m-0 text-[54px] font-bold leading-[0.86]" data-year>2021</p>
    <div class="fx-oas__lines flex min-w-0 flex-col gap-0.5 pb-1">
      <strong class="text-sm font-semibold" data-label>First press</strong>
      <span class="truncate font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em]" data-note>MiniDisc run of 60</span>
    </div>
  </div>
  <div class="fx-oas__arcwrap relative h-[192px] flex-none cursor-ew-resize touch-none rounded-2xl" data-arc tabindex="0" role="slider" aria-label="Archive timeline" aria-valuemin="0" aria-valuemax="5" aria-valuenow="0">
    <svg class="fx-oas__svg absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 600 210" preserveAspectRatio="none" aria-hidden="true">
      <path class="fx-oas__track" d="M 24 186 Q 300 -34 576 186" pathLength="100" fill="none" stroke="rgba(234,240,246,.16)" stroke-width="3" stroke-linecap="round"/>
      <path class="fx-oas__fill" data-fill d="M 24 186 Q 300 -34 576 186" pathLength="100" fill="none" stroke="url(#fx-oas-grad-tw)" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 100"/>
      <defs>
        <linearGradient id="fx-oas-grad-tw" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#7DD3FC"/>
          <stop offset="0.55" stop-color="#FDE68A"/>
          <stop offset="1" stop-color="#F59E0B"/>
        </linearGradient>
      </defs>
    </svg>
    <div class="fx-oas__ticks absolute inset-0">
${tickHtml}
    </div>
    <span class="fx-oas__knob pointer-events-none absolute left-0 top-0" data-knob aria-hidden="true"></span>
  </div>
  <p class="fx-oas__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Drag the arc or pick a chapter tick</p>
</div>
`;

const twCss = css;

function setup(root) {
  const arc = root.querySelector('[data-arc]');
  const fill = root.querySelector('[data-fill]');
  const knob = root.querySelector('[data-knob]');
  const yearEl = root.querySelector('[data-year]');
  const labelEl = root.querySelector('[data-label]');
  const noteEl = root.querySelector('[data-note]');
  const ticks = Array.from(root.querySelectorAll('[data-tick]'));
  const STOPS = [
    { label: 'First press', year: '2021', note: 'MiniDisc run of 60' },
    { label: 'Harbour loops', year: '2022', note: 'Glass Orchard sessions' },
    { label: 'Low tide', year: '2023', note: 'Cassette + field notes' },
    { label: 'Night ferry', year: '2024', note: 'Clear vinyl, mastered twice' },
    { label: 'Paper satellites', year: '2025', note: 'Jewel case + 24-page zine' },
    { label: 'Open archive', year: '2026', note: 'Everything, unzipped' }
  ];
  const N = ticks.length;
  let index = 0;
  let dragging = false;

  function arcPoint(t) {
    /* quadratic Bezier from (24,186) through (300,-34) to (576,186) */
    const u = 1 - t;
    const x = u * u * 24 + 2 * u * t * 300 + t * t * 576;
    const y = u * u * 186 + 2 * u * t * -34 + t * t * 186;
    return { x: x, y: y };
  }

  function paint() {
    const t = N > 1 ? index / (N - 1) : 0;
    const p = arcPoint(t);
    fill.setAttribute('stroke-dasharray', (t * 100).toFixed(2) + ' 100');
    knob.style.left = (p.x / 600 * 100).toFixed(2) + '%';
    knob.style.top = (p.y / 210 * 100).toFixed(2) + '%';
    const s = STOPS[index] || STOPS[0];
    yearEl.textContent = s.year;
    labelEl.textContent = s.label;
    noteEl.textContent = s.note;
    arc.setAttribute('aria-valuenow', String(index));
    arc.setAttribute('aria-valuetext', s.label + ' ' + s.year);
    ticks.forEach(function (el, i) {
      el.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });
  }

  function placeTicks() {
    ticks.forEach(function (el, i) {
      const t = N > 1 ? i / (N - 1) : 0;
      const p = arcPoint(t);
      el.style.left = (p.x / 600 * 100).toFixed(2) + '%';
      el.style.top = (p.y / 210 * 100).toFixed(2) + '%';
    });
  }

  function setFromClientX(clientX) {
    const r = arc.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width)));
    index = Math.round(t * (N - 1));
    paint();
  }
  function onDown(e) {
    dragging = true;
    if (arc.setPointerCapture) arc.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  }
  function onMove(e) { if (dragging) setFromClientX(e.clientX); }
  function onUp() { dragging = false; }
  function onKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { index = Math.min(N - 1, index + 1); paint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { index = Math.max(0, index - 1); paint(); e.preventDefault(); }
    if (e.key === 'Home') { index = 0; paint(); e.preventDefault(); }
    if (e.key === 'End') { index = N - 1; paint(); e.preventDefault(); }
  }

  const tickHandlers = ticks.map(function (el, i) {
    const fn = function (e) {
      e.stopPropagation();
      index = i;
      paint();
    };
    el.addEventListener('click', fn);
    return { el: el, fn: fn };
  });

  arc.addEventListener('pointerdown', onDown);
  arc.addEventListener('pointermove', onMove);
  arc.addEventListener('pointerup', onUp);
  arc.addEventListener('pointercancel', onUp);
  arc.addEventListener('keydown', onKey);

  placeTicks();
  paint();
  return function () {
    arc.removeEventListener('pointerdown', onDown);
    arc.removeEventListener('pointermove', onMove);
    arc.removeEventListener('pointerup', onUp);
    arc.removeEventListener('pointercancel', onUp);
    arc.removeEventListener('keydown', onKey);
    tickHandlers.forEach(function (h) { h.el.removeEventListener('click', h.fn); });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-oas',
  componentName: 'OpticalArcScrubber'
});

export const mount = component.mount;
export const code = component.code;
export default component;

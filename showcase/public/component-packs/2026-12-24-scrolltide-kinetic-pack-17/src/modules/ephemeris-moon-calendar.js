import { define } from '../_kit.js';

/* 19 — Ephemeris moon calendar
   A compact month selector whose day cells each carry a crisp procedural
   moon-phase glyph. Phase fraction is computed from the synodic month
   (29.530588853 d) counted from the 2000-01-06 new moon; each glyph is an
   SVG disc with an arc terminator whose sweep flips at the quarters.
   Month prev / next rebuild the grid; arrow keys move by day or week. */

export const meta = {
  slug: 'ephemeris-moon-calendar',
  name: 'Ephemeris moon calendar',
  group: 'Inputs, Toggles & Micro-Flows',
  blurb: 'A compact month calendar whose day cells each carry a crisp procedural moon-phase glyph. Phase fraction is computed from the synodic month counted from the 2000-01-06 new moon, and every glyph is an SVG disc with an arc terminator — new, crescent, quarter, gibbous and full all read at a glance. Month arrows rebuild the grid, arrow keys step a day or a week, and the readout names the selected phase and its illumination.',
  hint: 'pick a date · step months with the arrows · use the arrow keys on the grid'
};

const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const html = `
<div class="fx-emc__inner" data-root>
  <div class="fx-emc__card">
    <div class="fx-emc__head">
      <button class="fx-emc__nav" type="button" data-prev aria-label="Previous month">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M7.6 2 3.6 6l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
      <div class="fx-emc__titlewrap">
        <p class="fx-emc__kicker">EPHEMERIS · LUNAR MONTH</p>
        <h3 class="fx-emc__title" data-month>December 2026</h3>
      </div>
      <button class="fx-emc__nav" type="button" data-next aria-label="Next month">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M4.4 2l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
    </div>

    <div class="fx-emc__week" aria-hidden="true"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>

    <div class="fx-emc__grid" data-grid role="grid" aria-label="Moon phase calendar"></div>

    <div class="fx-emc__foot">
      <span class="fx-emc__read" data-read>SELECT A DATE</span>
      <span class="fx-emc__hint">SYNODIC 29.5306 D</span>
    </div>
  </div>
</div>
`;

const css = `
.fx-emc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-emc,.fx-emc *,.fx-emc *::before,.fx-emc *::after{box-sizing:border-box}
.fx-emc__inner{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(90% 85% at 50% 34%,#14122B 0%,#08090C 58%,#05060A 100%)}
.fx-emc__card{display:flex;flex-direction:column;gap:10px;width:min(100%,384px);padding:16px 16px 14px;border-radius:24px;border:1px solid rgba(244,244,241,.14);background:linear-gradient(170deg,rgba(24,21,42,.94),rgba(10,10,16,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 24px 50px rgba(0,0,0,.48)}
.fx-emc__head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.fx-emc__titlewrap{text-align:center}
.fx-emc__kicker{margin:0 0 3px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.8px;letter-spacing:.18em;color:#A78BFA}
.fx-emc__title{margin:0;font-size:19px;font-weight:600;letter-spacing:-.035em;line-height:1.05;color:#F4F4F1}
.fx-emc__nav{appearance:none;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;flex:none;border-radius:50%;border:1px solid rgba(244,244,241,.18);background:rgba(244,244,241,.05);color:#DAD5F0;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-emc__nav:active{transform:scale(.93)}
.fx-emc__nav:focus-visible{outline:2px solid #A3E635;outline-offset:2px}
@media (hover:hover){
  .fx-emc__nav:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.55);background:rgba(167,139,250,.14);color:#F4F4F1}
}
.fx-emc__week{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;padding:0 2px}
.fx-emc__week span{text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.1em;color:rgba(155,163,180,.72)}
.fx-emc__grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.fx-emc__day{appearance:none;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:48px;padding:3px 0 4px;border-radius:12px;border:1px solid transparent;background:rgba(244,244,241,.028);color:#C9C4DF;font-family:inherit;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,border-color .22s,color .22s,box-shadow .3s}
.fx-emc__day .num{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;font-weight:700;letter-spacing:.02em;font-variant-numeric:tabular-nums;line-height:1}
.fx-emc__day svg{display:block;width:22px;height:22px}
.fx-emc__day .disc{fill:rgba(244,244,241,.1);stroke:rgba(196,181,253,.42);stroke-width:1}
.fx-emc__day .lit{fill:#EDE9FE}
.fx-emc__day:active{transform:scale(.94)}
.fx-emc__day:focus-visible{outline:2px solid #A3E635;outline-offset:1px}
.fx-emc__day.is-blank{visibility:hidden;pointer-events:none}
.fx-emc__day.is-today .num{color:#A3E635}
.fx-emc__day[aria-pressed="true"]{background:linear-gradient(165deg,rgba(167,139,250,.28),rgba(124,58,237,.2));border-color:rgba(167,139,250,.72);color:#F7FEE7;box-shadow:0 0 18px rgba(167,139,250,.22),inset 0 1px 0 rgba(255,255,255,.14)}
.fx-emc__day[aria-pressed="true"] .lit{fill:#F7FEE7}
.fx-emc__day[aria-pressed="true"] .disc{stroke:#A3E635;stroke-width:1.2}
@media (hover:hover){
  .fx-emc__day:hover{transform:translateY(-1px);background:rgba(167,139,250,.12);border-color:rgba(167,139,250,.34);color:#F4F4F1}
}
.fx-emc__foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:2px}
.fx-emc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#A3E635;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-emc__hint{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6);white-space:nowrap}
@container (max-width:380px){
  .fx-emc__inner{padding:8px}
  .fx-emc__card{padding:12px 12px 11px;border-radius:20px;gap:8px}
  .fx-emc__day{min-height:44px;border-radius:10px}
  .fx-emc__day svg{width:19px;height:19px}
  .fx-emc__hint{display:none}
  .fx-emc__title{font-size:17px}
}
@media (prefers-reduced-motion:reduce){
  .fx-emc__day,.fx-emc__nav{transition:none !important}
}
`;

const twHtml = `
<div class="fx-emc__inner absolute inset-0 flex items-center justify-center overflow-hidden p-4" data-root>
  <div class="fx-emc__card flex w-[min(100%,384px)] flex-col gap-2.5 rounded-3xl px-4 pb-3.5 pt-4">
    <div class="fx-emc__head flex items-center justify-between gap-2">
      <button class="fx-emc__nav inline-flex size-11 flex-none cursor-pointer touch-manipulation items-center justify-center rounded-full" type="button" data-prev aria-label="Previous month">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M7.6 2 3.6 6l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
      <div class="fx-emc__titlewrap text-center">
        <p class="fx-emc__kicker m-0 mb-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[6.8px] tracking-[0.18em]">EPHEMERIS · LUNAR MONTH</p>
        <h3 class="fx-emc__title m-0 text-[19px] font-semibold" data-month>December 2026</h3>
      </div>
      <button class="fx-emc__nav inline-flex size-11 flex-none cursor-pointer touch-manipulation items-center justify-center rounded-full" type="button" data-next aria-label="Next month">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M4.4 2l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
    </div>

    <div class="fx-emc__week grid grid-cols-7 gap-0.5 px-0.5" aria-hidden="true"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>

    <div class="fx-emc__grid grid grid-cols-7 gap-1" data-grid role="grid" aria-label="Moon phase calendar"></div>

    <div class="fx-emc__foot flex items-center justify-between gap-2 pt-0.5">
      <span class="fx-emc__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>SELECT A DATE</span>
      <span class="fx-emc__hint whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">SYNODIC 29.5306 D</span>
    </div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const grid = root.querySelector('[data-grid]');
  const monthEl = root.querySelector('[data-month]');
  const readEl = root.querySelector('[data-read]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');

  const SYNODIC = 29.530588853;
  const EPOCH = Date.UTC(2000, 0, 6, 18, 14);
  const DAY = 86400000;
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const now = new Date();
  let viewY = now.getFullYear();
  let viewM = now.getMonth();
  let sel = { y: now.getFullYear(), m: now.getMonth(), d: now.getDate() };
  let cells = [];

  function phaseOf(y, m, d) {
    const t = Date.UTC(y, m, d, 12, 0) - EPOCH;
    const days = t / DAY;
    let f = (days / SYNODIC) % 1;
    if (f < 0) f += 1;
    const illum = Math.round((1 - Math.cos(f * Math.PI * 2)) / 2 * 100);
    const name =
      f < 0.025 || f > 0.975 ? 'New moon' :
      f < 0.225 ? 'Waxing crescent' :
      f < 0.275 ? 'First quarter' :
      f < 0.475 ? 'Waxing gibbous' :
      f < 0.525 ? 'Full moon' :
      f < 0.725 ? 'Waning gibbous' :
      f < 0.775 ? 'Last quarter' : 'Waning crescent';
    return { f: f, illum: illum, name: name };
  }

  function moonSvg(f) {
    const R = 9.4, cx = 12, cy = 12;
    let d = '';
    if (f <= 0.02 || f >= 0.98) {
      d = '';
    } else if (Math.abs(f - 0.5) < 0.012) {
      d = 'M ' + cx + ' ' + (cy - R) + ' A ' + R + ' ' + R + ' 0 1 1 ' + cx + ' ' + (cy + R) + ' A ' + R + ' ' + R + ' 0 1 1 ' + cx + ' ' + (cy - R) + ' Z';
    } else {
      const rx = Math.max(0.01, Math.abs(Math.cos(f * Math.PI * 2)) * R).toFixed(2);
      if (f < 0.5) {
        const sweep = f < 0.25 ? 1 : 0;
        d = 'M ' + cx + ' ' + (cy - R) + ' A ' + R + ' ' + R + ' 0 0 1 ' + cx + ' ' + (cy + R) + ' A ' + rx + ' ' + R + ' 0 0 ' + sweep + ' ' + cx + ' ' + (cy - R) + ' Z';
      } else {
        const sweep = f < 0.75 ? 1 : 0;
        d = 'M ' + cx + ' ' + (cy + R) + ' A ' + R + ' ' + R + ' 0 0 1 ' + cx + ' ' + (cy - R) + ' A ' + rx + ' ' + R + ' 0 0 ' + sweep + ' ' + cx + ' ' + (cy + R) + ' Z';
      }
    }
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle class="disc" cx="12" cy="12" r="9.4" />' +
      (d ? '<path class="lit" d="' + d + '" />' : '') + '</svg>';
  }

  function paintRead() {
    const p = phaseOf(sel.y, sel.m, sel.d);
    const tag = MONTHS[sel.m].slice(0, 3).toUpperCase() + ' ' + sel.d;
    readEl.textContent = tag + ' · ' + p.name.toUpperCase() + ' · ' + p.illum + '%';
  }

  function render() {
    monthEl.textContent = MONTHS[viewM] + ' ' + viewY;
    grid.innerHTML = '';
    cells = [];

    const first = new Date(viewY, viewM, 1);
    const lead = (first.getDay() + 6) % 7;
    const total = new Date(viewY, viewM + 1, 0).getDate();

    for (let b = 0; b < lead; b += 1) {
      const blank = document.createElement('span');
      blank.className = 'fx-emc__day is-blank';
      blank.setAttribute('aria-hidden', 'true');
      grid.appendChild(blank);
    }

    for (let d = 1; d <= total; d += 1) {
      const p = phaseOf(viewY, viewM, d);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fx-emc__day';
      btn.setAttribute('role', 'gridcell');
      btn.setAttribute('data-d', String(d));
      btn.setAttribute('aria-label', d + ' ' + MONTHS[viewM] + ' · ' + p.name + ', ' + p.illum + '% illuminated');
      const isSel = sel.y === viewY && sel.m === viewM && sel.d === d;
      btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
      if (now.getFullYear() === viewY && now.getMonth() === viewM && now.getDate() === d) btn.classList.add('is-today');
      btn.innerHTML = '<span class="num">' + d + '</span>' + moonSvg(p.f);
      btn.addEventListener('click', onPick);
      grid.appendChild(btn);
      cells.push(btn);
    }
    paintRead();
  }

  function onPick(e) {
    const btn = e.currentTarget;
    const d = Number(btn.getAttribute('data-d'));
    sel = { y: viewY, m: viewM, d: d };
    cells.forEach(function (c) { c.setAttribute('aria-pressed', c === btn ? 'true' : 'false'); });
    paintRead();
  }

  function shiftMonth(delta) {
    viewM += delta;
    if (viewM < 0) { viewM = 11; viewY -= 1; }
    if (viewM > 11) { viewM = 0; viewY += 1; }
    render();
  }

  function onPrev() { shiftMonth(-1); }
  function onNext() { shiftMonth(1); }

  function onKey(e) {
    const d = sel.d;
    let next = null;
    if (e.key === 'ArrowLeft') next = d - 1;
    else if (e.key === 'ArrowRight') next = d + 1;
    else if (e.key === 'ArrowUp') next = d - 7;
    else if (e.key === 'ArrowDown') next = d + 7;
    if (next === null) return;
    e.preventDefault();
    const total = new Date(viewY, viewM + 1, 0).getDate();
    if (next < 1) { shiftMonth(-1); sel = { y: viewY, m: viewM, d: new Date(viewY, viewM + 1, 0).getDate() }; render(); return; }
    if (next > total) { shiftMonth(1); sel = { y: viewY, m: viewM, d: 1 }; render(); return; }
    sel = { y: viewY, m: viewM, d: next };
    render();
  }

  prevBtn.addEventListener('click', onPrev);
  nextBtn.addEventListener('click', onNext);
  grid.addEventListener('keydown', onKey);

  render();

  return function () {
    prevBtn.removeEventListener('click', onPrev);
    nextBtn.removeEventListener('click', onNext);
    grid.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-emc',
  componentName: 'EphemerisMoonCalendar'
});

export const mount = component.mount;
export const code = component.code;
export default component;

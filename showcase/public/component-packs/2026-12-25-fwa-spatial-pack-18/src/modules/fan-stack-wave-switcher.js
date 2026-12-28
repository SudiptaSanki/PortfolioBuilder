import { define } from '../_kit.js';

/* 01 — Fan stack wave switcher
   Five clear jewel cases rest in a fanned wave; one tiny layout toggle flips
   the whole stack to a straight shelf. Cases are buttons: clicking one brings
   it forward and updates the quiet readout, the pointer tilts the fan, and
   keyboard focus opens the same state. */

export const meta = {
  slug: 'fan-stack-wave-switcher',
  name: 'Fan stack wave switcher',
  group: 'Spatial Archives & Media Cases',
  blurb: 'Five jewel cases rest in a fanned wave with a single Wave/Shelf layout toggle. Clicking a case brings it forward, updates the title line, and the pointer tilts the fan; the shelf view lines the spines up edge to edge.',
  hint: 'flip to Shelf · click a case to bring it forward'
};

const CASES = [
  { title: 'Night Ferry', artist: 'Mara Voss', tone: 'a', accent: '#F59E0B' },
  { title: 'Low Tide Radio', artist: 'Ito & Kestrel', tone: 'b', accent: '#7DD3FC' },
  { title: 'Paper Satellites', artist: 'Owen Hale', tone: 'c', accent: '#FBBF24' },
  { title: 'Glass Orchard', artist: 'Sena Park', tone: 'd', accent: '#38BDF8' },
  { title: 'Afterglow Tapes', artist: 'Duo Marrow', tone: 'e', accent: '#FDE68A' }
];

const caseHtml = CASES.map(function (c, i) {
  return '<button class="fx-fsw__case fx-fsw__case--' + c.tone + '" type="button" data-case="' + i + '" aria-pressed="' + (i === 2 ? 'true' : 'false') + '" aria-label="' + c.title + ' by ' + c.artist + '">' +
    '<span class="fx-fsw__cover"><i class="fx-fsw__disc"></i><b>' + c.title + '</b><em>' + c.artist + '</em><span class="fx-fsw__spine"><i>' + c.title + '</i></span></span>' +
  '</button>';
}).join('');

const html = `
<div class="fx-fsw__inner" data-root>
  <div class="fx-fsw__bar">
    <p class="fx-fsw__read" data-read>Selected · Paper Satellites</p>
    <button class="fx-fsw__toggle" type="button" data-view-toggle aria-pressed="false">Shelf view</button>
  </div>
  <div class="fx-fsw__stage" data-stage>
    <div class="fx-fsw__fan" data-fan>
${caseHtml}
    </div>
  </div>
  <p class="fx-fsw__hint">Wave fans the cases · Shelf lines the spines up</p>
</div>
`;

const css = `
.fx-fsw{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-fsw,.fx-fsw *,.fx-fsw *::before,.fx-fsw *::after{box-sizing:border-box}
.fx-fsw__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:10px;padding:16px;background:radial-gradient(90% 80% at 50% 36%,#17202E 0%,#0C0F14 62%,#080B10 100%)}
.fx-fsw__bar{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-fsw__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums}
.fx-fsw__toggle{appearance:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(234,240,246,.2);background:rgba(234,240,246,.05);color:#EAF0F6;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,border-color .22s,color .22s,transform .28s cubic-bezier(.2,1.4,.4,1)}
.fx-fsw__toggle:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-fsw__toggle:active{transform:scale(.96)}
@media (hover:hover){.fx-fsw__toggle:hover{background:rgba(245,158,11,.18);border-color:rgba(245,158,11,.6);color:#FDE68A}}
.fx-fsw[data-layout="shelf"] .fx-fsw__toggle{background:#F59E0B;border-color:#F59E0B;color:#1A1206}
.fx-fsw__stage{position:relative;flex:1;min-height:0;perspective:1100px;perspective-origin:50% 46%;overflow:hidden;border-radius:18px;border:1px solid rgba(234,240,246,.08);background:repeating-linear-gradient(90deg,rgba(234,240,246,.04) 0 1px,transparent 1px 42px),radial-gradient(70% 70% at 50% 46%,rgba(245,158,11,.08),transparent 70%)}
.fx-fsw__fan{position:absolute;inset:0;transform-style:preserve-3d;--tilt:0}
.fx-fsw__case{appearance:none;position:absolute;left:50%;top:46%;width:132px;height:158px;margin:-88px 0 0 -66px;padding:0;border:0;border-radius:10px;background:transparent;cursor:pointer;outline:none;touch-action:manipulation;transform-style:preserve-3d;transform:translateX(calc(var(--i) * 46px - 92px)) translateZ(calc(var(--i) * 10px)) rotate(calc((var(--i) - 2) * 7deg + var(--tilt) * 9deg)) rotateY(-13deg);transition:transform .52s cubic-bezier(.2,.95,.25,1),opacity .35s,filter .35s;z-index:calc(10 - var(--i))}
.fx-fsw__case:nth-child(1){--i:0}
.fx-fsw__case:nth-child(2){--i:1}
.fx-fsw__case:nth-child(3){--i:2}
.fx-fsw__case:nth-child(4){--i:3}
.fx-fsw__case:nth-child(5){--i:4}
.fx-fsw__case:focus-visible .fx-fsw__cover{outline:2px solid #F59E0B;outline-offset:3px}
.fx-fsw__cover{position:relative;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;width:100%;height:100%;padding:12px 11px 12px 19px;border-radius:9px;border:1px solid rgba(234,240,246,.26);overflow:hidden;text-align:left;box-shadow:0 18px 30px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.25);transition:box-shadow .32s,border-color .3s}
.fx-fsw__case--a .fx-fsw__cover{background:linear-gradient(150deg,#2A1B08,#3B2A12 46%,#0E141C)}
.fx-fsw__case--b .fx-fsw__cover{background:linear-gradient(150deg,#082433,#12354A 48%,#0D141C)}
.fx-fsw__case--c .fx-fsw__cover{background:linear-gradient(150deg,#33250A,#4A3512 46%,#12161E)}
.fx-fsw__case--d .fx-fsw__cover{background:linear-gradient(150deg,#07202F,#0F3348 50%,#0C1219)}
.fx-fsw__case--e .fx-fsw__cover{background:linear-gradient(150deg,#3A2C10,#5A4217 46%,#12151B)}
.fx-fsw__cover b{position:relative;z-index:2;font-size:12.5px;font-weight:700;letter-spacing:-.02em;line-height:1.08;color:#F6F8FB}
.fx-fsw__cover em{position:relative;z-index:2;font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.06em;color:#C6D2DF}
.fx-fsw__disc{position:absolute;right:-26px;top:-20px;width:96px;height:96px;border-radius:50%;background:conic-gradient(from 210deg,#7DD3FC,#F59E0B,#FDE68A,#7DD3FC,#38BDF8,#F59E0B,#7DD3FC);opacity:.82;box-shadow:inset 0 0 0 12px rgba(12,15,20,.42),inset 0 0 0 16px rgba(234,240,246,.18)}
.fx-fsw__spine{display:none}
.fx-fsw__case.is-active{z-index:30;transform:translateX(0) translateY(-8px) translateZ(80px) rotate(0deg) rotateY(0deg) scale(1.08)}
.fx-fsw__case.is-active .fx-fsw__cover{border-color:rgba(245,158,11,.7);box-shadow:0 26px 44px rgba(0,0,0,.55),0 0 0 1px rgba(245,158,11,.35),inset 0 1px 0 rgba(255,255,255,.35)}
/* shelf layout: a row of spines */
.fx-fsw[data-layout="shelf"] .fx-fsw__case{left:calc(8% + var(--i) * 17.4%);top:24%;width:16%;height:56%;margin:0;transform:none;z-index:1}
.fx-fsw[data-layout="shelf"] .fx-fsw__cover{padding:12px 8px;justify-content:flex-start;align-items:center}
.fx-fsw[data-layout="shelf"] .fx-fsw__cover b,.fx-fsw[data-layout="shelf"] .fx-fsw__cover em,.fx-fsw[data-layout="shelf"] .fx-fsw__disc{display:none}
.fx-fsw[data-layout="shelf"] .fx-fsw__spine{display:flex;align-items:center;justify-content:flex-start;height:100%}
.fx-fsw[data-layout="shelf"] .fx-fsw__spine i{font-style:normal;writing-mode:vertical-rl;transform:rotate(180deg);font-size:11px;font-weight:700;letter-spacing:.02em;color:#EAF0F6;white-space:nowrap}
.fx-fsw[data-layout="shelf"] .fx-fsw__case.is-active{z-index:20;transform:translateY(-10px)}
.fx-fsw[data-layout="shelf"] .fx-fsw__case.is-active .fx-fsw__cover{border-color:rgba(125,211,252,.75);box-shadow:0 18px 30px rgba(0,0,0,.5),0 0 0 1px rgba(125,211,252,.4)}
.fx-fsw[data-layout="shelf"] .fx-fsw__case.is-active .fx-fsw__spine i{color:#7DD3FC}
.fx-fsw__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-fsw__inner{padding:10px;gap:8px}
  .fx-fsw__case{width:104px;height:126px;margin:-72px 0 0 -52px}
  .fx-fsw__case{transform:translateX(calc(var(--i) * 34px - 68px)) translateZ(calc(var(--i) * 8px)) rotate(calc((var(--i) - 2) * 7deg + var(--tilt) * 9deg)) rotateY(-12deg)}
  .fx-fsw__cover b{font-size:11px}
  .fx-fsw__hint{display:none}
  .fx-fsw[data-layout="shelf"] .fx-fsw__spine i{font-size:9.5px}
}
@media (prefers-reduced-motion:reduce){
  .fx-fsw__case,.fx-fsw__cover,.fx-fsw__toggle{transition:none !important}
}
`;

const twHtml = `
<div class="fx-fsw__inner absolute inset-0 flex flex-col gap-2.5 p-4" data-root>
  <div class="fx-fsw__bar flex items-center justify-between gap-2.5">
    <p class="fx-fsw__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9px] tracking-[0.06em]" data-read>Selected · Paper Satellites</p>
    <button class="fx-fsw__toggle min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-xs font-semibold" type="button" data-view-toggle aria-pressed="false">Shelf view</button>
  </div>
  <div class="fx-fsw__stage relative min-h-0 flex-1 overflow-hidden rounded-2xl" data-stage>
    <div class="fx-fsw__fan absolute inset-0" data-fan>
${caseHtml}
    </div>
  </div>
  <p class="fx-fsw__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Wave fans the cases · Shelf lines the spines up</p>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const fan = root.querySelector('[data-fan]');
  const readEl = root.querySelector('[data-read]');
  const layoutBtn = root.querySelector('[data-view-toggle]');
  const cases = Array.from(root.querySelectorAll('[data-case]'));
  const TITLES = cases.map(function (el) { return el.querySelector('b').textContent; });
  let active = 2;
  let layout = 'wave';

  function paint() {
    root.setAttribute('data-layout', layout);
    layoutBtn.setAttribute('aria-pressed', layout === 'shelf' ? 'true' : 'false');
    layoutBtn.textContent = layout === 'shelf' ? 'Wave view' : 'Shelf view';
    cases.forEach(function (el, i) {
      el.classList.toggle('is-active', i === active);
      el.setAttribute('aria-pressed', i === active ? 'true' : 'false');
    });
    readEl.textContent = 'Selected · ' + (TITLES[active] || '');
  }

  function onToggle() {
    layout = layout === 'wave' ? 'shelf' : 'wave';
    paint();
  }

  function onMove(e) {
    const r = stage.getBoundingClientRect();
    const t = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2));
    fan.style.setProperty('--tilt', t.toFixed(3));
  }
  function onLeave() { fan.style.setProperty('--tilt', '0'); }

  const caseHandlers = cases.map(function (el, i) {
    const fn = function () { active = i; paint(); };
    el.addEventListener('click', fn);
    return { el: el, fn: fn };
  });
  layoutBtn.addEventListener('click', onToggle);
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerleave', onLeave);
  paint();

  return function () {
    layoutBtn.removeEventListener('click', onToggle);
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerleave', onLeave);
    caseHandlers.forEach(function (h) { h.el.removeEventListener('click', h.fn); });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fsw',
  componentName: 'FanStackWaveSwitcher'
});

export const mount = component.mount;
export const code = component.code;
export default component;

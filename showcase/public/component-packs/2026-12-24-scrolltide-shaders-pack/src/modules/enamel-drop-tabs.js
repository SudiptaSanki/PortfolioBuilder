import { define } from '../_kit.js';

/* 14 — Enamel drop tabs
   Four glossy enamel tabs with a shared indicator that slides on a spring.
   When a tab is selected the indicator stretches like wet enamel and a
   small bead drips from its underside with an elastic settle, then the
   panel beneath swaps to that tab's card. Full tablist keyboard support. */

export const meta = {
  slug: 'enamel-drop-tabs',
  name: 'Enamel drop tabs',
  group: 'Nav, Tabs & CTA Controls',
  blurb: 'Four glossy enamel tabs sharing one liquid indicator. Selecting a tab springs the pill across, stretches it like wet enamel and drops a small bead from its underside with an elastic settle; the panel below swaps with a soft cross-fade. Each tab carries its own enamel colour, with full tablist arrow-key support.',
  hint: 'click or arrow between the tabs · watch the enamel bead drip from the active tab'
};

const html = `
<div class="fx-edt__inner" data-root>
  <div class="fx-edt__glow" aria-hidden="true"></div>

  <div class="fx-edt__hud">
    <span class="fx-edt__tag"><i aria-hidden="true"></i>ENAMEL DROP · TABS</span>
    <span class="fx-edt__read" data-read>GLAZE · 01 / 04 · DRIPS 0</span>
  </div>

  <div class="fx-edt__center">
    <div class="fx-edt__tabs" role="tablist" aria-label="Studio process" data-tablist>
      <span class="fx-edt__drop" data-drop aria-hidden="true">
        <span class="fx-edt__shine"></span>
        <span class="fx-edt__bead" data-bead></span>
      </span>
      <button class="fx-edt__tab" type="button" role="tab" id="fx-edt-tab-0" aria-controls="fx-edt-panel-0" aria-selected="true" tabindex="0" data-tab="0"><span>Glaze</span></button>
      <button class="fx-edt__tab" type="button" role="tab" id="fx-edt-tab-1" aria-controls="fx-edt-panel-1" aria-selected="false" tabindex="-1" data-tab="1"><span>Firing</span></button>
      <button class="fx-edt__tab" type="button" role="tab" id="fx-edt-tab-2" aria-controls="fx-edt-panel-2" aria-selected="false" tabindex="-1" data-tab="2"><span>Finish</span></button>
      <button class="fx-edt__tab" type="button" role="tab" id="fx-edt-tab-3" aria-controls="fx-edt-panel-3" aria-selected="false" tabindex="-1" data-tab="3"><span>Care</span></button>
    </div>

    <div class="fx-edt__panels">
      <section class="fx-edt__panel" role="tabpanel" id="fx-edt-panel-0" aria-labelledby="fx-edt-tab-0">
        <span class="fx-edt__panel-tag">STEP 01 · GLAZE</span>
        <h3 class="fx-edt__panel-title">Cobalt over tin-rich white</h3>
        <p class="fx-edt__panel-copy">Three dipped passes, each thinned with water until the surface holds a glassy skin. The tab pill above mirrors that wet stretch just before the kiln.</p>
      </section>
      <section class="fx-edt__panel" role="tabpanel" id="fx-edt-panel-1" aria-labelledby="fx-edt-tab-1" hidden>
        <span class="fx-edt__panel-tag">STEP 02 · FIRING</span>
        <h3 class="fx-edt__panel-title">812 °C with a slow soak</h3>
        <p class="fx-edt__panel-copy">Twenty minutes at peak, then a long ramp down. The bead beneath the enamel pill settles exactly the way the glaze does — fast on the way out, patient at the end.</p>
      </section>
      <section class="fx-edt__panel" role="tabpanel" id="fx-edt-panel-2" aria-labelledby="fx-edt-tab-2" hidden>
        <span class="fx-edt__panel-tag">STEP 03 · FINISH</span>
        <h3 class="fx-edt__panel-title">Sanded satin rim, mirror face</h3>
        <p class="fx-edt__panel-copy">The edge is wet-sanded to 800 grit so fingers find it before eyes do. The face stays unfired polish — four colours, one shared rim.</p>
      </section>
      <section class="fx-edt__panel" role="tabpanel" id="fx-edt-panel-3" aria-labelledby="fx-edt-tab-3" hidden>
        <span class="fx-edt__panel-tag">STEP 04 · CARE</span>
        <h3 class="fx-edt__panel-title">Warm water, no abrasives</h3>
        <p class="fx-edt__panel-copy">Rinse and dry with a soft cloth. Each batch is numbered, and the enamel keeps its colour for a lifetime of daily handling.</p>
      </section>
    </div>
  </div>

  <p class="fx-edt__hint">SPRING k 210 · DAMPING 21 · BEAD FALLS 14 PX AND MELTS BACK</p>
</div>
`;

const css = `
.fx-edt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-edt,.fx-edt *,.fx-edt *::before,.fx-edt *::after{box-sizing:border-box}
.fx-edt__inner{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;background:radial-gradient(85% 75% at 50% 30%,#111C27 0%,#080B10 58%,#050608 100%)}
.fx-edt__glow{position:absolute;left:50%;top:36%;width:min(90%,520px);height:120px;transform:translate(-50%,-50%);border-radius:999px;background:radial-gradient(closest-side,rgba(34,211,238,.16),rgba(245,158,11,.06) 60%,transparent);filter:blur(10px);pointer-events:none}
.fx-edt__hud{position:absolute;left:14px;right:14px;top:13px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-edt__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.34);background:rgba(8,9,12,.66);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-edt__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-edt__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-edt__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;padding:52px 16px 34px}
.fx-edt__tabs{position:relative;display:flex;align-items:center;gap:4px;padding:7px 9px;border-radius:999px;border:1px solid rgba(244,244,241,.18);background:linear-gradient(180deg,rgba(24,30,40,.94),rgba(10,13,18,.96));box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 22px 46px rgba(0,0,0,.52);max-width:100%;--enamel:#22D3EE}
.fx-edt__drop{position:absolute;left:0;top:7px;bottom:7px;z-index:1;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.5),transparent 34%),linear-gradient(170deg,var(--enamel),color-mix(in srgb,var(--enamel) 62%,#05090C));box-shadow:inset 0 1px 1px rgba(255,255,255,.6),inset 0 -5px 8px rgba(0,0,0,.3),0 6px 16px color-mix(in srgb,var(--enamel) 34%,transparent);will-change:transform,width}
.fx-edt__drop.is-dripping{animation:fx-edt-stretch .56s cubic-bezier(.3,1.5,.5,1)}
.fx-edt__shine{position:absolute;left:12%;right:12%;top:3px;height:36%;border-radius:999px;background:rgba(255,255,255,.34);filter:blur(1px);pointer-events:none}
.fx-edt__bead{position:absolute;left:50%;top:100%;width:10px;height:10px;margin:-2px 0 0 -5px;border-radius:50%;background:var(--enamel);opacity:0;pointer-events:none;box-shadow:0 0 8px color-mix(in srgb,var(--enamel) 60%,transparent)}
.fx-edt__drop.is-dripping .fx-edt__bead{animation:fx-edt-bead .62s cubic-bezier(.3,.7,.3,1)}
@keyframes fx-edt-stretch{
  0%{transform:scaleY(1)}
  28%{transform:scaleY(1.16)}
  58%{transform:scaleY(.93)}
  80%{transform:scaleY(1.03)}
  100%{transform:scaleY(1)}
}
@keyframes fx-edt-bead{
  0%{opacity:0;transform:translateY(0) scale(.6)}
  22%{opacity:1;transform:translateY(3px) scale(1.05)}
  55%{opacity:1;transform:translateY(14px) scale(.92)}
  100%{opacity:0;transform:translateY(19px) scale(.35)}
}
.fx-edt__tab{appearance:none;position:relative;z-index:2;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border:0;border-radius:999px;background:transparent;color:#AEB6C4;font-family:inherit;font-size:13.5px;font-weight:600;letter-spacing:-.02em;cursor:pointer;outline:none;white-space:nowrap;touch-action:manipulation;transition:color .3s}
.fx-edt__tab[aria-selected="true"]{color:#07141A}
.fx-edt__tab[data-tab="1"][aria-selected="true"],.fx-edt__tab[data-tab="2"][aria-selected="true"]{color:#1A1205}
.fx-edt__tab:focus-visible{outline:2px solid #F4F4F1;outline-offset:2px}
@media (hover:hover){
  .fx-edt__tab:hover{color:#F4F4F1}
}
.fx-edt__panels{position:relative;width:min(100%,470px);min-height:168px}
.fx-edt__panel{padding:20px 22px 22px;border-radius:22px;border:1px solid rgba(244,244,241,.14);background:linear-gradient(170deg,rgba(24,30,40,.86),rgba(9,12,17,.94));box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 20px 40px rgba(0,0,0,.4);animation:fx-edt-panel .34s cubic-bezier(.2,1.1,.3,1)}
.fx-edt__panel[hidden]{display:none}
@keyframes fx-edt-panel{
  from{opacity:0;transform:translateY(8px) scale(.985)}
  to{opacity:1;transform:none}
}
.fx-edt__panel-tag{display:inline-block;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.16em;color:#F59E0B;margin-bottom:8px}
.fx-edt__panel-title{margin:0 0 8px;font-size:clamp(19px,3.8cqw,24px);font-weight:600;letter-spacing:-.04em;line-height:1.1;color:#F4F4F1;text-wrap:balance}
.fx-edt__panel-copy{margin:0;font-size:12.5px;line-height:1.6;color:#A9B1BF;text-wrap:pretty}
.fx-edt__hint{position:absolute;left:0;right:0;bottom:13px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.62);pointer-events:none}
@container (max-width:440px){
  .fx-edt__tab{padding:0 11px;font-size:12.5px}
  .fx-edt__tabs{gap:2px;padding:6px 7px}
  .fx-edt__hint,.fx-edt__read{display:none}
  .fx-edt__panel{padding:16px 15px 18px}
}
@media (prefers-reduced-motion:reduce){
  .fx-edt__tab{transition:none !important}
  .fx-edt__drop.is-dripping,.fx-edt__drop.is-dripping .fx-edt__bead{animation:none !important}
  .fx-edt__panel{animation:none !important}
}
`;

const twHtml = `
<div class="fx-edt__inner absolute inset-0 flex items-center justify-center overflow-hidden" data-root>
  <div class="fx-edt__glow pointer-events-none absolute left-1/2 top-[36%] h-[120px] w-[min(90%,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true"></div>

  <div class="fx-edt__hud pointer-events-none absolute inset-x-3.5 top-3 z-[6] flex items-center justify-between gap-2">
    <span class="fx-edt__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>ENAMEL DROP · TABS</span>
    <span class="fx-edt__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>GLAZE · 01 / 04 · DRIPS 0</span>
  </div>

  <div class="fx-edt__center relative z-[3] flex w-full flex-col items-center gap-5">
    <div class="fx-edt__tabs relative flex max-w-full items-center gap-1 rounded-full p-2" role="tablist" aria-label="Studio process" data-tablist>
      <span class="fx-edt__drop absolute bottom-[7px] left-0 top-[7px] z-[1] rounded-full" data-drop aria-hidden="true">
        <span class="fx-edt__shine pointer-events-none absolute inset-x-[12%] top-[3px] h-[36%] rounded-full"></span>
        <span class="fx-edt__bead pointer-events-none absolute left-1/2 top-full -ml-[5px] -mt-0.5 size-2.5 rounded-full" data-bead></span>
      </span>
      <button class="fx-edt__tab relative z-[2] inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" role="tab" id="fx-edt-tab-0" aria-controls="fx-edt-panel-0" aria-selected="true" tabindex="0" data-tab="0"><span>Glaze</span></button>
      <button class="fx-edt__tab relative z-[2] inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" role="tab" id="fx-edt-tab-1" aria-controls="fx-edt-panel-1" aria-selected="false" tabindex="-1" data-tab="1"><span>Firing</span></button>
      <button class="fx-edt__tab relative z-[2] inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" role="tab" id="fx-edt-tab-2" aria-controls="fx-edt-panel-2" aria-selected="false" tabindex="-1" data-tab="2"><span>Finish</span></button>
      <button class="fx-edt__tab relative z-[2] inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" role="tab" id="fx-edt-tab-3" aria-controls="fx-edt-panel-3" aria-selected="false" tabindex="-1" data-tab="3"><span>Care</span></button>
    </div>

    <div class="fx-edt__panels relative w-[min(100%,470px)]">
      <section class="fx-edt__panel rounded-[22px] px-5 py-5" role="tabpanel" id="fx-edt-panel-0" aria-labelledby="fx-edt-tab-0">
        <span class="fx-edt__panel-tag mb-2 inline-block font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.16em]">STEP 01 · GLAZE</span>
        <h3 class="fx-edt__panel-title m-0 mb-2 font-semibold">Cobalt over tin-rich white</h3>
        <p class="fx-edt__panel-copy m-0">Three dipped passes, each thinned with water until the surface holds a glassy skin. The tab pill above mirrors that wet stretch just before the kiln.</p>
      </section>
      <section class="fx-edt__panel rounded-[22px] px-5 py-5" role="tabpanel" id="fx-edt-panel-1" aria-labelledby="fx-edt-tab-1" hidden>
        <span class="fx-edt__panel-tag mb-2 inline-block font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.16em]">STEP 02 · FIRING</span>
        <h3 class="fx-edt__panel-title m-0 mb-2 font-semibold">812 °C with a slow soak</h3>
        <p class="fx-edt__panel-copy m-0">Twenty minutes at peak, then a long ramp down. The bead beneath the enamel pill settles exactly the way the glaze does — fast on the way out, patient at the end.</p>
      </section>
      <section class="fx-edt__panel rounded-[22px] px-5 py-5" role="tabpanel" id="fx-edt-panel-2" aria-labelledby="fx-edt-tab-2" hidden>
        <span class="fx-edt__panel-tag mb-2 inline-block font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.16em]">STEP 03 · FINISH</span>
        <h3 class="fx-edt__panel-title m-0 mb-2 font-semibold">Sanded satin rim, mirror face</h3>
        <p class="fx-edt__panel-copy m-0">The edge is wet-sanded to 800 grit so fingers find it before eyes do. The face stays unfired polish — four colours, one shared rim.</p>
      </section>
      <section class="fx-edt__panel rounded-[22px] px-5 py-5" role="tabpanel" id="fx-edt-panel-3" aria-labelledby="fx-edt-tab-3" hidden>
        <span class="fx-edt__panel-tag mb-2 inline-block font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.16em]">STEP 04 · CARE</span>
        <h3 class="fx-edt__panel-title m-0 mb-2 font-semibold">Warm water, no abrasives</h3>
        <p class="fx-edt__panel-copy m-0">Rinse and dry with a soft cloth. Each batch is numbered, and the enamel keeps its colour for a lifetime of daily handling.</p>
      </section>
    </div>
  </div>

  <p class="fx-edt__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">SPRING k 210 · DAMPING 21 · BEAD FALLS 14 PX AND MELTS BACK</p>
</div>
`;

const twCss = css;

function setup(root) {
  const tablist = root.querySelector('[data-tablist]');
  const drop = root.querySelector('[data-drop]');
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
  const readEl = root.querySelector('[data-read]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const NAMES = ['GLAZE', 'FIRING', 'FINISH', 'CARE'];
  const COLORS = ['#22D3EE', '#F59E0B', '#F4F4F1', '#7C8DA3'];

  let active = 0, drips = 0;
  let x = 0, v = 0, targetX = 0, w = 10, targetW = 10;
  let raf = 0, last = 0, alive = true, ro = null, first = true;

  function measure() {
    const tab = tabs[active];
    const tr = tablist.getBoundingClientRect();
    const r = tab.getBoundingClientRect();
    targetX = r.left - tr.left;
    targetW = r.width;
    if (first) { x = targetX; w = targetW; first = false; }
    render();
  }

  function render() {
    drop.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
    drop.style.width = w.toFixed(2) + 'px';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.04, Math.max(0.001, (now - last) / 1000));
    last = now;
    v += ((targetX - x) * 210 - v * 21) * dt;
    x += v * dt;
    w += (targetW - w) * Math.min(1, dt * 16);
    render();
    if (Math.abs(targetX - x) > 0.2 || Math.abs(v) > 2 || Math.abs(targetW - w) > 0.2) {
      raf = window.requestAnimationFrame(loop);
    } else {
      x = targetX; v = 0; w = targetW; render();
    }
  }

  function start() {
    if (reduce) { x = targetX; w = targetW; render(); return; }
    if (raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function drip() {
    drips += 1;
    drop.classList.remove('is-dripping');
    void drop.offsetWidth;
    drop.classList.add('is-dripping');
  }

  function select(idx, focus) {
    active = Math.max(0, Math.min(tabs.length - 1, idx));
    tabs.forEach(function (tab, i) {
      const on = i === active;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.setAttribute('tabindex', on ? '0' : '-1');
    });
    panels.forEach(function (panel, i) { panel.hidden = i !== active; });
    tablist.style.setProperty('--enamel', COLORS[active]);
    measure();
    start();
    if (!first) drip();
    if (focus) tabs[active].focus();
    readEl.textContent = NAMES[active] + ' · ' + String(active + 1).padStart(2, '0') + ' / 04 · DRIPS ' + drips;
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(i, false); });
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        let next = active;
        if (e.key === 'ArrowRight') next = (active + 1) % tabs.length;
        if (e.key === 'ArrowLeft') next = (active - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = tabs.length - 1;
        select(next, true);
      }
    });
  });

  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(tablist); }
  else window.addEventListener('resize', measure);

  measure();
  readEl.textContent = NAMES[0] + ' · 01 / 04 · DRIPS 0';

  return function () {
    alive = false;
    if (raf) window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-edt',
  componentName: 'EnamelDropTabs'
});

export const mount = component.mount;
export const code = component.code;
export default component;

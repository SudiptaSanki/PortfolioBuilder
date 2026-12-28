import { define } from '../_kit.js';

/* 15 — Followspot rail
   A vertical chapter rail beside a scrollable essay. A theatre lamp head
   swivels a soft conical spotlight onto the active chapter as the panel
   scrolls, and the cone tracks the pointer's height with a small lead.
   Clicking a chapter scrolls the panel to it; arrow keys move too. */

export const meta = {
  slug: 'followspot-rail',
  name: 'Followspot rail',
  group: 'Nav, Tabs & CTA Controls',
  blurb: 'A vertical chapter rail beside a scrollable essay with a theatre lamp head that swivels its spotlight cone onto the active chapter. The cone follows scroll position and leans with the pointer; clicking any chapter scrolls the essay to it, and the focused chapter keeps its pool of light.',
  hint: 'scroll the essay to drive the lamp · click a chapter to jump · pointer height leans the cone'
};

const html = `
<div class="fx-fsr__inner" data-root>
  <div class="fx-fsr__lamp" data-lamp aria-hidden="true">
    <span class="fx-fsr__lens"></span>
  </div>
  <div class="fx-fsr__cone" data-cone aria-hidden="true"></div>

  <div class="fx-fsr__hud">
    <span class="fx-fsr__tag"><i aria-hidden="true"></i>FOLLOWSPOT · RAIL</span>
    <span class="fx-fsr__read" data-read>CH 01 / 05 · CONE 24.0° · 0%</span>
  </div>

  <div class="fx-fsr__body">
    <div class="fx-fsr__rail" role="group" aria-label="Chapters">
      <button class="fx-fsr__chap" type="button" data-chap="0" aria-pressed="true"><i aria-hidden="true"></i><b>01</b><span>Arrival</span></button>
      <button class="fx-fsr__chap" type="button" data-chap="1" aria-pressed="false"><i aria-hidden="true"></i><b>02</b><span>Grain</span></button>
      <button class="fx-fsr__chap" type="button" data-chap="2" aria-pressed="false"><i aria-hidden="true"></i><b>03</b><span>Current</span></button>
      <button class="fx-fsr__chap" type="button" data-chap="3" aria-pressed="false"><i aria-hidden="true"></i><b>04</b><span>Glaze</span></button>
      <button class="fx-fsr__chap" type="button" data-chap="4" aria-pressed="false"><i aria-hidden="true"></i><b>05</b><span>Dusk</span></button>
    </div>

    <div class="fx-fsr__panel" tabindex="0" data-panel aria-label="Essay chapters, scrollable">
      <section class="fx-fsr__sec" data-sec="0">
        <p class="fx-fsr__kicker">CHAPTER 01</p>
        <h2>Arrival</h2>
        <p>The tide comes in at four in the morning and the workshop fills with a cold, silver light. Nobody is awake to see it, which is the point.</p>
        <p>Everything here begins as glass pulled from a furnace, still soft enough to answer to a breath.</p>
      </section>
      <section class="fx-fsr__sec" data-sec="1">
        <p class="fx-fsr__kicker">CHAPTER 02</p>
        <h2>Grain</h2>
        <p>Sand remembers where it came from. Under a lens the grains are whole histories — quartz, shell, a little iron that turns the whole batch green.</p>
        <p>We keep three grades on the bench: bright, amber, and the rough salt sand that only works for casting.</p>
      </section>
      <section class="fx-fsr__sec" data-sec="2">
        <p class="fx-fsr__kicker">CHAPTER 03</p>
        <h2>Current</h2>
        <p>Heat moves through glass like water through a narrow channel. Too fast and it cracks; too slow and it clouds.</p>
        <p>The lamp above follows you down this page the way we follow the temperature: a small, patient lead, constantly corrected.</p>
      </section>
      <section class="fx-fsr__sec" data-sec="3">
        <p class="fx-fsr__kicker">CHAPTER 04</p>
        <h2>Glaze</h2>
        <p>Enamel is glass with opinions. It wants to pool, it wants to drip, and every so often it decides to do exactly what you intended.</p>
        <p>Those rare pieces get a brass seal and a number scratched on the base.</p>
      </section>
      <section class="fx-fsr__sec" data-sec="4">
        <p class="fx-fsr__kicker">CHAPTER 05</p>
        <h2>Dusk</h2>
        <p>By dusk the furnace is banked and the workshop glows amber from the inside. Tomorrow the same tide will come in, and the light will find a different edge.</p>
        <p>Close the rail, wipe the bench, leave the lamp on.</p>
      </section>
    </div>
  </div>

  <p class="fx-fsr__hint">CONE = LINEAR-GRADIENT WEDGE · ANGLE = ATAN2(CHAPTER Y − LAMP Y, 150 PX)</p>
</div>
`;

const css = `
.fx-fsr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-fsr,.fx-fsr *,.fx-fsr *::before,.fx-fsr *::after{box-sizing:border-box}
.fx-fsr__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 80% at 80% 30%,#0E1822 0%,#080B10 56%,#050609 100%)}
.fx-fsr__hud{position:absolute;left:14px;right:14px;top:13px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-fsr__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.34);background:rgba(8,9,12,.66);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-fsr__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-fsr__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-fsr__body{position:absolute;inset:44px 14px 34px 14px;display:grid;grid-template-columns:172px minmax(0,1fr);gap:12px;z-index:3}
.fx-fsr__rail{position:relative;display:flex;flex-direction:column;justify-content:center;gap:4px;padding-left:22px}
.fx-fsr__lamp{position:absolute;left:18px;top:24px;z-index:6;width:44px;height:34px;border-radius:10px 16px 16px 10px;background:linear-gradient(160deg,#2A3342,#121822 60%,#080B10);border:1px solid rgba(244,244,241,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.24),0 8px 16px rgba(0,0,0,.5);pointer-events:none}
.fx-fsr__lens{position:absolute;right:-5px;top:5px;width:13px;height:22px;border-radius:5px;background:radial-gradient(60% 60% at 40% 40%,#FFF6DC,#F59E0B 58%,#8A5207);box-shadow:0 0 14px rgba(245,158,11,.8);transform:rotate(-6deg)}
.fx-fsr__cone{position:absolute;left:56px;top:24px;z-index:2;width:min(62%,330px);height:130px;margin-top:-65px;transform-origin:0 50%;pointer-events:none;clip-path:polygon(0 50%,100% 2%,100% 98%);background:linear-gradient(90deg,rgba(245,158,11,.42),rgba(245,158,11,.16) 44%,rgba(34,211,238,.08) 78%,rgba(34,211,238,0));filter:blur(4px);will-change:transform}
.fx-fsr__chap{appearance:none;position:relative;z-index:4;display:flex;align-items:center;gap:9px;min-height:44px;padding:0 12px 0 10px;border-radius:12px;border:1px solid transparent;background:transparent;color:#98A2B3;font-family:inherit;font-size:12.5px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;text-align:left;touch-action:manipulation;transition:color .28s,background .28s,border-color .28s,transform .3s cubic-bezier(.2,1.5,.4,1)}
.fx-fsr__chap i{width:8px;height:8px;flex:none;border-radius:50%;background:rgba(244,244,241,.24);transition:background .28s,box-shadow .28s,transform .28s}
.fx-fsr__chap b{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;font-weight:700;letter-spacing:.08em;color:#6E7A8C;font-variant-numeric:tabular-nums}
.fx-fsr__chap span{white-space:nowrap}
.fx-fsr__chap:active{transform:scale(.97)}
.fx-fsr__chap[aria-pressed="true"]{color:#F4F4F1;background:linear-gradient(90deg,rgba(245,158,11,.18),rgba(245,158,11,.02));border-color:rgba(245,158,11,.3)}
.fx-fsr__chap[aria-pressed="true"] i{background:#F59E0B;box-shadow:0 0 10px rgba(245,158,11,.9);transform:scale(1.25)}
.fx-fsr__chap[aria-pressed="true"] b{color:#F59E0B}
.fx-fsr__chap:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
@media (hover:hover){
  .fx-fsr__chap:hover{color:#F4F4F1;background:rgba(244,244,241,.05)}
}
.fx-fsr__panel{position:relative;overflow-y:auto;overscroll-behavior:contain;padding:2px 16px 120px 14px;border-left:1px solid rgba(244,244,241,.1);scrollbar-width:thin;scrollbar-color:rgba(244,244,241,.2) transparent;outline:none}
.fx-fsr__panel:focus-visible{outline:2px solid rgba(34,211,238,.7);outline-offset:2px;border-radius:10px}
.fx-fsr__sec{min-height:74%;padding:10px 0 18px;border-bottom:1px dashed rgba(244,244,241,.08)}
.fx-fsr__sec:last-child{border-bottom:0;min-height:88%}
.fx-fsr__kicker{margin:0 0 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;color:#F59E0B}
.fx-fsr__sec h2{margin:0 0 10px;font-size:clamp(21px,4cqw,28px);font-weight:600;letter-spacing:-.045em;line-height:1;color:#F4F4F1}
.fx-fsr__sec p{margin:0 0 11px;font-size:12.5px;line-height:1.62;color:#A9B1BF;max-width:46ch;text-wrap:pretty}
.fx-fsr__hint{position:absolute;left:0;right:0;bottom:12px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.3px;letter-spacing:.11em;color:rgba(155,163,180,.58);pointer-events:none}
@container (max-width:460px){
  .fx-fsr__body{grid-template-columns:132px minmax(0,1fr);gap:8px;inset:42px 10px 32px 10px}
  .fx-fsr__rail{padding-left:12px}
  .fx-fsr__chap{padding:0 8px;font-size:11.5px;gap:6px}
  .fx-fsr__cone{width:min(74%,240px);left:44px}
  .fx-fsr__sec p{font-size:11.5px}
  .fx-fsr__hint,.fx-fsr__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-fsr__chap{transition:none !important}
}
`;

const twHtml = `
<div class="fx-fsr__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-fsr__lamp absolute left-[18px] top-6 z-[6] h-[34px] w-11" data-lamp aria-hidden="true">
    <span class="fx-fsr__lens absolute -right-[5px] top-[5px] h-[22px] w-[13px] rounded-[5px]"></span>
  </div>
  <div class="fx-fsr__cone pointer-events-none absolute left-14 top-6 z-[2] -mt-[65px] h-[130px] w-[min(62%,330px)]" data-cone aria-hidden="true"></div>

  <div class="fx-fsr__hud pointer-events-none absolute inset-x-3.5 top-3 z-[8] flex items-center justify-between gap-2">
    <span class="fx-fsr__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>FOLLOWSPOT · RAIL</span>
    <span class="fx-fsr__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>CH 01 / 05 · CONE 24.0° · 0%</span>
  </div>

  <div class="fx-fsr__body absolute inset-x-3.5 bottom-[34px] top-11 z-[3] grid grid-cols-[172px_minmax(0,1fr)] gap-3">
    <div class="fx-fsr__rail relative flex flex-col justify-center gap-1 pl-[22px]" role="group" aria-label="Chapters">
      <button class="fx-fsr__chap relative z-[4] flex min-h-11 cursor-pointer touch-manipulation items-center gap-2 rounded-xl px-3 text-left font-semibold" type="button" data-chap="0" aria-pressed="true"><i aria-hidden="true"></i><b>01</b><span>Arrival</span></button>
      <button class="fx-fsr__chap relative z-[4] flex min-h-11 cursor-pointer touch-manipulation items-center gap-2 rounded-xl px-3 text-left font-semibold" type="button" data-chap="1" aria-pressed="false"><i aria-hidden="true"></i><b>02</b><span>Grain</span></button>
      <button class="fx-fsr__chap relative z-[4] flex min-h-11 cursor-pointer touch-manipulation items-center gap-2 rounded-xl px-3 text-left font-semibold" type="button" data-chap="2" aria-pressed="false"><i aria-hidden="true"></i><b>03</b><span>Current</span></button>
      <button class="fx-fsr__chap relative z-[4] flex min-h-11 cursor-pointer touch-manipulation items-center gap-2 rounded-xl px-3 text-left font-semibold" type="button" data-chap="3" aria-pressed="false"><i aria-hidden="true"></i><b>04</b><span>Glaze</span></button>
      <button class="fx-fsr__chap relative z-[4] flex min-h-11 cursor-pointer touch-manipulation items-center gap-2 rounded-xl px-3 text-left font-semibold" type="button" data-chap="4" aria-pressed="false"><i aria-hidden="true"></i><b>05</b><span>Dusk</span></button>
    </div>

    <div class="fx-fsr__panel relative overflow-y-auto border-l px-4 pb-[120px] pt-0.5" tabindex="0" data-panel aria-label="Essay chapters, scrollable">
      <section class="fx-fsr__sec min-h-[74%] py-2.5" data-sec="0">
        <p class="fx-fsr__kicker mb-1.5 mt-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.18em]">CHAPTER 01</p>
        <h2 class="mb-2.5 mt-0 font-semibold">Arrival</h2>
        <p class="mb-3 mt-0">The tide comes in at four in the morning and the workshop fills with a cold, silver light. Nobody is awake to see it, which is the point.</p>
        <p class="mb-3 mt-0">Everything here begins as glass pulled from a furnace, still soft enough to answer to a breath.</p>
      </section>
      <section class="fx-fsr__sec min-h-[74%] py-2.5" data-sec="1">
        <p class="fx-fsr__kicker mb-1.5 mt-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.18em]">CHAPTER 02</p>
        <h2 class="mb-2.5 mt-0 font-semibold">Grain</h2>
        <p class="mb-3 mt-0">Sand remembers where it came from. Under a lens the grains are whole histories — quartz, shell, a little iron that turns the whole batch green.</p>
        <p class="mb-3 mt-0">We keep three grades on the bench: bright, amber, and the rough salt sand that only works for casting.</p>
      </section>
      <section class="fx-fsr__sec min-h-[74%] py-2.5" data-sec="2">
        <p class="fx-fsr__kicker mb-1.5 mt-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.18em]">CHAPTER 03</p>
        <h2 class="mb-2.5 mt-0 font-semibold">Current</h2>
        <p class="mb-3 mt-0">Heat moves through glass like water through a narrow channel. Too fast and it cracks; too slow and it clouds.</p>
        <p class="mb-3 mt-0">The lamp above follows you down this page the way we follow the temperature: a small, patient lead, constantly corrected.</p>
      </section>
      <section class="fx-fsr__sec min-h-[74%] py-2.5" data-sec="3">
        <p class="fx-fsr__kicker mb-1.5 mt-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.18em]">CHAPTER 04</p>
        <h2 class="mb-2.5 mt-0 font-semibold">Glaze</h2>
        <p class="mb-3 mt-0">Enamel is glass with opinions. It wants to pool, it wants to drip, and every so often it decides to do exactly what you intended.</p>
        <p class="mb-3 mt-0">Those rare pieces get a brass seal and a number scratched on the base.</p>
      </section>
      <section class="fx-fsr__sec min-h-[88%] py-2.5" data-sec="4">
        <p class="fx-fsr__kicker mb-1.5 mt-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.18em]">CHAPTER 05</p>
        <h2 class="mb-2.5 mt-0 font-semibold">Dusk</h2>
        <p class="mb-3 mt-0">By dusk the furnace is banked and the workshop glows amber from the inside. Tomorrow the same tide will come in, and the light will find a different edge.</p>
        <p class="mb-3 mt-0">Close the rail, wipe the bench, leave the lamp on.</p>
      </section>
    </div>
  </div>

  <p class="fx-fsr__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.3px] tracking-[0.11em]">CONE = LINEAR-GRADIENT WEDGE · ANGLE = ATAN2(CHAPTER Y − LAMP Y, 150 PX)</p>
</div>
`;

const twCss = css;

function setup(root) {
  const panel = root.querySelector('[data-panel]');
  const cone = root.querySelector('[data-cone]');
  const chaps = Array.from(root.querySelectorAll('[data-chap]'));
  const secs = Array.from(root.querySelectorAll('[data-sec]'));
  const readEl = root.querySelector('[data-read]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  let active = 0;
  let angle = 24, angleTarget = 24;
  let lead = 0, leadTarget = 0;
  let raf = 0, last = 0, alive = true, scrollQueued = false, ro = null, ignoreScroll = 0;

  function targets() {
    const inner = root.getBoundingClientRect();
    const lampY = inner.top + 24 + 17;
    const item = chaps[active];
    const r = item.getBoundingClientRect();
    const targetY = r.top + r.height / 2;
    const lampR = root.querySelector('[data-lamp]').getBoundingClientRect();
    const dx = Math.max(60, (r.left + 12) - (lampR.left + 30));
    const deg = Math.atan2(targetY - lampY, dx) * 180 / Math.PI;
    angleTarget = deg + lead;
  }

  function paint() {
    cone.style.transform = 'rotate(' + angle.toFixed(2) + 'deg)';
    const max = panel.scrollHeight - panel.clientHeight;
    const pct = max > 0 ? Math.round((panel.scrollTop / max) * 100) : 0;
    readEl.textContent = 'CH ' + String(active + 1).padStart(2, '0') + ' / 05 · CONE ' + angle.toFixed(1) + '° · ' + pct + '%';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    angle += (angleTarget - angle) * Math.min(1, dt * 9);
    paint();
    if (Math.abs(angleTarget - angle) > 0.05) raf = window.requestAnimationFrame(loop);
    else { angle = angleTarget; paint(); }
  }

  function start() {
    if (reduce) { angle = angleTarget; paint(); return; }
    if (raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function setActive(i, fromScroll) {
    active = Math.max(0, Math.min(chaps.length - 1, i));
    chaps.forEach(function (c, idx) { c.setAttribute('aria-pressed', idx === active ? 'true' : 'false'); });
    targets();
    start();
    if (!fromScroll) paint();
  }

  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(function () {
      scrollQueued = false;
      if (ignoreScroll > 0) { ignoreScroll -= 1; return; }
      const pr = panel.getBoundingClientRect();
      const probe = pr.top + pr.height * 0.34;
      let best = 0, bestDist = Infinity;
      secs.forEach(function (sec, idx) {
        const r = sec.getBoundingClientRect();
        const mid = r.top + Math.min(r.height * 0.36, 110);
        const dist = Math.abs(mid - probe);
        if (dist < bestDist) { bestDist = dist; best = idx; }
      });
      if (best !== active) setActive(best, true);
      else paint();
    });
  }

  chaps.forEach(function (chap, idx) {
    chap.addEventListener('click', function () {
      setActive(idx, false);
      const sec = secs[idx];
      const top = sec.offsetTop;
      ignoreScroll = 4;
      panel.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
      paint();
    });
    chap.addEventListener('keydown', function (e) {
      const keys = e.key;
      if (keys === 'ArrowDown' || keys === 'ArrowUp') {
        e.preventDefault();
        const next = keys === 'ArrowDown' ? Math.min(chaps.length - 1, idx + 1) : Math.max(0, idx - 1);
        chaps[next].focus();
        chaps[next].click();
      }
    });
  });

  function onPointerMove(e) {
    const r = root.getBoundingClientRect();
    const lampY = r.top + 41;
    leadTarget = Math.max(-7, Math.min(7, ((e.clientY - lampY) / Math.max(1, r.height) - 0.3) * 14));
    lead = reduce ? leadTarget : lead * 0.8 + leadTarget * 0.2;
    targets();
    if (reduce) { angle = angleTarget; paint(); } else start();
  }
  function onPointerLeave() {
    leadTarget = 0; lead = 0;
    targets();
    if (reduce) { angle = angleTarget; paint(); } else start();
  }

  panel.addEventListener('scroll', onScroll, { passive: true });
  root.addEventListener('pointermove', onPointerMove);
  root.addEventListener('pointerleave', onPointerLeave);

  if (window.ResizeObserver) { ro = new window.ResizeObserver(function () { targets(); start(); }); ro.observe(root); }
  else window.addEventListener('resize', targets);

  setActive(0, false);
  angle = angleTarget; paint();

  return function () {
    alive = false;
    if (raf) window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', targets);
    panel.removeEventListener('scroll', onScroll);
    root.removeEventListener('pointermove', onPointerMove);
    root.removeEventListener('pointerleave', onPointerLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fsr',
  componentName: 'FollowspotRail'
});

export const mount = component.mount;
export const code = component.code;
export default component;

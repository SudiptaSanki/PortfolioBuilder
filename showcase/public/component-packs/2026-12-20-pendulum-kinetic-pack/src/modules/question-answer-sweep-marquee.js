import { define } from '../_kit.js';

/* 08 — Question-to-answer sweep marquee
   Two infinite marquee strips: the ask strip runs "Need a site? · Need a
   brand? · Need it fast?" on acid lime, the answer strip runs "We got you."
   on obsidian. A diagonal sweep blade crosses the stage and swaps one for the
   other, its tilt driven by a swinging plumb needle. */

export const meta = {
  slug: 'question-answer-sweep-marquee',
  name: 'Question-to-answer sweep marquee',
  group: 'Kinetic Wipe & Clip-Path Reveals',
  blurb: 'An ask marquee of rapid-fire questions on acid lime swaps for an obsidian answer marquee reading \u201cWe got you.\u201d A diagonal sweep blade crosses the stage, its tilt set by a swinging plumb needle. Toggle, pause, and let it loop.',
  hint: 'sweep / ask toggle · pause the marquee · auto alternates'
};

const html = `
<div class="fx-qsm__inner" data-root>
  <div class="fx-qsm__ask" aria-hidden="true">
    <span class="fx-qsm__badge">ASK</span>
    <div class="fx-qsm__rows">
      <div class="fx-qsm__row"><div class="fx-qsm__track" data-track="ask1"><span>NEED A SITE?</span><b>✦</b><span>NEED A BRAND?</span><b>✦</b><span>NEED IT FAST?</span><b>✦</b><span>NEED A TEAM?</span><b>✦</b></div></div>
      <div class="fx-qsm__row fx-qsm__row--outline"><div class="fx-qsm__track fx-qsm__track--rev" data-track="ask2"><span>NEED A SITE?</span><b>✦</b><span>NEED A BRAND?</span><b>✦</b><span>NEED IT FAST?</span><b>✦</b><span>NEED A TEAM?</span><b>✦</b></div></div>
    </div>
  </div>

  <div class="fx-qsm__answer" data-answer aria-hidden="true">
    <span class="fx-qsm__badge fx-qsm__badge--lime">ANSWER</span>
    <div class="fx-qsm__rows">
      <div class="fx-qsm__row"><div class="fx-qsm__track" data-track="ans1"><span>WE GOT YOU.</span><b>✦</b><span>WE GOT YOU.</span><b>✦</b><span>WE GOT YOU.</span><b>✦</b></div></div>
      <div class="fx-qsm__row fx-qsm__row--ghost"><div class="fx-qsm__track fx-qsm__track--rev" data-track="ans2"><span>WE GOT YOU.</span><b>✦</b><span>WE GOT YOU.</span><b>✦</b><span>WE GOT YOU.</span><b>✦</b></div></div>
    </div>
  </div>

  <div class="fx-qsm__blade" data-blade aria-hidden="true">
    <span class="fx-qsm__blade-line"></span>
    <span class="fx-qsm__bob"></span>
  </div>

  <div class="fx-qsm__top">
    <span class="fx-qsm__tag"><i aria-hidden="true"></i>SWEEP MARQUEE · 08</span>
    <span class="fx-qsm__read">PHASE <b data-phase>ASK</b> · <span data-progress>0%</span></span>
  </div>

  <div class="fx-qsm__bottom">
    <div class="fx-qsm__state"><i aria-hidden="true"></i><span data-state>LOOPING</span></div>
    <div class="fx-qsm__actions">
      <button class="fx-qsm__btn" type="button" data-toggle>Reveal answer →</button>
      <button class="fx-qsm__btn fx-qsm__btn--ghost" type="button" data-pause aria-pressed="false">Pause</button>
    </div>
  </div>
  <p class="fx-qsm__hint">DIAGONAL BLADE TILT = 14° + sin(t) · 8° · CLIP-PATH POLYGON SWEEP</p>
</div>
`;

const css = `
.fx-qsm{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#C6FF3D;color:#0F1400;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-qsm,.fx-qsm *,.fx-qsm *::before,.fx-qsm *::after{box-sizing:border-box}
.fx-qsm__inner{position:absolute;inset:0;overflow:hidden}
.fx-qsm__ask,.fx-qsm__answer{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:10px;overflow:hidden}
.fx-qsm__ask{background:
  radial-gradient(90% 70% at 50% 44%,rgba(255,255,255,.3),transparent 62%),
  radial-gradient(rgba(15,20,0,.13) 1px,transparent 1.2px);background-size:auto,24px 24px}
.fx-qsm__answer{background-color:#0F1400;background-image:
  radial-gradient(90% 70% at 50% 44%,rgba(198,255,61,.13),transparent 58%),
  radial-gradient(rgba(198,255,61,.14) 1px,transparent 1.2px);background-size:auto,24px 24px;color:#F8FAFC;will-change:clip-path}
.fx-qsm__badge{position:absolute;left:16px;top:46px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.18em;
  padding:4px 8px;border-radius:999px;border:1px solid rgba(15,20,0,.4);background:rgba(255,255,255,.34);color:#0F1400;z-index:2}
.fx-qsm__badge--lime{color:#C6FF3D;border-color:rgba(198,255,61,.44);background:rgba(15,20,0,.6)}

.fx-qsm__rows{display:grid;gap:6px;width:100%;transform:rotate(-2deg) scale(1.04);margin-top:8px}
.fx-qsm__row{overflow:hidden;white-space:nowrap;border-top:1.5px solid currentColor;border-bottom:1.5px solid currentColor;padding:5px 0}
.fx-qsm__row--outline{border-top-style:dashed;border-bottom-style:dashed;opacity:.64}
.fx-qsm__row--ghost{opacity:.58;border-top-style:dashed;border-bottom-style:dashed}
.fx-qsm__track{display:flex;align-items:center;gap:22px;width:max-content;padding-left:0;
  font-size:clamp(34px,9.8cqw,78px);font-weight:700;letter-spacing:-.05em;line-height:.92;text-transform:uppercase;
  animation:fx-qsm-run 17s linear infinite;will-change:transform}
.fx-qsm__track--rev{animation-direction:reverse;animation-duration:21s}
.fx-qsm__answer .fx-qsm__track{color:#F8FAFC}
.fx-qsm__track b{font-weight:400;color:#C6FF3D;font-size:.7em}
.fx-qsm__ask .fx-qsm__track b{color:#0F1400;opacity:.5}
.fx-qsm.is-paused .fx-qsm__track{animation-play-state:paused}

.fx-qsm__blade{position:absolute;inset:0;z-index:5;pointer-events:none;will-change:transform}
.fx-qsm__blade-line{position:absolute;top:-12%;bottom:-12%;left:50%;width:2px;margin-left:-1px;background:#0F1400;box-shadow:0 0 0 1px rgba(198,255,61,.5)}
.fx-qsm__bob{position:absolute;left:50%;bottom:22%;width:14px;height:14px;margin-left:-7px;border-radius:50%;
  background:conic-gradient(from 200deg,#F8FAFC,#94A3B8 30%,#F8FAFC 52%,#64748B 76%,#F8FAFC);box-shadow:0 0 0 4px #0F1400,0 4px 10px rgba(0,0,0,.5)}

.fx-qsm__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-qsm__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#0F1400;
  border:1px solid rgba(15,20,0,.32);background:rgba(255,255,255,.35);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-qsm__tag i{width:5px;height:5px;border-radius:50%;background:#0F1400}
.fx-qsm__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#F8FAFC;background:rgba(15,20,0,.86);border:1px solid rgba(198,255,61,.36);padding:5px 9px;border-radius:999px;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-qsm__read b{color:#C6FF3D}

.fx-qsm__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-qsm__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#0F1400}
.fx-qsm__state i{width:5px;height:5px;border-radius:50%;background:#0F1400}
.fx-qsm__actions{display:flex;align-items:center;gap:6px}
.fx-qsm__btn{appearance:none;border:1px solid #0F1400;background:#0F1400;color:#C6FF3D;cursor:pointer;padding:7px 12px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s,box-shadow .25s}
.fx-qsm__btn:hover{transform:translateY(-2px);background:#F8FAFC;color:#0F1400;box-shadow:0 8px 16px rgba(15,20,0,.26)}
.fx-qsm__btn:active{transform:scale(.95)}
.fx-qsm__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-qsm__btn--ghost{background:rgba(255,255,255,.28);color:#0F1400;border-color:rgba(15,20,0,.4)}
.fx-qsm__btn--ghost:hover{background:#0F1400;color:#C6FF3D}
.fx-qsm__btn--ghost[aria-pressed="true"]{background:#38BDF8;border-color:#38BDF8;color:#06131F}
.fx-qsm__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(15,20,0,.56);z-index:7;pointer-events:none}

@keyframes fx-qsm-run{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@container (max-width:400px){
  .fx-qsm__track{font-size:clamp(26px,9.4cqw,40px);gap:14px}
  .fx-qsm__badge{top:42px;left:12px}
  .fx-qsm__read{display:none}
  .fx-qsm__bottom{bottom:24px}
  .fx-qsm__btn{padding:6px 9px;font-size:7.5px}
  .fx-qsm__top{left:11px;right:11px;top:11px}
  .fx-qsm__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-qsm__track{animation:none}
  .fx-qsm__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-qsm__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-qsm__ask absolute inset-0 flex flex-col justify-center gap-2.5 overflow-hidden" aria-hidden="true">
    <span class="fx-qsm__badge absolute left-4 top-[46px] rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.18em]">ASK</span>
    <div class="fx-qsm__rows grid w-full gap-1.5">
      <div class="fx-qsm__row overflow-hidden whitespace-nowrap border-y-[1.5px] py-1"><div class="fx-qsm__track flex w-max items-center gap-5 font-bold uppercase" data-track="ask1"><span>NEED A SITE?</span><b>✦</b><span>NEED A BRAND?</span><b>✦</b><span>NEED IT FAST?</span><b>✦</b><span>NEED A TEAM?</span><b>✦</b></div></div>
      <div class="fx-qsm__row fx-qsm__row--outline overflow-hidden whitespace-nowrap border-y-[1.5px] py-1"><div class="fx-qsm__track fx-qsm__track--rev flex w-max items-center gap-5 font-bold uppercase" data-track="ask2"><span>NEED A SITE?</span><b>✦</b><span>NEED A BRAND?</span><b>✦</b><span>NEED IT FAST?</span><b>✦</b><span>NEED A TEAM?</span><b>✦</b></div></div>
    </div>
  </div>

  <div class="fx-qsm__answer absolute inset-0 flex flex-col justify-center gap-2.5 overflow-hidden" data-answer aria-hidden="true">
    <span class="fx-qsm__badge fx-qsm__badge--lime absolute left-4 top-[46px] rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.18em]">ANSWER</span>
    <div class="fx-qsm__rows grid w-full gap-1.5">
      <div class="fx-qsm__row overflow-hidden whitespace-nowrap border-y-[1.5px] py-1"><div class="fx-qsm__track flex w-max items-center gap-5 font-bold uppercase" data-track="ans1"><span>WE GOT YOU.</span><b>✦</b><span>WE GOT YOU.</span><b>✦</b><span>WE GOT YOU.</span><b>✦</b></div></div>
      <div class="fx-qsm__row fx-qsm__row--ghost overflow-hidden whitespace-nowrap border-y-[1.5px] py-1"><div class="fx-qsm__track fx-qsm__track--rev flex w-max items-center gap-5 font-bold uppercase" data-track="ans2"><span>WE GOT YOU.</span><b>✦</b><span>WE GOT YOU.</span><b>✦</b><span>WE GOT YOU.</span><b>✦</b></div></div>
    </div>
  </div>

  <div class="fx-qsm__blade pointer-events-none absolute inset-0 z-[5]" data-blade aria-hidden="true">
    <span class="fx-qsm__blade-line absolute bottom-[-12%] left-1/2 top-[-12%] w-0.5 -ml-px"></span>
    <span class="fx-qsm__bob absolute bottom-[22%] left-1/2 -ml-[7px] size-3.5 rounded-full"></span>
  </div>

  <div class="fx-qsm__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-qsm__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SWEEP MARQUEE · 08</span>
    <span class="fx-qsm__read whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]">PHASE <b data-phase>ASK</b> · <span data-progress>0%</span></span>
  </div>

  <div class="fx-qsm__bottom absolute inset-x-3.5 bottom-6 z-[8] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-qsm__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>LOOPING</span></div>
    <div class="fx-qsm__actions flex items-center gap-1.5">
      <button class="fx-qsm__btn cursor-pointer rounded-full border border-[#0F1400] bg-[#0F1400] px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#C6FF3D]" type="button" data-toggle>Reveal answer →</button>
      <button class="fx-qsm__btn fx-qsm__btn--ghost cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-pause aria-pressed="false">Pause</button>
    </div>
  </div>
  <p class="fx-qsm__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">DIAGONAL BLADE TILT = 14° + sin(t) · 8° · CLIP-PATH POLYGON SWEEP</p>
</div>
`;

const twCss = css;

function setup(root) {
  const answer = root.querySelector('[data-answer]');
  const blade = root.querySelector('[data-blade]');
  const phaseEl = root.querySelector('[data-phase]');
  const progEl = root.querySelector('[data-progress]');
  const stateEl = root.querySelector('[data-state]');
  const toggleBtn = root.querySelector('[data-toggle]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, p = 0, target = 0, clock = 0, hold = 0;
  let paused = false, raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    render();
  }

  function clipFor(x0, tilt) {
    const dx = Math.sin(tilt), dy = Math.cos(tilt);
    const pts = [[0, 0], [W, 0], [W, H], [0, H]];
    const out = [];
    const side = (px, py) => -(dx * (py - 0) - dy * (px - x0));
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      const sa = side(a[0], a[1]), sb = side(b[0], b[1]);
      if (sa >= 0) out.push(a);
      if ((sa >= 0) !== (sb >= 0)) {
        const t = sa / (sa - sb);
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    if (!out.length) return 'polygon(0px 0px,0px 0px,0px 0px)';
    return 'polygon(' + out.map((pt) => pt[0].toFixed(1) + 'px ' + pt[1].toFixed(1) + 'px').join(',') + ')';
  }

  function render() {
    const tilt = 0.245 + Math.sin(clock * 1.7) * 0.14;
    const x0 = (1.18 - 1.42 * p) * W;
    answer.style.clipPath = clipFor(x0, tilt);
    const deg = (tilt * 180) / Math.PI;
    blade.style.transform = 'translate3d(' + x0.toFixed(1) + 'px,' + (H * 0.3).toFixed(1) + 'px,0) rotate(' + (-deg).toFixed(2) + 'deg)';
    progEl.textContent = Math.round(p * 100) + '%';
    phaseEl.textContent = p > 0.5 ? 'ANSWER' : 'ASK';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    const ease = Math.min(1, dt * 7.5);
    p += (target - p) * ease;
    if (Math.abs(target - p) < 0.001) p = target;
    if (!paused) {
      hold += dt;
      if (hold > 3.4) {
        hold = 0;
        target = target > 0.5 ? 0 : 1;
        syncToggle(target > 0.5);
      }
    }
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function syncToggle(showAnswer) {
    toggleBtn.textContent = showAnswer ? '← Ask again' : 'Reveal answer →';
    stateEl.textContent = paused ? 'PAUSED' : showAnswer ? 'ANSWER UP' : 'ASKING';
  }

  function toggle() {
    if (reduce) {
      target = target > 0.5 ? 0 : 1;
      p = target;
      hold = 0;
      syncToggle(target > 0.5);
      render();
      return;
    }
    target = target > 0.5 ? 0 : 1;
    hold = 0;
    syncToggle(target > 0.5);
    start();
  }

  function pause() {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Play' : 'Pause';
    root.classList.toggle('is-paused', paused);
    stateEl.textContent = paused ? 'PAUSED' : target > 0.5 ? 'ANSWER UP' : 'ASKING';
    if (!paused && !reduce) start();
  }

  toggleBtn.addEventListener('click', toggle);
  pauseBtn.addEventListener('click', pause);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  if (reduce) { p = 0; target = 0; render(); }
  else start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-qsm',
  componentName: 'QuestionAnswerSweepMarquee'
});

export const mount = component.mount;
export const code = component.code;
export default component;

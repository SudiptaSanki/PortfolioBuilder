import { define } from '../_kit.js';

/* 10 — Rotating beam spotlight wipe
   A lamp anchored at the top-centre of the stage swings a wedge-shaped
   spotlight across it. Everything inside the beam is clipped to a polygon
   wedge and flips from the dark "question" face to the bright "answer" face.
   Aim it with the pointer, drag the lamp, or let it auto-sweep. */

export const meta = {
  slug: 'rotating-beam-spotlight-wipe',
  name: 'Rotating beam spotlight wipe',
  group: 'Kinetic Wipe & Clip-Path Reveals',
  blurb: 'A top-centre lamp sweeps a wedge spotlight across the stage; whatever falls inside the polygon wedge flips from the dark question face to a bright answer face. Move the pointer to aim it, drag the lamp, or let it auto-sweep.',
  hint: 'move pointer to aim the beam · drag the lamp · auto sweep toggle · arrow keys'
};

const html = `
<div class="fx-rbw__inner" data-root>
  <div class="fx-rbw__dark" aria-hidden="true">
    <span class="fx-rbw__kicker">QUESTION · IN THE DARK</span>
    <strong>WHO\u2019S<br />IN THE<br />DARK?</strong>
    <span class="fx-rbw__sub">No brief · no budget · no plan</span>
  </div>

  <div class="fx-rbw__lit" data-lit aria-hidden="true">
    <span class="fx-rbw__kicker">ANSWER · IN THE BEAM</span>
    <strong>STAY IN<br />THE SPOT<br />LIGHT.</strong>
    <span class="fx-rbw__sub">Brief in a day · launch in a week</span>
  </div>
  <div class="fx-rbw__beam" data-beam aria-hidden="true"></div>

  <div class="fx-rbw__grid" aria-hidden="true"></div>

  <div class="fx-rbw__lamp" data-lamp aria-hidden="true">
    <span class="fx-rbw__lamp-arm"></span>
    <span class="fx-rbw__lamp-head"><i></i></span>
  </div>

  <button class="fx-rbw__grab" type="button" data-grab aria-label="Drag the lamp to aim the spotlight beam. Arrow keys rotate it."></button>

  <div class="fx-rbw__top">
    <span class="fx-rbw__tag"><i aria-hidden="true"></i>BEAM SPOTLIGHT · 10</span>
    <span class="fx-rbw__read">BEAM <b data-angle>0°</b> · <span data-mode>AUTO</span></span>
  </div>

  <div class="fx-rbw__bottom">
    <div class="fx-rbw__state"><i aria-hidden="true"></i><span data-state>SWEEPING</span></div>
    <div class="fx-rbw__actions">
      <button class="fx-rbw__btn" type="button" data-auto aria-pressed="true">Auto · on</button>
      <button class="fx-rbw__btn fx-rbw__btn--ghost" type="button" data-aim="-1" aria-label="Aim left">←</button>
      <button class="fx-rbw__btn fx-rbw__btn--ghost" type="button" data-aim="1" aria-label="Aim right">→</button>
    </div>
  </div>
  <p class="fx-rbw__hint">WEDGE = ANCHOR + 7 ARC POINTS AT ±21° · CLIP-PATH POLYGON</p>
</div>
`;

const css = `
.fx-rbw{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0B0E13;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-rbw,.fx-rbw *,.fx-rbw *::before,.fx-rbw *::after{box-sizing:border-box}
.fx-rbw__inner{position:absolute;inset:0;overflow:hidden}
.fx-rbw__dark,.fx-rbw__lit{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0 6% 5%;gap:8px}
.fx-rbw__dark{background:
  radial-gradient(80% 70% at 50% 40%,rgba(56,189,248,.13),transparent 60%),linear-gradient(180deg,#111722 0%,#07090D 100%);color:#8E9BB0}
.fx-rbw__dark strong{color:#273243}
.fx-rbw__lit{background:
  radial-gradient(80% 70% at 50% 42%,rgba(255,255,255,.92),rgba(198,255,61,.42) 58%,#C6FF3D 100%);color:#0F1400;will-change:clip-path;z-index:2}
.fx-rbw__lit strong{color:#0F1400}
.fx-rbw__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.22em;opacity:.72}
.fx-rbw__dark strong,.fx-rbw__lit strong{font-size:clamp(40px,11.6cqw,92px);font-weight:700;letter-spacing:-.06em;line-height:.86;text-transform:uppercase}
.fx-rbw__sub{font-size:clamp(10px,2.2cqw,13px);letter-spacing:-.005em;opacity:.75}
.fx-rbw__beam{position:absolute;inset:0;z-index:3;pointer-events:none;will-change:clip-path;opacity:.5;mix-blend-mode:screen;
  background:conic-gradient(from 0deg at 50% 12%,transparent 0deg,rgba(198,255,61,.5) 20deg,rgba(255,255,255,.5) 30deg,rgba(198,255,61,.5) 40deg,transparent 60deg)}
.fx-rbw__grid{position:absolute;inset:0;z-index:4;pointer-events:none;background:radial-gradient(110% 100% at 50% 50%,transparent 56%,rgba(0,0,0,.24) 100%)}

.fx-rbw__lamp{position:absolute;left:0;top:0;z-index:6;pointer-events:none;will-change:transform}
.fx-rbw__lamp-arm{position:absolute;left:-4px;top:-8px;width:8px;height:28px;border-radius:4px;background:linear-gradient(180deg,#F8FAFC,#708096 58%,#29313D);box-shadow:0 2px 5px rgba(0,0,0,.5)}
.fx-rbw__lamp-head{position:absolute;left:-21px;top:16px;width:42px;height:34px;border-radius:8px 8px 16px 16px;
  background:radial-gradient(120% 100% at 30% 18%,#4C5A70,#1B222E 56%,#0A0D13);border:1px solid rgba(248,250,252,.28);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 8px 16px rgba(0,0,0,.5),0 14px 34px rgba(198,255,61,.36)}
.fx-rbw__lamp-head i{position:absolute;left:50%;bottom:3px;width:24px;height:9px;transform:translateX(-50%);border-radius:50%;
  background:radial-gradient(closest-side,#FFFFFF,#C6FF3D 70%,transparent);box-shadow:0 4px 16px 4px rgba(198,255,61,.7)}

.fx-rbw__grab{position:absolute;left:0;top:0;z-index:9;width:64px;height:64px;padding:0;border:0;border-radius:18px;background:transparent;cursor:grab;touch-action:none;outline:none;transition:box-shadow .25s,background .25s}
.fx-rbw__grab:hover{background:radial-gradient(closest-side,rgba(198,255,61,.22),transparent 74%);box-shadow:inset 0 0 0 2px rgba(198,255,61,.62)}
.fx-rbw__grab:active{cursor:grabbing}
.fx-rbw__grab:focus-visible{box-shadow:0 0 0 3px #38BDF8,0 0 0 5px #0B0E13}

.fx-rbw__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-rbw__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-rbw__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-rbw__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-rbw__read b{color:#C6FF3D}

.fx-rbw__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-rbw__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#98A4B8}
.fx-rbw__state i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-rbw__actions{display:flex;align-items:center;gap:6px}
.fx-rbw__btn{appearance:none;border:1px solid #C6FF3D;background:#C6FF3D;color:#0F1400;cursor:pointer;padding:7px 12px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.05em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s,box-shadow .25s}
.fx-rbw__btn:hover{transform:translateY(-2px);background:#F8FAFC;border-color:#F8FAFC;box-shadow:0 8px 18px rgba(198,255,61,.26)}
.fx-rbw__btn:active{transform:scale(.95)}
.fx-rbw__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-rbw__btn--ghost{background:rgba(248,250,252,.07);border-color:rgba(248,250,252,.28);color:#D5DBE6;padding:7px 10px}
.fx-rbw__btn--ghost:hover{background:#F8FAFC;color:#0B0E13;border-color:#F8FAFC}
.fx-rbw__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@container (max-width:400px){
  .fx-rbw__dark strong,.fx-rbw__lit strong{font-size:clamp(34px,12.4cqw,54px)}
  .fx-rbw__read{display:none}
  .fx-rbw__dark,.fx-rbw__lit{padding:0 5% 3%}
  .fx-rbw__bottom{bottom:24px}
  .fx-rbw__btn{padding:6px 9px;font-size:7.5px}
  .fx-rbw__top{left:11px;right:11px;top:11px}
  .fx-rbw__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-rbw__grab,.fx-rbw__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-rbw__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-rbw__dark absolute inset-0 flex flex-col items-center justify-center gap-2 text-center" aria-hidden="true">
    <span class="fx-rbw__kicker font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.22em]">QUESTION · IN THE DARK</span>
    <strong class="font-bold uppercase">WHO\u2019S<br />IN THE<br />DARK?</strong>
    <span class="fx-rbw__sub">No brief · no budget · no plan</span>
  </div>
  <div class="fx-rbw__lit absolute inset-0 z-[2] flex flex-col items-center justify-center gap-2 text-center" data-lit aria-hidden="true">
    <span class="fx-rbw__kicker font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.22em]">ANSWER · IN THE BEAM</span>
    <strong class="font-bold uppercase">STAY IN<br />THE SPOT<br />LIGHT.</strong>
    <span class="fx-rbw__sub">Brief in a day · launch in a week</span>
  </div>
  <div class="fx-rbw__beam pointer-events-none absolute inset-0 z-[3]" data-beam aria-hidden="true"></div>
  <div class="fx-rbw__grid pointer-events-none absolute inset-0 z-[4]" aria-hidden="true"></div>

  <div class="fx-rbw__lamp pointer-events-none absolute left-0 top-0 z-[6]" data-lamp aria-hidden="true">
    <span class="fx-rbw__lamp-arm absolute left-[-4px] top-[-8px] h-7 w-2 rounded"></span>
    <span class="fx-rbw__lamp-head absolute left-[-21px] top-4 h-[34px] w-[42px]"><i></i></span>
  </div>

  <button class="fx-rbw__grab absolute left-0 top-0 z-[9] cursor-grab touch-none rounded-[18px] border-0 bg-transparent p-0 outline-none" type="button" data-grab aria-label="Drag the lamp to aim the spotlight beam. Arrow keys rotate it."></button>

  <div class="fx-rbw__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-rbw__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>BEAM SPOTLIGHT · 10</span>
    <span class="fx-rbw__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">BEAM <b data-angle>0°</b> · <span data-mode>AUTO</span></span>
  </div>

  <div class="fx-rbw__bottom absolute inset-x-3.5 bottom-6 z-[9] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-rbw__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>SWEEPING</span></div>
    <div class="fx-rbw__actions flex items-center gap-1.5">
      <button class="fx-rbw__btn cursor-pointer rounded-full border border-[#C6FF3D] bg-[#C6FF3D] px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#0F1400]" type="button" data-auto aria-pressed="true">Auto · on</button>
      <button class="fx-rbw__btn fx-rbw__btn--ghost cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-aim="-1" aria-label="Aim left">←</button>
      <button class="fx-rbw__btn fx-rbw__btn--ghost cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-aim="1" aria-label="Aim right">→</button>
    </div>
  </div>
  <p class="fx-rbw__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">WEDGE = ANCHOR + 7 ARC POINTS AT ±21° · CLIP-PATH POLYGON</p>
</div>
`;

const twCss = css;

function setup(root) {
  const lit = root.querySelector('[data-lit]');
  const beam = root.querySelector('[data-beam]');
  const lamp = root.querySelector('[data-lamp]');
  const grab = root.querySelector('[data-grab]');
  const angleEl = root.querySelector('[data-angle]');
  const modeEl = root.querySelector('[data-mode]');
  const stateEl = root.querySelector('[data-state]');
  const autoBtn = root.querySelector('[data-auto]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 0 }, R = 800, half = 0.37;
  let theta = 0.2, vel = 0, target = 0.2, clock = 0, auto = true;
  let dragging = false, dragAng = 0, raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    K = { x: W / 2, y: 44 + 20 };
    R = Math.hypot(W, H) * 1.12;
    render();
  }

  function wedgePolygon(angle) {
    const pts = [K.x.toFixed(1) + 'px ' + K.y.toFixed(1) + 'px'];
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      const a = angle - half + (2 * half * i) / steps;
      pts.push((K.x + Math.sin(a) * R).toFixed(1) + 'px ' + (K.y + Math.cos(a) * R).toFixed(1) + 'px');
    }
    return 'polygon(' + pts.join(',') + ')';
  }

  function render() {
    const clip = wedgePolygon(theta);
    lit.style.clipPath = clip;
    beam.style.clipPath = clip;
    lamp.style.transform = 'translate3d(' + K.x.toFixed(1) + 'px,' + K.y.toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    grab.style.transform = 'translate3d(' + (K.x - 32).toFixed(1) + 'px,' + (K.y - 26).toFixed(1) + 'px,0)';
    const deg = Math.round(theta * 180 / Math.PI);
    angleEl.textContent = (deg >= 0 ? '+' : '−') + Math.abs(deg) + '°';
    modeEl.textContent = auto ? 'AUTO' : 'AIMED';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    if (dragging) {
      vel = 0;
      theta = dragAng;
    } else if (auto) {
      theta = Math.sin((clock * 2 * Math.PI) / 5.2) * 0.74;
    } else {
      vel += ((target - theta) * 28 - vel * 5.2) * dt;
      theta += vel * dt;
      theta = Math.max(-0.95, Math.min(0.95, theta));
    }
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function localAngle(e) {
    const r = root.getBoundingClientRect();
    return Math.max(-0.95, Math.min(0.95, Math.atan2(e.clientX - r.left - K.x, Math.max(10, e.clientY - r.top - K.y))));
  }

  function onRootMove(e) {
    if (dragging) return;
    if (auto) {
      auto = false;
      syncAuto();
    }
    target = localAngle(e);
    if (reduce) { theta = target; render(); } else start();
  }

  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    dragging = true; dragAng = theta;
    auto = false; syncAuto();
    if (grab.setPointerCapture) { try { grab.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
    root.classList.add('is-grabbing');
    stateEl.textContent = 'AIMING';
  }
  function onMove(e) {
    if (!dragging) return;
    dragAng = localAngle(e);
    theta = dragAng;
    render();
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    target = theta; vel = 0;
    root.classList.remove('is-grabbing');
    stateEl.textContent = 'AIMED';
  }

  function nudge(dir) {
    auto = false; syncAuto();
    if (reduce) { theta = Math.max(-0.95, Math.min(0.95, theta + dir * 0.24)); target = theta; render(); return; }
    target = Math.max(-0.95, Math.min(0.95, (dragging ? theta : target) + dir * 0.26));
    stateEl.textContent = 'AIMED';
    start();
  }

  function onKey(e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    nudge(e.key === 'ArrowLeft' ? -1 : 1);
  }

  function syncAuto() {
    autoBtn.setAttribute('aria-pressed', auto ? 'true' : 'false');
    autoBtn.textContent = auto ? 'Auto · on' : 'Auto · off';
    stateEl.textContent = auto ? 'SWEEPING' : 'AIMED';
  }

  root.addEventListener('pointermove', onRootMove);
  grab.addEventListener('pointerdown', onDown);
  grab.addEventListener('pointermove', onMove);
  grab.addEventListener('pointerup', onUp);
  grab.addEventListener('pointercancel', onUp);
  grab.addEventListener('keydown', onKey);
  grab.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  grab.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  autoBtn.addEventListener('click', () => {
    auto = !auto;
    syncAuto();
    if (!auto) target = theta;
    if (reduce) { theta = 0.34; render(); } else start();
  });
  root.querySelectorAll('[data-aim]').forEach((b) => b.addEventListener('click', () => nudge(Number(b.dataset.aim))));

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  if (reduce) { theta = 0.34; render(); } else start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onRootMove);
    grab.removeEventListener('pointerdown', onDown);
    grab.removeEventListener('pointermove', onMove);
    grab.removeEventListener('pointerup', onUp);
    grab.removeEventListener('pointercancel', onUp);
    grab.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-rbw',
  componentName: 'RotatingBeamSpotlightWipe'
});

export const mount = component.mount;
export const code = component.code;
export default component;

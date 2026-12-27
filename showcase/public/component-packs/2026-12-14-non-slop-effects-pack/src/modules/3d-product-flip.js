import { define } from '../_kit.js';

/* 07 — 3D product flip
   A hardware card with a photograph on the front and a spec sheet on the
   back, held in a preserve-3d stage. Click or drag it: the turn carries a
   specular sweep across both faces. */

export const meta = {
  slug: '3d-product-flip',
  name: '3D product flip',
  group: 'Non-Slop Website Effects',
  blurb: 'A hardware card with a photograph on the front and a spec sheet on the back, turned in preserve-3d with a specular sweep crossing both faces.',
  hint: 'click or drag to turn the card'
};

const IMG = 'https://images.unsplash.com/photo-1656230776385-c40b3ec3feb7?auto=format&amp;fit=crop&amp;w=760&amp;h=760&q=80';

const specs = [
  ['MOUNT', 'PL / E · 46.5'],
  ['T-STOP', 'T1.4 — T16'],
  ['FOCUS', '0.45 M — ∞'],
  ['COATING', 'MULTI · 11 LAYER']
].map((row) => `
        <div class="fx-pf__spec"><span>${row[0]}</span><b>${row[1]}</b></div>`).join('\n');

const html = `
<div class="fx-pf" data-root>
  <div class="fx-pf__stage" data-stage tabindex="0" role="img" aria-label="Product card: a cinema lens photograph on the front, a spec sheet on the back. Click or drag to turn it.">
    <div class="fx-pf__well" aria-hidden="true"></div>
    <div class="fx-pf__card" data-card>
      <div class="fx-pf__face fx-pf__face--front">
        <img loading="lazy" decoding="async" src="${IMG}" alt="Two cinema lenses side by side in low light" />
        <span class="fx-pf__grade" aria-hidden="true"></span>
        <span class="fx-pf__label">PRIME SET · 2 OF 6</span>
        <span class="fx-pf__serial">№ 46 0218</span>
      </div>
      <div class="fx-pf__face fx-pf__face--back">
        <span class="fx-pf__kicker">SPECIFICATION</span>
        <h3 class="fx-pf__name">Prime<br />46.5mm</h3>
${specs}
        <div class="fx-pf__bars" aria-hidden="true">
          <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
        </div>
      </div>
      <span class="fx-pf__sweep" data-sweep aria-hidden="true"></span>
    </div>
    <div class="fx-pf__shadow" aria-hidden="true"></div>
  </div>

  <div class="fx-pf__hud">
    <span class="fx-pf__tag">PRESERVE-3D · 180°</span>
    <span class="fx-pf__read" data-read>0° · FRONT</span>
  </div>
  <p class="fx-pf__hint">CLICK TO TURN · DRAG TO SPIN · ENTER</p>
</div>
`;

const css = `
.fx-pf{position:relative;width:100%;height:100%;overflow:hidden;background:#0A0E1A;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-pf *,.fx-pf *::before,.fx-pf *::after{box-sizing:border-box}
.fx-pf__stage{position:absolute;inset:0;outline:none;cursor:pointer;touch-action:pan-y;
  display:grid;place-items:center;perspective:1100px;perspective-origin:50% 46%}
.fx-pf__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-pf__well{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(56% 50% at 50% 48%,rgba(139,92,246,.22),transparent 68%),
    radial-gradient(90% 70% at 50% 120%,rgba(6,182,212,.14),transparent 70%)}
.fx-pf__card{position:relative;width:min(62%,286px);aspect-ratio:0.78;transform-style:preserve-3d;
  transform:rotateY(0deg);will-change:transform}
.fx-pf__face{position:absolute;inset:0;border-radius:5px;overflow:hidden;backface-visibility:hidden;
  box-shadow:0 40px 70px rgba(0,0,0,.65),0 0 0 1px rgba(241,245,249,.16)}
.fx-pf__face--front{background:#0C1120}
.fx-pf__face--front img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.86) contrast(1.1) brightness(.94)}
.fx-pf__grade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,14,26,.15) 40%,rgba(6,9,18,.88) 100%)}
.fx-pf__label,.fx-pf__serial{position:absolute;left:12px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.18em;color:#F1F5F9}
.fx-pf__label{bottom:24px;color:#C4B5FD}
.fx-pf__serial{bottom:11px;color:#8A93A8}
.fx-pf__face--back{transform:rotateY(180deg);background:
  linear-gradient(160deg,#111729 0%,#0A0E1A 46%,#0B1120 100%);padding:16px 15px 14px;
  display:flex;flex-direction:column;gap:7px;border:1px solid rgba(139,92,246,.35)}
.fx-pf__kicker{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.2em;color:#06B6D4}
.fx-pf__name{font-size:clamp(15px,3.4cqw,25px);font-weight:600;line-height:.95;letter-spacing:-.02em;margin:0 0 2px}
.fx-pf__spec{display:flex;justify-content:space-between;gap:8px;padding-bottom:4px;
  border-bottom:1px solid rgba(241,245,249,.1);
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.12em;color:#8A93A8}
.fx-pf__spec b{color:#F1F5F9;font-weight:500}
.fx-pf__bars{margin-top:auto;display:flex;gap:2px;align-items:flex-end;height:22px}
.fx-pf__bars i{flex:1;background:#8B5CF6;opacity:.75}
.fx-pf__bars i:nth-child(3n){height:60%}
.fx-pf__bars i:nth-child(3n+1){height:100%}
.fx-pf__bars i:nth-child(3n+2){height:34%;background:#06B6D4}
.fx-pf__sweep{position:absolute;inset:0;pointer-events:none;opacity:0;
  background:linear-gradient(105deg,transparent 34%,rgba(241,245,249,.5) 48%,rgba(139,92,246,.42) 52%,transparent 66%)}
.fx-pf.is-turning .fx-pf__sweep{animation:fx-pf-sweep 900ms ease-out}
@keyframes fx-pf-sweep{
  0%{opacity:0;transform:translateX(-42%)}
  24%{opacity:.9}
  100%{opacity:0;transform:translateX(42%)}
}
.fx-pf__shadow{position:absolute;left:50%;bottom:9%;width:min(50%,240px);height:12px;margin-left:-25%;
  background:radial-gradient(50% 50% at 50% 50%,rgba(0,0,0,.72),transparent 72%);pointer-events:none;
  filter:blur(3px)}
.fx-pf__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:4}
.fx-pf__tag,.fx-pf__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-pf__tag{color:#C4B5FD}
.fx-pf__read{color:#8B5CF6;font-variant-numeric:tabular-nums}
.fx-pf__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:4}
@media (prefers-reduced-motion:reduce){.fx-pf.is-turning .fx-pf__sweep{animation:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0A0E1A] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-pf__stage absolute inset-0 grid cursor-pointer place-items-center outline-none [perspective:1100px] [perspective-origin:50%_46%] [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Product card: a cinema lens photograph on the front, a spec sheet on the back. Click or drag to turn it.">
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(56%_50%_at_50%_48%,rgba(139,92,246,0.22),transparent_68%),radial-gradient(90%_70%_at_50%_120%,rgba(6,182,212,0.14),transparent_70%)]" aria-hidden="true"></div>
    <div class="relative aspect-[0.78] w-[min(62%,286px)] [transform-style:preserve-3d] [transform:rotateY(0deg)] will-change-transform" data-card>
      <div class="fx-pf__face fx-pf__face--front absolute inset-0 overflow-hidden rounded-[5px] bg-[#0C1120] [backface-visibility:hidden] shadow-[0_40px_70px_rgba(0,0,0,0.65),0_0_0_1px_rgba(241,245,249,0.16)]">
        <img loading="lazy" decoding="async" src="${IMG}" alt="Two cinema lenses side by side in low light" />
        <span class="fx-pf__grade" aria-hidden="true"></span>
        <span class="fx-pf__label">PRIME SET · 2 OF 6</span>
        <span class="fx-pf__serial">№ 46 0218</span>
      </div>
      <div class="fx-pf__face fx-pf__face--back absolute inset-0 overflow-hidden rounded-[5px] [backface-visibility:hidden] [transform:rotateY(180deg)]">
        <span class="fx-pf__kicker">SPECIFICATION</span>
        <h3 class="fx-pf__name">Prime<br />46.5mm</h3>
${specs}
        <div class="fx-pf__bars" aria-hidden="true">
          <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
        </div>
      </div>
      <span class="fx-pf__sweep" data-sweep aria-hidden="true"></span>
    </div>
    <div class="fx-pf__shadow" aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[4] flex items-baseline justify-between gap-2.5">
    <span class="fx-pf__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#C4B5FD]">PRESERVE-3D · 180°</span>
    <span class="fx-pf__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#8B5CF6]" data-read>0° · FRONT</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">CLICK TO TURN · DRAG TO SPIN · ENTER</p>
</div>
`;

const twCss = `
.fx-pf__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-pf__face--front img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(0.86) contrast(1.1) brightness(0.94)}
.fx-pf__grade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,14,26,0.15)_40%,rgba(6,9,18,0.88)_100%)}
.fx-pf__label,.fx-pf__serial{position:absolute;left:12px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.18em;color:#F1F5F9}
.fx-pf__label{bottom:24px;color:#C4B5FD}
.fx-pf__serial{bottom:11px;color:#8A93A8}
.fx-pf__face--back{background:linear-gradient(160deg,#111729_0%,#0A0E1A_46%,#0B1120_100%);padding:16px 15px 14px;display:flex;flex-direction:column;gap:7px;border:1px solid rgba(139,92,246,0.35)}
.fx-pf__kicker{font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.2em;color:#06B6D4}
.fx-pf__name{font-size:clamp(15px,3.4cqw,25px);font-weight:600;line-height:0.95;letter-spacing:-0.02em;margin:0 0 2px}
.fx-pf__spec{display:flex;justify-content:space-between;gap:8px;padding-bottom:4px;border-bottom:1px solid rgba(241,245,249,0.1);font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.12em;color:#8A93A8}
.fx-pf__spec b{color:#F1F5F9;font-weight:500}
.fx-pf__bars{margin-top:auto;display:flex;gap:2px;align-items:flex-end;height:22px}
.fx-pf__bars i{flex:1;background:#8B5CF6;opacity:0.75}
.fx-pf__bars i:nth-child(3n){height:60%}
.fx-pf__bars i:nth-child(3n+1){height:100%}
.fx-pf__bars i:nth-child(3n+2){height:34%;background:#06B6D4}
.fx-pf__sweep{position:absolute;inset:0;pointer-events:none;opacity:0;background:linear-gradient(105deg,transparent_34%,rgba(241,245,249,0.5)_48%,rgba(139,92,246,0.42)_52%,transparent_66%)}
.fx-pf.is-turning .fx-pf__sweep{animation:fx-pf-sweep 900ms ease-out}
@keyframes fx-pf-sweep{0%{opacity:0;transform:translateX(-42%)}24%{opacity:0.9}100%{opacity:0;transform:translateX(42%)}}
.fx-pf__shadow{position:absolute;left:50%;bottom:9%;width:min(50%,240px);height:12px;margin-left:-25%;background:radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,0.72),transparent_72%);pointer-events:none;filter:blur(3px)}
@media (prefers-reduced-motion:reduce){.fx-pf.is-turning .fx-pf__sweep{animation:none}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const card = root.querySelector('[data-card]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let angle = 0;
  let goal = 0;
  let drag = false;
  let startX = 0;
  let baseAngle = 0;
  let raf = 0;
  let moved = false;

  function paint() {
    card.style.transform = 'rotateY(' + angle.toFixed(2) + 'deg) rotateX(' + (Math.sin(angle * 0.0175) * 4).toFixed(2) + 'deg)';
    const flipped = angle > 90;
    read.textContent = Math.round(Math.abs(angle)) + '° · ' + (flipped ? 'BACK' : 'FRONT');
    stage.setAttribute('aria-label', 'Product card, ' + (flipped ? 'spec sheet side' : 'photograph side') + ', turned ' + Math.round(Math.abs(angle)) + ' degrees. Click or drag to turn it.');
  }

  function turn() {
    goal = goal > 90 ? 0 : 180;
    root.classList.remove('is-turning');
    void root.offsetWidth;
    root.classList.add('is-turning');
  }

  stage.addEventListener('pointerdown', (event) => {
    drag = true;
    moved = false;
    startX = event.clientX;
    baseAngle = angle;
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 3) moved = true;
    angle = Math.max(0, Math.min(180, baseAngle + delta * 0.7));
    goal = angle;
    paint();
  }, { signal });

  function drop() {
    if (!drag) return;
    drag = false;
    if (!moved) turn();
    else goal = angle > 90 ? 180 : 0;
    paint();
  }
  stage.addEventListener('pointerup', drop, { signal });
  stage.addEventListener('pointercancel', drop, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      turn();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goal = 0;
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goal = 180;
    }
  }, { signal });

  function tick() {
    if (drag) { raf = window.requestAnimationFrame(tick); return; }
    const ease = reduce ? 1 : 0.14;
    const next = angle + (goal - angle) * ease;
    if (Math.abs(next - angle) > 0.02) {
      angle = next;
      paint();
    } else if (angle !== goal) {
      angle = goal;
      paint();
    }
    raf = window.requestAnimationFrame(tick);
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pf',
  componentName: 'ProductFlip'
});

export const mount = component.mount;
export const code = component.code;
export default component;

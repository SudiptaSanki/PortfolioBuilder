import { define } from '../_kit.js';

/* 04 — Elastic tether badge
   A member badge on a bungee cord. Drag it anywhere in the stage: the cord
   stretches like an elastic spring (coil amplitude grows with tension) and
   swings on its anchor. Let go and both length and angle spring back with
   damped overshoot. */

export const meta = {
  slug: 'elastic-tether-badge',
  name: 'Elastic tether badge',
  group: 'Pendulum & Physics Tiles',
  blurb: 'A glossy member badge rides a bungee coil that stretches as you drag it in 2D. Release and the tether springs back in length and angle with damped overshoot while the readout tracks tension in real time.',
  hint: 'drag the badge · pull to yank it · snap to reset'
};

const html = `
<div class="fx-etb__inner" data-root>
  <div class="fx-etb__bg" aria-hidden="true"></div>
  <span class="fx-etb__word" aria-hidden="true">TETHER</span>

  <div class="fx-etb__top">
    <span class="fx-etb__tag"><i aria-hidden="true"></i>ELASTIC TETHER · 04</span>
    <span class="fx-etb__read">TENSION <b data-tension>100%</b> · LEN <b data-len>0px</b></span>
  </div>

  <div class="fx-etb__anchor" aria-hidden="true"><span></span></div>

  <svg class="fx-etb__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <path data-band d="M330 20 L330 200" fill="none"></path>
    <path data-band-hi d="M330 20 L330 200" fill="none"></path>
  </svg>

  <span class="fx-etb__shadow" data-shadow aria-hidden="true"></span>

  <div class="fx-etb__rig" data-rig aria-hidden="true">
    <div class="fx-etb__badge" data-badge>
      <span class="fx-etb__hole"></span>
      <span class="fx-etb__gloss"></span>
      <span class="fx-etb__label">ALL ACCESS</span>
      <span class="fx-etb__num" data-num>NO. 024</span>
      <span class="fx-etb__bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
    </div>
  </div>

  <button class="fx-etb__grab" type="button" data-grab aria-label="Drag the badge to stretch the elastic tether. Arrow keys pull it."></button>

  <div class="fx-etb__bottom">
    <div class="fx-etb__state"><i aria-hidden="true"></i><span data-state>RESTING</span></div>
    <div class="fx-etb__actions">
      <button class="fx-etb__btn" type="button" data-pull>Pull</button>
      <button class="fx-etb__btn fx-etb__btn--ghost" type="button" data-snap>Snap</button>
    </div>
  </div>
  <p class="fx-etb__hint">HOOKE\u2019S LAW k = 34 · STRETCH LIMIT 190% · RELEASE TO SNAP BACK</p>
</div>
`;

const css = `
.fx-etb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0F1400;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-etb,.fx-etb *,.fx-etb *::before,.fx-etb *::after{box-sizing:border-box}
.fx-etb__inner{position:absolute;inset:0;overflow:hidden}
.fx-etb__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 80% at 50% 30%,rgba(198,255,61,.22),transparent 62%),radial-gradient(60% 50% at 85% 90%,rgba(56,189,248,.14),transparent 66%),linear-gradient(180deg,#151A05 0%,#0A0D00 100%)}
.fx-etb__bg::after{content:"";position:absolute;inset:0;opacity:.55;
  background-image:radial-gradient(rgba(198,255,61,.18) 1px,transparent 1.2px);background-size:24px 24px;
  mask-image:radial-gradient(75% 75% at 50% 50%,#000,transparent 84%);-webkit-mask-image:radial-gradient(75% 75% at 50% 50%,#000,transparent 84%)}
.fx-etb__word{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:clamp(54px,17cqw,130px);font-weight:700;letter-spacing:-.07em;
  color:rgba(198,255,61,.07);white-space:nowrap;pointer-events:none}

.fx-etb__top{position:absolute;left:16px;right:16px;top:14px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-etb__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.34);background:rgba(10,14,0,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-etb__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-etb__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#98A37D;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-etb__read b{color:#C6FF3D;font-weight:700}

.fx-etb__anchor{position:absolute;left:50%;top:0;z-index:4;width:34px;height:16px;transform:translateX(-50%);border-radius:0 0 10px 10px;
  background:linear-gradient(180deg,#5A6342,#2B3118 60%,#141805);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 6px 12px rgba(0,0,0,.5)}
.fx-etb__anchor span{position:absolute;left:50%;top:100%;width:12px;height:12px;border-radius:50%;transform:translate(-50%,-36%);
  background:conic-gradient(from 200deg,#F8FAFC,#7C8798 30%,#F8FAFC 52%,#4B5563 76%,#F8FAFC);box-shadow:inset 0 0 0 3px #0C0F14}

.fx-etb__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:3;pointer-events:none}
.fx-etb__cord [data-band]{stroke:#C6FF3D;stroke-width:2.2px;stroke-linecap:round;stroke-linejoin:round}
.fx-etb__cord [data-band-hi]{stroke:rgba(255,255,255,.5);stroke-width:.8px;stroke-linecap:round;stroke-linejoin:round}

.fx-etb__shadow{position:absolute;left:0;top:0;width:88px;height:112px;border-radius:18px;background:#000;filter:blur(14px);opacity:.4;pointer-events:none;z-index:1;will-change:transform,opacity}
.fx-etb__rig{position:absolute;left:0;top:0;width:96px;height:122px;z-index:5;pointer-events:none;will-change:transform}
.fx-etb__badge{position:absolute;inset:0;border-radius:16px;transform-style:preserve-3d;will-change:transform;overflow:hidden;
  background:radial-gradient(120% 70% at 24% 12%,rgba(255,255,255,.42),transparent 42%),linear-gradient(160deg,#2C3A10 0%,#151D05 48%,#070A01 100%);
  border:1px solid rgba(255,255,255,.26);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.4),inset 0 -8px 14px rgba(0,0,0,.6),0 18px 28px rgba(0,0,0,.45);
  transition:box-shadow .3s,filter .3s}
.fx-etb__badge::before{content:"";position:absolute;inset:6px;border-radius:11px;border:1px solid rgba(198,255,61,.34);pointer-events:none}
.fx-etb__hole{position:absolute;left:50%;top:9px;width:16px;height:16px;border-radius:50%;transform:translateX(-50%);z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 4px #0B0D10,0 1px 2px rgba(0,0,0,.6)}
.fx-etb__gloss{position:absolute;inset:0;pointer-events:none;z-index:2;background:radial-gradient(70% 40% at 24% 12%,rgba(255,255,255,.5),transparent 66%);mix-blend-mode:screen;transition:opacity .3s}
.fx-etb__label{position:absolute;left:0;right:0;top:42%;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;color:#C6FF3D}
.fx-etb__num{position:absolute;left:0;right:0;top:54%;text-align:center;font-size:clamp(13px,3.4cqw,17px);font-weight:700;letter-spacing:-.02em;color:#F8FAFC}
.fx-etb__bars{position:absolute;left:16px;right:16px;bottom:12px;display:flex;align-items:flex-end;justify-content:space-between;height:18px}
.fx-etb__bars i{display:block;width:2.5px;background:#C6FF3D;border-radius:1px;height:100%;opacity:.85}
.fx-etb__bars i:nth-child(2n){height:62%}
.fx-etb__bars i:nth-child(3n){height:84%}
.fx-etb__bars i:nth-child(5n){height:46%}

.fx-etb__grab{position:absolute;left:0;top:0;z-index:7;width:140px;height:160px;padding:0;border:0;border-radius:22px;
  background:transparent;cursor:grab;touch-action:none;outline:none;transition:box-shadow .25s,background .25s}
.fx-etb__grab:hover{background:radial-gradient(closest-side,rgba(198,255,61,.14),transparent 74%);box-shadow:inset 0 0 0 2px rgba(198,255,61,.5),inset 0 0 0 7px rgba(198,255,61,.1)}
.fx-etb__grab:active{cursor:grabbing}
.fx-etb__grab:focus-visible{box-shadow:0 0 0 3px #38BDF8,0 0 0 6px #0F1400}
.fx-etb.is-hover .fx-etb__gloss{opacity:1}
.fx-etb.is-hover .fx-etb__badge{filter:brightness(1.14);box-shadow:inset 0 2px 1px rgba(255,255,255,.5),inset 0 -8px 14px rgba(0,0,0,.6),0 22px 32px rgba(0,0,0,.5),0 0 0 3px rgba(198,255,61,.45)}
.fx-etb.is-pulled .fx-etb__cord [data-band]{stroke-width:3.2px;stroke:#F8FAFC}
.fx-etb.is-pulled .fx-etb__tag i{box-shadow:0 0 14px 3px #C6FF3D}

.fx-etb__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-etb__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#98A37D}
.fx-etb__state i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-etb__actions{display:flex;align-items:center;gap:6px}
.fx-etb__btn{appearance:none;border:1px solid #C6FF3D;background:#C6FF3D;color:#0F1400;cursor:pointer;padding:7px 13px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.05em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,box-shadow .25s}
.fx-etb__btn:hover{transform:translateY(-2px);background:#F8FAFC;box-shadow:0 8px 18px rgba(198,255,61,.25)}
.fx-etb__btn:active{transform:scale(.95)}
.fx-etb__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-etb__btn--ghost{background:transparent;border-color:rgba(198,255,61,.44);color:#C6FF3D}
.fx-etb__btn--ghost:hover{background:#C6FF3D;color:#0F1400;border-color:#C6FF3D}
.fx-etb__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(152,163,125,.7);z-index:7;pointer-events:none}

@container (max-width:400px){
  .fx-etb__word{font-size:clamp(40px,15cqw,70px)}
  .fx-etb__read{display:none}
  .fx-etb__bottom{bottom:24px}
  .fx-etb__btn{padding:6px 10px;font-size:7.5px}
  .fx-etb__top{left:11px;right:11px;top:11px}
  .fx-etb__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-etb__badge,.fx-etb__gloss,.fx-etb__grab,.fx-etb__btn,.fx-etb__cord [data-band]{transition:none !important}
}
`;

const twHtml = `
<div class="fx-etb__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-etb__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <span class="fx-etb__word pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-bold" aria-hidden="true">TETHER</span>

  <div class="fx-etb__top pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-center justify-between gap-2">
    <span class="fx-etb__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>ELASTIC TETHER · 04</span>
    <span class="fx-etb__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">TENSION <b data-tension>100%</b> · LEN <b data-len>0px</b></span>
  </div>

  <div class="fx-etb__anchor absolute left-1/2 top-0 z-[4] h-4 w-[34px] -translate-x-1/2" aria-hidden="true"><span class="absolute left-1/2 top-full size-3 -translate-x-1/2 rounded-full"></span></div>

  <svg class="fx-etb__cord pointer-events-none absolute inset-0 z-[3] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <path data-band d="M330 20 L330 200" fill="none"></path>
    <path data-band-hi d="M330 20 L330 200" fill="none"></path>
  </svg>

  <span class="fx-etb__shadow pointer-events-none absolute left-0 top-0 z-[1]" data-shadow aria-hidden="true"></span>

  <div class="fx-etb__rig pointer-events-none absolute left-0 top-0 z-[5]" data-rig aria-hidden="true">
    <div class="fx-etb__badge absolute inset-0 overflow-hidden rounded-2xl" data-badge>
      <span class="fx-etb__hole absolute left-1/2 top-2 z-[3] size-4 -translate-x-1/2 rounded-full"></span>
      <span class="fx-etb__gloss pointer-events-none absolute inset-0 z-[2]"></span>
      <span class="fx-etb__label absolute inset-x-0 top-[42%] text-center font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.16em]">ALL ACCESS</span>
      <span class="fx-etb__num absolute inset-x-0 top-[54%] text-center font-bold" data-num>NO. 024</span>
      <span class="fx-etb__bars absolute inset-x-4 bottom-3 flex h-[18px] items-end justify-between"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
    </div>
  </div>

  <button class="fx-etb__grab absolute left-0 top-0 z-[7] cursor-grab touch-none rounded-[22px] border-0 bg-transparent p-0 outline-none" type="button" data-grab aria-label="Drag the badge to stretch the elastic tether. Arrow keys pull it."></button>

  <div class="fx-etb__bottom absolute inset-x-3.5 bottom-6 z-[8] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-etb__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>RESTING</span></div>
    <div class="fx-etb__actions flex items-center gap-1.5">
      <button class="fx-etb__btn cursor-pointer rounded-full border border-[#C6FF3D] bg-[#C6FF3D] px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#0F1400]" type="button" data-pull>Pull</button>
      <button class="fx-etb__btn fx-etb__btn--ghost cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-snap>Snap</button>
    </div>
  </div>
  <p class="fx-etb__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">HOOKE\u2019S LAW k = 34 · STRETCH LIMIT 190% · RELEASE TO SNAP BACK</p>
</div>
`;

const twCss = css;

function setup(root) {
  const band = root.querySelector('[data-band]');
  const bandHi = root.querySelector('[data-band-hi]');
  const shadow = root.querySelector('[data-shadow]');
  const rig = root.querySelector('[data-rig]');
  const badge = root.querySelector('[data-badge]');
  const numEl = root.querySelector('[data-num]');
  const grab = root.querySelector('[data-grab]');
  const tensionEl = root.querySelector('[data-tension]');
  const lenEl = root.querySelector('[data-len]');
  const stateEl = root.querySelector('[data-state]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 14 }, L0 = 180, bw = 88, bh = 112;
  let len = 180, lenVel = 0, ang = 0.16, angVel = 0, clock = 0;
  let drag = null, raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    K = { x: W / 2, y: 14 };
    L0 = Math.max(110, H * 0.52);
    bw = Math.max(70, Math.min(W * 0.145, 96));
    bh = bw * 1.28;
    len = L0;
    root.style.setProperty('--fx-etb-w', bw.toFixed(1) + 'px');
    root.style.setProperty('--fx-etb-h', bh.toFixed(1) + 'px');
    rig.style.width = bw.toFixed(1) + 'px';
    rig.style.height = bh.toFixed(1) + 'px';
    shadow.style.width = (bw * 0.94).toFixed(1) + 'px';
    shadow.style.height = (bh * 0.9).toFixed(1) + 'px';
    render();
  }

  function center() {
    const s = Math.sin(ang), c = Math.cos(ang);
    const pivotLen = Math.max(8, len - bh * 0.42);
    const px = K.x + s * pivotLen, py = K.y + c * pivotLen;
    return { cx: K.x + s * len, cy: K.y + c * len, px: px, py: py, s: s, c: c };
  }

  function coilPath(x1, y1, x2, y2, amp, coils) {
    const dx = x2 - x1, dy = y2 - y1;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist, uy = dy / dist;
    const nx = -uy, ny = ux;
    let d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1);
    for (let i = 1; i <= coils; i++) {
      const t = i / (coils + 1);
      const side = i % 2 === 0 ? -1 : 1;
      const bx = x1 + dx * t + nx * amp * side;
      const by = y1 + dy * t + ny * amp * side;
      const tx = x1 + dx * (i / coils);
      const ty = y1 + dy * (i / coils);
      d += ' Q' + bx.toFixed(1) + ' ' + by.toFixed(1) + ' ' + tx.toFixed(1) + ' ' + ty.toFixed(1);
    }
    d += ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    return d;
  }

  function render() {
    const p = center();
    const stretch = len / L0;
    const tension = Math.round(Math.max(0, Math.min(2, stretch)) * 100);
    const amp = 4 + Math.max(0, Math.min(1.2, stretch - 0.6)) * 8;
    const d = coilPath(K.x, K.y, p.px, p.py, amp, 9);
    band.setAttribute('d', d);
    bandHi.setAttribute('d', d);
    const halfW = bw / 2, halfH = bh / 2;
    rig.style.transform = 'translate3d(' + (p.cx - halfW).toFixed(1) + 'px,' + (p.cy - halfH).toFixed(1) + 'px,0) rotate(' + ang.toFixed(4) + 'rad)';
    badge.style.transform = 'rotateX(' + (8 + Math.max(-6, Math.min(6, lenVel * 0.7))).toFixed(2) + 'deg) rotateY(' + Math.max(-26, Math.min(26, -ang * 34 + angVel * 2.4)).toFixed(2) + 'deg)';
    shadow.style.transform = 'translate3d(' + (p.cx - bw * 0.52).toFixed(1) + 'px,' + (H * 0.8).toFixed(1) + 'px,0) rotate(' + ang.toFixed(3) + 'rad) scaleX(' + (0.9 - Math.min(0.25, Math.abs(p.s) * 0.22)).toFixed(3) + ') scaleY(' + (0.28 - Math.min(0.08, Math.abs(p.s) * 0.06)).toFixed(3) + ')';
    shadow.style.opacity = (0.42 - Math.min(0.18, Math.abs(p.s) * 0.16)).toFixed(3);
    grab.style.transform = 'translate3d(' + (p.cx - bw * 0.76).toFixed(1) + 'px,' + (p.cy - bh * 0.68).toFixed(1) + 'px,0)';
    grab.style.width = (bw * 1.52).toFixed(1) + 'px';
    grab.style.height = (bh * 1.36).toFixed(1) + 'px';
    tensionEl.textContent = tension + '%';
    lenEl.textContent = Math.round(len) + 'px';
    numEl.textContent = 'NO. ' + String(24 + Math.min(75, Math.round((stretch - 1) * 40))).padStart(3, '0');
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    if (!drag) {
      lenVel += (-34 * (len - L0) - 5.0 * lenVel) * dt;
      len += lenVel * dt;
      len = Math.max(L0 * 0.72, Math.min(L0 * 1.9, len));
      angVel += (-7.5 * ang - 0.9 * angVel) * dt;
      ang += angVel * dt;
      ang = Math.max(-0.85, Math.min(0.85, ang));
      const stretch = len / L0;
      if (Math.abs(stretch - 1) < 0.012 && Math.abs(lenVel) < 2 && Math.abs(ang) < 0.01 && Math.abs(angVel) < 0.03) {
        len = L0; lenVel = 0; ang = 0.16 * 1; angVel = 0;
      }
    } else {
      lenVel = 0; angVel = 0;
    }
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function pointerPos(e) {
    const r = root.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    drag = { id: e.pointerId };
    if (grab.setPointerCapture) { try { grab.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
    root.classList.add('is-pulled');
    stateEl.textContent = 'STRETCHING';
  }

  function onMove(e) {
    if (!drag) return;
    const p = pointerPos(e);
    const dx = p.x - K.x, dy = Math.max(20, p.y - K.y);
    const dist = Math.hypot(dx, dy);
    len = Math.max(L0 * 0.45, Math.min(L0 * 1.9, dist));
    ang = Math.max(-0.85, Math.min(0.85, Math.atan2(dx, dy)));
    render();
  }

  function release() {
    if (!drag) return;
    drag = null;
    root.classList.remove('is-pulled');
    stateEl.textContent = 'SNAPPING';
    if (reduce) { len = L0; ang = 0.16; render(); } else { lenVel = (L0 - len) * 2.4; angVel = -ang * 1.4; start(); }
  }

  function pull() {
    if (reduce) {
      len = L0 * 1.55; ang = 0.32; render();
      stateEl.textContent = 'PULLED';
      return;
    }
    len = L0 * 1.62; ang = 0.34; lenVel = -2.2; angVel = -0.4;
    stateEl.textContent = 'SNAPPING';
    root.classList.add('is-pulled');
    window.setTimeout(() => root.classList.remove('is-pulled'), 380);
    start();
  }

  function snap() {
    len = L0; lenVel = 0; ang = 0.16; angVel = 0;
    stateEl.textContent = 'RESTING';
    root.classList.remove('is-pulled');
    render();
  }

  function onKey(e) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (reduce) {
        if (e.key === 'ArrowUp') len = Math.min(L0 * 1.8, len + 24);
        if (e.key === 'ArrowDown') len = Math.max(L0 * 0.5, len - 24);
        if (e.key === 'ArrowLeft') ang = Math.max(-0.85, ang - 0.14);
        if (e.key === 'ArrowRight') ang = Math.min(0.85, ang + 0.14);
        render();
      } else if (e.key === 'ArrowUp') { lenVel = 260; start(); }
      else if (e.key === 'ArrowDown') { lenVel = -200; start(); }
      else { angVel = (e.key === 'ArrowLeft' ? -1 : 1) * 2.6; start(); }
    }
  }

  grab.addEventListener('pointerdown', onDown);
  grab.addEventListener('pointermove', onMove);
  grab.addEventListener('pointerup', release);
  grab.addEventListener('pointercancel', release);
  grab.addEventListener('keydown', onKey);
  grab.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  grab.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  root.querySelector('[data-pull]').addEventListener('click', pull);
  root.querySelector('[data-snap]').addEventListener('click', snap);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  ang = 0.16;
  if (!reduce) start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    grab.removeEventListener('pointerdown', onDown);
    grab.removeEventListener('pointermove', onMove);
    grab.removeEventListener('pointerup', release);
    grab.removeEventListener('pointercancel', release);
    grab.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-etb',
  componentName: 'ElasticTetherBadge'
});

export const mount = component.mount;
export const code = component.code;
export default component;

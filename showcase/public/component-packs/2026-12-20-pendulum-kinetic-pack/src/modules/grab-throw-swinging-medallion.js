import { define } from '../_kit.js';

/* 01 — Grab-and-throw swinging medallion
   A glossy dark rounded-square medallion hangs from a taut cord anchored
   off the top edge. Grab it, drag, and throw: release velocity, gravity and
   damping carry it in a real pendulum integration, then it settles back into
   its slow auto-sway. */

export const meta = {
  slug: 'grab-throw-swinging-medallion',
  name: 'Grab-and-throw swinging medallion',
  group: 'Pendulum & Physics Tiles',
  blurb: 'A glossy rounded-square medallion hangs from a cord anchored above the stage. Grab, drag and throw it — release velocity, gravity and damping carry a real pendulum swing back into its slow auto-sway.',
  hint: 'drag the medallion · kick left / right · arrow keys on the grab handle'
};

const html = `
<div class="fx-gtm__inner" data-root>
  <div class="fx-gtm__bg" aria-hidden="true"></div>
  <span class="fx-gtm__word" aria-hidden="true">SWING</span>

  <div class="fx-gtm__top">
    <span class="fx-gtm__tag"><i aria-hidden="true"></i>PENDULUM · 01</span>
    <span class="fx-gtm__read">ANGLE <b data-angle>+0°</b></span>
  </div>

  <svg class="fx-gtm__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="-400" x2="330" y2="240"></line>
    <circle data-cord-dot cx="330" cy="240" r="3.4"></circle>
  </svg>

  <span class="fx-gtm__shadow" data-shadow aria-hidden="true"></span>

  <div class="fx-gtm__rig" data-rig aria-hidden="true">
    <div class="fx-gtm__tile" data-tile>
      <span class="fx-gtm__grommet"></span>
      <span class="fx-gtm__gloss"></span>
      <svg class="fx-gtm__mark" viewBox="0 0 100 100" fill="none">
        <ellipse cx="50" cy="52" rx="27" ry="15" transform="rotate(-28 50 52)" stroke="#C6FF3D" stroke-width="8" stroke-linecap="round"></ellipse>
        <circle cx="50" cy="52" r="9.5" fill="#F8FAFC"></circle>
        <circle cx="71" cy="34" r="4.6" fill="#C6FF3D"></circle>
      </svg>
    </div>
  </div>

  <button class="fx-gtm__grab" type="button" data-grab aria-label="Grab and throw the medallion. Drag it, or press the left and right arrow keys to kick it."></button>

  <div class="fx-gtm__bottom">
    <div class="fx-gtm__state"><i aria-hidden="true"></i><span data-state>READY</span> · THROWS <b data-throws>0</b></div>
    <div class="fx-gtm__actions">
      <button class="fx-gtm__btn" type="button" data-kick="-1" aria-label="Kick left">← Kick</button>
      <button class="fx-gtm__btn" type="button" data-kick="1" aria-label="Kick right">Kick →</button>
      <button class="fx-gtm__btn fx-gtm__btn--ghost" type="button" data-reset>Reset</button>
    </div>
  </div>
  <p class="fx-gtm__hint">GRAB · DRAG · RELEASE — GRAVITY 9.8, DAMPING 1.1</p>
</div>
`;

const css = `
.fx-gtm{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#C6FF3D;color:#0F1400;font-family:'Switzer','Segoe UI',system-ui,sans-serif;--fx-gtm-tile:112px;user-select:none}
.fx-gtm,.fx-gtm *,.fx-gtm *::before,.fx-gtm *::after{box-sizing:border-box}
.fx-gtm__inner{position:absolute;inset:0;overflow:hidden}
.fx-gtm__bg{position:absolute;inset:0;pointer-events:none;
  background:
    radial-gradient(90% 80% at 50% 36%,rgba(255,255,255,.34),transparent 62%),
    radial-gradient(rgba(15,20,0,.16) 1px,transparent 1.2px);
  background-size:auto,22px 22px}
.fx-gtm__bg::after{content:"";position:absolute;inset:0;background:radial-gradient(100% 100% at 50% 50%,transparent 58%,rgba(15,20,0,.18) 100%)}
.fx-gtm__word{position:absolute;left:50%;top:50%;transform:translate(-50%,-54%);font-size:clamp(70px,24cqw,170px);font-weight:700;
  letter-spacing:-.07em;line-height:.8;color:rgba(15,20,0,.13);pointer-events:none;white-space:nowrap}

.fx-gtm__top{position:absolute;left:16px;right:16px;top:14px;z-index:5;display:flex;align-items:center;justify-content:space-between;pointer-events:none}
.fx-gtm__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;
  color:#0F1400;border:1px solid rgba(15,20,0,.34);background:rgba(255,255,255,.32);padding:5px 9px;border-radius:999px;backdrop-filter:blur(8px)}
.fx-gtm__tag i{width:5px;height:5px;border-radius:50%;background:#0F1400;box-shadow:0 0 0 3px rgba(15,20,0,.14)}
.fx-gtm__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:rgba(15,20,0,.72);font-variant-numeric:tabular-nums}
.fx-gtm__read b{color:#0F1400;font-weight:700}

.fx-gtm__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:3;pointer-events:none}
.fx-gtm__cord line{stroke:#0F1400;stroke-width:2.4px;stroke-linecap:round}
.fx-gtm__cord circle{fill:#0F1400}

.fx-gtm__shadow{position:absolute;left:0;top:0;width:var(--fx-gtm-tile);height:var(--fx-gtm-tile);border-radius:30%;background:#0F1400;
  filter:blur(13px);opacity:.3;pointer-events:none;will-change:transform,opacity;z-index:1}
.fx-gtm__rig{position:absolute;left:0;top:0;width:var(--fx-gtm-tile);height:var(--fx-gtm-tile);z-index:4;pointer-events:none;will-change:transform;transform-origin:50% 50%}
.fx-gtm__tile{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;
  background:
    radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.34),rgba(255,255,255,0) 42%),
    linear-gradient(156deg,#3B4A18 0%,#1B2309 46%,#080B02 100%);
  border:1px solid rgba(255,255,255,.26);
  box-shadow:
    inset 0 2px 1px rgba(255,255,255,.42),
    inset 0 -9px 16px rgba(0,0,0,.62),
    inset 0 0 0 1px rgba(198,255,61,.08),
    0 20px 30px rgba(15,20,0,.34);
  transition:box-shadow .35s,filter .35s}
.fx-gtm__tile::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.13);
  background:radial-gradient(80% 60% at 30% 18%,rgba(255,255,255,.16),transparent 62%);pointer-events:none}
.fx-gtm__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);
  box-shadow:inset 0 0 0 26% #0B0D10,inset 0 1px 1px rgba(255,255,255,.85),0 2px 5px rgba(0,0,0,.55)}
.fx-gtm__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.62),rgba(255,255,255,.1) 44%,transparent 70%);mix-blend-mode:screen;opacity:.9;transition:opacity .3s}
.fx-gtm__mark{position:absolute;inset:22%;width:56%;height:56%;z-index:1;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}

.fx-gtm__grab{position:absolute;left:0;top:0;z-index:6;width:170px;height:170px;padding:0;border:0;border-radius:34%;
  background:transparent;cursor:grab;touch-action:none;outline:none;
  transition:box-shadow .25s,background .25s}
.fx-gtm__grab:hover{background:radial-gradient(closest-side,rgba(255,255,255,.16),transparent 72%);
  box-shadow:inset 0 0 0 2px rgba(15,20,0,.48),inset 0 0 0 7px rgba(15,20,0,.1)}
.fx-gtm__grab:active{cursor:grabbing}
.fx-gtm__grab:focus-visible{box-shadow:0 0 0 3px #0F1400,0 0 0 6px rgba(198,255,61,.9),0 0 0 7px #0F1400}
.fx-gtm.is-hover .fx-gtm__gloss{opacity:1}
.fx-gtm.is-hover .fx-gtm__tile{filter:brightness(1.14);box-shadow:inset 0 2px 1px rgba(255,255,255,.5),inset 0 -9px 16px rgba(0,0,0,.62),0 24px 36px rgba(15,20,0,.38),0 0 0 3px rgba(255,255,255,.34)}
.fx-gtm.is-grabbing .fx-gtm__tile{filter:brightness(1.22)}
.fx-gtm.is-kicked .fx-gtm__tag i{animation:fx-gtm-blink .42s ease-out}
.fx-gtm.is-kicked .fx-gtm__tile{animation:fx-gtm-pop .42s cubic-bezier(.2,1.4,.4,1)}

.fx-gtm__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:7;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-gtm__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:rgba(15,20,0,.74)}
.fx-gtm__state i{width:5px;height:5px;border-radius:50%;background:#0F1400}
.fx-gtm__state b{color:#0F1400}
.fx-gtm__actions{display:flex;align-items:center;gap:6px}
.fx-gtm__btn{appearance:none;border:1px solid #0F1400;background:#0F1400;color:#C6FF3D;cursor:pointer;padding:7px 11px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.05em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s,box-shadow .25s}
.fx-gtm__btn:hover{transform:translateY(-2px);background:#F8FAFC;color:#0F1400;box-shadow:0 8px 16px rgba(15,20,0,.24)}
.fx-gtm__btn:active{transform:scale(.95)}
.fx-gtm__btn:focus-visible{outline:2px solid #0F1400;outline-offset:2px}
.fx-gtm__btn--ghost{background:rgba(255,255,255,.34);color:#0F1400;border-color:rgba(15,20,0,.4)}
.fx-gtm__btn--ghost:hover{background:#0F1400;color:#C6FF3D}
.fx-gtm__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(15,20,0,.55);z-index:6;pointer-events:none}

@keyframes fx-gtm-blink{0%{transform:scale(1)}60%{transform:scale(2.6);box-shadow:0 0 0 5px rgba(15,20,0,.16)}100%{transform:scale(1)}}
@keyframes fx-gtm-pop{0%{filter:brightness(1.3)}100%{filter:brightness(1)}}
@container (max-width:400px){
  .fx-gtm__word{font-size:clamp(56px,22cqw,90px)}
  .fx-gtm__bottom{bottom:24px;gap:6px}
  .fx-gtm__state{font-size:6.5px}
  .fx-gtm__btn{padding:6px 9px;font-size:7.5px}
  .fx-gtm__top{left:11px;right:11px;top:11px}
}
@media (prefers-reduced-motion: reduce){
  .fx-gtm__tile,.fx-gtm__gloss,.fx-gtm__grab,.fx-gtm__btn{transition:none !important}
  .fx-gtm.is-kicked .fx-gtm__tile,.fx-gtm.is-kicked .fx-gtm__tag i{animation:none}
}
`;

const twHtml = `
<div class="fx-gtm__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-gtm__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <span class="fx-gtm__word pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-bold uppercase" aria-hidden="true">SWING</span>

  <div class="fx-gtm__top pointer-events-none absolute inset-x-4 top-3.5 z-[5] flex items-center justify-between">
    <span class="fx-gtm__tag inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>PENDULUM · 01</span>
    <span class="fx-gtm__read font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.1em]">ANGLE <b data-angle>+0°</b></span>
  </div>

  <svg class="fx-gtm__cord pointer-events-none absolute inset-0 z-[3] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="-400" x2="330" y2="240"></line>
    <circle data-cord-dot cx="330" cy="240" r="3.4"></circle>
  </svg>

  <span class="fx-gtm__shadow pointer-events-none absolute left-0 top-0 z-[1] rounded-[30%]" data-shadow aria-hidden="true"></span>

  <div class="fx-gtm__rig pointer-events-none absolute left-0 top-0 z-[4]" data-rig aria-hidden="true">
    <div class="fx-gtm__tile absolute inset-0 rounded-[29%]" data-tile>
      <span class="fx-gtm__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
      <span class="fx-gtm__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
      <svg class="fx-gtm__mark absolute inset-[22%] z-[1] size-[56%]" viewBox="0 0 100 100" fill="none">
        <ellipse cx="50" cy="52" rx="27" ry="15" transform="rotate(-28 50 52)" stroke="#C6FF3D" stroke-width="8" stroke-linecap="round"></ellipse>
        <circle cx="50" cy="52" r="9.5" fill="#F8FAFC"></circle>
        <circle cx="71" cy="34" r="4.6" fill="#C6FF3D"></circle>
      </svg>
    </div>
  </div>

  <button class="fx-gtm__grab absolute left-0 top-0 z-[6] cursor-grab touch-none rounded-[34%] border-0 bg-transparent p-0 outline-none" type="button" data-grab aria-label="Grab and throw the medallion. Drag it, or press the left and right arrow keys to kick it."></button>

  <div class="fx-gtm__bottom absolute inset-x-3.5 bottom-6 z-[7] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-gtm__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>READY</span> · THROWS <b data-throws>0</b></div>
    <div class="fx-gtm__actions flex items-center gap-1.5">
      <button class="fx-gtm__btn cursor-pointer rounded-full border border-[#0F1400] bg-[#0F1400] px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold tracking-[0.05em] text-[#C6FF3D]" type="button" data-kick="-1" aria-label="Kick left">← Kick</button>
      <button class="fx-gtm__btn cursor-pointer rounded-full border border-[#0F1400] bg-[#0F1400] px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold tracking-[0.05em] text-[#C6FF3D]" type="button" data-kick="1" aria-label="Kick right">Kick →</button>
      <button class="fx-gtm__btn fx-gtm__btn--ghost cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold tracking-[0.05em]" type="button" data-reset>Reset</button>
    </div>
  </div>
  <p class="fx-gtm__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[6] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">GRAB · DRAG · RELEASE — GRAVITY 9.8, DAMPING 1.1</p>
</div>
`;

const twCss = css;

function setup(root) {
  const svg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const shadow = root.querySelector('[data-shadow]');
  const rig = root.querySelector('[data-rig]');
  const tile = root.querySelector('[data-tile]');
  const grab = root.querySelector('[data-grab]');
  const angleEl = root.querySelector('[data-angle]');
  const stateEl = root.querySelector('[data-state]');
  const throwsEl = root.querySelector('[data-throws]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 0 }, L = 1, tileSize = 112;
  let theta = 0.22, rest = 0, disp = 0, vel = 0, clock = 0, maxA = 0.7, sway = 0.3;
  let drag = null, samples = [], throws = 0, raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    tileSize = Math.max(84, Math.min(W * 0.17, 148));
    if (H < 320) tileSize = Math.min(tileSize, H * 0.36);
    K = { x: W / 2, y: -H * 0.8 };
    L = H * 0.58 - K.y;
    const room = Math.max(0.06, (W / 2 - tileSize * 0.68 - 6) / L);
    maxA = Math.min(1.2, Math.asin(Math.min(0.9, room)));
    sway = Math.min(0.3, maxA * 0.78);
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    root.style.setProperty('--fx-gtm-tile', tileSize.toFixed(1) + 'px');
    render();
  }

  function render() {
    const s = Math.sin(theta), c = Math.cos(theta);
    const cx = K.x + s * L;
    const cy = K.y + c * L;
    const half = tileSize / 2;
    const px = cx - s * tileSize * 0.56;
    const py = cy - c * tileSize * 0.56;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', K.y.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(' + (9 + Math.max(-5, Math.min(5, vel * 1.4))).toFixed(2) + 'deg) rotateY(' + Math.max(-28, Math.min(28, -theta * 30 + vel * 2.2)).toFixed(2) + 'deg)';
    shadow.style.transform = 'translate3d(' + (cx - tileSize * 0.42).toFixed(1) + 'px,' + (H * 0.8).toFixed(1) + 'px,0) rotate(' + theta.toFixed(3) + 'rad) scaleX(' + (1 - Math.min(0.32, Math.abs(s) * 0.3)).toFixed(3) + ') scaleY(' + (0.28 - Math.min(0.09, Math.abs(s) * 0.07)).toFixed(3) + ')';
    shadow.style.opacity = (0.36 - Math.min(0.14, Math.abs(s) * 0.16)).toFixed(3);
    grab.style.transform = 'translate3d(' + (cx - tileSize * 0.78).toFixed(1) + 'px,' + (cy - tileSize * 0.78).toFixed(1) + 'px,0)';
    grab.style.width = (tileSize * 1.56).toFixed(1) + 'px';
    grab.style.height = (tileSize * 1.56).toFixed(1) + 'px';
    angleEl.textContent = (theta >= 0 ? '+' : '−') + Math.abs(Math.round(theta * 180 / Math.PI)) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    rest = sway * Math.sin((clock * 2 * Math.PI) / 3.4);
    if (drag) {
      disp = drag.theta - rest;
      vel = 0;
    } else {
      vel += (-7 * disp - 1.1 * vel) * dt;
      disp += vel * dt;
      theta = Math.max(-maxA, Math.min(maxA, rest + disp));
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
    return Math.atan2(e.clientX - r.left - K.x, e.clientY - r.top - K.y);
  }

  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    drag = { theta: theta, id: e.pointerId };
    samples = [{ t: performance.now(), a: theta }];
    if (grab.setPointerCapture) { try { grab.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
    root.classList.add('is-grabbing');
    stateEl.textContent = 'HOLDING';
  }

  function onMove(e) {
    if (!drag) return;
    const a = Math.max(-maxA, Math.min(maxA, localAngle(e)));
    drag.theta = a;
    theta = a;
    samples.push({ t: performance.now(), a: a });
    if (samples.length > 8) samples.shift();
    render();
  }

  function release() {
    if (!drag) return;
    const first = samples[0];
    const lastS = samples[samples.length - 1];
    let v = 0;
    if (samples.length > 1) {
      const dt = Math.max(0.016, (lastS.t - first.t) / 1000);
      v = (lastS.a - first.a) / dt;
    }
    vel = Math.max(-6, Math.min(6, v));
    if (Math.abs(vel) > 0.35) {
      throws += 1;
      throwsEl.textContent = String(throws);
      stateEl.textContent = 'THROWN';
    } else {
      stateEl.textContent = 'SWAYING';
    }
    drag = null;
    root.classList.remove('is-grabbing');
    if (reduce) render(); else start();
  }

  function onKey(e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      kick(e.key === 'ArrowLeft' ? -1 : 1, 'KICKED');
    }
  }

  function kick(dir, label) {
    if (reduce) {
      theta = dir * maxA * 0.9;
      render();
    } else {
      rest = sway * Math.sin((clock * 2 * Math.PI) / 3.4);
      theta = Math.max(-maxA, Math.min(maxA, theta + dir * 0.05));
      disp = theta - rest;
      vel = dir * 3.3;
      start();
    }
    throws += 1;
    throwsEl.textContent = String(throws);
    stateEl.textContent = label;
    root.classList.remove('is-kicked');
    void root.offsetWidth;
    root.classList.add('is-kicked');
  }

  function reset() {
    clock = 0; disp = 0; vel = 0; theta = Math.min(0.22, maxA); throws = 0;
    throwsEl.textContent = '0';
    stateEl.textContent = 'READY';
    drag = null;
    root.classList.remove('is-grabbing', 'is-kicked');
    render();
    if (!reduce) { last = 0; start(); }
  }

  function onEnter() { root.classList.add('is-hover'); }
  function onLeave() { root.classList.remove('is-hover'); }

  grab.addEventListener('pointerdown', onDown);
  grab.addEventListener('pointermove', onMove);
  grab.addEventListener('pointerup', release);
  grab.addEventListener('pointercancel', release);
  grab.addEventListener('keydown', onKey);
  grab.addEventListener('click', (e) => { if (e.detail === 0) kick(1, 'KICKED'); });
  grab.addEventListener('pointerenter', onEnter);
  grab.addEventListener('pointerleave', onLeave);
  root.querySelectorAll('[data-kick]').forEach((btn) => {
    btn.addEventListener('click', () => kick(Number(btn.dataset.kick), 'KICKED'));
  });
  root.querySelector('[data-reset]').addEventListener('click', reset);

  let ro = null;
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(measure);
    ro.observe(root);
  } else {
    window.addEventListener('resize', measure);
  }
  measure();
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
    grab.removeEventListener('pointerenter', onEnter);
    grab.removeEventListener('pointerleave', onLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gtm',
  componentName: 'GrabThrowMedallion'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 14 — Dynamic shadow-offset tag
   A glossy tag swings above a lit floor and its cast shadow reacts in real
   time: further from the floor means a longer, softer, fainter shadow; the
   swing angle skews and slides it; and the light-direction toggle throws it
   to the opposite side. Lift / Lower change the cord length. */

export const meta = {
  slug: 'dynamic-shadow-offset-tag',
  name: 'Dynamic shadow-offset tag',
  group: '3D Glossy Medallions & Tactile Tags',
  blurb: 'A glossy tag swings above a lit floor while its cast shadow tracks swing angle and elevation — lower means sharper and closer, higher means longer, softer and fainter. Lift / Lower change the cord length and the light toggle throws the shadow across the stage.',
  hint: 'drag the tag · Lift / Lower · toggle light direction · arrow keys'
};

const html = `
<div class="fx-dst__inner" data-root>
  <div class="fx-dst__bg" aria-hidden="true"></div>
  <div class="fx-dst__floor" aria-hidden="true"></div>
  <div class="fx-dst__sun" data-sun aria-hidden="true"><span></span></div>

  <div class="fx-dst__top">
    <span class="fx-dst__tag"><i aria-hidden="true"></i>SHADOW OFFSET · 14</span>
    <span class="fx-dst__read">ELEV <b data-elev>0px</b> · OFFSET <b data-offset>0px</b> · BLUR <b data-blur>0px</b></span>
  </div>

  <div class="fx-dst__rail" aria-hidden="true"></div>
  <svg class="fx-dst__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="26" x2="330" y2="220"></line>
    <circle data-cord-dot cx="330" cy="220" r="3.2"></circle>
  </svg>

  <span class="fx-dst__shadow" data-shadow aria-hidden="true"></span>

  <div class="fx-dst__rig" data-rig aria-hidden="true">
    <div class="fx-dst__tag-tile" data-tile>
      <span class="fx-dst__grommet"></span>
      <span class="fx-dst__gloss"></span>
      <span class="fx-dst__label">TAG</span>
      <span class="fx-dst__num">24</span>
      <span class="fx-dst__punch"></span>
    </div>
  </div>

  <button class="fx-dst__grab" type="button" data-grab aria-label="Drag the tag to swing it. Arrow keys tilt it."></button>

  <div class="fx-dst__bottom">
    <div class="fx-dst__state"><i aria-hidden="true"></i><span data-state>SWINGING</span></div>
    <div class="fx-dst__actions">
      <button class="fx-dst__btn" type="button" data-lift aria-pressed="false">Lift</button>
      <button class="fx-dst__btn fx-dst__btn--ghost" type="button" data-light aria-pressed="false">Light →</button>
      <button class="fx-dst__btn fx-dst__btn--ghost" type="button" data-reset>Reset</button>
    </div>
  </div>
  <p class="fx-dst__hint">SHADOW X = SWING + LIGHT · BLUR = 8 + ELEVATION · OPACITY FALLS WITH HEIGHT</p>
</div>
`;

const css = `
.fx-dst{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-dst,.fx-dst *,.fx-dst *::before,.fx-dst *::after{box-sizing:border-box}
.fx-dst__inner{position:absolute;inset:0;overflow:hidden}
.fx-dst__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(80% 62% at 50% 22%,rgba(198,255,61,.24),transparent 62%),linear-gradient(180deg,#1B2208 0%,#0C1002 58%,#070900 100%)}
.fx-dst__floor{position:absolute;left:0;right:0;top:78%;bottom:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(198,255,61,.2) 0,rgba(198,255,61,.06) 16%,transparent 60%);
  border-top:1px solid rgba(198,255,61,.34)}
.fx-dst__floor::after{content:"";position:absolute;inset:0;opacity:.6;
  background-image:linear-gradient(rgba(198,255,61,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(198,255,61,.14) 1px,transparent 1px);
  background-size:34px 22px;mask-image:linear-gradient(180deg,#000,transparent 82%);-webkit-mask-image:linear-gradient(180deg,#000,transparent 82%)}
.fx-dst__sun{position:absolute;left:16%;top:58px;width:34px;height:34px;border-radius:50%;z-index:2;pointer-events:none;transition:left .6s cubic-bezier(.3,1.2,.3,1),transform .6s cubic-bezier(.3,1.2,.3,1);
  background:radial-gradient(circle at 34% 30%,#FFFFE0,#C6FF3D 52%,#6B8E0F 100%);box-shadow:0 0 26px 6px rgba(198,255,61,.55)}
.fx-dst__sun span{position:absolute;inset:-9px;border-radius:50%;border:1px dashed rgba(198,255,61,.55);animation:fx-dst-orbit 9s linear infinite}
.fx-dst.is-light-right .fx-dst__sun{left:auto;right:16%;transform:rotate(180deg)}

.fx-dst__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-dst__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-dst__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-dst__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.06em;color:#98A37D;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-dst__read b{color:#C6FF3D}

.fx-dst__rail{position:absolute;left:50%;top:22px;width:120px;height:8px;margin-left:-60px;border-radius:5px;z-index:3;
  background:linear-gradient(180deg,#5A6342,#232A12 60%,#101405);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 5px 10px rgba(0,0,0,.5)}
.fx-dst__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:4;pointer-events:none}
.fx-dst__cord line{stroke:#C6FF3D;stroke-width:2px;stroke-linecap:round}
.fx-dst__cord circle{fill:#C6FF3D}

.fx-dst__shadow{position:absolute;left:0;top:0;width:var(--fx-dst-tile);height:var(--fx-dst-tile);border-radius:30%;background:#000;pointer-events:none;z-index:1;will-change:transform,filter,opacity}
.fx-dst__rig{position:absolute;left:0;top:0;width:var(--fx-dst-tile);height:var(--fx-dst-tile);z-index:5;pointer-events:none;will-change:transform}
.fx-dst__tag-tile{position:absolute;inset:0;border-radius:28%;transform-style:preserve-3d;will-change:transform;display:grid;place-items:center;
  background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.55),transparent 44%),linear-gradient(156deg,#E4FF8A 0%,#C6FF3D 46%,#7FA818 100%);
  border:1px solid rgba(255,255,255,.5);color:#0F1400;
  box-shadow:inset 0 2px 1px rgba(255,255,255,.7),inset 0 -10px 18px rgba(15,20,0,.36),0 18px 28px rgba(0,0,0,.38);
  transition:box-shadow .3s,filter .3s}
.fx-dst__tag-tile::before{content:"";position:absolute;inset:7%;border-radius:25%;border:1px solid rgba(15,20,0,.28)}
.fx-dst__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 26% #0B0D10,0 2px 5px rgba(0,0,0,.55)}
.fx-dst__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.8),rgba(255,255,255,.16) 44%,transparent 70%);mix-blend-mode:screen;transition:opacity .3s}
.fx-dst__label{position:absolute;left:0;right:0;top:24%;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.22em;color:rgba(15,20,0,.72)}
.fx-dst__num{font-size:calc(var(--fx-dst-tile) * .36);font-weight:700;letter-spacing:-.05em;line-height:1;margin-top:10%;color:#0F1400}
.fx-dst__punch{position:absolute;left:50%;bottom:12%;width:22%;height:2px;transform:translateX(-50%);border-radius:2px;background:rgba(15,20,0,.5)}
.fx-dst.is-hover .fx-dst__tag-tile{filter:brightness(1.08);box-shadow:inset 0 2px 1px rgba(255,255,255,.8),inset 0 -10px 18px rgba(15,20,0,.36),0 22px 32px rgba(0,0,0,.44),0 0 0 3px rgba(248,250,252,.6)}

.fx-dst__grab{position:absolute;left:0;top:0;z-index:8;width:130px;height:130px;padding:0;border:0;border-radius:34%;
  background:transparent;cursor:grab;touch-action:none;outline:none;transition:box-shadow .25s,background .25s}
.fx-dst__grab:hover{background:radial-gradient(closest-side,rgba(15,20,0,.16),transparent 72%);box-shadow:inset 0 0 0 2px rgba(15,20,0,.5),inset 0 0 0 7px rgba(15,20,0,.1)}
.fx-dst__grab:active{cursor:grabbing}
.fx-dst__grab:focus-visible{box-shadow:0 0 0 3px #38BDF8,0 0 0 6px #0F1400}

.fx-dst__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-dst__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#98A37D}
.fx-dst__state i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-dst__actions{display:flex;align-items:center;gap:6px}
.fx-dst__btn{appearance:none;border:1px solid #C6FF3D;background:#C6FF3D;color:#0F1400;cursor:pointer;padding:7px 12px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s,box-shadow .25s}
.fx-dst__btn:hover{transform:translateY(-2px);background:#F8FAFC;border-color:#F8FAFC;box-shadow:0 8px 18px rgba(198,255,61,.25)}
.fx-dst__btn:active{transform:scale(.95)}
.fx-dst__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-dst__btn--ghost{background:transparent;border-color:rgba(198,255,61,.44);color:#C6FF3D}
.fx-dst__btn--ghost:hover{background:#C6FF3D;color:#0F1400;border-color:#C6FF3D}
.fx-dst__btn[aria-pressed="true"]{background:#F8FAFC;border-color:#F8FAFC;color:#0F1400}
.fx-dst__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(152,163,125,.7);z-index:7;pointer-events:none}

@keyframes fx-dst-orbit{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}
@container (max-width:400px){
  .fx-dst__read{display:none}
  .fx-dst__bottom{bottom:24px;gap:6px}
  .fx-dst__btn{padding:6px 9px;font-size:7.5px}
  .fx-dst__top{left:11px;right:11px;top:11px}
  .fx-dst__tag{font-size:7px;padding:4px 7px}
  .fx-dst__sun{top:48px;left:10%;width:26px;height:26px}
  .fx-dst.is-light-right .fx-dst__sun{right:10%}
}
@media (prefers-reduced-motion: reduce){
  .fx-dst__tag-tile,.fx-dst__gloss,.fx-dst__grab,.fx-dst__btn,.fx-dst__sun{transition:none !important}
  .fx-dst__sun span{animation:none}
}
`;

const twHtml = `
<div class="fx-dst__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-dst__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <div class="fx-dst__floor pointer-events-none absolute inset-x-0 bottom-0 top-[78%]" aria-hidden="true"></div>
  <div class="fx-dst__sun pointer-events-none absolute left-[16%] top-14 z-[2] size-[34px] rounded-full" data-sun aria-hidden="true"><span class="absolute -inset-[9px] rounded-full border border-dashed"></span></div>

  <div class="fx-dst__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-dst__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SHADOW OFFSET · 14</span>
    <span class="fx-dst__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.06em]">ELEV <b data-elev>0px</b> · OFFSET <b data-offset>0px</b> · BLUR <b data-blur>0px</b></span>
  </div>

  <div class="fx-dst__rail absolute left-1/2 top-[22px] -ml-[60px] h-2 w-[120px] rounded-[5px]" aria-hidden="true"></div>
  <svg class="fx-dst__cord pointer-events-none absolute inset-0 z-[4] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="26" x2="330" y2="220"></line>
    <circle data-cord-dot cx="330" cy="220" r="3.2"></circle>
  </svg>

  <span class="fx-dst__shadow pointer-events-none absolute left-0 top-0 z-[1] rounded-[30%]" data-shadow aria-hidden="true"></span>

  <div class="fx-dst__rig pointer-events-none absolute left-0 top-0 z-[5]" data-rig aria-hidden="true">
    <div class="fx-dst__tag-tile absolute inset-0 grid place-items-center rounded-[28%]" data-tile>
      <span class="fx-dst__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
      <span class="fx-dst__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
      <span class="fx-dst__label absolute inset-x-0 top-[24%] text-center font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.22em]">TAG</span>
      <span class="fx-dst__num font-bold leading-none">24</span>
      <span class="fx-dst__punch absolute bottom-[12%] left-1/2 h-0.5 w-[22%] -translate-x-1/2 rounded"></span>
    </div>
  </div>

  <button class="fx-dst__grab absolute left-0 top-0 z-[8] cursor-grab touch-none rounded-[34%] border-0 bg-transparent p-0 outline-none" type="button" data-grab aria-label="Drag the tag to swing it. Arrow keys tilt it."></button>

  <div class="fx-dst__bottom absolute inset-x-3.5 bottom-6 z-[9] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-dst__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>SWINGING</span></div>
    <div class="fx-dst__actions flex items-center gap-1.5">
      <button class="fx-dst__btn cursor-pointer rounded-full border border-[#C6FF3D] bg-[#C6FF3D] px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#0F1400]" type="button" data-lift aria-pressed="false">Lift</button>
      <button class="fx-dst__btn fx-dst__btn--ghost cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-light aria-pressed="false">Light →</button>
      <button class="fx-dst__btn fx-dst__btn--ghost cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-reset>Reset</button>
    </div>
  </div>
  <p class="fx-dst__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">SHADOW X = SWING + LIGHT · BLUR = 8 + ELEVATION · OPACITY FALLS WITH HEIGHT</p>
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
  const elevEl = root.querySelector('[data-elev]');
  const offsetEl = root.querySelector('[data-offset]');
  const blurEl = root.querySelector('[data-blur]');
  const stateEl = root.querySelector('[data-state]');
  const liftBtn = root.querySelector('[data-lift]');
  const lightBtn = root.querySelector('[data-light]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 26 }, baseL = 160, floorY = 300, tileSize = 92;
  let theta = 0.24, rest = 0, vel = 0, velDisp = 0, clock = 0;
  let lift = 0, liftTarget = 0, lightDir = 1;
  let drag = null, samples = [], raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    K = { x: W / 2, y: 26 };
    floorY = H * 0.78;
    tileSize = Math.max(70, Math.min(W * 0.15, 112, H * 0.26));
    baseL = Math.max(80, floorY - K.y - tileSize * 0.5 - 66);
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    root.style.setProperty('--fx-dst-tile', tileSize.toFixed(1) + 'px');
    render();
  }

  function render() {
    const L = baseL - lift;
    const s = Math.sin(theta), c = Math.cos(theta);
    const cx = K.x + s * L, cy = K.y + c * L, half = tileSize / 2;
    const px = cx - s * tileSize * 0.56, py = cy - c * tileSize * 0.56;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', K.y.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(' + (10 + Math.max(-5, Math.min(5, velDisp * 0.8))).toFixed(2) + 'deg) rotateY(' + Math.max(-26, Math.min(26, -theta * 28 + velDisp * 1.8)).toFixed(2) + 'deg)';
    const tagBottom = cy + tileSize * 0.5;
    const elev = Math.max(6, floorY - tagBottom);
    const liftRatio = Math.min(1, elev / (baseL * 0.7));
    const offX = lightDir * (22 + elev * 0.42) + s * (34 + lift * 0.5);
    const blur = 7 + elev * 0.11;
    const opacity = Math.max(0.12, 0.48 - elev * 0.0021);
    const wSh = tileSize * (0.9 - liftRatio * 0.14);
    shadow.style.width = wSh.toFixed(1) + 'px';
    shadow.style.height = (tileSize * (0.78 - liftRatio * 0.16)).toFixed(1) + 'px';
    shadow.style.transform = 'translate3d(' + (cx - wSh / 2 + offX).toFixed(1) + 'px,' + (floorY - tileSize * 0.1).toFixed(1) + 'px,0) skewX(' + (-theta * 58).toFixed(1) + 'deg) scaleY(0.36) rotate(' + (theta * 20).toFixed(1) + 'deg)';
    shadow.style.filter = 'blur(' + blur.toFixed(1) + 'px)';
    shadow.style.opacity = opacity.toFixed(3);
    grab.style.transform = 'translate3d(' + (cx - tileSize * 0.78).toFixed(1) + 'px,' + (cy - tileSize * 0.78).toFixed(1) + 'px,0)';
    grab.style.width = (tileSize * 1.56).toFixed(1) + 'px'; grab.style.height = (tileSize * 1.56).toFixed(1) + 'px';
    elevEl.textContent = Math.round(elev) + 'px';
    offsetEl.textContent = (offX >= 0 ? '+' : '−') + Math.abs(Math.round(offX)) + 'px';
    blurEl.textContent = Math.round(blur) + 'px';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    lift += (liftTarget - lift) * Math.min(1, dt * 6.5);
    rest = 0.26 * Math.sin((clock * 2 * Math.PI) / 3.9);
    if (drag) {
      velDisp = 0;
    } else {
      velDisp += (-7 * vel - 1.05 * velDisp) * dt;
      vel += velDisp * dt;
      theta = Math.max(-1.0, Math.min(1.0, rest + vel));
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
    drag = true;
    if (grab.setPointerCapture) { try { grab.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
    root.classList.add('is-grabbing');
    stateEl.textContent = 'HOLDING';
  }
  function onMove(e) {
    if (!drag) return;
    theta = Math.max(-1.0, Math.min(1.0, localAngle(e)));
    vel = theta - rest;
    render();
  }
  function onUp() {
    if (!drag) return;
    drag = false;
    root.classList.remove('is-grabbing');
    stateEl.textContent = 'SWINGING';
    if (reduce) render(); else start();
  }
  function onKey(e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const dir = e.key === 'ArrowLeft' ? -1 : 1;
    if (reduce) { theta = dir * 0.7; rest = 0; render(); }
    else { theta = Math.max(-1.0, Math.min(1.0, theta + dir * 0.05)); vel = theta - rest; start(); }
  }

  function toggleLift() {
    liftTarget = liftTarget > 2 ? 0 : Math.min(80, baseL * 0.36);
    const on = liftTarget > 2;
    liftBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    liftBtn.textContent = on ? 'Lower' : 'Lift';
    stateEl.textContent = on ? 'LIFTED' : 'SWINGING';
    if (reduce) { lift = liftTarget; render(); } else start();
  }
  function toggleLight() {
    lightDir = -lightDir;
    const right = lightDir < 0;
    root.classList.toggle('is-light-right', right);
    lightBtn.setAttribute('aria-pressed', right ? 'true' : 'false');
    lightBtn.textContent = right ? '← Light' : 'Light →';
    stateEl.textContent = right ? 'LIGHT RIGHT' : 'LIGHT LEFT';
    if (reduce) render();
  }
  function reset() {
    theta = 0.24; rest = 0; vel = 0; velDisp = 0;
    lift = 0; liftTarget = 0;
    liftBtn.setAttribute('aria-pressed', 'false'); liftBtn.textContent = 'Lift';
    root.classList.remove('is-light-right');
    lightDir = 1;
    lightBtn.setAttribute('aria-pressed', 'false'); lightBtn.textContent = 'Light →';
    stateEl.textContent = 'SWINGING';
    render();
    if (!reduce) start();
  }

  grab.addEventListener('pointerdown', onDown);
  grab.addEventListener('pointermove', onMove);
  grab.addEventListener('pointerup', onUp);
  grab.addEventListener('pointercancel', onUp);
  grab.addEventListener('keydown', onKey);
  grab.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  grab.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  liftBtn.addEventListener('click', toggleLift);
  lightBtn.addEventListener('click', toggleLight);
  root.querySelector('[data-reset]').addEventListener('click', reset);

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
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dst',
  componentName: 'DynamicShadowOffsetTag'
});

export const mount = component.mount;
export const code = component.code;
export default component;

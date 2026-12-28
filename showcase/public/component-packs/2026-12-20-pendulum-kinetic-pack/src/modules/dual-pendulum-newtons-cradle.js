import { define } from '../_kit.js';

/* 03 — Dual-pendulum Newton's cradle
   Two glossy medallions hang from a gantry. Pull one aside and let go: at the
   bottom of the arc the tiles collide and the angular velocity transfers to
   the other side with restitution, like a Newton's cradle — then damping
   brings both back to rest. Auto mode keeps it ticking. */

export const meta = {
  slug: 'dual-pendulum-newtons-cradle',
  name: 'Dual-pendulum Newton\u2019s cradle',
  group: 'Pendulum & Physics Tiles',
  blurb: 'Two glossy medallions on a gantry transfer momentum when they meet at the bottom of the arc. Drag a tile aside or lift either side — angular velocity swaps with restitution while damping settles both back to rest.',
  hint: 'drag a medallion aside · lift left / right · toggle auto'
};

const html = `
<div class="fx-ndc__inner" data-root>
  <div class="fx-ndc__bg" aria-hidden="true"></div>
  <span class="fx-ndc__word" aria-hidden="true">MOMENTUM</span>

  <div class="fx-ndc__top">
    <span class="fx-ndc__tag"><i aria-hidden="true"></i>NEWTON\u2019S CRADLE · 03</span>
    <span class="fx-ndc__read">θ₁ <b data-a1>0°</b> · θ₂ <b data-a2>0°</b> · HITS <b data-hits>0</b></span>
  </div>

  <div class="fx-ndc__rail" data-rail aria-hidden="true">
    <span class="fx-ndc__pin" data-pin1></span>
    <span class="fx-ndc__pin" data-pin2></span>
  </div>

  <svg class="fx-ndc__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-l1 x1="300" y1="70" x2="300" y2="240"></line>
    <line data-l2 x1="360" y1="70" x2="360" y2="240"></line>
    <circle data-d1 cx="300" cy="240" r="3.4"></circle>
    <circle data-d2 cx="360" cy="240" r="3.4"></circle>
  </svg>

  <span class="fx-ndc__shadow" data-s1 aria-hidden="true"></span>
  <span class="fx-ndc__shadow" data-s2 aria-hidden="true"></span>

  <div class="fx-ndc__rig" data-rig1 aria-hidden="true">
    <div class="fx-ndc__tile fx-ndc__tile--dark" data-tile1>
      <span class="fx-ndc__grommet"></span>
      <span class="fx-ndc__gloss"></span>
      <svg class="fx-ndc__mark" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="24" stroke="#C6FF3D" stroke-width="8"></circle>
        <circle cx="50" cy="50" r="9" fill="#F8FAFC"></circle>
      </svg>
    </div>
  </div>
  <div class="fx-ndc__rig" data-rig2 aria-hidden="true">
    <div class="fx-ndc__tile fx-ndc__tile--lime" data-tile2>
      <span class="fx-ndc__grommet"></span>
      <span class="fx-ndc__gloss"></span>
      <svg class="fx-ndc__mark" viewBox="0 0 100 100" fill="none">
        <rect x="27" y="27" width="46" height="46" rx="12" stroke="#0F1400" stroke-width="8"></rect>
        <circle cx="50" cy="50" r="8" fill="#0F1400"></circle>
      </svg>
    </div>
  </div>

  <button class="fx-ndc__grab" type="button" data-grab="1" aria-label="Drag the left medallion. Arrow keys tilt it."></button>
  <button class="fx-ndc__grab" type="button" data-grab="2" aria-label="Drag the right medallion. Arrow keys tilt it."></button>

  <div class="fx-ndc__bottom">
    <div class="fx-ndc__state"><i aria-hidden="true"></i><span data-state>READY</span></div>
    <div class="fx-ndc__actions">
      <button class="fx-ndc__btn" type="button" data-lift="1">Lift left</button>
      <button class="fx-ndc__btn" type="button" data-lift="2">Lift right</button>
      <button class="fx-ndc__btn fx-ndc__btn--ghost" type="button" data-auto aria-pressed="true">Auto · on</button>
      <button class="fx-ndc__btn fx-ndc__btn--ghost" type="button" data-reset>Reset</button>
    </div>
  </div>
  <p class="fx-ndc__hint">EQUAL MASSES, RESTITUTION 0.96 · v₁ ↔ v₂ ON CONTACT</p>
</div>
`;

const css = `
.fx-ndc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#08090C;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-ndc,.fx-ndc *,.fx-ndc *::before,.fx-ndc *::after{box-sizing:border-box}
.fx-ndc__inner{position:absolute;inset:0;overflow:hidden}
.fx-ndc__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(80% 70% at 50% 66%,rgba(198,255,61,.14),transparent 62%),linear-gradient(180deg,#12151C 0%,#08090C 100%)}
.fx-ndc__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:linear-gradient(rgba(248,250,252,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(248,250,252,.05) 1px,transparent 1px);
  background-size:26px 26px;mask-image:radial-gradient(70% 70% at 50% 50%,#000,transparent 82%);-webkit-mask-image:radial-gradient(70% 70% at 50% 50%,#000,transparent 82%)}
.fx-ndc__word{position:absolute;left:50%;top:55%;transform:translate(-50%,-50%);font-size:clamp(40px,13cqw,104px);font-weight:700;letter-spacing:-.06em;
  color:rgba(248,250,252,.045);white-space:nowrap;pointer-events:none}

.fx-ndc__top{position:absolute;left:16px;right:16px;top:14px;z-index:7;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-ndc__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(15,20,0,.6);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-ndc__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 8px #C6FF3D}
.fx-ndc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-ndc__read b{color:#F8FAFC;font-weight:700}

.fx-ndc__rail{position:absolute;left:50%;top:0;height:8px;width:54%;transform:translateX(-50%);border-radius:0 0 8px 8px;z-index:4;
  background:linear-gradient(180deg,#5B6472,#232830 46%,#0E1116);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 6px 14px rgba(0,0,0,.5)}
.fx-ndc__pin{position:absolute;top:100%;width:12px;height:12px;border-radius:50%;transform:translate(-50%,-30%);
  background:conic-gradient(from 200deg,#F8FAFC,#7C8798 30%,#F8FAFC 52%,#4B5563 76%,#F8FAFC);box-shadow:inset 0 0 0 3px #0C0F14,0 2px 4px rgba(0,0,0,.6)}

.fx-ndc__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:5;pointer-events:none}
.fx-ndc__cord line{stroke:#C6FF3D;stroke-width:2px;stroke-linecap:round;opacity:.85}
.fx-ndc__cord circle{fill:#C6FF3D}

.fx-ndc__shadow{position:absolute;left:0;top:0;width:var(--fx-ndc-tile);height:var(--fx-ndc-tile);border-radius:30%;background:#000;filter:blur(13px);
  opacity:.4;pointer-events:none;z-index:1;will-change:transform,opacity}
.fx-ndc__rig{position:absolute;left:0;top:0;width:var(--fx-ndc-tile);height:var(--fx-ndc-tile);z-index:6;pointer-events:none;will-change:transform}
.fx-ndc__tile{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;
  border:1px solid rgba(255,255,255,.26);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.44),inset 0 -9px 16px rgba(0,0,0,.6),0 20px 30px rgba(0,0,0,.5);
  transition:box-shadow .3s,filter .3s}
.fx-ndc__tile::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.14)}
.fx-ndc__tile--dark{background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.3),transparent 42%),linear-gradient(156deg,#2C343F 0%,#151A21 48%,#07090C 100%)}
.fx-ndc__tile--lime{background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.7),transparent 44%),linear-gradient(156deg,#E4FF8A 0%,#C6FF3D 46%,#7FA818 100%)}
.fx-ndc__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);
  box-shadow:inset 0 0 0 26% #0B0D10,inset 0 1px 1px rgba(255,255,255,.85),0 2px 5px rgba(0,0,0,.55)}
.fx-ndc__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.55),rgba(255,255,255,.08) 44%,transparent 70%);mix-blend-mode:screen;opacity:.85;transition:opacity .3s}
.fx-ndc__mark{position:absolute;inset:22%;width:56%;height:56%;z-index:1}
.fx-ndc__tile--dark .fx-ndc__mark{filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
.fx-ndc.is-hover .fx-ndc__gloss{opacity:1}
.fx-ndc.is-hover .fx-ndc__tile{filter:brightness(1.14);box-shadow:inset 0 2px 1px rgba(255,255,255,.55),inset 0 -9px 16px rgba(0,0,0,.6),0 22px 34px rgba(0,0,0,.55),0 0 0 3px rgba(198,255,61,.5)}

.fx-ndc__grab{position:absolute;left:0;top:0;z-index:8;width:120px;height:120px;padding:0;border:0;border-radius:34%;
  background:transparent;cursor:grab;touch-action:none;outline:none;transition:box-shadow .25s,background .25s}
.fx-ndc__grab:hover{background:radial-gradient(closest-side,rgba(198,255,61,.16),transparent 72%);box-shadow:inset 0 0 0 2px rgba(198,255,61,.54),inset 0 0 0 7px rgba(198,255,61,.12)}
.fx-ndc__grab:active{cursor:grabbing}
.fx-ndc__grab:focus-visible{box-shadow:0 0 0 3px #38BDF8,0 0 0 5px #0B0E13}
.fx-ndc.is-grabbing .fx-ndc__tile{filter:brightness(1.22)}

.fx-ndc__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-ndc__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#8B94A6}
.fx-ndc__state i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 8px #C6FF3D}
.fx-ndc__state b{color:#F8FAFC}
.fx-ndc__actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.fx-ndc__btn{appearance:none;border:1px solid #C6FF3D;background:#C6FF3D;color:#0F1400;cursor:pointer;padding:7px 11px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s,box-shadow .25s}
.fx-ndc__btn:hover{transform:translateY(-2px);background:#F8FAFC;border-color:#F8FAFC;box-shadow:0 8px 18px rgba(198,255,61,.26)}
.fx-ndc__btn:active{transform:scale(.95)}
.fx-ndc__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-ndc__btn--ghost{background:rgba(248,250,252,.06);border-color:rgba(248,250,252,.26);color:#D5DBE6}
.fx-ndc__btn--ghost:hover{background:#F8FAFC;color:#0B0E13;border-color:#F8FAFC}
.fx-ndc__btn[data-auto][aria-pressed="true"]{border-color:rgba(198,255,61,.6);color:#C6FF3D}
.fx-ndc__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@container (max-width:400px){
  .fx-ndc__word{font-size:clamp(34px,13cqw,54px);top:52%}
  .fx-ndc__read{display:none}
  .fx-ndc__bottom{bottom:24px;gap:6px}
  .fx-ndc__btn{padding:6px 8px;font-size:7.5px}
  .fx-ndc__top{left:11px;right:11px;top:11px}
  .fx-ndc__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-ndc__tile,.fx-ndc__gloss,.fx-ndc__grab,.fx-ndc__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ndc__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-ndc__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <span class="fx-ndc__word pointer-events-none absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 font-bold" aria-hidden="true">MOMENTUM</span>

  <div class="fx-ndc__top pointer-events-none absolute inset-x-4 top-3.5 z-[7] flex items-center justify-between gap-2">
    <span class="fx-ndc__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>NEWTON\u2019S CRADLE · 03</span>
    <span class="fx-ndc__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">θ₁ <b data-a1>0°</b> · θ₂ <b data-a2>0°</b> · HITS <b data-hits>0</b></span>
  </div>

  <div class="fx-ndc__rail absolute left-1/2 top-0 z-[4] h-2 w-[54%] -translate-x-1/2" data-rail aria-hidden="true">
    <span class="fx-ndc__pin absolute left-1/4 top-full size-3 -translate-x-1/2 rounded-full" data-pin1></span>
    <span class="fx-ndc__pin absolute left-3/4 top-full size-3 -translate-x-1/2 rounded-full" data-pin2></span>
  </div>

  <svg class="fx-ndc__cord pointer-events-none absolute inset-0 z-[5] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-l1 x1="300" y1="70" x2="300" y2="240"></line>
    <line data-l2 x1="360" y1="70" x2="360" y2="240"></line>
    <circle data-d1 cx="300" cy="240" r="3.4"></circle>
    <circle data-d2 cx="360" cy="240" r="3.4"></circle>
  </svg>

  <span class="fx-ndc__shadow pointer-events-none absolute left-0 top-0 z-[1] rounded-[30%]" data-s1 aria-hidden="true"></span>
  <span class="fx-ndc__shadow pointer-events-none absolute left-0 top-0 z-[1] rounded-[30%]" data-s2 aria-hidden="true"></span>

  <div class="fx-ndc__rig pointer-events-none absolute left-0 top-0 z-[6]" data-rig1 aria-hidden="true">
    <div class="fx-ndc__tile fx-ndc__tile--dark absolute inset-0 rounded-[29%]" data-tile1>
      <span class="fx-ndc__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
      <span class="fx-ndc__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
      <svg class="fx-ndc__mark absolute inset-[22%] z-[1] size-[56%]" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="24" stroke="#C6FF3D" stroke-width="8"></circle>
        <circle cx="50" cy="50" r="9" fill="#F8FAFC"></circle>
      </svg>
    </div>
  </div>
  <div class="fx-ndc__rig pointer-events-none absolute left-0 top-0 z-[6]" data-rig2 aria-hidden="true">
    <div class="fx-ndc__tile fx-ndc__tile--lime absolute inset-0 rounded-[29%]" data-tile2>
      <span class="fx-ndc__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
      <span class="fx-ndc__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
      <svg class="fx-ndc__mark absolute inset-[22%] z-[1] size-[56%]" viewBox="0 0 100 100" fill="none">
        <rect x="27" y="27" width="46" height="46" rx="12" stroke="#0F1400" stroke-width="8"></rect>
        <circle cx="50" cy="50" r="8" fill="#0F1400"></circle>
      </svg>
    </div>
  </div>

  <button class="fx-ndc__grab absolute left-0 top-0 z-[8] cursor-grab touch-none rounded-[34%] border-0 bg-transparent p-0 outline-none" type="button" data-grab="1" aria-label="Drag the left medallion. Arrow keys tilt it."></button>
  <button class="fx-ndc__grab absolute left-0 top-0 z-[8] cursor-grab touch-none rounded-[34%] border-0 bg-transparent p-0 outline-none" type="button" data-grab="2" aria-label="Drag the right medallion. Arrow keys tilt it."></button>

  <div class="fx-ndc__bottom absolute inset-x-3.5 bottom-6 z-[9] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-ndc__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>READY</span></div>
    <div class="fx-ndc__actions flex flex-wrap items-center gap-1.5">
      <button class="fx-ndc__btn cursor-pointer rounded-full border border-[#C6FF3D] bg-[#C6FF3D] px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#0F1400]" type="button" data-lift="1">Lift left</button>
      <button class="fx-ndc__btn cursor-pointer rounded-full border border-[#C6FF3D] bg-[#C6FF3D] px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#0F1400]" type="button" data-lift="2">Lift right</button>
      <button class="fx-ndc__btn fx-ndc__btn--ghost cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-auto aria-pressed="true">Auto · on</button>
      <button class="fx-ndc__btn fx-ndc__btn--ghost cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-reset>Reset</button>
    </div>
  </div>
  <p class="fx-ndc__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">EQUAL MASSES, RESTITUTION 0.96 · v₁ ↔ v₂ ON CONTACT</p>
</div>
`;

const twCss = css;

function setup(root) {
  const svg = root.querySelector('[data-cord]');
  const l1 = root.querySelector('[data-l1]'), l2 = root.querySelector('[data-l2]');
  const d1 = root.querySelector('[data-d1]'), d2 = root.querySelector('[data-d2]');
  const s1 = root.querySelector('[data-s1]'), s2 = root.querySelector('[data-s2]');
  const rig1 = root.querySelector('[data-rig1]'), rig2 = root.querySelector('[data-rig2]');
  const tile1 = root.querySelector('[data-tile1]'), tile2 = root.querySelector('[data-tile2]');
  const grab1 = root.querySelector('[data-grab="1"]'), grab2 = root.querySelector('[data-grab="2"]');
  const a1El = root.querySelector('[data-a1]'), a2El = root.querySelector('[data-a2]');
  const hitsEl = root.querySelector('[data-hits]');
  const stateEl = root.querySelector('[data-state]');
  const autoBtn = root.querySelector('[data-auto]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, railY = 60, L = 200, tileSize = 98, gap = 52, floorY = 300, liftA = 0.78;
  let a1 = -0.5, a2 = 0.08, v1 = 0, v2 = 0, clock = 0, hits = 0, cooldown = 0, sinceAuto = 0, stateHold = 0;
  let drag = null, samples = [], raf = 0, last = 0, alive = true, auto = true;

  function geom() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    tileSize = Math.max(66, Math.min(W * 0.15, 124, H * 0.3));
    gap = tileSize * 0.54;
    railY = Math.max(46, H * 0.17);
    L = H * 0.62 - railY;
    floorY = H * 0.82;
    const maxLat = Math.max(20, (W / 2 - tileSize * 0.68 - 6) - gap);
    liftA = Math.min(0.78, Math.asin(Math.min(0.9, maxLat / Math.max(1, L))));
    a1 = Math.min(a1, liftA); a2 = Math.min(a2, liftA);
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    root.style.setProperty('--fx-ndc-tile', tileSize.toFixed(1) + 'px');
    const pin1 = root.querySelector('[data-pin1]'), pin2 = root.querySelector('[data-pin2]');
    pin1.style.left = (W / 2 - gap).toFixed(1) + 'px';
    pin2.style.left = (W / 2 + gap).toFixed(1) + 'px';
    root.querySelector('[data-rail]').style.width = Math.min(W * 0.6, gap * 2 + tileSize * 1.4).toFixed(1) + 'px';
    root.querySelector('[data-rail]').style.paddingLeft = '0px';
    render();
  }

  function anchorX(which) { return W / 2 + (which === 1 ? -gap : gap); }

  function pose(which, a) {
    const ax = anchorX(which), s = Math.sin(a), c = Math.cos(a);
    const cx = ax + s * L, cy = railY + c * L, half = tileSize / 2;
    const px = cx - s * tileSize * 0.56, py = cy - c * tileSize * 0.56;
    const line = which === 1 ? l1 : l2, dot = which === 1 ? d1 : d2;
    line.setAttribute('x1', ax.toFixed(1)); line.setAttribute('y1', railY.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    const rig = which === 1 ? rig1 : rig2, tile = which === 1 ? tile1 : tile2, sh = which === 1 ? s1 : s2;
    const v = which === 1 ? v1 : v2;
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + a.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(' + (8 + Math.max(-5, Math.min(5, v * 1.4))).toFixed(2) + 'deg) rotateY(' + Math.max(-26, Math.min(26, -a * 28 + v * 2)).toFixed(2) + 'deg)';
    sh.style.transform = 'translate3d(' + (cx - tileSize * 0.42).toFixed(1) + 'px,' + floorY.toFixed(1) + 'px,0) rotate(' + a.toFixed(3) + 'rad) scaleX(' + (1 - Math.min(0.3, Math.abs(s) * 0.26)).toFixed(3) + ') scaleY(' + (0.26 - Math.min(0.08, Math.abs(s) * 0.06)).toFixed(3) + ')';
    sh.style.opacity = (0.42 - Math.min(0.16, Math.abs(s) * 0.18)).toFixed(3);
    return { cx: cx, cy: cy, half: half, px: px, py: py };
  }

  function render() {
    const p1 = pose(1, a1);
    const p2 = pose(2, a2);
    const g1 = grab1, g2 = grab2;
    g1.style.transform = 'translate3d(' + (p1.cx - tileSize * 0.78).toFixed(1) + 'px,' + (p1.cy - tileSize * 0.78).toFixed(1) + 'px,0)';
    g1.style.width = (tileSize * 1.56).toFixed(1) + 'px'; g1.style.height = (tileSize * 1.56).toFixed(1) + 'px';
    g2.style.transform = 'translate3d(' + (p2.cx - tileSize * 0.78).toFixed(1) + 'px,' + (p2.cy - tileSize * 0.78).toFixed(1) + 'px,0)';
    g2.style.width = (tileSize * 1.56).toFixed(1) + 'px'; g2.style.height = (tileSize * 1.56).toFixed(1) + 'px';
    a1El.textContent = (a1 >= 0 ? '+' : '−') + Math.abs(Math.round(a1 * 180 / Math.PI)) + '°';
    a2El.textContent = (a2 >= 0 ? '+' : '−') + Math.abs(Math.round(a2 * 180 / Math.PI)) + '°';
  }

  function collide() {
    if (cooldown > 0) return;
    const x1 = anchorX(1) + Math.sin(a1) * L;
    const x2 = anchorX(2) + Math.sin(a2) * L;
    if (x1 + tileSize * 0.98 > x2 && v1 - v2 > 0 && Math.abs(a1) < 0.6 && Math.abs(a2) < 0.6) {
      const e = 0.96, u1 = v1, u2 = v2;
      v1 = ((1 - e) / 2) * u1 + ((1 + e) / 2) * u2;
      v2 = ((1 + e) / 2) * u1 + ((1 - e) / 2) * u2;
      const overlap = x1 + tileSize * 0.98 - x2;
      a1 -= overlap / L * 0.5;
      a2 += overlap / L * 0.5;
      cooldown = 0.07;
      hits += 1;
      hitsEl.textContent = String(hits);
      stateEl.textContent = 'TRANSFER';
    }
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    cooldown = Math.max(0, cooldown - dt);
    if (drag) {
      const d = drag.which === 1 ? a1 : a2;
      const target = drag.which === 1 ? a1 : a2;
      if (drag.which === 1) { v1 = 0; } else { v2 = 0; }
      drag.theta = target;
      void d;
    } else {
      v1 += (-6.4 * a1 - 0.42 * v1) * dt;
      v2 += (-6.4 * a2 - 0.42 * v2) * dt;
      a1 = Math.max(-0.95, Math.min(0.95, a1 + v1 * dt));
      a2 = Math.max(-0.95, Math.min(0.95, a2 + v2 * dt));
      collide();
      stateHold = Math.max(0, stateHold - dt);
      if (stateHold <= 0 && Math.abs(v1) + Math.abs(v2) > 0.25) stateEl.textContent = 'SWINGING';
      sinceAuto += dt;
      if (auto && sinceAuto > 2.7 && Math.abs(a1) < 0.04 && Math.abs(a2) < 0.04 && Math.abs(v1) < 0.12 && Math.abs(v2) < 0.12) {
        sinceAuto = 0;
        lift(1);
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

  function lift(which) {
    if (which === 1) { a1 = -liftA; v1 = 0.3; a2 = 0; v2 = 0; }
    else { a2 = liftA; v2 = -0.3; a1 = 0; v1 = 0; }
    sinceAuto = 0; cooldown = 0.04;
    stateHold = 0.42;
    stateEl.textContent = 'LIFTED';
    if (reduce) { render(); return; }
    start();
  }

  function reset() {
    a1 = 0; a2 = 0; v1 = 0; v2 = 0; hits = 0; cooldown = 0; sinceAuto = 0; stateHold = 0;
    hitsEl.textContent = '0'; stateEl.textContent = 'READY';
    render();
  }

  function localAngle(e, which) {
    const r = root.getBoundingClientRect();
    return Math.atan2(e.clientX - r.left - anchorX(which), e.clientY - r.top - railY);
  }

  function makeDrag(which, el) {
    return {
      down(e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        e.preventDefault();
        drag = { which: which, id: e.pointerId, theta: which === 1 ? a1 : a2 };
        samples = [{ t: performance.now(), a: drag.theta }];
        if (el.setPointerCapture) { try { el.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
        root.classList.add('is-grabbing');
        stateEl.textContent = 'HOLDING';
      },
      move(e) {
        if (!drag || drag.which !== which) return;
        const lim = which === 1 ? [-liftA, 0.15] : [-0.15, liftA];
        const a = Math.max(lim[0], Math.min(lim[1], localAngle(e, which)));
        if (which === 1) { a1 = a; v1 = 0; } else { a2 = a; v2 = 0; }
        samples.push({ t: performance.now(), a: a });
        if (samples.length > 8) samples.shift();
        render();
      },
      up() {
        if (!drag || drag.which !== which) return;
        const first = samples[0], lastS = samples[samples.length - 1];
        let v = 0;
        if (samples.length > 1) v = (lastS.a - first.a) / Math.max(0.016, (lastS.t - first.t) / 1000);
        v = Math.max(-6, Math.min(6, v));
        if (which === 1) { v1 = v; a1 = Math.max(-liftA, Math.min(0.15, a1)); } else { v2 = v; a2 = Math.max(-0.15, Math.min(liftA, a2)); }
        drag = null;
        root.classList.remove('is-grabbing');
        stateEl.textContent = 'RELEASED';
        sinceAuto = 0;
        if (reduce) render(); else start();
      },
      key(e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        const dir = e.key === 'ArrowLeft' ? -1 : 1;
        if (reduce) {
          if (which === 1) a1 = dir < 0 ? -liftA : -0.1; else a2 = dir > 0 ? liftA : 0.1;
          render();
        } else if (which === 1) { a1 = dir < 0 ? -liftA : a1; v1 = dir * 2.6; start(); }
        else { a2 = dir > 0 ? liftA : a2; v2 = dir * 2.6; start(); }
      }
    };
  }

  const h1 = makeDrag(1, grab1), h2 = makeDrag(2, grab2);
  grab1.addEventListener('pointerdown', h1.down); grab1.addEventListener('pointermove', h1.move);
  grab1.addEventListener('pointerup', h1.up); grab1.addEventListener('pointercancel', h1.up);
  grab1.addEventListener('keydown', h1.key);
  grab2.addEventListener('pointerdown', h2.down); grab2.addEventListener('pointermove', h2.move);
  grab2.addEventListener('pointerup', h2.up); grab2.addEventListener('pointercancel', h2.up);
  grab2.addEventListener('keydown', h2.key);
  [grab1, grab2].forEach((g) => {
    g.addEventListener('pointerenter', () => root.classList.add('is-hover'));
    g.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  });

  root.querySelectorAll('[data-lift]').forEach((btn) => {
    btn.addEventListener('click', () => lift(Number(btn.dataset.lift)));
  });
  root.querySelector('[data-reset]').addEventListener('click', reset);
  autoBtn.addEventListener('click', () => {
    auto = !auto;
    autoBtn.setAttribute('aria-pressed', auto ? 'true' : 'false');
    autoBtn.textContent = auto ? 'Auto · on' : 'Auto · off';
  });

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(geom); ro.observe(root); }
  else window.addEventListener('resize', geom);
  geom();
  if (!reduce) { sinceAuto = 1.4; start(); }

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', geom);
    grab1.removeEventListener('pointerdown', h1.down); grab1.removeEventListener('pointermove', h1.move);
    grab1.removeEventListener('pointerup', h1.up); grab1.removeEventListener('pointercancel', h1.up);
    grab1.removeEventListener('keydown', h1.key);
    grab2.removeEventListener('pointerdown', h2.down); grab2.removeEventListener('pointermove', h2.move);
    grab2.removeEventListener('pointerup', h2.up); grab2.removeEventListener('pointercancel', h2.up);
    grab2.removeEventListener('keydown', h2.key);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ndc',
  componentName: 'DualPendulumCradle'
});

export const mount = component.mount;
export const code = component.code;
export default component;

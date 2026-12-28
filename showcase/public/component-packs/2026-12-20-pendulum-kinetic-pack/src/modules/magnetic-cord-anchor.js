import { define } from '../_kit.js';

/* 06 — Magnetic cord anchor
   The cord's anchor is a magnet plate that rides a rail across the top.
   Moving the pointer (or arrow keys) slides the anchor and its magnetic field
   drags the hanging medallion with real inertial forcing; the magnet toggle
   locks it back to centre. */

export const meta = {
  slug: 'magnetic-cord-anchor',
  name: 'Magnetic cord anchor',
  group: 'Pendulum & Physics Tiles',
  blurb: 'A magnet plate rides the top rail and trails a glossy medallion on a taut cord. Pointer movement slides the anchor, the shifting base forces the pendulum off-axis with real inertia, and the magnet toggle locks it to centre.',
  hint: 'move pointer to slide the anchor · drag the medallion · arrow keys move the magnet'
};

const html = `
<div class="fx-mca__inner" data-root>
  <div class="fx-mca__bg" aria-hidden="true"></div>
  <span class="fx-mca__word" aria-hidden="true">POLARITY</span>

  <div class="fx-mca__top">
    <span class="fx-mca__tag"><i aria-hidden="true"></i>MAGNETIC ANCHOR · 06</span>
    <span class="fx-mca__read">ANCHOR <b data-offset>0px</b> · θ <b data-angle>0°</b></span>
  </div>

  <div class="fx-mca__rail" data-rail aria-hidden="true">
    <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  </div>

  <div class="fx-mca__magnet" data-magnet-plate aria-hidden="true">
    <span class="fx-mca__plate"></span>
    <span class="fx-mca__field f1"></span>
    <span class="fx-mca__field f2"></span>
    <span class="fx-mca__eye"></span>
  </div>

  <svg class="fx-mca__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="80" x2="330" y2="240"></line>
    <circle data-cord-dot cx="330" cy="240" r="3.4"></circle>
  </svg>

  <span class="fx-mca__shadow" data-shadow aria-hidden="true"></span>

  <div class="fx-mca__rig" data-rig aria-hidden="true">
    <div class="fx-mca__tile" data-tile>
      <span class="fx-mca__grommet"></span>
      <span class="fx-mca__gloss"></span>
      <svg class="fx-mca__mark" viewBox="0 0 100 100" fill="none">
        <path d="M28 30v22a22 22 0 0 0 44 0V30" stroke="#C6FF3D" stroke-width="9" stroke-linecap="round"></path>
        <path d="M28 43h16M56 43h16" stroke="#F8FAFC" stroke-width="9" stroke-linecap="round"></path>
      </svg>
    </div>
  </div>

  <button class="fx-mca__grab" type="button" data-grab aria-label="Drag the medallion, or use the arrow keys to move the magnetic anchor."></button>

  <div class="fx-mca__bottom">
    <div class="fx-mca__state"><i aria-hidden="true"></i><span data-state>TRACKING</span></div>
    <div class="fx-mca__actions">
      <button class="fx-mca__btn" type="button" data-magnet aria-pressed="true">Magnet · on</button>
      <button class="fx-mca__btn fx-mca__btn--ghost" type="button" data-center>Centre</button>
    </div>
  </div>
  <p class="fx-mca__hint">ANCHOR PULL ±26% OF STAGE · BASE ACCELERATION FORCES THE SWING</p>
</div>
`;

const css = `
.fx-mca{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-mca,.fx-mca *,.fx-mca *::before,.fx-mca *::after{box-sizing:border-box}
.fx-mca__inner{position:absolute;inset:0;overflow:hidden}
.fx-mca__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 68% at 50% 66%,rgba(56,189,248,.16),transparent 62%),radial-gradient(55% 50% at 14% 10%,rgba(198,255,61,.13),transparent 64%),linear-gradient(180deg,#10141C 0%,#08090C 100%)}
.fx-mca__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:radial-gradient(rgba(248,250,252,.14) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(72% 72% at 50% 54%,#000,transparent 84%);-webkit-mask-image:radial-gradient(72% 72% at 50% 54%,#000,transparent 84%)}
.fx-mca__word{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);font-size:clamp(42px,14cqw,108px);font-weight:700;letter-spacing:-.07em;
  color:rgba(248,250,252,.04);white-space:nowrap;pointer-events:none}

.fx-mca__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-mca__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-mca__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-mca__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-mca__read b{color:#38BDF8;font-weight:700}

.fx-mca__rail{position:absolute;left:50%;top:58px;transform:translateX(-50%);width:74%;height:18px;border-radius:9px;z-index:3;
  display:flex;align-items:center;justify-content:space-between;padding:0 6px;
  background:linear-gradient(180deg,#242B36,#12161D);border:1px solid rgba(248,250,252,.12);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 8px 16px rgba(0,0,0,.44)}
.fx-mca__rail i{display:block;width:1px;height:6px;background:rgba(248,250,252,.24)}
.fx-mca__rail i:nth-child(9){height:11px;background:#C6FF3D;box-shadow:0 0 8px #C6FF3D}

.fx-mca__magnet{position:absolute;left:0;top:0;width:64px;height:64px;z-index:5;pointer-events:none;will-change:transform;transition:opacity .3s}
.fx-mca__plate{position:absolute;left:50%;top:34px;width:46px;height:30px;transform:translate(-50%,-50%);border-radius:10px;
  background:radial-gradient(120% 100% at 30% 20%,#3B4A18,#1A2008 56%,#090C02);border:1px solid rgba(198,255,61,.5);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 8px 16px rgba(0,0,0,.5),0 0 22px rgba(198,255,61,.24)}
.fx-mca__eye{position:absolute;left:50%;top:34px;width:12px;height:12px;transform:translate(-50%,-50%);border-radius:50%;
  background:conic-gradient(from 200deg,#F8FAFC,#94A3B8 30%,#F8FAFC 52%,#64748B 76%,#F8FAFC);box-shadow:inset 0 0 0 3px #0B0D10}
.fx-mca__field{position:absolute;left:50%;top:34px;width:70px;height:70px;transform:translate(-50%,-50%);border-radius:50%;
  border:1.5px solid rgba(56,189,248,.55);opacity:0;animation:none}
.fx-mca__field.f2{width:100px;height:100px;border-color:rgba(198,255,61,.34)}
.fx-mca.is-on .fx-mca__field.f1{animation:fx-mca-ping 2.4s ease-out infinite}
.fx-mca.is-on .fx-mca__field.f2{animation:fx-mca-ping 2.4s ease-out .7s infinite}
.fx-mca.is-off .fx-mca__magnet{opacity:.55}
.fx-mca.is-off .fx-mca__plate{box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 8px 16px rgba(0,0,0,.5)}
.fx-mca.is-snap .fx-mca__eye{animation:fx-mca-spin .6s cubic-bezier(.2,1.2,.3,1)}

.fx-mca__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:4;pointer-events:none}
.fx-mca__cord line{stroke:#C6FF3D;stroke-width:2.2px;stroke-linecap:round}
.fx-mca__cord circle{fill:#C6FF3D}

.fx-mca__shadow{position:absolute;left:0;top:0;width:var(--fx-mca-tile);height:var(--fx-mca-tile);border-radius:30%;background:#000;filter:blur(13px);opacity:.38;pointer-events:none;z-index:1;will-change:transform,opacity}
.fx-mca__rig{position:absolute;left:0;top:0;width:var(--fx-mca-tile);height:var(--fx-mca-tile);z-index:6;pointer-events:none;will-change:transform}
.fx-mca__tile{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;
  background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.32),transparent 42%),linear-gradient(156deg,#2A3442 0%,#141A22 48%,#07090C 100%);
  border:1px solid rgba(255,255,255,.26);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.42),inset 0 -9px 16px rgba(0,0,0,.6),0 20px 30px rgba(0,0,0,.5);
  transition:box-shadow .3s,filter .3s}
.fx-mca__tile::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.13)}
.fx-mca__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 26% #0B0D10,0 2px 5px rgba(0,0,0,.55)}
.fx-mca__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.55),rgba(255,255,255,.08) 44%,transparent 70%);mix-blend-mode:screen;transition:opacity .3s}
.fx-mca__mark{position:absolute;inset:22%;width:56%;height:56%;z-index:1}
.fx-mca.is-hover .fx-mca__gloss{opacity:1}
.fx-mca.is-hover .fx-mca__tile{filter:brightness(1.14);box-shadow:inset 0 2px 1px rgba(255,255,255,.55),inset 0 -9px 16px rgba(0,0,0,.6),0 22px 34px rgba(0,0,0,.52),0 0 0 3px rgba(56,189,248,.5)}

.fx-mca__grab{position:absolute;left:0;top:0;z-index:8;width:120px;height:120px;padding:0;border:0;border-radius:34%;
  background:transparent;cursor:grab;touch-action:none;outline:none;transition:box-shadow .25s,background .25s}
.fx-mca__grab:hover{background:radial-gradient(closest-side,rgba(56,189,248,.15),transparent 72%);box-shadow:inset 0 0 0 2px rgba(56,189,248,.55),inset 0 0 0 7px rgba(56,189,248,.1)}
.fx-mca__grab:active{cursor:grabbing}
.fx-mca__grab:focus-visible{box-shadow:0 0 0 3px #38BDF8,0 0 0 5px #0B0E13}

.fx-mca__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-mca__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#8B94A6}
.fx-mca__state i{width:5px;height:5px;border-radius:50%;background:#38BDF8;box-shadow:0 0 9px #38BDF8}
.fx-mca__actions{display:flex;align-items:center;gap:6px}
.fx-mca__btn{appearance:none;border:1px solid #38BDF8;background:#38BDF8;color:#06131F;cursor:pointer;padding:7px 12px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.05em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,box-shadow .25s}
.fx-mca__btn:hover{transform:translateY(-2px);background:#F8FAFC;border-color:#F8FAFC;box-shadow:0 8px 18px rgba(56,189,248,.26)}
.fx-mca__btn:active{transform:scale(.95)}
.fx-mca__btn:focus-visible{outline:2px solid #C6FF3D;outline-offset:2px}
.fx-mca__btn--ghost{background:transparent;border-color:rgba(248,250,252,.3);color:#D5DBE6}
.fx-mca__btn--ghost:hover{background:#F8FAFC;color:#0B0E13;border-color:#F8FAFC}
.fx-mca__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@keyframes fx-mca-ping{0%{opacity:.7;transform:translate(-50%,-50%) scale(.5)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.5)}}
@keyframes fx-mca-spin{0%{transform:translate(-50%,-50%) rotate(0)}100%{transform:translate(-50%,-50%) rotate(360deg)}}
@container (max-width:400px){
  .fx-mca__word{font-size:clamp(34px,13cqw,54px)}
  .fx-mca__read{display:none}
  .fx-mca__rail{top:46px;width:84%}
  .fx-mca__bottom{bottom:24px}
  .fx-mca__btn{padding:6px 9px;font-size:7.5px}
  .fx-mca__top{left:11px;right:11px;top:11px}
  .fx-mca__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-mca__tile,.fx-mca__gloss,.fx-mca__grab,.fx-mca__btn,.fx-mca__magnet{transition:none !important}
  .fx-mca.is-on .fx-mca__field{animation:none;opacity:.35}
  .fx-mca.is-snap .fx-mca__eye{animation:none}
}
`;

const twHtml = `
<div class="fx-mca__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-mca__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <span class="fx-mca__word pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 font-bold" aria-hidden="true">POLARITY</span>

  <div class="fx-mca__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-mca__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>MAGNETIC ANCHOR · 06</span>
    <span class="fx-mca__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">ANCHOR <b data-offset>0px</b> · θ <b data-angle>0°</b></span>
  </div>

  <div class="fx-mca__rail absolute left-1/2 top-[58px] z-[3] flex h-[18px] w-[74%] -translate-x-1/2 items-center justify-between rounded-[9px] px-1.5" data-rail aria-hidden="true">
    <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  </div>

  <div class="fx-mca__magnet pointer-events-none absolute left-0 top-0 z-[5]" data-magnet-plate aria-hidden="true">
    <span class="fx-mca__plate absolute left-1/2 top-[34px] h-[30px] w-[46px] -translate-x-1/2 -translate-y-1/2 rounded-[10px]"></span>
    <span class="fx-mca__field f1 absolute left-1/2 top-[34px] size-[70px] -translate-x-1/2 -translate-y-1/2 rounded-full"></span>
    <span class="fx-mca__field f2 absolute left-1/2 top-[34px] size-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full"></span>
    <span class="fx-mca__eye absolute left-1/2 top-[34px] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full"></span>
  </div>

  <svg class="fx-mca__cord pointer-events-none absolute inset-0 z-[4] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="80" x2="330" y2="240"></line>
    <circle data-cord-dot cx="330" cy="240" r="3.4"></circle>
  </svg>

  <span class="fx-mca__shadow pointer-events-none absolute left-0 top-0 z-[1] rounded-[30%]" data-shadow aria-hidden="true"></span>

  <div class="fx-mca__rig pointer-events-none absolute left-0 top-0 z-[6]" data-rig aria-hidden="true">
    <div class="fx-mca__tile absolute inset-0 rounded-[29%]" data-tile>
      <span class="fx-mca__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
      <span class="fx-mca__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
      <svg class="fx-mca__mark absolute inset-[22%] z-[1] size-[56%]" viewBox="0 0 100 100" fill="none">
        <path d="M28 30v22a22 22 0 0 0 44 0V30" stroke="#C6FF3D" stroke-width="9" stroke-linecap="round"></path>
        <path d="M28 43h16M56 43h16" stroke="#F8FAFC" stroke-width="9" stroke-linecap="round"></path>
      </svg>
    </div>
  </div>

  <button class="fx-mca__grab absolute left-0 top-0 z-[8] cursor-grab touch-none rounded-[34%] border-0 bg-transparent p-0 outline-none" type="button" data-grab aria-label="Drag the medallion, or use the arrow keys to move the magnetic anchor."></button>

  <div class="fx-mca__bottom absolute inset-x-3.5 bottom-6 z-[9] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-mca__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>TRACKING</span></div>
    <div class="fx-mca__actions flex items-center gap-1.5">
      <button class="fx-mca__btn cursor-pointer rounded-full border border-[#38BDF8] bg-[#38BDF8] px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#06131F]" type="button" data-magnet aria-pressed="true">Magnet · on</button>
      <button class="fx-mca__btn fx-mca__btn--ghost cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-center>Centre</button>
    </div>
  </div>
  <p class="fx-mca__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">ANCHOR PULL ±26% OF STAGE · BASE ACCELERATION FORCES THE SWING</p>
</div>
`;

const twCss = css;

function setup(root) {
  const rail = root.querySelector('[data-rail]');
  const plate = root.querySelector('[data-magnet-plate]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const shadow = root.querySelector('[data-shadow]');
  const rig = root.querySelector('[data-rig]');
  const tile = root.querySelector('[data-tile]');
  const grab = root.querySelector('[data-grab]');
  const offsetEl = root.querySelector('[data-offset]');
  const angleEl = root.querySelector('[data-angle]');
  const stateEl = root.querySelector('[data-state]');
  const magnetBtn = root.querySelector('[data-magnet]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, railY = 76, L = 200, tileSize = 98, span = 120;
  let targetX = 0, anchorX = 0, prevAnchorX = 0, anchorVel = 0;
  let rest = 0, disp = 0, vel = 0, clock = 0;
  let magnet = true, raf = 0, last = 0, alive = true, dragging = false, dragTheta = 0;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    railY = W < 420 ? 58 : 76;
    span = Math.min(W * 0.28, 170);
    tileSize = Math.max(76, Math.min(W * 0.155, 128));
    L = Math.max(96, H * 0.6 - railY);
    root.style.setProperty('--fx-mca-tile', tileSize.toFixed(1) + 'px');
    root.style.setProperty('--fx-mca-rail', railY.toFixed(0) + 'px');
    if (rail) rail.style.top = railY + 'px';
    render();
  }

  function limit() {
    const room = Math.max(0.08, (W / 2 - tileSize * 0.68 - 6 - Math.abs(anchorX)) / L);
    return Math.min(1.1, Math.asin(Math.min(0.92, room)));
  }

  function render() {
    const ax = W / 2 + anchorX;
    const lim = limit();
    const theta = Math.max(-lim, Math.min(lim, rest + disp));
    const s = Math.sin(theta), c = Math.cos(theta);
    const cx = ax + s * L, cy = railY + c * L, half = tileSize / 2;
    const px = cx - s * tileSize * 0.56, py = cy - c * tileSize * 0.56;
    line.setAttribute('x1', ax.toFixed(1)); line.setAttribute('y1', railY.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    plate.style.transform = 'translate3d(' + (ax - 32).toFixed(1) + 'px,' + (railY - 34).toFixed(1) + 'px,0)';
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(' + (9 + Math.max(-5, Math.min(5, vel * 1.3))).toFixed(2) + 'deg) rotateY(' + Math.max(-26, Math.min(26, -theta * 30 + vel * 2.2)).toFixed(2) + 'deg)';
    shadow.style.transform = 'translate3d(' + (cx - tileSize * 0.42).toFixed(1) + 'px,' + (H * 0.82).toFixed(1) + 'px,0) rotate(' + theta.toFixed(3) + 'rad) scaleX(' + (1 - Math.min(0.3, Math.abs(s) * 0.26)).toFixed(3) + ') scaleY(' + (0.26 - Math.min(0.08, Math.abs(s) * 0.06)).toFixed(3) + ')';
    shadow.style.opacity = (0.38 - Math.min(0.15, Math.abs(s) * 0.16)).toFixed(3);
    grab.style.transform = 'translate3d(' + (cx - tileSize * 0.78).toFixed(1) + 'px,' + (cy - tileSize * 0.78).toFixed(1) + 'px,0)';
    grab.style.width = (tileSize * 1.56).toFixed(1) + 'px'; grab.style.height = (tileSize * 1.56).toFixed(1) + 'px';
    offsetEl.textContent = (anchorX >= 0 ? '+' : '−') + Math.abs(Math.round(anchorX)) + 'px';
    angleEl.textContent = (theta >= 0 ? '+' : '−') + Math.abs(Math.round(theta * 180 / Math.PI)) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    const ease = reduce ? 1 : Math.min(1, dt * 11);
    anchorX += (targetX - anchorX) * ease;
    const av = (anchorX - prevAnchorX) / dt;
    const acc = (av - anchorVel) / dt;
    anchorVel = av;
    prevAnchorX = anchorX;
    rest = 0.2 * Math.sin((clock * 2 * Math.PI) / 4.2);
    if (dragging) {
      disp = dragTheta - rest;
      vel = 0;
    } else if (!reduce) {
      const force = Math.max(-6, Math.min(6, acc / Math.max(40, L)));
      vel += (-6.8 * disp - 1.05 * vel - force * 1.3 * Math.cos(rest)) * dt;
      disp += vel * dt;
      disp = Math.max(-1.0, Math.min(1.0, disp));
    } else {
      disp = 0;
    }
    render();
    if (!reduce) raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function setTarget(x, fromPointer) {
    if (!magnet && fromPointer) return;
    targetX = Math.max(-span, Math.min(span, x));
    if (!reduce) stateEl.textContent = Math.abs(targetX) > 2 ? 'SLIDING' : 'TRACKING';
    start();
  }

  function onMove(e) {
    const r = root.getBoundingClientRect();
    if (reduce) {
      targetX = Math.max(-span, Math.min(span, e.clientX - r.left - W / 2));
      anchorX = targetX;
      render();
      return;
    }
    setTarget(e.clientX - r.left - W / 2, true);
  }
  function onLeave() {
    if (!magnet) return;
    targetX = 0;
    start();
  }

  function localAngle(e) {
    const r = root.getBoundingClientRect();
    return Math.atan2(e.clientX - r.left - (W / 2 + anchorX), e.clientY - r.top - railY);
  }
  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    dragging = true;
    dragTheta = Math.max(-limit(), Math.min(limit(), rest + disp));
    if (grab.setPointerCapture) { try { grab.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
    root.classList.add('is-grabbing');
    stateEl.textContent = 'HOLDING';
  }
  function onDragMove(e) {
    if (!dragging) return;
    dragTheta = Math.max(-limit(), Math.min(limit(), localAngle(e)));
    render();
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    disp = dragTheta - rest;
    vel = 0;
    root.classList.remove('is-grabbing');
    stateEl.textContent = 'TRACKING';
    if (!reduce) start();
  }

  function onKey(e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const step = 34 * (e.key === 'ArrowLeft' ? -1 : 1);
    const base = targetX + step;
    targetX = Math.max(-span, Math.min(span, base));
    if (reduce) { anchorX = targetX; render(); } else { magnet = true; syncMagnet(); start(); }
  }

  function syncMagnet() {
    magnetBtn.setAttribute('aria-pressed', magnet ? 'true' : 'false');
    magnetBtn.textContent = magnet ? 'Magnet · on' : 'Magnet · off';
    root.classList.toggle('is-on', magnet);
    root.classList.toggle('is-off', !magnet);
  }

  function toggleMagnet() {
    magnet = !magnet;
    syncMagnet();
    if (!magnet) { targetX = 0; stateEl.textContent = 'LOCKED'; }
    else stateEl.textContent = 'TRACKING';
    if (reduce) { anchorX = targetX; render(); } else start();
  }

  function center() {
    targetX = 0; anchorX = 0; prevAnchorX = 0; anchorVel = 0;
    disp = 0; vel = 0; rest = 0;
    stateEl.textContent = magnet ? 'TRACKING' : 'LOCKED';
    root.classList.remove('is-snap'); void root.offsetWidth; root.classList.add('is-snap');
    render();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  grab.addEventListener('pointerdown', onDown);
  grab.addEventListener('pointermove', onDragMove);
  grab.addEventListener('pointerup', onUp);
  grab.addEventListener('pointercancel', onUp);
  grab.addEventListener('keydown', onKey);
  grab.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  grab.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  magnetBtn.addEventListener('click', toggleMagnet);
  root.querySelector('[data-center]').addEventListener('click', center);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  syncMagnet();
  measure();
  if (!reduce) start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    grab.removeEventListener('pointerdown', onDown);
    grab.removeEventListener('pointermove', onDragMove);
    grab.removeEventListener('pointerup', onUp);
    grab.removeEventListener('pointercancel', onUp);
    grab.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-mca',
  componentName: 'MagneticCordAnchor'
});

export const mount = component.mount;
export const code = component.code;
export default component;

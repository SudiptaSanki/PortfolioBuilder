import { define } from '../_kit.js';

/* 16 — Flippable brass tag
   A brushed-brass tag hangs on a short cord. Hover tilts it a few degrees as
   if you were peeking at the back; click or press Enter and it spins a full
   180° on a spring to reveal the stamped reverse — serial number, laurel and
   an embossed seal. Click again to flip it back. */

export const meta = {
  slug: 'flippable-brass-tag',
  name: 'Flippable brass tag',
  group: '3D Glossy Medallions & Tactile Tags',
  blurb: 'A brushed-brass tag on a short cord. Hover peeks at the reverse with a small tilt, click flips it a full 180° on a spring, and the back reveals a stamped serial number and seal. The cord sways as it turns.',
  hint: 'hover to peek · click to flip 180° · arrow keys tilt'
};

const html = `
<div class="fx-fbt__inner" data-root>
  <div class="fx-fbt__bg" aria-hidden="true"></div>
  <div class="fx-fbt__halo" aria-hidden="true"></div>

  <div class="fx-fbt__top">
    <span class="fx-fbt__tag"><i aria-hidden="true"></i>BRASS TAG · 16</span>
    <span class="fx-fbt__read">SIDE <b data-side>A</b> · FLIPS <b data-flips>0</b> · <b data-angle>0°</b></span>
  </div>

  <div class="fx-fbt__anchor" aria-hidden="true"></div>
  <svg class="fx-fbt__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="24" x2="330" y2="120"></line>
    <circle data-cord-dot cx="330" cy="120" r="3.2"></circle>
  </svg>

  <div class="fx-fbt__stage" data-stage>
    <div class="fx-fbt__swing" data-swing>
      <button class="fx-fbt__tag-btn" type="button" data-flip aria-label="Flip the brass tag to its other side.">
        <span class="fx-fbt__flipper" data-flipper>
          <span class="fx-fbt__side fx-fbt__side--front" data-face="front">
            <span class="fx-fbt__brushed" aria-hidden="true"></span>
            <span class="fx-fbt__spec" aria-hidden="true"></span>
            <span class="fx-fbt__hole" aria-hidden="true"></span>
            <span class="fx-fbt__brand">SWERVE</span>
            <span class="fx-fbt__small">KEEP SWINGING</span>
            <span class="fx-fbt__star" aria-hidden="true">✦</span>
            <span class="fx-fbt__est">EST. 2026</span>
          </span>
          <span class="fx-fbt__side fx-fbt__side--back" data-face="back">
            <span class="fx-fbt__brushed" aria-hidden="true"></span>
            <span class="fx-fbt__spec" aria-hidden="true"></span>
            <span class="fx-fbt__hole" aria-hidden="true"></span>
            <span class="fx-fbt__serial">NO. 024</span>
            <span class="fx-fbt__laurel" aria-hidden="true">
              <svg viewBox="0 0 100 40" fill="none">
                <path d="M8 30c12-2 20-10 24-22M92 30c-12-2-20-10-24-22" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path>
                <path d="M14 22c4 1 7 0 9-3M21 14c3 2 6 2 8 0M86 22c-4 1-7 0-9-3M79 14c-3 2-6 2-8 0" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"></path>
              </svg>
            </span>
            <span class="fx-fbt__seal">S</span>
            <span class="fx-fbt__small fx-fbt__small--back">PENDULUM EDITION</span>
          </span>
        </span>
      </button>
    </div>
  </div>

  <div class="fx-fbt__bottom">
    <div class="fx-fbt__state"><i aria-hidden="true"></i><span data-state>SIDE A</span></div>
    <div class="fx-fbt__actions">
      <button class="fx-fbt__btn" type="button" data-flip-btn>Flip 180° ↻</button>
      <button class="fx-fbt__btn fx-fbt__btn--ghost" type="button" data-wobble>Wobble</button>
    </div>
  </div>
  <p class="fx-fbt__hint">ROTATE Y 0° ↔ 180° ON A SPRING · BACKFACE HIDDEN · BRUSHED BRASS CONIC</p>
</div>
`;

const css = `
.fx-fbt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-fbt,.fx-fbt *,.fx-fbt *::before,.fx-fbt *::after{box-sizing:border-box}
.fx-fbt__inner{position:absolute;inset:0;overflow:hidden}
.fx-fbt__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(66% 62% at 50% 50%,rgba(201,154,46,.22),transparent 62%),radial-gradient(44% 40% at 12% 12%,rgba(56,189,248,.1),transparent 64%),linear-gradient(180deg,#14120D 0%,#08090C 100%)}
.fx-fbt__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:radial-gradient(rgba(248,250,252,.12) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(70% 70% at 50% 52%,#000,transparent 84%);-webkit-mask-image:radial-gradient(70% 70% at 50% 52%,#000,transparent 84%)}
.fx-fbt__halo{position:absolute;left:50%;top:50%;width:380px;height:380px;margin:-190px 0 0 -190px;border-radius:50%;pointer-events:none;filter:blur(46px);
  background:radial-gradient(closest-side,rgba(247,227,161,.3),rgba(201,154,46,.14) 52%,transparent 76%)}

.fx-fbt__top{position:absolute;left:16px;right:16px;top:14px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-fbt__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#F7E3A1;
  border:1px solid rgba(247,227,161,.34);background:rgba(15,12,5,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-fbt__tag i{width:5px;height:5px;border-radius:50%;background:#F7E3A1;box-shadow:0 0 9px #F7E3A1}
.fx-fbt__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#B7A77F;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-fbt__read b{color:#F7E3A1}

.fx-fbt__anchor{position:absolute;left:50%;top:24px;width:14px;height:14px;margin-left:-7px;border-radius:50%;z-index:4;
  background:conic-gradient(from 200deg,#F8FAFC,#7C8798 30%,#F8FAFC 52%,#4B5563 76%,#F8FAFC);box-shadow:inset 0 0 0 3px #0C0F14,0 2px 5px rgba(0,0,0,.6)}
.fx-fbt__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:3;pointer-events:none}
.fx-fbt__cord line{stroke:#D9B95C;stroke-width:2.2px;stroke-linecap:round}
.fx-fbt__cord circle{fill:#D9B95C}

.fx-fbt__stage{position:absolute;left:0;right:0;top:48px;bottom:62px;z-index:6;display:grid;place-items:center;perspective:1000px}
.fx-fbt__swing{position:relative;transform-origin:50% -100%;will-change:transform}
.fx-fbt__tag-btn{position:relative;display:block;width:clamp(120px,30cqw,176px);height:clamp(158px,39cqw,226px);padding:0;border:0;background:transparent;cursor:pointer;outline:none;
  transform-style:preserve-3d;perspective:900px;touch-action:manipulation}
.fx-fbt__flipper{position:absolute;inset:0;display:block;transform-style:preserve-3d;will-change:transform}
.fx-fbt__side{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border-radius:22px;overflow:hidden;
  backface-visibility:hidden;-webkit-backface-visibility:hidden;color:#2A1C04;
  background:
    radial-gradient(120% 80% at 24% 12%,rgba(255,255,255,.75),rgba(255,255,255,0) 44%),
    conic-gradient(from 215deg,#F7E3A1 0deg,#D9B95C 54deg,#B88A22 104deg,#F3D98B 162deg,#A97A18 214deg,#F7E3A1 282deg,#C99A2E 328deg,#F7E3A1 360deg);
  border:1px solid rgba(255,246,205,.78);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.85),inset 0 -10px 18px rgba(74,46,4,.48),0 22px 36px rgba(0,0,0,.52)}
.fx-fbt__side--back{transform:rotateY(180deg);border-radius:22px 22px 44px 44px}
.fx-fbt__brushed{position:absolute;inset:0;pointer-events:none;opacity:.34;
  background:repeating-linear-gradient(96deg,rgba(255,255,255,.36) 0 1px,transparent 1px 4px)}
.fx-fbt__side::before{content:"";position:absolute;inset:8px;border-radius:16px;border:1.5px solid rgba(74,46,4,.4);pointer-events:none;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.44)}
.fx-fbt__side--back::before{border-radius:16px 16px 36px 36px}
.fx-fbt__spec{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(58% 42% at var(--sx,30%) var(--sy,20%),rgba(255,255,255,.86),rgba(255,255,255,.18) 44%,transparent 72%);mix-blend-mode:screen;opacity:.9}
.fx-fbt__hole{position:absolute;left:50%;top:13px;width:16px;height:16px;border-radius:50%;transform:translateX(-50%);z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 4.5px #0B0D10,0 1px 2px rgba(0,0,0,.55)}
.fx-fbt__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:clamp(14px,3.6cqw,20px);font-weight:700;letter-spacing:.16em;margin-top:12px;
  color:#2A1C04;text-shadow:0 1px 0 rgba(255,255,255,.55),0 -1px 0 rgba(74,46,4,.5)}
.fx-fbt__small{font-family:'Commit Mono',ui-monospace,monospace;font-size:clamp(6.5px,1.6cqw,8px);letter-spacing:.24em;color:rgba(42,28,4,.78)}
.fx-fbt__star{font-size:clamp(18px,4.6cqw,26px);line-height:1;color:#2A1C04;text-shadow:0 1px 0 rgba(255,255,255,.5)}
.fx-fbt__est{font-family:'Commit Mono',ui-monospace,monospace;font-size:clamp(6px,1.5cqw,7.5px);letter-spacing:.2em;color:rgba(42,28,4,.66)}
.fx-fbt__serial{font-family:'Commit Mono',ui-monospace,monospace;font-size:clamp(13px,3.4cqw,19px);font-weight:700;letter-spacing:.12em;margin-top:14px;
  padding:3px 10px;border:1.5px solid rgba(42,28,4,.6);border-radius:6px;color:#2A1C04;text-shadow:0 1px 0 rgba(255,255,255,.45)}
.fx-fbt__laurel{width:62%;color:rgba(42,28,4,.72)}
.fx-fbt__laurel svg{display:block;width:100%;height:auto}
.fx-fbt__seal{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;border:1.5px solid rgba(42,28,4,.66);
  font-weight:700;font-size:15px;color:#2A1C04;background:radial-gradient(circle at 34% 30%,rgba(255,255,255,.5),transparent 60%)}
.fx-fbt__small--back{margin-top:2px}
.fx-fbt.is-hover .fx-fbt__side{filter:brightness(1.08)}
.fx-fbt__tag-btn:focus-visible .fx-fbt__side{box-shadow:0 0 0 3px #38BDF8,0 0 0 7px rgba(56,189,248,.24),inset 0 2px 1px rgba(255,255,255,.85),0 22px 36px rgba(0,0,0,.5)}

.fx-fbt__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-fbt__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#B7A77F}
.fx-fbt__state i{width:5px;height:5px;border-radius:50%;background:#F7E3A1;box-shadow:0 0 9px #F7E3A1}
.fx-fbt__actions{display:flex;align-items:center;gap:6px}
.fx-fbt__btn{appearance:none;border:1px solid #F7E3A1;background:#F7E3A1;color:#2A1C04;cursor:pointer;padding:7px 12px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,box-shadow .25s}
.fx-fbt__btn:hover{transform:translateY(-2px);background:#FFFFFF;border-color:#FFFFFF;box-shadow:0 8px 18px rgba(247,227,161,.24)}
.fx-fbt__btn:active{transform:scale(.95)}
.fx-fbt__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-fbt__btn--ghost{background:transparent;border-color:rgba(247,227,161,.44);color:#F7E3A1}
.fx-fbt__btn--ghost:hover{background:#F7E3A1;color:#2A1C04}
.fx-fbt__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(183,167,127,.7);z-index:7;pointer-events:none}

@container (max-width:400px){
  .fx-fbt__read{display:none}
  .fx-fbt__stage{top:42px;bottom:64px}
  .fx-fbt__btn{padding:6px 9px;font-size:7.5px}
  .fx-fbt__bottom{bottom:24px}
  .fx-fbt__top{left:11px;right:11px;top:11px}
  .fx-fbt__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-fbt__side,.fx-fbt__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-fbt__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-fbt__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <div class="fx-fbt__halo pointer-events-none absolute left-1/2 top-1/2 size-[380px] -ml-[190px] -mt-[190px] rounded-full" aria-hidden="true"></div>

  <div class="fx-fbt__top pointer-events-none absolute inset-x-4 top-3.5 z-[9] flex items-center justify-between gap-2">
    <span class="fx-fbt__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>BRASS TAG · 16</span>
    <span class="fx-fbt__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">SIDE <b data-side>A</b> · FLIPS <b data-flips>0</b> · <b data-angle>0°</b></span>
  </div>

  <div class="fx-fbt__anchor absolute left-1/2 top-6 size-3.5 -ml-[7px] rounded-full" aria-hidden="true"></div>
  <svg class="fx-fbt__cord pointer-events-none absolute inset-0 z-[3] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="24" x2="330" y2="120"></line>
    <circle data-cord-dot cx="330" cy="120" r="3.2"></circle>
  </svg>

  <div class="fx-fbt__stage absolute inset-x-0 bottom-[62px] top-12 z-[6] grid place-items-center" data-stage>
    <div class="fx-fbt__swing relative" data-swing>
      <button class="fx-fbt__tag-btn relative block cursor-pointer touch-manipulation border-0 bg-transparent p-0 outline-none" type="button" data-flip aria-label="Flip the brass tag to its other side.">
        <span class="fx-fbt__flipper absolute inset-0 block" data-flipper>
          <span class="fx-fbt__side fx-fbt__side--front absolute inset-0 flex flex-col items-center justify-center gap-1 overflow-hidden rounded-[22px]" data-face="front">
            <span class="fx-fbt__brushed pointer-events-none absolute inset-0" aria-hidden="true"></span>
            <span class="fx-fbt__spec pointer-events-none absolute inset-0" aria-hidden="true"></span>
            <span class="fx-fbt__hole absolute left-1/2 top-[13px] z-[3] size-4 -translate-x-1/2 rounded-full" aria-hidden="true"></span>
            <span class="fx-fbt__brand mt-3 font-[Commit_Mono,ui-monospace,monospace] font-bold tracking-[0.16em]">SWERVE</span>
            <span class="fx-fbt__small font-[Commit_Mono,ui-monospace,monospace] tracking-[0.24em]">KEEP SWINGING</span>
            <span class="fx-fbt__star leading-none" aria-hidden="true">✦</span>
            <span class="fx-fbt__est font-[Commit_Mono,ui-monospace,monospace] tracking-[0.2em]">EST. 2026</span>
          </span>
          <span class="fx-fbt__side fx-fbt__side--back absolute inset-0 flex flex-col items-center justify-center gap-1 overflow-hidden" data-face="back">
            <span class="fx-fbt__brushed pointer-events-none absolute inset-0" aria-hidden="true"></span>
            <span class="fx-fbt__spec pointer-events-none absolute inset-0" aria-hidden="true"></span>
            <span class="fx-fbt__hole absolute left-1/2 top-[13px] z-[3] size-4 -translate-x-1/2 rounded-full" aria-hidden="true"></span>
            <span class="fx-fbt__serial mt-3.5 rounded-md border-[1.5px] px-2.5 py-0.5 font-[Commit_Mono,ui-monospace,monospace] font-bold tracking-[0.12em]">NO. 024</span>
            <span class="fx-fbt__laurel w-[62%]" aria-hidden="true">
              <svg class="block h-auto w-full" viewBox="0 0 100 40" fill="none">
                <path d="M8 30c12-2 20-10 24-22M92 30c-12-2-20-10-24-22" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path>
                <path d="M14 22c4 1 7 0 9-3M21 14c3 2 6 2 8 0M86 22c-4 1-7 0-9-3M79 14c-3 2-6 2-8 0" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"></path>
              </svg>
            </span>
            <span class="fx-fbt__seal grid size-[34px] place-items-center rounded-full border-[1.5px] font-bold">S</span>
            <span class="fx-fbt__small fx-fbt__small--back mt-0.5 font-[Commit_Mono,ui-monospace,monospace] tracking-[0.24em]">PENDULUM EDITION</span>
          </span>
        </span>
      </button>
    </div>
  </div>

  <div class="fx-fbt__bottom absolute inset-x-3.5 bottom-6 z-[9] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-fbt__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>SIDE A</span></div>
    <div class="fx-fbt__actions flex items-center gap-1.5">
      <button class="fx-fbt__btn cursor-pointer rounded-full border border-[#F7E3A1] bg-[#F7E3A1] px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#2A1C04]" type="button" data-flip-btn>Flip 180° ↻</button>
      <button class="fx-fbt__btn fx-fbt__btn--ghost cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-wobble>Wobble</button>
    </div>
  </div>
  <p class="fx-fbt__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">ROTATE Y 0° ↔ 180° ON A SPRING · BACKFACE HIDDEN · BRUSHED BRASS CONIC</p>
</div>
`;

const twCss = css;

function setup(root) {
  const svg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const swing = root.querySelector('[data-swing]');
  const tagBtn = root.querySelector('[data-flip]');
  const flipper = root.querySelector('[data-flipper]');
  const sideEl = root.querySelector('[data-side]');
  const flipsEl = root.querySelector('[data-flips]');
  const angleEl = root.querySelector('[data-angle]');
  const stateEl = root.querySelector('[data-state]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 24 }, tagW = 150, tagH = 200;
  let flipY = 0, flipTarget = 0, flipVel = 0, flips = 0;
  let tiltX = 0, tiltY = 0, tiltXT = 0, tiltYT = 0;
  let ang = 0, angTarget = 0, angVel = 0, clock = 0;
  let raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    const tr = tagBtn.getBoundingClientRect();
    tagW = Math.max(120, tr.width); tagH = Math.max(150, tr.height);
    K = { x: W / 2, y: 24 };
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    render();
  }

  function render() {
    const tr = tagBtn.getBoundingClientRect();
    const rr = root.getBoundingClientRect();
    const cx0 = tr.left - rr.left + tr.width / 2;
    const cy0 = tr.top - rr.top + tr.height / 2;
    const reach = Math.max(10, tr.height / 2 - 21);
    const px = cx0 + Math.sin(ang) * reach;
    const py = cy0 - Math.cos(ang) * reach;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', (K.y + 8).toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    swing.style.transform = 'rotate(' + ang.toFixed(4) + 'rad)';
    flipper.style.transform = 'rotateX(' + tiltX.toFixed(2) + 'deg) rotateY(' + (flipY + tiltY).toFixed(2) + 'deg)';
    const shown = ((Math.round(flipY / 180) % 2) + 2) % 2;
    sideEl.textContent = shown === 0 ? 'A' : 'B';
    stateEl.textContent = shown === 0 ? 'SIDE A' : 'SIDE B';
    const deg = ((Math.round(flipY) % 360) + 360) % 360;
    angleEl.textContent = (deg > 180 ? 360 - deg : deg) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    flipVel += ((flipTarget - flipY) * 90 - flipVel * 10.5) * dt;
    flipY += flipVel * dt;
    tiltX += (tiltXT - tiltX) * Math.min(1, dt * 9);
    tiltY += (tiltYT - tiltY) * Math.min(1, dt * 9);
    const idle = 0.045 * Math.sin(clock * 1.4);
    angTarget = idle + tiltY * 0.004;
    angVel += ((angTarget - ang) * 38 - angVel * 7) * dt;
    ang += angVel * dt;
    render();
    if (Math.abs(flipTarget - flipY) < 0.06 && Math.abs(flipVel) < 0.1 && Math.abs(tiltXT - tiltX) < 0.02 && Math.abs(tiltYT - tiltY) < 0.02 && Math.abs(angTarget - ang) < 0.002) {
      flipY = flipTarget; flipVel = 0; tiltX = tiltXT; tiltY = tiltYT; ang = angTarget;
      render();
      return;
    }
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function flip() {
    const forward = flipTarget < 90;
    flipTarget = forward ? 180 : 0;
    flips += 1;
    flipsEl.textContent = String(flips);
    stateEl.textContent = forward ? 'FLIPPING' : 'FLIPPING BACK';
    angVel += forward ? 0.7 : -0.7;
    if (reduce) { flipY = flipTarget; render(); return; }
    start();
  }

  function onMove(e) {
    const r = tagBtn.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    const py = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(1, r.height)));
    tiltYT = (px - 0.5) * 26;
    tiltXT = (py - 0.5) * -18;
    flipper.style.setProperty('--sx', (px * 100).toFixed(1) + '%');
    flipper.style.setProperty('--sy', (py * 100).toFixed(1) + '%');
    if (reduce) { tiltX = tiltXT; tiltY = tiltYT; render(); return; }
    start();
  }
  function onLeave() {
    tiltXT = 0; tiltYT = 0;
    if (reduce) { tiltX = 0; tiltY = 0; render(); } else start();
  }

  function wobble() {
    if (reduce) { ang = 0.2; render(); return; }
    angVel = 3.2; flipVel += 1.4;
    start();
  }

  tagBtn.addEventListener('click', flip);
  tagBtn.addEventListener('pointermove', onMove);
  tagBtn.addEventListener('pointerleave', onLeave);
  tagBtn.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  tagBtn.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  tagBtn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      tiltYT = Math.max(-16, Math.min(16, tiltYT + (e.key === 'ArrowRight' ? 6 : -6)));
      if (reduce) { tiltY = tiltYT; render(); } else start();
    }
  });
  root.querySelector('[data-flip-btn]').addEventListener('click', flip);
  root.querySelector('[data-wobble]').addEventListener('click', wobble);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  if (!reduce) start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fbt',
  componentName: 'FlippableBrassTag'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 05 — Gravity-drop logo reveal
   A logo tile drops from the top anchor on a paying-out cord. The wordmark
   reveals bottom-up in step with the fall, the tile lands with a specular
   flash and rebounds into a damped pendulum sway. Replay drops it again;
   grab it afterwards to keep swinging. */

export const meta = {
  slug: 'gravity-drop-logo-reveal',
  name: 'Gravity-drop logo reveal',
  group: 'Pendulum & Physics Tiles',
  blurb: 'A logo tile free-falls from the top anchor on a paying-out cord while the wordmark wipes in bottom-up. It lands with a specular flash, rebounds with restitution and settles into a damped pendulum sway.',
  hint: 'replay the drop · drag the tile afterwards · arrow keys kick'
};

const html = `
<div class="fx-gdl__inner" data-root>
  <div class="fx-gdl__bg" aria-hidden="true"></div>
  <div class="fx-gdl__flashes" data-flash aria-hidden="true"></div>

  <div class="fx-gdl__top">
    <span class="fx-gdl__tag"><i aria-hidden="true"></i>GRAVITY DROP · 05</span>
    <span class="fx-gdl__read">DROP <b data-progress>0%</b> · DROPS <b data-drops>0</b></span>
  </div>

  <div class="fx-gdl__mark-wrap" aria-hidden="true">
    <span class="fx-gdl__kicker">EST. 2026 · DESIGN ENGINEERING</span>
    <span class="fx-gdl__word" data-word>SWERVE</span>
    <span class="fx-gdl__sub" data-sub>STUDIO — PENDULUM EDITION</span>
  </div>

  <div class="fx-gdl__anchor" aria-hidden="true"><span></span></div>

  <svg class="fx-gdl__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="8" x2="330" y2="120"></line>
  </svg>

  <span class="fx-gdl__shadow" data-shadow aria-hidden="true"></span>

  <div class="fx-gdl__rig" data-rig aria-hidden="true">
    <div class="fx-gdl__tile" data-tile>
      <span class="fx-gdl__grommet"></span>
      <span class="fx-gdl__gloss"></span>
      <span class="fx-gdl__letter">S</span>
    </div>
  </div>

  <button class="fx-gdl__grab" type="button" data-grab aria-label="Grab the fallen logo tile to swing it. Arrow keys kick it."></button>

  <div class="fx-gdl__bottom">
    <div class="fx-gdl__state"><i aria-hidden="true"></i><span data-state>READY</span></div>
    <div class="fx-gdl__actions">
      <button class="fx-gdl__btn" type="button" data-replay>Replay drop ↻</button>
    </div>
  </div>
  <p class="fx-gdl__hint">g = 2600 px/s² · RESTITUTION 0.34 · WORDMARK WIPES WITH FALL</p>
</div>
`;

const css = `
.fx-gdl{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#08090C;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-gdl,.fx-gdl *,.fx-gdl *::before,.fx-gdl *::after{box-sizing:border-box}
.fx-gdl__inner{position:absolute;inset:0;overflow:hidden}
.fx-gdl__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 62% at 50% 58%,rgba(198,255,61,.16),transparent 62%),radial-gradient(60% 50% at 12% 12%,rgba(56,189,248,.12),transparent 64%),linear-gradient(180deg,#10131A 0%,#08090C 100%)}
.fx-gdl__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:linear-gradient(rgba(248,250,252,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(248,250,252,.045) 1px,transparent 1px);
  background-size:30px 30px;mask-image:radial-gradient(72% 72% at 50% 54%,#000,transparent 84%);-webkit-mask-image:radial-gradient(72% 72% at 50% 54%,#000,transparent 84%)}
.fx-gdl__flashes{position:absolute;inset:0;pointer-events:none;z-index:5;opacity:0;background:radial-gradient(60% 42% at 50% 62%,rgba(255,255,255,.6),rgba(198,255,61,.24) 42%,transparent 72%)}
.fx-gdl.is-landed .fx-gdl__flashes{animation:fx-gdl-flash .62s ease-out}

.fx-gdl__top{position:absolute;left:16px;right:16px;top:14px;z-index:7;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-gdl__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-gdl__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-gdl__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-gdl__read b{color:#C6FF3D;font-weight:700}

.fx-gdl__mark-wrap{position:absolute;left:0;right:0;top:47%;z-index:2;display:grid;justify-items:center;gap:6px;text-align:center;pointer-events:none;transform:translateY(-50%)}
.fx-gdl__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.26em;color:rgba(248,250,252,.5)}
.fx-gdl__word{display:block;font-size:clamp(52px,15.4cqw,116px);font-weight:700;letter-spacing:-.065em;line-height:.86;color:#F8FAFC;
  clip-path:inset(0 0 100% 0);transition:clip-path .08s linear}
.fx-gdl__word em{font-style:normal;color:#C6FF3D}
.fx-gdl.is-revealed .fx-gdl__word{clip-path:inset(0 0 0 0)}
.fx-gdl__sub{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.2em;color:#C6FF3D;opacity:0;transform:translateY(8px);transition:opacity .5s .1s,transform .5s .1s}
.fx-gdl.is-revealed .fx-gdl__sub{opacity:1;transform:none}

.fx-gdl__anchor{position:absolute;left:50%;top:0;z-index:4;width:34px;height:14px;transform:translateX(-50%);border-radius:0 0 10px 10px;
  background:linear-gradient(180deg,#5B6472,#232830 60%,#0E1116);box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 5px 10px rgba(0,0,0,.5)}
.fx-gdl__anchor span{position:absolute;left:50%;top:100%;width:11px;height:11px;border-radius:50%;transform:translate(-50%,-34%);
  background:conic-gradient(from 200deg,#F8FAFC,#7C8798 30%,#F8FAFC 52%,#4B5563 76%,#F8FAFC);box-shadow:inset 0 0 0 3px #0C0F14}

.fx-gdl__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:3;pointer-events:none}
.fx-gdl__cord line{stroke:#C6FF3D;stroke-width:2.2px;stroke-linecap:round}

.fx-gdl__shadow{position:absolute;left:0;top:0;width:var(--fx-gdl-tile);height:var(--fx-gdl-tile);border-radius:30%;background:#000;filter:blur(13px);opacity:.34;pointer-events:none;z-index:1;will-change:transform,opacity}
.fx-gdl__rig{position:absolute;left:0;top:0;width:var(--fx-gdl-tile);height:var(--fx-gdl-tile);z-index:6;pointer-events:none;will-change:transform}
.fx-gdl__tile{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;display:grid;place-items:center;
  background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.34),transparent 42%),linear-gradient(156deg,#3B4A18 0%,#1B2309 46%,#080B02 100%);
  border:1px solid rgba(255,255,255,.28);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.44),inset 0 -9px 16px rgba(0,0,0,.62),0 20px 30px rgba(0,0,0,.48);
  transition:box-shadow .3s,filter .3s}
.fx-gdl__tile::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.13)}
.fx-gdl__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 26% #0B0D10,0 2px 5px rgba(0,0,0,.55)}
.fx-gdl__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.6),rgba(255,255,255,.1) 44%,transparent 70%);mix-blend-mode:screen;transition:opacity .3s}
.fx-gdl__letter{font-size:calc(var(--fx-gdl-tile) * .46);font-weight:700;letter-spacing:-.06em;color:#C6FF3D;line-height:1;text-shadow:0 2px 4px rgba(0,0,0,.5);z-index:1}
.fx-gdl.is-hover .fx-gdl__gloss{opacity:1}
.fx-gdl.is-hover .fx-gdl__tile{filter:brightness(1.14);box-shadow:inset 0 2px 1px rgba(255,255,255,.55),inset 0 -9px 16px rgba(0,0,0,.62),0 22px 34px rgba(0,0,0,.52),0 0 0 3px rgba(198,255,61,.5)}
.fx-gdl.is-falling .fx-gdl__tile{box-shadow:inset 0 2px 1px rgba(255,255,255,.5),inset 0 -9px 16px rgba(0,0,0,.62),0 10px 18px rgba(0,0,0,.4),0 0 44px rgba(198,255,61,.45)}
.fx-gdl.is-falling .fx-gdl__cord line{stroke:#F8FAFC}

.fx-gdl__grab{position:absolute;left:0;top:0;z-index:8;width:120px;height:120px;padding:0;border:0;border-radius:34%;
  background:transparent;cursor:grab;touch-action:none;outline:none;transition:box-shadow .25s,background .25s}
.fx-gdl__grab:hover{background:radial-gradient(closest-side,rgba(198,255,61,.15),transparent 72%);box-shadow:inset 0 0 0 2px rgba(198,255,61,.52),inset 0 0 0 7px rgba(198,255,61,.1)}
.fx-gdl__grab:active{cursor:grabbing}
.fx-gdl__grab:focus-visible{box-shadow:0 0 0 3px #38BDF8,0 0 0 5px #0B0E13}

.fx-gdl__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px}
.fx-gdl__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#8B94A6}
.fx-gdl__state i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-gdl__btn{appearance:none;border:1px solid #C6FF3D;background:#C6FF3D;color:#0F1400;cursor:pointer;padding:8px 14px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.05em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,box-shadow .25s}
.fx-gdl__btn:hover{transform:translateY(-2px);background:#F8FAFC;box-shadow:0 8px 18px rgba(198,255,61,.26)}
.fx-gdl__btn:active{transform:scale(.95)}
.fx-gdl__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-gdl__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@keyframes fx-gdl-flash{0%{opacity:0}18%{opacity:1}100%{opacity:0}}
@container (max-width:400px){
  .fx-gdl__word{font-size:clamp(42px,14cqw,72px)}
  .fx-gdl__read{display:none}
  .fx-gdl__bottom{bottom:24px}
  .fx-gdl__btn{padding:7px 11px;font-size:7.5px}
  .fx-gdl__top{left:11px;right:11px;top:11px}
  .fx-gdl__tag{font-size:7px;padding:4px 7px}
  .fx-gdl__kicker,.fx-gdl__sub{font-size:6.5px;letter-spacing:.16em}
}
@media (prefers-reduced-motion: reduce){
  .fx-gdl__tile,.fx-gdl__gloss,.fx-gdl__grab,.fx-gdl__btn,.fx-gdl__word,.fx-gdl__sub{transition:none !important}
  .fx-gdl.is-landed .fx-gdl__flashes{animation:none}
}
`;

const twHtml = `
<div class="fx-gdl__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-gdl__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <div class="fx-gdl__flashes pointer-events-none absolute inset-0 z-[5]" data-flash aria-hidden="true"></div>

  <div class="fx-gdl__top pointer-events-none absolute inset-x-4 top-3.5 z-[7] flex items-center justify-between gap-2">
    <span class="fx-gdl__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>GRAVITY DROP · 05</span>
    <span class="fx-gdl__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">DROP <b data-progress>0%</b> · DROPS <b data-drops>0</b></span>
  </div>

  <div class="fx-gdl__mark-wrap pointer-events-none absolute inset-x-0 top-[47%] z-[2] grid -translate-y-1/2 justify-items-center gap-1.5 text-center" aria-hidden="true">
    <span class="fx-gdl__kicker font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.26em]">EST. 2026 · DESIGN ENGINEERING</span>
    <span class="fx-gdl__word block font-bold" data-word>SWERVE</span>
    <span class="fx-gdl__sub font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.2em]" data-sub>STUDIO — PENDULUM EDITION</span>
  </div>

  <div class="fx-gdl__anchor absolute left-1/2 top-0 z-[4] h-3.5 w-[34px] -translate-x-1/2" aria-hidden="true"><span class="absolute left-1/2 top-full size-3 -translate-x-1/2 rounded-full"></span></div>

  <svg class="fx-gdl__cord pointer-events-none absolute inset-0 z-[3] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="8" x2="330" y2="120"></line>
  </svg>

  <span class="fx-gdl__shadow pointer-events-none absolute left-0 top-0 z-[1] rounded-[30%]" data-shadow aria-hidden="true"></span>

  <div class="fx-gdl__rig pointer-events-none absolute left-0 top-0 z-[6]" data-rig aria-hidden="true">
    <div class="fx-gdl__tile absolute inset-0 grid place-items-center rounded-[29%]" data-tile>
      <span class="fx-gdl__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
      <span class="fx-gdl__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
      <span class="fx-gdl__letter relative z-[1] font-bold leading-none">S</span>
    </div>
  </div>

  <button class="fx-gdl__grab absolute left-0 top-0 z-[8] cursor-grab touch-none rounded-[34%] border-0 bg-transparent p-0 outline-none" type="button" data-grab aria-label="Grab the fallen logo tile to swing it. Arrow keys kick it."></button>

  <div class="fx-gdl__bottom absolute inset-x-3.5 bottom-6 z-[9] flex items-center justify-between gap-2">
    <div class="fx-gdl__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>READY</span></div>
    <div class="fx-gdl__actions flex items-center gap-1.5">
      <button class="fx-gdl__btn cursor-pointer rounded-full border border-[#C6FF3D] bg-[#C6FF3D] px-3.5 py-2 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#0F1400]" type="button" data-replay>Replay drop ↻</button>
    </div>
  </div>
  <p class="fx-gdl__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">g = 2600 px/s² · RESTITUTION 0.34 · WORDMARK WIPES WITH FALL</p>
</div>
`;

const twCss = css;

function setup(root) {
  const line = root.querySelector('[data-cord-line]');
  const shadow = root.querySelector('[data-shadow]');
  const rig = root.querySelector('[data-rig]');
  const tile = root.querySelector('[data-tile]');
  const word = root.querySelector('[data-word]');
  const sub = root.querySelector('[data-sub]');
  const grab = root.querySelector('[data-grab]');
  const progressEl = root.querySelector('[data-progress]');
  const dropsEl = root.querySelector('[data-drops]');
  const stateEl = root.querySelector('[data-state]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 8 }, L0 = 200, tileSize = 96;
  let len = 20, lenVel = 0, ang = 0.18, angVel = 0, clock = 0, drops = 0, landed = false, dragging = false, dragAng = 0;
  let raf = 0, last = 0, alive = true, delayTimer = 0;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    K = { x: W / 2, y: 8 };
    L0 = Math.max(130, H * 0.54);
    tileSize = Math.max(78, Math.min(W * 0.16, 132));
    root.style.setProperty('--fx-gdl-tile', tileSize.toFixed(1) + 'px');
    if (landed) len = L0;
    render();
  }

  function render() {
    const s = Math.sin(ang), c = Math.cos(ang);
    const cx = K.x + s * len, cy = K.y + c * len, half = tileSize / 2;
    const px = cx - s * tileSize * 0.56, py = cy - c * tileSize * 0.56;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', K.y.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + ang.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(' + (9 + Math.max(-6, Math.min(6, lenVel * 0.02))).toFixed(2) + 'deg) rotateY(' + Math.max(-26, Math.min(26, -ang * 30 + angVel * 2.4)).toFixed(2) + 'deg)';
    shadow.style.transform = 'translate3d(' + (cx - tileSize * 0.42).toFixed(1) + 'px,' + (H * 0.82).toFixed(1) + 'px,0) rotate(' + ang.toFixed(3) + 'rad) scaleX(' + (1 - Math.min(0.3, Math.abs(s) * 0.24)).toFixed(3) + ') scaleY(' + (0.26 - Math.min(0.08, Math.abs(s) * 0.06)).toFixed(3) + ')';
    shadow.style.opacity = (0.36 - Math.min(0.16, Math.abs(s) * 0.16)).toFixed(3);
    grab.style.transform = 'translate3d(' + (cx - tileSize * 0.78).toFixed(1) + 'px,' + (cy - tileSize * 0.78).toFixed(1) + 'px,0)';
    grab.style.width = (tileSize * 1.56).toFixed(1) + 'px'; grab.style.height = (tileSize * 1.56).toFixed(1) + 'px';
    const prog = Math.max(0, Math.min(1, (len - L0 * 0.12) / (L0 * 0.88)));
    progressEl.textContent = Math.round(prog * 100) + '%';
    const reveal = Math.max(0, Math.min(1, (prog - 0.08) / 0.82));
    if (!landed) {
      word.style.clipPath = 'inset(0 0 ' + ((1 - reveal) * 100).toFixed(1) + '% 0)';
      sub.style.opacity = reveal > 0.92 ? '1' : '0';
    }
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    if (!landed) {
      lenVel += 2600 * dt;
      len += lenVel * dt;
      ang = 0.2 * Math.sin(clock * 9) * (1 - Math.min(1, len / L0));
      if (len >= L0) {
        len = L0;
        if (lenVel > 240) {
          lenVel = -lenVel * 0.34;
          angVel = 1.8 + Math.min(1.4, lenVel * -0.004);
          root.classList.remove('is-landed'); void root.offsetWidth; root.classList.add('is-landed');
          if (Math.abs(lenVel) > 420) lenVel = -lenVel;
        } else {
          lenVel = 0; landed = true; angVel = 1.4;
          root.classList.add('is-landed', 'is-revealed');
          word.style.clipPath = 'inset(0 0 0% 0)';
          sub.style.opacity = '1';
          sub.style.transform = 'none';
          stateEl.textContent = 'LANDED';
        }
      }
    } else if (!dragging) {
      angVel += (-6.2 * ang - 0.9 * angVel) * dt;
      ang += angVel * dt;
      ang = Math.max(-0.95, Math.min(0.95, ang));
      if (Math.abs(ang) < 0.006 && Math.abs(angVel) < 0.02) {
        ang = 0.16; angVel = 0; stateEl.textContent = 'SETTLED';
      }
    } else {
      ang = dragAng; angVel = 0;
    }
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function drop() {
    drops += 1;
    dropsEl.textContent = String(drops);
    landed = false; dragging = false;
    len = L0 * 0.1; lenVel = 120; ang = 0.05; angVel = 0; clock = 0;
    root.classList.remove('is-revealed', 'is-landed');
    word.style.clipPath = 'inset(0 0 100% 0)';
    sub.style.opacity = '0'; sub.style.transform = 'translateY(8px)';
    stateEl.textContent = 'FALLING';
    root.classList.add('is-falling');
    if (reduce) {
      landed = true; len = L0; ang = 0.16; angVel = 0;
      root.classList.remove('is-falling'); root.classList.add('is-revealed');
      word.style.clipPath = 'inset(0 0 0% 0)'; sub.style.opacity = '1'; sub.style.transform = 'none';
      stateEl.textContent = 'LANDED';
      render();
      return;
    }
    start();
    window.clearTimeout(delayTimer);
    delayTimer = window.setTimeout(() => root.classList.remove('is-falling'), 900);
  }

  function localAngle(e) {
    const r = root.getBoundingClientRect();
    return Math.atan2(e.clientX - r.left - K.x, e.clientY - r.top - K.y);
  }

  function onDown(e) {
    if (!landed) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    dragging = true; dragAng = ang;
    if (grab.setPointerCapture) { try { grab.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
    stateEl.textContent = 'HOLDING';
  }
  function onMove(e) {
    if (!dragging) return;
    dragAng = Math.max(-0.95, Math.min(0.95, localAngle(e)));
    ang = dragAng;
    render();
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    stateEl.textContent = 'SWINGING';
    if (reduce) { ang = 0.16; render(); } else start();
  }
  function onKey(e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const dir = e.key === 'ArrowLeft' ? -1 : 1;
    if (reduce) { ang = dir * 0.8; render(); }
    else if (landed) { angVel = dir * 2.6; start(); }
  }

  grab.addEventListener('pointerdown', onDown);
  grab.addEventListener('pointermove', onMove);
  grab.addEventListener('pointerup', onUp);
  grab.addEventListener('pointercancel', onUp);
  grab.addEventListener('keydown', onKey);
  grab.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  grab.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  root.querySelector('[data-replay]').addEventListener('click', drop);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  if (reduce) {
    landed = true; len = L0; ang = 0.16;
    root.classList.add('is-revealed');
    word.style.clipPath = 'inset(0 0 0% 0)'; sub.style.opacity = '1'; sub.style.transform = 'none';
    stateEl.textContent = 'SETTLED'; drops = 1; dropsEl.textContent = '1';
    render();
  } else {
    delayTimer = window.setTimeout(drop, 420);
  }

  return () => {
    alive = false;
    window.clearTimeout(delayTimer);
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    grab.removeEventListener('pointerdown', onDown);
    grab.removeEventListener('pointermove', onMove);
    grab.removeEventListener('pointerup', onUp);
    grab.removeEventListener('pointercancel', onUp);
    grab.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gdl',
  componentName: 'GravityDropLogoReveal'
});

export const mount = component.mount;
export const code = component.code;
export default component;

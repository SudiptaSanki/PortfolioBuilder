import { define } from '../_kit.js';

/* 13 — Specular bevel tile with grommet
   A single glossy bevel tile hung from a metal grommet and a short cord.
   Move the pointer and a clearcoat specular tracks it while the tile tilts in
   3D on a spring. Three finishes — Gloss, Satin, Chrome — swap the material,
   and a click spins the tile on its grommet. */

export const meta = {
  slug: 'specular-bevel-tile-grommet',
  name: 'Specular bevel tile with grommet',
  group: '3D Glossy Medallions & Tactile Tags',
  blurb: 'A beveled 3D tile hung from a steel grommet and short cord. Its clearcoat specular follows the pointer, the tile tilts on a damped spring, and Gloss / Satin / Chrome swatches swap the finish while a click spins it on the grommet.',
  hint: 'move pointer for specular tilt · Gloss / Satin / Chrome · click tile to spin'
};

const html = `
<div class="fx-sbg__inner" data-root>
  <div class="fx-sbg__bg" aria-hidden="true"></div>
  <div class="fx-sbg__halo" data-halo aria-hidden="true"></div>

  <div class="fx-sbg__top">
    <span class="fx-sbg__tag"><i aria-hidden="true"></i>SPECULAR TILE · 13</span>
    <span class="fx-sbg__read"><b data-finish-read>GLOSS</b> · TILT <b data-tilt>0°</b></span>
  </div>

  <div class="fx-sbg__pin" aria-hidden="true"></div>
  <svg class="fx-sbg__cord" viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line x1="330" y1="26" x2="330" y2="122" data-cord-line></line>
  </svg>

  <div class="fx-sbg__stage" data-stage>
    <div class="fx-sbg__float" data-float>
      <button class="fx-sbg__tile" type="button" data-tile aria-label="Spin the specular tile. Click to spin again.">
        <span class="fx-sbg__face" data-face>
          <span class="fx-sbg__bevel" aria-hidden="true"></span>
          <span class="fx-sbg__spec" aria-hidden="true"></span>
          <span class="fx-sbg__streak" aria-hidden="true"></span>
          <svg class="fx-sbg__mark" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="23" stroke="currentColor" stroke-width="7.5"></circle>
            <circle cx="50" cy="50" r="8.5" fill="currentColor"></circle>
            <circle cx="70" cy="31" r="4.5" fill="currentColor"></circle>
          </svg>
        </span>
        <span class="fx-sbg__grommet" aria-hidden="true"><i></i></span>
      </button>
      <span class="fx-sbg__cast" aria-hidden="true"></span>
    </div>
  </div>

  <div class="fx-sbg__bottom">
    <div class="fx-sbg__swatches" role="group" aria-label="Tile finish">
      <button class="fx-sbg__swatch is-on" type="button" data-finish="gloss" aria-pressed="true">Gloss</button>
      <button class="fx-sbg__swatch" type="button" data-finish="satin" aria-pressed="false">Satin</button>
      <button class="fx-sbg__swatch" type="button" data-finish="chrome" aria-pressed="false">Chrome</button>
    </div>
    <div class="fx-sbg__state"><i aria-hidden="true"></i><span data-state>READY</span> · SPINS <b data-spins>0</b></div>
  </div>
  <p class="fx-sbg__hint">CLEARCOAT SPECULAR TRACKS POINTER · TILT ±16° ON A DAMPED SPRING</p>
</div>
`;

const css = `
.fx-sbg{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-sbg,.fx-sbg *,.fx-sbg *::before,.fx-sbg *::after{box-sizing:border-box}
.fx-sbg__inner{position:absolute;inset:0;overflow:hidden}
.fx-sbg__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 66% at 50% 52%,rgba(198,255,61,.14),transparent 62%),linear-gradient(180deg,#131720 0%,#08090C 100%)}
.fx-sbg__bg::after{content:"";position:absolute;inset:0;opacity:.55;
  background-image:radial-gradient(rgba(248,250,252,.14) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(70% 70% at 50% 52%,#000,transparent 84%);-webkit-mask-image:radial-gradient(70% 70% at 50% 52%,#000,transparent 84%)}
.fx-sbg__halo{position:absolute;left:50%;top:50%;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;pointer-events:none;filter:blur(46px);
  background:radial-gradient(closest-side,rgba(198,255,61,.28),rgba(56,189,248,.14) 52%,transparent 76%);transition:background .45s,opacity .45s;opacity:.9}

.fx-sbg__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-sbg__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-sbg__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-sbg__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-sbg__read b{color:#C6FF3D}

.fx-sbg__pin{position:absolute;left:50%;top:24px;width:14px;height:14px;margin-left:-7px;border-radius:50%;z-index:4;
  background:conic-gradient(from 200deg,#F8FAFC,#7C8798 30%,#F8FAFC 52%,#4B5563 76%,#F8FAFC);box-shadow:inset 0 0 0 3px #0C0F14,0 2px 5px rgba(0,0,0,.6)}
.fx-sbg__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:3;pointer-events:none}
.fx-sbg__cord line{stroke:#C6FF3D;stroke-width:2px;stroke-linecap:round;opacity:.85}

.fx-sbg__stage{position:absolute;left:0;right:0;top:56px;bottom:58px;z-index:5;display:grid;place-items:center;perspective:900px;--fx-sbg-tile:clamp(118px,30cqw,180px)}
.fx-sbg__float{position:relative;width:var(--fx-sbg-tile);height:var(--fx-sbg-tile);transform-style:preserve-3d;will-change:transform}
.fx-sbg__tile{position:relative;display:block;width:100%;height:100%;padding:0;border:0;background:transparent;cursor:pointer;outline:none;perspective:700px;touch-action:manipulation}
.fx-sbg__tile:focus-visible .fx-sbg__face{box-shadow:0 0 0 3px #38BDF8,0 0 0 7px rgba(56,189,248,.24),inset 0 3px 1px rgba(255,255,255,.44),0 26px 40px rgba(0,0,0,.55)}
.fx-sbg__face{position:absolute;inset:0;border-radius:28%;transform-style:preserve-3d;will-change:transform;display:grid;place-items:center;overflow:hidden;
  background:
    radial-gradient(120% 90% at 24% 14%,rgba(255,255,255,.4),rgba(255,255,255,0) 42%),
    linear-gradient(156deg,#3B4A18 0%,#1B2309 46%,#070A02 100%);
  border:1px solid rgba(255,255,255,.3);color:#C6FF3D;
  box-shadow:inset 0 3px 1px rgba(255,255,255,.44),inset 0 -12px 20px rgba(0,0,0,.62),0 26px 40px rgba(0,0,0,.5);
  transition:background .45s,border-color .45s,box-shadow .45s,filter .3s}
.fx-sbg__bevel{position:absolute;inset:6%;border-radius:24%;border:1.5px solid rgba(255,255,255,.22);pointer-events:none;
  box-shadow:inset 2px 2px 0 rgba(255,255,255,.2),inset -3px -4px 6px rgba(0,0,0,.5),0 0 0 1px rgba(0,0,0,.34)}
.fx-sbg__spec{position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:radial-gradient(52% 42% at var(--sx,30%) var(--sy,20%),rgba(255,255,255,.86),rgba(255,255,255,.26) 38%,transparent 72%);
  mix-blend-mode:screen;opacity:.95;transition:opacity .3s}
.fx-sbg__streak{position:absolute;left:-30%;top:-10%;width:160%;height:44%;transform:rotate(-24deg);pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.26),transparent);mix-blend-mode:screen;transition:transform .5s cubic-bezier(.2,1.2,.3,1)}
.fx-sbg__mark{position:absolute;inset:22%;width:56%;height:56%;filter:drop-shadow(0 2px 3px rgba(0,0,0,.55));pointer-events:none}
.fx-sbg__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:4;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);
  box-shadow:inset 0 0 0 27% #0B0D10,inset 0 1px 1px rgba(255,255,255,.85),0 2px 5px rgba(0,0,0,.55)}
.fx-sbg__grommet i{position:absolute;inset:8%;border-radius:50%;border:1px solid rgba(255,255,255,.5)}
.fx-sbg__cast{position:absolute;left:50%;top:108%;width:84%;height:18%;transform:translateX(-50%);border-radius:50%;background:#000;filter:blur(14px);opacity:.5;pointer-events:none;
  transition:transform .4s cubic-bezier(.2,1.2,.3,1),opacity .4s}

.fx-sbg[data-finish="satin"] .fx-sbg__face{background:
    radial-gradient(120% 90% at 24% 14%,rgba(255,255,255,.2),rgba(255,255,255,0) 46%),
    linear-gradient(156deg,#3A3F46 0%,#22262C 48%,#111418 100%);color:#F8FAFC;border-color:rgba(255,255,255,.2)}
.fx-sbg[data-finish="satin"] .fx-sbg__spec{opacity:.55;background:radial-gradient(56% 46% at var(--sx,30%) var(--sy,20%),rgba(255,255,255,.5),rgba(255,255,255,.12) 44%,transparent 72%)}
.fx-sbg[data-finish="satin"] .fx-sbg__halo{opacity:.55}
.fx-sbg[data-finish="chrome"] .fx-sbg__face{background:
    radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.9),rgba(255,255,255,0) 46%),
    conic-gradient(from 210deg,#F8FAFC 0deg,#94A3B8 66deg,#F1F5F9 122deg,#475569 184deg,#E2E8F0 242deg,#64748B 300deg,#F8FAFC 360deg);
    color:#0F172A;border-color:rgba(255,255,255,.75)}
.fx-sbg[data-finish="chrome"] .fx-sbg__bevel{border-color:rgba(255,255,255,.6);box-shadow:inset 2px 2px 0 rgba(255,255,255,.8),inset -3px -4px 6px rgba(0,0,0,.32)}
.fx-sbg[data-finish="chrome"] .fx-sbg__spec{mix-blend-mode:normal;background:radial-gradient(52% 42% at var(--sx,30%) var(--sy,20%),rgba(255,255,255,.95),rgba(255,255,255,.3) 40%,transparent 74%)}
.fx-sbg[data-finish="chrome"] .fx-sbg__halo{background:radial-gradient(closest-side,rgba(226,232,240,.34),rgba(56,189,248,.16) 52%,transparent 76%)}
.fx-sbg.is-hover .fx-sbg__face{filter:brightness(1.12);filter:brightness(1.12) drop-shadow(0 0 22px rgba(198,255,61,.28))}
.fx-sbg.is-hover .fx-sbg__streak{transform:rotate(-24deg) translateX(12%)}
.fx-sbg.is-spinning .fx-sbg__face{animation:fx-sbg-spin .7s cubic-bezier(.3,1.1,.3,1)}

.fx-sbg__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-sbg__swatches{display:flex;align-items:center;gap:6px}
.fx-sbg__swatch{appearance:none;border:1px solid rgba(248,250,252,.24);background:rgba(248,250,252,.06);color:#D5DBE6;cursor:pointer;padding:7px 12px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s,border-color .22s,box-shadow .25s}
.fx-sbg__swatch:hover{transform:translateY(-2px);border-color:rgba(198,255,61,.6);color:#C6FF3D;box-shadow:0 8px 16px rgba(0,0,0,.3)}
.fx-sbg__swatch:active{transform:scale(.95)}
.fx-sbg__swatch:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-sbg__swatch.is-on,.fx-sbg__swatch[aria-pressed="true"]{background:#C6FF3D;border-color:#C6FF3D;color:#0F1400}
.fx-sbg__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#8B94A6}
.fx-sbg__state i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-sbg__state b{color:#C6FF3D}
.fx-sbg__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@keyframes fx-sbg-spin{0%{transform:rotateY(0deg) rotateZ(0deg)}55%{transform:rotateY(200deg) rotateZ(14deg)}100%{transform:rotateY(360deg) rotateZ(0deg)}}
@container (max-width:400px){
  .fx-sbg__read{display:none}
  .fx-sbg__stage{top:50px;bottom:64px}
  .fx-sbg__swatch{padding:6px 9px;font-size:7.5px}
  .fx-sbg__state{font-size:6.5px}
  .fx-sbg__bottom{bottom:24px;gap:6px}
  .fx-sbg__top{left:11px;right:11px;top:11px}
  .fx-sbg__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-sbg__face,.fx-sbg__spec,.fx-sbg__streak,.fx-sbg__cast,.fx-sbg__halo,.fx-sbg__swatch{transition:none !important}
  .fx-sbg.is-spinning .fx-sbg__face{animation:none}
}
`;

const twHtml = `
<div class="fx-sbg__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-sbg__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <div class="fx-sbg__halo pointer-events-none absolute left-1/2 top-1/2 size-[420px] -ml-[210px] -mt-[210px] rounded-full" data-halo aria-hidden="true"></div>

  <div class="fx-sbg__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-sbg__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SPECULAR TILE · 13</span>
    <span class="fx-sbg__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]"><b data-finish-read>GLOSS</b> · TILT <b data-tilt>0°</b></span>
  </div>

  <div class="fx-sbg__pin absolute left-1/2 top-6 size-3.5 -ml-[7px] rounded-full" aria-hidden="true"></div>
  <svg class="fx-sbg__cord pointer-events-none absolute inset-0 z-[3] size-full overflow-visible" viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line x1="330" y1="26" x2="330" y2="122" data-cord-line></line>
  </svg>

  <div class="fx-sbg__stage absolute inset-x-0 bottom-[58px] top-14 z-[5] grid place-items-center" data-stage>
    <div class="fx-sbg__float relative" data-float>
      <button class="fx-sbg__tile relative block size-full cursor-pointer touch-manipulation border-0 bg-transparent p-0 outline-none" type="button" data-tile aria-label="Spin the specular tile. Click to spin again.">
        <span class="fx-sbg__face absolute inset-0 grid place-items-center overflow-hidden rounded-[28%]" data-face>
          <span class="fx-sbg__bevel pointer-events-none absolute inset-[6%] rounded-[24%] border-[1.5px]" aria-hidden="true"></span>
          <span class="fx-sbg__spec pointer-events-none absolute inset-0 rounded-[inherit]" aria-hidden="true"></span>
          <span class="fx-sbg__streak pointer-events-none absolute left-[-30%] top-[-10%] h-[44%] w-[160%] -rotate-24" aria-hidden="true"></span>
          <svg class="fx-sbg__mark pointer-events-none absolute inset-[22%] size-[56%]" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="23" stroke="currentColor" stroke-width="7.5"></circle>
            <circle cx="50" cy="50" r="8.5" fill="currentColor"></circle>
            <circle cx="70" cy="31" r="4.5" fill="currentColor"></circle>
          </svg>
        </span>
        <span class="fx-sbg__grommet absolute left-1/2 top-[-8%] z-[4] aspect-square w-[21%] -translate-x-1/2 rounded-full" aria-hidden="true"><i class="absolute inset-[8%] rounded-full border"></i></span>
      </button>
      <span class="fx-sbg__cast pointer-events-none absolute left-1/2 top-[108%] h-[18%] w-[84%] -translate-x-1/2 rounded-full" aria-hidden="true"></span>
    </div>
  </div>

  <div class="fx-sbg__bottom absolute inset-x-3.5 bottom-6 z-[9] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-sbg__swatches flex items-center gap-1.5" role="group" aria-label="Tile finish">
      <button class="fx-sbg__swatch is-on cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-finish="gloss" aria-pressed="true">Gloss</button>
      <button class="fx-sbg__swatch cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-finish="satin" aria-pressed="false">Satin</button>
      <button class="fx-sbg__swatch cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-finish="chrome" aria-pressed="false">Chrome</button>
    </div>
    <div class="fx-sbg__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>READY</span> · SPINS <b data-spins>0</b></div>
  </div>
  <p class="fx-sbg__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">CLEARCOAT SPECULAR TRACKS POINTER · TILT ±16° ON A DAMPED SPRING</p>
</div>
`;

const twCss = css;

function setup(root) {
  const face = root.querySelector('[data-face]');
  const float = root.querySelector('[data-float]');
  const tile = root.querySelector('[data-tile]');
  const readEl = root.querySelector('[data-finish-read]');
  const tiltEl = root.querySelector('[data-tilt]');
  const stateEl = root.querySelector('[data-state]');
  const spinsEl = root.querySelector('[data-spins]');
  const swatches = Array.from(root.querySelectorAll('[data-finish]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINISHES = ['gloss', 'satin', 'chrome'];

  let rx = 0, ry = 0, vx = 0, vy = 0, tx = 0, ty = 0, clock = 0, spins = 0;
  let raf = 0, last = 0, alive = true, finish = 'gloss';

  function setFinish(name) {
    finish = name;
    root.setAttribute('data-finish', name);
    readEl.textContent = name.toUpperCase();
    swatches.forEach((b) => {
      const on = b.dataset.finish === name;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function render() {
    const deg = Math.round(Math.hypot(rx, ry));
    face.style.transform = 'rotateX(' + (-rx).toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
    float.style.transform = 'translateY(' + (Math.sin(clock * 1.5) * 5).toFixed(2) + 'px)';
    tiltEl.textContent = deg + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    vx += ((tx - rx) * 70 - vx * 9) * dt;
    vy += ((ty - ry) * 70 - vy * 9) * dt;
    rx += vx * dt; ry += vy * dt;
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function onMove(e) {
    const r = tile.getBoundingClientRect();
    const px = (e.clientX - r.left) / Math.max(1, r.width);
    const py = (e.clientY - r.top) / Math.max(1, r.height);
    const cx = Math.max(0, Math.min(1, px));
    const cy = Math.max(0, Math.min(1, py));
    face.style.setProperty('--sx', (cx * 100).toFixed(1) + '%');
    face.style.setProperty('--sy', (cy * 100).toFixed(1) + '%');
    ty = Math.max(-16, Math.min(16, (px - 0.5) * 34));
    tx = Math.max(-16, Math.min(16, (py - 0.5) * -30));
    if (reduce) {
      rx = tx; ry = ty; render();
      return;
    }
    stateEl.textContent = 'TILTED';
    start();
  }
  function onLeave() {
    tx = 0; ty = 0;
    stateEl.textContent = 'READY';
    if (reduce) { rx = 0; ry = 0; render(); return; }
    start();
  }

  function spin() {
    spins += 1;
    spinsEl.textContent = String(spins);
    stateEl.textContent = 'SPINNING';
    root.classList.remove('is-spinning');
    void root.offsetWidth;
    if (!reduce) root.classList.add('is-spinning');
    window.setTimeout(() => { if (stateEl.textContent === 'SPINNING') stateEl.textContent = 'READY'; }, 720);
  }

  tile.addEventListener('pointermove', onMove);
  tile.addEventListener('pointerleave', onLeave);
  tile.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  tile.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  tile.addEventListener('click', spin);
  tile.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const dx = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
      const dy = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
      tx = Math.max(-16, Math.min(16, tx + dx * 7));
      ty = Math.max(-16, Math.min(16, ty + dy * 7));
      if (reduce) { rx = tx; ry = ty; render(); } else start();
    }
  });
  swatches.forEach((b) => b.addEventListener('click', () => setFinish(b.dataset.finish)));

  function measure() {
    const r = root.getBoundingClientRect();
    const size = Math.max(100, Math.min(r.width * 0.3, r.height * 0.42, 180));
    root.style.setProperty('--fx-sbg-tile', size.toFixed(1) + 'px');
    render();
  }
  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  setFinish(FINISHES[0]);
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
  rootClass: 'fx-sbg',
  componentName: 'SpecularBevelTile'
});

export const mount = component.mount;
export const code = component.code;
export default component;

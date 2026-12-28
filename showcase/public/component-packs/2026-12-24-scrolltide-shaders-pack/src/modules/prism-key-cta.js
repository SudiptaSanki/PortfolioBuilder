import { define } from '../_kit.js';

/* 16 — Prism key CTA
   A single hero call-to-action with a spectral rim that follows the
   pointer angle. A conic rainbow sits behind a dark key face, a soft
   glint tracks the cursor across the face, and pressing sinks the key a
   couple of pixels. Restrained: one action, one caption, no clutter. */

export const meta = {
  slug: 'prism-key-cta',
  name: 'Prism key CTA',
  group: 'Nav, Tabs & CTA Controls',
  blurb: 'A restrained hero call-to-action with a spectral rim light. A conic rainbow rim sits behind a dark key face and rotates to follow the pointer angle; a soft glint tracks the cursor across the face and pressing sinks the key two pixels. One action, one status line, keyboard and touch ready.',
  hint: 'move the pointer over the key to steer the prism rim · click or press Enter to arm it'
};

const html = `
<div class="fx-pkc__inner" data-root>
  <div class="fx-pkc__beam" aria-hidden="true"></div>

  <div class="fx-pkc__hud">
    <span class="fx-pkc__tag"><i aria-hidden="true"></i>PRISM KEY · CTA</span>
    <span class="fx-pkc__read" data-read>RIM 030° · ARMED 0</span>
  </div>

  <div class="fx-pkc__center">
    <p class="fx-pkc__eyebrow">READY WHEN YOU ARE</p>
    <h2 class="fx-pkc__headline">One key opens<br />the whole set.</h2>

    <div class="fx-pkc__keywrap">
      <button class="fx-pkc__key" type="button" data-key aria-pressed="false">
        <span class="fx-pkc__rim" aria-hidden="true"></span>
        <span class="fx-pkc__face">
          <span class="fx-pkc__glint" aria-hidden="true"></span>
          <span class="fx-pkc__label" data-label>Start building</span>
          <span class="fx-pkc__arrow" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
              <path d="M3.5 9h11M10 4.5 14.5 9 10 13.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </span>
        <span class="fx-pkc__ring" data-ring aria-hidden="true"></span>
      </button>
    </div>

    <p class="fx-pkc__status" data-status>No account, no build step. Paste one stack and go.</p>
    <p class="fx-pkc__meta"><i aria-hidden="true"></i>24 modules · 72 drop-in stacks · zero dependencies</p>
  </div>

  <p class="fx-pkc__hint">CONIC RIM TRACKS POINTER ANGLE · GLINT FOLLOWS CURSOR · PRESS SINKS 2 PX</p>
</div>
`;

const css = `
.fx-pkc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-pkc,.fx-pkc *,.fx-pkc *::before,.fx-pkc *::after{box-sizing:border-box}
.fx-pkc__inner{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;background:radial-gradient(80% 70% at 50% 34%,#111A24 0%,#080B10 58%,#050608 100%)}
.fx-pkc__beam{position:absolute;left:50%;top:44%;width:120%;height:240px;transform:translate(-50%,-50%) rotate(-18deg);background:linear-gradient(90deg,transparent,rgba(34,211,238,.12) 28%,rgba(168,85,247,.12) 52%,rgba(245,158,11,.14) 74%,transparent);filter:blur(22px);pointer-events:none}
.fx-pkc__hud{position:absolute;left:14px;right:14px;top:13px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-pkc__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.34);background:rgba(8,9,12,.66);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-pkc__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-pkc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-pkc__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:48px 18px 30px;width:100%}
.fx-pkc__eyebrow{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.24em;color:#F59E0B}
.fx-pkc__headline{margin:0;font-size:clamp(30px,6.6cqw,46px);font-weight:700;letter-spacing:-.055em;line-height:.98;color:#F4F4F1;text-wrap:balance}
.fx-pkc__keywrap{position:relative;margin-top:8px;width:min(86%,370px)}
.fx-pkc__key{appearance:none;position:relative;display:block;width:100%;padding:2px;border:0;border-radius:20px;background:transparent;cursor:pointer;outline:none;touch-action:manipulation;font-family:inherit;transition:transform .34s cubic-bezier(.2,1.5,.4,1),filter .3s}
.fx-pkc__rim{position:absolute;inset:0;border-radius:20px;background:conic-gradient(from var(--ang,30deg),#22D3EE 0deg,#6366F1 62deg,#A855F7 118deg,#F59E0B 176deg,#F4F4F1 232deg,#22D3EE 300deg,#22D3EE 360deg);filter:saturate(1.15);opacity:.92;transition:opacity .3s,filter .3s}
.fx-pkc__face{position:relative;display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:64px;padding:0 14px 0 24px;border-radius:18px;overflow:hidden;background:radial-gradient(120% 160% at 20% 0%,rgba(244,244,241,.12),transparent 46%),linear-gradient(170deg,#1A212C 0%,#0C1118 58%,#070A0E 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 -10px 20px rgba(0,0,0,.5),0 16px 30px rgba(0,0,0,.55);color:#F4F4F1}
.fx-pkc__glint{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .28s;background:radial-gradient(160px 110px at var(--mx,50%) var(--my,50%),rgba(244,244,241,.24),rgba(244,244,241,.04) 46%,transparent 72%)}
.fx-pkc__label{position:relative;z-index:2;font-size:clamp(17px,3.6cqw,20px);font-weight:600;letter-spacing:-.035em;white-space:nowrap}
.fx-pkc__arrow{position:relative;z-index:2;display:grid;place-items:center;width:44px;height:44px;flex:none;border-radius:14px;background:linear-gradient(170deg,#22D3EE,#0E7490);color:#04151A;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 6px 14px rgba(34,211,238,.24);transition:transform .36s cubic-bezier(.2,1.5,.4,1),background .3s}
.fx-pkc__key:active{transform:translateY(2px) scale(.988)}
.fx-pkc__key:active .fx-pkc__face{box-shadow:inset 0 2px 8px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.08),0 6px 14px rgba(0,0,0,.5)}
.fx-pkc__key:focus-visible .fx-pkc__rim{box-shadow:0 0 0 3px #08090C,0 0 0 5px #22D3EE}
.fx-pkc__key[aria-pressed="true"] .fx-pkc__arrow{background:linear-gradient(170deg,#FCD34D,#F59E0B);color:#1A1002;transform:rotate(45deg)}
.fx-pkc__key[aria-pressed="true"] .fx-pkc__rim{opacity:1;filter:saturate(1.35) brightness(1.12)}
.fx-pkc__ring{position:absolute;inset:-5px;border-radius:24px;border:1.5px solid rgba(34,211,238,.7);opacity:0;pointer-events:none}
.fx-pkc__key.is-pumping .fx-pkc__ring{animation:fx-pkc-pump .62s cubic-bezier(.2,.8,.3,1)}
@keyframes fx-pkc-pump{
  0%{opacity:.9;transform:scale(.98)}
  100%{opacity:0;transform:scale(1.09)}
}
@media (hover:hover){
  .fx-pkc__key:hover{transform:translateY(-3px)}
  .fx-pkc__key:hover .fx-pkc__glint{opacity:1}
  .fx-pkc__key:hover .fx-pkc__arrow{transform:translateX(3px)}
  .fx-pkc__key[aria-pressed="true"]:hover .fx-pkc__arrow{transform:rotate(45deg)}
  .fx-pkc__key:active:hover{transform:translateY(2px) scale(.988)}
}
.fx-pkc__status{margin:4px 0 0;font-size:12.5px;line-height:1.5;color:#A9B1BF;max-width:38ch;text-wrap:pretty;min-height:1.5em}
.fx-pkc__meta{margin:0;display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.11em;text-transform:uppercase;color:#7E8899}
.fx-pkc__meta i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 8px #22D3EE}
.fx-pkc__hint{position:absolute;left:0;right:0;bottom:13px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6);pointer-events:none}
@container (max-width:440px){
  .fx-pkc__hint,.fx-pkc__read{display:none}
  .fx-pkc__headline{font-size:clamp(27px,8.4cqw,36px)}
  .fx-pkc__face{min-height:58px;padding:0 10px 0 18px}
}
@media (prefers-reduced-motion:reduce){
  .fx-pkc__key,.fx-pkc__arrow,.fx-pkc__glint,.fx-pkc__rim{transition:none !important}
  .fx-pkc__key.is-pumping .fx-pkc__ring{animation:none !important}
}
`;

const twHtml = `
<div class="fx-pkc__inner absolute inset-0 grid place-items-center overflow-hidden" data-root>
  <div class="fx-pkc__beam pointer-events-none absolute left-1/2 top-[44%] h-[240px] w-[120%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true"></div>

  <div class="fx-pkc__hud pointer-events-none absolute inset-x-3.5 top-3 z-[6] flex items-center justify-between gap-2">
    <span class="fx-pkc__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>PRISM KEY · CTA</span>
    <span class="fx-pkc__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>RIM 030° · ARMED 0</span>
  </div>

  <div class="fx-pkc__center relative z-[3] flex w-full flex-col items-center gap-3 text-center">
    <p class="fx-pkc__eyebrow m-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.24em]">READY WHEN YOU ARE</p>
    <h2 class="fx-pkc__headline m-0 font-bold">One key opens<br />the whole set.</h2>

    <div class="fx-pkc__keywrap relative mt-2 w-[min(86%,370px)]">
      <button class="fx-pkc__key relative block w-full cursor-pointer touch-manipulation rounded-[20px] p-0.5" type="button" data-key aria-pressed="false">
        <span class="fx-pkc__rim absolute inset-0 rounded-[20px]" aria-hidden="true"></span>
        <span class="fx-pkc__face relative flex min-h-16 items-center justify-between gap-3.5 overflow-hidden rounded-[18px] pl-6 pr-3.5">
          <span class="fx-pkc__glint pointer-events-none absolute inset-0" aria-hidden="true"></span>
          <span class="fx-pkc__label relative z-[2] whitespace-nowrap font-semibold" data-label>Start building</span>
          <span class="fx-pkc__arrow relative z-[2] grid size-11 flex-none place-items-center rounded-[14px]" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
              <path d="M3.5 9h11M10 4.5 14.5 9 10 13.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </span>
        <span class="fx-pkc__ring pointer-events-none absolute -inset-[5px] rounded-3xl" data-ring aria-hidden="true"></span>
      </button>
    </div>

    <p class="fx-pkc__status m-0 mt-1 max-w-[38ch]" data-status>No account, no build step. Paste one stack and go.</p>
    <p class="fx-pkc__meta m-0 inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7px] uppercase tracking-[0.11em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i>24 modules · 72 drop-in stacks · zero dependencies</p>
  </div>

  <p class="fx-pkc__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">CONIC RIM TRACKS POINTER ANGLE · GLINT FOLLOWS CURSOR · PRESS SINKS 2 PX</p>
</div>
`;

const twCss = css;

function setup(root) {
  const key = root.querySelector('[data-key]');
  const rim = root.querySelector('.fx-pkc__rim');
  const face = root.querySelector('.fx-pkc__face');
  const readEl = root.querySelector('[data-read]');
  const statusEl = root.querySelector('[data-status]');
  const labelEl = root.querySelector('[data-label]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  let angle = 30, targetAngle = 30, spin = 30;
  let armed = 0, hovering = false;
  let raf = 0, last = 0, alive = true, visible = true;

  function paint() {
    rim.style.setProperty('--ang', angle.toFixed(1) + 'deg');
    readEl.textContent = 'RIM ' + String(Math.round(((angle % 360) + 360) % 360)).padStart(3, '0') + '° · ARMED ' + armed;
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    spin += 22 * dt;
    if (!hovering) targetAngle = spin;
    angle += (targetAngle - angle) * Math.min(1, dt * 8);
    paint();
    if (visible) raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || !visible || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onMove(e) {
    const rect = face.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    face.style.setProperty('--mx', ((mx / Math.max(1, rect.width)) * 100).toFixed(1) + '%');
    face.style.setProperty('--my', ((my / Math.max(1, rect.height)) * 100).toFixed(1) + '%');
    hovering = true;
    const deg = Math.atan2(my - rect.height / 2, mx - rect.width / 2) * 180 / Math.PI + 90;
    const snapped = ((deg % 360) + 360) % 360;
    /* take the nearest equivalent angle so the rim never unwinds */
    let delta = snapped - (angle % 360);
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    targetAngle = angle + delta;
    if (reduce) { angle = targetAngle; paint(); } else start();
  }
  function onLeave() {
    hovering = false;
    spin = angle;
    if (reduce) { targetAngle = angle; }
  }
  function onDown() {
    if (reduce) return;
    key.classList.remove('is-pumping');
    void key.offsetWidth;
    key.classList.add('is-pumping');
  }
  function onClick() {
    armed += 1;
    const isArmed = key.getAttribute('aria-pressed') !== 'true';
    key.setAttribute('aria-pressed', isArmed ? 'true' : 'false');
    labelEl.textContent = isArmed ? 'Prism key armed' : 'Start building';
    statusEl.textContent = isArmed
      ? 'Armed — the whole set is open. Press again to holster.'
      : 'No account, no build step. Paste one stack and go.';
    paint();
  }

  key.addEventListener('pointermove', onMove);
  key.addEventListener('pointerleave', onLeave);
  key.addEventListener('pointerdown', onDown);
  key.addEventListener('click', onClick);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  paint();
  if (!reduce) start(); else { angle = 30; paint(); }

  return function () {
    alive = false;
    stop();
    if (io) io.disconnect();
    key.removeEventListener('pointermove', onMove);
    key.removeEventListener('pointerleave', onLeave);
    key.removeEventListener('pointerdown', onDown);
    key.removeEventListener('click', onClick);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pkc',
  componentName: 'PrismKeyCta'
});

export const mount = component.mount;
export const code = component.code;
export default component;

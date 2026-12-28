import { define } from '../_kit.js';

/* 13 — Sunlens nav
   A horizontal navigation bar with a glass magnifying lens that rides
   along the track on a spring. The lens really magnifies whatever label
   sits beneath it (a scaled copy of the row is clipped inside the glass),
   settles over the active item, and previews items on hover. */

export const meta = {
  slug: 'sunlens-nav',
  name: 'Sunlens nav',
  group: 'Nav, Tabs & CTA Controls',
  blurb: 'A glass navigation bar with a magnifying lens that rides the track on a spring. Whatever label sits under the lens is genuinely magnified inside the glass; it rests over the active item, previews items on hover, and arrow keys move the active section. Brass handle, cyan rim, aria-current on the active button.',
  hint: 'hover the items to glide the lens · click to set the active section · arrow keys work too'
};

const html = `
<div class="fx-sln__inner" data-root>
  <div class="fx-sln__glow" aria-hidden="true"></div>

  <div class="fx-sln__hud">
    <span class="fx-sln__tag"><i aria-hidden="true"></i>SUNLENS NAV</span>
    <span class="fx-sln__read" data-read>ACTIVE 01 / 05 · LENS 0 PX</span>
  </div>

  <div class="fx-sln__center">
    <p class="fx-sln__eyebrow">CHAPTER</p>
    <p class="fx-sln__title" data-title>Overview — the tide comes in.</p>

    <nav class="fx-sln__nav" aria-label="Primary">
      <div class="fx-sln__track" data-track>
        <button class="fx-sln__item" type="button" data-index="0" aria-current="page">Overview</button>
        <button class="fx-sln__item" type="button" data-index="1">Work</button>
        <button class="fx-sln__item" type="button" data-index="2">Studio</button>
        <button class="fx-sln__item" type="button" data-index="3">Journal</button>
        <button class="fx-sln__item" type="button" data-index="4">Contact</button>

        <span class="fx-sln__lens" data-lens aria-hidden="true">
          <span class="fx-sln__glass">
            <span class="fx-sln__zoombar" data-zoombar>
              <span class="fx-sln__zoom">Overview</span>
              <span class="fx-sln__zoom">Work</span>
              <span class="fx-sln__zoom">Studio</span>
              <span class="fx-sln__zoom">Journal</span>
              <span class="fx-sln__zoom">Contact</span>
            </span>
            <span class="fx-sln__flare"></span>
          </span>
          <span class="fx-sln__handle"></span>
        </span>
      </div>
    </nav>

    <div class="fx-sln__dots" role="group" aria-label="Section quick pick">
      <button class="fx-sln__dot" type="button" data-pick="0" aria-label="Overview"></button>
      <button class="fx-sln__dot" type="button" data-pick="1" aria-label="Work"></button>
      <button class="fx-sln__dot" type="button" data-pick="2" aria-label="Studio"></button>
      <button class="fx-sln__dot" type="button" data-pick="3" aria-label="Journal"></button>
      <button class="fx-sln__dot" type="button" data-pick="4" aria-label="Contact"></button>
    </div>
  </div>

  <p class="fx-sln__hint">SPRING k 170 · DAMPING 19 · GLASS CLIPS A 1.6× COPY OF THE TRACK</p>
</div>
`;

const css = `
.fx-sln{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-sln,.fx-sln *,.fx-sln *::before,.fx-sln *::after{box-sizing:border-box}
.fx-sln__inner{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;background:radial-gradient(80% 70% at 50% 34%,#0F1B26 0%,#080B10 58%,#050608 100%)}
.fx-sln__glow{position:absolute;left:50%;top:52%;width:min(92%,560px);height:150px;transform:translate(-50%,-50%);border-radius:999px;background:radial-gradient(closest-side,rgba(34,211,238,.18),rgba(245,158,11,.06) 60%,transparent 100%);filter:blur(8px);pointer-events:none}
.fx-sln__hud{position:absolute;left:14px;right:14px;top:13px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-sln__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.34);background:rgba(8,9,12,.66);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-sln__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-sln__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-sln__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:12px;padding:46px 12px 26px;width:100%}
.fx-sln__eyebrow{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.24em;color:#F59E0B}
.fx-sln__title{margin:0 0 8px;font-size:clamp(17px,3.4cqw,23px);font-weight:600;letter-spacing:-.035em;line-height:1.15;color:#F4F4F1;text-align:center;text-wrap:balance;min-height:1.2em}
.fx-sln__nav{width:100%;display:flex;justify-content:center}
.fx-sln__track{position:relative;display:flex;align-items:center;gap:4px;padding:7px 9px;border-radius:999px;border:1px solid rgba(244,244,241,.18);background:linear-gradient(180deg,rgba(24,30,40,.92),rgba(10,13,18,.94));box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 24px 48px rgba(0,0,0,.5),0 0 0 1px rgba(34,211,238,.06);max-width:100%}
.fx-sln__item{appearance:none;position:relative;z-index:2;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border:0;border-radius:999px;background:transparent;color:#AEB6C4;font-family:inherit;font-size:13.5px;font-weight:600;letter-spacing:-.02em;cursor:pointer;outline:none;white-space:nowrap;touch-action:manipulation;transition:color .3s,transform .3s cubic-bezier(.2,1.5,.4,1)}
.fx-sln__item[aria-current="page"]{color:#F4F4F1}
.fx-sln__item:active{transform:scale(.95)}
.fx-sln__item:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
@media (hover:hover){
  .fx-sln__item:hover{color:#F4F4F1}
}
.fx-sln__lens{position:absolute;left:0;top:50%;z-index:5;width:84px;height:84px;margin-top:-42px;pointer-events:none;will-change:transform}
.fx-sln__glass{position:absolute;inset:0;border-radius:50%;overflow:hidden;border:1.5px solid rgba(244,244,241,.62);background:radial-gradient(120% 120% at 30% 22%,rgba(244,244,241,.2),rgba(16,26,36,.56) 52%,rgba(5,9,13,.72));box-shadow:inset 0 2px 6px rgba(255,255,255,.28),inset 0 -8px 14px rgba(0,0,0,.5),0 10px 24px rgba(0,0,0,.55),0 0 0 3px rgba(34,211,238,.24),0 0 26px rgba(34,211,238,.24);backdrop-filter:blur(2px) saturate(140%);-webkit-backdrop-filter:blur(2px) saturate(140%)}
.fx-sln__zoombar{position:absolute;top:50%;left:0;display:flex;align-items:center;gap:4px;padding:7px 9px;transform-origin:left center;will-change:transform;pointer-events:none}
.fx-sln__zoom{display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 15px;font-size:13.5px;font-weight:700;letter-spacing:-.02em;color:#F4F4F1;white-space:nowrap}
.fx-sln__flare{position:absolute;left:14px;top:11px;width:26px;height:14px;border-radius:50%;background:rgba(255,255,255,.72);filter:blur(2px);transform:rotate(-28deg);pointer-events:none}
.fx-sln__handle{position:absolute;right:-15px;bottom:-21px;width:11px;height:36px;border-radius:5px;background:linear-gradient(180deg,#FDE68A,#F59E0B 46%,#8A5207);box-shadow:0 4px 10px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.6);transform:rotate(-42deg);transform-origin:50% 12%}
.fx-sln__dots{display:flex;gap:6px;margin-top:4px}
.fx-sln__dot{appearance:none;position:relative;width:44px;height:44px;padding:0;border:0;background:transparent;cursor:pointer;outline:none;touch-action:manipulation}
.fx-sln__dot::before{content:"";position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:rgba(244,244,241,.28);transition:transform .34s cubic-bezier(.2,1.5,.4,1),background .25s,box-shadow .25s}
.fx-sln__dot[aria-pressed="true"]::before{background:#22D3EE;transform:scale(1.5);box-shadow:0 0 12px rgba(34,211,238,.8)}
.fx-sln__dot:focus-visible{outline:2px solid #22D3EE;outline-offset:-6px;border-radius:50%}
@media (hover:hover){
  .fx-sln__dot:hover::before{transform:scale(1.35);background:#F4F4F1}
}
.fx-sln__hint{position:absolute;left:0;right:0;bottom:13px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.62);pointer-events:none}
@container (max-width:440px){
  .fx-sln__item{padding:0 8px;font-size:11.5px}
  .fx-sln__zoom{padding:0 8px;font-size:11.5px}
  .fx-sln__track{gap:1px;padding:5px 6px}
  .fx-sln__zoombar{gap:1px;padding:5px 6px}
  .fx-sln__hint,.fx-sln__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-sln__item,.fx-sln__dot::before{transition:none !important}
}
`;

const twHtml = `
<div class="fx-sln__inner absolute inset-0 grid place-items-center overflow-hidden" data-root>
  <div class="fx-sln__glow pointer-events-none absolute left-1/2 top-[52%] h-[150px] w-[min(92%,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true"></div>

  <div class="fx-sln__hud pointer-events-none absolute inset-x-3.5 top-3 z-[6] flex items-center justify-between gap-2">
    <span class="fx-sln__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SUNLENS NAV</span>
    <span class="fx-sln__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>ACTIVE 01 / 05 · LENS 0 PX</span>
  </div>

  <div class="fx-sln__center relative z-[3] flex w-full flex-col items-center gap-3">
    <p class="fx-sln__eyebrow m-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.24em]">CHAPTER</p>
    <p class="fx-sln__title m-0 mb-2 text-center font-semibold" data-title>Overview — the tide comes in.</p>

    <nav class="fx-sln__nav flex w-full justify-center" aria-label="Primary">
      <div class="fx-sln__track relative flex max-w-full items-center gap-1 rounded-full p-2" data-track>
        <button class="fx-sln__item relative z-[2] inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-index="0" aria-current="page">Overview</button>
        <button class="fx-sln__item relative z-[2] inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-index="1">Work</button>
        <button class="fx-sln__item relative z-[2] inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-index="2">Studio</button>
        <button class="fx-sln__item relative z-[2] inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-index="3">Journal</button>
        <button class="fx-sln__item relative z-[2] inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-index="4">Contact</button>

        <span class="fx-sln__lens pointer-events-none absolute left-0 top-1/2 z-[5] -mt-[42px] size-[84px]" data-lens aria-hidden="true">
          <span class="fx-sln__glass absolute inset-0 overflow-hidden rounded-full">
            <span class="fx-sln__zoombar pointer-events-none absolute left-0 top-1/2 flex items-center gap-1 p-2" data-zoombar>
              <span class="fx-sln__zoom inline-flex h-11 items-center justify-center px-4 font-bold">Overview</span>
              <span class="fx-sln__zoom inline-flex h-11 items-center justify-center px-4 font-bold">Work</span>
              <span class="fx-sln__zoom inline-flex h-11 items-center justify-center px-4 font-bold">Studio</span>
              <span class="fx-sln__zoom inline-flex h-11 items-center justify-center px-4 font-bold">Journal</span>
              <span class="fx-sln__zoom inline-flex h-11 items-center justify-center px-4 font-bold">Contact</span>
            </span>
            <span class="fx-sln__flare pointer-events-none absolute left-3.5 top-[11px] h-3.5 w-[26px] rounded-full"></span>
          </span>
          <span class="fx-sln__handle absolute -bottom-[21px] -right-[15px] h-9 w-[11px] rounded-[5px]"></span>
        </span>
      </div>
    </nav>

    <div class="fx-sln__dots mt-1 flex gap-1.5" role="group" aria-label="Section quick pick">
      <button class="fx-sln__dot relative size-11 cursor-pointer touch-manipulation p-0" type="button" data-pick="0" aria-label="Overview"></button>
      <button class="fx-sln__dot relative size-11 cursor-pointer touch-manipulation p-0" type="button" data-pick="1" aria-label="Work"></button>
      <button class="fx-sln__dot relative size-11 cursor-pointer touch-manipulation p-0" type="button" data-pick="2" aria-label="Studio"></button>
      <button class="fx-sln__dot relative size-11 cursor-pointer touch-manipulation p-0" type="button" data-pick="3" aria-label="Journal"></button>
      <button class="fx-sln__dot relative size-11 cursor-pointer touch-manipulation p-0" type="button" data-pick="4" aria-label="Contact"></button>
    </div>
  </div>

  <p class="fx-sln__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">SPRING k 170 · DAMPING 19 · GLASS CLIPS A 1.6× COPY OF THE TRACK</p>
</div>
`;

const twCss = css;

function setup(root) {
  const track = root.querySelector('[data-track]');
  const lens = root.querySelector('[data-lens]');
  const zoombar = root.querySelector('[data-zoombar]');
  const items = Array.from(root.querySelectorAll('.fx-sln__item'));
  const dots = Array.from(root.querySelectorAll('[data-pick]'));
  const readEl = root.querySelector('[data-read]');
  const titleEl = root.querySelector('[data-title]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const LABELS = ['Overview — the tide comes in.', 'Work — glass, light and interface.', 'Studio — where the glass is cut.', 'Journal — notes from the workshop.', 'Contact — send a signal at dusk.'];
  const ZOOM = 1.45;
  let centers = [0, 0, 0, 0, 0];
  let active = 0, hovered = -1;
  let lensX = 0, lensV = 0, targetX = 0;
  let raf = 0, last = 0, alive = true, ro = null;

  function measure() {
    const trackRect = track.getBoundingClientRect();
    centers = items.map(function (item) {
      const r = item.getBoundingClientRect();
      return r.left - trackRect.left + r.width / 2;
    });
    if (!lensX) { lensX = centers[active] || 0; lensV = 0; }
    targetX = centers[hovered >= 0 ? hovered : active] || lensX;
    render();
  }

  function render() {
    lens.style.transform = 'translate3d(' + (lensX - 42).toFixed(2) + 'px,0,0)';
    zoombar.style.transform = 'translateY(-50%) scale(' + ZOOM + ')';
    zoombar.style.left = (42 - ZOOM * lensX).toFixed(2) + 'px';
    readEl.textContent = 'ACTIVE ' + String(active + 1).padStart(2, '0') + ' / 05 · LENS ' + Math.round(lensX) + ' PX';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.04, Math.max(0.001, (now - last) / 1000));
    last = now;
    lensV += ((targetX - lensX) * 170 - lensV * 19) * dt;
    lensX += lensV * dt;
    render();
    if (Math.abs(targetX - lensX) > 0.15 || Math.abs(lensV) > 1.5) {
      raf = window.requestAnimationFrame(loop);
    } else {
      lensX = targetX; lensV = 0; render();
    }
  }

  function start() {
    if (reduce) { lensX = targetX; render(); return; }
    if (raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function setActive(i) {
    active = Math.max(0, Math.min(items.length - 1, i));
    items.forEach(function (item, idx) {
      if (idx === active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
    dots.forEach(function (d, idx) { d.setAttribute('aria-pressed', idx === active ? 'true' : 'false'); });
    titleEl.textContent = LABELS[active];
    targetX = centers[hovered >= 0 ? hovered : active];
    start();
    render();
  }

  items.forEach(function (item, idx) {
    item.addEventListener('click', function () { hovered = -1; setActive(idx); });
    item.addEventListener('pointerenter', function () { hovered = idx; targetX = centers[idx]; start(); });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        let next = active;
        if (e.key === 'ArrowRight') next = (active + 1) % items.length;
        if (e.key === 'ArrowLeft') next = (active - 1 + items.length) % items.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = items.length - 1;
        hovered = -1;
        setActive(next);
        items[next].focus();
      }
    });
  });

  dots.forEach(function (dot, idx) {
    dot.addEventListener('click', function () { hovered = -1; setActive(idx); });
  });

  track.addEventListener('pointerleave', function () {
    hovered = -1;
    targetX = centers[active];
    start();
  });

  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(track); }
  else window.addEventListener('resize', measure);

  measure();
  setActive(0);
  lensX = centers[0] || 0;
  targetX = lensX;
  render();

  return function () {
    alive = false;
    if (raf) window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sln',
  componentName: 'SunlensNav'
});

export const mount = component.mount;
export const code = component.code;
export default component;

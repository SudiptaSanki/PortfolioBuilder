import { define } from '../_kit.js';

/* 09 — Interactive trace button
   An SVG rounded-rectangle perimeter draws itself around the button on
   hover or keyboard focus, using pathLength=100 and a gradient stroke. Click
   locks the trace in place. */

export const meta = {
  slug: 'interactive-button-trace',
  name: 'Interactive button trace',
  group: 'Prompt, Glow & Trace Buttons',
  blurb: 'A quiet glass button whose rounded SVG perimeter traces itself on hover or focus with a 100-unit gradient stroke, then locks the outline on click.',
  hint: 'hover or Tab to trace · click to hold the stroke · click again to release'
};

const html = `
<div class="fx-ibt__inner" data-root>
  <div class="fx-ibt__wash" aria-hidden="true"></div>
  <div class="fx-ibt__top">
    <span class="fx-ibt__tag"><i aria-hidden="true"></i>SVG TRACE</span>
    <span class="fx-ibt__read" data-read>IDLE · PATH 100</span>
  </div>

  <div class="fx-ibt__center">
    <div class="fx-ibt__ring" aria-hidden="true"><i></i><i></i></div>
    <button class="fx-ibt__btn" type="button" aria-pressed="false" data-trace>
      <svg class="fx-ibt__svg" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="fx-ibt-grad" x1="0" y1="0" x2="1" y2="0.7">
            <stop offset="0" stop-color="#7EF2C6" />
            <stop offset="0.52" stop-color="#67D4FF" />
            <stop offset="1" stop-color="#B7A4FF" />
          </linearGradient>
        </defs>
        <rect class="fx-ibt__base" x="1" y="1" width="100%" height="100%" rx="20" pathLength="100" />
        <rect class="fx-ibt__trace" x="1" y="1" width="100%" height="100%" rx="20" pathLength="100" />
      </svg>
      <span class="fx-ibt__shine" aria-hidden="true"></span>
      <span class="fx-ibt__label" data-label>Trace the edge</span>
      <span class="fx-ibt__arrow" aria-hidden="true">
        <svg viewBox="0 0 18 18" width="16" height="16" fill="none"><path d="M3.6 9h10M9.8 4.8 14 9l-4.2 4.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
    </button>
    <div class="fx-ibt__caption">
      <span class="fx-ibt__step"><i aria-hidden="true"></i><b data-caption>Hover or focus to draw</b></span>
      <span class="fx-ibt__meta">stroke-dashoffset · 0.72s</span>
    </div>
  </div>

  <p class="fx-ibt__hint">HOVER OR TAB TO TRACE · CLICK TO HOLD · CLICK AGAIN TO RELEASE</p>
</div>
`;

const css = `
.fx-ibt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0D16;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-ibt,.fx-ibt *,.fx-ibt *::before,.fx-ibt *::after{box-sizing:border-box}
.fx-ibt__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 22px 22px}
.fx-ibt__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(60% 56% at 24% 20%,rgba(103,212,255,.14),transparent 66%),radial-gradient(62% 58% at 80% 82%,rgba(126,242,198,.13),transparent 66%),radial-gradient(44% 42% at 52% 52%,rgba(183,164,255,.08),transparent 72%)}
.fx-ibt__wash::after{content:"";position:absolute;inset:0;opacity:.24;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:25px 25px;mask-image:radial-gradient(68% 68% at 50% 50%,#000,transparent 80%)}
.fx-ibt__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:4;pointer-events:none}
.fx-ibt__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-ibt__tag i{width:5px;height:5px;border-radius:50%;background:#67D4FF;box-shadow:0 0 10px #67D4FF}
.fx-ibt__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#67D4FF}

.fx-ibt__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:22px}
.fx-ibt__ring{position:absolute;left:50%;top:40%;width:min(74cqw,340px);aspect-ratio:1.7;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;
  background:radial-gradient(closest-side,rgba(103,212,255,.15),transparent 72%);filter:blur(16px)}
.fx-ibt__ring i{position:absolute;border-radius:50%;border:1px solid rgba(246,248,253,.1)}
.fx-ibt__ring i:first-child{inset:12% 4%}
.fx-ibt__ring i:last-child{inset:24% 12%;border-color:rgba(126,242,198,.14)}

.fx-ibt__btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;width:min(72cqw,282px);height:64px;padding:0 24px;border-radius:20px;appearance:none;border:0;cursor:pointer;outline:none;
  color:#F6F8FD;font:600 14.5px 'Switzer',system-ui,sans-serif;letter-spacing:-.015em;
  background:linear-gradient(180deg,rgba(28,37,61,.88),rgba(13,18,33,.94));
  box-shadow:0 18px 34px rgba(0,0,0,.36);
  transition:transform .36s cubic-bezier(.2,1.45,.4,1),box-shadow .36s,background .4s}
.fx-ibt__btn:hover{transform:translateY(-2px);box-shadow:0 22px 40px rgba(0,0,0,.44)}
.fx-ibt__btn:active{transform:translateY(0) scale(.97);transition-duration:.1s}
.fx-ibt__btn:focus-visible{outline:2px solid #67D4FF;outline-offset:5px}
.fx-ibt__svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:3}
.fx-ibt__base,.fx-ibt__trace{x:1px;y:1px;width:calc(100% - 2px);height:calc(100% - 2px);rx:20px}
.fx-ibt__base{fill:none;stroke:rgba(246,248,253,.16);stroke-width:1.4;vector-effect:non-scaling-stroke}
.fx-ibt__trace{fill:none;stroke:url(#fx-ibt-grad);stroke-width:2.4;stroke-linecap:round;vector-effect:non-scaling-stroke;
  stroke-dasharray:100;stroke-dashoffset:100;
  transition:stroke-dashoffset .72s cubic-bezier(.3,.72,.3,1),stroke-width .3s;
  filter:drop-shadow(0 0 7px rgba(103,212,255,.55))}
.fx-ibt__btn:hover .fx-ibt__trace,.fx-ibt__btn:focus-visible .fx-ibt__trace,.fx-ibt.is-locked .fx-ibt__trace{stroke-dashoffset:0}
.fx-ibt__btn:hover .fx-ibt__trace{stroke-width:3}
.fx-ibt__btn:not(:hover):not(:focus-visible) .fx-ibt__trace{transition:stroke-dashoffset .5s cubic-bezier(.4,0,.6,1),stroke-width .3s}
.fx-ibt__shine{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;z-index:1}
.fx-ibt__shine::after{content:"";position:absolute;inset:0;border-radius:inherit;
  background:radial-gradient(160px circle at var(--mx,30%) var(--my,24%),rgba(126,242,198,.2),rgba(103,212,255,.06) 42%,transparent 68%);opacity:.7;transition:opacity .35s}
.fx-ibt__btn:hover .fx-ibt__shine::after{opacity:1}
.fx-ibt.is-locked .fx-ibt__shine::after{opacity:1;background:radial-gradient(160px circle at var(--mx,30%) var(--my,24%),rgba(126,242,198,.32),rgba(103,212,255,.1) 44%,transparent 70%)}
.fx-ibt.is-locked .fx-ibt__btn{background:linear-gradient(180deg,rgba(24,54,57,.9),rgba(11,27,32,.95));box-shadow:0 18px 34px rgba(0,0,0,.38),0 0 26px rgba(126,242,198,.18)}
.fx-ibt__label{position:relative;z-index:2;transition:letter-spacing .35s}
.fx-ibt__btn:hover .fx-ibt__label{letter-spacing:.005em}
.fx-ibt__arrow{position:relative;z-index:2;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;color:#67D4FF;
  background:rgba(103,212,255,.08);border:1px solid rgba(103,212,255,.2);transition:transform .36s cubic-bezier(.2,1.55,.4,1),background .3s,color .3s}
.fx-ibt__btn:hover .fx-ibt__arrow{transform:translateX(3px) rotate(-4deg);background:rgba(103,212,255,.18);color:#C9FFF3}
.fx-ibt.is-locked .fx-ibt__arrow{transform:rotate(42deg);background:rgba(126,242,198,.2);color:#7EF2C6}

.fx-ibt__caption{display:flex;align-items:center;gap:12px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;color:#7E8AA4}
.fx-ibt__step{display:inline-flex;align-items:center;gap:7px;color:#B9C3D7}
.fx-ibt__step i{width:6px;height:6px;border-radius:50%;background:#67D4FF;box-shadow:0 0 10px rgba(103,212,255,.8);transition:transform .35s cubic-bezier(.2,1.6,.4,1),background .3s}
.fx-ibt__step b{font-weight:400}
.fx-ibt.is-tracing .fx-ibt__step i{background:#7EF2C6;box-shadow:0 0 12px rgba(126,242,198,.9);transform:scale(1.3)}
.fx-ibt.is-locked .fx-ibt__step b{color:#D9FFF3}
.fx-ibt__meta{color:#66728C}
.fx-ibt__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@container (max-width:420px){
  .fx-ibt__inner{padding:44px 14px 18px}
  .fx-ibt__btn{width:min(78cqw,256px);height:60px;font-size:13.5px}
  .fx-ibt__caption{flex-direction:column;gap:6px}
  .fx-ibt__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-ibt__btn,.fx-ibt__trace,.fx-ibt__label,.fx-ibt__arrow,.fx-ibt__step i,.fx-ibt__shine::after{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ibt__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-ibt__wash pointer-events-none absolute inset-0 bg-[radial-gradient(60%_56%_at_24%_20%,rgba(103,212,255,0.14),transparent_66%),radial-gradient(62%_58%_at_80%_82%,rgba(126,242,198,0.13),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[4] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#67D4FF] shadow-[0_0_10px_#67D4FF]" aria-hidden="true"></i>SVG TRACE</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#67D4FF]" data-read>IDLE · PATH 100</span>
  </div>

  <div class="relative z-[3] flex flex-col items-center gap-[22px]">
    <div class="pointer-events-none absolute left-1/2 top-[40%] aspect-[1.7] w-[min(74cqw,340px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(103,212,255,0.15),transparent_72%)] blur-2xl" aria-hidden="true"></div>
    <button class="fx-ibt__btn relative inline-flex h-16 w-[min(72cqw,282px)] cursor-pointer appearance-none items-center justify-center gap-2.5 rounded-[20px] border-0 bg-[linear-gradient(180deg,rgba(28,37,61,0.88),rgba(13,18,33,0.94))] px-6 text-[14.5px] font-semibold text-[#F6F8FD] outline-none" type="button" aria-pressed="false" data-trace>
      <svg class="fx-ibt__svg pointer-events-none absolute inset-0 z-[3] h-full w-full overflow-visible" aria-hidden="true" focusable="false">
        <defs><linearGradient id="fx-ibt-grad" x1="0" y1="0" x2="1" y2="0.7"><stop offset="0" stop-color="#7EF2C6" /><stop offset="0.52" stop-color="#67D4FF" /><stop offset="1" stop-color="#B7A4FF" /></linearGradient></defs>
        <rect class="fx-ibt__base" x="1" y="1" width="100%" height="100%" rx="20" pathLength="100" />
        <rect class="fx-ibt__trace" x="1" y="1" width="100%" height="100%" rx="20" pathLength="100" />
      </svg>
      <span class="fx-ibt__shine pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-[20px]" aria-hidden="true"></span>
      <span class="relative z-[2]" data-label>Trace the edge</span>
      <span class="fx-ibt__arrow relative z-[2] grid size-[26px] place-items-center rounded-full border border-[#67D4FF]/20 bg-[#67D4FF]/10 text-[#67D4FF]" aria-hidden="true"><svg viewBox="0 0 18 18" width="16" height="16" fill="none"><path d="M3.6 9h10M9.8 4.8 14 9l-4.2 4.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </button>
    <div class="flex items-center gap-3 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em] text-[#7E8AA4]">
      <span class="fx-ibt__step inline-flex items-center gap-[7px] text-[#B9C3D7]"><i class="size-1.5 rounded-full bg-[#67D4FF]" aria-hidden="true"></i><b class="font-normal" data-caption>Hover or focus to draw</b></span>
      <span class="text-[#66728C]">stroke-dashoffset · 0.72s</span>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">HOVER OR TAB TO TRACE · CLICK TO HOLD · CLICK AGAIN TO RELEASE</p>
</div>
`;

const twCss = `
.fx-ibt__btn{box-shadow:0 18px 34px rgba(0,0,0,0.36);transition:transform 0.36s cubic-bezier(0.2,1.45,0.4,1),box-shadow 0.36s,background 0.4s}
.fx-ibt__btn:hover{transform:translateY(-2px);box-shadow:0 22px 40px rgba(0,0,0,0.44)}
.fx-ibt__btn:active{transform:translateY(0) scale(0.97);transition-duration:0.1s}
.fx-ibt__btn:focus-visible{outline:2px solid #67D4FF;outline-offset:5px}
.fx-ibt__base,.fx-ibt__trace{x:1px;y:1px;width:calc(100% - 2px);height:calc(100% - 2px);rx:20px}
.fx-ibt__base{fill:none;stroke:rgba(246,248,253,0.16);stroke-width:1.4;vector-effect:non-scaling-stroke}
.fx-ibt__trace{fill:none;stroke:url(#fx-ibt-grad);stroke-width:2.4;stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-dasharray:100;stroke-dashoffset:100;transition:stroke-dashoffset 0.72s cubic-bezier(0.3,0.72,0.3,1),stroke-width 0.3s;filter:drop-shadow(0 0 7px rgba(103,212,255,0.55))}
.fx-ibt__btn:hover .fx-ibt__trace,.fx-ibt__btn:focus-visible .fx-ibt__trace,.fx-ibt.is-locked .fx-ibt__trace{stroke-dashoffset:0}
.fx-ibt__btn:hover .fx-ibt__trace{stroke-width:3}
.fx-ibt__btn:not(:hover):not(:focus-visible) .fx-ibt__trace{transition:stroke-dashoffset 0.5s cubic-bezier(0.4,0,0.6,1),stroke-width 0.3s}
.fx-ibt__shine::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(160px circle at var(--mx,30%) var(--my,24%),rgba(126,242,198,0.2),rgba(103,212,255,0.06) 42%,transparent 68%);opacity:0.7;transition:opacity 0.35s}
.fx-ibt__btn:hover .fx-ibt__shine::after{opacity:1}
.fx-ibt.is-locked .fx-ibt__shine::after{opacity:1;background:radial-gradient(160px circle at var(--mx,30%) var(--my,24%),rgba(126,242,198,0.32),rgba(103,212,255,0.1) 44%,transparent 70%)}
.fx-ibt.is-locked .fx-ibt__btn{background:linear-gradient(180deg,rgba(24,54,57,0.9),rgba(11,27,32,0.95));box-shadow:0 18px 34px rgba(0,0,0,0.38),0 0 26px rgba(126,242,198,0.18)}
.fx-ibt__label{transition:letter-spacing 0.35s}
.fx-ibt__btn:hover .fx-ibt__label{letter-spacing:0.005em}
.fx-ibt__arrow{transition:transform 0.36s cubic-bezier(0.2,1.55,0.4,1),background 0.3s,color 0.3s}
.fx-ibt__btn:hover .fx-ibt__arrow{transform:translateX(3px) rotate(-4deg);background:rgba(103,212,255,0.18);color:#C9FFF3}
.fx-ibt.is-locked .fx-ibt__arrow{transform:rotate(42deg);background:rgba(126,242,198,0.2);color:#7EF2C6}
.fx-ibt__step i{transition:transform 0.35s cubic-bezier(0.2,1.6,0.4,1),background 0.3s}
.fx-ibt.is-tracing .fx-ibt__step i{background:#7EF2C6;box-shadow:0 0 12px rgba(126,242,198,0.9);transform:scale(1.3)}
.fx-ibt.is-locked .fx-ibt__step b{color:#D9FFF3}
@media (prefers-reduced-motion:reduce){.fx-ibt__btn,.fx-ibt__trace,.fx-ibt__label,.fx-ibt__arrow,.fx-ibt__step i,.fx-ibt__shine::after{transition:none !important}}
`;

function setup(root) {
  const btn = root.querySelector('[data-trace]');
  const label = root.querySelector('[data-label]');
  const read = root.querySelector('[data-read]');
  const caption = root.querySelector('[data-caption]');

  let locked = false;

  function paint() {
    const tracing = locked || btn.matches(':hover') || document.activeElement === btn;
    root.classList.toggle('is-locked', locked);
    root.classList.toggle('is-tracing', tracing);
    btn.setAttribute('aria-pressed', locked ? 'true' : 'false');
    label.textContent = locked ? 'Edge traced' : 'Trace the edge';
    read.textContent = locked ? 'LOCKED · STROKE HELD' : tracing ? 'TRACING · 100%' : 'IDLE · PATH 100';
    caption.textContent = locked ? 'Stroke held · click to release' : tracing ? 'Drawing the perimeter' : 'Hover or focus to draw';
  }

  function onClick() {
    locked = !locked;
    paint();
  }
  function onEnter() { paint(); }
  function onLeave() { paint(); }
  function onFocus() { paint(); }
  function onBlur() { paint(); }
  function onMove(event) {
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty('--mx', Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)).toFixed(1) + '%');
    btn.style.setProperty('--my', Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)).toFixed(1) + '%');
  }

  btn.addEventListener('click', onClick);
  btn.addEventListener('pointerenter', onEnter);
  btn.addEventListener('pointerleave', onLeave);
  btn.addEventListener('focus', onFocus);
  btn.addEventListener('blur', onBlur);
  btn.addEventListener('pointermove', onMove);
  paint();

  return () => {
    btn.removeEventListener('click', onClick);
    btn.removeEventListener('pointerenter', onEnter);
    btn.removeEventListener('pointerleave', onLeave);
    btn.removeEventListener('focus', onFocus);
    btn.removeEventListener('blur', onBlur);
    btn.removeEventListener('pointermove', onMove);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ibt',
  componentName: 'InteractiveButtonTrace'
});

export const mount = component.mount;
export const code = component.code;
export default component;

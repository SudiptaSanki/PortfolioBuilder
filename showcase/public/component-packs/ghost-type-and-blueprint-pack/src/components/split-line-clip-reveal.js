import { define } from '../_kit.js';

/* 05 — Split-line clip reveal
   Three lines held behind their own baselines. Each unmasks upward from a
   clip edge, 90ms apart, with a hairline rule drawing under the block. */

export const meta = {
  slug: 'split-line-clip-reveal',
  name: 'Split-line clip reveal',
  group: 'Ghost Type & Kinetic Text',
  blurb: 'Every line waits behind its own baseline and unmasks upward, 90ms apart, while a hairline rule draws under the block. Replay it from the button.',
  hint: 'press replay'
};

const html = `
<div class="gx-cl__stage" data-stage>
  <div class="gx-cl__top"><span>REVEAL / 05</span><span>3 LINES · 90MS</span></div>
  <div class="gx-cl__body" data-body>
    <div class="gx-cl__mask"><span class="gx-cl__line">Cut along the</span></div>
    <div class="gx-cl__mask"><span class="gx-cl__line gx-cl__line--accent">baseline,</span></div>
    <div class="gx-cl__mask"><span class="gx-cl__line">then let it rise.</span></div>
  </div>
  <svg class="gx-cl__rule" viewBox="0 0 400 4" preserveAspectRatio="none" aria-hidden="true">
    <line x1="0" y1="2" x2="400" y2="2" data-rule />
  </svg>
  <div class="gx-cl__foot">
    <button class="gx-cl__btn" type="button" data-replay><span>Replay</span></button>
    <span data-state>IN · 0.00S</span>
  </div>
</div>
`;

const css = `
.gx-cl{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(130% 120% at 0% 0%,#161819 0%,#0E0F10 58%,#090A0A 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-cl *,.gx-cl *::before,.gx-cl *::after{box-sizing:border-box}
.gx-cl__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 22px}
.gx-cl__top,.gx-cl__foot{position:absolute;left:20px;right:20px;display:flex;align-items:center;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-cl__top{top:16px}
.gx-cl__foot{bottom:16px}
.gx-cl__foot [data-state]{color:#7FD8E8}
.gx-cl__body{display:flex;flex-direction:column;gap:2px;margin-top:6px}
.gx-cl__mask{overflow:hidden;padding-bottom:.06em}
.gx-cl__line{display:block;font-size:clamp(34px,9.6cqi,62px);font-weight:500;letter-spacing:-.045em;line-height:1.04;
  transform:translateY(116%);clip-path:inset(0 0 100% 0);will-change:transform,clip-path;
  transition:transform .92s cubic-bezier(.16,1,.3,1),clip-path .92s cubic-bezier(.16,1,.3,1)}
.gx-cl__line--accent{color:#7FD8E8}
.gx-cl__mask:nth-child(2) .gx-cl__line{transition-delay:90ms}
.gx-cl__mask:nth-child(3) .gx-cl__line{transition-delay:180ms}
.gx-cl__body.is-in .gx-cl__line{transform:none;clip-path:inset(0 0 -.14em 0)}
.gx-cl__rule{position:absolute;left:22px;width:38%;height:2px;bottom:auto;top:calc(50% + 92px)}
.gx-cl__rule line{stroke:#7FD8E8;stroke-width:1.4;stroke-dasharray:400;stroke-dashoffset:400;
  transition:stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1) .18s}
.gx-cl__body.is-in ~ .gx-cl__rule line{stroke-dashoffset:0}
.gx-cl__btn{appearance:none;border:1px solid rgba(237,235,230,.22);background:transparent;color:#EDEBE6;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.18em;text-transform:uppercase;
  padding:10px 13px;min-height:34px;cursor:pointer;border-radius:2px;transition:background .3s,color .3s,border-color .3s}
.gx-cl__btn:hover{background:#EDEBE6;color:#0E0E0E;border-color:#EDEBE6}
.gx-cl__btn:active{transform:translateY(1px)}
.gx-cl__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #7FD8E8}
@media (max-width:520px){.gx-cl__rule{top:auto;bottom:74px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden bg-[#0E0E0E] px-5 text-[#EDEBE6] [container-type:inline-size]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>REVEAL / 05</span><span>3 LINES · 90MS</span>
  </div>
  <div class="mt-1.5 flex flex-col gap-0.5" data-body>
    <div class="overflow-hidden pb-[0.06em]"><span class="block text-[clamp(34px,9.6cqi,62px)] font-medium leading-[1.04] tracking-[-0.045em]">Cut along the</span></div>
    <div class="overflow-hidden pb-[0.06em]"><span class="block text-[clamp(34px,9.6cqi,62px)] font-medium leading-[1.04] tracking-[-0.045em] text-[#7FD8E8]">baseline,</span></div>
    <div class="overflow-hidden pb-[0.06em]"><span class="block text-[clamp(34px,9.6cqi,62px)] font-medium leading-[1.04] tracking-[-0.045em]">then let it rise.</span></div>
  </div>
  <div class="absolute left-5 top-[calc(50%+92px)] h-px w-[38%] origin-left scale-x-0 bg-[#7FD8E8] transition-transform duration-[1000ms] ease-[cubic-bezier(.16,1,.3,1)]" data-rule></div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <button class="pointer-events-auto min-h-[34px] cursor-pointer rounded-[2px] border border-[rgba(237,235,230,0.22)] bg-transparent px-3.5 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#EDEBE6] transition-colors hover:bg-[#EDEBE6] hover:text-[#0E0E0E] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#7FD8E8]" type="button" data-replay><span>Replay</span></button>
    <span class="text-[#7FD8E8]" data-state>IN · 0.00S</span>
  </div>
</div>
`;

const twCss = `
.gx-cl{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-cl [data-body] span{transform:translateY(116%);clip-path:inset(0 0 100% 0);will-change:transform,clip-path;
  transition:transform .92s cubic-bezier(.16,1,.3,1),clip-path .92s cubic-bezier(.16,1,.3,1)}
.gx-cl [data-body] > div:nth-child(2) span{transition-delay:90ms}
.gx-cl [data-body] > div:nth-child(3) span{transition-delay:180ms}
.gx-cl [data-body].is-in span{transform:none;clip-path:inset(0 0 -.14em 0)}
.gx-cl [data-body].is-in ~ [data-rule]{transform:scaleX(1)}
`;

function setup(root) {
  const body = root.querySelector('[data-body]');
  const replay = root.querySelector('[data-replay]');
  const state = root.querySelector('[data-state]');
  if (!body) return () => {};
  const ac = new AbortController();
  let started = 0;
  let timer = 0;
  let tick = 0;
  let observer = null;

  const run = () => {
    body.classList.remove('is-in');
    void body.offsetWidth;
    body.classList.add('is-in');
    started = performance.now();
    if (state) state.textContent = 'IN · 0.00S';
    if (tick) cancelAnimationFrame(tick);
    const loop = () => {
      if (!started) return;
      const elapsed = (performance.now() - started) / 1000;
      if (state) state.textContent = (elapsed < 1.35 ? 'IN · ' : 'SET · ') + elapsed.toFixed(2) + 'S';
      if (elapsed < 2.2) tick = requestAnimationFrame(loop);
    };
    tick = requestAnimationFrame(loop);
  };

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { run(); if (observer) observer.disconnect(); } });
    }, { threshold: 0.35 });
    observer.observe(root);
  } else {
    timer = window.setTimeout(run, 120);
  }

  if (replay) replay.addEventListener('click', run, { signal: ac.signal });

  return () => {
    ac.abort();
    if (observer) observer.disconnect();
    if (timer) clearTimeout(timer);
    if (tick) cancelAnimationFrame(tick);
    body.classList.remove('is-in');
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-cl',
  componentName: 'SplitLineClipReveal'
});

export const mount = component.mount;
export const code = component.code;
export default component;

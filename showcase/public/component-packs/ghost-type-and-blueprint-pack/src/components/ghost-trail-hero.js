import { define } from '../_kit.js';

/* 01 — Ghost trail hero
   A display word with four lagging copies. Each copy trails the pointer at
   its own depth, so the word smears instead of moving as one block. */

export const meta = {
  slug: 'ghost-trail-hero',
  name: 'Ghost trail hero',
  group: 'Ghost Type & Kinetic Text',
  blurb: 'Five copies of one display word. Each trails the pointer at its own depth and settles back to a stack, so the headline smears like a long exposure.',
  hint: 'move · click to kick'
};

const html = `
<div class="gx-gt__stage" data-stage tabindex="0" role="group" aria-label="Ghost trail headline. The word GHOST echoes behind the pointer.">
  <div class="gx-gt__top"><span>DISPLAY / 01</span><span>4 TRAILS · PT 240</span></div>
  <div class="gx-gt__stack">
    <span class="gx-gt__copy" data-copy>GHOST</span>
    <span class="gx-gt__copy" data-copy>GHOST</span>
    <span class="gx-gt__copy" data-copy>GHOST</span>
    <span class="gx-gt__copy" data-copy>GHOST</span>
    <span class="gx-gt__copy gx-gt__copy--front" data-copy>GHOST</span>
  </div>
  <div class="gx-gt__base"><span>TYPE</span><i class="gx-gt__dot"></i><span>THAT LINGERS</span></div>
  <div class="gx-gt__hint">MOVE THE POINTER</div>
</div>
`;

const css = `
.gx-gt{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(120% 110% at 50% 0%,#171717 0%,#0E0E0E 56%,#080808 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-gt *,.gx-gt *::before,.gx-gt *::after{box-sizing:border-box}
.gx-gt__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;outline:none;isolation:isolate}
.gx-gt__stage:focus-visible{box-shadow:inset 0 0 0 1px #7FD8E8}
.gx-gt__top,.gx-gt__base{position:absolute;left:20px;right:20px;display:flex;align-items:center;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#7C7D78}
.gx-gt__top{top:16px}
.gx-gt__base{bottom:16px;justify-content:flex-start;gap:10px;color:#A8A9A3}
.gx-gt__dot{width:5px;height:5px;border-radius:50%;background:#7FD8E8;box-shadow:0 0 10px #7FD8E8}
.gx-gt__hint{position:absolute;right:20px;bottom:16px;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;
  letter-spacing:.18em;color:#5C5D58;transition:color .3s ease}
.gx-gt__stage:hover .gx-gt__hint{color:#7FD8E8}
.gx-gt__stack{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.gx-gt__copy{position:absolute;white-space:nowrap;font-size:clamp(56px,30cqi,150px);font-weight:500;letter-spacing:-.055em;
  line-height:.82;color:transparent;-webkit-text-stroke:1px rgba(237,235,230,.30);will-change:transform;user-select:none}
.gx-gt__copy:nth-child(1){opacity:.16}
.gx-gt__copy:nth-child(2){opacity:.30}
.gx-gt__copy:nth-child(3){opacity:.48}
.gx-gt__copy:nth-child(4){opacity:.72;-webkit-text-stroke-color:rgba(127,216,232,.42)}
.gx-gt__copy--front{color:#EDEBE6;-webkit-text-stroke:0;text-shadow:0 0 42px rgba(237,235,230,.14)}
.gx-gt__stage::after{content:"";position:absolute;left:50%;bottom:24%;width:58%;height:1px;transform:translateX(-50%);
  background:linear-gradient(90deg,transparent,rgba(237,235,230,.14),transparent)}
@media (max-width:520px){.gx-gt__top,.gx-gt__base span{letter-spacing:.1em}.gx-gt__copy{letter-spacing:-.07em}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden bg-[#0E0E0E] text-[#EDEBE6] [container-type:inline-size]" data-stage tabindex="0" role="group" aria-label="Ghost trail headline. The word GHOST echoes behind the pointer.">
  <div class="pointer-events-none absolute inset-x-5 top-4 flex items-center justify-between font-mono text-[9px] tracking-[0.16em] text-[#7C7D78]">
    <span>DISPLAY / 01</span><span>4 TRAILS · PT 240</span>
  </div>
  <div class="absolute inset-0 flex items-center justify-center">
    <span class="absolute select-none whitespace-nowrap font-medium leading-[0.82] tracking-[-0.055em] text-transparent opacity-[0.16] [-webkit-text-stroke:1px_rgba(237,235,230,0.30)] text-[clamp(56px,30cqi,150px)]" data-copy>GHOST</span>
    <span class="absolute select-none whitespace-nowrap font-medium leading-[0.82] tracking-[-0.055em] text-transparent opacity-30 [-webkit-text-stroke:1px_rgba(237,235,230,0.30)] text-[clamp(56px,30cqi,150px)]" data-copy>GHOST</span>
    <span class="absolute select-none whitespace-nowrap font-medium leading-[0.82] tracking-[-0.055em] text-transparent opacity-[0.48] [-webkit-text-stroke:1px_rgba(237,235,230,0.30)] text-[clamp(56px,30cqi,150px)]" data-copy>GHOST</span>
    <span class="absolute select-none whitespace-nowrap font-medium leading-[0.82] tracking-[-0.055em] text-transparent opacity-[0.72] [-webkit-text-stroke:1px_rgba(127,216,232,0.42)] text-[clamp(56px,30cqi,150px)]" data-copy>GHOST</span>
    <span class="absolute select-none whitespace-nowrap font-medium leading-[0.82] tracking-[-0.055em] text-[#EDEBE6] drop-shadow-[0_0_42px_rgba(237,235,230,0.14)] text-[clamp(56px,30cqi,150px)]" data-copy>GHOST</span>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex items-center gap-2.5 font-mono text-[9px] tracking-[0.16em] text-[#A8A9A3]">
    <span>TYPE</span><i class="h-[5px] w-[5px] rounded-full bg-[#7FD8E8] shadow-[0_0_10px_#7FD8E8]"></i><span>THAT LINGERS</span>
  </div>
  <div class="pointer-events-none absolute bottom-4 right-5 font-mono text-[9px] tracking-[0.18em] text-[#5C5D58]">MOVE THE POINTER</div>
</div>
`;

const twCss = `
.gx-gt-turn-a::after,.gx-gt-turn-b::after{content:""}
div[data-gx="ghost-trail-hero"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const copies = Array.from(root.querySelectorAll('[data-copy]'));
  if (!stage || !copies.length) return () => {};
  const ac = new AbortController();
  const pos = copies.map(() => ({ x: 0, y: 0 }));
  let tx = 0;
  let ty = 0;
  let shock = 0;
  let last = performance.now();
  let clock = 0;
  let raf = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  };
  const leave = () => { tx = 0; ty = 0; };
  const kick = () => { shock = 1; };
  const key = (event) => {
    if (event.key === 'ArrowLeft') tx = -1;
    else if (event.key === 'ArrowRight') tx = 1;
    else if (event.key === 'Enter' || event.key === ' ') kick();
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', leave, { signal: ac.signal });
  stage.addEventListener('pointerdown', kick, { signal: ac.signal });
  stage.addEventListener('keydown', key, { signal: ac.signal });

  const frame = (now) => {
    const dt = Math.min(48, now - last) / 16.667;
    last = now;
    clock += dt * 0.016;
    shock *= Math.pow(0.9, dt);

    copies.forEach((el, index) => {
      const depth = index + 1;
      const weight = index / copies.length;
      const idle = reduce ? 0 : Math.sin(clock * 1.1 + index * 0.75) * 2.4;
      const rest = index - (copies.length - 1);
      const goalX = rest * 6 + (reduce ? 0 : tx * 15 * depth + shock * 30 * depth);
      const goalY = rest * 3 + (reduce ? 0 : ty * 9 * depth + idle * weight);
      pos[index].x += (goalX - pos[index].x) * 0.13 * dt;
      pos[index].y += (goalY - pos[index].y) * 0.13 * dt;
      const rotate = reduce ? 0 : pos[index].x * 0.10 * weight;
      const skew = reduce ? 0 : -pos[index].x * 0.32 * weight;
      el.style.transform = 'translate3d(' + pos[index].x.toFixed(2) + 'px,' + pos[index].y.toFixed(2) + 'px,0) rotate(' + rotate.toFixed(2) + 'deg) skewX(' + skew.toFixed(2) + 'deg)';
    });
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    copies.forEach((el) => { el.style.transform = ''; });
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-gt',
  componentName: 'GhostTrailHero'
});

export const mount = component.mount;
export const code = component.code;
export default component;

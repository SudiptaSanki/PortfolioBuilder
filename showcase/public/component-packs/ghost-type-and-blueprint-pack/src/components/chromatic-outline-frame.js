import { define } from '../_kit.js';

/* 18 — Chromatic outline frame
   One frame, three colour channels. The outlines separate with the pointer
   and snap back to register on release; press for a short registration glitch. */

export const meta = {
  slug: 'chromatic-outline-frame',
  name: 'Chromatic outline frame',
  group: 'Surface Warp & Paper Physics',
  blurb: 'One frame, three colour channels. The outlines separate with the pointer, snap back into register on release, and glitch for a beat on press.',
  hint: 'move to split · click to glitch'
};

const html = `
<div class="gx-co__stage" data-stage tabindex="0" role="group" aria-label="Chromatic outline frame: three colour channel outlines separating around a plate">
  <div class="gx-co__top"><span>CHROMA / 18</span><span>3 CHANNELS</span></div>
  <div class="gx-co__frame" data-frame>
    <span class="gx-co__ghost gx-co__ghost--c" aria-hidden="true"></span>
    <span class="gx-co__ghost gx-co__ghost--m" aria-hidden="true"></span>
    <span class="gx-co__ghost gx-co__ghost--y" aria-hidden="true"></span>
    <div class="gx-co__art" data-art>
      <span class="gx-co__disc" aria-hidden="true"></span>
      <span class="gx-co__disc gx-co__disc--b" aria-hidden="true"></span>
      <span class="gx-co__bars" aria-hidden="true"></span>
      <span class="gx-co__stamp">C / 18</span>
      <span class="gx-co__note">OFFSET PRINT · REV A</span>
    </div>
    <div class="gx-co__cap"><span>CHROMATIC OUTLINE</span><span data-read>0.0 PX</span></div>
  </div>
  <div class="gx-co__foot"><span>MOVE TO SPLIT · CLICK TO GLITCH</span><span>REGISTER 1.0</span></div>
</div>
`;

const css = `
.gx-co{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(120% 130% at 50% 10%,#16181A 0%,#0E0F10 56%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-co *,.gx-co *::before,.gx-co *::after{box-sizing:border-box}
.gx-co__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;outline:none}
.gx-co__stage:focus-visible{box-shadow:inset 0 0 0 1px #7FD8E8}
.gx-co__top,.gx-co__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873;pointer-events:none}
.gx-co__top{top:16px}
.gx-co__foot{bottom:16px}
.gx-co__frame{position:relative;width:calc(100% - 56px);height:calc(100% - 92px);max-width:420px;--gx:0px;--gy:0px}
.gx-co__ghost{position:absolute;inset:0;border:1px solid;pointer-events:none;will-change:transform}
.gx-co__ghost--c{border-color:#7FD8E8;transform:translate(calc(var(--gx) * 1),calc(var(--gy) * 1));mix-blend-mode:screen}
.gx-co__ghost--m{border-color:#E86FA6;transform:translate(calc(var(--gx) * -1.35),calc(var(--gy) * -0.7));mix-blend-mode:screen}
.gx-co__ghost--y{border-color:#E3A65C;transform:translate(calc(var(--gx) * 0.7),calc(var(--gy) * 1.35));mix-blend-mode:screen}
.gx-co__art{position:absolute;inset:13px;overflow:hidden;background:linear-gradient(150deg,#1C2224,#0E1112 60%,#0A0C0D);
  border:1px solid rgba(237,235,230,.08)}
.gx-co__art::before{content:"";position:absolute;inset:0;
  background-image:repeating-linear-gradient(90deg,rgba(237,235,230,.055) 0 1px,transparent 1px 22px),
    repeating-linear-gradient(0deg,rgba(237,235,230,.055) 0 1px,transparent 1px 22px)}
.gx-co__disc{position:absolute;width:62%;aspect-ratio:1;left:12%;top:14%;border-radius:50%;
  background:radial-gradient(circle at 34% 30%,rgba(127,216,232,.5),rgba(127,216,232,.06) 58%,transparent 66%);
  border:1px solid rgba(127,216,232,.35)}
.gx-co__disc--b{left:auto;right:-6%;top:42%;width:52%;
  background:radial-gradient(circle at 40% 34%,rgba(227,166,92,.42),rgba(227,166,92,.05) 60%,transparent 68%);
  border-color:rgba(227,166,92,.32)}
.gx-co__bars{position:absolute;left:0;right:0;bottom:26%;height:1px;background:rgba(237,235,230,.22)}
.gx-co__bars::before,.gx-co__bars::after{content:"";position:absolute;left:0;right:0;height:1px;background:rgba(237,235,230,.1)}
.gx-co__bars::before{top:-14px}
.gx-co__bars::after{top:14px}
.gx-co__stamp{position:absolute;left:12px;bottom:10px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.18em;color:#EDEBE6}
.gx-co__note{position:absolute;right:12px;top:10px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.14em;color:#8C8D87}
.gx-co__cap{position:absolute;left:13px;right:13px;bottom:-24px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#8C8D87}
.gx-co__cap [data-read]{color:#7FD8E8}
.gx-co__frame.is-glitch .gx-co__art{animation:gx-co-glitch .42s steps(2,end) 1}
@keyframes gx-co-glitch{
  0%{clip-path:inset(0 0 0 0);transform:translateX(0)}
  22%{clip-path:inset(18% 0 54% 0);transform:translateX(-5px)}
  44%{clip-path:inset(52% 0 22% 0);transform:translateX(4px)}
  66%{clip-path:inset(6% 0 74% 0);transform:translateX(-3px)}
  100%{clip-path:inset(0 0 0 0);transform:translateX(0)}
}
@media (max-width:520px){.gx-co__frame{width:calc(100% - 40px);height:calc(100% - 96px)}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden bg-[#0E0E0E] text-[#EDEBE6]" data-stage tabindex="0" role="group" aria-label="Chromatic outline frame: three colour channel outlines separating around a plate">
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>CHROMA / 18</span><span>3 CHANNELS</span>
  </div>
  <div class="relative h-[calc(100%-92px)] w-[calc(100%-40px)] max-w-[420px] [--gx:0px] [--gy:0px]" data-frame>
    <span class="pointer-events-none absolute inset-0 border border-[#7FD8E8] mix-blend-screen [transform:translate(var(--gx),var(--gy))]" aria-hidden="true"></span>
    <span class="pointer-events-none absolute inset-0 border border-[#E86FA6] mix-blend-screen [transform:translate(calc(var(--gx)*-1.35),calc(var(--gy)*-0.7))]" aria-hidden="true"></span>
    <span class="pointer-events-none absolute inset-0 border border-[#E3A65C] mix-blend-screen [transform:translate(calc(var(--gx)*0.7),calc(var(--gy)*1.35))]" aria-hidden="true"></span>
    <div class="absolute inset-[13px] overflow-hidden border border-[rgba(237,235,230,0.08)] bg-[linear-gradient(150deg,#1C2224,#0E1112_60%,#0A0C0D)]" data-art>
      <span class="absolute left-[12%] top-[14%] aspect-square w-[62%] rounded-full border border-[rgba(127,216,232,0.35)] bg-[radial-gradient(circle_at_34%_30%,rgba(127,216,232,0.5),rgba(127,216,232,0.06)_58%,transparent_66%)]" aria-hidden="true"></span>
      <span class="absolute -right-[6%] top-[42%] aspect-square w-[52%] rounded-full border border-[rgba(227,166,92,0.32)] bg-[radial-gradient(circle_at_40%_34%,rgba(227,166,92,0.42),rgba(227,166,92,0.05)_60%,transparent_68%)]" aria-hidden="true"></span>
      <span class="absolute bottom-1/4 left-0 right-0 h-px bg-[rgba(237,235,230,0.22)]" aria-hidden="true"></span>
      <span class="absolute bottom-2.5 left-3 font-mono text-[8px] tracking-[0.18em] text-[#EDEBE6]">C / 18</span>
      <span class="absolute right-3 top-2.5 font-mono text-[7px] tracking-[0.14em] text-[#8C8D87]">OFFSET PRINT · REV A</span>
    </div>
    <div class="absolute -bottom-6 left-[13px] right-[13px] flex justify-between font-mono text-[8px] tracking-[0.14em] text-[#8C8D87]">
      <span>CHROMATIC OUTLINE</span><span class="text-[#7FD8E8]" data-read>0.0 PX</span>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>MOVE TO SPLIT · CLICK TO GLITCH</span><span>REGISTER 1.0</span>
  </div>
</div>
`;

const twCss = `
.gx-co{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-co [data-frame].is-glitch [data-art]{animation:gx-co-glitch .42s steps(2,end) 1}
@keyframes gx-co-glitch{
  0%{clip-path:inset(0 0 0 0);transform:translateX(0)}
  22%{clip-path:inset(18% 0 54% 0);transform:translateX(-5px)}
  44%{clip-path:inset(52% 0 22% 0);transform:translateX(4px)}
  66%{clip-path:inset(6% 0 74% 0);transform:translateX(-3px)}
  100%{clip-path:inset(0 0 0 0);transform:translateX(0)}
}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const read = root.querySelector('[data-read]');
  if (!stage || !frame) return () => {};
  const ac = new AbortController();
  let gx = 0;
  let gy = 0;
  let tx = 0;
  let ty = 0;
  let raf = 0;
  let timer = 0;

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    tx = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
    ty = ((event.clientY - rect.top) / rect.height - 0.5) * 14;
  };
  const leave = () => { tx = 0; ty = 0; };
  const glitch = () => {
    frame.classList.remove('is-glitch');
    void frame.offsetWidth;
    frame.classList.add('is-glitch');
    if (timer) clearTimeout(timer);
    timer = window.setTimeout(() => frame.classList.remove('is-glitch'), 460);
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', leave, { signal: ac.signal });
  stage.addEventListener('pointerdown', glitch, { signal: ac.signal });
  stage.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') glitch();
  }, { signal: ac.signal });

  const frameLoop = () => {
    gx += (tx - gx) * 0.10;
    gy += (ty - gy) * 0.10;
    frame.style.setProperty('--gx', gx.toFixed(2) + 'px');
    frame.style.setProperty('--gy', gy.toFixed(2) + 'px');
    if (read) read.textContent = Math.sqrt(gx * gx + gy * gy).toFixed(1) + ' PX';
    raf = requestAnimationFrame(frameLoop);
  };
  raf = requestAnimationFrame(frameLoop);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (timer) clearTimeout(timer);
    frame.classList.remove('is-glitch');
    frame.style.removeProperty('--gx');
    frame.style.removeProperty('--gy');
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-co',
  componentName: 'ChromaticOutlineFrame'
});

export const mount = component.mount;
export const code = component.code;
export default component;

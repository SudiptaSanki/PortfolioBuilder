import { define } from '../_kit.js';

/* 19 — Corner frame expander
   Four brackets held tight around a target. On contact they travel out to
   frame the whole field, draw a dashed plate and lock if you press. */

export const meta = {
  slug: 'corner-frame-expander',
  name: 'Corner frame expander',
  group: 'Interactive Controls & Micro-UI',
  blurb: 'Four brackets held tight around a target. On contact they travel out to frame the whole field, draw a dashed plate, and lock there if you press.',
  hint: 'hover to expand · click to lock'
};

const html = `
<div class="gx-cf__stage" data-stage>
  <div class="gx-cf__top"><span>FRAME / 19</span><span>4 BRACKETS</span></div>
  <div class="gx-cf__field">
    <div class="gx-cf__frame" data-frame>
      <span class="gx-cf__bracket gx-cf__bracket--tl"></span>
      <span class="gx-cf__bracket gx-cf__bracket--tr"></span>
      <span class="gx-cf__bracket gx-cf__bracket--bl"></span>
      <span class="gx-cf__bracket gx-cf__bracket--br"></span>
      <span class="gx-cf__plate" aria-hidden="true"></span>
    </div>
    <button class="gx-cf__target" type="button" data-target aria-pressed="false" aria-label="Expand and lock the corner frame">
      <i aria-hidden="true"></i>
      <span data-label>ACQUIRE</span>
    </button>
  </div>
  <div class="gx-cf__read"><span>X</span><b data-x>050</b><span>Y</span><b data-y>050</b><span class="gx-cf__state" data-read>IDLE</span></div>
  <div class="gx-cf__foot"><span>HOVER TO EXPAND · CLICK TO LOCK</span><span>PRIORITY 1</span></div>
</div>
`;

const css = `
.gx-cf{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(120% 130% at 50% 0%,#16181A 0%,#0E0F10 58%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-cf *,.gx-cf *::before,.gx-cf *::after{box-sizing:border-box}
.gx-cf__stage{position:absolute;inset:0}
.gx-cf__top,.gx-cf__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;z-index:4;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873;pointer-events:none}
.gx-cf__top{top:16px}
.gx-cf__foot{bottom:16px}
.gx-cf__field{position:absolute;inset:40px 18px 50px;overflow:hidden}
.gx-cf__frame{position:absolute;inset:0;transition:none;pointer-events:none}
.gx-cf__bracket{position:absolute;width:20px;height:20px;border:1px solid #7FD8E8;opacity:.9;
  transition:top .72s cubic-bezier(.16,1,.3,1),left .72s cubic-bezier(.16,1,.3,1),right .72s cubic-bezier(.16,1,.3,1),bottom .72s cubic-bezier(.16,1,.3,1),width .72s cubic-bezier(.16,1,.3,1),height .72s cubic-bezier(.16,1,.3,1),transform .72s cubic-bezier(.16,1,.3,1),border-color .4s}
.gx-cf__bracket--tl{top:calc(50% - 40px);left:calc(50% - 40px);border-right:0;border-bottom:0}
.gx-cf__bracket--tr{top:calc(50% - 40px);left:calc(50% + 20px);border-left:0;border-bottom:0}
.gx-cf__bracket--bl{top:calc(50% + 20px);left:calc(50% - 40px);border-right:0;border-top:0}
.gx-cf__bracket--br{top:calc(50% + 20px);left:calc(50% + 20px);border-left:0;border-top:0}
.gx-cf__frame.is-on .gx-cf__bracket{width:26px;height:26px}
.gx-cf__frame.is-on .gx-cf__bracket--tl{top:0;left:0}
.gx-cf__frame.is-on .gx-cf__bracket--tr{top:0;left:auto;right:0}
.gx-cf__frame.is-on .gx-cf__bracket--bl{top:auto;bottom:0;left:0}
.gx-cf__frame.is-on .gx-cf__bracket--br{top:auto;bottom:0;left:auto;right:0}
.gx-cf__frame.is-locked .gx-cf__bracket{border-color:#E3A65C}
.gx-cf__plate{position:absolute;inset:10px;border:1px dashed rgba(127,216,232,.35);opacity:0;
  transition:opacity .5s ease .12s;background:radial-gradient(60% 60% at 50% 50%,rgba(127,216,232,.07),transparent)}
.gx-cf__frame.is-on .gx-cf__plate{opacity:1}
.gx-cf__frame.is-locked .gx-cf__plate{border-color:rgba(227,166,92,.45);background:radial-gradient(60% 60% at 50% 50%,rgba(227,166,92,.07),transparent)}
.gx-cf__target{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:6px;
  background:transparent;border:0;color:#EDEBE6;font:inherit;cursor:pointer;padding:10px;z-index:3;min-width:44px;min-height:44px}
.gx-cf__target i{display:block;width:7px;height:7px;border-radius:50%;background:#7FD8E8;box-shadow:0 0 12px #7FD8E8;
  transition:transform .4s,box-shadow .4s,background .4s}
.gx-cf__target span{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.18em;color:#8C8D87;transition:color .4s}
.gx-cf__target:hover i,.gx-cf__frame.is-on + .gx-cf__target i{background:#E3A65C;box-shadow:0 0 14px #E3A65C}
.gx-cf__target:focus-visible{outline:none}
.gx-cf__target:focus-visible i{box-shadow:0 0 0 4px rgba(127,216,232,.25),0 0 12px #7FD8E8}
.gx-cf__read{position:absolute;left:20px;right:20px;bottom:34px;display:flex;align-items:center;gap:7px;z-index:4;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#6E6F6A;pointer-events:none}
.gx-cf__read b{color:#7FD8E8;font-weight:400;margin-right:4px}
.gx-cf__state{margin-left:auto;color:#8C8D87}
`;

const twHtml = `
<div class="relative h-full min-h-[320px] w-full overflow-hidden bg-[#0E0E0E] text-[#EDEBE6]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 z-[4] flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>FRAME / 19</span><span>4 BRACKETS</span>
  </div>
  <div class="absolute inset-x-[18px] bottom-[50px] top-10 overflow-hidden">
    <div class="pointer-events-none absolute inset-0" data-frame>
      <span class="absolute inset-0 border border-dashed border-[rgba(127,216,232,0.35)] opacity-0 transition-opacity duration-500 [.is-on_&]:opacity-100"></span>
      <span data-bracket="tl"></span><span data-bracket="tr"></span><span data-bracket="bl"></span><span data-bracket="br"></span>
    </div>
    <button class="absolute left-1/2 top-1/2 flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 border-0 bg-transparent p-2.5 text-[#EDEBE6]" type="button" data-target aria-pressed="false" aria-label="Expand and lock the corner frame">
      <i class="block h-[7px] w-[7px] rounded-full bg-[#7FD8E8] shadow-[0_0_12px_#7FD8E8]"></i>
      <span class="font-mono text-[7px] tracking-[0.18em] text-[#8C8D87]">ACQUIRE</span>
    </button>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-[34px] z-[4] flex items-center gap-2 font-mono text-[8px] tracking-[0.14em] text-[#6E6F6A]">
    <span>X</span><b class="font-normal text-[#7FD8E8]" data-x>050</b><span>Y</span><b class="font-normal text-[#7FD8E8]" data-y>050</b><span class="ml-auto text-[#8C8D87]" data-read>IDLE</span>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>HOVER TO EXPAND · CLICK TO LOCK</span><span>PRIORITY 1</span>
  </div>
</div>
`;

const twCss = `
.gx-cf{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-cf [data-frame].is-on > span:first-child{opacity:1}
.gx-cf [data-frame] [data-bracket]{position:absolute;width:13px;height:13px;border:1px solid #7FD8E8;
  transition:top .72s cubic-bezier(.16,1,.3,1),left .72s cubic-bezier(.16,1,.3,1),right .72s cubic-bezier(.16,1,.3,1),bottom .72s cubic-bezier(.16,1,.3,1),width .72s cubic-bezier(.16,1,.3,1),height .72s cubic-bezier(.16,1,.3,1),transform .72s cubic-bezier(.16,1,.3,1)}
.gx-cf [data-frame] [data-bracket="tl"]{top:50%;left:50%;transform:translate(-50%,-50%);border-right:0;border-bottom:0}
.gx-cf [data-frame] [data-bracket="tr"]{top:50%;left:50%;transform:translate(-50%,-50%);border-left:0;border-bottom:0}
.gx-cf [data-frame] [data-bracket="bl"]{top:50%;left:50%;transform:translate(-50%,-50%);border-right:0;border-top:0}
.gx-cf [data-frame] [data-bracket="br"]{top:50%;left:50%;transform:translate(-50%,-50%);border-left:0;border-top:0}
.gx-cf [data-frame].is-on [data-bracket]{width:26px;height:26px;transform:none}
.gx-cf [data-frame].is-on [data-bracket="tl"]{top:0;left:0}
.gx-cf [data-frame].is-on [data-bracket="tr"]{top:0;left:auto;right:0}
.gx-cf [data-frame].is-on [data-bracket="bl"]{top:auto;bottom:0;left:0}
.gx-cf [data-frame].is-on [data-bracket="br"]{top:auto;bottom:0;left:auto;right:0}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const target = root.querySelector('[data-target]');
  const read = root.querySelector('[data-read]');
  const xOut = root.querySelector('[data-x]');
  const yOut = root.querySelector('[data-y]');
  if (!stage || !frame || !target) return () => {};
  const ac = new AbortController();
  let locked = false;

  const expand = (on) => {
    frame.classList.toggle('is-on', on || locked);
    if (read) read.textContent = locked ? 'LOCKED' : on ? 'ACQUIRING' : 'IDLE';
    const label = target.querySelector('span');
    if (label) label.textContent = locked ? 'LOCKED' : 'ACQUIRE';
  };
  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    const x = Math.round(((event.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((event.clientY - rect.top) / rect.height) * 100);
    if (xOut) xOut.textContent = String(Math.max(0, Math.min(100, x))).padStart(3, '0');
    if (yOut) yOut.textContent = String(Math.max(0, Math.min(100, y))).padStart(3, '0');
  };
  const press = () => {
    locked = !locked;
    frame.classList.toggle('is-locked', locked);
    target.setAttribute('aria-pressed', locked ? 'true' : 'false');
    expand(true);
  };

  stage.addEventListener('pointerenter', () => expand(true), { signal: ac.signal });
  stage.addEventListener('pointerleave', () => { if (!locked) expand(false); }, { signal: ac.signal });
  stage.addEventListener('pointermove', move, { signal: ac.signal });
  target.addEventListener('focus', () => expand(true), { signal: ac.signal });
  target.addEventListener('blur', () => { if (!locked) expand(false); }, { signal: ac.signal });
  target.addEventListener('click', press, { signal: ac.signal });

  return () => {
    ac.abort();
    frame.classList.remove('is-on');
    frame.classList.remove('is-locked');
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-cf',
  componentName: 'CornerFrameExpander'
});

export const mount = component.mount;
export const code = component.code;
export default component;

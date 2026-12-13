import { define } from '../_kit.js';

/* 13 — Cursor crease plane
   A blueprint plane folded along a live crease. The fold follows the pointer
   across the sheet and deepens on press, with the two halves shading away
   from the line. */

export const meta = {
  slug: 'cursor-crease-plane',
  name: 'Cursor crease plane',
  group: 'Surface Warp & Paper Physics',
  blurb: 'A survey plane folded along a live crease. The fold tracks the pointer across the sheet and deepens on press, each half shading away from the line.',
  hint: 'move · press to fold'
};

const html = `
<div class="gx-cp__stage" data-stage tabindex="0" role="group" aria-label="Crease plane: a blueprint sheet folded along a line that follows the pointer">
  <div class="gx-cp__plane" data-plane>
    <div class="gx-cp__half gx-cp__half--l" data-left><span>PLANE A</span><b>01</b></div>
    <div class="gx-cp__half gx-cp__half--r" data-right><span>PLANE B</span><b>02</b></div>
    <div class="gx-cp__crease" data-crease></div>
  </div>
  <div class="gx-cp__top"><span>CREASE / 13</span><span>FOLD 0&#176;</span></div>
  <div class="gx-cp__foot"><span>MOVE TO FOLD</span><span data-read>CREASE 50%</span></div>
</div>
`;

const css = `
.gx-cp{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(120% 120% at 50% -10%,#16191A 0%,#0E0F10 56%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-cp *,.gx-cp *::before,.gx-cp *::after{box-sizing:border-box}
.gx-cp__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;perspective:880px;perspective-origin:50% 50%;outline:none}
.gx-cp__stage:focus-visible{box-shadow:inset 0 0 0 1px #7FD8E8}
.gx-cp__plane{position:relative;width:calc(100% - 44px);height:calc(100% - 96px);transform-style:preserve-3d}
.gx-cp__half{position:absolute;top:0;bottom:0;overflow:hidden;transition:box-shadow .35s;
  background-color:#101314;
  background-image:linear-gradient(rgba(127,216,232,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(127,216,232,.14) 1px,transparent 1px),
    linear-gradient(rgba(237,235,230,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(237,235,230,.06) 1px,transparent 1px);
  background-size:52px 52px,52px 52px,13px 13px,13px 13px;backface-visibility:hidden}
.gx-cp__half--l{left:0;width:var(--crease,50%);transform-origin:right center;
  transform:rotateY(calc(var(--fold,0) * 1deg));box-shadow:inset -26px 0 40px -18px rgba(0,0,0,.75)}
.gx-cp__half--r{left:var(--crease,50%);right:0;transform-origin:left center;
  transform:rotateY(calc(var(--fold,0) * -1deg));box-shadow:inset 26px 0 40px -18px rgba(0,0,0,.75)}
.gx-cp__half span{position:absolute;top:12px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.18em;color:#7FD8E8;opacity:.7;white-space:nowrap}
.gx-cp__half--l span{left:12px}
.gx-cp__half--r span{right:12px}
.gx-cp__half b{position:absolute;bottom:8px;font-family:'Switzer',ui-sans-serif,sans-serif;font-size:clamp(34px,11cqi,58px);
  font-weight:500;letter-spacing:-.05em;color:rgba(237,235,230,.13);line-height:1}
.gx-cp__half--l b{left:10px}
.gx-cp__half--r b{right:10px}
.gx-cp__crease{position:absolute;top:-6px;bottom:-6px;left:var(--crease,50%);width:1px;transform:translateX(-.5px);
  background:linear-gradient(180deg,transparent,#7FD8E8 18%,#7FD8E8 82%,transparent);
  box-shadow:0 0 16px rgba(127,216,232,.55);z-index:2}
.gx-cp__top,.gx-cp__foot{position:absolute;left:22px;right:22px;display:flex;justify-content:space-between;z-index:3;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873;pointer-events:none}
.gx-cp__top{top:16px}
.gx-cp__foot{bottom:16px}
.gx-cp__foot [data-read]{color:#7FD8E8}
.gx-cp__stage::after{content:"";position:absolute;left:22px;right:22px;bottom:34px;height:1px;
  background:linear-gradient(90deg,rgba(127,216,232,.35),rgba(127,216,232,.08))}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden bg-[#0E0E0E] text-[#EDEBE6] [perspective:880px]" data-stage tabindex="0" role="group" aria-label="Crease plane: a blueprint sheet folded along a line that follows the pointer">
  <div class="relative h-[calc(100%-96px)] w-[calc(100%-44px)] [transform-style:preserve-3d]" data-plane>
    <div class="absolute bottom-0 left-0 top-0 w-[var(--crease,50%)] origin-right overflow-hidden bg-[#101314] [background-image:linear-gradient(rgba(127,216,232,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(127,216,232,0.14)_1px,transparent_1px),linear-gradient(rgba(237,235,230,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(237,235,230,0.06)_1px,transparent_1px)] [background-size:52px_52px,52px_52px,13px_13px,13px_13px] [transform:rotateY(calc(var(--fold,0)*1deg))] shadow-[inset_-26px_0_40px_-18px_rgba(0,0,0,0.75)]" data-left>
      <span class="absolute left-3 top-3 font-mono text-[8px] tracking-[0.18em] text-[#7FD8E8] opacity-70">PLANE A</span>
      <b class="absolute bottom-2 left-2.5 text-[clamp(34px,11cqi,58px)] font-medium leading-none tracking-[-0.05em] text-[rgba(237,235,230,0.13)]">01</b>
    </div>
    <div class="absolute bottom-0 right-0 top-0 left-[var(--crease,50%)] origin-left overflow-hidden bg-[#101314] [background-image:linear-gradient(rgba(127,216,232,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(127,216,232,0.14)_1px,transparent_1px),linear-gradient(rgba(237,235,230,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(237,235,230,0.06)_1px,transparent_1px)] [background-size:52px_52px,52px_52px,13px_13px,13px_13px] [transform:rotateY(calc(var(--fold,0)*-1deg))] shadow-[inset_26px_0_40px_-18px_rgba(0,0,0,0.75)]" data-right>
      <span class="absolute right-3 top-3 font-mono text-[8px] tracking-[0.18em] text-[#7FD8E8] opacity-70">PLANE B</span>
      <b class="absolute bottom-2 right-2.5 text-[clamp(34px,11cqi,58px)] font-medium leading-none tracking-[-0.05em] text-[rgba(237,235,230,0.13)]">02</b>
    </div>
    <div class="absolute -bottom-1.5 -top-1.5 z-[2] w-px bg-[linear-gradient(180deg,transparent,#7FD8E8_18%,#7FD8E8_82%,transparent)] shadow-[0_0_16px_rgba(127,216,232,0.55)] left-[var(--crease,50%)]" data-crease></div>
  </div>
  <div class="pointer-events-none absolute inset-x-[22px] top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>CREASE / 13</span><span>FOLD 0&#176;</span>
  </div>
  <div class="pointer-events-none absolute inset-x-[22px] bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>MOVE TO FOLD</span><span class="text-[#7FD8E8]" data-read>CREASE 50%</span>
  </div>
</div>
`;

const twCss = `
.gx-cp{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const plane = root.querySelector('[data-plane]');
  const read = root.querySelector('[data-read]');
  if (!stage || !plane) return () => {};
  const ac = new AbortController();
  let crease = 50;
  let fold = 0;
  let goalCrease = 50;
  let goalFold = 0;
  let pressed = false;
  let raf = 0;

  const move = (event) => {
    const rect = plane.getBoundingClientRect();
    goalCrease = Math.max(8, Math.min(92, ((event.clientX - rect.left) / rect.width) * 100));
  };
  const leave = () => { goalCrease = 50; goalFold = 0; };
  const down = () => { pressed = true; };
  const up = () => { pressed = false; };
  const key = (event) => {
    if (event.key === 'ArrowLeft') goalCrease = Math.max(8, goalCrease - 6);
    if (event.key === 'ArrowRight') goalCrease = Math.min(92, goalCrease + 6);
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', leave, { signal: ac.signal });
  stage.addEventListener('pointerdown', down, { signal: ac.signal });
  window.addEventListener('pointerup', up, { signal: ac.signal });
  stage.addEventListener('keydown', key, { signal: ac.signal });

  const frame = () => {
    crease += (goalCrease - crease) * 0.10;
    const distance = Math.abs(crease - 50) / 50;
    const depth = pressed ? 20 : 8;
    goalFold = Math.sign(crease - 50) * distance * depth;
    fold += (goalFold - fold) * 0.12;
    plane.style.setProperty('--crease', crease.toFixed(2) + '%');
    plane.style.setProperty('--fold', fold.toFixed(2));
    if (read) read.textContent = 'CREASE ' + crease.toFixed(0) + '% · ' + Math.abs(fold).toFixed(0) + '\u00b0';
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    plane.style.removeProperty('--crease');
    plane.style.removeProperty('--fold');
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-cp',
  componentName: 'CursorCreasePlane'
});

export const mount = component.mount;
export const code = component.code;
export default component;

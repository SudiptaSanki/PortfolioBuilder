import { define } from '../_kit.js';

/* 12 — Hologram edge frame
   A conic edge light swings around the frame to face the pointer, the panel
   tilts a few degrees toward it, and a scanline keeps its own slow time. */

export const meta = {
  slug: 'hologram-edge-frame',
  name: 'Hologram edge frame',
  group: '3D Tilt & Depth Cards',
  blurb: 'A conic edge light swings around the frame to face the pointer while the panel tilts toward it and a scanline keeps its own slow time.',
  hint: 'circle the frame'
};

const html = `
<div class="gx-hef__stage" data-stage>
  <div class="gx-hef__frame" data-frame>
    <span class="gx-hef__edge" aria-hidden="true"></span>
    <span class="gx-hef__glow" aria-hidden="true"></span>
    <span class="gx-hef__scan" aria-hidden="true"></span>
    <span class="gx-hef__corner gx-hef__corner--tl" aria-hidden="true"></span>
    <span class="gx-hef__corner gx-hef__corner--tr" aria-hidden="true"></span>
    <span class="gx-hef__corner gx-hef__corner--bl" aria-hidden="true"></span>
    <span class="gx-hef__corner gx-hef__corner--br" aria-hidden="true"></span>
    <div class="gx-hef__content">
      <div class="gx-hef__row"><span>HOLOGRAM / 12</span><span data-read>TRACE 0%</span></div>
      <h3 class="gx-hef__title">Edge<br /><em>frame</em></h3>
      <p class="gx-hef__copy">A conic edge that swings to face the pointer, a scanline on its own clock, four brackets holding the frame square.</p>
      <div class="gx-hef__row gx-hef__row--foot"><span>MOVE TO TRACE</span><span data-state>STANDBY</span></div>
    </div>
  </div>
  <div class="gx-hef__hud"><span>FRAME / 12</span><span>CONIC · 1PX</span></div>
</div>
`;

const css = `
.gx-hef{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(80% 80% at 50% 0%,#151515 0%,#0E0E0E 58%,#080808 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-hef *,.gx-hef *::before,.gx-hef *::after{box-sizing:border-box}
.gx-hef__stage{position:absolute;inset:0;display:grid;place-items:center;padding:40px 24px 36px;perspective:900px}
.gx-hef__frame{position:relative;width:100%;max-width:330px;padding:16px;border-radius:12px;
  background:linear-gradient(165deg,rgba(24,24,24,.96),rgba(13,13,13,.98));
  transform-style:preserve-3d;will-change:transform;
  transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .4s;
  box-shadow:0 26px 55px rgba(0,0,0,.6)}
.gx-hef__frame.is-live{transition:transform .12s linear,box-shadow .4s}
.gx-hef__edge{position:absolute;inset:0;border-radius:12px;padding:1px;pointer-events:none;
  background:conic-gradient(from var(--angle,0deg),rgba(255,106,61,.95) 0deg,rgba(169,232,196,.85) 42deg,rgba(236,234,227,.1) 96deg,rgba(236,234,227,.1) 300deg,rgba(255,106,61,.6) 360deg);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
.gx-hef__glow{position:absolute;inset:-1px;border-radius:12px;pointer-events:none;opacity:.5;
  background:radial-gradient(180px circle at var(--mx,50%) var(--my,0%),rgba(255,106,61,.16),transparent 70%)}
.gx-hef__scan{position:absolute;left:12px;right:12px;top:12px;height:1px;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(236,234,227,.4),transparent);
  animation:gx-hef-scan 5.2s cubic-bezier(.4,0,.6,1) infinite;opacity:.5}
@keyframes gx-hef-scan{0%{transform:translateY(0);opacity:0}12%{opacity:.55}50%{transform:translateY(190px);opacity:.5}88%{opacity:0}100%{transform:translateY(190px);opacity:0}}
.gx-hef__corner{position:absolute;width:11px;height:11px;border:1px solid rgba(255,106,61,.75);pointer-events:none}
.gx-hef__corner--tl{left:-1px;top:-1px;border-right:0;border-bottom:0}
.gx-hef__corner--tr{right:-1px;top:-1px;border-left:0;border-bottom:0}
.gx-hef__corner--bl{left:-1px;bottom:-1px;border-right:0;border-top:0}
.gx-hef__corner--br{right:-1px;bottom:-1px;border-left:0;border-top:0}
.gx-hef__content{position:relative;z-index:2;display:flex;flex-direction:column;gap:10px;transform:translateZ(18px)}
.gx-hef__row{display:flex;justify-content:space-between;gap:10px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7.5px;letter-spacing:.15em;color:#777873}
.gx-hef__row [data-read]{color:#FF6A3D}
.gx-hef__title{margin:4px 0 0;font-size:clamp(30px,8.2cqi,44px);line-height:.9;font-weight:500;letter-spacing:-.055em}
.gx-hef__title em{font-style:normal;color:#A9E8C4}
.gx-hef__copy{margin:0;max-width:28ch;font-size:11px;line-height:1.55;color:#9A9B95}
.gx-hef__row--foot{margin-top:8px;padding-top:9px;border-top:1px solid rgba(236,234,227,.1)}
.gx-hef__row--foot [data-state]{color:#A9E8C4}
.gx-hef__frame.is-live .gx-hef__row--foot [data-state]{color:#FF6A3D}
.gx-hef__hud{position:absolute;left:20px;right:20px;bottom:12px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.16em;color:#5F605B}
@media (max-width:480px){.gx-hef__frame{padding:14px}.gx-hef__title{font-size:30px}}
`;

const twHtml = `
<div class="gx-hef relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 grid place-items-center px-6 pb-9 pt-10 [perspective:900px]">
    <div class="relative w-full max-w-[330px] rounded-xl bg-[linear-gradient(165deg,rgba(24,24,24,0.96),rgba(13,13,13,0.98))] p-4 shadow-[0_26px_55px_rgba(0,0,0,0.6)] [transform-style:preserve-3d] will-change-transform" data-frame>
      <span class="pointer-events-none absolute inset-0 rounded-xl bg-[conic-gradient(from_var(--angle,0deg),rgba(255,106,61,0.95)_0deg,rgba(169,232,196,0.85)_42deg,rgba(236,234,227,0.1)_96deg,rgba(236,234,227,0.1)_300deg,rgba(255,106,61,0.6)_360deg)] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude] [padding:1px] [-webkit-mask-composite:xor]" aria-hidden="true"></span>
      <span class="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(180px_circle_at_var(--mx,50%)_var(--my,0%),rgba(255,106,61,0.16),transparent_70%)] opacity-50" aria-hidden="true"></span>
      <span class="gx-hef__scan pointer-events-none absolute inset-x-3 top-3 h-px bg-[linear-gradient(90deg,transparent,rgba(236,234,227,0.4),transparent)] opacity-50" aria-hidden="true"></span>
      <span class="pointer-events-none absolute -left-px -top-px h-[11px] w-[11px] border border-b-0 border-r-0 border-[rgba(255,106,61,0.75)]" aria-hidden="true"></span>
      <span class="pointer-events-none absolute -right-px -top-px h-[11px] w-[11px] border border-b-0 border-l-0 border-[rgba(255,106,61,0.75)]" aria-hidden="true"></span>
      <span class="pointer-events-none absolute -bottom-px -left-px h-[11px] w-[11px] border border-r-0 border-t-0 border-[rgba(255,106,61,0.75)]" aria-hidden="true"></span>
      <span class="pointer-events-none absolute -bottom-px -right-px h-[11px] w-[11px] border border-l-0 border-t-0 border-[rgba(255,106,61,0.75)]" aria-hidden="true"></span>
      <div class="relative z-[2] flex flex-col gap-2.5 [transform:translateZ(18px)]">
        <div class="flex justify-between gap-2.5 font-mono text-[7.5px] tracking-[0.15em] text-[#777873]"><span>HOLOGRAM / 12</span><span class="text-[#FF6A3D]" data-read>TRACE 0%</span></div>
        <h3 class="mb-0 mt-1 text-[clamp(30px,8.2cqi,44px)] font-medium leading-[0.9] tracking-[-0.055em]">Edge<br /><em class="not-italic text-[#A9E8C4]">frame</em></h3>
        <p class="m-0 max-w-[28ch] text-[11px] leading-relaxed text-[#9A9B95]">A conic edge that swings to face the pointer, a scanline on its own clock, four brackets holding the frame square.</p>
        <div class="mt-2 flex justify-between gap-2.5 border-t border-[rgba(236,234,227,0.1)] pt-2.5 font-mono text-[7.5px] tracking-[0.15em] text-[#777873]"><span>MOVE TO TRACE</span><span class="text-[#A9E8C4]" data-state>STANDBY</span></div>
      </div>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-3 flex justify-between font-mono text-[7.5px] tracking-[0.16em] text-[#5F605B]"><span>FRAME / 12</span><span>CONIC · 1PX</span></div>
</div>
`;

const twCss = `
.gx-hef [data-frame]{transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .4s}
.gx-hef [data-frame].is-live{transition:transform .12s linear,box-shadow .4s}
.gx-hef [data-frame].is-live [data-state]{color:#FF6A3D}
.gx-hef .gx-hef__scan{animation:gx-hef-scan 5.2s cubic-bezier(.4,0,.6,1) infinite}
@keyframes gx-hef-scan{0%{transform:translateY(0);opacity:0}12%{opacity:.55}50%{transform:translateY(190px);opacity:.5}88%{opacity:0}100%{transform:translateY(190px);opacity:0}}
`;

function setup(root) {
  const frame = root.querySelector('[data-frame]');
  const read = root.querySelector('[data-read]');
  const state = root.querySelector('[data-state]');
  if (!frame) return () => {};
  const ac = new AbortController();
  let raf = 0;

  const move = (event) => {
    const rect = frame.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      frame.style.setProperty('--angle', angle.toFixed(1) + 'deg');
      frame.style.setProperty('--mx', (((event.clientX - rect.left) / rect.width) * 100).toFixed(1) + '%');
      frame.style.setProperty('--my', (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + '%');
      frame.style.transform = 'rotateY(' + ((dx / rect.width) * 12).toFixed(2) + 'deg) rotateX(' + (-(dy / rect.height) * 12).toFixed(2) + 'deg)';
      frame.classList.add('is-live');
      if (read) read.textContent = 'TRACE ' + Math.round((((angle % 360) + 360) % 360) / 3.6) + '%';
      if (state) state.textContent = 'LIVE';
    });
  };

  const leave = () => {
    if (raf) cancelAnimationFrame(raf);
    frame.classList.remove('is-live');
    frame.style.transform = '';
    if (state) state.textContent = 'STANDBY';
  };

  frame.addEventListener('pointermove', move, { signal: ac.signal });
  frame.addEventListener('pointerleave', leave, { signal: ac.signal });

  return () => {
    if (raf) cancelAnimationFrame(raf);
    ac.abort();
    frame.classList.remove('is-live');
    frame.style.transform = '';
    frame.style.removeProperty('--angle');
    frame.style.removeProperty('--mx');
    frame.style.removeProperty('--my');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-hef',
  componentName: 'HologramEdgeFrame'
});

export const mount = component.mount;
export const code = component.code;
export default component;

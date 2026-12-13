import { define } from '../_kit.js';

/* 06 — Cursor spotlight headline
   A ghost headline sits in charcoal; a lit copy is revealed only inside a
   soft radial window that follows the pointer. Coordinates are published
   and the whole plate drifts a few pixels against the light. */

export const meta = {
  slug: 'cursor-spotlight-headline',
  name: 'Cursor spotlight headline',
  group: 'Editorial Typography & Masks',
  blurb: 'The same headline twice: a charcoal ghost, and a paper-bright copy revealed only through a soft window that follows the pointer. The readout names the coordinates as the plate drifts against the light.',
  hint: 'move the light'
};

const html = `
<div class="gx-csh__stage" data-stage tabindex="0" role="group" aria-label="Spotlight headline. Move the pointer to reveal the lit copy.">
  <div class="gx-csh__grid" aria-hidden="true"></div>
  <div class="gx-csh__meta"><span>SPOTLIGHT / 06</span><span data-read>X 50% · Y 46%</span></div>
  <div class="gx-csh__stack" data-plate>
    <h3 class="gx-csh__line gx-csh__line--dim">IN THE<br />LIGHT</h3>
    <h3 class="gx-csh__line gx-csh__line--lit" data-lit>IN THE<br />LIGHT</h3>
  </div>
  <span class="gx-csh__cross" data-cross aria-hidden="true"></span>
  <div class="gx-csh__foot"><span>RADIAL / 130 PX</span><span>ARROWS MOVE THE LIGHT</span></div>
</div>
`;

const css = `
.gx-csh{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:#0B0B0B;container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-csh *,.gx-csh *::before,.gx-csh *::after{box-sizing:border-box}
.gx-csh__stage{position:absolute;inset:0;display:grid;place-items:center;outline:none;cursor:crosshair}
.gx-csh__stage:focus-visible{box-shadow:inset 0 0 0 1px #FF5C39}
.gx-csh__grid{position:absolute;inset:0;background-image:linear-gradient(rgba(242,239,233,.05) 1px,transparent 1px),
  linear-gradient(90deg,rgba(242,239,233,.05) 1px,transparent 1px);background-size:34px 34px;opacity:.7;
  mask-image:radial-gradient(85% 85% at 50% 50%,#000,transparent 78%)}
.gx-csh__meta{position:absolute;top:14px;left:22px;right:22px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.15em;color:#5D5E58;z-index:2}
.gx-csh__meta [data-read]{color:#8A8B84;font-variant-numeric:tabular-nums}
.gx-csh__stack{position:relative;width:100%;display:grid;place-items:center;will-change:transform;
  transition:transform .5s cubic-bezier(.16,1,.3,1)}
.gx-csh__line{grid-area:1/1;margin:0;text-align:center;font-size:clamp(44px,15.5cqi,96px);font-weight:500;
  line-height:.92;letter-spacing:-.05em;white-space:nowrap}
.gx-csh__line--dim{color:#232322;-webkit-text-stroke:1px rgba(242,239,233,.12)}
.gx-csh__line--lit{color:#F2EFE9;-webkit-text-stroke:0;text-shadow:0 0 28px rgba(242,239,233,.25);
  mask-image:radial-gradient(circle 130px at 50% 46%,#000 42%,transparent 74%);
  -webkit-mask-image:radial-gradient(circle 130px at 50% 46%,#000 42%,transparent 74%)}
.gx-csh__cross{position:absolute;left:50%;top:46%;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border:1px solid #FF5C39;
  border-radius:50%;box-shadow:0 0 14px rgba(255,92,57,.6);pointer-events:none;z-index:2}
.gx-csh__cross:before,.gx-csh__cross:after{content:"";position:absolute;background:rgba(255,92,57,.6)}
.gx-csh__cross:before{left:50%;top:-7px;width:1px;height:7px}
.gx-csh__cross:after{left:-7px;top:50%;height:1px;width:7px}
.gx-csh__foot{position:absolute;left:22px;right:22px;bottom:14px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.18em;color:#3F403B}
@media (max-width:520px){.gx-csh__meta,.gx-csh__foot{left:16px;right:16px}.gx-csh__foot span:last-child{display:none}}
`;

const twHtml = `
<div class="relative grid h-full min-h-[320px] w-full cursor-crosshair place-items-center overflow-hidden bg-[#0B0B0B] text-[#F2EFE9] [container-type:inline-size]" data-stage tabindex="0" role="group" aria-label="Spotlight headline. Move the pointer to reveal the lit copy.">
  <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(242,239,233,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(242,239,233,0.05)_1px,transparent_1px)] bg-[size:34px_34px] opacity-70 [mask-image:radial-gradient(85%_85%_at_50%_50%,#000,transparent_78%)]" aria-hidden="true"></div>
  <div class="absolute inset-x-5 top-3.5 z-[2] flex justify-between font-mono text-[9px] tracking-[0.15em] text-[#5D5E58]">
    <span>SPOTLIGHT / 06</span><span class="tabular-nums" data-read>X 50% · Y 46%</span>
  </div>
  <div class="relative grid w-full place-items-center" data-plate>
    <h3 class="col-start-1 row-start-1 m-0 whitespace-nowrap text-center text-[clamp(44px,15.5cqi,96px)] font-medium leading-[0.92] tracking-[-0.05em] text-[#232322] [-webkit-text-stroke:1px_rgba(242,239,233,0.12)]">IN THE<br />LIGHT</h3>
    <h3 class="col-start-1 row-start-1 m-0 whitespace-nowrap text-center text-[clamp(44px,15.5cqi,96px)] font-medium leading-[0.92] tracking-[-0.05em] text-[#F2EFE9] [text-shadow:0_0_28px_rgba(242,239,233,0.25)]" data-lit>IN THE<br />LIGHT</h3>
  </div>
  <span class="pointer-events-none absolute left-1/2 top-[46%] z-[2] -ml-1 -mt-1 h-2 w-2 rounded-full border border-[#FF5C39] shadow-[0_0_14px_rgba(255,92,57,0.6)]" data-cross aria-hidden="true"></span>
  <div class="absolute inset-x-5 bottom-3.5 flex justify-between font-mono text-[8px] tracking-[0.18em] text-[#3F403B]">
    <span>RADIAL / 130 PX</span><span>ARROWS MOVE THE LIGHT</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="cursor-spotlight-headline"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="cursor-spotlight-headline"] [data-lit]{mask-image:radial-gradient(circle 130px at 50% 46%,#000 42%,transparent 74%);-webkit-mask-image:radial-gradient(circle 130px at 50% 46%,#000 42%,transparent 74%)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const lit = root.querySelector('[data-lit]');
  const plate = root.querySelector('[data-plate]');
  const cross = root.querySelector('[data-cross]');
  const read = root.querySelector('[data-read]');
  if (!stage || !lit) return () => {};
  const ac = new AbortController();
  let px = 0.5;
  let py = 0.46;
  let raf = 0;
  let touched = false;
  let last = performance.now();
  let idle = 0;

  const apply = () => {
    const rect = stage.getBoundingClientRect();
    const x = px * rect.width;
    const y = py * rect.height;
    const radius = Math.max(96, Math.min(rect.width, rect.height) * 0.42);
    const mask = 'radial-gradient(circle ' + radius.toFixed(0) + 'px at ' + x.toFixed(0) + 'px ' + y.toFixed(0) + 'px, #000 42%, transparent 74%)';
    lit.style.maskImage = mask;
    lit.style.webkitMaskImage = mask;
    lit.style.transform = 'translate(' + ((px - 0.5) * -10).toFixed(2) + 'px,' + ((py - 0.5) * -6).toFixed(2) + 'px)';
    cross.style.left = (px * 100).toFixed(1) + '%';
    cross.style.top = (py * 100).toFixed(1) + '%';
    read.textContent = 'X ' + Math.round(px * 100) + '% · Y ' + Math.round(py * 100) + '%';
  };

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    touched = true;
    apply();
  };

  const key = (event) => {
    const step = 0.06;
    if (event.key === 'ArrowLeft') px = Math.max(0, px - step);
    else if (event.key === 'ArrowRight') px = Math.min(1, px + step);
    else if (event.key === 'ArrowUp') py = Math.max(0, py - step);
    else if (event.key === 'ArrowDown') py = Math.min(1, py + step);
    else return;
    event.preventDefault();
    touched = true;
    apply();
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerdown', move, { signal: ac.signal });
  stage.addEventListener('keydown', key, { signal: ac.signal });

  const frame = (now) => {
    const dt = Math.min(48, now - last);
    last = now;
    if (!touched) {
      idle += dt / 1000;
      px = 0.5 + Math.cos(idle * 0.5) * 0.26;
      py = 0.48 + Math.sin(idle * 0.7) * 0.16;
      apply();
    }
    raf = requestAnimationFrame(frame);
  };
  apply();
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    lit.style.removeProperty('mask-image');
    lit.style.removeProperty('-webkit-mask-image');
    lit.style.removeProperty('transform');
    if (plate) plate.style.removeProperty('transform');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-csh',
  componentName: 'CursorSpotlightHeadline'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 18 — Horizon parallax strip
   A horizon built from six planes: sky, sun, two clouds and three ridges.
   The pointer drifts each plane at its own rate, so the far ridge barely moves. */

export const meta = {
  slug: 'horizon-parallax-strip',
  name: 'Horizon parallax strip',
  group: 'Scroll & Progress Mechanics',
  blurb: 'A horizon built from six planes — sky, sun, two clouds, three ridges — each drifting at its own rate so the far ridge barely moves.',
  hint: 'drift across the horizon'
};

const html = `
<div class="gx-hps__stage" data-stage>
  <div class="gx-hps__scene" data-scene>
    <span class="gx-hps__sky" data-layer data-depth="3" aria-hidden="true"></span>
    <span class="gx-hps__sun" data-layer data-depth="8" aria-hidden="true"></span>
    <span class="gx-hps__cloud gx-hps__cloud--a" data-layer data-depth="13" aria-hidden="true"></span>
    <span class="gx-hps__cloud gx-hps__cloud--b" data-layer data-depth="17" aria-hidden="true"></span>
    <svg class="gx-hps__ridge gx-hps__ridge--far" data-layer data-depth="9" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 84 L40 72 L76 79 L110 60 L150 71 L186 52 L226 69 L262 57 L300 73 L340 63 L400 77 V120 H0 Z"></path>
      <path class="gx-hps__rim" d="M0 84 L40 72 L76 79 L110 60 L150 71 L186 52 L226 69 L262 57 L300 73 L340 63 L400 77"></path>
    </svg>
    <svg class="gx-hps__ridge gx-hps__ridge--mid" data-layer data-depth="21" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 96 L36 83 L70 92 L104 77 L142 88 L182 69 L220 84 L258 73 L298 88 L336 77 L400 92 V120 H0 Z"></path>
      <path class="gx-hps__rim" d="M0 96 L36 83 L70 92 L104 77 L142 88 L182 69 L220 84 L258 73 L298 88 L336 77 L400 92"></path>
    </svg>
    <svg class="gx-hps__ridge gx-hps__ridge--near" data-layer data-depth="34" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 108 L44 95 L84 104 L128 91 L168 102 L212 87 L252 100 L296 91 L344 104 L400 97 V120 H0 Z"></path>
      <path class="gx-hps__rim" d="M0 108 L44 95 L84 104 L128 91 L168 102 L212 87 L252 100 L296 91 L344 104 L400 97"></path>
    </svg>
    <span class="gx-hps__grain" aria-hidden="true"></span>
  </div>
  <div class="gx-hps__hud"><span>HORIZON / 18</span><span data-read>DRIFT 0.0 / 0.0 PX</span></div>
  <div class="gx-hps__hint"><span>6 PLANES · 3 / 8 / 9 / 13 / 21 / 34</span><span>MOVE TO DRIFT</span></div>
</div>
`;

const css = `
.gx-hps{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:#0A0B0B;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-hps *,.gx-hps *::before,.gx-hps *::after{box-sizing:border-box}
.gx-hps__stage{position:absolute;inset:0;overflow:hidden}
.gx-hps__scene{position:absolute;inset:0;overflow:hidden}
.gx-hps__sky{position:absolute;inset:-6%;background:
  radial-gradient(70% 60% at 52% 78%,rgba(255,106,61,.20) 0%,rgba(255,106,61,.05) 34%,transparent 62%),
  linear-gradient(180deg,#111214 0%,#151515 44%,#221A16 74%,#2B1B14 100%)}
.gx-hps__sun{position:absolute;left:50%;top:56%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;
  background:radial-gradient(50% 50% at 50% 50%,rgba(255,198,168,.9) 0%,rgba(255,106,61,.55) 42%,rgba(255,106,61,0) 72%);
  filter:blur(1px)}
.gx-hps__sun::after{content:"";position:absolute;inset:34%;border-radius:50%;background:#FFD9C6;opacity:.85;filter:blur(1px)}
.gx-hps__cloud{position:absolute;height:26px;border-radius:999px;filter:blur(7px);
  background:linear-gradient(90deg,rgba(236,234,227,0),rgba(236,234,227,.16),rgba(236,234,227,0))}
.gx-hps__cloud--a{left:14%;top:24%;width:44%}
.gx-hps__cloud--b{left:52%;top:36%;width:36%;opacity:.7}
.gx-hps__ridge{position:absolute;left:-6%;right:-6%;width:112%;display:block;transform-origin:50% 100%}
.gx-hps__ridge--far{bottom:-2%;height:58%}
.gx-hps__ridge--far path:first-child{fill:#141516}
.gx-hps__ridge--mid{bottom:-4%;height:50%}
.gx-hps__ridge--mid path:first-child{fill:#0D0E0F}
.gx-hps__ridge--near{bottom:-6%;height:40%}
.gx-hps__ridge--near path:first-child{fill:#050606}
.gx-hps__rim{fill:none;stroke:rgba(255,106,61,.32);stroke-width:1;vector-effect:non-scaling-stroke}
.gx-hps__ridge--mid .gx-hps__rim{stroke:rgba(236,234,227,.10)}
.gx-hps__ridge--near .gx-hps__rim{stroke:rgba(236,234,227,.06)}
.gx-hps__grain{position:absolute;inset:0;pointer-events:none;opacity:.5;
  background-image:repeating-linear-gradient(0deg,rgba(236,234,227,.03) 0 1px,transparent 1px 3px)}
.gx-hps__hud,.gx-hps__hint{position:absolute;left:18px;right:18px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#8A8B85;z-index:3}
.gx-hps__hud{top:14px}
.gx-hps__hud [data-read]{color:#FF6A3D;font-variant-numeric:tabular-nums}
.gx-hps__hint{bottom:13px;color:#6F7069}
`;

const twHtml = `
<div class="gx-hps relative h-full min-h-[300px] w-full overflow-hidden bg-[#0A0B0B] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 overflow-hidden" data-scene>
    <span class="absolute -inset-[6%] bg-[radial-gradient(70%_60%_at_52%_78%,rgba(255,106,61,0.2),rgba(255,106,61,0.05)_34%,transparent_62%),linear-gradient(180deg,#111214,#151515_44%,#221A16_74%,#2B1B14)]" data-layer data-depth="3" aria-hidden="true"></span>
    <span class="absolute left-1/2 top-[56%] -ml-[60px] -mt-[60px] h-[120px] w-[120px] rounded-full bg-[radial-gradient(circle,rgba(255,198,168,0.9),rgba(255,106,61,0.55)_42%,transparent_72%)] blur-[1px]" data-layer data-depth="8" aria-hidden="true"></span>
    <span class="absolute left-[14%] top-[24%] h-[26px] w-[44%] rounded-full bg-[linear-gradient(90deg,transparent,rgba(236,234,227,0.16),transparent)] blur-[7px]" data-layer data-depth="13" aria-hidden="true"></span>
    <span class="absolute left-[52%] top-[36%] h-[26px] w-[36%] rounded-full bg-[linear-gradient(90deg,transparent,rgba(236,234,227,0.16),transparent)] opacity-70 blur-[7px]" data-layer data-depth="17" aria-hidden="true"></span>
    <svg class="absolute -left-[6%] -right-[6%] bottom-[-2%] h-[58%] w-[112%] origin-bottom" data-layer data-depth="9" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path class="fill-[#141516]" d="M0 84 L40 72 L76 79 L110 60 L150 71 L186 52 L226 69 L262 57 L300 73 L340 63 L400 77 V120 H0 Z"></path><path class="fill-none stroke-[rgba(255,106,61,0.32)] [stroke-width:1]" d="M0 84 L40 72 L76 79 L110 60 L150 71 L186 52 L226 69 L262 57 L300 73 L340 63 L400 77"></path></svg>
    <svg class="absolute -left-[6%] -right-[6%] bottom-[-4%] h-[50%] w-[112%] origin-bottom" data-layer data-depth="21" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path class="fill-[#0D0E0F]" d="M0 96 L36 83 L70 92 L104 77 L142 88 L182 69 L220 84 L258 73 L298 88 L336 77 L400 92 V120 H0 Z"></path><path class="fill-none stroke-[rgba(236,234,227,0.1)] [stroke-width:1]" d="M0 96 L36 83 L70 92 L104 77 L142 88 L182 69 L220 84 L258 73 L298 88 L336 77 L400 92"></path></svg>
    <svg class="absolute -left-[6%] -right-[6%] bottom-[-6%] h-[40%] w-[112%] origin-bottom" data-layer data-depth="34" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path class="fill-[#050606]" d="M0 108 L44 95 L84 104 L128 91 L168 102 L212 87 L252 100 L296 91 L344 104 L400 97 V120 H0 Z"></path><path class="fill-none stroke-[rgba(236,234,227,0.06)] [stroke-width:1]" d="M0 108 L44 95 L84 104 L128 91 L168 102 L212 87 L252 100 L296 91 L344 104 L400 97"></path></svg>
    <span class="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(236,234,227,0.03)_0_1px,transparent_1px_3px)] opacity-50" aria-hidden="true"></span>
  </div>
  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[3] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#8A8B85]"><span>HORIZON / 18</span><span class="tabular-nums text-[#FF6A3D]" data-read>DRIFT 0.0 / 0.0 PX</span></div>
  <div class="pointer-events-none absolute inset-x-4 bottom-3 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#6F7069]"><span>6 PLANES · 3 / 8 / 9 / 13 / 21 / 34</span><span>MOVE TO DRIFT</span></div>
</div>
`;

const twCss = `
.gx-hps [data-layer]{will-change:transform;transition:transform .5s cubic-bezier(.16,1,.3,1)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const layers = Array.from(root.querySelectorAll('[data-layer]'));
  const read = root.querySelector('[data-read]');
  if (!stage || !layers.length) return () => {};
  const ac = new AbortController();
  let raf = 0;

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    const dx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    const dy = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      layers.forEach((layer) => {
        const depth = parseFloat(layer.getAttribute('data-depth')) || 0;
        const x = dx * depth * 0.9;
        const y = dy * depth * 0.34;
        layer.style.transition = 'transform .28s cubic-bezier(.2,.8,.2,1)';
        layer.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)';
      });
      if (read) read.textContent = 'DRIFT ' + (dx * 34 * 0.9).toFixed(1) + ' / ' + (dy * 34 * 0.34).toFixed(1) + ' PX';
    });
  };

  const leave = () => {
    if (raf) cancelAnimationFrame(raf);
    layers.forEach((layer) => {
      layer.style.transition = 'transform .8s cubic-bezier(.16,1,.3,1)';
      layer.style.transform = '';
    });
    if (read) read.textContent = 'DRIFT 0.0 / 0.0 PX';
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', leave, { signal: ac.signal });

  return () => {
    if (raf) cancelAnimationFrame(raf);
    ac.abort();
    layers.forEach((layer) => { layer.style.transform = ''; layer.style.transition = ''; });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-hps',
  componentName: 'HorizonParallaxStrip'
});

export const mount = component.mount;
export const code = component.code;
export default component;

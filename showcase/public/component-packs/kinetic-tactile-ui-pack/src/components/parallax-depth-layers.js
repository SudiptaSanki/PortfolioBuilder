import { define } from '../_kit.js';

/* 08 — Parallax depth layers
   Four planes sit at different depths. The pointer shifts each by its own
   amount, so the nearest chip travels three times as far as the back plate. */

export const meta = {
  slug: 'parallax-depth-layers',
  name: 'Parallax depth layers',
  group: '3D Tilt & Depth Cards',
  blurb: 'Four planes at different depths move by different amounts under the pointer, so the front chip travels three times as far as the back plate.',
  hint: 'move to separate layers'
};

const html = `
<div class="gx-pdl__stage" data-stage>
  <div class="gx-pdl__scene" data-scene>
    <span class="gx-pdl__layer gx-pdl__grid" data-layer data-depth="7" aria-hidden="true"></span>
    <span class="gx-pdl__layer gx-pdl__num" data-layer data-depth="16" aria-hidden="true">08</span>
    <div class="gx-pdl__layer gx-pdl__card" data-layer data-depth="26">
      <span class="gx-pdl__label">LAYERED DEPTH</span>
      <h3 class="gx-pdl__title">Parallax<br />layers</h3>
      <span class="gx-pdl__meta">4 PLANES · 7 / 16 / 26 / 40</span>
    </div>
    <span class="gx-pdl__layer gx-pdl__chip" data-layer data-depth="40">FOCUS / 08</span>
    <span class="gx-pdl__layer gx-pdl__rule" data-layer data-depth="52" aria-hidden="true"></span>
  </div>
  <div class="gx-pdl__hud"><span>DEPTH / 08</span><span data-read>ΔX 0.0 · ΔY 0.0 PX</span></div>
</div>
`;

const css = `
.gx-pdl{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(110% 110% at 70% 10%,#181818 0%,#101010 55%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-pdl *,.gx-pdl *::before,.gx-pdl *::after{box-sizing:border-box}
.gx-pdl__stage{position:absolute;inset:0;display:grid;place-items:center;padding:40px 24px 36px;perspective:1000px}
.gx-pdl__scene{position:relative;width:100%;max-width:320px;aspect-ratio:1.45;transform-style:preserve-3d}
.gx-pdl__layer{position:absolute;will-change:transform;transition:transform .55s cubic-bezier(.16,1,.3,1)}
.gx-pdl__grid{inset:0;background-image:linear-gradient(rgba(236,234,227,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(236,234,227,.08) 1px,transparent 1px);
  background-size:26px 26px;border:1px solid rgba(236,234,227,.1);border-radius:6px}
.gx-pdl__num{right:0;bottom:2px;font-size:108px;line-height:.8;font-weight:500;letter-spacing:-.07em;
  color:transparent;-webkit-text-stroke:1px rgba(236,234,227,.13);pointer-events:none;z-index:1}
.gx-pdl__card{left:14px;top:0;bottom:0;margin:auto 0;height:fit-content;width:74%;padding:16px 16px 14px;border-radius:8px;
  background:linear-gradient(150deg,#232323,#151515 70%);border:1px solid rgba(236,234,227,.16);
  box-shadow:0 26px 50px rgba(0,0,0,.55);display:flex;flex-direction:column;gap:9px;z-index:2}
.gx-pdl__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;color:#FF6A3D}
.gx-pdl__title{margin:0;font-size:clamp(24px,6.4cqi,32px);line-height:.94;font-weight:500;letter-spacing:-.045em}
.gx-pdl__meta{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;color:#767771}
.gx-pdl__chip{right:10px;top:12px;padding:7px 10px;border-radius:999px;background:#A9E8C4;color:#08281A;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.14em;z-index:3;
  box-shadow:0 10px 24px rgba(0,0,0,.45)}
.gx-pdl__rule{left:0;right:0;bottom:26%;height:1px;background:repeating-linear-gradient(90deg,rgba(255,106,61,.6) 0 5px,transparent 5px 11px);z-index:1}
.gx-pdl__hud{position:absolute;left:20px;right:20px;bottom:13px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#5F605B}
.gx-pdl__hud [data-read]{color:#ECEAE3}
@media (max-width:480px){.gx-pdl__num{font-size:88px}.gx-pdl__card{width:78%}}
`;

const twHtml = `
<div class="gx-pdl relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 grid place-items-center px-6 pb-9 pt-10 [perspective:1000px]">
    <div class="relative aspect-[1.45] w-full max-w-[320px] [transform-style:preserve-3d]" data-scene>
      <span class="absolute inset-0 rounded-md border border-[rgba(236,234,227,0.1)] bg-[linear-gradient(rgba(236,234,227,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(236,234,227,0.08)_1px,transparent_1px)] bg-[length:26px_26px] will-change-transform" data-layer data-depth="7" aria-hidden="true"></span>
      <span class="pointer-events-none absolute bottom-0.5 right-0 z-[1] text-[108px] font-medium leading-[0.8] tracking-[-0.07em] text-transparent [-webkit-text-stroke:1px_rgba(236,234,227,0.13)] will-change-transform" data-layer data-depth="16" aria-hidden="true">08</span>
      <div class="absolute inset-y-0 left-3.5 z-[2] my-auto flex h-fit w-[74%] flex-col gap-2.5 rounded-lg border border-[rgba(236,234,227,0.16)] bg-[linear-gradient(150deg,#232323,#151515_70%)] px-4 pb-3.5 pt-4 shadow-[0_26px_50px_rgba(0,0,0,0.55)] will-change-transform" data-layer data-depth="26">
        <span class="font-mono text-[7.5px] tracking-[0.18em] text-[#FF6A3D]">LAYERED DEPTH</span>
        <h3 class="m-0 text-[clamp(24px,6.4cqi,32px)] font-medium leading-[0.94] tracking-[-0.045em]">Parallax<br />layers</h3>
        <span class="font-mono text-[7px] tracking-[0.12em] text-[#767771]">4 PLANES · 7 / 16 / 26 / 40</span>
      </div>
      <span class="absolute right-2.5 top-3 z-[3] rounded-full bg-[#A9E8C4] px-2.5 py-1.5 font-mono text-[7.5px] tracking-[0.14em] text-[#08281A] shadow-[0_10px_24px_rgba(0,0,0,0.45)] will-change-transform" data-layer data-depth="40">FOCUS / 08</span>
      <span class="absolute inset-x-0 bottom-[26%] z-[1] h-px bg-[repeating-linear-gradient(90deg,rgba(255,106,61,0.6)_0_5px,transparent_5px_11px)] will-change-transform" data-layer data-depth="52" aria-hidden="true"></span>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-3 flex justify-between font-mono text-[8px] tracking-[0.16em] text-[#5F605B]"><span>DEPTH / 08</span><span class="text-[#ECEAE3]" data-read>ΔX 0.0 · ΔY 0.0 PX</span></div>
</div>
`;

const twCss = `
.gx-pdl [data-layer]{will-change:transform;transition:transform .55s cubic-bezier(.16,1,.3,1)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const layers = Array.from(root.querySelectorAll('[data-layer]'));
  const read = root.querySelector('[data-read]');
  if (!stage || !layers.length) return () => {};
  const ac = new AbortController();
  let frame = 0;

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    const dx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    const dy = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      layers.forEach((layer) => {
        const depth = parseFloat(layer.getAttribute('data-depth')) || 0;
        const x = dx * depth;
        const y = dy * depth;
        const spin = (layer.getAttribute('data-depth') === '26' ? 1 : 0.4) * dx * 2.4;
        layer.style.transition = 'transform .18s cubic-bezier(.2,.8,.2,1)';
        layer.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,' + (depth * 0.6).toFixed(1) + 'px) rotate(' + spin.toFixed(2) + 'deg)';
      });
      if (read) {
        const front = layers.find((layer) => layer.getAttribute('data-depth') === '40') || layers[0];
        const d = parseFloat(front.getAttribute('data-depth')) || 0;
        read.textContent = 'ΔX ' + (dx * d).toFixed(1) + ' · ΔY ' + (dy * d).toFixed(1) + ' PX';
      }
    });
  };

  const leave = () => {
    if (frame) cancelAnimationFrame(frame);
    layers.forEach((layer) => {
      layer.style.transition = 'transform .7s cubic-bezier(.16,1,.3,1)';
      layer.style.transform = '';
    });
    if (read) read.textContent = 'ΔX 0.0 · ΔY 0.0 PX';
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', leave, { signal: ac.signal });

  return () => {
    if (frame) cancelAnimationFrame(frame);
    ac.abort();
    layers.forEach((layer) => { layer.style.transform = ''; layer.style.transition = ''; });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-pdl',
  componentName: 'ParallaxDepthLayers'
});

export const mount = component.mount;
export const code = component.code;
export default component;

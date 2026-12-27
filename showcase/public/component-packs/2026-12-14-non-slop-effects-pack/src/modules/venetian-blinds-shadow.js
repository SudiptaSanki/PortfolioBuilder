import { define } from '../_kit.js';

/* 15 — Venetian blinds shadow
   Hard slatted shadow raked across a lit portrait. The pointer slides the
   whole shutter, so the bars crawl over the face instead of sitting still. */

export const meta = {
  slug: 'venetian-blinds-shadow',
  name: 'Venetian blinds shadow',
  group: 'Cinematic Lighting & Cutout Presets',
  blurb: 'Hard slatted shadow raked across a lit portrait, with the whole shutter sliding as the pointer moves so the bars crawl over the face.',
  hint: 'move to slide the shutter'
};

const IMG = 'https://images.unsplash.com/photo-1790574318473-b29d8636d76b?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=80';

const html = `
<div class="fx-vb" data-root>
  <div class="fx-vb__stage" data-stage tabindex="0" role="img" aria-label="A portrait with hard slatted blind shadows raking across it. Move the pointer to slide the shutter.">
    <img class="fx-vb__photo" loading="lazy" decoding="async" src="${IMG}" alt="A woman turned toward a low window light" />
    <span class="fx-vb__grade" aria-hidden="true"></span>
    <span class="fx-vb__slats" data-slats aria-hidden="true"></span>
    <span class="fx-vb__lift" aria-hidden="true"></span>
    <span class="fx-vb__glow" data-glow aria-hidden="true"></span>
    <div class="fx-vb__readout">
      <span class="fx-vb__pitch">PITCH 22PX · ANGLE 26°</span>
    </div>
  </div>

  <div class="fx-vb__hud">
    <span class="fx-vb__tag">SHUTTER · HARD EDGE</span>
    <span class="fx-vb__read" data-read>OFFSET 0</span>
  </div>
  <p class="fx-vb__hint">MOVE TO SLIDE · ARROWS NUDGE · ENTER RESETS</p>
</div>
`;

const css = `
.fx-vb{position:relative;width:100%;height:100%;overflow:hidden;background:#08070B;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-vb *,.fx-vb *::before,.fx-vb *::after{box-sizing:border-box}
.fx-vb__stage{position:absolute;inset:0;overflow:hidden;outline:none;cursor:ns-resize;touch-action:pan-y}
.fx-vb__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-vb__photo{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;
  object-position:50% 28%;filter:saturate(.88) contrast(1.05) brightness(.9)}
.fx-vb__grade{position:absolute;inset:0;mix-blend-mode:multiply;
  background:radial-gradient(70% 64% at 44% 32%,rgba(255,246,226,.1),rgba(8,7,11,.5) 62%,rgba(4,4,7,.94) 100%)}
.fx-vb__slats{position:absolute;inset:-14%;will-change:transform;
  background:repeating-linear-gradient(96deg,rgba(4,4,7,.84) 0 13px,transparent 13px 24px);
  -webkit-mask-image:radial-gradient(78% 72% at 48% 40%,#000 12%,rgba(0,0,0,.5) 62%,transparent 92%);
  mask-image:radial-gradient(78% 72% at 48% 40%,#000 12%,rgba(0,0,0,.5) 62%,transparent 92%)}
.fx-vb__lift{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(120deg,rgba(255,236,200,.1) 0%,transparent 42%,rgba(6,5,10,.5) 100%)}
.fx-vb__glow{position:absolute;left:18%;top:10%;width:48%;height:52%;pointer-events:none;
  background:radial-gradient(circle,rgba(255,244,214,.24),transparent 68%);filter:blur(14px);will-change:transform}
.fx-vb__readout{position:absolute;right:14px;bottom:44px;text-align:right}
.fx-vb__pitch{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:rgba(241,245,249,.6)}
.fx-vb__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-vb__tag,.fx-vb__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-vb__tag{color:#EBD9B4}
.fx-vb__read{color:#FFE7BE;font-variant-numeric:tabular-nums}
.fx-vb__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#08070B] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-vb__stage absolute inset-0 cursor-ns-resize overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="A portrait with hard slatted blind shadows raking across it. Move the pointer to slide the shutter.">
    <img class="fx-vb__photo absolute inset-0 block h-full w-full object-cover" loading="lazy" decoding="async" src="${IMG}" alt="A woman turned toward a low window light" />
    <span class="fx-vb__grade absolute inset-0 mix-blend-multiply" aria-hidden="true"></span>
    <span class="fx-vb__slats absolute -inset-[14%]" data-slats aria-hidden="true"></span>
    <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,236,200,0.1)_0%,transparent_42%,rgba(6,5,10,0.5)_100%)]" aria-hidden="true"></span>
    <span class="fx-vb__glow absolute left-[18%] top-[10%] h-[52%] w-[48%] blur-[14px]" data-glow aria-hidden="true"></span>
    <div class="absolute bottom-11 right-3.5 text-right">
      <span class="fx-vb__pitch">PITCH 22PX · ANGLE 26°</span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-vb__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#EBD9B4]">SHUTTER · HARD EDGE</span>
    <span class="fx-vb__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#FFE7BE]" data-read>OFFSET 0</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">MOVE TO SLIDE · ARROWS NUDGE · ENTER RESETS</p>
</div>
`;

const twCss = `
.fx-vb__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-vb__photo{object-position:50% 28%;filter:saturate(0.88) contrast(1.05) brightness(0.9)}
.fx-vb__grade{background:radial-gradient(70%_64%_at_44%_32%,rgba(255,246,226,0.1),rgba(8,7,11,0.5)_62%,rgba(4,4,7,0.94)_100%)}
.fx-vb__slats{will-change:transform;background:repeating-linear-gradient(96deg,rgba(4,4,7,0.84)_0_13px,transparent_13px_24px);-webkit-mask-image:radial-gradient(78%_72%_at_48%_40%,#000_12%,rgba(0,0,0,0.5)_62%,transparent_92%);mask-image:radial-gradient(78%_72%_at_48%_40%,#000_12%,rgba(0,0,0,0.5)_62%,transparent_92%)}
.fx-vb__glow{background:radial-gradient(circle,rgba(255,244,214,0.24),transparent_68%);pointer-events:none;will-change:transform}
.fx-vb__pitch{font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.18em;color:rgba(241,245,249,0.6)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const slats = root.querySelector('[data-slats]');
  const glow = root.querySelector('[data-glow]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;

  let x = 0;
  let y = 0;
  let gx = 0;
  let gy = 0;
  let raf = 0;

  function paint() {
    slats.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    glow.style.transform = 'translate3d(' + (gx * 0.6).toFixed(1) + 'px,' + (gy * 0.4).toFixed(1) + 'px,0)';
    read.textContent = 'OFFSET ' + Math.round(x) + ' · ' + Math.round(y);
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    gx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 34;
    gy = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 46;
  }, { signal });
  stage.addEventListener('pointerleave', () => { gx = 0; gy = 0; }, { signal });

  stage.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 16 : 6;
    let used = true;
    if (event.key === 'ArrowRight') gx += step;
    else if (event.key === 'ArrowLeft') gx -= step;
    else if (event.key === 'ArrowDown') gy += step;
    else if (event.key === 'ArrowUp') gy -= step;
    else if (event.key === 'Enter' || event.key === ' ') { gx = 0; gy = 0; }
    else used = false;
    if (!used) return;
    event.preventDefault();
  }, { signal });

  function tick() {
    x += (gx - x) * 0.1;
    y += (gy - y) * 0.1;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-vb',
  componentName: 'VenetianShadow'
});

export const mount = component.mount;
export const code = component.code;
export default component;

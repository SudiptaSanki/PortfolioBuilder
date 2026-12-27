import { define } from '../_kit.js';

/* 04 — Liquid mercury slider
   A chrome channel with a mercury bead for a thumb: the bead stretches along
   the direction of travel, trails a smaller satellite drop, and settles into a
   sphere when it stops. Pointer drag, arrows, Home and End. */

export const meta = {
  slug: 'mercury-slider',
  name: 'Liquid mercury slider',
  group: 'Aqua & Chrome Controls',
  blurb: 'A chrome channel with a mercury bead for a thumb. The bead stretches with its velocity and trails a satellite drop, settling into a sphere when it stops.',
  hint: 'drag the bead · arrow keys · home/end'
};

const html = `
<div class="fx-hg" data-root>
  <span class="fx-hg__room" aria-hidden="true"></span>

  <div class="fx-hg__panel">
    <header class="fx-hg__head">
      <span class="fx-hg__kicker">LIQUID MERCURY · HG-80</span>
      <span class="fx-hg__read" data-read>64 %</span>
    </header>

    <div class="fx-hg__slider" data-slider role="slider" tabindex="0"
      aria-label="Mercury level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" aria-valuetext="64 percent">
      <span class="fx-hg__channel" aria-hidden="true">
        <span class="fx-hg__fill" data-fill></span>
        <span class="fx-hg__ticks" data-ticks></span>
      </span>
      <span class="fx-hg__satellite" data-sat aria-hidden="true"></span>
      <span class="fx-hg__bead" data-bead aria-hidden="true"><i></i></span>
    </div>

    <div class="fx-hg__scale" aria-hidden="true">
      <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
    </div>

    <p class="fx-hg__hint">DRAG THE BEAD · ARROWS NUDGE 4 % · HOME / END SNAP</p>
  </div>
</div>
`;

const css = `
.fx-hg{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(70% 60% at 44% 22%,#EAF9FF,#B8DEEE 58%,#84B9CE 100%);color:#05313F;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-hg,.fx-hg *,.fx-hg *::before,.fx-hg *::after{box-sizing:border-box}
.fx-hg__room{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(36% 26% at 78% 16%,rgba(255,255,255,.92),transparent 70%),
    radial-gradient(50% 40% at 20% 88%,rgba(0,120,160,.18),transparent 72%)}
.fx-hg__panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:min(88%,400px);padding:clamp(14px,3.6cqw,22px) clamp(16px,4cqw,24px) clamp(10px,2.6cqw,16px);
  border-radius:14px;background:linear-gradient(168deg,#FBFEFF,#DCEAF2 52%,#C1D5E1 100%);
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 1px 0 #fff inset,0 20px 38px rgba(6,70,96,.24),0 0 0 1px rgba(6,70,96,.12)}
.fx-hg__head{display:flex;align-items:baseline;gap:10px;margin-bottom:clamp(14px,3.4cqw,20px)}
.fx-hg__kicker{font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;
  color:#5C8698;text-transform:uppercase}
.fx-hg__read{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:10px;letter-spacing:.04em;
  color:#0A6079;font-variant-numeric:tabular-nums}
.fx-hg__slider{position:relative;height:44px;touch-action:none;cursor:grab}
.fx-hg__slider:active{cursor:grabbing}
.fx-hg__slider:focus-visible{outline:2px solid #05313F;outline-offset:6px;border-radius:8px}
.fx-hg__channel{position:absolute;left:0;right:0;top:50%;height:16px;margin-top:-8px;border-radius:999px;
  background:linear-gradient(180deg,#7C97A6,#C6D8E2 26%,#F4FBFE 46%,#9DB6C4 74%,#6B8A9A 100%);
  box-shadow:0 2px 4px rgba(0,50,72,.32) inset,0 1px 0 rgba(255,255,255,.9);
  overflow:hidden}
.fx-hg__fill{position:absolute;left:3px;top:3px;bottom:3px;width:60%;border-radius:999px;
  background:linear-gradient(180deg,#F7FDFF 0%,#C6DDE8 18%,#7B9CAD 46%,#43697C 72%,#27485A 100%);
  box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 -2px 4px rgba(0,30,44,.6) inset}
.fx-hg__ticks{position:absolute;inset:0;
  background:repeating-linear-gradient(90deg,rgba(6,70,96,.24) 0 1px,transparent 1px 10%);
  mask-image:linear-gradient(180deg,transparent 40%,#000 46%,#000 54%,transparent 60%);opacity:.7}
.fx-hg__bead{position:absolute;left:60%;top:50%;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;
  background:
    radial-gradient(circle at 34% 26%,#FFFFFF 0 6%,rgba(255,255,255,.9) 12%,rgba(214,235,244,.85) 26%,rgba(126,158,175,.9) 52%,rgba(58,92,110,.95) 78%,#2A4A58 100%);
  box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 -6px 10px rgba(0,40,60,.5) inset,
    0 8px 16px rgba(6,60,84,.4),0 0 0 1px rgba(255,255,255,.55);
  transition:transform .18s cubic-bezier(.2,1.4,.4,1),width .18s,height .18s,margin .18s;
  will-change:left,transform}
.fx-hg__bead i{position:absolute;left:22%;top:18%;width:26%;height:20%;border-radius:50%;
  background:radial-gradient(circle,rgba(255,255,255,.98),rgba(255,255,255,0));filter:blur(.5px)}
.fx-hg__bead.is-drag{box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 -8px 14px rgba(0,40,60,.55) inset,
  0 12px 22px rgba(6,60,84,.46),0 0 0 1px rgba(255,255,255,.6),0 0 20px rgba(190,235,255,.8)}
.fx-hg__satellite{position:absolute;left:52%;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;
  background:radial-gradient(circle at 36% 30%,#FFFFFF,rgba(210,232,242,.95) 40%,rgba(88,124,142,.95) 100%);
  box-shadow:0 2px 5px rgba(6,60,84,.4),0 0 0 1px rgba(255,255,255,.6);
  opacity:.85;transition:opacity .2s;will-change:left,transform}
.fx-hg__scale{display:flex;justify-content:space-between;margin-top:4px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;color:#6A93A4}
.fx-hg__hint{margin:12px 0 0;font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.04em;
  color:#5C8698;text-transform:uppercase}
@container (max-width:430px){
  .fx-hg__panel{width:min(92%,340px)}
  .fx-hg__bead{width:32px;height:32px;margin:-16px 0 0 -16px}
  .fx-hg__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(70%_60%_at_44%_22%,#EAF9FF,#B8DEEE_58%,#84B9CE_100%)] text-[#05313F] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(36%_26%_at_78%_16%,rgba(255,255,255,0.92),transparent_70%),radial-gradient(50%_40%_at_20%_88%,rgba(0,120,160,0.18),transparent_72%)]" aria-hidden="true"></span>

  <div class="absolute left-1/2 top-1/2 w-[min(88%,400px)] -translate-x-1/2 -translate-y-1/2 rounded-[14px] border border-white/95 bg-[linear-gradient(168deg,#FBFEFF,#DCEAF2_52%,#C1D5E1_100%)] px-[clamp(16px,4cqw,24px)] pb-[clamp(10px,2.6cqw,16px)] pt-[clamp(14px,3.6cqw,22px)] shadow-[0_1px_0_#fff_inset,0_20px_38px_rgba(6,70,96,0.24),0_0_0_1px_rgba(6,70,96,0.12)]">
    <header class="mb-[clamp(14px,3.4cqw,20px)] flex items-baseline gap-2.5">
      <span class="font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em] text-[#5C8698]">LIQUID MERCURY · HG-80</span>
      <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[10px] tracking-[0.04em] text-[#0A6079] tabular-nums" data-read>64 %</span>
    </header>

    <div class="fx-hg__slider relative h-11 cursor-grab touch-none active:cursor-grabbing" data-slider role="slider" tabindex="0" aria-label="Mercury level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" aria-valuetext="64 percent">
      <span class="fx-hg__channel absolute inset-x-0 top-1/2 -mt-2 h-4 overflow-hidden rounded-full" aria-hidden="true">
        <span class="fx-hg__fill absolute inset-y-[3px] left-[3px] w-[60%] rounded-full" data-fill></span>
        <span class="fx-hg__ticks absolute inset-0" data-ticks></span>
      </span>
      <span class="fx-hg__satellite absolute left-[52%] top-1/2 -ml-1.5 -mt-1.5 size-3 rounded-full opacity-85" data-sat aria-hidden="true"></span>
      <span class="fx-hg__bead absolute left-[60%] top-1/2 -ml-[19px] -mt-[19px] size-[38px] rounded-full" data-bead aria-hidden="true"><i></i></span>
    </div>

    <div class="mt-1 flex justify-between font-[Silkscreen,ui-monospace,monospace] text-[6px] text-[#6A93A4]" aria-hidden="true">
      <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
    </div>

    <p class="mb-0 mt-3 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.04em] text-[#5C8698]">DRAG THE BEAD · ARROWS NUDGE 4 % · HOME / END SNAP</p>
  </div>
</div>
`;

const twCss = `
.fx-hg__slider{outline:none}
.fx-hg__slider:focus-visible{outline:2px solid #05313F;outline-offset:6px;border-radius:8px}
.fx-hg__channel{background:linear-gradient(180deg,#7C97A6,#C6D8E2_26%,#F4FBFE_46%,#9DB6C4_74%,#6B8A9A_100%);box-shadow:0_2px_4px_rgba(0,50,72,0.32)_inset,0_1px_0_rgba(255,255,255,0.9)}
.fx-hg__fill{background:linear-gradient(180deg,#F7FDFF_0%,#C6DDE8_18%,#7B9CAD_46%,#43697C_72%,#27485A_100%);box-shadow:0_1px_0_rgba(255,255,255,0.9)_inset,0_-2px_4px_rgba(0,30,44,0.6)_inset}
.fx-hg__ticks{background:repeating-linear-gradient(90deg,rgba(6,70,96,0.24)_0_1px,transparent_1px_10%);mask-image:linear-gradient(180deg,transparent_40%,#000_46%,#000_54%,transparent_60%);opacity:0.7}
.fx-hg__bead{background:radial-gradient(circle_at_34%_26%,#FFFFFF_0_6%,rgba(255,255,255,0.9)_12%,rgba(214,235,244,0.85)_26%,rgba(126,158,175,0.9)_52%,rgba(58,92,110,0.95)_78%,#2A4A58_100%);box-shadow:0_1px_0_rgba(255,255,255,0.9)_inset,0_-6px_10px_rgba(0,40,60,0.5)_inset,0_8px_16px_rgba(6,60,84,0.4),0_0_0_1px_rgba(255,255,255,0.55);transition:transform_0.18s_cubic-bezier(0.2,1.4,0.4,1),width_0.18s,height_0.18s,margin_0.18s;will-change:left,transform}
.fx-hg__bead i{position:absolute;left:22%;top:18%;width:26%;height:20%;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,0.98),rgba(255,255,255,0));filter:blur(0.5px)}
.fx-hg__bead.is-drag{box-shadow:0_1px_0_rgba(255,255,255,0.9)_inset,0_-8px_14px_rgba(0,40,60,0.55)_inset,0_12px_22px_rgba(6,60,84,0.46),0_0_0_1px_rgba(255,255,255,0.6),0_0_20px_rgba(190,235,255,0.8)}
.fx-hg__satellite{background:radial-gradient(circle_at_36%_30%,#FFFFFF,rgba(210,232,242,0.95)_40%,rgba(88,124,142,0.95)_100%);box-shadow:0_2px_5px_rgba(6,60,84,0.4),0_0_0_1px_rgba(255,255,255,0.6);transition:opacity_0.2s;will-change:left,transform}
@container (max-width:430px){
  .fx-hg__bead{width:32px;height:32px;margin:-16px_0_0_-16px}
}
`;

function setup(root) {
  const slider = root.querySelector('[data-slider]');
  const bead = root.querySelector('[data-bead]');
  const sat = root.querySelector('[data-sat]');
  const fill = root.querySelector('[data-fill]');
  const read = root.querySelector('[data-read]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let value = 64;
  let dragging = false;
  let lastX = 0;
  let velocity = 0;
  let settle = 0;

  function paint() {
    const pct = Math.max(0, Math.min(100, value));
    const ratio = pct / 100;
    bead.style.left = ratio * 100 + '%';
    fill.style.width = 'calc(' + (ratio * 100).toFixed(2) + '% - 6px)';
    read.textContent = Math.round(pct) + ' %';
    slider.setAttribute('aria-valuenow', String(Math.round(pct)));
    slider.setAttribute('aria-valuetext', Math.round(pct) + ' percent');
    const stretch = Math.min(18, Math.abs(velocity) * 2.2);
    if (!reduce) {
      bead.style.width = (38 + stretch).toFixed(1) + 'px';
      bead.style.height = (38 - stretch * 0.45).toFixed(1) + 'px';
      bead.style.margin = (-(38 - stretch * 0.45) / 2).toFixed(1) + 'px 0 0 ' + (-(38 + stretch) / 2).toFixed(1) + 'px';
    }
    const trail = Math.min(1, Math.abs(velocity) / 12);
    sat.style.left = (ratio * 100 - Math.sign(velocity) * trail * 3.4).toFixed(2) + '%';
    sat.style.opacity = (0.25 + trail * 0.7).toFixed(2);
    sat.style.transform = 'scale(' + (0.8 + trail * 0.7).toFixed(2) + ')';
  }

  function setFromClientX(clientX) {
    const rect = slider.getBoundingClientRect();
    const ratio = (clientX - rect.left) / Math.max(1, rect.width);
    const next = Math.max(0, Math.min(100, ratio * 100));
    velocity = next - value;
    value = next;
    paint();
    window.clearTimeout(settle);
    settle = window.setTimeout(() => {
      velocity = 0;
      paint();
    }, 140);
  }

  slider.addEventListener('pointerdown', (event) => {
    dragging = true;
    lastX = event.clientX;
    bead.classList.add('is-drag');
    if (slider.setPointerCapture) {
      try { slider.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    }
    setFromClientX(event.clientX);
  });

  slider.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    lastX = event.clientX;
    setFromClientX(event.clientX);
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    bead.classList.remove('is-drag');
    velocity = 0;
    paint();
  };

  slider.addEventListener('pointerup', endDrag);
  slider.addEventListener('pointercancel', endDrag);
  slider.addEventListener('pointerleave', (event) => { if (dragging) endDrag(); void event; });
  void lastX;

  slider.addEventListener('keydown', (event) => {
    let next = value;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = value - 4;
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = value + 4;
    else if (event.key === 'PageDown') next = value - 16;
    else if (event.key === 'PageUp') next = value + 16;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = 100;
    else return;
    event.preventDefault();
    velocity = next - value;
    value = Math.max(0, Math.min(100, next));
    paint();
    window.clearTimeout(settle);
    settle = window.setTimeout(() => { velocity = 0; paint(); }, 160);
  });

  paint();
  return () => {
    window.clearTimeout(settle);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-hg',
  componentName: 'MercurySlider'
});

export const mount = component.mount;
export const code = component.code;
export default component;

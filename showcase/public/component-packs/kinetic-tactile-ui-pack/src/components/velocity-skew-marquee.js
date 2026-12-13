import { define } from '../_kit.js';

/* 14 — Velocity skew marquee
   Three belts, alternating direction. Pointer speed adds drive to every belt
   and shears the type; when the pointer stops, a spring puts the letters back. */

export const meta = {
  slug: 'velocity-skew-marquee',
  name: 'Velocity skew marquee',
  group: 'Scroll & Progress Mechanics',
  blurb: 'Three belts running opposite ways. Pointer velocity adds drive to every belt and shears the type; when the pointer stops, a spring brings it back.',
  hint: 'swipe across the belts'
};

const phrase = 'KINETIC TYPE <i>·</i> CONTINUOUS / 14 <i>·</i> SHEAR ON VELOCITY <i>·</i> ';

const row = (dir, alt) => `
    <div class="gx-vsm__row${alt ? ' gx-vsm__row--alt' : ''}" data-row data-dir="${dir}">
      <div class="gx-vsm__track" data-track><span>${phrase.repeat(2)}${phrase.repeat(2)}</span></div>
    </div>`;

const html = `
<div class="gx-vsm__stage" data-stage>
  <div class="gx-vsm__hud"><span>MARQUEE / 14</span><span data-read>SPEED 1.00× · SKEW 0.0°</span></div>
  <div class="gx-vsm__belts" data-field>
${row(1, false)}
${row(-1, true)}
${row(1, false)}
  </div>
  <div class="gx-vsm__hint"><span>SWIPE TO DRIVE THE BELTS</span><span>3 BELTS · 2 DIRECTIONS</span></div>
</div>
`;

const css = `
.gx-vsm{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(180deg,#111111 0%,#0E0E0E 50%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-vsm *,.gx-vsm *::before,.gx-vsm *::after{box-sizing:border-box}
.gx-vsm__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:42px 0 36px}
.gx-vsm__hud,.gx-vsm__hint{position:absolute;left:18px;right:18px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#767771}
.gx-vsm__hud{top:14px}
.gx-vsm__hud [data-read]{color:#FF6A3D;font-variant-numeric:tabular-nums}
.gx-vsm__hint{bottom:13px;color:#5F605B}
.gx-vsm__belts{display:flex;flex-direction:column;gap:0;border-top:1px solid rgba(236,234,227,.09);border-bottom:1px solid rgba(236,234,227,.09)}
.gx-vsm__row{overflow:hidden;padding:8px 0;will-change:transform}
.gx-vsm__row + .gx-vsm__row{border-top:1px solid rgba(236,234,227,.07)}
.gx-vsm__track{display:flex;width:max-content;white-space:nowrap;will-change:transform}
.gx-vsm__track span{display:block;font-size:clamp(22px,6.6cqi,34px);font-weight:500;letter-spacing:-.04em;color:#ECEAE3;
  padding-right:0}
.gx-vsm__track i{font-style:normal;color:#FF6A3D}
.gx-vsm__row--alt .gx-vsm__track span{color:transparent;-webkit-text-stroke:1px rgba(236,234,227,.45);font-weight:400}
.gx-vsm__row--alt .gx-vsm__track i{color:transparent;-webkit-text-stroke:1px rgba(169,232,196,.8)}
@media (max-width:480px){.gx-vsm__track span{font-size:22px}}
`;

const twHtml = `
<div class="gx-vsm relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-x-4 top-3.5 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>MARQUEE / 14</span><span class="tabular-nums text-[#FF6A3D]" data-read>SPEED 1.00× · SKEW 0.0°</span></div>
  <div class="absolute inset-0 flex flex-col justify-center py-10">
    <div class="flex flex-col border-y border-[rgba(236,234,227,0.09)]" data-field>
      <div class="overflow-hidden py-2 will-change-transform" data-row data-dir="1"><div class="flex w-max whitespace-nowrap will-change-transform" data-track><span class="block text-[clamp(22px,6.6cqi,34px)] font-medium tracking-[-0.04em] text-[#ECEAE3]">KINETIC TYPE <i class="not-italic text-[#FF6A3D]">·</i> CONTINUOUS / 14 <i class="not-italic text-[#FF6A3D]">·</i> SHEAR ON VELOCITY <i class="not-italic text-[#FF6A3D]">·</i> KINETIC TYPE <i class="not-italic text-[#FF6A3D]">·</i> CONTINUOUS / 14 <i class="not-italic text-[#FF6A3D]">·</i> SHEAR ON VELOCITY <i class="not-italic text-[#FF6A3D]">·</i> KINETIC TYPE <i class="not-italic text-[#FF6A3D]">·</i> CONTINUOUS / 14 <i class="not-italic text-[#FF6A3D]">·</i> SHEAR ON VELOCITY <i class="not-italic text-[#FF6A3D]">·</i> KINETIC TYPE <i class="not-italic text-[#FF6A3D]">·</i> CONTINUOUS / 14 <i class="not-italic text-[#FF6A3D]">·</i> SHEAR ON VELOCITY <i class="not-italic text-[#FF6A3D]">·</i> </span></div></div>
      <div class="overflow-hidden border-t border-[rgba(236,234,227,0.07)] py-2 will-change-transform" data-row data-dir="-1"><div class="flex w-max whitespace-nowrap will-change-transform" data-track><span class="block text-[clamp(22px,6.6cqi,34px)] font-normal tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(236,234,227,0.45)]">KINETIC TYPE <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> CONTINUOUS / 14 <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> SHEAR ON VELOCITY <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> KINETIC TYPE <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> CONTINUOUS / 14 <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> SHEAR ON VELOCITY <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> KINETIC TYPE <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> CONTINUOUS / 14 <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> SHEAR ON VELOCITY <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> KINETIC TYPE <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> CONTINUOUS / 14 <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> SHEAR ON VELOCITY <i class="not-italic text-transparent [-webkit-text-stroke:1px_rgba(169,232,196,0.8)]">·</i> </span></div></div>
      <div class="overflow-hidden border-t border-[rgba(236,234,227,0.07)] py-2 will-change-transform" data-row data-dir="1"><div class="flex w-max whitespace-nowrap will-change-transform" data-track><span class="block text-[clamp(22px,6.6cqi,34px)] font-medium tracking-[-0.04em] text-[#ECEAE3]">KINETIC TYPE <i class="not-italic text-[#FF6A3D]">·</i> CONTINUOUS / 14 <i class="not-italic text-[#FF6A3D]">·</i> SHEAR ON VELOCITY <i class="not-italic text-[#FF6A3D]">·</i> KINETIC TYPE <i class="not-italic text-[#FF6A3D]">·</i> CONTINUOUS / 14 <i class="not-italic text-[#FF6A3D]">·</i> SHEAR ON VELOCITY <i class="not-italic text-[#FF6A3D]">·</i> KINETIC TYPE <i class="not-italic text-[#FF6A3D]">·</i> CONTINUOUS / 14 <i class="not-italic text-[#FF6A3D]">·</i> SHEAR ON VELOCITY <i class="not-italic text-[#FF6A3D]">·</i> KINETIC TYPE <i class="not-italic text-[#FF6A3D]">·</i> CONTINUOUS / 14 <i class="not-italic text-[#FF6A3D]">·</i> SHEAR ON VELOCITY <i class="not-italic text-[#FF6A3D]">·</i> </span></div></div>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-4 bottom-3 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#5F605B]"><span>SWIPE TO DRIVE THE BELTS</span><span>3 BELTS · 2 DIRECTIONS</span></div>
</div>
`;

const twCss = '';

function setup(root) {
  const field = root.querySelector('[data-field]');
  const rows = Array.from(root.querySelectorAll('[data-row]'));
  const read = root.querySelector('[data-read]');
  if (!field || !rows.length) return () => {};
  const ac = new AbortController();
  const tracks = rows.map((row) => row.querySelector('[data-track]'));
  const dirs = rows.map((row) => parseFloat(row.getAttribute('data-dir')) || 1);
  const offsets = rows.map(() => 0);
  let boost = 0;
  let skew = 0;
  let lastX = null;
  let raf = 0;
  let last = 0;

  const step = (now) => {
    const dt = Math.min(48, now - (last || now));
    last = now;
    boost *= 0.93;
    skew *= 0.9;
    const speed = 0.042 * (1 + Math.min(9, boost));
    rows.forEach((row, index) => {
      const track = tracks[index];
      if (!track) return;
      const half = track.scrollWidth / 2 || 1;
      offsets[index] -= dirs[index] * speed * dt;
      if (offsets[index] <= -half) offsets[index] += half;
      if (offsets[index] > 0) offsets[index] -= half;
      track.style.transform = 'translate3d(' + offsets[index].toFixed(2) + 'px,0,0) skewX(' + (skew * dirs[index]).toFixed(2) + 'deg)';
    });
    if (read) {
      read.textContent = 'SPEED ' + (1 + Math.min(9, boost)).toFixed(2) + '× · SKEW ' + Math.abs(skew).toFixed(1) + '°';
    }
    raf = requestAnimationFrame(step);
  };

  field.addEventListener('pointermove', (event) => {
    if (lastX === null) { lastX = event.clientX; return; }
    const dx = event.clientX - lastX;
    lastX = event.clientX;
    boost = Math.max(0, Math.min(8, boost + Math.abs(dx) * 0.07));
    skew = Math.max(-13, Math.min(13, skew + dx * 0.22));
  }, { signal: ac.signal });

  field.addEventListener('pointerleave', () => { lastX = null; }, { signal: ac.signal });

  raf = requestAnimationFrame(step);

  return () => {
    cancelAnimationFrame(raf);
    ac.abort();
    tracks.forEach((track) => { if (track) track.style.transform = ''; });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-vsm',
  componentName: 'VelocitySkewMarquee'
});

export const mount = component.mount;
export const code = component.code;
export default component;

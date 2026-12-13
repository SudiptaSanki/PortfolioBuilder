import { define } from '../_kit.js';

/* 26 — Spring detent slider
   A level slider with five detents. Drag it freely and it springs to the
   nearest seat on release; tap a seat and it travels there with overshoot. */

export const meta = {
  slug: 'spring-detent-slider',
  name: 'Spring detent slider',
  group: 'Tactile & Interactive Controls',
  blurb: 'Five detents under a free-dragging knob. Release anywhere and it springs to the nearest seat with overshoot; tap a seat and it travels there.',
  hint: 'drag and release'
};

const names = ['MUTE', 'LOW', 'MID', 'HIGH', 'FULL'];

const html = `
<div class="gx-sds__stage" data-stage>
  <div class="gx-sds__hud"><span>SLIDER / 26</span><span data-read>DENT 03 / 05 · 50%</span></div>
  <div class="gx-sds__read"><b data-value>50</b><i>%</i><span class="gx-sds__name" data-name>MID</span></div>
  <div class="gx-sds__track" data-track role="slider" tabindex="0" aria-label="Spring detent slider" aria-valuemin="0" aria-valuemax="4" aria-valuenow="2">
    <span class="gx-sds__rail" aria-hidden="true"></span>
    <span class="gx-sds__fill" data-fill aria-hidden="true"></span>
${names.map((name, i) => `    <span class="gx-sds__notch" data-notch aria-hidden="true"></span>`).join('\n')}
    <button class="gx-sds__knob" type="button" data-knob aria-hidden="true" tabindex="-1"><i></i></button>
  </div>
  <div class="gx-sds__labels">
${names.map((name) => `    <span>${name}</span>`).join('\n')}
  </div>
  <div class="gx-sds__foot"><span>SPRING 420MS · 5 SEATS</span><span data-note>RELEASE TO SEAT</span></div>
</div>
`;

const css = `
.gx-sds{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(180deg,#131313 0%,#0F0F0F 58%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sds *,.gx-sds *::before,.gx-sds *::after{box-sizing:border-box}
.gx-sds__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:46px 26px 34px;gap:12px}
.gx-sds__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#767771}
.gx-sds__hud [data-read]{color:#FF6A3D;font-variant-numeric:tabular-nums}
.gx-sds__read{display:flex;align-items:baseline;gap:3px}
.gx-sds__read b{font-size:clamp(30px,8.6cqi,40px);font-weight:500;line-height:1;letter-spacing:-.055em;font-variant-numeric:tabular-nums}
.gx-sds__read i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;color:#767771}
.gx-sds__name{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.18em;color:#ECEAE3}
.gx-sds__track{position:relative;height:44px;cursor:ew-resize;touch-action:none;display:flex;align-items:center}
.gx-sds__rail{position:absolute;left:0;right:0;top:50%;height:2px;background:rgba(236,234,227,.12)}
.gx-sds__fill{position:absolute;left:0;top:50%;height:2px;width:50%;background:#FF6A3D;
  box-shadow:0 0 12px rgba(255,106,61,.45);transition:width .42s cubic-bezier(.34,1.4,.64,1)}
.gx-sds__notch{position:absolute;top:50%;width:1px;height:10px;margin-top:-5px;background:rgba(236,234,227,.28)}
.gx-sds__notch:nth-of-type(3){left:0}
.gx-sds__notch:nth-of-type(4){left:25%}
.gx-sds__notch:nth-of-type(5){left:50%}
.gx-sds__notch:nth-of-type(6){left:75%}
.gx-sds__notch:nth-of-type(7){left:100%}
.gx-sds__knob{position:absolute;top:50%;left:50%;width:22px;height:22px;margin:-11px 0 0 -11px;padding:0;border-radius:50%;
  border:1px solid rgba(236,234,227,.5);background:linear-gradient(160deg,#2A2A2A,#141414);cursor:grab;
  display:grid;place-items:center;box-shadow:0 6px 16px rgba(0,0,0,.55);
  transition:left .42s cubic-bezier(.34,1.56,.64,1),transform .2s,border-color .3s}
.gx-sds__knob i{width:5px;height:5px;border-radius:50%;background:#FF6A3D;transition:background .3s}
.gx-sds__knob:active{cursor:grabbing;transform:scale(1.08)}
.gx-sds.is-drag .gx-sds__knob{transition:transform .2s,border-color .3s;border-color:rgba(255,106,61,.85)}
.gx-sds.is-drag .gx-sds__fill{transition:none}
.gx-sds__track:focus-visible .gx-sds__knob{box-shadow:0 0 0 3px rgba(255,106,61,.35)}
.gx-sds__labels{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.14em;color:#5F605B}
.gx-sds__labels span{transform:translateX(-50%)}
.gx-sds__labels span:first-child{transform:none}
.gx-sds__labels span:last-child{transform:translateX(0)}
.gx-sds__foot{position:absolute;left:20px;right:20px;bottom:13px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;color:#4E4F4A}
.gx-sds__foot [data-note]{color:#8A8B85}
@media (max-width:480px){.gx-sds__stage{padding-inline:20px}}
`;

const twHtml = `
<div class="gx-sds relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>SLIDER / 26</span><span class="tabular-nums text-[#FF6A3D]" data-read>DENT 03 / 05 · 50%</span></div>
  <div class="absolute inset-0 flex flex-col justify-center gap-3 px-6 pb-8 pt-11">
    <div class="flex items-baseline gap-1"><b class="text-[clamp(30px,8.6cqi,40px)] font-medium leading-none tracking-[-0.055em] tabular-nums" data-value>50</b><i class="font-mono text-[10px] not-italic text-[#767771]">%</i><span class="ml-auto font-mono text-[8px] tracking-[0.18em] text-[#ECEAE3]" data-name>MID</span></div>
    <div class="relative flex h-11 cursor-ew-resize touch-none items-center" data-track role="slider" tabindex="0" aria-label="Spring detent slider" aria-valuemin="0" aria-valuemax="4" aria-valuenow="2">
      <span class="absolute inset-x-0 top-1/2 h-0.5 bg-[rgba(236,234,227,0.12)]" aria-hidden="true"></span>
      <span class="absolute left-0 top-1/2 h-0.5 w-1/2 bg-[#FF6A3D] shadow-[0_0_12px_rgba(255,106,61,0.45)]" data-fill aria-hidden="true"></span>
${names.map(() => `      <span class="absolute top-1/2 h-2.5 w-px -translate-y-1/2 bg-[rgba(236,234,227,0.28)]" data-notch aria-hidden="true"></span>`).join('\n')}
      <button class="absolute left-1/2 top-1/2 -ml-[11px] -mt-[11px] grid h-[22px] w-[22px] place-items-center rounded-full border border-[rgba(236,234,227,0.5)] bg-[linear-gradient(160deg,#2A2A2A,#141414)] shadow-[0_6px_16px_rgba(0,0,0,0.55)]" type="button" data-knob aria-hidden="true" tabindex="-1"><i class="block h-[5px] w-[5px] rounded-full bg-[#FF6A3D]"></i></button>
    </div>
    <div class="flex justify-between font-mono text-[6.5px] tracking-[0.14em] text-[#5F605B]"><span>MUTE</span><span>LOW</span><span>MID</span><span>HIGH</span><span>FULL</span></div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-3 flex justify-between font-mono text-[6.5px] tracking-[0.14em] text-[#4E4F4A]"><span>SPRING 420MS · 5 SEATS</span><span class="text-[#8A8B85]" data-note>RELEASE TO SEAT</span></div>
</div>
`;

const twCss = `
.gx-sds [data-knob]{transition:left .42s cubic-bezier(.34,1.56,.64,1),transform .2s,border-color .3s}
.gx-sds [data-fill]{transition:width .42s cubic-bezier(.34,1.4,.64,1)}
.gx-sds.is-drag [data-knob]{transition:transform .2s,border-color .3s;border-color:rgba(255,106,61,0.85)}
.gx-sds.is-drag [data-fill]{transition:none}
.gx-sds [data-notch]:nth-of-type(3){left:0}
.gx-sds [data-notch]:nth-of-type(4){left:25%}
.gx-sds [data-notch]:nth-of-type(5){left:50%}
.gx-sds [data-notch]:nth-of-type(6){left:75%}
.gx-sds [data-notch]:nth-of-type(7){left:100%}
`;

function setup(root) {
  const track = root.querySelector('[data-track]');
  const knob = root.querySelector('[data-knob]');
  const fill = root.querySelector('[data-fill]');
  const valueEl = root.querySelector('[data-value]');
  const nameEl = root.querySelector('[data-name]');
  const read = root.querySelector('[data-read]');
  const note = root.querySelector('[data-note]');
  if (!track || !knob) return () => {};
  const ac = new AbortController();
  const names = ['MUTE', 'LOW', 'MID', 'HIGH', 'FULL'];
  const seats = names.length;
  let index = 2;
  let dragging = false;

  const place = (ratio, animate) => {
    knob.style.transition = animate ? '' : 'none';
    knob.style.left = ratio * 100 + '%';
    if (fill) {
      fill.style.transition = animate ? '' : 'none';
      fill.style.width = ratio * 100 + '%';
    }
    if (valueEl) valueEl.textContent = String(Math.round(ratio * 100));
  };

  const seat = (next, animate) => {
    index = Math.max(0, Math.min(seats - 1, next));
    const ratio = index / (seats - 1);
    place(ratio, animate !== false);
    track.setAttribute('aria-valuenow', String(index));
    if (nameEl) nameEl.textContent = names[index];
    if (read) read.textContent = 'DENT ' + String(index + 1).padStart(2, '0') + ' / 05 · ' + Math.round(ratio * 100) + '%';
    if (note) note.textContent = 'SEATED / ' + names[index];
  };

  const ratioFrom = (event) => {
    const rect = track.getBoundingClientRect();
    return Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  };

  track.addEventListener('pointerdown', (event) => {
    dragging = true;
    try { track.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    root.classList.add('is-drag');
    place(ratioFrom(event), false);
    if (note) note.textContent = 'DRAGGING · RELEASE TO SEAT';
  }, { signal: ac.signal });

  track.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    place(ratioFrom(event), false);
  }, { signal: ac.signal });

  const release = (event) => {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('is-drag');
    seat(Math.round(ratioFrom(event) * (seats - 1)));
  };

  track.addEventListener('pointerup', release, { signal: ac.signal });
  track.addEventListener('pointercancel', (event) => {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('is-drag');
    seat(Math.round(ratioFrom(event) * (seats - 1)));
  }, { signal: ac.signal });

  track.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') { event.preventDefault(); seat(index + 1); }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') { event.preventDefault(); seat(index - 1); }
    if (event.key === 'Home') { event.preventDefault(); seat(0); }
    if (event.key === 'End') { event.preventDefault(); seat(seats - 1); }
  }, { signal: ac.signal });

  seat(2);

  return () => {
    ac.abort();
    root.classList.remove('is-drag');
    knob.style.transition = '';
    knob.style.left = '';
    if (fill) { fill.style.transition = ''; fill.style.width = ''; }
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-sds',
  componentName: 'SpringDetentSlider'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 14 — Sundial time picker
   A horizontal dial with a real gnomon: the shadow falls opposite the sun's
   hour angle, so picking a time swings the shadow, not a hand. Ticks are
   built at mount, the knob snaps to five minutes, and Enter takes the clock. */

export const meta = {
  slug: 'sundial-time-picker',
  name: 'Sundial time picker',
  group: 'CSS-3D & Micro-Craft',
  blurb: 'A horizontal sundial as a time picker: the shadow falls opposite the sun hour angle, so choosing a time swings the shadow instead of a hand. Twenty-four ticks built at mount, five-minute snap, Enter takes the clock.',
  hint: 'drag around the dial · arrows step 15 min · enter takes the clock'
};

const html = `
<div class="fx-sd" data-root>
  <div class="fx-sd__dial" data-dial tabindex="0" role="slider" aria-label="Time of day" aria-valuemin="0" aria-valuemax="1439" aria-valuenow="870" aria-valuetext="14:30">
    <svg class="fx-sd__svg" viewBox="0 0 200 200" aria-hidden="true">
      <circle class="fx-sd__plate" cx="100" cy="100" r="94" />
      <circle class="fx-sd__rim" cx="100" cy="100" r="86" />
      <circle class="fx-sd__rim2" cx="100" cy="100" r="62" />
      <g data-ticks></g>
      <line class="fx-sd__shadow" data-shadow x1="100" y1="100" x2="100" y2="38" />
      <polygon class="fx-sd__fan" data-fan points="100,100 96,40 104,40" />
      <polygon class="fx-sd__gnomon" points="100,108 92,96 100,66 108,96" />
      <line class="fx-sd__edge" x1="100" y1="66" x2="100" y2="108" />
      <circle class="fx-sd__knob" data-knob cx="100" cy="38" r="4" />
    </svg>
    <div class="fx-sd__digital">
      <span class="fx-sd__time" data-time>14:30</span>
      <em class="fx-sd__zone">IST</em>
    </div>
  </div>

  <div class="fx-sd__hud" aria-hidden="true">
    <span class="fx-sd__tag"><i></i>GNOMON · 38.6° N</span>
    <span class="fx-sd__read" data-read>HOUR ANGLE 217.5°</span>
  </div>

  <div class="fx-sd__bar">
    <button class="fx-sd__chip" type="button" data-now>Now</button>
    <button class="fx-sd__chip" type="button" data-noon>Solar noon</button>
  </div>

  <p class="fx-sd__hint">DRAG AROUND THE DIAL · ARROWS STEP 15 MIN · ENTER TAKES THE CLOCK</p>
</div>
`;

const css = `
.fx-sd{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate;
  display:grid;place-items:center}
.fx-sd,.fx-sd *,.fx-sd *::before,.fx-sd *::after{box-sizing:border-box}
.fx-sd__dial{position:relative;width:min(72%,272px);aspect-ratio:1;outline:none;cursor:grab;touch-action:none}
.fx-sd__dial:active{cursor:grabbing}
.fx-sd__dial:focus-visible{outline:2px solid #A855F7;outline-offset:6px;border-radius:50%}
.fx-sd__svg{display:block;width:100%;height:100%;overflow:visible}
.fx-sd__plate{fill:#0C0C10}
.fx-sd__rim{fill:none;stroke:rgba(244,244,245,.16);stroke-width:.8}
.fx-sd__rim2{fill:none;stroke:rgba(244,244,245,.08);stroke-width:.8;stroke-dasharray:1 5}
.fx-sd__tick{stroke:rgba(244,244,245,.28);stroke-width:.9}
.fx-sd__tick.is-major{stroke:rgba(244,244,245,.62);stroke-width:1.4}
.fx-sd__tick.is-now{stroke:#A855F7;stroke-width:1.6}
.fx-sd__label{fill:rgba(244,244,245,.42);font-family:ui-monospace,Menlo,monospace;
  font-size:7px;letter-spacing:.12em}
.fx-sd__shadow{stroke:rgba(104,72,168,.62);stroke-width:5;stroke-linecap:round;
  filter:drop-shadow(0 0 9px rgba(104,72,168,.55))}
.fx-sd__fan{fill:rgba(74,48,124,.38)}
.fx-sd__gnomon{fill:#C9CEDA;stroke:rgba(244,244,245,.5);stroke-width:.7;
  filter:drop-shadow(0 4px 10px rgba(0,0,0,.6))}
.fx-sd__edge{stroke:rgba(255,255,255,.85);stroke-width:.8}
.fx-sd__knob{fill:#22D3EE;stroke:#09090B;stroke-width:1.4;
  filter:drop-shadow(0 0 6px rgba(34,211,238,.8));transition:r .2s}
.fx-sd__digital{position:absolute;left:50%;top:56%;transform:translate(-50%,0);text-align:center;
  pointer-events:none}
.fx-sd__time{display:block;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:15px;letter-spacing:.08em;color:#F4F4F5;font-variant-numeric:tabular-nums}
.fx-sd__zone{display:block;margin-top:3px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-style:normal;font-size:6.5px;letter-spacing:.24em;color:#52525B}
.fx-sd__hud{position:absolute;left:16px;right:16px;top:13px;display:flex;align-items:baseline;
  justify-content:space-between;gap:10px;pointer-events:none;z-index:4;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-sd__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-sd__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-sd__read{color:#A855F7;font-variant-numeric:tabular-nums}
.fx-sd__bar{position:absolute;left:16px;right:16px;bottom:30px;z-index:5;display:flex;
  justify-content:center;gap:6px}
.fx-sd__chip{appearance:none;border:1px solid rgba(244,244,245,.18);background:rgba(9,9,11,.7);
  color:#A1A1AA;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:9px;
  letter-spacing:.1em;text-transform:uppercase;padding:5px 10px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s,transform .16s}
.fx-sd__chip:hover{color:#F4F4F5;border-color:rgba(34,211,238,.6);background:rgba(34,211,238,.1)}
.fx-sd__chip:active{transform:scale(.95)}
.fx-sd__chip:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-sd__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-sd__dial{width:min(86%,248px)}
  .fx-sd__hint{display:none}
  .fx-sd__bar{bottom:22px}
  .fx-sd__read{font-size:7px}
}
`;

const twHtml = `
<div class="relative grid h-full w-full place-items-center overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="fx-sd__dial relative aspect-square w-[min(72%,272px)] cursor-grab outline-none [touch-action:none] active:cursor-grabbing" data-dial tabindex="0" role="slider" aria-label="Time of day" aria-valuemin="0" aria-valuemax="1439" aria-valuenow="870" aria-valuetext="14:30">
    <svg class="fx-sd__svg block h-full w-full overflow-visible" viewBox="0 0 200 200" aria-hidden="true">
      <circle class="fx-sd__plate" cx="100" cy="100" r="94" />
      <circle class="fx-sd__rim" cx="100" cy="100" r="86" />
      <circle class="fx-sd__rim2" cx="100" cy="100" r="62" />
      <g data-ticks></g>
      <line class="fx-sd__shadow" data-shadow x1="100" y1="100" x2="100" y2="38" />
      <polygon class="fx-sd__fan" data-fan points="100,100 96,40 104,40" />
      <polygon class="fx-sd__gnomon" points="100,108 92,96 100,66 108,96" fill="#C9CEDA" stroke="rgba(244,244,245,.5)" stroke-width="0.7" />
      <line class="fx-sd__edge" x1="100" y1="66" x2="100" y2="108" />
      <circle class="fx-sd__knob" data-knob cx="100" cy="38" r="4" />
    </svg>
    <div class="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 text-center">
      <span class="block text-[15px] tracking-[0.08em] text-[#F4F4F5] [font-variant-numeric:tabular-nums]" data-time>14:30</span>
      <em class="mt-[3px] block text-[6.5px] not-italic tracking-[0.24em] text-[#52525B]">IST</em>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#22D3EE] shadow-[0_0_7px_#22D3EE]"></i>GNOMON · 38.6° N</span>
    <span class="text-[#A855F7] [font-variant-numeric:tabular-nums]" data-read>HOUR ANGLE 217.5°</span>
  </div>

  <div class="absolute inset-x-4 bottom-[30px] z-[5] flex justify-center gap-1.5">
    <button class="cursor-pointer appearance-none rounded-sm border border-[#F4F4F52E] bg-[#09090BB3] px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:bg-[#22D3EE1A] hover:text-[#F4F4F5] active:scale-[0.95]" type="button" data-now>Now</button>
    <button class="cursor-pointer appearance-none rounded-sm border border-[#F4F4F52E] bg-[#09090BB3] px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:bg-[#22D3EE1A] hover:text-[#F4F4F5] active:scale-[0.95]" type="button" data-noon>Solar noon</button>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">DRAG AROUND THE DIAL · ARROWS STEP 15 MIN · ENTER TAKES THE CLOCK</p>
</div>
`;

const twCss = `
.fx-sd__plate{fill:#0C0C10}
.fx-sd__rim{fill:none;stroke:rgba(244,244,245,0.16);stroke-width:0.8}
.fx-sd__rim2{fill:none;stroke:rgba(244,244,245,0.08);stroke-width:0.8;stroke-dasharray:1_5}
.fx-sd__tick{stroke:rgba(244,244,245,0.28);stroke-width:0.9}
.fx-sd__tick.is-major{stroke:rgba(244,244,245,0.62);stroke-width:1.4}
.fx-sd__tick.is-now{stroke:#A855F7;stroke-width:1.6}
.fx-sd__label{fill:rgba(244,244,245,0.42);font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.12em}
.fx-sd__shadow{stroke:rgba(9,9,11,0.92);stroke-width:5;stroke-linecap:round;filter:drop-shadow(0_0_8px_rgba(34,211,238,0.28))}
.fx-sd__fan{fill:rgba(9,9,11,0.5)}
.fx-sd__edge{stroke:rgba(255,255,255,0.85);stroke-width:0.8}
.fx-sd__knob{fill:#22D3EE;stroke:#09090B;stroke-width:1.4;filter:drop-shadow(0_0_6px_rgba(34,211,238,0.8))}
.fx-sd__dial:focus-visible{outline:2px solid #A855F7;outline-offset:6px;border-radius:50%}
`;

function setup(root) {
  const dial = root.querySelector('[data-dial]');
  const ticks = root.querySelector('[data-ticks]');
  const shadow = root.querySelector('[data-shadow]');
  const fan = root.querySelector('[data-fan]');
  const knob = root.querySelector('[data-knob]');
  const timeEl = root.querySelector('[data-time]');
  const read = root.querySelector('[data-read]');
  const nowBtn = root.querySelector('[data-now]');
  const noonBtn = root.querySelector('[data-noon]');
  const ac = new AbortController();
  const signal = ac.signal;
  const NS = 'http://www.w3.org/2000/svg';

  let minutes = 14 * 60 + 30;
  let dragging = false;

  for (let hour = 0; hour < 24; hour += 1) {
    const angle = (hour / 24) * Math.PI * 2 - Math.PI / 2;
    const major = hour % 6 === 0;
    const r1 = major ? 70 : 76;
    const r2 = 84;
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', String(100 + Math.cos(angle) * r1));
    line.setAttribute('y1', String(100 + Math.sin(angle) * r1));
    line.setAttribute('x2', String(100 + Math.cos(angle) * r2));
    line.setAttribute('y2', String(100 + Math.sin(angle) * r2));
    line.setAttribute('class', 'fx-sd__tick' + (major ? ' is-major' : ''));
    ticks.appendChild(line);
    if (major) {
      const label = document.createElementNS(NS, 'text');
      label.setAttribute('x', String(100 + Math.cos(angle) * 55));
      label.setAttribute('y', String(100 + Math.sin(angle) * 55 + 2.4));
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('class', 'fx-sd__label');
      label.textContent = String(hour).padStart(2, '0');
      ticks.appendChild(label);
    }
  }

  function paint() {
    const angle = (minutes / 1440) * Math.PI * 2 - Math.PI / 2;
    const shadowAngle = angle + Math.PI;
    const kx = 100 + Math.cos(angle) * 74;
    const ky = 100 + Math.sin(angle) * 74;
    const sx = 100 + Math.cos(shadowAngle) * 62;
    const sy = 100 + Math.sin(shadowAngle) * 62;
    const spread = 4.4;
    const ax = 100 + Math.cos(shadowAngle - 0.09) * 58;
    const ay = 100 + Math.sin(shadowAngle - 0.09) * 58;
    const bx = 100 + Math.cos(shadowAngle + 0.09) * 58;
    const by = 100 + Math.sin(shadowAngle + 0.09) * 58;
    shadow.setAttribute('x2', String(sx));
    shadow.setAttribute('y2', String(sy));
    fan.setAttribute('points', '100,100 ' + ax.toFixed(2) + ',' + ay.toFixed(2) + ' ' + bx.toFixed(2) + ',' + by.toFixed(2));
    knob.setAttribute('cx', String(kx.toFixed(2)));
    knob.setAttribute('cy', String(ky.toFixed(2)));

    const hh = Math.floor(minutes / 60) % 24;
    const mm = minutes % 60;
    const clock = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
    timeEl.textContent = clock;
    dial.setAttribute('aria-valuenow', String(Math.round(minutes)));
    dial.setAttribute('aria-valuetext', clock);
    const degrees = ((minutes / 1440) * 360 + 180) % 360;
    read.textContent = 'HOUR ANGLE ' + degrees.toFixed(1) + '°';
    ticks.querySelectorAll('.is-now').forEach((node) => node.classList.remove('is-now'));
  }

  function setFromPointer(event) {
    const rect = dial.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    let angle = Math.atan2(dy, dx) + Math.PI / 2;
    if (angle < 0) angle += Math.PI * 2;
    const raw = (angle / (Math.PI * 2)) * 1440;
    minutes = Math.round(raw / 5) * 5 % 1440;
    paint();
  }

  function setMinutes(value) {
    minutes = ((Math.round(value / 5) * 5) % 1440 + 1440) % 1440;
    paint();
  }

  dial.addEventListener('pointerdown', (event) => {
    dragging = true;
    if (dial.setPointerCapture) {
      try { dial.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    }
    setFromPointer(event);
  }, { signal });
  dial.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    setFromPointer(event);
  }, { signal });
  dial.addEventListener('pointerup', () => { dragging = false; }, { signal });
  dial.addEventListener('pointercancel', () => { dragging = false; }, { signal });

  dial.addEventListener('keydown', (event) => {
    const stepSize = event.shiftKey ? 60 : 15;
    let used = true;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') setMinutes(minutes - stepSize);
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') setMinutes(minutes + stepSize);
    else if (event.key === 'Home') setMinutes(0);
    else if (event.key === 'End') setMinutes(1435);
    else if (event.key === 'Enter') {
      const now = new Date();
      setMinutes(now.getHours() * 60 + now.getMinutes());
    } else used = false;
    if (!used) return;
    event.preventDefault();
  }, { signal });

  nowBtn.addEventListener('click', () => {
    const now = new Date();
    setMinutes(now.getHours() * 60 + now.getMinutes());
  }, { signal });
  noonBtn.addEventListener('click', () => setMinutes(12 * 60), { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sd',
  componentName: 'SundialTimePicker'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 22 — Segmented meter bar
   Ten segments you can tap or drag across. The head segment stays lit, the
   number reports the level, and the label changes with the band. */

export const meta = {
  slug: 'segmented-meter-bar',
  name: 'Segmented meter bar',
  group: 'Data & Telemetry Micro-UI',
  blurb: 'Ten segments you can tap or drag across. The head segment stays lit, the number reports the level and the label changes with the band.',
  hint: 'drag the meter'
};

const html = `
<div class="gx-smb__stage" data-stage>
  <div class="gx-smb__hud"><span>METER / 22</span><span data-read>LEVEL 06 / 10</span></div>
  <div class="gx-smb__read">
    <span class="gx-smb__num" data-current>60</span><i class="gx-smb__pct">%</i>
    <span class="gx-smb__label" data-label>BALANCED</span>
  </div>
  <div class="gx-smb__meter" data-meter role="slider" tabindex="0" aria-label="Capacity level" aria-valuemin="0" aria-valuemax="10" aria-valuenow="6">
${Array.from({ length: 10 }, (_, i) => `    <button class="gx-smb__seg" type="button" data-seg data-v="${i + 1}" aria-label="Set level ${i + 1}"></button>`).join('\n')}
    <span class="gx-smb__head" data-head aria-hidden="true"></span>
  </div>
  <div class="gx-smb__scale"><span>0</span><span>TAP OR DRAG · ARROWS STEP</span><span>10</span></div>
  <div class="gx-smb__bands">
    <span>LOW 0–30</span><span>BALANCED 40–60</span><span>HIGH 70–80</span><span>PEAK 90–100</span>
  </div>
</div>
`;

const css = `
.gx-smb{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(165deg,#151515 0%,#101010 55%,#0A0A0A 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-smb *,.gx-smb *::before,.gx-smb *::after{box-sizing:border-box}
.gx-smb__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:40px 20px 34px;gap:14px}
.gx-smb__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#767771}
.gx-smb__hud [data-read]{color:#FF6A3D}
.gx-smb__read{display:flex;align-items:baseline;gap:3px}
.gx-smb__num{font-size:clamp(32px,9.6cqi,44px);font-weight:500;line-height:1;letter-spacing:-.055em;font-variant-numeric:tabular-nums}
.gx-smb__pct{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;color:#767771}
.gx-smb__label{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;
  color:#A9E8C4;padding:4px 7px;border:1px solid rgba(169,232,196,.28);transition:color .3s,border-color .3s}
.gx-smb.is-high .gx-smb__label{color:#FFB594;border-color:rgba(255,106,61,.4)}
.gx-smb.is-peak .gx-smb__label{color:#FF6A3D;border-color:rgba(255,106,61,.6)}
.gx-smb.is-low .gx-smb__label{color:#8A8B85;border-color:rgba(236,234,227,.2)}
.gx-smb__meter{position:relative;display:flex;gap:5px;height:56px;cursor:ew-resize;touch-action:none;padding:0}
.gx-smb__seg{flex:1;border:1px solid rgba(236,234,227,.12);background:rgba(236,234,227,.03);padding:0;cursor:pointer;
  transition:background .22s,border-color .22s,transform .22s}
.gx-smb__seg:hover{border-color:rgba(236,234,227,.34)}
.gx-smb__seg.is-on{background:rgba(255,106,61,.16);border-color:rgba(255,106,61,.42)}
.gx-smb__seg.is-head{background:#FF6A3D;border-color:#FF6A3D;box-shadow:0 0 18px rgba(255,106,61,.45);transform:scaleY(1.1)}
.gx-smb__seg:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.5)}
.gx-smb__head{position:absolute;top:-4px;bottom:-4px;width:2px;background:#ECEAE3;left:0;opacity:0;pointer-events:none;
  transition:left .28s cubic-bezier(.16,1,.3,1),opacity .2s}
.gx-smb__scale,.gx-smb__bands{display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:#5F605B}
.gx-smb__bands{color:#4A4B47;flex-wrap:wrap;gap:4px 10px}
@media (max-width:480px){.gx-smb__meter{height:48px;gap:3px}.gx-smb__bands span:nth-child(3),.gx-smb__bands span:nth-child(4){display:none}}
`;

const twHtml = `
<div class="gx-smb relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>METER / 22</span><span class="text-[#FF6A3D]" data-read>LEVEL 06 / 10</span></div>
  <div class="absolute inset-0 flex flex-col justify-center gap-3.5 px-5 pb-9 pt-10">
    <div class="flex items-baseline gap-1"><span class="text-[clamp(32px,9.6cqi,44px)] font-medium leading-none tracking-[-0.055em] tabular-nums" data-current>60</span><i class="font-mono text-[10px] not-italic text-[#767771]">%</i><span class="ml-auto border border-[rgba(169,232,196,0.28)] px-1.5 py-1 font-mono text-[8px] tracking-[0.16em] text-[#A9E8C4]" data-label>BALANCED</span></div>
    <div class="relative flex h-14 cursor-ew-resize touch-none gap-[5px]" data-meter role="slider" tabindex="0" aria-label="Capacity level" aria-valuemin="0" aria-valuemax="10" aria-valuenow="6">
${Array.from({ length: 10 }, (_, i) => `      <button class="gx-smb__seg" type="button" data-seg data-v="${i + 1}" aria-label="Set level ${i + 1}"></button>`).join('\n')}
      <span class="pointer-events-none absolute -top-1 -bottom-1 left-0 w-0.5 bg-[#ECEAE3] opacity-0 transition-[left] duration-300" data-head aria-hidden="true"></span>
    </div>
    <div class="flex justify-between font-mono text-[6.5px] tracking-[0.12em] text-[#5F605B]"><span>0</span><span>TAP OR DRAG · ARROWS STEP</span><span>10</span></div>
    <div class="flex flex-wrap justify-between gap-x-2.5 gap-y-1 font-mono text-[6.5px] tracking-[0.12em] text-[#4A4B47]"><span>LOW 0–30</span><span>BALANCED 40–60</span><span>HIGH 70–80</span><span>PEAK 90–100</span></div>
  </div>
</div>
`;

const twCss = `
.gx-smb [data-seg]{border:1px solid rgba(236,234,227,0.12);background:rgba(236,234,227,0.03);cursor:pointer;transition:background .22s,border-color .22s,transform .22s}
.gx-smb [data-seg].is-on{background:rgba(255,106,61,0.16);border-color:rgba(255,106,61,0.42)}
.gx-smb [data-seg].is-head{background:#FF6A3D;border-color:#FF6A3D;box-shadow:0 0 18px rgba(255,106,61,0.45);transform:scaleY(1.1)}
.gx-smb.is-high [data-label]{color:#FFB594;border-color:rgba(255,106,61,0.4)}
.gx-smb.is-peak [data-label]{color:#FF6A3D;border-color:rgba(255,106,61,0.6)}
.gx-smb.is-low [data-label]{color:#8A8B85;border-color:rgba(236,234,227,0.2)}
`;

function setup(root) {
  const meter = root.querySelector('[data-meter]');
  const segs = Array.from(root.querySelectorAll('[data-seg]'));
  const head = root.querySelector('[data-head]');
  const current = root.querySelector('[data-current]');
  const read = root.querySelector('[data-read]');
  const label = root.querySelector('[data-label]');
  if (!meter || !segs.length) return () => {};
  const ac = new AbortController();
  let level = 6;
  let dragging = false;

  const paint = () => {
    segs.forEach((seg, index) => {
      seg.classList.toggle('is-on', index < level);
      seg.classList.toggle('is-head', index === level - 1 && level > 0);
    });
    if (current) current.textContent = String(level * 10);
    if (read) read.textContent = 'LEVEL ' + String(level).padStart(2, '0') + ' / 10';
    meter.setAttribute('aria-valuenow', String(level));
    root.classList.remove('is-low', 'is-balanced', 'is-high', 'is-peak');
    let band = 'BALANCED';
    if (level <= 3) { band = 'LOW'; root.classList.add('is-low'); }
    else if (level <= 6) { band = 'BALANCED'; root.classList.add('is-balanced'); }
    else if (level <= 8) { band = 'HIGH'; root.classList.add('is-high'); }
    else { band = 'PEAK'; root.classList.add('is-peak'); }
    if (label) label.textContent = band;
    if (head) {
      const seg = segs[Math.max(0, level - 1)];
      if (seg && level > 0) {
        const rect = seg.getBoundingClientRect();
        const parent = meter.getBoundingClientRect();
        head.style.left = (rect.left - parent.left + rect.width) + 'px';
        head.style.opacity = '1';
      } else {
        head.style.opacity = '0';
      }
    }
  };

  const fromPointer = (event) => {
    const rect = meter.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(0.999, (event.clientX - rect.left) / rect.width));
    level = Math.max(1, Math.min(10, Math.ceil(ratio * 10)));
    paint();
  };

  meter.addEventListener('pointerdown', (event) => {
    dragging = true;
    try { meter.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    fromPointer(event);
  }, { signal: ac.signal });
  meter.addEventListener('pointermove', (event) => {
    if (dragging) fromPointer(event);
  }, { signal: ac.signal });
  meter.addEventListener('pointerup', () => { dragging = false; }, { signal: ac.signal });
  meter.addEventListener('pointercancel', () => { dragging = false; }, { signal: ac.signal });

  segs.forEach((seg) => {
    seg.addEventListener('click', (event) => {
      event.stopPropagation();
      level = parseInt(seg.getAttribute('data-v'), 10) || 1;
      paint();
    }, { signal: ac.signal });
  });

  meter.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') { event.preventDefault(); level = Math.min(10, level + 1); paint(); }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') { event.preventDefault(); level = Math.max(1, level - 1); paint(); }
    if (event.key === 'Home') { event.preventDefault(); level = 1; paint(); }
    if (event.key === 'End') { event.preventDefault(); level = 10; paint(); }
  }, { signal: ac.signal });

  const onResize = () => paint();
  window.addEventListener('resize', onResize, { signal: ac.signal });

  requestAnimationFrame(paint);

  return () => {
    ac.abort();
    segs.forEach((seg) => seg.classList.remove('is-on', 'is-head'));
    root.classList.remove('is-low', 'is-balanced', 'is-high', 'is-peak');
    if (head) { head.style.left = ''; head.style.opacity = ''; }
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-smb',
  componentName: 'SegmentedMeterBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;

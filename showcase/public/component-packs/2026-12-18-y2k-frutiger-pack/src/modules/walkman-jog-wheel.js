import { define } from '../_kit.js';

/* 12 — Walkman jog-wheel dial
   A ridged aluminium wheel that turns under the finger and clicks through
   real detents: every twelve degrees is one step, the LCD holds the value,
   and the label ring turns with the wheel so the grip reads as machined. */

export const meta = {
  slug: 'walkman-jog-wheel',
  name: 'Walkman jog-wheel dial',
  group: 'CD-ROM, Audio & Glass Frames',
  blurb: 'A ridged aluminium wheel that turns under the finger and clicks through real detents — twelve degrees a step — with the value on the LCD and arrows on the keyboard.',
  hint: 'drag the wheel · arrows step · centre resets'
};

const html = `
<div class="fx-jw" data-root>
  <span class="fx-jw__room" aria-hidden="true"></span>

  <div class="fx-jw__deck">
    <header class="fx-jw__lcd">
      <span class="fx-jw__label">VOL</span>
      <span class="fx-jw__val" data-val>24</span>
      <span class="fx-jw__unit">/ 40</span>
      <span class="fx-jw__bars" data-bars aria-hidden="true"></span>
    </header>

    <div class="fx-jw__hub">
      <div class="fx-jw__wheel" data-wheel role="slider" tabindex="0" aria-label="Volume dial"
        aria-valuemin="0" aria-valuemax="40" aria-valuenow="24" aria-valuetext="24 of 40">
        <span class="fx-jw__ridge" aria-hidden="true"></span>
        <span class="fx-jw__mark" aria-hidden="true">▲</span>
      </div>
      <button class="fx-jw__centre" type="button" data-centre aria-label="Reset dial to 24">
        <span aria-hidden="true"></span>
      </button>
      <span class="fx-jw__glow" aria-hidden="true"></span>
    </div>

    <p class="fx-jw__status" data-status>TRACK 03 · GEL STATIC</p>
    <p class="fx-jw__hint">DRAG THE WHEEL · ARROWS STEP · CENTRE RESETS</p>
  </div>
</div>
`;

const css = `
.fx-jw{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 62% at 50% 26%,#DCE9F0,#A9BFCE 54%,#6E8695 100%);color:#0B2C33;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-jw,.fx-jw *,.fx-jw *::before,.fx-jw *::after{box-sizing:border-box}
.fx-jw__room{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(34% 26% at 22% 12%,rgba(255,255,255,.85),transparent 70%),
    repeating-linear-gradient(78deg,rgba(255,255,255,.16) 0 1px,transparent 1px 7px)}
.fx-jw__deck{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:min(88%,360px);display:grid;justify-items:center;gap:clamp(8px,2cqw,12px)}
.fx-jw__lcd{display:flex;align-items:baseline;gap:6px;width:100%;padding:7px 10px;border-radius:6px;
  background:linear-gradient(180deg,#2C4A3C,#163126);border:1px solid rgba(255,255,255,.4);
  box-shadow:0 1px 0 rgba(255,255,255,.4) inset,0 6px 12px rgba(0,30,20,.34);
  font-family:'Silkscreen',ui-monospace,monospace;color:#A8F0C0}
.fx-jw__label{font-size:7px;letter-spacing:.1em;color:#6FBF8A}
.fx-jw__val{font-size:16px;letter-spacing:.02em;color:#CFFFE0;text-shadow:0 0 10px rgba(168,240,192,.85);
  font-variant-numeric:tabular-nums}
.fx-jw__unit{font-size:6.5px;color:#6FBF8A}
.fx-jw__bars{display:flex;align-items:flex-end;gap:2px;height:12px;margin-left:auto;width:44%}
.fx-jw__bars i{flex:1;height:100%;border-radius:1px;background:rgba(168,240,192,.2)}
.fx-jw__bars i.is-on{background:linear-gradient(180deg,#E9FFD9,#8BE04E)}
.fx-jw__hub{position:relative;display:grid;place-items:center;padding:6px}
.fx-jw__wheel{position:relative;width:clamp(140px,32cqw,180px);aspect-ratio:1;border-radius:50%;
  display:grid;place-items:center;cursor:grab;touch-action:none;outline:none;
  background:
    repeating-conic-gradient(from 0deg,rgba(255,255,255,.34) 0deg 1.6deg,rgba(40,60,72,.24) 1.6deg 3.2deg),
    radial-gradient(circle at 34% 26%,#FFFFFF 0 6%,#DCE9F0 18%,#A9BECC 44%,#7D95A3 66%,#D6E4EC 86%,#8FA6B3 100%);
  box-shadow:0 2px 0 rgba(255,255,255,.9) inset,0 -8px 16px rgba(0,40,60,.44) inset,
    0 16px 30px rgba(6,50,70,.34),0 0 0 1px rgba(255,255,255,.5);
  transition:box-shadow .2s}
.fx-jw__wheel:active{cursor:grabbing}
.fx-jw__wheel:focus-visible{outline:2px solid #0B2C33;outline-offset:6px}
.fx-jw__ridge{position:absolute;inset:11%;border-radius:50%;pointer-events:none;
  background:repeating-conic-gradient(from 0deg,rgba(60,88,104,.5) 0deg 0.8deg,rgba(255,255,255,.5) 0.8deg 1.9deg);
  mask-image:radial-gradient(circle,transparent 58%,#000 60%,#000 86%,transparent 88%);
  -webkit-mask-image:radial-gradient(circle,transparent 58%,#000 60%,#000 86%,transparent 88%);
  opacity:.65}
.fx-jw__mark{position:absolute;left:50%;top:7%;transform:translateX(-50%);font-size:8px;color:#2C4A5A;
  text-shadow:0 1px 0 rgba(255,255,255,.9);pointer-events:none}
.fx-jw__centre{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:clamp(52px,12cqw,68px);aspect-ratio:1;border-radius:50%;cursor:pointer;appearance:none;padding:0;
  background:radial-gradient(circle at 36% 28%,#FFFFFF,#D6E5EE 26%,#9DB4C2 58%,#6D8593 100%);
  border:1px solid rgba(255,255,255,.85);
  box-shadow:0 2px 0 rgba(255,255,255,.95) inset,0 -4px 8px rgba(0,40,60,.4) inset,
    0 6px 12px rgba(6,50,70,.34)}
.fx-jw__centre span{position:absolute;inset:36%;border-radius:50%;
  background:radial-gradient(circle at 36% 28%,#8FFFD0,#2FBF7E 62%,#0E7A4C);
  box-shadow:0 0 10px rgba(80,240,170,.8)}
.fx-jw__centre:focus-visible{outline:2px solid #0B2C33;outline-offset:3px}
.fx-jw__glow{position:absolute;inset:0;pointer-events:none;border-radius:50%;
  background:radial-gradient(circle,rgba(255,255,255,.5),transparent 66%);filter:blur(8px);z-index:-1}
.fx-jw__status{margin:0;font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;
  color:#2C5F71;text-transform:uppercase}
.fx-jw__hint{position:absolute;left:0;right:0;bottom:-16px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#33606F}
@container (max-width:430px){
  .fx-jw__deck{width:min(92%,300px)}
  .fx-jw__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(72%_62%_at_50%_26%,#DCE9F0,#A9BFCE_54%,#6E8695_100%)] text-[#0B2C33] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(34%_26%_at_22%_12%,rgba(255,255,255,0.85),transparent_70%),repeating-linear-gradient(78deg,rgba(255,255,255,0.16)_0_1px,transparent_1px_7px)]" aria-hidden="true"></span>

  <div class="absolute left-1/2 top-1/2 grid w-[min(88%,360px)] -translate-x-1/2 -translate-y-1/2 justify-items-center gap-[clamp(8px,2cqw,12px)]">
    <header class="fx-jw__lcd flex w-full items-baseline gap-1.5 rounded-md border border-white/40 px-2.5 py-[7px]">
      <span class="text-[7px] tracking-[0.1em] text-[#6FBF8A]">VOL</span>
      <span class="fx-jw__val text-base tracking-[0.02em] tabular-nums" data-val>24</span>
      <span class="text-[6.5px] text-[#6FBF8A]">/ 40</span>
      <span class="ml-auto flex h-3 w-[44%] items-end gap-0.5" data-bars aria-hidden="true"></span>
    </header>

    <div class="relative grid place-items-center p-1.5">
      <div class="fx-jw__wheel relative grid aspect-square w-[clamp(140px,32cqw,180px)] cursor-grab touch-none place-items-center rounded-full outline-none active:cursor-grabbing" data-wheel role="slider" tabindex="0" aria-label="Volume dial" aria-valuemin="0" aria-valuemax="40" aria-valuenow="24" aria-valuetext="24 of 40">
        <span class="fx-jw__ridge pointer-events-none absolute inset-[11%] rounded-full" aria-hidden="true"></span>
        <span class="pointer-events-none absolute left-1/2 top-[7%] -translate-x-1/2 text-[8px] text-[#2C4A5A] [text-shadow:0_1px_0_rgba(255,255,255,0.9)]" aria-hidden="true">▲</span>
      </div>
      <button class="fx-jw__centre absolute left-1/2 top-1/2 aspect-square w-[38%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-white/85 p-0" type="button" data-centre aria-label="Reset dial to 24">
        <span class="absolute inset-[36%] rounded-full" aria-hidden="true"></span>
      </button>
    </div>

    <p class="m-0 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em] text-[#2C5F71]" data-status>TRACK 03 · GEL STATIC</p>
    <p class="absolute inset-x-0 -bottom-4 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#33606F]">DRAG THE WHEEL · ARROWS STEP · CENTRE RESETS</p>
  </div>
</div>
`;

const twCss = `
.fx-jw__lcd{background:linear-gradient(180deg,#2C4A3C,#163126);box-shadow:0_1px_0_rgba(255,255,255,0.4)_inset,0_6px_12px_rgba(0,30,20,0.34);font-family:'Silkscreen',ui-monospace,monospace;color:#A8F0C0}
.fx-jw__val{color:#CFFFE0;text-shadow:0_0_10px_rgba(168,240,192,0.85);font-family:'Silkscreen',ui-monospace,monospace}
.fx-jw__bars i{flex:1;height:100%;border-radius:1px;background:rgba(168,240,192,0.2)}
.fx-jw__bars i.is-on{background:linear-gradient(180deg,#E9FFD9,#8BE04E)}
.fx-jw__wheel{background:repeating-conic-gradient(from_0deg,rgba(255,255,255,0.34)_0deg_1.6deg,rgba(40,60,72,0.24)_1.6deg_3.2deg),radial-gradient(circle_at_34%_26%,#FFFFFF_0_6%,#DCE9F0_18%,#A9BECC_44%,#7D95A3_66%,#D6E4EC_86%,#8FA6B3_100%);box-shadow:0_2px_0_rgba(255,255,255,0.9)_inset,0_-8px_16px_rgba(0,40,60,0.44)_inset,0_16px_30px_rgba(6,50,70,0.34),0_0_0_1px_rgba(255,255,255,0.5);transition:box-shadow_0.2s}
.fx-jw__wheel:focus-visible{outline:2px_solid_#0B2C33;outline-offset:6px}
.fx-jw__ridge{background:repeating-conic-gradient(from_0deg,rgba(60,88,104,0.5)_0deg_0.8deg,rgba(255,255,255,0.5)_0.8deg_1.9deg);mask-image:radial-gradient(circle,transparent_58%,#000_60%,#000_86%,transparent_88%);-webkit-mask-image:radial-gradient(circle,transparent_58%,#000_60%,#000_86%,transparent_88%);opacity:0.65}
.fx-jw__centre{background:radial-gradient(circle_at_36%_28%,#FFFFFF,#D6E5EE_26%,#9DB4C2_58%,#6D8593_100%);box-shadow:0_2px_0_rgba(255,255,255,0.95)_inset,0_-4px_8px_rgba(0,40,60,0.4)_inset,0_6px_12px_rgba(6,50,70,0.34)}
.fx-jw__centre span{background:radial-gradient(circle_at_36%_28%,#8FFFD0,#2FBF7E_62%,#0E7A4C);box-shadow:0_0_10px_rgba(80,240,170,0.8)}
.fx-jw__centre:focus-visible{outline:2px_solid_#0B2C33;outline-offset:3px}
@container (max-width:430px){
  .fx-jw__wheel{width:clamp(120px,40cqw,150px)}
}
`;

function setup(root) {
  const wheel = root.querySelector('[data-wheel]');
  const valEl = root.querySelector('[data-val]');
  const bars = root.querySelector('[data-bars]');
  const centre = root.querySelector('[data-centre]');
  const status = root.querySelector('[data-status]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const MAX = 40;
  const SEGMENTS = 10;
  const cells = [];
  for (let i = 0; i < SEGMENTS; i += 1) {
    const cell = document.createElement('i');
    bars.appendChild(cell);
    cells.push(cell);
  }

  const TRACKS = ['TRACK 01 · AERO DRIFT', 'TRACK 02 · CHROME BLOOM', 'TRACK 03 · GEL STATIC', 'TRACK 04 · DEEP AQUA'];
  let value = 24;
  let angle = 0;
  let spinning = 0;

  function paint() {
    const pct = value / MAX;
    valEl.textContent = String(value);
    wheel.setAttribute('aria-valuenow', String(value));
    wheel.setAttribute('aria-valuetext', value + ' of ' + MAX);
    cells.forEach((cell, index) => {
      cell.classList.toggle('is-on', index < Math.round(pct * SEGMENTS));
    });
    const track = TRACKS[Math.min(TRACKS.length - 1, Math.floor((value / (MAX + 1)) * TRACKS.length))];
    status.textContent = track;
    if (!reduce) {
      wheel.style.transform = 'rotate(' + angle.toFixed(1) + 'deg)';
    }
  }

  function step(delta) {
    value = Math.max(0, Math.min(MAX, value + delta));
    angle += delta * 12;
    paint();
  }

  let dragging = false;
  let lastAngle = 0;
  let acc = 0;

  const angleOf = (event) => {
    const rect = wheel.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI;
  };

  wheel.addEventListener('pointerdown', (event) => {
    if (event.target.closest('[data-centre]')) return;
    dragging = true;
    lastAngle = angleOf(event);
    acc = 0;
    if (wheel.setPointerCapture) {
      try { wheel.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    }
  });

  wheel.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const now = angleOf(event);
    let delta = now - lastAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    lastAngle = now;
    angle += delta;
    acc += delta;
    while (acc >= 12) {
      acc -= 12;
      value = Math.min(MAX, value + 1);
    }
    while (acc <= -12) {
      acc += 12;
      value = Math.max(0, value - 1);
    }
    spinning += Math.abs(delta) > 40 ? 1 : 0;
    paint();
  });

  const endDrag = () => {
    dragging = false;
  };
  wheel.addEventListener('pointerup', endDrag);
  wheel.addEventListener('pointercancel', endDrag);
  void spinning;

  wheel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowRight') { event.preventDefault(); step(1); }
    else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
    else if (event.key === 'Home') { event.preventDefault(); value = 0; angle = 0; paint(); }
    else if (event.key === 'End') { event.preventDefault(); value = MAX; angle = MAX * 12; paint(); }
  });

  centre.addEventListener('click', () => {
    value = 24;
    angle = 0;
    paint();
  });

  paint();
  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-jw',
  componentName: 'WalkmanJogWheel'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 02 — Brushed chrome toggle switch
   A machined plate: anisotropic brushed metal, a knurled bezel, and a chrome
   knob that slides on a rail with a small mechanical overshoot. Real
   role="switch" semantics, Space and Enter both throw it. */

export const meta = {
  slug: 'chrome-toggle',
  name: 'Brushed chrome toggle switch',
  group: 'Aqua & Chrome Controls',
  blurb: 'A machined plate with anisotropic brushed metal, a knurled bezel and a chrome knob that slides with a mechanical overshoot. Space or Enter throws it.',
  hint: 'click or press space · aria-checked'
};

const html = `
<div class="fx-ct" data-root>
  <span class="fx-ct__room" aria-hidden="true"></span>

  <div class="fx-ct__plate">
    <p class="fx-ct__kicker">CHROME SERIES · TS-01</p>
    <h3 class="fx-ct__title">Aero Bus</h3>

    <button class="fx-ct__switch" type="button" role="switch" aria-checked="true" aria-label="Aero Bus power" data-switch>
      <span class="fx-ct__rail" aria-hidden="true">
        <span class="fx-ct__track"></span>
        <span class="fx-ct__knob"><i></i></span>
      </span>
      <span class="fx-ct__state" data-state>On</span>
    </button>

    <div class="fx-ct__readout">
      <span class="fx-ct__led" aria-hidden="true" data-led></span>
      <span class="fx-ct__bus" data-bus>BUS 12 V · DRAW 0.42 A</span>
    </div>

    <p class="fx-ct__hint">CLICK THE RAIL · SPACE OR ENTER · KNURLED BEZEL</p>
  </div>
</div>
`;

const css = `
.fx-ct{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 60% at 50% 34%,#E9F7FD,#B4DCEC 62%,#7FBBD2 100%);color:#05313F;
  font-family:'Archivo','Segoe UI',Tahoma,system-ui,sans-serif}
.fx-ct,.fx-ct *,.fx-ct *::before,.fx-ct *::after{box-sizing:border-box}
.fx-ct__room{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(42% 30% at 24% 12%,rgba(255,255,255,.9),transparent 70%),
    repeating-linear-gradient(115deg,rgba(255,255,255,.22) 0 2px,rgba(255,255,255,0) 2px 7px)}
.fx-ct__plate{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:min(86%,340px);padding:clamp(16px,4cqw,26px);border-radius:16px;text-align:center;
  background:linear-gradient(168deg,#FDFEFF 0%,#E7EFF4 34%,#C4D5DF 62%,#EEF6FA 84%,#C9D9E3 100%);
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 1px 0 #fff inset,0 -1px 0 rgba(6,70,96,.18) inset,0 18px 36px rgba(6,70,96,.26),
    0 0 0 1px rgba(6,70,96,.14);
  background-blend-mode:normal}
.fx-ct__kicker{margin:0;font-family:'Silkscreen',ui-monospace,monospace;font-size:7px;letter-spacing:.06em;
  color:#5C8698;text-transform:uppercase}
.fx-ct__title{margin:6px 0 18px;font-family:'Michroma','Archivo',sans-serif;font-size:14px;font-weight:400;
  letter-spacing:.02em;text-transform:uppercase;
  background:linear-gradient(178deg,#FFFFFF 6%,#BFD9E6 40%,#5C8698 54%,#E6F3F9 78%,#FFFFFF 96%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 1px 0 rgba(255,255,255,.9))}
.fx-ct__switch{appearance:none;border:0;background:transparent;padding:0;cursor:pointer;display:grid;gap:8px;
  justify-items:center;width:100%;font:inherit}
.fx-ct__rail{position:relative;display:block;width:clamp(112px,26cqw,148px);height:clamp(48px,11cqw,58px);
  border-radius:999px;padding:4px;
  background:linear-gradient(180deg,#8FA6B4,#CFE0E9 22%,#F6FBFD 48%,#A9C0CD 76%,#6C8797 100%);
  box-shadow:0 2px 3px rgba(0,50,72,.34) inset,0 -1px 0 rgba(255,255,255,.9),
    0 1px 0 rgba(255,255,255,.8),0 8px 16px rgba(6,70,96,.2)}
.fx-ct__track{position:absolute;inset:5px;border-radius:999px;
  background:linear-gradient(180deg,#2C4956,#0F2A34 60%,#1E3C48);
  box-shadow:0 4px 10px rgba(0,30,44,.7) inset,0 1px 0 rgba(255,255,255,.28);
  transition:background .3s,box-shadow .3s}
.fx-ct__knob{position:absolute;top:5px;left:5px;width:calc(50% - 5px);height:calc(100% - 10px);
  border-radius:999px;display:grid;place-items:center;
  background:linear-gradient(180deg,#FFFFFF 0%,#E8F2F7 18%,#B9CEDB 44%,#F2FAFD 58%,#97AEBD 82%,#D9E7EE 100%);
  box-shadow:0 2px 0 rgba(255,255,255,.95) inset,0 -3px 6px rgba(0,60,86,.34) inset,
    0 4px 9px rgba(0,40,60,.5),0 0 0 1px rgba(255,255,255,.6);
  transition:left .26s cubic-bezier(.34,1.4,.5,1),width .26s cubic-bezier(.34,1.4,.5,1)}
.fx-ct__knob i{display:block;width:60%;height:12%;border-radius:999px;
  background:repeating-linear-gradient(90deg,rgba(6,70,96,.42) 0 1px,rgba(255,255,255,.7) 1px 3px);
  opacity:.85}
.fx-ct__switch[aria-checked="true"] .fx-ct__knob{left:calc(50% + 0px)}
.fx-ct__switch[aria-checked="true"] .fx-ct__track{
  background:linear-gradient(180deg,#0E7C5A,#12A277 52%,#0A6A4C);
  box-shadow:0 4px 10px rgba(0,44,34,.6) inset,0 1px 0 rgba(255,255,255,.36),0 0 18px rgba(111,196,42,.5)}
.fx-ct__switch:active .fx-ct__knob{width:calc(52% - 5px)}
.fx-ct__switch:focus-visible{outline:2px solid #05313F;outline-offset:6px;border-radius:999px}
.fx-ct__state{margin-top:2px;font-family:'Silkscreen',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;
  text-transform:uppercase;color:#0F5A72}
.fx-ct__readout{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;
  padding:7px 10px;border-radius:6px;
  background:linear-gradient(180deg,#20404C,#0C2B35);border:1px solid rgba(255,255,255,.5);
  box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 6px 12px rgba(6,60,84,.28)}
.fx-ct__led{width:8px;height:8px;border-radius:50%;flex:none;
  background:radial-gradient(circle at 34% 28%,#E8FFD6,#8BE04E 58%,#3D7A12);
  box-shadow:0 0 8px rgba(139,224,78,.95)}
.fx-ct__bus{font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;color:#A8E6C8}
.fx-ct.is-off .fx-ct__led{background:radial-gradient(circle at 34% 28%,#FFD9D9,#F2579B 58%,#8C1443);
  box-shadow:0 0 8px rgba(242,87,155,.8)}
.fx-ct.is-off .fx-ct__bus{color:#F2A9C6}
.fx-ct__hint{margin:12px 0 0;font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.05em;
  color:#5C8698;text-transform:uppercase}
@container (max-width:430px){
  .fx-ct__plate{width:min(90%,300px);padding:16px}
  .fx-ct__title{font-size:12px;margin-bottom:14px}
  .fx-ct__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(72%_60%_at_50%_34%,#E9F7FD,#B4DCEC_62%,#7FBBD2_100%)] text-[#05313F] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_30%_at_24%_12%,rgba(255,255,255,0.9),transparent_70%)]" aria-hidden="true"></span>

  <div class="absolute left-1/2 top-1/2 w-[min(86%,340px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/95 bg-[linear-gradient(168deg,#FDFEFF_0%,#E7EFF4_34%,#C4D5DF_62%,#EEF6FA_84%,#C9D9E3_100%)] p-[clamp(16px,4cqw,26px)] text-center shadow-[0_1px_0_#fff_inset,0_-1px_0_rgba(6,70,96,0.18)_inset,0_18px_36px_rgba(6,70,96,0.26),0_0_0_1px_rgba(6,70,96,0.14)]">
    <p class="m-0 font-[Silkscreen,ui-monospace,monospace] text-[7px] uppercase tracking-[0.06em] text-[#5C8698]">CHROME SERIES · TS-01</p>
    <h3 class="mx-0 mb-[18px] mt-1.5 bg-[linear-gradient(178deg,#FFFFFF_6%,#BFD9E6_40%,#5C8698_54%,#E6F3F9_78%,#FFFFFF_96%)] bg-clip-text font-[Michroma,Archivo,sans-serif] text-[14px] font-normal uppercase tracking-[0.02em] text-transparent drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]">Aero Bus</h3>

    <button class="fx-ct__switch grid w-full cursor-pointer justify-items-center gap-2 border-0 bg-transparent p-0 font-[inherit]" type="button" role="switch" aria-checked="true" aria-label="Aero Bus power" data-switch>
      <span class="fx-ct__rail relative block h-[clamp(48px,11cqw,58px)] w-[clamp(112px,26cqw,148px)] rounded-full p-1" aria-hidden="true">
        <span class="fx-ct__track absolute inset-[5px] rounded-full"></span>
        <span class="fx-ct__knob absolute left-[5px] top-[5px] grid h-[calc(100%-10px)] w-[calc(50%-5px)] place-items-center rounded-full"><i class="block h-[12%] w-[60%] rounded-full bg-[repeating-linear-gradient(90deg,rgba(6,70,96,0.42)_0_1px,rgba(255,255,255,0.7)_1px_3px)] opacity-85"></i></span>
      </span>
      <span class="mt-0.5 font-[Silkscreen,ui-monospace,monospace] text-[8px] uppercase tracking-[0.1em] text-[#0F5A72]" data-state>On</span>
    </button>

    <div class="mt-3.5 flex items-center justify-center gap-2 rounded-md border border-white/50 bg-[linear-gradient(180deg,#20404C,#0C2B35)] px-2.5 py-[7px] shadow-[0_1px_0_rgba(255,255,255,0.5)_inset,0_6px_12px_rgba(6,60,84,0.28)]">
      <span class="fx-ct__led size-2 shrink-0 rounded-full" aria-hidden="true" data-led></span>
      <span class="font-[Silkscreen,ui-monospace,monospace] text-[6.5px] tracking-[0.05em] text-[#A8E6C8]" data-bus>BUS 12 V · DRAW 0.42 A</span>
    </div>

    <p class="mx-0 mb-0 mt-3 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">CLICK THE RAIL · SPACE OR ENTER · KNURLED BEZEL</p>
  </div>
</div>
`;

const twCss = `
.fx-ct__switch{appearance:none}
.fx-ct__rail{background:linear-gradient(180deg,#8FA6B4,#CFE0E9_22%,#F6FBFD_48%,#A9C0CD_76%,#6C8797_100%);box-shadow:0_2px_3px_rgba(0,50,72,0.34)_inset,0_-1px_0_rgba(255,255,255,0.9),0_1px_0_rgba(255,255,255,0.8),0_8px_16px_rgba(6,70,96,0.2)}
.fx-ct__track{background:linear-gradient(180deg,#2C4956,#0F2A34_60%,#1E3C48);box-shadow:0_4px_10px_rgba(0,30,44,0.7)_inset,0_1px_0_rgba(255,255,255,0.28);transition:background_0.3s,box-shadow_0.3s}
.fx-ct__knob{background:linear-gradient(180deg,#FFFFFF_0%,#E8F2F7_18%,#B9CEDB_44%,#F2FAFD_58%,#97AEBD_82%,#D9E7EE_100%);box-shadow:0_2px_0_rgba(255,255,255,0.95)_inset,0_-3px_6px_rgba(0,60,86,0.34)_inset,0_4px_9px_rgba(0,40,60,0.5),0_0_0_1px_rgba(255,255,255,0.6);transition:left_0.26s_cubic-bezier(0.34,1.4,0.5,1),width_0.26s_cubic-bezier(0.34,1.4,0.5,1)}
.fx-ct__switch[aria-checked="true"] .fx-ct__knob{left:calc(50% + 0px)}
.fx-ct__switch[aria-checked="true"] .fx-ct__track{background:linear-gradient(180deg,#0E7C5A,#12A277_52%,#0A6A4C);box-shadow:0_4px_10px_rgba(0,44,34,0.6)_inset,0_1px_0_rgba(255,255,255,0.36),0_0_18px_rgba(111,196,42,0.5)}
.fx-ct__switch:active .fx-ct__knob{width:calc(52% - 5px)}
.fx-ct__switch:focus-visible{outline:2px solid #05313F;outline-offset:6px;border-radius:999px}
.fx-ct__led{background:radial-gradient(circle_at_34%_28%,#E8FFD6,#8BE04E_58%,#3D7A12);box-shadow:0_0_8px_rgba(139,224,78,0.95)}
.fx-ct.is-off .fx-ct__led{background:radial-gradient(circle_at_34%_28%,#FFD9D9,#F2579B_58%,#8C1443);box-shadow:0_0_8px_rgba(242,87,155,0.8)}
.fx-ct.is-off .fx-ct__bus{color:#F2A9C6}
@container (max-width:430px){
  .fx-ct__switch{gap:6px}
}
`;

function setup(root) {
  const sw = root.querySelector('[data-switch]');
  const stateEl = root.querySelector('[data-state]');
  const busEl = root.querySelector('[data-bus]');
  let on = true;

  function paint() {
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    stateEl.textContent = on ? 'On' : 'Off';
    busEl.textContent = on ? 'BUS 12 V · DRAW 0.42 A' : 'BUS 0 V · DRAW 0.00 A';
    root.classList.toggle('is-off', !on);
  }

  sw.addEventListener('click', () => {
    on = !on;
    paint();
  });

  paint();
  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ct',
  componentName: 'ChromeToggle'
});

export const mount = component.mount;
export const code = component.code;
export default component;

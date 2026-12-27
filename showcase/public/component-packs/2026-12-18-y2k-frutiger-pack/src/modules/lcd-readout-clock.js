import { define } from '../_kit.js';

/* 11 — Metallic LCD readout clock
   A brushed metal fascia around a segmented LCD: ghost segments are always
   faintly visible, the colon blinks, and three modes run — live clock, date,
   and a 60-second timer that starts, pauses and resets. */

export const meta = {
  slug: 'lcd-readout-clock',
  name: 'Metallic LCD readout',
  group: 'CD-ROM, Audio & Glass Frames',
  blurb: 'A brushed metal fascia around a segmented LCD. Ghost segments stay faintly visible, the colon blinks, and clock, date and a 60-second timer all run for real.',
  hint: 'mode cycles · timer starts · backlight'
};

const html = `
<div class="fx-lcd" data-root>
  <span class="fx-lcd__wall" aria-hidden="true"></span>

  <div class="fx-lcd__unit">
    <div class="fx-lcd__fascia">
      <span class="fx-lcd__screw fx-lcd__screw--tl" aria-hidden="true"></span>
      <span class="fx-lcd__screw fx-lcd__screw--tr" aria-hidden="true"></span>
      <span class="fx-lcd__screw fx-lcd__bl" aria-hidden="true"></span>
      <span class="fx-lcd__screw fx-lcd__br" aria-hidden="true"></span>

      <div class="fx-lcd__glass" data-glass>
        <div class="fx-lcd__row">
          <span class="fx-lcd__ghost" aria-hidden="true">88:88</span>
          <span class="fx-lcd__digits" data-digits>00:00</span>
          <span class="fx-lcd__mode" data-mode>CLOCK</span>
        </div>
        <div class="fx-lcd__ticker"><span data-ticker>AQUA GLASS · 24-BIT COLOR · WWW.AQUA-GLASS.TV ·</span></div>
      </div>
    </div>

    <div class="fx-lcd__keys">
      <button class="fx-lcd__key" type="button" data-mode-key>Mode</button>
      <button class="fx-lcd__key fx-lcd__key--go" type="button" data-go>Start</button>
      <button class="fx-lcd__key" type="button" data-light aria-pressed="true">Light</button>
    </div>

    <p class="fx-lcd__hint">MODE CYCLES · TIMER STARTS AND PAUSES · LIGHT SWITCHES THE BACKLIGHT</p>
  </div>
</div>
`;

const css = `
.fx-lcd{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(74% 64% at 48% 26%,#E8F4FA,#B9D4E2 56%,#8AA9BC 100%);color:#0B2C33;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-lcd,.fx-lcd *,.fx-lcd *::before,.fx-lcd *::after{box-sizing:border-box}
.fx-lcd__wall{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(34% 26% at 78% 12%,rgba(255,255,255,.9),transparent 70%),
    repeating-linear-gradient(96deg,rgba(255,255,255,.18) 0 1px,transparent 1px 8px)}
.fx-lcd__unit{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(90%,392px);
  display:grid;gap:10px}
.fx-lcd__fascia{position:relative;padding:clamp(12px,3cqw,18px);border-radius:12px;
  background:
    repeating-linear-gradient(90deg,rgba(255,255,255,.16) 0 1px,rgba(0,40,60,.08) 1px 2px),
    linear-gradient(168deg,#E9F2F7 0%,#C3D5DF 26%,#F4FAFD 44%,#A9BFCC 68%,#DCE9F0 88%,#B4C8D4 100%);
  border:1px solid rgba(255,255,255,.9);
  box-shadow:0 1px 0 #fff inset,0 -1px 0 rgba(0,50,70,.22) inset,
    0 16px 30px rgba(8,52,72,.26),0 0 0 1px rgba(8,52,72,.16)}
.fx-lcd__screw{position:absolute;width:9px;height:9px;border-radius:50%;
  background:radial-gradient(circle at 34% 28%,#FFFFFF,#A8BCC8 54%,#6D8593);
  box-shadow:0 1px 1px rgba(0,40,60,.5) inset,0 0 0 1px rgba(255,255,255,.6)}
.fx-lcd__screw::after{content:"";position:absolute;left:1.5px;right:1.5px;top:50%;height:1px;
  background:rgba(30,60,74,.7);transform:rotate(38deg)}
.fx-lcd__screw--tl{left:6px;top:6px}
.fx-lcd__screw--tr{right:6px;top:6px}
.fx-lcd__screw--bl{left:6px;bottom:6px}
.fx-lcd__screw--br{right:6px;bottom:6px}
.fx-lcd__glass{position:relative;border-radius:7px;padding:clamp(8px,2cqw,12px) clamp(10px,2.6cqw,16px);
  background:linear-gradient(168deg,#8FA98A,#6E8C74 44%,#587358 100%);
  border:1px solid rgba(30,60,40,.6);
  box-shadow:0 3px 8px rgba(10,30,20,.6) inset,0 1px 0 rgba(255,255,255,.4);
  overflow:hidden}
.fx-lcd__glass::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(160deg,rgba(255,255,255,.34),rgba(255,255,255,0) 46%)}
.fx-lcd.is-light .fx-lcd__glass{background:linear-gradient(168deg,#BEE8C6,#9ED3AC 44%,#7FBE92 100%)}
.fx-lcd__row{position:relative;display:flex;align-items:flex-end;gap:8px}
.fx-lcd__ghost,.fx-lcd__digits{font-family:'Silkscreen',ui-monospace,monospace;letter-spacing:.02em;
  line-height:1;font-weight:400}
.fx-lcd__ghost{position:absolute;left:0;bottom:0;font-size:clamp(26px,7.4cqw,40px);
  color:rgba(24,58,34,.16)}
.fx-lcd__digits{position:relative;font-size:clamp(26px,7.4cqw,40px);color:#12301E;
  text-shadow:0 1px 0 rgba(255,255,255,.22)}
.fx-lcd.is-light .fx-lcd__digits{color:#0B2A16;text-shadow:0 0 10px rgba(180,255,200,.6)}
.fx-lcd__digits.is-blink{opacity:.35}
.fx-lcd__mode{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.1em;color:rgba(20,50,30,.72);align-self:flex-start}
.fx-lcd__ticker{margin-top:6px;overflow:hidden;border-top:1px solid rgba(20,50,30,.24);padding-top:4px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.12em;
  color:rgba(20,50,30,.62);white-space:nowrap}
.fx-lcd__ticker span{display:inline-block;animation:fx-lcd-scroll 16s linear infinite}
@keyframes fx-lcd-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.fx-lcd__keys{display:flex;gap:7px}
.fx-lcd__key{appearance:none;cursor:pointer;flex:1;padding:8px 6px 7px;border-radius:7px;
  border:1px solid #8CA4B2;
  background:linear-gradient(180deg,#FFFFFF,#E3EEF4 50%,#C3D6E0 54%,#F2F9FC);
  color:#22596B;font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.06em;
  text-transform:uppercase;box-shadow:0 1px 0 #fff inset,0 2px 4px rgba(8,52,72,.16);
  transition:filter .18s,color .18s}
.fx-lcd__key:hover{filter:brightness(1.04);color:#0B2C33}
.fx-lcd__key:focus-visible{outline:2px solid #0B2C33;outline-offset:2px}
.fx-lcd__key--go{color:#fff;border-color:#1E7F8F;
  background:linear-gradient(180deg,#B7F0FF,#39B8D6 38%,#0F7E9C 100%);
  text-shadow:0 1px 1px rgba(0,50,66,.5);box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 3px 9px rgba(10,90,120,.3)}
.fx-lcd__key[aria-pressed="false"]{color:#7C93A0;background:linear-gradient(180deg,#EEF4F8,#D2DFE7)}
.fx-lcd__hint{position:absolute;left:0;right:0;bottom:-20px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#3E6E80}
@container (max-width:430px){
  .fx-lcd__unit{width:min(92%,330px)}
  .fx-lcd__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(74%_64%_at_48%_26%,#E8F4FA,#B9D4E2_56%,#8AA9BC_100%)] text-[#0B2C33] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(34%_26%_at_78%_12%,rgba(255,255,255,0.9),transparent_70%),repeating-linear-gradient(96deg,rgba(255,255,255,0.18)_0_1px,transparent_1px_8px)]" aria-hidden="true"></span>

  <div class="absolute left-1/2 top-1/2 grid w-[min(90%,392px)] -translate-x-1/2 -translate-y-1/2 gap-2.5">
    <div class="fx-lcd__fascia relative rounded-xl p-[clamp(12px,3cqw,18px)]">
      <span class="fx-lcd__screw absolute left-1.5 top-1.5 size-[9px] rounded-full" aria-hidden="true"></span>
      <span class="fx-lcd__screw absolute right-1.5 top-1.5 size-[9px] rounded-full" aria-hidden="true"></span>
      <span class="fx-lcd__screw absolute bottom-1.5 left-1.5 size-[9px] rounded-full" aria-hidden="true"></span>
      <span class="fx-lcd__screw absolute bottom-1.5 right-1.5 size-[9px] rounded-full" aria-hidden="true"></span>

      <div class="fx-lcd__glass relative overflow-hidden rounded-[7px] px-[clamp(10px,2.6cqw,16px)] py-[clamp(8px,2cqw,12px)]" data-glass>
        <div class="relative flex items-end gap-2">
          <span class="fx-lcd__ghost absolute bottom-0 left-0 text-[clamp(26px,7.4cqw,40px)] leading-none" aria-hidden="true">88:88</span>
          <span class="fx-lcd__digits relative text-[clamp(26px,7.4cqw,40px)] leading-none" data-digits>00:00</span>
          <span class="fx-lcd__mode ml-auto self-start text-[6.5px] tracking-[0.1em]" data-mode>CLOCK</span>
        </div>
        <div class="fx-lcd__ticker mt-1.5 overflow-hidden whitespace-nowrap border-t border-[rgba(20,50,30,0.24)] pt-1 text-[5.5px] tracking-[0.12em]"><span data-ticker>AQUA GLASS · 24-BIT COLOR · WWW.AQUA-GLASS.TV ·</span></div>
      </div>
    </div>

    <div class="flex gap-[7px]">
      <button class="fx-lcd__key flex-1 cursor-pointer rounded-[7px] border border-[#8CA4B2] px-1.5 pb-[7px] pt-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em]" type="button" data-mode-key>Mode</button>
      <button class="fx-lcd__key fx-lcd__key--go flex-1 cursor-pointer rounded-[7px] border border-[#1E7F8F] px-1.5 pb-[7px] pt-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em]" type="button" data-go>Start</button>
      <button class="fx-lcd__key flex-1 cursor-pointer rounded-[7px] border border-[#8CA4B2] px-1.5 pb-[7px] pt-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em]" type="button" data-light aria-pressed="true">Light</button>
    </div>

    <p class="absolute inset-x-0 -bottom-5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#3E6E80]">MODE CYCLES · TIMER STARTS AND PAUSES · LIGHT SWITCHES THE BACKLIGHT</p>
  </div>
</div>
`;

const twCss = `
.fx-lcd__fascia{background:repeating-linear-gradient(90deg,rgba(255,255,255,0.16)_0_1px,rgba(0,40,60,0.08)_1px_2px),linear-gradient(168deg,#E9F2F7_0%,#C3D5DF_26%,#F4FAFD_44%,#A9BFCC_68%,#DCE9F0_88%,#B4C8D4_100%);border:1px_solid_rgba(255,255,255,0.9);box-shadow:0_1px_0_#fff_inset,0_-1px_0_rgba(0,50,70,0.22)_inset,0_16px_30px_rgba(8,52,72,0.26),0_0_0_1px_rgba(8,52,72,0.16)}
.fx-lcd__screw{background:radial-gradient(circle_at_34%_28%,#FFFFFF,#A8BCC8_54%,#6D8593);box-shadow:0_1px_1px_rgba(0,40,60,0.5)_inset,0_0_0_1px_rgba(255,255,255,0.6)}
.fx-lcd__screw::after{content:"";position:absolute;left:1.5px;right:1.5px;top:50%;height:1px;background:rgba(30,60,74,0.7);transform:rotate(38deg)}
.fx-lcd__glass{background:linear-gradient(168deg,#8FA98A,#6E8C74_44%,#587358_100%);border:1px_solid_rgba(30,60,40,0.6);box-shadow:0_3px_8px_rgba(10,30,20,0.6)_inset,0_1px_0_rgba(255,255,255,0.4)}
.fx-lcd__glass::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(160deg,rgba(255,255,255,0.34),rgba(255,255,255,0)_46%)}
.fx-lcd.is-light .fx-lcd__glass{background:linear-gradient(168deg,#BEE8C6,#9ED3AC_44%,#7FBE92_100%)}
.fx-lcd__ghost{font-family:'Silkscreen',ui-monospace,monospace;color:rgba(24,58,34,0.16)}
.fx-lcd__digits{font-family:'Silkscreen',ui-monospace,monospace;letter-spacing:0.02em;color:#12301E;text-shadow:0_1px_0_rgba(255,255,255,0.22)}
.fx-lcd.is-light .fx-lcd__digits{color:#0B2A16;text-shadow:0_0_10px_rgba(180,255,200,0.6)}
.fx-lcd__digits.is-blink{opacity:0.35}
.fx-lcd__mode{font-family:'Silkscreen',ui-monospace,monospace;color:rgba(20,50,30,0.72)}
.fx-lcd__ticker{font-family:'Silkscreen',ui-monospace,monospace;color:rgba(20,50,30,0.62)}
.fx-lcd__ticker span{display:inline-block;animation:fx-lcd-scroll_16s_linear_infinite}
@keyframes fx-lcd-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.fx-lcd__key{appearance:none;background:linear-gradient(180deg,#FFFFFF,#E3EEF4_50%,#C3D6E0_54%,#F2F9FC);color:#22596B;box-shadow:0_1px_0_#fff_inset,0_2px_4px_rgba(8,52,72,0.16);transition:filter_0.18s,color_0.18s}
.fx-lcd__key:hover{filter:brightness(1.04);color:#0B2C33}
.fx-lcd__key:focus-visible{outline:2px_solid_#0B2C33;outline-offset:2px}
.fx-lcd__key--go{color:#fff;background:linear-gradient(180deg,#B7F0FF,#39B8D6_38%,#0F7E9C_100%);text-shadow:0_1px_1px_rgba(0,50,66,0.5);box-shadow:0_1px_0_rgba(255,255,255,0.7)_inset,0_3px_9px_rgba(10,90,120,0.3)}
.fx-lcd__key[aria-pressed="false"]{color:#7C93A0;background:linear-gradient(180deg,#EEF4F8,#D2DFE7)}
@container (max-width:430px){
  .fx-lcd__digits{font-size:26px}
}
`;

function setup(root) {
  const digits = root.querySelector('[data-digits]');
  const modeEl = root.querySelector('[data-mode]');
  const ticker = root.querySelector('[data-ticker]');
  const modeKey = root.querySelector('[data-mode-key]');
  const goKey = root.querySelector('[data-go]');
  const lightKey = root.querySelector('[data-light]');

  const MODES = ['CLOCK', 'DATE', 'TIMER'];
  const pad = (n) => String(n).padStart(2, '0');
  let mode = 0;
  let timer = 60;
  let running = false;
  let interval = 0;
  let blinkOn = true;

  ticker.textContent = ticker.textContent + ' ' + ticker.textContent;

  function paint() {
    modeEl.textContent = MODES[mode];
    if (mode === 0) {
      const now = new Date();
      digits.textContent = pad(now.getHours()) + ':' + pad(now.getMinutes());
      goKey.textContent = 'Start';
      goKey.disabled = true;
      goKey.style.opacity = '.55';
    } else if (mode === 1) {
      const now = new Date();
      digits.textContent = pad(now.getDate()) + '.' + pad(now.getMonth() + 1);
      goKey.textContent = 'Start';
      goKey.disabled = true;
      goKey.style.opacity = '.55';
    } else {
      digits.textContent = '00:' + pad(timer);
      goKey.textContent = running ? 'Pause' : 'Start';
      goKey.disabled = false;
      goKey.style.opacity = '1';
    }
  }

  function tick() {
    blinkOn = !blinkOn;
    digits.classList.toggle('is-blink', mode !== 2 && !blinkOn);
    if (mode === 2 && running) {
      timer -= 1;
      if (timer <= 0) {
        timer = 60;
        running = false;
      }
      paint();
    }
    if (mode !== 2) paint();
  }

  modeKey.addEventListener('click', () => {
    mode = (mode + 1) % MODES.length;
    if (mode !== 2) running = false;
    paint();
  });

  goKey.addEventListener('click', () => {
    if (mode !== 2) return;
    running = !running;
    paint();
  });

  lightKey.addEventListener('click', () => {
    const on = lightKey.getAttribute('aria-pressed') === 'true';
    lightKey.setAttribute('aria-pressed', on ? 'false' : 'true');
    root.classList.toggle('is-light', !on);
  });

  root.classList.add('is-light');
  paint();
  interval = window.setInterval(tick, 1000);
  return () => {
    window.clearInterval(interval);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-lcd',
  componentName: 'LcdReadoutClock'
});

export const mount = component.mount;
export const code = component.code;
export default component;

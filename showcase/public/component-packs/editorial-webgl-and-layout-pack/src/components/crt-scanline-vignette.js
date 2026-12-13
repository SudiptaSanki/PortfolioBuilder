import { define } from '../_kit.js';

/* 15 — CRT scanline vignette
   A broadcast test card behind glass: scanlines, a slow rolling band,
   chromatic split and a curved vignette. Power, scan and refresh rate are
   real controls and the readout reports the current mode. */

export const meta = {
  slug: 'crt-scanline-vignette',
  name: 'CRT scanline vignette',
  group: 'Shaders, Canvas & Ambient FX',
  blurb: 'A broadcast test card behind glass: scanlines, a slow rolling band, chromatic split and a curved vignette. Power, scanlines and refresh rate are real controls, and the readout reports the mode.',
  hint: 'power · scan · rate'
};

const html = `
<div class="gx-crt__stage" data-stage>
  <div class="gx-crt__set" data-screen>
    <div class="gx-crt__glass" aria-hidden="true"></div>
    <div class="gx-crt__content">
      <p class="gx-crt__ch" data-clock>CH 03 · 00:00</p>
      <h3 class="gx-crt__word" data-word>SIGNAL</h3>
      <p class="gx-crt__sub">TEST CARD / 625 LINES</p>
      <div class="gx-crt__bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    </div>
    <div class="gx-crt__scan" aria-hidden="true"></div>
    <div class="gx-crt__band" aria-hidden="true"></div>
    <div class="gx-crt__vig" aria-hidden="true"></div>
    <p class="gx-crt__standby" data-standby>STANDBY</p>
  </div>
  <div class="gx-crt__meta"><span>CRT / 15</span><span data-read>CRT 60HZ · LIVE</span></div>
  <div class="gx-crt__controls">
    <button class="gx-crt__btn" type="button" data-power aria-pressed="false">POWER</button>
    <button class="gx-crt__btn" type="button" data-scan aria-pressed="true">SCAN ON</button>
    <button class="gx-crt__btn" type="button" data-rate>50 HZ</button>
  </div>
</div>
`;

const css = `
.gx-crt{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;background:#0A0A0A;color:#F2EFE9;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-crt *,.gx-crt *::before,.gx-crt *::after{box-sizing:border-box}
.gx-crt__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:34px 18px 42px}
.gx-crt__set{position:relative;width:100%;height:100%;overflow:hidden;border-radius:16px/26px;background:#07100C;
  box-shadow:0 0 0 1px rgba(242,239,233,.14),0 0 60px rgba(255,92,57,.08),inset 0 0 60px rgba(0,0,0,.9)}
.gx-crt__glass{position:absolute;inset:0;z-index:4;pointer-events:none;border-radius:inherit;
  background:linear-gradient(140deg,rgba(242,239,233,.1) 0%,transparent 26%,transparent 70%,rgba(0,0,0,.38) 100%)}
.gx-crt__content{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:4px;padding:16px;text-align:center;background:radial-gradient(85% 75% at 50% 40%,#12241A 0%,#08140E 55%,#040A07 100%)}
.gx-crt__ch{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.24em;color:#9BE8B4;
  opacity:.85}
.gx-crt__word{margin:0;font-size:clamp(34px,12.6cqi,74px);font-weight:500;line-height:.9;letter-spacing:.02em;
  color:#EAFBF0;text-shadow:-2px 0 rgba(255,92,57,.65),2px 0 rgba(110,200,255,.55),0 0 26px rgba(155,232,180,.35)}
.gx-crt__sub{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.22em;color:#9BE8B4;
  opacity:.6}
.gx-crt__bars{display:flex;gap:3px;margin-top:10px}
.gx-crt__bars i{display:block;width:14px;height:14px}
.gx-crt__bars i:nth-child(1){background:#F2EFE9}
.gx-crt__bars i:nth-child(2){background:#FF5C39}
.gx-crt__bars i:nth-child(3){background:#C8F065}
.gx-crt__bars i:nth-child(4){background:#9BE8B4}
.gx-crt__bars i:nth-child(5){background:#6EC8FF}
.gx-crt__bars i:nth-child(6){background:#7A4BD6}
.gx-crt__bars i:nth-child(7){background:#1A1A1A;box-shadow:inset 0 0 0 1px rgba(242,239,233,.3)}
.gx-crt__scan{position:absolute;inset:0;z-index:3;pointer-events:none;opacity:.55;mix-blend-mode:overlay;
  background:repeating-linear-gradient(to bottom,rgba(0,0,0,.55) 0 1px,transparent 1px 3px)}
.gx-crt__band{position:absolute;left:0;right:0;height:26%;z-index:3;pointer-events:none;mix-blend-mode:screen;
  background:linear-gradient(to bottom,transparent,rgba(155,232,180,.12) 45%,rgba(242,239,233,.18) 50%,rgba(155,232,180,.1) 55%,transparent);
  animation:gx-crt-roll 7s linear infinite}
.gx-crt__vig{position:absolute;inset:0;z-index:3;pointer-events:none;border-radius:inherit;
  background:radial-gradient(110% 100% at 50% 50%,transparent 52%,rgba(0,0,0,.55) 88%,rgba(0,0,0,.85) 100%);
  box-shadow:inset 0 0 50px rgba(0,0,0,.75)}
.gx-crt__standby{position:absolute;inset:0;display:none;place-items:center;margin:0;z-index:5;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;letter-spacing:.4em;color:#2E4A38;background:#050806}
.gx-crt.is-off .gx-crt__content{opacity:0}
.gx-crt.is-off .gx-crt__band,.gx-crt.is-off .gx-crt__scan{opacity:0;animation:none}
.gx-crt.is-off .gx-crt__standby{display:grid}
.gx-crt.no-scan .gx-crt__scan{opacity:0}
.gx-crt__meta{position:absolute;top:13px;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58;z-index:6}
.gx-crt__meta [data-read]{color:#9BE8B4}
.gx-crt__controls{position:absolute;left:20px;bottom:12px;display:flex;gap:4px;z-index:6}
.gx-crt__btn{appearance:none;border:1px solid rgba(242,239,233,.18);background:rgba(10,10,10,.5);color:#B7B6B0;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;padding:4px 6px;min-height:24px;
  cursor:pointer;transition:.22s;backdrop-filter:blur(4px)}
.gx-crt__btn:hover{background:#F2EFE9;color:#0E0E0E;border-color:#F2EFE9}
.gx-crt__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
@keyframes gx-crt-roll{0%{transform:translateY(-110%)}100%{transform:translateY(430%)}}
@media (max-width:520px){.gx-crt__stage{padding:30px 12px 40px}.gx-crt__meta{left:14px;right:14px}
  .gx-crt__controls{left:14px}.gx-crt__bars i{width:11px;height:11px}}
@media (prefers-reduced-motion:reduce){.gx-crt__band{animation-duration:26s}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden bg-[#0A0A0A] px-3 pb-10 pt-[34px] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="relative h-full w-full overflow-hidden rounded-2xl bg-[#07100C] [box-shadow:0_0_0_1px_rgba(242,239,233,0.14),inset_0_0_60px_rgba(0,0,0,0.9)]" data-screen>
    <div class="pointer-events-none absolute inset-0 z-[4] bg-[linear-gradient(140deg,rgba(242,239,233,0.1)_0%,transparent_26%,transparent_70%,rgba(0,0,0,0.38)_100%)]" aria-hidden="true"></div>
    <div class="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-[radial-gradient(85%_75%_at_50%_40%,#12241A_0%,#08140E_55%,#040A07_100%)] p-4 text-center">
      <p class="m-0 font-mono text-[8px] tracking-[0.24em] text-[#9BE8B4] opacity-85" data-clock>CH 03 · 00:00</p>
      <h3 class="m-0 text-[clamp(34px,12.6cqi,74px)] font-medium leading-[0.9] tracking-[0.02em] text-[#EAFBF0] [-webkit-text-stroke:0] [text-shadow:-2px_0_rgba(255,92,57,0.65),2px_0_rgba(110,200,255,0.55),0_0_26px_rgba(155,232,180,0.35)]" data-word>SIGNAL</h3>
      <p class="m-0 font-mono text-[7.5px] tracking-[0.22em] text-[#9BE8B4] opacity-60">TEST CARD / 625 LINES</p>
      <div class="mt-2.5 flex gap-[3px]" aria-hidden="true"><i class="h-3 w-3 bg-[#F2EFE9]"></i><i class="h-3 w-3 bg-[#FF5C39]"></i><i class="h-3 w-3 bg-[#C8F065]"></i><i class="h-3 w-3 bg-[#9BE8B4]"></i><i class="h-3 w-3 bg-[#6EC8FF]"></i><i class="h-3 w-3 bg-[#7A4BD6]"></i><i class="h-3 w-3 bg-[#1A1A1A] [box-shadow:inset_0_0_0_1px_rgba(242,239,233,0.3)]"></i></div>
    </div>
    <div class="pointer-events-none absolute inset-0 z-[3] opacity-55 mix-blend-overlay [background:repeating-linear-gradient(to_bottom,rgba(0,0,0,0.55)_0_1px,transparent_1px_3px)]" aria-hidden="true"></div>
    <div class="pointer-events-none absolute inset-x-0 z-[3] h-[26%] mix-blend-screen [background:linear-gradient(to_bottom,transparent,rgba(155,232,180,0.12)_45%,rgba(242,239,233,0.18)_50%,rgba(155,232,180,0.1)_55%,transparent)] motion-safe:animate-[gx-crt-roll_7s_linear_infinite]" aria-hidden="true"></div>
    <div class="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(110%_100%_at_50%_50%,transparent_52%,rgba(0,0,0,0.55)_88%,rgba(0,0,0,0.85)_100%)] [box-shadow:inset_0_0_50px_rgba(0,0,0,0.75)]" aria-hidden="true"></div>
    <p class="absolute inset-0 z-[5] m-0 hidden place-items-center bg-[#050806] font-mono text-[10px] tracking-[0.4em] text-[#2E4A38]" data-standby>STANDBY</p>
  </div>
  <div class="absolute inset-x-5 top-3 z-[6] flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>CRT / 15</span><span class="text-[#9BE8B4]" data-read>CRT 60HZ · LIVE</span>
  </div>
  <div class="absolute bottom-3 left-5 z-[6] flex gap-1">
    <button class="border border-[rgba(242,239,233,0.18)] bg-[rgba(10,10,10,0.5)] px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#B7B6B0] transition hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-power aria-pressed="false">POWER</button>
    <button class="border border-[rgba(242,239,233,0.18)] bg-[rgba(10,10,10,0.5)] px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#B7B6B0] transition hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-scan aria-pressed="true">SCAN ON</button>
    <button class="border border-[rgba(242,239,233,0.18)] bg-[rgba(10,10,10,0.5)] px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#B7B6B0] transition hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-rate>50 HZ</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="crt-scanline-vignette"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="crt-scanline-vignette"] [data-screen].is-off [data-standby]{display:grid}
div[data-gx="crt-scanline-vignette"] [data-screen].is-off > div:nth-child(2){opacity:0}
@keyframes gx-crt-roll{0%{transform:translateY(-110%)}100%{transform:translateY(430%)}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const screen = root.querySelector('[data-screen]');
  const read = root.querySelector('[data-read]');
  const clock = root.querySelector('[data-clock]');
  const power = root.querySelector('[data-power]');
  const scan = root.querySelector('[data-scan]');
  const rate = root.querySelector('[data-rate]');
  if (!stage || !screen) return () => {};
  const ac = new AbortController();
  let on = true;
  let scanning = true;
  let hz = 60;

  const paint = () => {
    root.classList.toggle('is-off', !on);
    screen.classList.toggle('is-off', !on);
    root.classList.toggle('no-scan', !scanning);
    read.textContent = 'CRT ' + hz + 'HZ · ' + (on ? 'LIVE' : 'STANDBY');
    scan.textContent = scanning ? 'SCAN ON' : 'SCAN OFF';
    scan.setAttribute('aria-pressed', scanning ? 'true' : 'false');
    power.setAttribute('aria-pressed', on ? 'false' : 'true');
    rate.textContent = hz === 60 ? '50 HZ' : '60 HZ';
    read.style.color = on ? '#9BE8B4' : '#5D5E58';
  };

  power.addEventListener('click', () => { on = !on; paint(); }, { signal: ac.signal });
  scan.addEventListener('click', () => { scanning = !scanning; paint(); }, { signal: ac.signal });
  rate.addEventListener('click', () => { hz = hz === 60 ? 50 : 60; paint(); }, { signal: ac.signal });

  const tick = () => {
    const now = new Date();
    const stamp = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    clock.textContent = 'CH 03 · ' + stamp;
  };
  tick();
  const timer = setInterval(tick, 20000);

  paint();

  return () => {
    ac.abort();
    clearInterval(timer);
    root.classList.remove('is-off', 'no-scan');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-crt',
  componentName: 'CrtScanlineVignette'
});

export const mount = component.mount;
export const code = component.code;
export default component;

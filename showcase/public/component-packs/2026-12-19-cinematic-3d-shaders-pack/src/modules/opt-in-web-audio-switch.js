import { define } from '../_kit.js';

/* 23 — Opt-in Web Audio switch
   Nothing touches Web Audio until the switch is turned on. On a real
   user gesture it creates the AudioContext, spins up a quiet three-note
   ambient chord and a live analyser meter; turning it off ramps the
   gain down and closes the context so the page returns to zero audio
   resources. Real role="switch" semantics. */

export const meta = {
  slug: 'opt-in-web-audio-switch',
  name: 'Opt-In Web Audio switch',
  group: 'Editorial & Telemetry Micro-UI',
  blurb: 'A sound opt-in that creates no AudioContext until you turn it on. Toggling spins up a quiet three-note ambient chord with a live level meter; turning it off fades the gain and closes the context. Real role="switch".',
  hint: 'toggle the switch to opt in to sound'
};

const html = `
<div class="fx-au" data-root>
  <span class="fx-au__rings" aria-hidden="true"><i></i><i></i><i></i></span>

  <div class="fx-au__panel">
    <div class="fx-au__top">
      <span class="fx-au__icon" data-icon aria-hidden="true">◌</span>
      <div>
        <p class="fx-au__kicker">WEB AUDIO · OPT-IN</p>
        <h3 class="fx-au__title">Ambient tone</h3>
      </div>
    </div>

    <p class="fx-au__copy" data-copy>Sound is off. No AudioContext, oscillator or buffer exists until you flip this switch — your browser stays silent.</p>

    <div class="fx-au__control">
      <button class="fx-au__switch" type="button" role="switch" aria-checked="false" data-switch aria-label="Opt in to ambient audio">
        <span class="fx-au__track" aria-hidden="true"><span class="fx-au__thumb"><i></i></span></span>
        <span class="fx-au__state" data-state>OFF</span>
      </button>
      <div class="fx-au__meter" data-meter aria-hidden="true">
        <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
      </div>
    </div>

    <div class="fx-au__row">
      <span class="fx-au__read" data-read>AUDIO OFF · NO CONTEXT</span>
      <span class="fx-au__chord" data-chord>220 · 330 · 440 HZ</span>
    </div>
  </div>

  <div class="fx-au__hud">
    <span class="fx-au__tag"><i aria-hidden="true"></i>OPT-IN AUDIO · ZERO BY DEFAULT</span>
    <span class="fx-au__hudread" data-hudread>CONTEXTS 0</span>
  </div>

  <p class="fx-au__hint">CLICK, ENTER OR SPACE · THE CONTEXT IS CREATED ON YOUR GESTURE ONLY</p>
</div>
`;

const css = `
.fx-au{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 64% at 50% 44%,#15141B,#0A090C 78%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-au,.fx-au *,.fx-au *::before,.fx-au *::after{box-sizing:border-box}
.fx-au [data-root]{position:absolute;inset:0}
.fx-au__rings{position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none}
.fx-au__rings i{position:absolute;left:50%;top:50%;width:220px;height:220px;margin:-110px 0 0 -110px;border-radius:50%;
  border:1px solid rgba(111,227,242,.35);opacity:0}
.fx-au.is-on .fx-au__rings i{animation:fx-au-ring 2.6s ease-out infinite}
.fx-au.is-on .fx-au__rings i:nth-child(2){animation-delay:.85s}
.fx-au.is-on .fx-au__rings i:nth-child(3){animation-delay:1.7s}
.fx-au__panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-54%);width:min(70%,430px);padding:20px 20px 16px;
  border-radius:8px;background:linear-gradient(168deg,rgba(24,22,30,.95),rgba(12,11,15,.94));
  border:1px solid rgba(245,240,230,.16);box-shadow:0 26px 52px rgba(0,0,0,.6)}
.fx-au:hover .fx-au__panel{border-color:rgba(111,227,242,.4)}
.fx-au__panel{transition:border-color .3s}
.fx-au__top{display:flex;align-items:center;gap:12px}
.fx-au__icon{width:38px;height:38px;flex:none;display:grid;place-items:center;border-radius:50%;
  border:1px solid rgba(245,240,230,.22);background:rgba(245,240,230,.05);color:#A69F92;
  font-size:20px;line-height:1;transition:color .3s,border-color .3s,background .3s,box-shadow .3s}
.fx-au.is-on .fx-au__icon{color:#6FE3F2;border-color:rgba(111,227,242,.6);background:rgba(111,227,242,.1);
  box-shadow:0 0 22px rgba(111,227,242,.3)}
.fx-au__kicker{margin:0 0 3px;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.11em;color:#F4B860}
.fx-au__title{margin:0;font-size:19px;letter-spacing:-.03em;font-weight:600}
.fx-au__copy{margin:12px 0 16px;font-size:11px;line-height:1.6;color:#BDB5A6;min-height:2.9em}
.fx-au__control{display:flex;align-items:center;gap:14px}
.fx-au__switch{display:inline-flex;align-items:center;gap:10px;appearance:none;border:0;background:transparent;padding:0;cursor:pointer;outline:none}
.fx-au__track{position:relative;display:block;width:64px;height:32px;border-radius:999px;
  background:linear-gradient(180deg,#211D26,#121015);border:1px solid rgba(245,240,230,.22);
  box-shadow:inset 0 2px 6px rgba(0,0,0,.7);transition:background .3s,border-color .3s,box-shadow .3s}
.fx-au__switch:hover .fx-au__track{border-color:rgba(111,227,242,.65);box-shadow:inset 0 2px 6px rgba(0,0,0,.7),0 0 16px rgba(111,227,242,.24)}
.fx-au__switch:focus-visible .fx-au__track{outline:2px solid #6FE3F2;outline-offset:3px}
.fx-au.is-on .fx-au__track{background:linear-gradient(180deg,#0E3A42,#0A2429);border-color:rgba(111,227,242,.75);
  box-shadow:inset 0 2px 6px rgba(0,0,0,.5),0 0 18px rgba(111,227,242,.32)}
.fx-au__thumb{position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;
  background:radial-gradient(closest-side at 36% 30%,#F5F0E6,#A69F92 62%,#5E5650);
  box-shadow:0 2px 5px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.6);
  transition:transform .38s cubic-bezier(.3,1.25,.4,1),background .3s}
.fx-au.is-on .fx-au__thumb{transform:translateX(32px);
  background:radial-gradient(closest-side at 36% 30%,#EAFEFF,#6FE3F2 56%,#1C8E9E);
  box-shadow:0 2px 8px rgba(0,0,0,.5),0 0 16px rgba(111,227,242,.6),inset 0 1px 0 rgba(255,255,255,.8)}
.fx-au__thumb i{position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;
  border:1.5px solid rgba(10,9,12,.5)}
.fx-au.is-on .fx-au__thumb i{border-color:rgba(6,50,58,.6)}
.fx-au__state{font-family:'Silkscreen',ui-monospace,monospace;font-size:9px;letter-spacing:.12em;color:#A69F92;transition:color .3s}
.fx-au.is-on .fx-au__state{color:#6FE3F2}
.fx-au__meter{display:flex;align-items:flex-end;gap:3px;height:30px;flex:1;justify-content:flex-end}
.fx-au__meter i{width:5px;height:18%;border-radius:2px;background:rgba(245,240,230,.14);transition:height .12s,background .25s}
.fx-au.is-on .fx-au__meter i{background:#6FE3F2;box-shadow:0 0 8px rgba(111,227,242,.5)}
.fx-au__row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:14px;padding-top:10px;
  border-top:1px solid rgba(245,240,230,.1);font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em}
.fx-au__read{color:#F4B860}
.fx-au.is-on .fx-au__read{color:#6FE3F2}
.fx-au__chord{color:rgba(245,240,230,.45)}
.fx-au__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-au__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2)}
.fx-au__tag i{width:5px;height:5px;border-radius:50%;background:#6FE3F2;box-shadow:0 0 7px #6FE3F2}
.fx-au__hudread{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
.fx-au__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.5)}
@keyframes fx-au-ring{0%{transform:scale(.4);opacity:.7}100%{transform:scale(2.6);opacity:0}}
@container (max-width:460px){
  .fx-au__panel{width:84%;padding:16px 15px 13px}
  .fx-au__hint{display:none}
  .fx-au__meter i:nth-child(-n+2){display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-au.is-on .fx-au__rings i{animation:none}
  .fx-au__panel,.fx-au__thumb,.fx-au__track,.fx-au__meter i,.fx-au__icon,.fx-au__state,.fx-au__switch{transition:none}
}
`;

const twHtml = `
<div class="fx-au relative h-full w-full overflow-hidden bg-[radial-gradient(72%_64%_at_50%_44%,#15141B,#0A090C_78%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="fx-au__rings pointer-events-none absolute left-1/2 top-1/2 size-0" aria-hidden="true"><i class="absolute left-1/2 top-1/2 -ml-[110px] -mt-[110px] size-[220px] rounded-full border border-[rgba(111,227,242,0.35)] opacity-0"></i><i class="absolute left-1/2 top-1/2 -ml-[110px] -mt-[110px] size-[220px] rounded-full border border-[rgba(111,227,242,0.35)] opacity-0"></i><i class="absolute left-1/2 top-1/2 -ml-[110px] -mt-[110px] size-[220px] rounded-full border border-[rgba(111,227,242,0.35)] opacity-0"></i></span>

  <div class="fx-au__panel absolute left-1/2 top-1/2 w-[min(70%,430px)] -translate-x-1/2 -translate-y-[54%] rounded-lg border border-white/15 bg-[linear-gradient(168deg,rgba(24,22,30,0.95),rgba(12,11,15,0.94))] px-5 pb-4 pt-5 shadow-[0_26px_52px_rgba(0,0,0,0.6)]">
    <div class="flex items-center gap-3">
      <span class="fx-au__icon grid size-[38px] flex-none place-items-center rounded-full border border-white/20 bg-white/5 text-[20px] leading-none text-[#A69F92]" data-icon aria-hidden="true">◌</span>
      <div>
        <p class="m-0 mb-[3px] font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.11em] text-[#F4B860]">WEB AUDIO · OPT-IN</p>
        <h3 class="m-0 text-[19px] font-semibold tracking-[-0.03em]">Ambient tone</h3>
      </div>
    </div>

    <p class="mb-4 mt-3 min-h-[2.9em] text-[11px] leading-normal text-[#BDB5A6]" data-copy>Sound is off. No AudioContext, oscillator or buffer exists until you flip this switch — your browser stays silent.</p>

    <div class="flex items-center gap-3.5">
      <button class="fx-au__switch inline-flex cursor-pointer appearance-none items-center gap-2.5 border-0 bg-transparent p-0 outline-none" type="button" role="switch" aria-checked="false" data-switch aria-label="Opt in to ambient audio">
        <span class="fx-au__track relative block h-8 w-16 rounded-full border border-white/20 bg-[linear-gradient(180deg,#211D26,#121015)] shadow-[inset_0_2px_6px_rgba(0,0,0,0.7)]" aria-hidden="true"><span class="fx-au__thumb absolute left-[3px] top-[3px] size-6 rounded-full bg-[radial-gradient(closest-side_at_36%_30%,#F5F0E6,#A69F92_62%,#5E5650)]"><i class="absolute left-1/2 top-1/2 -ml-1 -mt-1 size-2 rounded-full border-[1.5px] border-[rgba(10,9,12,0.5)]"></i></span></span>
        <span class="fx-au__state font-[Silkscreen,ui-monospace,monospace] text-[9px] tracking-[0.12em] text-[#A69F92]" data-state>OFF</span>
      </button>
      <div class="fx-au__meter flex h-[30px] flex-1 items-end justify-end gap-[3px]" data-meter aria-hidden="true"><i class="h-[18%] w-[5px] rounded-sm bg-white/15"></i><i class="h-[18%] w-[5px] rounded-sm bg-white/15"></i><i class="h-[18%] w-[5px] rounded-sm bg-white/15"></i><i class="h-[18%] w-[5px] rounded-sm bg-white/15"></i><i class="h-[18%] w-[5px] rounded-sm bg-white/15"></i><i class="h-[18%] w-[5px] rounded-sm bg-white/15"></i><i class="h-[18%] w-[5px] rounded-sm bg-white/15"></i><i class="h-[18%] w-[5px] rounded-sm bg-white/15"></i></div>
    </div>

    <div class="mt-3.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em]">
      <span class="text-[#F4B860]" data-read>AUDIO OFF · NO CONTEXT</span>
      <span class="text-white/45" data-chord>220 · 330 · 440 HZ</span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#6FE3F2] shadow-[0_0_7px_#6FE3F2]" aria-hidden="true"></i>OPT-IN AUDIO · ZERO BY DEFAULT</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-hudread>CONTEXTS 0</span>
  </div>

  <p class="absolute inset-x-0 bottom-2.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50">CLICK, ENTER OR SPACE · THE CONTEXT IS CREATED ON YOUR GESTURE ONLY</p>
</div>
`;

const twCss = `
.fx-au.is-on .fx-au__rings i{animation:fx-au-ring_2.6s_ease-out_infinite}
.fx-au.is-on .fx-au__rings i:nth-child(2){animation-delay:0.85s}
.fx-au.is-on .fx-au__rings i:nth-child(3){animation-delay:1.7s}
.fx-au__panel{transition:border-color_0.3s}
.fx-au:hover .fx-au__panel{border-color:rgba(111,227,242,0.4)}
.fx-au__icon{transition:color_0.3s,border-color_0.3s,background_0.3s,box-shadow_0.3s}
.fx-au.is-on .fx-au__icon{color:#6FE3F2;border-color:rgba(111,227,242,0.6);background:rgba(111,227,242,0.1);box-shadow:0_0_22px_rgba(111,227,242,0.3)}
.fx-au__track{transition:background_0.3s,border-color_0.3s,box-shadow_0.3s}
.fx-au__switch:hover .fx-au__track{border-color:rgba(111,227,242,0.65);box-shadow:inset_0_2px_6px_rgba(0,0,0,0.7),0_0_16px_rgba(111,227,242,0.24)}
.fx-au__switch:focus-visible .fx-au__track{outline:2px_solid_#6FE3F2;outline-offset:3px}
.fx-au.is-on .fx-au__track{background:linear-gradient(180deg,#0E3A42,#0A2429);border-color:rgba(111,227,242,0.75)}
.fx-au__thumb{box-shadow:0_2px_5px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.6);transition:transform_0.38s_cubic-bezier(0.3,1.25,0.4,1),background_0.3s}
.fx-au.is-on .fx-au__thumb{transform:translateX(32px);background:radial-gradient(closest-side_at_36%_30%,#EAFEFF,#6FE3F2_56%,#1C8E9E);box-shadow:0_0_16px_rgba(111,227,242,0.6)}
.fx-au__state{transition:color_0.3s}
.fx-au.is-on .fx-au__state{color:#6FE3F2}
.fx-au__meter i{transition:height_0.12s,background_0.25s}
.fx-au.is-on .fx-au__meter i{background:#6FE3F2;box-shadow:0_0_8px_rgba(111,227,242,0.5)}
.fx-au.is-on .fx-au__read{color:#6FE3F2}
@keyframes fx-au-ring{0%{transform:scale(0.4);opacity:0.7}100%{transform:scale(2.6);opacity:0}}
@media (prefers-reduced-motion: reduce){.fx-au.is-on .fx-au__rings i{animation:none}.fx-au__panel,.fx-au__thumb,.fx-au__track,.fx-au__meter i,.fx-au__icon,.fx-au__state{transition:none}}
`;

function setup(root) {
  const sw = root.querySelector('[data-switch]');
  const stateEl = root.querySelector('[data-state]');
  const copy = root.querySelector('[data-copy]');
  const read = root.querySelector('[data-read]');
  const hudread = root.querySelector('[data-hudread]');
  const bars = Array.from(root.querySelectorAll('[data-meter] i'));
  const icon = root.querySelector('[data-icon]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  let on = false;
  let ctx = null;
  let master = null;
  let analyser = null;
  let oscs = [];
  let data = null;
  let raf = 0;
  let contextsCreated = 0;

  function stopAudio() {
    if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
    try {
      if (master && ctx) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      }
    } catch (error) { /* noop */ }
    try {
      oscs.forEach((o) => { try { o.stop(); } catch (e) { /* already stopped */ } });
    } catch (error) { /* noop */ }
    oscs = [];
    const dying = ctx;
    ctx = null;
    master = null;
    analyser = null;
    data = null;
    if (dying) window.setTimeout(() => { try { dying.close(); } catch (error) { /* closed */ } }, 260);
    bars.forEach((bar) => { bar.style.height = '18%'; });
  }

  function startAudio() {
    if (!Ctx) {
      copy.textContent = 'This browser does not expose Web Audio. The switch stays off and nothing is loaded.';
      return false;
    }
    try {
      ctx = new Ctx();
      contextsCreated += 1;
      master = ctx.createGain();
      master.gain.value = 0;
      analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.7;
      master.connect(analyser);
      analyser.connect(ctx.destination);
      const freqs = [220, 330, 440];
      oscs = freqs.map((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = i === 0 ? 'sine' : 'triangle';
        o.frequency.value = f;
        g.gain.value = i === 0 ? 0.6 : 0.28;
        o.connect(g);
        g.connect(master);
        o.start();
        return o;
      });
      master.gain.setTargetAtTime(0.075, ctx.currentTime, 0.4);
      data = new Uint8Array(analyser.frequencyBinCount);
      if (ctx.state === 'suspended') ctx.resume();
      return true;
    } catch (error) {
      stopAudio();
      return false;
    }
  }

  function meterLoop() {
    raf = 0;
    if (!analyser || !data || !on) return;
    analyser.getByteFrequencyData(data);
    bars.forEach((bar, i) => {
      const v = data[Math.min(data.length - 1, i * 2 + 1)] / 255;
      const h = 14 + v * 86 + (reduce ? 0 : Math.sin((Date.now() / (260 + i * 38))) * 6);
      bar.style.height = Math.max(12, Math.min(100, h)).toFixed(0) + '%';
    });
    raf = window.requestAnimationFrame(meterLoop);
  }

  function paint() {
    root.classList.toggle('is-on', on);
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    stateEl.textContent = on ? 'ON' : 'OFF';
    icon.textContent = on ? '◉' : '◌';
    copy.textContent = on
      ? 'Sound is on. A three-note chord (220, 330, 440 Hz) is running through a quiet master gain — flip the switch to close the context.'
      : 'Sound is off. No AudioContext, oscillator or buffer exists until you flip this switch — your browser stays silent.';
    read.textContent = on ? 'AUDIO ON · 220 / 330 / 440 HZ' : 'AUDIO OFF · NO CONTEXT';
    hudread.textContent = 'CONTEXTS ' + contextsCreated + ' · ' + (on ? 'LIVE' : 'NONE');
  }

  function toggle() {
    on = !on;
    if (on) {
      const ok = startAudio();
      if (!ok) on = false;
      if (on && !raf) raf = window.requestAnimationFrame(meterLoop);
    } else {
      stopAudio();
    }
    paint();
  }

  sw.addEventListener('click', toggle);
  paint();

  return () => {
    if (raf) window.cancelAnimationFrame(raf);
    sw.removeEventListener('click', toggle);
    stopAudio();
    if (ctx) { try { ctx.close(); } catch (error) { /* closed */ } }
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-au',
  componentName: 'OptInWebAudioSwitch'
});

export const mount = component.mount;
export const code = component.code;
export default component;

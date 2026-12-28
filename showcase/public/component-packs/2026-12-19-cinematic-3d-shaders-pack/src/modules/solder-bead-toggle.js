import { define } from '../_kit.js';

/* 14 — Solder-bead toggle
   A PCB switch: two brass pads bridged by a molten solder bead that
   rolls between them on a spring, stretching with its own velocity and
   leaving a meniscus fillet where it wets the pad. Real role="switch";
   the copper trace lights and the voltmeter reads closed or open. */

export const meta = {
  slug: 'solder-bead-toggle',
  name: 'Solder-bead toggle',
  group: 'Physics & Tactile Controls',
  blurb: 'A switch whose knob is a molten solder bead rolling on a spring between two brass pads on a dark PCB. It stretches with its velocity, wets the far pad with a meniscus fillet, and the copper trace lights when closed. Real role="switch" semantics.',
  hint: 'click or press Space to toggle · spring physics'
};

const html = `
<div class="fx-sb" data-root>
  <span class="fx-sb__board" aria-hidden="true"></span>
  <span class="fx-sb__trace fx-sb__trace--in" aria-hidden="true"></span>
  <span class="fx-sb__trace fx-sb__trace--out" aria-hidden="true"></span>
  <span class="fx-sb__via fx-sb__via--l" aria-hidden="true"></span>
  <span class="fx-sb__via fx-sb__via--r" aria-hidden="true"></span>

  <button class="fx-sb__switch" type="button" role="switch" aria-checked="false" data-switch aria-label="Solder bridge switch">
    <span class="fx-sb__rail" aria-hidden="true"></span>
    <span class="fx-sb__pad fx-sb__pad--l" aria-hidden="true"></span>
    <span class="fx-sb__pad fx-sb__pad--r" aria-hidden="true"></span>
    <span class="fx-sb__bead" data-bead aria-hidden="true">
      <span class="fx-sb__pool"></span>
      <span class="fx-sb__glint"></span>
      <span class="fx-sb__fillet"></span>
    </span>
    <span class="fx-sb__spark" data-spark aria-hidden="true"></span>
  </button>

  <div class="fx-sb__label">
    <span class="fx-sb__state" data-state>OPEN</span>
    <span class="fx-sb__sub" data-sub>0.00 V · NO CONTINUITY</span>
  </div>

  <div class="fx-sb__hud">
    <span class="fx-sb__tag"><i aria-hidden="true"></i>SOLDER BRIDGE · PCB-01</span>
    <span class="fx-sb__read" data-read>SWITCH OFF</span>
  </div>

  <p class="fx-sb__hint">CLICK, ENTER OR SPACE · THE BEAD ROLLS ON A SPRING</p>
</div>
`;

const css = `
.fx-sb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#07100D;color:#F5F0E6;font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-sb,.fx-sb *,.fx-sb *::before,.fx-sb *::after{box-sizing:border-box}
.fx-sb [data-root]{position:absolute;inset:0}
.fx-sb__board{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 60% at 50% 44%,rgba(30,64,48,.55),transparent 72%),
    repeating-linear-gradient(0deg,rgba(245,240,230,.025) 0 1px,transparent 1px 6px),
    repeating-linear-gradient(90deg,rgba(245,240,230,.025) 0 1px,transparent 1px 6px),
    #07100D}
.fx-sb__trace{position:absolute;height:3px;background:linear-gradient(90deg,#7A5A2A,#B98C4C);opacity:.55;transition:background .4s,opacity .4s,box-shadow .4s}
.fx-sb__trace--in{left:8%;right:50%;top:50%;transform:translateY(-50%);margin-top:-1px}
.fx-sb__trace--out{left:50%;right:8%;top:50%;transform:translateY(-50%);margin-top:1px}
.fx-sb.is-on .fx-sb__trace{background:linear-gradient(90deg,#F4B860,#FFE2A8,#F4B860);opacity:1;box-shadow:0 0 12px rgba(244,184,96,.75)}
.fx-sb__via{position:absolute;top:50%;width:22px;height:22px;margin-top:-11px;border-radius:50%;
  border:2px solid #8C6A3A;background:radial-gradient(circle,#1A130C 36%,#3A2C1C 38%,#1B140C 100%);
  box-shadow:inset 0 0 0 1px rgba(244,184,96,.35);transition:border-color .4s,box-shadow .4s}
.fx-sb__via--l{left:6.2%}
.fx-sb__via--r{right:6.2%}
.fx-sb.is-on .fx-sb__via{border-color:#F4B860;box-shadow:inset 0 0 0 1px rgba(244,184,96,.5),0 0 14px rgba(244,184,96,.55)}
.fx-sb__switch{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);width:64%;height:140px;
  appearance:none;border:0;background:transparent;padding:0;cursor:pointer;outline:none;touch-action:none}
.fx-sb__switch:focus-visible .fx-sb__rail{box-shadow:0 0 0 2px #6FE3F2,inset 0 2px 6px rgba(0,0,0,.7)}
.fx-sb__rail{position:absolute;left:8%;right:8%;top:50%;height:34px;transform:translateY(-50%);border-radius:999px;
  background:linear-gradient(180deg,#16120E,#0C0907 60%,#1C1611);
  box-shadow:inset 0 3px 7px rgba(0,0,0,.85),inset 0 -1px 0 rgba(245,240,230,.08),0 1px 0 rgba(245,240,230,.1);
  transition:box-shadow .3s}
.fx-sb__switch:hover .fx-sb__rail{box-shadow:0 0 0 1px rgba(244,184,96,.45),inset 0 3px 7px rgba(0,0,0,.85),0 0 22px rgba(244,184,96,.18)}
.fx-sb__pad{position:absolute;top:50%;width:14%;height:54px;transform:translateY(-50%);border-radius:5px;
  background:linear-gradient(180deg,#E6C17C,#9A7742 46%,#5A452C);
  box-shadow:inset 0 1px 0 rgba(255,240,205,.7),inset 0 -3px 5px rgba(0,0,0,.45),0 5px 12px rgba(0,0,0,.5);
  transition:box-shadow .3s,filter .3s}
.fx-sb__pad--l{left:6%}
.fx-sb__pad--r{right:6%}
.fx-sb.is-on .fx-sb__pad--r{box-shadow:inset 0 1px 0 rgba(255,240,205,.8),inset 0 -3px 5px rgba(0,0,0,.45),0 0 24px rgba(244,184,96,.55)}
.fx-sb__bead{position:absolute;left:0;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;
  will-change:transform;pointer-events:none;transition:filter .3s}
.fx-sb__pool{position:absolute;inset:0;border-radius:50%;
  background:radial-gradient(closest-side at 34% 28%,#F6F1E6,#B9BEC4 34%,#6E747C 68%,#2A2D32 100%);
  box-shadow:inset 0 2px 3px rgba(255,255,255,.7),inset 0 -6px 10px rgba(0,0,0,.6),0 8px 16px rgba(0,0,0,.6);
  transition:background .35s,box-shadow .35s}
.fx-sb.is-on .fx-sb__pool{background:radial-gradient(closest-side at 34% 28%,#FFF3D6,#F4C069 32%,#B97C2A 66%,#4A3110 100%);
  box-shadow:inset 0 2px 3px rgba(255,246,220,.9),inset 0 -6px 10px rgba(60,30,0,.5),0 0 24px rgba(244,184,96,.65),0 8px 16px rgba(0,0,0,.55)}
.fx-sb__glint{position:absolute;left:22%;top:16%;width:26%;height:18%;border-radius:50%;
  background:radial-gradient(closest-side,rgba(255,255,255,.95),transparent 76%);filter:blur(.4px)}
.fx-sb__fillet{position:absolute;inset:-11px;border-radius:50%;pointer-events:none;opacity:0;
  background:radial-gradient(closest-side,rgba(244,184,96,.42),transparent 72%);transition:opacity .3s}
.fx-sb.is-on .fx-sb__fillet{opacity:1}
.fx-sb__spark{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;
  pointer-events:none;opacity:0;background:radial-gradient(closest-side,#fff,#FFD58A 40%,transparent 72%)}
.fx-sb__spark.is-pop{animation:fx-sb-spark .5s ease-out}
.fx-sb__label{position:absolute;left:0;right:0;bottom:56px;display:grid;justify-items:center;gap:3px;pointer-events:none}
.fx-sb__state{font-family:'Silkscreen',ui-monospace,monospace;font-size:clamp(14px,3.4cqw,20px);letter-spacing:.12em;color:#A69F92;transition:color .3s,text-shadow .3s}
.fx-sb.is-on .fx-sb__state{color:#F4B860;text-shadow:0 0 18px rgba(244,184,96,.6)}
.fx-sb__sub{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.09em;color:rgba(245,240,230,.58)}
.fx-sb__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-sb__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(7,16,13,.66);border:1px solid rgba(245,240,230,.2)}
.fx-sb__tag i{width:5px;height:5px;border-radius:50%;background:#6FE3F2;box-shadow:0 0 7px #6FE3F2}
.fx-sb__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
.fx-sb__hint{position:absolute;left:0;right:0;bottom:9px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.5)}
@keyframes fx-sb-spark{0%{opacity:1;transform:scale(.4)}100%{opacity:0;transform:scale(9)}}
@container (max-width:460px){
  .fx-sb__hint{display:none}
  .fx-sb__switch{width:78%;height:120px}
  .fx-sb__bead{width:48px;height:48px;margin:-24px 0 0 -24px}
  .fx-sb__label{bottom:38px}
}
@media (prefers-reduced-motion: reduce){
  .fx-sb__spark.is-pop{animation:none}
  .fx-sb__pool,.fx-sb__pad,.fx-sb__trace{transition:none}
}
`;

const twHtml = `
<div class="fx-sb relative h-full w-full overflow-hidden bg-[#07100D] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_44%,rgba(30,64,48,0.55),transparent_72%)]" aria-hidden="true"></span>
  <span class="fx-sb__trace fx-sb__trace--in absolute left-[8%] right-1/2 top-1/2 -mt-px h-[3px] -translate-y-1/2 bg-[linear-gradient(90deg,#7A5A2A,#B98C4C)] opacity-55" aria-hidden="true"></span>
  <span class="fx-sb__trace fx-sb__trace--out absolute left-1/2 right-[8%] top-1/2 mt-px h-[3px] -translate-y-1/2 bg-[linear-gradient(90deg,#7A5A2A,#B98C4C)] opacity-55" aria-hidden="true"></span>
  <span class="pointer-events-none absolute left-[6.2%] top-1/2 -mt-[11px] size-[22px] rounded-full border-2 border-[#8C6A3A] bg-[#1B140C]" aria-hidden="true"></span>
  <span class="pointer-events-none absolute right-[6.2%] top-1/2 -mt-[11px] size-[22px] rounded-full border-2 border-[#8C6A3A] bg-[#1B140C]" aria-hidden="true"></span>

  <button class="fx-sb__switch absolute left-1/2 top-[46%] h-[140px] w-[64%] -translate-x-1/2 -translate-y-1/2 cursor-pointer touch-none appearance-none border-0 bg-transparent p-0 outline-none" type="button" role="switch" aria-checked="false" data-switch aria-label="Solder bridge switch">
    <span class="fx-sb__rail absolute inset-x-[8%] top-1/2 h-[34px] -translate-y-1/2 rounded-full bg-[linear-gradient(180deg,#16120E,#0C0907_60%,#1C1611)] shadow-[inset_0_3px_7px_rgba(0,0,0,0.85),inset_0_-1px_0_rgba(245,240,230,0.08)]" aria-hidden="true"></span>
    <span class="fx-sb__pad absolute left-[6%] top-1/2 h-[54px] w-[14%] -translate-y-1/2 rounded-[5px] bg-[linear-gradient(180deg,#E6C17C,#9A7742_46%,#5A452C)]" aria-hidden="true"></span>
    <span class="fx-sb__pad fx-sb__pad--r absolute right-[6%] top-1/2 h-[54px] w-[14%] -translate-y-1/2 rounded-[5px] bg-[linear-gradient(180deg,#E6C17C,#9A7742_46%,#5A452C)]" aria-hidden="true"></span>
    <span class="fx-sb__bead pointer-events-none absolute left-0 top-1/2 -ml-[29px] -mt-[29px] size-[58px] will-change-transform" data-bead aria-hidden="true">
      <span class="fx-sb__pool absolute inset-0 rounded-full bg-[radial-gradient(closest-side_at_34%_28%,#F6F1E6,#B9BEC4_34%,#6E747C_68%,#2A2D32_100%)]"></span>
      <span class="pointer-events-none absolute left-[22%] top-[16%] h-[18%] w-[26%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.95),transparent_76%)] blur-[0.4px]"></span>
      <span class="fx-sb__fillet pointer-events-none absolute -inset-[11px] rounded-full bg-[radial-gradient(closest-side,rgba(244,184,96,0.42),transparent_72%)] opacity-0"></span>
    </span>
    <span class="fx-sb__spark pointer-events-none absolute left-1/2 top-1/2 -ml-1.5 -mt-1.5 size-3 rounded-full bg-[radial-gradient(closest-side,#fff,#FFD58A_40%,transparent_72%)] opacity-0" data-spark aria-hidden="true"></span>
  </button>

  <div class="pointer-events-none absolute inset-x-0 bottom-14 grid justify-items-center gap-[3px]">
    <span class="fx-sb__state font-[Silkscreen,ui-monospace,monospace] text-[clamp(14px,3.4cqw,20px)] tracking-[0.12em] text-[#A69F92]" data-state>OPEN</span>
    <span class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.09em] text-white/60" data-sub>0.00 V · NO CONTINUITY</span>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(7,16,13,0.66)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#6FE3F2] shadow-[0_0_7px_#6FE3F2]" aria-hidden="true"></i>SOLDER BRIDGE · PCB-01</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>SWITCH OFF</span>
  </div>

  <p class="absolute inset-x-0 bottom-[9px] m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50">CLICK, ENTER OR SPACE · THE BEAD ROLLS ON A SPRING</p>
</div>
`;

const twCss = `
.fx-sb__trace{transition:background_0.4s,opacity_0.4s,box-shadow_0.4s}
.fx-sb.is-on .fx-sb__trace{background:linear-gradient(90deg,#F4B860,#FFE2A8,#F4B860);opacity:1;box-shadow:0_0_12px_rgba(244,184,96,0.75)}
.fx-sb__pad{box-shadow:inset_0_1px_0_rgba(255,240,205,0.7),inset_0_-3px_5px_rgba(0,0,0,0.45),0_5px_12px_rgba(0,0,0,0.5);transition:box-shadow_0.3s}
.fx-sb.is-on .fx-sb__pad--r{box-shadow:inset_0_1px_0_rgba(255,240,205,0.8),inset_0_-3px_5px_rgba(0,0,0,0.45),0_0_24px_rgba(244,184,96,0.55)}
.fx-sb__switch:focus-visible .fx-sb__rail{box-shadow:0_0_0_2px_#6FE3F2,inset_0_3px_7px_rgba(0,0,0,0.85)}
.fx-sb__switch:hover .fx-sb__rail{box-shadow:0_0_0_1px_rgba(244,184,96,0.45),inset_0_3px_7px_rgba(0,0,0,0.85),0_0_22px_rgba(244,184,96,0.18)}
.fx-sb__pool{transition:background_0.35s,box-shadow_0.35s}
.fx-sb.is-on .fx-sb__pool{background:radial-gradient(closest-side_at_34%_28%,#FFF3D6,#F4C069_32%,#B97C2A_66%,#4A3110_100%);box-shadow:inset_0_2px_3px_rgba(255,246,220,0.9),inset_0_-6px_10px_rgba(60,30,0,0.5),0_0_24px_rgba(244,184,96,0.65)}
.fx-sb.is-on .fx-sb__fillet{opacity:1}
.fx-sb__fillet{transition:opacity_0.3s}
.fx-sb.is-on .fx-sb__state{color:#F4B860;text-shadow:0_0_18px_rgba(244,184,96,0.6)}
.fx-sb__state{transition:color_0.3s,text-shadow_0.3s}
.fx-sb__spark.is-pop{animation:fx-sb-spark_0.5s_ease-out}
@keyframes fx-sb-spark{0%{opacity:1;transform:scale(0.4)}100%{opacity:0;transform:scale(9)}}
@media (prefers-reduced-motion: reduce){.fx-sb__spark.is-pop{animation:none}.fx-sb__pool,.fx-sb__pad,.fx-sb__trace{transition:none}}
`;

function setup(root) {
  const sw = root.querySelector('[data-switch]');
  const bead = root.querySelector('[data-bead]');
  const spark = root.querySelector('[data-spark]');
  const stateEl = root.querySelector('[data-state]');
  const sub = root.querySelector('[data-sub]');
  const read = root.querySelector('[data-read]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on = false;
  let pos = 0;
  let vel = 0;
  let raf = 0;
  let travel = 100;
  let centerX = 0;

  function measure() {
    const wrap = sw.getBoundingClientRect();
    // pad spans 6%..20% (left) and 80%..94% (right): bead centre rests on each pad centre
    centerX = wrap.width * 0.13;
    travel = wrap.width * 0.74;
  }

  function paint() {
    const x = centerX + (on ? travel : 0) + pos;
    const stretch = 1 + Math.min(0.34, Math.abs(vel) * 0.014);
    const squash = 1 / Math.sqrt(stretch);
    bead.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0) scale(' + stretch.toFixed(3) + ',' + squash.toFixed(3) + ')';
  }

  function loop() {
    raf = 0;
    const target = on ? travel : 0;
    const diff = target - pos;
    if (reduce) {
      pos = target;
      vel = 0;
      paint();
      return;
    }
    vel = (vel + diff * 0.14) * 0.8;
    pos += vel;
    paint();
    if (Math.abs(diff) < 0.4 && Math.abs(vel) < 0.4) {
      pos = target;
      vel = 0;
      paint();
      return;
    }
    raf = window.requestAnimationFrame(loop);
  }

  function toggle() {
    on = !on;
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    root.classList.toggle('is-on', on);
    stateEl.textContent = on ? 'CLOSED' : 'OPEN';
    sub.textContent = on ? '5.02 V · CONTINUITY' : '0.00 V · NO CONTINUITY';
    read.textContent = on ? 'SWITCH ON · BRIDGED' : 'SWITCH OFF';
    spark.classList.remove('is-pop');
    void spark.offsetWidth;
    spark.classList.add('is-pop');
    spark.style.left = (centerX + (on ? travel : 0)) + 'px';
    spark.style.top = '50%';
    if (!raf) raf = window.requestAnimationFrame(loop);
  }

  let ro = null;
  sw.addEventListener('click', toggle);
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(measure);
    ro.observe(sw);
  } else {
    window.addEventListener('resize', measure);
  }

  measure();
  paint();

  return () => {
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    sw.removeEventListener('click', toggle);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sb',
  componentName: 'SolderBeadToggle'
});

export const mount = component.mount;
export const code = component.code;
export default component;

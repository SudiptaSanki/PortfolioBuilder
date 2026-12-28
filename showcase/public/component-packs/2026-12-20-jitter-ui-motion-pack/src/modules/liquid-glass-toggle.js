import { define } from '../_kit.js';

/* 02 — Liquid glass toggle
   A frosted pill switch with a lens-like thumb that travels on a real spring,
   stretches with velocity and carries a pointer-tracked specular flare. */

export const meta = {
  slug: 'liquid-glass-toggle',
  name: 'Liquid glass toggle',
  group: 'Liquid Glass & Navigation',
  blurb: 'A refractive frosted-glass pill switch with a specular highlight that follows your pointer and a lens thumb driven by spring physics with overshoot.',
  hint: 'click or press Space · pointer moves the specular · spring thumb'
};

const html = `
<div class="fx-lgt__inner" data-root>
  <div class="fx-lgt__scene" aria-hidden="true">
    <span class="fx-lgt__orb fx-lgt__orb--a"></span>
    <span class="fx-lgt__orb fx-lgt__orb--b"></span>
    <span class="fx-lgt__orb fx-lgt__orb--c"></span>
    <span class="fx-lgt__grid"></span>
  </div>
  <div class="fx-lgt__top">
    <span class="fx-lgt__tag"><i aria-hidden="true"></i>LIQUID GLASS</span>
    <span class="fx-lgt__read" data-read>1.00× · CLEAR</span>
  </div>

  <div class="fx-lgt__center">
    <button class="fx-lgt__switch" type="button" role="switch" aria-checked="false" aria-label="Refraction lens" data-switch>
      <span class="fx-lgt__track" aria-hidden="true">
        <span class="fx-lgt__edge"></span>
        <span class="fx-lgt__glare"></span>
        <span class="fx-lgt__label fx-lgt__label--off">CLEAR</span>
        <span class="fx-lgt__label fx-lgt__label--on">FROST</span>
      </span>
      <span class="fx-lgt__thumb" aria-hidden="true" data-thumb>
        <span class="fx-lgt__thumb-glow"></span>
        <span class="fx-lgt__thumb-glint"></span>
        <span class="fx-lgt__thumb-ring"></span>
      </span>
      <span class="fx-lgt__pulse" aria-hidden="true" data-pulse></span>
    </button>
    <div class="fx-lgt__caption">
      <strong data-title>Clear glass</strong>
      <span data-sub>Tap to engage the frosted lens</span>
    </div>
  </div>

  <p class="fx-lgt__hint">CLICK, ENTER OR SPACE · SPECULAR TRACKS YOUR POINTER</p>
</div>
`;

const css = `
.fx-lgt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0B0E17;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-lgt,.fx-lgt *,.fx-lgt *::before,.fx-lgt *::after{box-sizing:border-box}
.fx-lgt__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.fx-lgt__scene{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:radial-gradient(90% 70% at 50% 44%,#172139 0%,#0C101C 56%,#070A11 100%)}
.fx-lgt__grid{position:absolute;inset:0;opacity:.35;
  background-image:linear-gradient(rgba(246,248,253,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(246,248,253,.045) 1px,transparent 1px);
  background-size:28px 28px;mask-image:radial-gradient(70% 70% at 50% 50%,#000,transparent 78%)}
.fx-lgt__orb{position:absolute;border-radius:50%;filter:blur(22px);opacity:.72;transition:transform .9s cubic-bezier(.2,1.1,.3,1),filter .6s,opacity .6s}
.fx-lgt__orb--a{width:44%;aspect-ratio:1;left:8%;top:10%;background:radial-gradient(circle at 34% 30%,#8CFFF1,#1E8DDA 48%,transparent 72%)}
.fx-lgt__orb--b{width:40%;aspect-ratio:1;right:6%;bottom:8%;background:radial-gradient(circle at 60% 40%,#FF9DB8,#8D5BFF 52%,transparent 74%)}
.fx-lgt__orb--c{width:28%;aspect-ratio:1;left:48%;top:42%;background:radial-gradient(circle at 50% 50%,#FFE59C,#FF8B73 55%,transparent 76%);opacity:.5}
.fx-lgt.is-on .fx-lgt__scene{filter:saturate(1.34) brightness(1.08)}
.fx-lgt.is-on .fx-lgt__orb--a{transform:translate(14%,-10%) scale(1.12)}
.fx-lgt.is-on .fx-lgt__orb--b{transform:translate(-14%,8%) scale(1.16)}
.fx-lgt.is-on .fx-lgt__orb--c{transform:translate(8%,24%) scale(1.35);opacity:.78}

.fx-lgt__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:4;pointer-events:none}
.fx-lgt__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-lgt__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-lgt__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6;font-variant-numeric:tabular-nums}

.fx-lgt__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:28px;padding-top:8px}
.fx-lgt__switch{position:relative;appearance:none;border:0;background:transparent;padding:0;cursor:pointer;width:min(58cqw,236px);height:104px;outline:none;touch-action:manipulation;
  filter:drop-shadow(0 24px 34px rgba(0,0,0,.5))}
.fx-lgt__switch:focus-visible .fx-lgt__track{box-shadow:0 0 0 3px #67D4FF,0 0 0 7px rgba(103,212,255,.22),inset 0 2px 0 rgba(255,255,255,.35),0 22px 42px rgba(0,0,0,.45)}
.fx-lgt__track{position:absolute;inset:10px 0;border-radius:999px;overflow:hidden;
  background:linear-gradient(135deg,rgba(255,255,255,.2),rgba(255,255,255,.05) 42%,rgba(126,242,198,.1) 100%);
  border:1px solid rgba(255,255,255,.26);backdrop-filter:blur(22px) saturate(160%);-webkit-backdrop-filter:blur(22px) saturate(160%);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.3),inset 0 -2px 6px rgba(0,0,0,.32),0 16px 34px rgba(0,0,0,.4);
  transition:box-shadow .35s,border-color .35s,background .4s,transform .4s cubic-bezier(.2,1.4,.4,1)}
.fx-lgt__switch:hover .fx-lgt__track{transform:translateY(-2px);border-color:rgba(126,242,198,.55);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.38),inset 0 -2px 6px rgba(0,0,0,.32),0 22px 42px rgba(0,0,0,.46),0 0 34px rgba(126,242,198,.16)}
.fx-lgt.is-on .fx-lgt__track{background:linear-gradient(135deg,rgba(126,242,198,.32),rgba(103,212,255,.16) 48%,rgba(183,164,255,.22));border-color:rgba(126,242,198,.56);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.42),inset 0 -2px 8px rgba(0,0,0,.26),0 16px 34px rgba(0,0,0,.4),0 0 40px rgba(126,242,198,.2)}
.fx-lgt__edge{position:absolute;inset:2px;border-radius:inherit;border:1px solid rgba(255,255,255,.16);pointer-events:none}
.fx-lgt__glare{position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:radial-gradient(160px circle at var(--mx,28%) var(--my,22%),rgba(255,255,255,.65),rgba(255,255,255,.14) 28%,transparent 58%);
  mix-blend-mode:screen;opacity:.9;transition:opacity .3s}
.fx-lgt__switch:hover .fx-lgt__glare{opacity:1}
.fx-lgt__label{position:absolute;top:50%;transform:translateY(-50%);font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.13em;transition:opacity .35s,transform .35s}
.fx-lgt__label--off{left:24px;color:rgba(246,248,253,.68)}
.fx-lgt__label--on{right:24px;color:#D9FFF3}
.fx-lgt.is-on .fx-lgt__label--off{opacity:.32;transform:translateY(-50%) translateX(-4px)}
.fx-lgt__label--on{opacity:.32;transform:translateY(-50%) translateX(4px)}
.fx-lgt.is-on .fx-lgt__label--on{opacity:1;transform:translateY(-50%)}

.fx-lgt__thumb{position:absolute;left:9px;top:50%;width:78px;height:78px;margin-top:-39px;border-radius:50%;pointer-events:none;will-change:transform;
  background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.98) 0%,rgba(222,245,255,.76) 22%,rgba(147,203,255,.42) 48%,rgba(76,117,185,.42) 70%,rgba(18,27,49,.76) 100%);
  border:1px solid rgba(255,255,255,.68);
  box-shadow:inset 0 3px 7px rgba(255,255,255,.85),inset 0 -9px 16px rgba(9,14,28,.58),0 12px 22px rgba(0,0,0,.48),0 0 22px rgba(126,242,198,.22);
  display:grid;place-items:center;transition:background .4s,box-shadow .4s,border-color .3s}
.fx-lgt.is-on .fx-lgt__thumb{background:radial-gradient(circle at 34% 28%,#FFFFFF 0%,#D9FFF3 20%,#7EF2C6 46%,#4E9FCA 72%,#1C365A 100%);
  border-color:rgba(255,255,255,.86);box-shadow:inset 0 3px 7px rgba(255,255,255,.94),inset 0 -9px 16px rgba(8,46,44,.46),0 12px 22px rgba(0,0,0,.44),0 0 34px rgba(126,242,198,.52)}
.fx-lgt__thumb-glow{position:absolute;inset:8px;border-radius:50%;background:radial-gradient(circle at 36% 32%,rgba(255,255,255,.8),rgba(255,255,255,.06) 46%,transparent 64%);filter:blur(.3px)}
.fx-lgt__thumb-glint{position:absolute;left:19%;top:14%;width:34%;height:22%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.98),rgba(255,255,255,.32) 58%,transparent 78%);transform:rotate(-24deg);filter:blur(.2px)}
.fx-lgt__thumb-ring{position:absolute;inset:-6px;border-radius:50%;border:1px solid rgba(255,255,255,.24);opacity:.5;transition:inset .45s cubic-bezier(.2,1.5,.4,1),opacity .35s,border-color .35s}
.fx-lgt.is-on .fx-lgt__thumb-ring{inset:-10px;opacity:.9;border-color:rgba(126,242,198,.55);box-shadow:0 0 22px rgba(126,242,198,.26)}
.fx-lgt__switch:hover .fx-lgt__thumb-ring{inset:-9px;opacity:.85}
.fx-lgt__pulse{position:absolute;left:48px;top:50%;width:78px;height:78px;margin:-39px 0 0 -39px;border-radius:50%;pointer-events:none;opacity:0;
  border:2px solid rgba(126,242,198,.8);box-shadow:0 0 22px rgba(126,242,198,.5)}
.fx-lgt__pulse.is-pop{animation:fx-lgt-pulse .65s cubic-bezier(.2,.8,.3,1)}

.fx-lgt__caption{display:grid;justify-items:center;gap:5px;text-align:center}
.fx-lgt__caption strong{font-size:clamp(17px,3.4cqw,21px);font-weight:600;letter-spacing:-.03em;color:#F6F8FD}
.fx-lgt__caption span{font-size:clamp(10px,2.1cqw,12px);color:#97A2BA;letter-spacing:-.005em}
.fx-lgt__hint{position:absolute;left:0;right:0;bottom:12px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:12px;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.38)}
@keyframes fx-lgt-pulse{0%{opacity:.9;transform:scale(.86)}100%{opacity:0;transform:scale(2.1)}}
@container (max-width:400px){
  .fx-lgt__switch{height:90px;width:min(64cqw,210px)}
  .fx-lgt__thumb{width:66px;height:66px;margin-top:-33px;left:8px}
  .fx-lgt__pulse{width:66px;height:66px;margin:-33px 0 0 -33px;left:41px}
  .fx-lgt__label{font-size:6.5px}
  .fx-lgt__label--off{left:18px}.fx-lgt__label--on{right:18px}
  .fx-lgt__center{gap:22px}
}
@media (prefers-reduced-motion: reduce){
  .fx-lgt__orb,.fx-lgt__track,.fx-lgt__thumb,.fx-lgt__thumb-ring,.fx-lgt__pulse{transition:none !important}
  .fx-lgt__pulse.is-pop{animation:none}
}
`;

const twHtml = `
<div class="fx-lgt__inner absolute inset-0 flex items-center justify-center" data-root>
  <div class="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(90%_70%_at_50%_44%,#172139_0%,#0C101C_56%,#070A11_100%)]" aria-hidden="true">
    <span class="fx-lgt__orb fx-lgt__orb--a absolute left-[8%] top-[10%] aspect-square w-[44%] rounded-full bg-[radial-gradient(circle_at_34%_30%,#8CFFF1,#1E8DDA_48%,transparent_72%)] opacity-70 blur-[22px]"></span>
    <span class="fx-lgt__orb fx-lgt__orb--b absolute bottom-[8%] right-[6%] aspect-square w-[40%] rounded-full bg-[radial-gradient(circle_at_60%_40%,#FF9DB8,#8D5BFF_52%,transparent_74%)] opacity-70 blur-[22px]"></span>
    <span class="fx-lgt__orb fx-lgt__orb--c absolute left-[48%] top-[42%] aspect-square w-[28%] rounded-full bg-[radial-gradient(circle_at_50%_50%,#FFE59C,#FF8B73_55%,transparent_76%)] opacity-50 blur-[22px]"></span>
  </div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[4] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>LIQUID GLASS</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>1.00× · CLEAR</span>
  </div>

  <div class="relative z-[3] flex flex-col items-center gap-7 pt-2">
    <button class="fx-lgt__switch relative h-[104px] w-[min(58cqw,236px)] cursor-pointer touch-manipulation appearance-none border-0 bg-transparent p-0 outline-none" type="button" role="switch" aria-checked="false" aria-label="Refraction lens" data-switch>
      <span class="fx-lgt__track absolute inset-x-0 bottom-2.5 top-2.5 overflow-hidden rounded-full border border-white/25 bg-[linear-gradient(135deg,rgba(255,255,255,0.2),rgba(255,255,255,0.05)_42%,rgba(126,242,198,0.1)_100%)] shadow-[inset_0_2px_0_rgba(255,255,255,0.3),0_16px_34px_rgba(0,0,0,0.4)] backdrop-blur-2xl" aria-hidden="true">
        <span class="fx-lgt__glare absolute inset-0 rounded-full bg-[radial-gradient(160px_circle_at_var(--mx,28%)_var(--my,22%),rgba(255,255,255,0.65),rgba(255,255,255,0.14)_28%,transparent_58%)] opacity-90 mix-blend-screen"></span>
        <span class="fx-lgt__label fx-lgt__label--off absolute left-6 top-1/2 -translate-y-1/2 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.13em] text-white/70">CLEAR</span>
        <span class="fx-lgt__label fx-lgt__label--on absolute right-6 top-1/2 -translate-y-1/2 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.13em] text-[#D9FFF3]">FROST</span>
      </span>
      <span class="fx-lgt__thumb pointer-events-none absolute left-[9px] top-1/2 -mt-[39px] grid size-[78px] place-items-center rounded-full border border-white/70 bg-[radial-gradient(circle_at_34%_28%,rgba(255,255,255,0.98)_0%,rgba(222,245,255,0.76)_22%,rgba(147,203,255,0.42)_48%,rgba(76,117,185,0.42)_70%,rgba(18,27,49,0.76)_100%)] shadow-[inset_0_3px_7px_rgba(255,255,255,0.85),inset_0_-9px_16px_rgba(9,14,28,0.58),0_12px_22px_rgba(0,0,0,0.48),0_0_22px_rgba(126,242,198,0.22)] will-change-transform" aria-hidden="true" data-thumb>
        <span class="fx-lgt__thumb-glow absolute inset-2 rounded-full bg-[radial-gradient(circle_at_36%_32%,rgba(255,255,255,0.8),rgba(255,255,255,0.06)_46%,transparent_64%)]"></span>
        <span class="fx-lgt__thumb-glint absolute left-[19%] top-[14%] h-[22%] w-[34%] -rotate-[24deg] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.98),rgba(255,255,255,0.32)_58%,transparent_78%)]"></span>
        <span class="fx-lgt__thumb-ring absolute -inset-1.5 rounded-full border border-white/25 opacity-50"></span>
      </span>
      <span class="fx-lgt__pulse pointer-events-none absolute left-12 top-1/2 -ml-[39px] -mt-[39px] size-[78px] rounded-full border-2 border-[#7EF2C6]/80 opacity-0" aria-hidden="true" data-pulse></span>
    </button>
    <div class="grid justify-items-center gap-1 text-center">
      <strong class="text-[clamp(17px,3.4cqw,21px)] font-semibold tracking-[-0.03em] text-[#F6F8FD]" data-title>Clear glass</strong>
      <span class="text-[clamp(10px,2.1cqw,12px)] text-[#97A2BA]" data-sub>Tap to engage the frosted lens</span>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">CLICK, ENTER OR SPACE · SPECULAR TRACKS YOUR POINTER</p>
</div>
`;

const twCss = `
.fx-lgt__orb{transition:transform 0.9s cubic-bezier(0.2,1.1,0.3,1),filter 0.6s,opacity 0.6s}
.fx-lgt.is-on .fx-lgt__scene{filter:saturate(1.34) brightness(1.08)}
.fx-lgt.is-on .fx-lgt__orb--a{transform:translate(14%,-10%) scale(1.12)}
.fx-lgt.is-on .fx-lgt__orb--b{transform:translate(-14%,8%) scale(1.16)}
.fx-lgt.is-on .fx-lgt__orb--c{transform:translate(8%,24%) scale(1.35);opacity:0.78}
.fx-lgt__track{box-shadow:inset 0 2px 0 rgba(255,255,255,0.3),inset 0 -2px 6px rgba(0,0,0,0.32),0 16px 34px rgba(0,0,0,0.4);backdrop-filter:blur(22px) saturate(160%);-webkit-backdrop-filter:blur(22px) saturate(160%);transition:box-shadow 0.35s,border-color 0.35s,background 0.4s,transform 0.4s cubic-bezier(0.2,1.4,0.4,1)}
.fx-lgt__switch:hover .fx-lgt__track{transform:translateY(-2px);border-color:rgba(126,242,198,0.55);box-shadow:inset 0 2px 0 rgba(255,255,255,0.38),inset 0 -2px 6px rgba(0,0,0,0.32),0 22px 42px rgba(0,0,0,0.46),0 0 34px rgba(126,242,198,0.16)}
.fx-lgt__switch:focus-visible .fx-lgt__track{box-shadow:0 0 0 3px #67D4FF,0 0 0 7px rgba(103,212,255,0.22),inset 0 2px 0 rgba(255,255,255,0.35),0 22px 42px rgba(0,0,0,0.45)}
.fx-lgt.is-on .fx-lgt__track{background:linear-gradient(135deg,rgba(126,242,198,0.32),rgba(103,212,255,0.16) 48%,rgba(183,164,255,0.22));border-color:rgba(126,242,198,0.56);box-shadow:inset 0 2px 0 rgba(255,255,255,0.42),inset 0 -2px 8px rgba(0,0,0,0.26),0 16px 34px rgba(0,0,0,0.4),0 0 40px rgba(126,242,198,0.2)}
.fx-lgt__label{transition:opacity 0.35s,transform 0.35s}
.fx-lgt.is-on .fx-lgt__label--off{opacity:0.32;transform:translateY(-50%) translateX(-4px)}
.fx-lgt__label--on{opacity:0.32;transform:translateY(-50%) translateX(4px)}
.fx-lgt.is-on .fx-lgt__label--on{opacity:1;transform:translateY(-50%)}
.fx-lgt__thumb{transition:background 0.4s,box-shadow 0.4s,border-color 0.3s}
.fx-lgt.is-on .fx-lgt__thumb{background:radial-gradient(circle at 34% 28%,#FFFFFF 0%,#D9FFF3 20%,#7EF2C6 46%,#4E9FCA 72%,#1C365A 100%);border-color:rgba(255,255,255,0.86);box-shadow:inset 0 3px 7px rgba(255,255,255,0.94),inset 0 -9px 16px rgba(8,46,44,0.46),0 12px 22px rgba(0,0,0,0.44),0 0 34px rgba(126,242,198,0.52)}
.fx-lgt__thumb-ring{transition:inset 0.45s cubic-bezier(0.2,1.5,0.4,1),opacity 0.35s,border-color 0.35s}
.fx-lgt.is-on .fx-lgt__thumb-ring{inset:-10px;opacity:0.9;border-color:rgba(126,242,198,0.55);box-shadow:0 0 22px rgba(126,242,198,0.26)}
.fx-lgt__switch:hover .fx-lgt__thumb-ring{inset:-9px;opacity:0.85}
.fx-lgt__pulse.is-pop{animation:fx-lgt-pulse 0.65s cubic-bezier(0.2,0.8,0.3,1)}
@keyframes fx-lgt-pulse{0%{opacity:0.9;transform:scale(0.86)}100%{opacity:0;transform:scale(2.1)}}
@media (prefers-reduced-motion:reduce){.fx-lgt__orb,.fx-lgt__track,.fx-lgt__thumb,.fx-lgt__thumb-ring,.fx-lgt__pulse{transition:none !important}.fx-lgt__pulse.is-pop{animation:none}}
`;

function setup(root) {
  const sw = root.querySelector('[data-switch]');
  const thumb = root.querySelector('[data-thumb]');
  const pulse = root.querySelector('[data-pulse]');
  const read = root.querySelector('[data-read]');
  const title = root.querySelector('[data-title]');
  const sub = root.querySelector('[data-sub]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let on = false;
  let pos = 0;
  let vel = 0;
  let raf = 0;
  let travel = 0;
  let mounted = false;

  function measure() {
    const rect = sw.getBoundingClientRect();
    const thumbW = thumb.offsetWidth || 78;
    travel = Math.max(0, rect.width - 18 - thumbW);
    paint();
  }

  function paint() {
    if (reduce) {
      thumb.style.transform = 'translate3d(' + (on ? travel : 0).toFixed(1) + 'px,0,0)';
      return;
    }
    const stretch = 1 + Math.min(0.2, Math.abs(vel) * 0.012);
    const squash = 1 / Math.sqrt(stretch);
    thumb.style.transform = 'translate3d(' + pos.toFixed(1) + 'px,0,0) scale(' + stretch.toFixed(3) + ',' + squash.toFixed(3) + ')';
  }

  function loop() {
    raf = 0;
    const target = on ? travel : 0;
    const diff = target - pos;
    if (reduce) {
      pos = target;
      paint();
      return;
    }
    vel = (vel + diff * 0.18) * 0.76;
    pos += vel;
    paint();
    if (Math.abs(diff) < 0.35 && Math.abs(vel) < 0.35) {
      pos = target;
      vel = 0;
      paint();
      return;
    }
    raf = window.requestAnimationFrame(loop);
  }

  function toggle(event) {
    on = !on;
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    root.classList.toggle('is-on', on);
    read.textContent = on ? '1.42× · FROSTED' : '1.00× · CLEAR';
    title.textContent = on ? 'Frosted lens' : 'Clear glass';
    sub.textContent = on ? 'Refraction engaged · chroma lifted' : 'Tap to engage the frosted lens';
    pulse.classList.remove('is-pop');
    void pulse.offsetWidth;
    pulse.classList.add('is-pop');
    if (event && event.clientX) {
      const rect = sw.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      pulse.style.left = (12 + x * (rect.width - 24)) + 'px';
    } else {
      pulse.style.left = (on ? travel + 48 : 48) + 'px';
    }
    if (reduce) {
      pos = on ? travel : 0;
      paint();
    } else if (!raf) {
      raf = window.requestAnimationFrame(loop);
    }
  }

  function onMove(event) {
    const rect = sw.getBoundingClientRect();
    const mx = ((event.clientX - rect.left) / rect.width) * 100;
    const my = ((event.clientY - rect.top) / rect.height) * 100;
    sw.style.setProperty('--mx', Math.max(0, Math.min(100, mx)).toFixed(1) + '%');
    sw.style.setProperty('--my', Math.max(0, Math.min(100, my)).toFixed(1) + '%');
  }
  function onLeave() {
    sw.style.setProperty('--mx', '28%');
    sw.style.setProperty('--my', '22%');
  }

  let ro = null;
  sw.addEventListener('click', toggle);
  sw.addEventListener('pointermove', onMove);
  sw.addEventListener('pointerleave', onLeave);
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(measure);
    ro.observe(sw);
  } else {
    window.addEventListener('resize', measure);
  }
  mounted = true;
  measure();

  return () => {
    mounted = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    sw.removeEventListener('click', toggle);
    sw.removeEventListener('pointermove', onMove);
    sw.removeEventListener('pointerleave', onLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-lgt',
  componentName: 'LiquidGlassToggle'
});

export const mount = component.mount;
export const code = component.code;
export default component;

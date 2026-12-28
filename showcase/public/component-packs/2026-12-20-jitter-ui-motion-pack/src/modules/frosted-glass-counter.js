import { define } from '../_kit.js';

/* 20 — Frosted glass counter
   A glass badge holding a five-column rolling odometer. Clicking the badge or
   Roll adds 1,284 with per-column spring delays; Reset returns to 12,840. */

export const meta = {
  slug: 'frosted-glass-counter',
  name: 'Frosted glass counter',
  group: 'Counters, Vault & Loaders',
  blurb: 'A frosted glass badge with a real multi-digit rolling odometer. Each digit column eases to its next stop with a slight stagger, while the glass specular tracks your pointer.',
  hint: 'click the glass badge or Roll +1,284 · Reset returns to 12,840'
};

const html = `
<div class="fx-fgc__inner" data-root>
  <div class="fx-fgc__wall" aria-hidden="true">
    <span class="fx-fgc__orb fx-fgc__orb--a"></span>
    <span class="fx-fgc__orb fx-fgc__orb--b"></span>
    <span class="fx-fgc__orb fx-fgc__orb--c"></span>
    <span class="fx-fgc__grid"></span>
  </div>
  <div class="fx-fgc__top">
    <span class="fx-fgc__tag"><i aria-hidden="true"></i>FROSTED COUNTER</span>
    <span class="fx-fgc__read" data-read>12,840 WORKSPACES</span>
  </div>

  <div class="fx-fgc__center">
    <span class="fx-fgc__kicker">ACTIVE WORKSPACES</span>
    <button class="fx-fgc__badge" type="button" data-badge aria-label="Roll the counter up by 1,284">
      <span class="fx-fgc__edge" aria-hidden="true"></span>
      <span class="fx-fgc__glare" aria-hidden="true"></span>
      <span class="fx-fgc__digits" data-digits aria-hidden="true"></span>
      <span class="fx-fgc__sr" data-sr aria-live="polite">12,840</span>
      <span class="fx-fgc__bump" data-bump aria-hidden="true">+1,284</span>
      <span class="fx-fgc__badge-shine" aria-hidden="true"></span>
    </button>
    <span class="fx-fgc__caption">Workspaces active this week <i aria-hidden="true"></i> <b data-trend>+8.4%</b></span>

    <div class="fx-fgc__actions">
      <button class="fx-fgc__btn fx-fgc__btn--add" type="button" data-add>
        <span class="fx-fgc__btn-icon" aria-hidden="true">+</span>
        Roll +1,284
      </button>
      <button class="fx-fgc__btn" type="button" data-reset>
        <span class="fx-fgc__btn-icon fx-fgc__btn-icon--reset" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3.2 3.4v2.8h2.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        Reset
      </button>
    </div>
  </div>

  <p class="fx-fgc__hint">CLICK THE GLASS BADGE OR ROLL +1,284 · DIGITS ROLL WITH SPRING STAGGER</p>
</div>
`;

const css = `
.fx-fgc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0B0E17;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-fgc,.fx-fgc *,.fx-fgc *::before,.fx-fgc *::after{box-sizing:border-box}
.fx-fgc__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-fgc__wall{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.fx-fgc__orb{position:absolute;border-radius:50%;filter:blur(24px);opacity:.72}
.fx-fgc__orb--a{width:44%;aspect-ratio:1;left:8%;top:12%;background:radial-gradient(circle at 36% 32%,#B8FFF0,#2C8DDB 48%,transparent 72%)}
.fx-fgc__orb--b{width:42%;aspect-ratio:1;right:5%;bottom:6%;background:radial-gradient(circle at 56% 44%,#FFB3C9,#8D63FF 52%,transparent 74%)}
.fx-fgc__orb--c{width:28%;aspect-ratio:1;left:46%;top:42%;background:radial-gradient(circle at 50% 50%,#FFE7A8,#FF8B73 56%,transparent 76%);opacity:.55}
.fx-fgc__grid{position:absolute;inset:0;opacity:.35;
  background-image:linear-gradient(rgba(246,248,253,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(246,248,253,.05) 1px,transparent 1px);
  background-size:30px 30px;mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 80%)}
.fx-fgc__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:5;pointer-events:none}
.fx-fgc__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.15);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px;backdrop-filter:blur(12px)}
.fx-fgc__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-fgc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6;font-variant-numeric:tabular-nums}

.fx-fgc__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:12px}
.fx-fgc__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#BED0E8}

.fx-fgc__badge{position:relative;display:flex;align-items:center;justify-content:center;appearance:none;cursor:pointer;outline:none;padding:16px 22px 14px;min-width:min(100%,300px);border-radius:26px;
  border:1px solid rgba(255,255,255,.32);
  background:linear-gradient(135deg,rgba(255,255,255,.2),rgba(255,255,255,.06) 46%,rgba(126,242,198,.09) 100%);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.42),inset 0 -2px 6px rgba(0,0,0,.32),0 22px 44px rgba(0,0,0,.42),0 0 34px rgba(126,242,198,.1);
  backdrop-filter:blur(24px) saturate(170%);-webkit-backdrop-filter:blur(24px) saturate(170%);
  transition:transform .42s cubic-bezier(.2,1.42,.4,1),box-shadow .38s,border-color .3s}
.fx-fgc__badge:hover{transform:translateY(-3px) scale(1.012);border-color:rgba(255,255,255,.52);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.52),inset 0 -2px 6px rgba(0,0,0,.28),0 28px 52px rgba(0,0,0,.48),0 0 42px rgba(126,242,198,.22)}
.fx-fgc__badge:active{transform:translateY(-1px) scale(.985);transition-duration:.09s}
.fx-fgc__badge:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-fgc__edge{position:absolute;inset:3px;border-radius:20px;border:1px solid rgba(255,255,255,.14);pointer-events:none}
.fx-fgc__glare{position:absolute;inset:0;border-radius:inherit;pointer-events:none;mix-blend-mode:screen;opacity:.92;
  background:radial-gradient(180px circle at var(--mx,26%) var(--my,18%),rgba(255,255,255,.65),rgba(255,255,255,.12) 32%,transparent 62%)}
.fx-fgc__digits{position:relative;z-index:2;display:flex;align-items:center;justify-content:center;gap:2px;height:48px;overflow:hidden}
.fx-fgc__col{position:relative;height:48px;width:25px;overflow:hidden;
  -webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 14%,#000 86%,transparent 100%);
  mask-image:linear-gradient(to bottom,transparent 0%,#000 14%,#000 86%,transparent 100%)}
.fx-fgc__reel{position:absolute;left:0;top:0;width:100%;display:flex;flex-direction:column;will-change:transform;
  transition:transform .92s cubic-bezier(.18,1.16,.28,1)}
.fx-fgc__reel i{display:block;height:48px;line-height:48px;text-align:center;font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:40px;font-weight:700;letter-spacing:-.06em;color:#F6F8FD;font-variant-numeric:tabular-nums;text-shadow:0 3px 14px rgba(126,242,198,.18)}
.fx-fgc__comma{height:48px;line-height:44px;font-family:'Commit Mono',ui-monospace,monospace;font-size:34px;font-weight:700;color:#7EF2C6;margin:0 1px}
.fx-fgc__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.fx-fgc__bump{position:absolute;right:13px;top:7px;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.04em;color:#7EF2C6;opacity:0;pointer-events:none;text-shadow:0 0 10px rgba(126,242,198,.7)}
.fx-fgc__bump.is-pop{animation:fx-fgc-bump .95s cubic-bezier(.2,.8,.3,1)}
.fx-fgc__badge-shine{position:absolute;left:7%;right:7%;bottom:5px;height:1px;border-radius:99px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.48),transparent);opacity:.6;pointer-events:none}
.fx-fgc__caption{display:inline-flex;align-items:center;gap:7px;font-size:10.5px;letter-spacing:-.005em;color:#A6B2C9}
.fx-fgc__caption i{width:3px;height:3px;border-radius:50%;background:#7EF2C6}
.fx-fgc__caption b{font-weight:500;color:#7EF2C6;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px}

.fx-fgc__actions{display:flex;align-items:center;gap:7px;margin-top:4px}
.fx-fgc__btn{display:inline-flex;align-items:center;gap:6px;appearance:none;cursor:pointer;outline:none;padding:9px 13px;border-radius:999px;
  border:1px solid rgba(246,248,253,.2);background:rgba(246,248,253,.075);color:#D6E0F2;font:500 11px 'Switzer',system-ui,sans-serif;letter-spacing:-.005em;
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 8px 16px rgba(0,0,0,.22);
  transition:transform .34s cubic-bezier(.2,1.55,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-fgc__btn:hover{transform:translateY(-2px);background:rgba(126,242,198,.15);border-color:rgba(126,242,198,.5);color:#F6F8FD}
.fx-fgc__btn:active{transform:scale(.94)}
.fx-fgc__btn:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-fgc__btn--add{color:#06131B;border-color:rgba(255,255,255,.48);background:radial-gradient(circle at 20% 14%,#D9FFF3,#7EF2C6 40%,#5BCFEF 84%,#4B8BD8 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.65),0 8px 16px rgba(0,0,0,.22),0 0 18px rgba(126,242,198,.18);font-weight:600}
.fx-fgc__btn--add:hover{color:#06131B;background:radial-gradient(circle at 20% 14%,#E6FFF8,#8AF5CF 40%,#6BD8F5 84%,#5596E2 100%);border-color:rgba(255,255,255,.66);box-shadow:inset 0 1px 0 rgba(255,255,255,.75),0 12px 22px rgba(0,0,0,.26),0 0 24px rgba(126,242,198,.3)}
.fx-fgc__btn-icon{display:grid;place-items:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:13px;line-height:1}
.fx-fgc__btn-icon--reset{transition:transform .45s cubic-bezier(.2,1.6,.4,1)}
.fx-fgc__btn:hover .fx-fgc__btn-icon--reset{transform:rotate(-150deg)}
.fx-fgc__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.38)}
@keyframes fx-fgc-bump{0%{opacity:0;transform:translateY(6px) scale(.85)}24%{opacity:1}100%{opacity:0;transform:translateY(-18px) scale(1.06)}}
@container (max-width:420px){
  .fx-fgc__inner{padding:44px 13px 18px}
  .fx-fgc__badge{min-width:min(100%,270px);padding:14px 16px 12px;border-radius:22px}
  .fx-fgc__digits,.fx-fgc__col{height:42px}
  .fx-fgc__col{width:22px}
  .fx-fgc__reel i{height:42px;line-height:42px;font-size:35px}
  .fx-fgc__comma{height:42px;line-height:39px;font-size:30px}
  .fx-fgc__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-fgc__badge,.fx-fgc__reel,.fx-fgc__btn,.fx-fgc__btn-icon--reset{transition:none !important}
  .fx-fgc__bump.is-pop{animation:none}
}
`;

const twHtml = `
<div class="fx-fgc__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-fgc__wall pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <span class="fx-fgc__orb fx-fgc__orb--a absolute left-[8%] top-[12%] aspect-square w-[44%] rounded-full bg-[radial-gradient(circle_at_36%_32%,#B8FFF0,#2C8DDB_48%,transparent_72%)] opacity-70 blur-3xl"></span>
    <span class="fx-fgc__orb fx-fgc__orb--b absolute bottom-[6%] right-[5%] aspect-square w-[42%] rounded-full bg-[radial-gradient(circle_at_56%_44%,#FFB3C9,#8D63FF_52%,transparent_74%)] opacity-70 blur-3xl"></span>
  </div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[5] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC] backdrop-blur-xl"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>FROSTED COUNTER</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>12,840 WORKSPACES</span>
  </div>

  <div class="relative z-[3] flex flex-col items-center gap-3">
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.16em] text-[#BED0E8]">ACTIVE WORKSPACES</span>
    <button class="fx-fgc__badge relative flex min-w-[min(100%,300px)] cursor-pointer appearance-none items-center justify-center rounded-[26px] border border-white/30 bg-[linear-gradient(135deg,rgba(255,255,255,0.2),rgba(255,255,255,0.06)_46%,rgba(126,242,198,0.09)_100%)] px-[22px] pb-3.5 pt-4 outline-none backdrop-blur-2xl" type="button" data-badge aria-label="Roll the counter up by 1,284">
      <span class="fx-fgc__edge pointer-events-none absolute inset-[3px] rounded-[20px] border border-white/15" aria-hidden="true"></span>
      <span class="fx-fgc__glare pointer-events-none absolute inset-0 rounded-[26px] mix-blend-screen" aria-hidden="true"></span>
      <span class="fx-fgc__digits relative z-[2] flex h-12 items-center justify-center gap-0.5 overflow-hidden" data-digits aria-hidden="true"></span>
      <span class="fx-fgc__sr sr-only" data-sr aria-live="polite">12,840</span>
      <span class="fx-fgc__bump pointer-events-none absolute right-[13px] top-[7px] z-[4] font-[Commit_Mono,ui-monospace,monospace] text-[9px] tracking-[0.04em] text-[#7EF2C6] opacity-0" data-bump aria-hidden="true">+1,284</span>
      <span class="pointer-events-none absolute bottom-[5px] left-[7%] right-[7%] h-px rounded-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.48),transparent)] opacity-60" aria-hidden="true"></span>
    </button>
    <span class="inline-flex items-center gap-[7px] text-[10.5px] text-[#A6B2C9]">Workspaces active this week <i class="size-[3px] rounded-full bg-[#7EF2C6]" aria-hidden="true"></i> <b class="font-[Commit_Mono,ui-monospace,monospace] text-[9px] font-medium text-[#7EF2C6]" data-trend>+8.4%</b></span>

    <div class="mt-1 flex items-center gap-[7px]">
      <button class="fx-fgc__btn fx-fgc__btn--add inline-flex cursor-pointer appearance-none items-center gap-1.5 rounded-full border border-white/50 bg-[radial-gradient(circle_at_20%_14%,#D9FFF3,#7EF2C6_40%,#5BCFEF_84%,#4B8BD8_100%)] px-[13px] py-[9px] text-[11px] font-semibold text-[#06131B] outline-none" type="button" data-add><span class="grid place-items-center font-[Commit_Mono,ui-monospace,monospace] text-[13px] leading-none" aria-hidden="true">+</span>Roll +1,284</button>
      <button class="fx-fgc__btn inline-flex cursor-pointer appearance-none items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.075] px-[13px] py-[9px] text-[11px] font-medium text-[#D6E0F2] outline-none backdrop-blur-xl" type="button" data-reset><span class="grid place-items-center" aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12" fill="none"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3.2 3.4v2.8h2.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Reset</button>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">CLICK THE GLASS BADGE OR ROLL +1,284 · DIGITS ROLL WITH SPRING STAGGER</p>
</div>
`;

const twCss = `
.fx-fgc__orb{filter:blur(24px)}
.fx-fgc__badge{box-shadow:inset 0 2px 0 rgba(255,255,255,0.42),inset 0 -2px 6px rgba(0,0,0,0.32),0 22px 44px rgba(0,0,0,0.42),0 0 34px rgba(126,242,198,0.1);backdrop-filter:blur(24px) saturate(170%);transition:transform 0.42s cubic-bezier(0.2,1.42,0.4,1),box-shadow 0.38s,border-color 0.3s}
.fx-fgc__badge:hover{transform:translateY(-3px) scale(1.012);border-color:rgba(255,255,255,0.52);box-shadow:inset 0 2px 0 rgba(255,255,255,0.52),inset 0 -2px 6px rgba(0,0,0,0.28),0 28px 52px rgba(0,0,0,0.48),0 0 42px rgba(126,242,198,0.22)}
.fx-fgc__badge:active{transform:translateY(-1px) scale(0.985);transition-duration:0.09s}
.fx-fgc__badge:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-fgc__glare{background:radial-gradient(180px circle at var(--mx,26%) var(--my,18%),rgba(255,255,255,0.65),rgba(255,255,255,0.12) 32%,transparent 62%)}
.fx-fgc__col{position:relative;height:48px;width:25px;overflow:hidden;-webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 14%,#000 86%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0%,#000 14%,#000 86%,transparent 100%)}
.fx-fgc__reel{position:absolute;left:0;top:0;width:100%;display:flex;flex-direction:column;will-change:transform;transition:transform 0.92s cubic-bezier(0.18,1.16,0.28,1)}
.fx-fgc__reel i{display:block;height:48px;line-height:48px;text-align:center;font-style:normal;font-family:Commit Mono,ui-monospace,monospace;font-size:40px;font-weight:700;letter-spacing:-0.06em;color:#F6F8FD}
.fx-fgc__comma{height:48px;line-height:44px;font-family:Commit Mono,ui-monospace,monospace;font-size:34px;font-weight:700;color:#7EF2C6;margin:0 1px}
.fx-fgc__bump.is-pop{animation:fx-fgc-bump 0.95s cubic-bezier(0.2,0.8,0.3,1)}
@keyframes fx-fgc-bump{0%{opacity:0;transform:translateY(6px) scale(0.85)}24%{opacity:1}100%{opacity:0;transform:translateY(-18px) scale(1.06)}}
.fx-fgc__btn{box-shadow:inset 0 1px 0 rgba(255,255,255,0.14),0 8px 16px rgba(0,0,0,0.22);transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1),background 0.25s,border-color 0.25s,color 0.25s,box-shadow 0.3s}
.fx-fgc__btn:hover{transform:translateY(-2px);background:rgba(126,242,198,0.15);border-color:rgba(126,242,198,0.5);color:#F6F8FD}
.fx-fgc__btn:active{transform:scale(0.94)}
.fx-fgc__btn:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-fgc__btn--add{box-shadow:inset 0 1px 0 rgba(255,255,255,0.65),0 8px 16px rgba(0,0,0,0.22),0 0 18px rgba(126,242,198,0.18)}
.fx-fgc__btn--add:hover{color:#06131B;background:radial-gradient(circle at 20% 14%,#E6FFF8,#8AF5CF 40%,#6BD8F5 84%,#5596E2 100%);border-color:rgba(255,255,255,0.66)}
@media (prefers-reduced-motion:reduce){.fx-fgc__badge,.fx-fgc__reel,.fx-fgc__btn{transition:none !important}.fx-fgc__bump.is-pop{animation:none}}
`;

function setup(root) {
  const digitsHost = root.querySelector('[data-digits]');
  const sr = root.querySelector('[data-sr]');
  const read = root.querySelector('[data-read]');
  const bump = root.querySelector('[data-bump]');
  const badge = root.querySelector('[data-badge]');
  const addBtn = root.querySelector('[data-add]');
  const resetBtn = root.querySelector('[data-reset]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const START = 12840;
  const STEP = 1284;
  const CYCLES = 12;
  const DIGIT_H = 48;
  let value = START;
  const columns = [];
  const positions = [];

  function build() {
    digitsHost.innerHTML = '';
    columns.length = 0;
    positions.length = 0;
    const str = String(value).padStart(5, '0');
    for (let i = 0; i < str.length; i += 1) {
      if (i === 2) {
        const comma = document.createElement('span');
        comma.className = 'fx-fgc__comma';
        comma.textContent = ',';
        digitsHost.appendChild(comma);
      }
      const col = document.createElement('span');
      col.className = 'fx-fgc__col';
      const reel = document.createElement('span');
      reel.className = 'fx-fgc__reel';
      reel.style.transitionDelay = (i * 28) + 'ms';
      for (let c = 0; c < CYCLES; c += 1) {
        for (let d = 0; d < 10; d += 1) {
          const cell = document.createElement('i');
          cell.textContent = String(d);
          reel.appendChild(cell);
        }
      }
      col.appendChild(reel);
      digitsHost.appendChild(col);
      const initialPos = Number(str[i]);
      positions.push(initialPos);
      reel.style.transform = 'translate3d(0,' + (-initialPos * DIGIT_H) + 'px,0)';
      columns.push(reel);
    }
  }

  function format(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function paint(newValue, animate) {
    value = newValue;
    const str = String(value).padStart(5, '0');
    if (!columns.length) build();
    for (let i = 0; i < 5; i += 1) {
      const digit = Number(str[i]);
      const cur = positions[i];
      let next = cur;
      const mod = ((digit - (cur % 10)) + 10) % 10;
      next = cur + mod;
      if (next === cur && animate) next = cur; // unchanged digit stays put
      positions[i] = next;
      if (animate && !reduce) columns[i].style.transform = 'translate3d(0,' + (-next * DIGIT_H) + 'px,0)';
      else {
        columns[i].style.transition = 'none';
        columns[i].style.transform = 'translate3d(0,' + (-next * DIGIT_H) + 'px,0)';
        void columns[i].offsetWidth;
        columns[i].style.transition = '';
      }
    }
    sr.textContent = format(value);
    read.textContent = format(value) + ' WORKSPACES';
  }

  function bumpUp() {
    const next = (value + STEP) % 100000;
    // rebuild if a column would run out of reel cycles
    const safe = positions.some((p) => p > CYCLES * 10 - 30);
    if (safe) {
      value = next;
      build();
      paint(value, false);
    } else {
      paint(next, true);
    }
    bump.classList.remove('is-pop');
    void bump.offsetWidth;
    if (!reduce) bump.classList.add('is-pop');
  }

  function reset() {
    value = START;
    build();
    paint(START, false);
  }

  function onBadgeMove(event) {
    const rect = badge.getBoundingClientRect();
    badge.style.setProperty('--mx', Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)).toFixed(1) + '%');
    badge.style.setProperty('--my', Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)).toFixed(1) + '%');
  }
  function onBadgeLeave() {
    badge.style.setProperty('--mx', '26%');
    badge.style.setProperty('--my', '18%');
  }

  build();
  paint(START, false);

  badge.addEventListener('click', bumpUp);
  addBtn.addEventListener('click', bumpUp);
  resetBtn.addEventListener('click', reset);
  badge.addEventListener('pointermove', onBadgeMove);
  badge.addEventListener('pointerleave', onBadgeLeave);

  return () => {
    badge.removeEventListener('click', bumpUp);
    addBtn.removeEventListener('click', bumpUp);
    resetBtn.removeEventListener('click', reset);
    badge.removeEventListener('pointermove', onBadgeMove);
    badge.removeEventListener('pointerleave', onBadgeLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fgc',
  componentName: 'FrostedGlassCounter'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 03 — Liquid glass horizontal menu
   A frosted tab bar whose glass indicator slides with elastic overshoot,
   follows arrow keys like a real tablist, and swaps a clean content panel. */

export const meta = {
  slug: 'liquid-glass-menu-horizontal',
  name: 'Liquid glass menu — horizontal',
  group: 'Liquid Glass & Navigation',
  blurb: 'A horizontal glass navigation bar with a refractive sliding indicator that overshoots on a spring, full tablist keyboard support and a blurred text panel that swaps cleanly.',
  hint: 'click a tab or use arrow keys · Home / End jump · elastic indicator'
};

const html = `
<div class="fx-lgm__inner" data-root>
  <div class="fx-lgm__wash" aria-hidden="true"></div>
  <div class="fx-lgm__top">
    <span class="fx-lgm__tag"><i aria-hidden="true"></i>GLASS NAV</span>
    <span class="fx-lgm__read" data-read>01 / 04 · HOME</span>
  </div>

  <div class="fx-lgm__center">
    <div class="fx-lgm__bar" data-bar>
      <div class="fx-lgm__glare" aria-hidden="true"></div>
      <span class="fx-lgm__indicator" data-indicator aria-hidden="true">
        <i class="fx-lgm__indicator-glint"></i>
      </span>
      <div class="fx-lgm__tabs" role="tablist" aria-label="Studio sections">
        <button class="fx-lgm__tab" type="button" role="tab" id="fx-lgm-tab-0" aria-selected="true" aria-controls="fx-lgm-panel" tabindex="0" data-tab="0">
          <span class="fx-lgm__dot" aria-hidden="true"></span>Home
        </button>
        <button class="fx-lgm__tab" type="button" role="tab" id="fx-lgm-tab-1" aria-selected="false" aria-controls="fx-lgm-panel" tabindex="-1" data-tab="1">
          <span class="fx-lgm__dot" aria-hidden="true"></span>Library
        </button>
        <button class="fx-lgm__tab" type="button" role="tab" id="fx-lgm-tab-2" aria-selected="false" aria-controls="fx-lgm-panel" tabindex="-1" data-tab="2">
          <span class="fx-lgm__dot" aria-hidden="true"></span>Studio
        </button>
        <button class="fx-lgm__tab" type="button" role="tab" id="fx-lgm-tab-3" aria-selected="false" aria-controls="fx-lgm-panel" tabindex="-1" data-tab="3">
          <span class="fx-lgm__dot" aria-hidden="true"></span>Pricing
        </button>
      </div>
    </div>

    <div class="fx-lgm__panel" id="fx-lgm-panel" role="tabpanel" aria-labelledby="fx-lgm-tab-0" data-panel>
      <span class="fx-lgm__kicker" data-kicker>START HERE</span>
      <h3 class="fx-lgm__title" data-title>Start at the surface.</h3>
      <p class="fx-lgm__copy" data-copy>A calm launchpad with one clear next step. Motion stays under 240 ms and never gets in front of the tap.</p>
      <div class="fx-lgm__meta">
        <span class="fx-lgm__metric" data-metric>24 ms response</span>
        <span class="fx-lgm__pills" data-pills><i>Ease</i><i>Spring</i><i>Calm</i></span>
      </div>
    </div>
  </div>

  <p class="fx-lgm__hint">CLICK OR ARROW BETWEEN TABS · THE GLASS PILL OVERSHOOTS</p>
</div>
`;

const css = `
.fx-lgm{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0D16;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-lgm,.fx-lgm *,.fx-lgm *::before,.fx-lgm *::after{box-sizing:border-box}
.fx-lgm__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:44px 18px 20px}
.fx-lgm__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 60% at 22% 10%,rgba(103,212,255,.16),transparent 64%),radial-gradient(64% 58% at 82% 82%,rgba(183,164,255,.16),transparent 66%),radial-gradient(56% 42% at 52% 50%,rgba(126,242,198,.08),transparent 72%)}
.fx-lgm__wash::after{content:"";position:absolute;inset:0;opacity:.3;
  background-image:radial-gradient(rgba(246,248,253,.16) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(66% 66% at 50% 48%,#000,transparent 78%)}
.fx-lgm__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:4;pointer-events:none}
.fx-lgm__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-lgm__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-lgm__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6}

.fx-lgm__center{position:relative;z-index:3;width:min(100%,520px);display:flex;flex-direction:column;align-items:center;gap:20px}
.fx-lgm__bar{position:relative;width:100%;padding:7px;border-radius:999px;border:1px solid rgba(246,248,253,.19);
  background:linear-gradient(135deg,rgba(255,255,255,.15),rgba(255,255,255,.045) 46%,rgba(126,242,198,.07));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -1px 0 rgba(255,255,255,.05),0 22px 44px rgba(0,0,0,.42);
  backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%);
  transition:transform .4s cubic-bezier(.2,1.4,.4,1),box-shadow .4s,border-color .35s}
.fx-lgm__bar:hover{transform:translateY(-2px);border-color:rgba(126,242,198,.42);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),0 26px 52px rgba(0,0,0,.48),0 0 28px rgba(126,242,198,.12)}
.fx-lgm__glare{position:absolute;inset:0;border-radius:inherit;pointer-events:none;mix-blend-mode:screen;opacity:.8;
  background:radial-gradient(180px circle at var(--mx,24%) var(--my,20%),rgba(255,255,255,.5),rgba(255,255,255,.1) 32%,transparent 62%)}
.fx-lgm__indicator{position:absolute;left:0;top:7px;bottom:7px;width:0;border-radius:999px;pointer-events:none;z-index:1;overflow:hidden;
  background:linear-gradient(135deg,rgba(126,242,198,.94),rgba(103,212,255,.9) 56%,rgba(183,164,255,.92));
  box-shadow:0 10px 24px rgba(103,212,255,.28),inset 0 1px 0 rgba(255,255,255,.7),0 0 24px rgba(126,242,198,.24)}
.fx-lgm__indicator-glint{position:absolute;left:8%;top:12%;width:44%;height:36%;border-radius:999px;background:linear-gradient(90deg,rgba(255,255,255,.8),transparent);filter:blur(1px)}
.fx-lgm__tabs{position:relative;z-index:2;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px}
.fx-lgm__tab{position:relative;appearance:none;border:0;background:transparent;color:rgba(246,248,253,.6);cursor:pointer;border-radius:999px;
  padding:11px 8px;font:500 12px 'Switzer',system-ui,sans-serif;letter-spacing:-.01em;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:5px;outline:none;
  transition:color .28s,transform .32s cubic-bezier(.2,1.45,.4,1)}
.fx-lgm__dot{width:4px;height:4px;border-radius:50%;background:currentColor;opacity:.55;transition:opacity .25s,transform .3s cubic-bezier(.2,1.5,.4,1)}
.fx-lgm__tab:hover{color:#F6F8FD;transform:translateY(-1px)}
.fx-lgm__tab:hover .fx-lgm__dot{opacity:1;transform:scale(1.4)}
.fx-lgm__tab:active{transform:scale(.96)}
.fx-lgm__tab:focus-visible{box-shadow:0 0 0 2px #67D4FF,0 0 0 5px rgba(103,212,255,.22)}
.fx-lgm__tab[aria-selected="true"]{color:#07131A;font-weight:600}
.fx-lgm__tab[aria-selected="true"] .fx-lgm__dot{opacity:1;background:#07131A;transform:scale(1.15)}

.fx-lgm__panel{width:100%;min-height:166px;border-radius:24px;border:1px solid rgba(246,248,253,.13);padding:22px 24px 20px;
  background:linear-gradient(155deg,rgba(22,29,47,.84),rgba(11,15,27,.9));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 18px 38px rgba(0,0,0,.34);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
  transition:border-color .35s,box-shadow .35s}
.fx-lgm__panel:hover{border-color:rgba(246,248,253,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 22px 44px rgba(0,0,0,.4)}
.fx-lgm__panel.is-swap{animation:fx-lgm-swap .52s cubic-bezier(.2,1.15,.3,1)}
.fx-lgm__kicker{display:inline-flex;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#7EF2C6;margin-bottom:10px}
.fx-lgm__title{margin:0 0 8px;font-size:clamp(21px,4.4cqw,28px);line-height:1.04;letter-spacing:-.04em;font-weight:600;color:#F6F8FD}
.fx-lgm__copy{margin:0;font-size:12.5px;line-height:1.55;color:#9EA8BF;max-width:43ch;min-height:39px}
.fx-lgm__meta{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px}
.fx-lgm__metric{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#67D4FF;border:1px solid rgba(103,212,255,.28);background:rgba(103,212,255,.08);padding:5px 9px;border-radius:999px}
.fx-lgm__pills{display:inline-flex;gap:5px}
.fx-lgm__pills i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.06em;color:#AAB4C9;border:1px solid rgba(246,248,253,.13);padding:4px 8px;border-radius:999px;background:rgba(246,248,253,.04)}
.fx-lgm__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@keyframes fx-lgm-swap{0%{opacity:.35;transform:translateY(10px) scale(.985);filter:blur(5px)}100%{opacity:1;transform:none;filter:blur(0)}}
@container (max-width:420px){
  .fx-lgm__inner{padding:42px 13px 18px}
  .fx-lgm__bar{padding:5px}
  .fx-lgm__tab{padding:10px 4px;font-size:11px;gap:3px}
  .fx-lgm__dot{display:none}
  .fx-lgm__panel{padding:18px 17px 16px;min-height:174px}
  .fx-lgm__copy{font-size:11.5px}
  .fx-lgm__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-lgm__bar,.fx-lgm__tab,.fx-lgm__dot,.fx-lgm__panel{transition:none !important}
  .fx-lgm__panel.is-swap{animation:none}
}
`;

const twHtml = `
<div class="fx-lgm__inner absolute inset-0 flex items-center justify-center px-4 pb-5 pt-11" data-root>
  <div class="fx-lgm__wash pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_22%_10%,rgba(103,212,255,0.16),transparent_64%),radial-gradient(64%_58%_at_82%_82%,rgba(183,164,255,0.16),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[4] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>GLASS NAV</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>01 / 04 · HOME</span>
  </div>

  <div class="relative z-[3] flex w-[min(100%,520px)] flex-col items-center gap-5">
    <div class="fx-lgm__bar relative w-full rounded-full border border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0.045)_46%,rgba(126,242,198,0.07))] p-[7px] shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_22px_44px_rgba(0,0,0,0.42)] backdrop-blur-xl" data-bar>
      <div class="fx-lgm__glare pointer-events-none absolute inset-0 rounded-full mix-blend-screen" aria-hidden="true"></div>
      <span class="fx-lgm__indicator pointer-events-none absolute bottom-[7px] left-0 top-[7px] z-[1] overflow-hidden rounded-full bg-[linear-gradient(135deg,rgba(126,242,198,0.94),rgba(103,212,255,0.9)_56%,rgba(183,164,255,0.92))] shadow-[0_10px_24px_rgba(103,212,255,0.28)]" data-indicator aria-hidden="true">
        <i class="absolute left-[8%] top-[12%] h-[36%] w-[44%] rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.8),transparent)] blur-[1px]"></i>
      </span>
      <div class="relative z-[2] grid grid-cols-4 gap-0.5" role="tablist" aria-label="Studio sections">
        <button class="fx-lgm__tab inline-flex cursor-pointer appearance-none items-center justify-center gap-1.5 rounded-full border-0 bg-transparent px-2 py-[11px] text-xs font-medium text-white/60 outline-none" type="button" role="tab" aria-selected="true" tabindex="0" data-tab="0"><span class="fx-lgm__dot size-1 rounded-full bg-current opacity-55" aria-hidden="true"></span>Home</button>
        <button class="fx-lgm__tab inline-flex cursor-pointer appearance-none items-center justify-center gap-1.5 rounded-full border-0 bg-transparent px-2 py-[11px] text-xs font-medium text-white/60 outline-none" type="button" role="tab" aria-selected="false" tabindex="-1" data-tab="1"><span class="fx-lgm__dot size-1 rounded-full bg-current opacity-55" aria-hidden="true"></span>Library</button>
        <button class="fx-lgm__tab inline-flex cursor-pointer appearance-none items-center justify-center gap-1.5 rounded-full border-0 bg-transparent px-2 py-[11px] text-xs font-medium text-white/60 outline-none" type="button" role="tab" aria-selected="false" tabindex="-1" data-tab="2"><span class="fx-lgm__dot size-1 rounded-full bg-current opacity-55" aria-hidden="true"></span>Studio</button>
        <button class="fx-lgm__tab inline-flex cursor-pointer appearance-none items-center justify-center gap-1.5 rounded-full border-0 bg-transparent px-2 py-[11px] text-xs font-medium text-white/60 outline-none" type="button" role="tab" aria-selected="false" tabindex="-1" data-tab="3"><span class="fx-lgm__dot size-1 rounded-full bg-current opacity-55" aria-hidden="true"></span>Pricing</button>
      </div>
    </div>

    <div class="fx-lgm__panel min-h-[166px] w-full rounded-3xl border border-white/15 bg-[linear-gradient(155deg,rgba(22,29,47,0.84),rgba(11,15,27,0.9))] px-6 pb-5 pt-[22px] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_38px_rgba(0,0,0,0.34)] backdrop-blur-xl" data-panel>
      <span class="mb-2.5 inline-flex font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.15em] text-[#7EF2C6]" data-kicker>START HERE</span>
      <h3 class="mb-2 mt-0 text-[clamp(21px,4.4cqw,28px)] font-semibold leading-none tracking-[-0.04em] text-[#F6F8FD]" data-title>Start at the surface.</h3>
      <p class="m-0 max-w-[43ch] text-[12.5px] leading-relaxed text-[#9EA8BF]" data-copy>A calm launchpad with one clear next step. Motion stays under 240 ms and never gets in front of the tap.</p>
      <div class="mt-4 flex flex-wrap items-center gap-2.5">
        <span class="rounded-full border border-[#67D4FF]/30 bg-[#67D4FF]/10 px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em] text-[#67D4FF]" data-metric>24 ms response</span>
        <span class="inline-flex gap-1.5" data-pills><i class="rounded-full border border-white/15 bg-white/5 px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] not-italic text-[#AAB4C9]">Ease</i><i class="rounded-full border border-white/15 bg-white/5 px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] not-italic text-[#AAB4C9]">Spring</i><i class="rounded-full border border-white/15 bg-white/5 px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] not-italic text-[#AAB4C9]">Calm</i></span>
      </div>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">CLICK OR ARROW BETWEEN TABS · THE GLASS PILL OVERSHOOTS</p>
</div>
`;

const twCss = `
.fx-lgm__bar{backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%);transition:transform 0.4s cubic-bezier(0.2,1.4,0.4,1),box-shadow 0.4s,border-color 0.35s}
.fx-lgm__bar:hover{transform:translateY(-2px);border-color:rgba(126,242,198,0.42);box-shadow:inset 0 1px 0 rgba(255,255,255,0.36),0 26px 52px rgba(0,0,0,0.48),0 0 28px rgba(126,242,198,0.12)}
.fx-lgm__glare{background:radial-gradient(180px circle at var(--mx,24%) var(--my,20%),rgba(255,255,255,0.5),rgba(255,255,255,0.1) 32%,transparent 62%)}
.fx-lgm__indicator{box-shadow:0 10px 24px rgba(103,212,255,0.28),inset 0 1px 0 rgba(255,255,255,0.7),0 0 24px rgba(126,242,198,0.24)}
.fx-lgm__tab{transition:color 0.28s,transform 0.32s cubic-bezier(0.2,1.45,0.4,1),box-shadow 0.25s}
.fx-lgm__dot{transition:opacity 0.25s,transform 0.3s cubic-bezier(0.2,1.5,0.4,1)}
.fx-lgm__tab:hover{color:#F6F8FD;transform:translateY(-1px)}
.fx-lgm__tab:hover .fx-lgm__dot{opacity:1;transform:scale(1.4)}
.fx-lgm__tab:active{transform:scale(0.96)}
.fx-lgm__tab:focus-visible{box-shadow:0 0 0 2px #67D4FF,0 0 0 5px rgba(103,212,255,0.22)}
.fx-lgm__tab[aria-selected="true"]{color:#07131A;font-weight:600}
.fx-lgm__tab[aria-selected="true"] .fx-lgm__dot{opacity:1;background:#07131A;transform:scale(1.15)}
.fx-lgm__panel{transition:border-color 0.35s,box-shadow 0.35s}
.fx-lgm__panel:hover{border-color:rgba(246,248,253,0.24);box-shadow:inset 0 1px 0 rgba(255,255,255,0.16),0 22px 44px rgba(0,0,0,0.4)}
.fx-lgm__panel.is-swap{animation:fx-lgm-swap 0.52s cubic-bezier(0.2,1.15,0.3,1)}
@keyframes fx-lgm-swap{0%{opacity:0.35;transform:translateY(10px) scale(0.985);filter:blur(5px)}100%{opacity:1;transform:none;filter:blur(0)}}
@media (prefers-reduced-motion:reduce){.fx-lgm__bar,.fx-lgm__tab,.fx-lgm__dot,.fx-lgm__panel{transition:none !important}.fx-lgm__panel.is-swap{animation:none}}
`;

function setup(root) {
  const bar = root.querySelector('[data-bar]');
  const indicator = root.querySelector('[data-indicator]');
  const tabs = Array.from(root.querySelectorAll('[data-tab]'));
  const panel = root.querySelector('[data-panel]');
  const read = root.querySelector('[data-read]');
  const kicker = root.querySelector('[data-kicker]');
  const title = root.querySelector('[data-title]');
  const copy = root.querySelector('[data-copy]');
  const metric = root.querySelector('[data-metric]');
  const pills = root.querySelector('[data-pills]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const sections = [
    { name: 'HOME', kicker: 'START HERE', title: 'Start at the surface.', copy: 'A calm launchpad with one clear next step. Motion stays under 240 ms and never gets in front of the tap.', metric: '24 ms response', pills: ['Ease', 'Spring', 'Calm'] },
    { name: 'LIBRARY', kicker: 'SAVED PIECES', title: 'Everything within reach.', copy: 'A living shelf of saved components. The active glass pill glides between rooms with a soft overshoot, never a hard cut.', metric: '128 saved', pills: ['Grid', 'Search', 'Recent'] },
    { name: 'STUDIO', kicker: 'MAKE ROOM', title: 'Make the canvas breathe.', copy: 'Motion studies, curve previews and prototypes in one quiet workspace built for honest review and fast handoff.', metric: '4 live boards', pills: ['Curves', 'Timing', 'Review'] },
    { name: 'PRICING', kicker: 'ONE PLAN', title: 'Simple, one studio plan.', copy: 'One tier, unlimited components and every source stack included. No seat maths and no surprise renewal bump.', metric: '$18 / month', pills: ['Unlimited', 'Files', 'Updates'] }
  ];

  let active = 0;
  let x = 0;
  let targetX = 0;
  let vx = 0;
  let w = 0;
  let targetW = 0;
  let vw = 0;
  let raf = 0;
  let measured = false;

  function measureTarget() {
    const tab = tabs[active];
    if (!tab) return;
    targetX = tab.offsetLeft;
    targetW = tab.offsetWidth;
    if (!measured || reduce) {
      x = targetX;
      w = targetW;
      measured = true;
      paint();
    }
  }

  function paint() {
    indicator.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
    indicator.style.width = Math.max(0, w).toFixed(2) + 'px';
  }

  function loop() {
    raf = 0;
    if (reduce) {
      x = targetX;
      w = targetW;
      vx = 0;
      vw = 0;
      paint();
      return;
    }
    const dx = targetX - x;
    const dw = targetW - w;
    vx = (vx + dx * 0.17) * 0.74;
    vw = (vw + dw * 0.2) * 0.7;
    x += vx;
    w += vw;
    paint();
    if (Math.abs(dx) < 0.35 && Math.abs(vx) < 0.35 && Math.abs(dw) < 0.35 && Math.abs(vw) < 0.35) {
      x = targetX;
      w = targetW;
      vx = 0;
      vw = 0;
      paint();
      return;
    }
    raf = window.requestAnimationFrame(loop);
  }

  function animate() {
    if (reduce) {
      x = targetX;
      w = targetW;
      paint();
      return;
    }
    if (!raf) raf = window.requestAnimationFrame(loop);
  }

  function paintPanel() {
    const data = sections[active];
    read.textContent = '0' + (active + 1) + ' / 04 · ' + data.name;
    kicker.textContent = data.kicker;
    title.textContent = data.title;
    copy.textContent = data.copy;
    metric.textContent = data.metric;
    pills.innerHTML = data.pills.map((item) => '<i>' + item + '</i>').join('');
    panel.setAttribute('aria-labelledby', 'fx-lgm-tab-' + active);
    panel.classList.remove('is-swap');
    void panel.offsetWidth;
    if (!reduce) panel.classList.add('is-swap');
  }

  function select(index, focus) {
    const next = (index + tabs.length) % tabs.length;
    active = next;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === active ? 'true' : 'false');
      tab.setAttribute('tabindex', i === active ? '0' : '-1');
    });
    measureTarget();
    animate();
    paintPanel();
    if (focus) tabs[active].focus();
  }

  function onTabClick(event) {
    const tab = event.currentTarget;
    select(Number(tab.dataset.tab), false);
  }

  function onTabKey(event) {
    const key = event.key;
    if (key === 'ArrowRight' || key === 'ArrowDown') {
      event.preventDefault();
      select(active + 1, true);
    } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
      event.preventDefault();
      select(active - 1, true);
    } else if (key === 'Home') {
      event.preventDefault();
      select(0, true);
    } else if (key === 'End') {
      event.preventDefault();
      select(tabs.length - 1, true);
    }
  }

  function onMove(event) {
    const rect = bar.getBoundingClientRect();
    bar.style.setProperty('--mx', Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)).toFixed(1) + '%');
    bar.style.setProperty('--my', Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)).toFixed(1) + '%');
  }
  function onLeave() {
    bar.style.setProperty('--mx', '24%');
    bar.style.setProperty('--my', '20%');
  }

  let ro = null;
  let resizeTimer = 0;
  function onResize() {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(measureTarget, 60);
  }
  tabs.forEach((tab) => {
    tab.addEventListener('click', onTabClick);
    tab.addEventListener('keydown', onTabKey);
  });
  bar.addEventListener('pointermove', onMove);
  bar.addEventListener('pointerleave', onLeave);
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(onResize);
    ro.observe(bar);
  }
  window.addEventListener('resize', onResize);

  measureTarget();
  paintPanel();
  window.requestAnimationFrame(() => {
    measureTarget();
    paint();
  });

  return () => {
    window.cancelAnimationFrame(raf);
    window.clearTimeout(resizeTimer);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', onResize);
    tabs.forEach((tab) => {
      tab.removeEventListener('click', onTabClick);
      tab.removeEventListener('keydown', onTabKey);
    });
    bar.removeEventListener('pointermove', onMove);
    bar.removeEventListener('pointerleave', onLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-lgm',
  componentName: 'LiquidGlassMenuHorizontal'
});

export const mount = component.mount;
export const code = component.code;
export default component;

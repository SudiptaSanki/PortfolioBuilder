import { define } from '../_kit.js';

/* 03 — Orbiting sticker badges
   Two counter-rotating orbits carry die-cut stickers around a centre
   disc. Hover stops the carousel so a sticker can be read; clicking one
   stamps it into the centre label. */

export const meta = {
  slug: 'orbiting-sticker-badges',
  name: 'Orbiting sticker badges',
  group: 'Hero & Framing',
  blurb: 'Counter-rotating orbits of die-cut stickers around a centre disc, paused on hover and clickable for a stamped label.',
  hint: 'hover to pause, click a sticker'
};

const star = (() => {
  const points = [];
  const cx = 26;
  const cy = 26;
  for (let i = 0; i < 24; i += 1) {
    const angle = (Math.PI * 2 * i) / 24 - Math.PI / 2;
    const radius = i % 2 === 0 ? 25 : 19;
    points.push((cx + Math.cos(angle) * radius).toFixed(1) + ',' + (cy + Math.sin(angle) * radius).toFixed(1));
  }
  return points.join(' ');
})();

const stickers = [
  { label: '5 NIGHTS', kind: 'burst', tone: 'lime' },
  { label: 'ALL AGES', kind: 'smile', tone: 'magenta' },
  { label: 'LIVE', kind: 'bolt', tone: 'violet' }
];

const inner = [
  { label: 'SOLD OUT', kind: 'pill', tone: 'cream' },
  { label: '18+', kind: 'ring', tone: 'cyan' },
  { label: 'ENCORE', kind: 'star', tone: 'amber' }
];

function stickerHtml(item, radius, ring, index, total) {
  const angle = (360 / total) * index;
  const shape =
    item.kind === 'burst'
      ? `<svg viewBox="0 0 52 52" aria-hidden="true"><polygon points="${star}" fill="#C8FF00"/></svg>`
      : item.kind === 'smile'
        ? `<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="#EC4899"/><circle cx="19" cy="22" r="2.6" fill="#0D1117"/><circle cx="33" cy="22" r="2.6" fill="#0D1117"/><path d="M17 31c5 6 13 6 18 0" fill="none" stroke="#0D1117" stroke-width="2.6" stroke-linecap="round"/></svg>`
        : item.kind === 'bolt'
          ? `<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="#8B6CFF"/><path d="M29 10 15 29h9l-2 13 15-20h-9l1-12Z" fill="#0D1117"/></svg>`
          : item.kind === 'star'
            ? `<svg viewBox="0 0 52 52" aria-hidden="true"><polygon points="${star}" fill="none" stroke="#FFB347" stroke-width="2"/><polygon points="26,12 30,23 42,23 32,30 36,41 26,34 16,41 20,30 10,23 22,23" fill="#FFB347"/></svg>`
            : '';
  const shell = shape
    ? shape
    : `<span class="fx-ob__${item.kind}"></span>`;
  return `
      <div class="fx-ob__slot" data-angle="${angle}" data-ring="${ring}">
        <div class="fx-ob__spin">
          <button class="fx-ob__badge fx-ob__badge--${item.tone} fx-ob__badge--${item.kind}" type="button" data-sticker="${item.label}" aria-label="${item.label} sticker">
            ${shell}
            <span class="fx-ob__label">${item.label}</span>
          </button>
        </div>
      </div>`;
}

const orbitA = stickers.map((s, i) => stickerHtml(s, 118, 'a', i, stickers.length)).join('');
const orbitB = inner.map((s, i) => stickerHtml(s, 74, 'b', i, inner.length)).join('');

const html = `
<div class="fx-ob">
  <span class="fx-ob__halo" aria-hidden="true"></span>
  <div class="fx-ob__orbit fx-ob__orbit--a" aria-hidden="true">
${orbitA}
  </div>
  <div class="fx-ob__orbit fx-ob__orbit--b" aria-hidden="true">
${orbitB}
  </div>
  <div class="fx-ob__core">
    <p class="fx-ob__coreKey" data-core-key>CURATED BY</p>
    <p class="fx-ob__coreNum">05</p>
    <p class="fx-ob__coreName" data-core-name>NIGHTS</p>
    <p class="fx-ob__coreMeta">12–16 DEC · RIVERSIDE</p>
  </div>
  <span class="fx-ob__hint" data-hint>HOVER TO PAUSE</span>
</div>
`;

const css = `
.fx-ob{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.fx-ob *,.fx-ob *::before,.fx-ob *::after{box-sizing:border-box}
.fx-ob__halo{position:absolute;left:50%;top:50%;width:260px;height:260px;margin:-130px 0 0 -130px;
  border-radius:50%;background:radial-gradient(circle,rgba(236,72,153,.16),transparent 66%)}
.fx-ob__orbit{position:absolute;left:50%;top:50%;width:0;height:0;
  animation:fx-ob-spin 34s linear infinite}
.fx-ob__orbit--b{animation-duration:26s;animation-direction:reverse}
.fx-ob__slot{position:absolute;left:0;top:0}
.fx-ob__orbit--a .fx-ob__slot{transform:rotate(var(--a)) translateY(-118px)}
.fx-ob__orbit--b .fx-ob__slot{transform:rotate(var(--a)) translateY(-74px)}
.fx-ob__spin{animation:fx-ob-spin 34s linear infinite reverse}
.fx-ob__orbit--b .fx-ob__spin{animation-duration:26s;animation-direction:normal}
.fx-ob__badge{position:absolute;left:0;top:0;transform:translate(-50%,-50%);appearance:none;border:0;
  background:transparent;padding:0;cursor:pointer;width:46px;height:46px;display:grid;place-items:center;
  transition:scale .25s cubic-bezier(.2,.7,.2,1),filter .25s}
.fx-ob__badge:hover{scale:1.16;filter:drop-shadow(0 0 12px rgba(236,72,153,.55))}
.fx-ob__badge:focus-visible{outline:2px solid #C8FF00;outline-offset:3px;border-radius:50%}
.fx-ob__badge svg{width:100%;height:100%;display:block;filter:drop-shadow(0 3px 8px rgba(0,0,0,.5))}
.fx-ob__label{position:absolute;left:50%;top:100%;margin-top:3px;transform:translateX(-50%) rotate(0deg);
  white-space:nowrap;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;
  color:#8492A2;opacity:0;transition:opacity .2s}
.fx-ob__badge:hover .fx-ob__label,.fx-ob__badge:focus-visible .fx-ob__label{opacity:1;color:#E9EFF6}
.fx-ob__pill{display:block;width:46px;height:22px;border-radius:11px;background:#E9EFF6}
.fx-ob__ring{display:block;width:38px;height:38px;border-radius:50%;border:2px solid #37E6D2;
  box-shadow:inset 0 0 0 4px rgba(55,230,210,.14)}
.fx-ob__badge--pill .fx-ob__label{top:50%;margin-top:0;transform:translate(-50%,-50%);color:#0D1117;
  font-size:6px;letter-spacing:.06em;opacity:1;font-weight:600}
.fx-ob__badge--ring .fx-ob__label{top:50%;margin-top:0;transform:translate(-50%,-50%);color:#37E6D2;
  font-size:9px;letter-spacing:.02em;opacity:1}
.fx-ob:hover .fx-ob__orbit,.fx-ob:hover .fx-ob__spin,
.fx-ob:focus-within .fx-ob__orbit,.fx-ob:focus-within .fx-ob__spin{animation-play-state:paused}
.fx-ob__core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:132px;height:132px;
  border-radius:50%;border:1px solid rgba(233,239,246,.22);background:rgba(13,17,23,.86);
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
  backdrop-filter:blur(3px);z-index:2}
.fx-ob__core::after{content:'';position:absolute;inset:7px;border-radius:50%;
  border:1px dashed rgba(200,255,0,.28);animation:fx-ob-spin 40s linear infinite}
.fx-ob__coreKey{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.2em;color:#5B6878}
.fx-ob__coreNum{margin:2px 0 0;font-size:34px;line-height:1;letter-spacing:-.05em;font-weight:500;color:#C8FF00}
.fx-ob__coreName{margin:1px 0 0;font-size:11px;letter-spacing:.06em;font-weight:500}
.fx-ob__coreMeta{margin:6px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;
  letter-spacing:.12em;color:#8492A2}
.fx-ob__core.is-hit{animation:fx-ob-hit .5s cubic-bezier(.2,.7,.2,1)}
@keyframes fx-ob-hit{0%{transform:translate(-50%,-50%) scale(1)}40%{transform:translate(-50%,-50%) scale(1.07)}100%{transform:translate(-50%,-50%) scale(1)}}
.fx-ob__hint{position:absolute;left:16px;bottom:14px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.18em;color:#5B6878}
@keyframes fx-ob-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){
  .fx-ob__orbit,.fx-ob__spin,.fx-ob__core::after{animation:none}
  .fx-ob__badge{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <span class="pointer-events-none absolute left-1/2 top-1/2 -ml-[130px] -mt-[130px] h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.16),transparent_66%)]" aria-hidden="true"></span>
  <div class="fx-ob__orbit fx-ob__orbit--a absolute left-1/2 top-1/2 h-0 w-0" aria-hidden="true">
${orbitA}
  </div>
  <div class="fx-ob__orbit fx-ob__orbit--b absolute left-1/2 top-1/2 h-0 w-0" aria-hidden="true">
${orbitB}
  </div>
  <div class="absolute left-1/2 top-1/2 z-[2] flex h-[132px] w-[132px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[rgba(233,239,246,0.22)] bg-[rgba(13,17,23,0.86)] text-center backdrop-blur-sm" data-core>
    <p class="m-0 font-mono text-[6.5px] tracking-[0.2em] text-[#5B6878]" data-core-key>CURATED BY</p>
    <p class="m-0 mt-0.5 text-[34px] font-medium leading-none tracking-[-0.05em] text-[#C8FF00]">05</p>
    <p class="m-0 mt-px text-[11px] font-medium tracking-[0.06em]" data-core-name>NIGHTS</p>
    <p class="m-0 mt-1.5 font-mono text-[6px] tracking-[0.12em] text-[#8492A2]">12–16 DEC · RIVERSIDE</p>
  </div>
  <span class="absolute bottom-3.5 left-4 font-mono text-[7px] tracking-[0.18em] text-[#5B6878]">HOVER TO PAUSE</span>
</div>
`;

const twCss = `
.fx-ob__orbit{animation:fx-ob-spin 34s linear infinite}
.fx-ob__orbit--b{animation-duration:26s;animation-direction:reverse}
.fx-ob__orbit--a .fx-ob__slot{transform:rotate(var(--a)) translateY(-118px)}
.fx-ob__orbit--b .fx-ob__slot{transform:rotate(var(--a)) translateY(-74px)}
.fx-ob__spin{animation:fx-ob-spin 34s linear infinite reverse}
.fx-ob__orbit--b .fx-ob__spin{animation-duration:26s;animation-direction:normal}
.fx-ob__badge{position:absolute;left:0;top:0;width:46px;height:46px;transform:translate(-50%,-50%);display:grid;place-items:center;background:transparent;border:0;padding:0;cursor:pointer;transition:scale .25s cubic-bezier(.2,.7,.2,1)}
.fx-ob__badge:hover{scale:1.16;filter:drop-shadow(0 0 12px rgba(236,72,153,0.55))}
.fx-ob__badge:focus-visible{outline:2px solid #C8FF00;outline-offset:3px;border-radius:50%}
.fx-ob__badge svg{width:100%;height:100%;display:block;filter:drop-shadow(0 3px 8px rgba(0,0,0,0.5))}
.fx-ob__label{position:absolute;left:50%;top:100%;margin-top:3px;transform:translateX(-50%);white-space:nowrap;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:#8492A2;opacity:0;transition:opacity .2s}
.fx-ob__badge:hover .fx-ob__label,.fx-ob__badge:focus-visible .fx-ob__label{opacity:1;color:#E9EFF6}
.fx-ob__pill{display:block;width:46px;height:22px;border-radius:11px;background:#E9EFF6}
.fx-ob__ring{display:block;width:38px;height:38px;border-radius:50%;border:2px solid #37E6D2;box-shadow:inset 0 0 0 4px rgba(55,230,210,0.14)}
.fx-ob__badge--pill .fx-ob__label{top:50%;margin-top:0;transform:translate(-50%,-50%);color:#0D1117;font-size:6px;letter-spacing:.06em;opacity:1;font-weight:600}
.fx-ob__badge--ring .fx-ob__label{top:50%;margin-top:0;transform:translate(-50%,-50%);color:#37E6D2;font-size:9px;letter-spacing:.02em;opacity:1}
.fx-ob:hover .fx-ob__orbit,.fx-ob:hover .fx-ob__spin,.fx-ob:focus-within .fx-ob__orbit,.fx-ob:focus-within .fx-ob__spin{animation-play-state:paused}
[data-core]::after{content:'';position:absolute;inset:7px;border-radius:50%;border:1px dashed rgba(200,255,0,0.28);animation:fx-ob-spin 40s linear infinite}
.fx-ob__core.is-hit{animation:fx-ob-hit .5s cubic-bezier(.2,.7,.2,1)}
@keyframes fx-ob-spin{to{transform:rotate(360deg)}}
@keyframes fx-ob-hit{0%{transform:translate(-50%,-50%) scale(1)}40%{transform:translate(-50%,-50%) scale(1.07)}100%{transform:translate(-50%,-50%) scale(1)}}
@media (prefers-reduced-motion:reduce){.fx-ob__orbit,.fx-ob__spin,[data-core]::after{animation:none}.fx-ob__badge{transition:none}}
`;

function setup(root) {
  const core = root.querySelector('.fx-ob__core') || root.querySelector('[data-core]');
  const key = root.querySelector('[data-core-key]');
  const name = root.querySelector('[data-core-name]');
  const hint = root.querySelector('[data-hint]');
  const ac = new AbortController();

  root.querySelectorAll('.fx-ob__slot').forEach((slot) => {
    slot.style.setProperty('--a', slot.dataset.angle + 'deg');
  });

  root.querySelectorAll('[data-sticker]').forEach((badge) => {
    badge.addEventListener('click', () => {
      key.textContent = 'STAMPED';
      name.textContent = badge.dataset.sticker;
      if (hint) hint.textContent = 'CLICK AGAIN TO SWAP';
      core.classList.remove('is-hit');
      void core.offsetWidth;
      core.classList.add('is-hit');
    }, { signal: ac.signal });
  });

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ob',
  componentName: 'OrbitingStickerBadges'
});

export const mount = component.mount;
export const code = component.code;
export default component;

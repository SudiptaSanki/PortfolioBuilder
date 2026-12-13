import { define } from '../_kit.js';

/* 23 — Sponsor orbit strip
   Six sponsor marks orbit on two elliptical lanes at different speeds.
   Hover stops the carousel; a click reports the partner tier. */

export const meta = {
  slug: 'sponsor-orbit-strip',
  name: 'Sponsor orbit strip',
  group: 'Interactive & Showtime',
  blurb: 'Two elliptical sponsor lanes turning at different speeds, paused on hover, with a click-to-read partner tier.',
  hint: 'hover to pause, click a sponsor'
};

const SPONSORS = [
  { name: 'NORTHWAVE', tier: 'Platinum partner', mark: 'wave', lane: 'a' },
  { name: 'KINETIC', tier: 'Sound partner', mark: 'bolt', lane: 'a' },
  { name: 'RIVERBANK', tier: 'Venue partner', mark: 'arch', lane: 'a' },
  { name: 'ATTIC FM', tier: 'Radio partner', mark: 'wave2', lane: 'b' },
  { name: 'EMBER CO.', tier: 'Lighting partner', mark: 'star', lane: 'b' },
  { name: 'PLATE', tier: 'Print partner', mark: 'plate', lane: 'b' }
];

function mark(kind) {
  if (kind === 'wave') return `<svg viewBox="0 0 40 20" aria-hidden="true"><path d="M2 14c6-12 12 4 18-2s10 2 18-6" fill="none" stroke="#C8FF00" stroke-width="2" stroke-linecap="round"/></svg>`;
  if (kind === 'wave2') return `<svg viewBox="0 0 40 20" aria-hidden="true"><g stroke="#37E6D2" stroke-width="2" stroke-linecap="round"><path d="M4 15V6M10 17V4M16 15V6M22 17V4M28 15V6M34 17V4"/></g></svg>`;
  if (kind === 'bolt') return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2 4 14h6l-2 8 10-12h-6l2-8Z" fill="#EC4899"/></svg>`;
  if (kind === 'arch') return `<svg viewBox="0 0 28 24" aria-hidden="true"><path d="M3 22V12a11 11 0 0 1 22 0v10" fill="none" stroke="#E9EFF6" stroke-width="2.4"/></svg>`;
  if (kind === 'star') return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 14.6 8.6 22 9.3l-5.6 4.8 1.7 7.2L12 17.6 5.9 21.3l1.7-7.2L2 9.3l7.4-.7Z" fill="#FFB347"/></svg>`;
  return `<svg viewBox="0 0 28 24" aria-hidden="true"><rect x="2" y="5" width="24" height="14" rx="2" fill="none" stroke="#8B6CFF" stroke-width="2"/><path d="M8 12h12" stroke="#8B6CFF" stroke-width="2"/></svg>`;
}

const laneA = SPONSORS.filter((s) => s.lane === 'a');
const laneB = SPONSORS.filter((s) => s.lane === 'b');

function orbit(list, lane) {
  return list.map((s, i) => `      <div class="fx-so__slot" data-angle="${(360 / list.length) * i}">
        <div class="fx-so__upright">
        <div class="fx-so__spin">
          <button class="fx-so__logo" type="button" data-sponsor="${s.name}" data-tier="${s.tier}" aria-label="${s.name} — ${s.tier}">
            <span class="fx-so__mark">${mark(s.mark)}</span>
            <span class="fx-so__word">${s.name}</span>
          </button>
        </div>
        </div>
      </div>`).join('\n');
}

const html = `
<div class="fx-so">
  <div class="fx-so__head">
    <p class="fx-so__kicker">MADE POSSIBLE BY</p>
    <p class="fx-so__count">06 PARTNERS</p>
  </div>

  <div class="fx-so__stage">
    <span class="fx-so__lane fx-so__lane--a" aria-hidden="true"></span>
    <span class="fx-so__lane fx-so__lane--b" aria-hidden="true"></span>
    <span class="fx-so__core" aria-hidden="true">N26</span>

    <div class="fx-so__orbit fx-so__orbit--a">
${orbit(laneA, 'a')}
    </div>
    <div class="fx-so__orbit fx-so__orbit--b">
${orbit(laneB, 'b')}
    </div>
  </div>

  <div class="fx-so__foot">
    <p class="fx-so__read" data-read aria-live="polite">HOVER TO PAUSE · CLICK A MARK</p>
    <span class="fx-so__hint">TIER</span>
  </div>
</div>
`;

const css = `
.fx-so{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  padding:12px 16px 10px}
.fx-so *,.fx-so *::before,.fx-so *::after{box-sizing:border-box}
.fx-so__head{display:flex;align-items:baseline;justify-content:space-between}
.fx-so__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.24em;
  color:#8492A2}
.fx-so__count{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.14em;
  color:#C8FF00}
.fx-so__stage{position:relative;flex:1;min-height:0;margin:2px 0}
.fx-so__lane{position:absolute;left:50%;top:50%;border:1px dashed rgba(233,239,246,.12);border-radius:50%;
  transform:translate(-50%,-50%)}
.fx-so__lane--a{width:220px;height:220px}
.fx-so__lane--b{width:88px;height:88px;border-color:rgba(200,255,0,.14)}
.fx-so__core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:13px;letter-spacing:.14em;color:#5B6878}
.fx-so__orbit{position:absolute;left:50%;top:50%;width:0;height:0;
  animation:fx-so-turn 44s linear infinite}
.fx-so__orbit--b{animation-duration:30s;animation-direction:reverse}
.fx-so__slot{position:absolute;left:0;top:0;transform:rotate(var(--a)) translate(0,-110px)}
.fx-so__upright{transform:rotate(calc(var(--a) * -1))}
.fx-so__orbit--b .fx-so__slot{transform:rotate(var(--a)) translate(0,-44px)}
.fx-so__orbit--a .fx-so__slot{transform:rotate(var(--a)) translateY(-0px) translate(0,-110px)}
.fx-so__orbit--b .fx-so__slot{transform:rotate(var(--a)) translate(0,-44px)}
.fx-so__spin{animation:fx-so-turn 44s linear infinite reverse}
.fx-so__orbit--b .fx-so__spin{animation-duration:30s;animation-direction:normal}
.fx-so__orbit--b .fx-so__word{display:none}
.fx-so__orbit--b .fx-so__logo{padding:7px;gap:0}
.fx-so__logo{position:absolute;left:0;top:0;transform:translate(-50%,-50%);appearance:none;cursor:pointer;
  border:1px solid rgba(233,239,246,.14);background:rgba(20,27,36,.92);border-radius:999px;
  display:inline-flex;align-items:center;gap:5px;padding:5px 8px;white-space:nowrap;
  transition:border-color .2s,transform .2s,background .2s}
.fx-so__logo:hover{border-color:#C8FF00;background:#1B2430}
.fx-so__logo:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-so__logo.is-on{border-color:#EC4899;background:#20060F}
.fx-so__mark{display:inline-flex;width:18px;height:18px;align-items:center;justify-content:center}
.fx-so__mark svg{width:100%;height:100%;display:block}
.fx-so__word{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.12em;color:#C7D3E0}
.fx-so__logo.is-on .fx-so__word{color:#EC4899}
.fx-so:hover .fx-so__orbit,.fx-so:hover .fx-so__spin,
.fx-so:focus-within .fx-so__orbit,.fx-so:focus-within .fx-so__spin{animation-play-state:paused}
.fx-so__foot{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-so__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.12em;
  color:#5B6878}
.fx-so__read.is-on{color:#C8FF00}
.fx-so__hint{font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.18em;color:#5B6878}
@keyframes fx-so-turn{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){
  .fx-so__orbit,.fx-so__spin{animation:none}
  .fx-so__logo{transition:none}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0D1117] px-4 pb-2.5 pt-3 text-[#E9EFF6] font-sans">
  <div class="flex items-baseline justify-between">
    <p class="m-0 font-mono text-[6.5px] tracking-[0.24em] text-[#8492A2]">MADE POSSIBLE BY</p>
    <p class="m-0 font-mono text-[6px] tracking-[0.14em] text-[#C8FF00]">06 PARTNERS</p>
  </div>

  <div class="relative my-0.5 min-h-0 flex-1">
    <span class="fx-so__lane fx-so__lane--a absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[rgba(233,239,246,0.12)]" aria-hidden="true"></span>
    <span class="fx-so__lane fx-so__lane--b absolute left-1/2 top-1/2 h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[rgba(200,255,0,0.14)]" aria-hidden="true"></span>
    <span class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[16px] tracking-[0.14em] text-[#5B6878]" aria-hidden="true">N26</span>

    <div class="fx-so__orbit fx-so__orbit--a absolute left-1/2 top-1/2 h-0 w-0">
${orbit(laneA, 'a')}
    </div>
    <div class="fx-so__orbit fx-so__orbit--b absolute left-1/2 top-1/2 h-0 w-0">
${orbit(laneB, 'b')}
    </div>
  </div>

  <div class="flex items-baseline justify-between gap-2.5">
    <p class="m-0 font-mono text-[6px] tracking-[0.12em] text-[#5B6878]" data-read aria-live="polite">HOVER TO PAUSE · CLICK A MARK</p>
    <span class="font-mono text-[5.5px] tracking-[0.18em] text-[#5B6878]">TIER</span>
  </div>
</div>
`;

const twCss = `
.fx-so__orbit{animation:fx-so-turn 44s linear infinite}
.fx-so__orbit--b{animation-duration:30s;animation-direction:reverse}
.fx-so__slot{position:absolute;left:0;top:0}
.fx-so__orbit--a .fx-so__slot{transform:rotate(var(--a)) translate(0,-110px)}
.fx-so__orbit--b .fx-so__slot{transform:rotate(var(--a)) translate(0,-44px)}
.fx-so__upright{transform:rotate(calc(var(--a) * -1))}
.fx-so__spin{animation:fx-so-turn 44s linear infinite reverse}
.fx-so__orbit--b .fx-so__spin{animation-duration:30s;animation-direction:normal}
.fx-so__orbit--b .fx-so__word{display:none}
.fx-so__orbit--b .fx-so__logo{padding:7px;gap:0}
.fx-so__logo{position:absolute;left:0;top:0;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap-1.5;white-space:nowrap;border-radius:999px;border:1px solid rgba(233,239,246,0.14);background:rgba(20,27,36,0.92);padding:6px 10px;cursor:pointer;transition:border-color .2s,background .2s;appearance:none}
.fx-so__logo:hover{border-color:#C8FF00;background:#1B2430}
.fx-so__logo:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-so__logo.is-on{border-color:#EC4899;background:#20060F}
.fx-so__mark{display:inline-flex;width:18px;height:18px;align-items:center;justify-content:center}
.fx-so__mark svg{width:100%;height:100%;display:block}
.fx-so__word{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.12em;color:#C7D3E0}
.fx-so__logo.is-on .fx-so__word{color:#EC4899}
.fx-so:hover .fx-so__orbit,.fx-so:hover .fx-so__spin,.fx-so:focus-within .fx-so__orbit,.fx-so:focus-within .fx-so__spin{animation-play-state:paused}
.fx-so__read.is-on{color:#C8FF00}
@keyframes fx-so-turn{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.fx-so__orbit,.fx-so__spin{animation:none}.fx-so__logo{transition:none}}
`;

function setup(root) {
  const slots = Array.from(root.querySelectorAll('.fx-so__slot'));
  const logoS = Array.from(root.querySelectorAll('.fx-so__logo'));
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();

  slots.forEach((slot) => {
    slot.style.setProperty('--a', slot.dataset.angle + 'deg');
  });

  logoS.forEach((logo) => {
    logo.addEventListener('click', () => {
      const on = logo.classList.contains('is-on');
      logoS.forEach((other) => other.classList.remove('is-on'));
      if (!on) logo.classList.add('is-on');
      read.textContent = on ? 'HOVER TO PAUSE · CLICK A MARK' : logo.dataset.tier.toUpperCase() + ' — ' + logo.dataset.sponsor;
      read.classList.toggle('is-on', !on);
    }, { signal: ac.signal });
  });

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-so',
  componentName: 'SponsorOrbitStrip'
});

export const mount = component.mount;
export const code = component.code;
export default component;

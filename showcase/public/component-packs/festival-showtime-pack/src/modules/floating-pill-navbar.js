import { define } from '../_kit.js';

/* 04 — Floating pill navbar
   A detached pill that hovers over a scrolling page, condenses once the
   page moves, and slides a single indicator under the active link. */

export const meta = {
  slug: 'floating-pill-navbar',
  name: 'Floating pill navbar',
  group: 'Hero & Framing',
  blurb: 'Detached pill navigation over a scrolling page: it condenses on scroll, slides one indicator, and takes arrow keys.',
  hint: 'scroll the page behind the nav, click a link'
};

const SECTIONS = [
  { n: '01', t: 'Line-up', d: '48 acts · three stages' },
  { n: '02', t: 'Schedule', d: 'Five days, hour by hour' },
  { n: '03', t: 'Venues', d: 'Riverside, Kiln Yard, Attic' },
  { n: '04', t: 'Rules', d: 'Entry, re-entry, age policy' }
];

const links = ['Line-up', 'Schedule', 'Venues', 'Rules'];

const html = `
<div class="fx-nv">
  <div class="fx-nv__page" data-page>
    <div class="fx-nv__head">
      <p class="fx-nv__kicker">NOCTURNE 26</p>
      <h2 class="fx-nv__title">Five nights,<br/>one wristband.</h2>
      <p class="fx-nv__lede">Scroll the page: the pill tightens, the indicator follows the section you land on.</p>
    </div>
${SECTIONS.map(
  (s, i) => `    <section class="fx-nv__section" data-section="${i}" id="fx-nv-s${i}">
      <p class="fx-nv__num">${s.n}</p>
      <div>
        <h3 class="fx-nv__secTitle">${s.t}</h3>
        <p class="fx-nv__secCopy">${s.d}</p>
      </div>
    </section>`
).join('\n')}
    <div class="fx-nv__end">GATES OPEN 17:00 · RIVERSIDE WALK</div>
  </div>

  <nav class="fx-nv__bar" data-bar aria-label="Festival sections">
    <span class="fx-nv__brand"><i aria-hidden="true"></i>NOCTURNE</span>
    <div class="fx-nv__links" data-links>
      <span class="fx-nv__ind" data-ind aria-hidden="true"></span>
${links
  .map(
    (label, i) =>
      `<button class="fx-nv__link${i === 0 ? ' is-on' : ''}" type="button" data-go="${i}" aria-current="${i === 0 ? 'true' : 'false'}">${label}</button>`
  )
  .join('\n')}
    </div>
    <button class="fx-nv__cta" type="button" data-cta>Passes <span aria-hidden="true">↗</span></button>
  </nav>
</div>
`;

const css = `
.fx-nv{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.fx-nv *,.fx-nv *::before,.fx-nv *::after{box-sizing:border-box}
.fx-nv__page{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;padding:96px 22px 60px;
  scrollbar-width:thin;scrollbar-color:rgba(233,239,246,.2) transparent}
.fx-nv__page::-webkit-scrollbar{width:5px}
.fx-nv__page::-webkit-scrollbar-thumb{background:rgba(233,239,246,.18);border-radius:3px}
.fx-nv__head{padding-bottom:34px}
.fx-nv__kicker{margin:0 0 10px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.26em;color:#EC4899}
.fx-nv__title{margin:0 0 12px;font-size:30px;line-height:.98;letter-spacing:-.045em;font-weight:500}
.fx-nv__lede{margin:0;max-width:300px;font-size:11px;line-height:1.6;color:#8492A2}
.fx-nv__section{display:flex;gap:14px;align-items:flex-start;padding:18px 0;
  border-top:1px solid rgba(233,239,246,.1)}
.fx-nv__num{margin:2px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.1em;color:#5B6878}
.fx-nv__secTitle{margin:0 0 4px;font-size:14px;letter-spacing:-.02em;font-weight:500}
.fx-nv__secCopy{margin:0;font-size:10.5px;color:#8492A2}
.fx-nv__end{padding-top:26px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.18em;color:#5B6878}
.fx-nv__bar{position:absolute;top:12px;left:12px;right:12px;display:flex;align-items:center;gap:8px;
  padding:7px 8px 7px 13px;border-radius:999px;border:1px solid rgba(233,239,246,.14);
  background:rgba(20,27,36,.78);backdrop-filter:blur(12px);z-index:3;
  transition:padding .3s cubic-bezier(.2,.7,.2,1),background .3s,border-color .3s}
.fx-nv__bar.is-tight{padding:5px 6px 5px 10px;background:rgba(13,17,23,.92);
  border-color:rgba(200,255,0,.28)}
.fx-nv__brand{display:flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8.5px;letter-spacing:.18em;color:#E9EFF6;white-space:nowrap;
  transition:font-size .3s,opacity .3s}
.fx-nv__brand i{width:6px;height:6px;border-radius:50%;background:#C8FF00;
  box-shadow:0 0 0 3px rgba(200,255,0,.16)}
.fx-nv__bar.is-tight .fx-nv__brand{font-size:7.5px;opacity:.75}
.fx-nv__links{position:relative;display:flex;margin-left:auto;gap:2px}
.fx-nv__link{appearance:none;border:0;background:transparent;color:#8492A2;cursor:pointer;
  padding:6px 8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;
  position:relative;z-index:1;transition:color .25s;white-space:nowrap}
.fx-nv__link:hover{color:#E9EFF6}
.fx-nv__link.is-on{color:#0D1117}
.fx-nv__link:focus-visible{outline:2px solid #C8FF00;outline-offset:2px;border-radius:999px}
.fx-nv__ind{position:absolute;top:0;bottom:0;left:0;width:0;border-radius:999px;background:#E9EFF6;
  transition:transform .34s cubic-bezier(.2,.7,.2,1),width .34s cubic-bezier(.2,.7,.2,1)}
.fx-nv__cta{appearance:none;border:1px solid #EC4899;background:#EC4899;color:#1A0512;cursor:pointer;
  border-radius:999px;padding:6px 11px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.08em;font-weight:600;white-space:nowrap;margin-left:4px;transition:filter .2s}
.fx-nv__cta:hover{filter:brightness(1.1)}
.fx-nv__cta:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-nv__cta.is-flash{background:#C8FF00;border-color:#C8FF00}
@media (max-width:520px){
  .fx-nv__brand{display:none}
  .fx-nv__link{padding:6px 6px;font-size:7.5px}
}
@media (prefers-reduced-motion:reduce){
  .fx-nv__bar,.fx-nv__ind,.fx-nv__link,.fx-nv__brand{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <div class="fx-nv__page absolute inset-0 overflow-y-auto overscroll-contain px-[22px] pb-[60px] pt-24" data-page>
    <div class="pb-[34px]">
      <p class="mb-2.5 font-mono text-[8px] tracking-[0.26em] text-[#EC4899]">NOCTURNE 26</p>
      <h2 class="mb-3 text-[30px] font-medium leading-[0.98] tracking-[-0.045em]">Five nights,<br/>one wristband.</h2>
      <p class="m-0 max-w-[300px] text-[11px] leading-relaxed text-[#8492A2]">Scroll the page: the pill tightens, the indicator follows the section you land on.</p>
    </div>
${SECTIONS.map(
  (s, i) => `    <section class="flex items-start gap-3.5 border-t border-[rgba(233,239,246,0.1)] py-[18px]" data-section="${i}">
      <p class="m-0 mt-0.5 font-mono text-[8px] tracking-[0.1em] text-[#5B6878]">${s.n}</p>
      <div>
        <h3 class="mb-1 mt-0 text-[14px] font-medium tracking-[-0.02em]">${s.t}</h3>
        <p class="m-0 text-[10.5px] text-[#8492A2]">${s.d}</p>
      </div>
    </section>`
).join('\n')}
    <div class="pt-6 font-mono text-[7.5px] tracking-[0.18em] text-[#5B6878]">GATES OPEN 17:00 · RIVERSIDE WALK</div>
  </div>

  <nav class="fx-nv__bar absolute inset-x-3 top-3 z-[3] flex items-center gap-2 rounded-full border border-[rgba(233,239,246,0.14)] bg-[rgba(20,27,36,0.78)] py-[7px] pl-[13px] pr-2 backdrop-blur-md" data-bar aria-label="Festival sections">
    <span class="flex items-center gap-1.5 whitespace-nowrap font-mono text-[8.5px] tracking-[0.18em]"><i class="h-1.5 w-1.5 rounded-full bg-[#C8FF00] shadow-[0_0_0_3px_rgba(200,255,0,0.16)]" aria-hidden="true"></i>NOCTURNE</span>
    <div class="relative ml-auto flex gap-0.5" data-links>
      <span class="fx-nv__ind absolute inset-y-0 left-0 rounded-full bg-[#E9EFF6]" data-ind aria-hidden="true"></span>
${links
  .map(
    (label, i) =>
      `<button class="fx-nv__link relative z-[1] whitespace-nowrap rounded-full border-0 bg-transparent px-2 py-1.5 font-mono text-[8px] tracking-[0.06em] ${i === 0 ? 'is-on text-[#0D1117]' : 'text-[#8492A2] hover:text-[#E9EFF6]'}" type="button" data-go="${i}">${label}</button>`
  )
  .join('\n')}
    </div>
    <button class="ml-1 whitespace-nowrap rounded-full border border-[#EC4899] bg-[#EC4899] px-[11px] py-1.5 font-mono text-[8px] font-semibold tracking-[0.08em] text-[#1A0512] hover:brightness-110" type="button" data-cta>Passes ↗</button>
  </nav>
</div>
`;

const twCss = `
.fx-nv__page{scrollbar-width:thin;scrollbar-color:rgba(233,239,246,0.2) transparent}
.fx-nv__page::-webkit-scrollbar{width:5px}
.fx-nv__page::-webkit-scrollbar-thumb{background:rgba(233,239,246,0.18);border-radius:3px}
.fx-nv__bar{transition:padding .3s cubic-bezier(.2,.7,.2,1),background .3s,border-color .3s}
.fx-nv__bar.is-tight{padding:5px 6px 5px 10px;background:rgba(13,17,23,0.92);border-color:rgba(200,255,0,0.28)}
.fx-nv__link{transition:color .25s}
.fx-nv__link.is-on{color:#0D1117}
.fx-nv__link:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-nv__ind{transition:transform .34s cubic-bezier(.2,.7,.2,1),width .34s cubic-bezier(.2,.7,.2,1)}
.fx-nv__cta.is-flash{background:#C8FF00;border-color:#C8FF00}
@media (prefers-reduced-motion:reduce){.fx-nv__bar,.fx-nv__ind,.fx-nv__link{transition:none}}
`;

function setup(root) {
  const page = root.querySelector('[data-page]');
  const bar = root.querySelector('[data-bar]');
  const links = Array.from(root.querySelectorAll('.fx-nv__link'));
  const ind = root.querySelector('[data-ind]');
  const sections = Array.from(root.querySelectorAll('[data-section]'));
  const cta = root.querySelector('[data-cta]');
  const ac = new AbortController();
  const signal = ac.signal;
  let active = 0;

  function place() {
    const current = links[active];
    if (!current || !ind) return;
    ind.style.width = current.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + current.offsetLeft + 'px)';
  }

  function select(index, scroll) {
    active = Math.max(0, Math.min(links.length - 1, index));
    links.forEach((link, i) => {
      link.classList.toggle('is-on', i === active);
      link.setAttribute('aria-current', i === active ? 'true' : 'false');
    });
    place();
    if (scroll && sections[active]) {
      page.scrollTo({ top: sections[active].offsetTop - 88, behavior: 'smooth' });
    }
  }

  links.forEach((link) => {
    link.addEventListener('click', () => select(Number(link.dataset.go), true), { signal });
  });

  root.querySelector('[data-links]').addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = active + (event.key === 'ArrowRight' ? 1 : -1);
    select(next, false);
    links[Math.max(0, Math.min(links.length - 1, next))].focus();
  }, { signal });

  page.addEventListener('scroll', () => {
    bar.classList.toggle('is-tight', page.scrollTop > 12);
    let nearest = 0;
    sections.forEach((section, i) => {
      if (section.offsetTop - 120 <= page.scrollTop) nearest = i;
    });
    if (nearest !== active) select(nearest, false);
  }, { signal, passive: true });

  cta.addEventListener('click', () => {
    cta.classList.add('is-flash');
    cta.textContent = 'In the queue ✓';
    window.setTimeout(() => {
      cta.classList.remove('is-flash');
      cta.innerHTML = 'Passes <span aria-hidden="true">↗</span>';
    }, 1400);
  }, { signal });

  window.setTimeout(place, 30);
  window.addEventListener('resize', place, { signal });

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-nv',
  componentName: 'FloatingPillNavbar'
});

export const mount = component.mount;
export const code = component.code;
export default component;

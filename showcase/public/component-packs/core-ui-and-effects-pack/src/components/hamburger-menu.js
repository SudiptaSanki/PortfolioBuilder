import { define } from '../_kit.js';

/* 08 — Hamburger menu
   Three bars fold into an X and a full-width link sheet drops in
   behind them, with each link arriving a beat after the last. */

export const meta = {
  slug: 'hamburger-menu',
  name: 'Hamburger menu',
  group: 'Overlays & Navigation',
  blurb: 'The three bars fold into an X while a link sheet drops in, each row arriving a beat after the one above it. Escape and the links both close it.',
  hint: 'open it, then pick a link'
};

const links = [
  ['Work', '24 projects'],
  ['Studio', 'Six people'],
  ['Journal', 'Three new notes'],
  ['Contact', 'Replies within a day']
];

const html = `
<div class="gx-hm__stage" data-stage>
  <div class="gx-hm__bar">
    <span class="gx-hm__brand">OAK &amp; ROW</span>
    <button class="gx-hm__toggle" type="button" data-toggle aria-expanded="false" aria-label="Open menu">
      <span class="gx-hm__bars" aria-hidden="true"><i></i><i></i><i></i></span>
    </button>
  </div>

  <p class="gx-hm__read" data-read>MENU CLOSED</p>

  <div class="gx-hm__panel" data-panel>
    <nav class="gx-hm__nav" aria-label="Menu">
${links.map(([label, note]) => `      <a class="gx-hm__link" href="#" data-link><span>${label}</span><em>${note}</em></a>`).join('\n')}
    </nav>
    <p class="gx-hm__foot">KINGSLAND ROAD · LONDON E8</p>
  </div>

  <div class="gx-hm__hero" aria-hidden="true">
    <span class="gx-hm__heroNum">08</span>
    <span class="gx-hm__heroLine"></span>
  </div>
</div>
`;

const css = `
.gx-hm{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-hm *,.gx-hm *::before,.gx-hm *::after{box-sizing:border-box}
.gx-hm__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-hm__bar{display:flex;align-items:center;justify-content:space-between;padding:12px 15px;
  border-bottom:1px solid rgba(226,238,250,.1);position:relative;z-index:4;background:#0B0E12}
.gx-hm__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.2em}
.gx-hm__toggle{appearance:none;width:34px;height:32px;border:1px solid rgba(226,238,250,.18);background:transparent;
  border-radius:2px;cursor:pointer;display:grid;place-items:center;transition:border-color .25s,background .25s}
.gx-hm__toggle:hover{border-color:rgba(53,224,208,.55)}
.gx-hm__toggle[aria-expanded="true"]{border-color:#35E0D0;background:rgba(53,224,208,.08)}
.gx-hm__bars{position:relative;display:block;width:15px;height:11px}
.gx-hm__bars i{position:absolute;left:0;height:1.5px;background:#E9EFF6;border-radius:1px;
  transition:transform .4s cubic-bezier(.16,1,.3,1),opacity .25s,width .3s}
.gx-hm__bars i:nth-child(1){top:0;width:15px}
.gx-hm__bars i:nth-child(2){top:4.75px;width:11px}
.gx-hm__bars i:nth-child(3){top:9.5px;width:15px}
.gx-hm__toggle[aria-expanded="true"] .gx-hm__bars i:nth-child(1){transform:translateY(4.75px) rotate(45deg)}
.gx-hm__toggle[aria-expanded="true"] .gx-hm__bars i:nth-child(2){opacity:0;transform:translateX(-4px)}
.gx-hm__toggle[aria-expanded="true"] .gx-hm__bars i:nth-child(3){transform:translateY(-4.75px) rotate(-45deg)}
.gx-hm__read{margin:0;padding:12px 15px 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.12em;color:#5C6B7C;position:relative;z-index:2}
.gx-hm__read.is-live{color:#35E0D0}
.gx-hm__panel{position:absolute;left:0;right:0;top:57px;z-index:3;background:#0E141B;
  border-bottom:1px solid rgba(226,238,250,.16);padding:8px 12px 14px;
  transform:translateY(-104%);transition:transform .46s cubic-bezier(.16,1,.3,1);
  box-shadow:0 24px 50px rgba(0,0,0,.5)}
.gx-hm__panel.is-open{transform:none}
.gx-hm__nav{display:flex;flex-direction:column}
.gx-hm__link{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:10px 4px;
  border-bottom:1px solid rgba(226,238,250,.08);text-decoration:none;color:#E9EFF6;
  opacity:0;transform:translateY(-8px);transition:opacity .3s,transform .34s cubic-bezier(.16,1,.3,1),color .2s}
.gx-hm__link span{font-size:16px;letter-spacing:-.03em}
.gx-hm__link em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.08em;color:#5C6B7C;text-transform:uppercase}
.gx-hm__link:hover span{color:#8FF3E9}
.gx-hm__panel.is-open .gx-hm__link{opacity:1;transform:none}
.gx-hm__panel.is-open .gx-hm__link:nth-child(1){transition-delay:.06s}
.gx-hm__panel.is-open .gx-hm__link:nth-child(2){transition-delay:.12s}
.gx-hm__panel.is-open .gx-hm__link:nth-child(3){transition-delay:.18s}
.gx-hm__panel.is-open .gx-hm__link:nth-child(4){transition-delay:.24s}
.gx-hm__foot{margin:12px 0 0;padding:0 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.16em;color:#5C6B7C}
.gx-hm__hero{position:absolute;left:0;right:0;bottom:0;top:150px;display:flex;align-items:flex-end;
  justify-content:space-between;padding:0 15px 14px;pointer-events:none}
.gx-hm__heroNum{font-size:76px;line-height:.8;letter-spacing:-.06em;color:rgba(226,238,250,.07);font-weight:600}
.gx-hm__heroLine{width:40%;height:1px;background:linear-gradient(to right,rgba(53,224,208,.5),transparent)}
@media (prefers-reduced-motion:reduce){
  .gx-hm__panel{transition:none}
  .gx-hm__link{transition:none;opacity:1;transform:none}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="relative z-[4] flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] bg-[#0B0E12] px-[15px] py-3">
    <span class="font-mono text-[9px] tracking-[0.2em]">OAK &amp; ROW</span>
    <button class="gx-hm__toggle grid h-8 w-[34px] place-items-center rounded-sm border border-[rgba(226,238,250,0.18)]" type="button" data-toggle aria-expanded="false" aria-label="Open menu">
      <span class="gx-hm__bars relative block h-[11px] w-[15px]" aria-hidden="true"><i></i><i></i><i></i></span>
    </button>
  </div>
  <p class="relative z-[2] m-0 px-[15px] pt-3 font-mono text-[8px] tracking-[0.12em] text-[#5C6B7C]" data-read>MENU CLOSED</p>
  <div class="gx-hm__panel absolute inset-x-0 top-[57px] z-[3] border-b border-[rgba(226,238,250,0.16)] bg-[#0E141B] px-3 pb-3.5 pt-2 shadow-[0_24px_50px_rgba(0,0,0,0.5)]" data-panel>
    <nav class="gx-hm__nav flex flex-col" aria-label="Menu">
${links.map(([label, note]) => `      <a class="gx-hm__link flex items-baseline justify-between gap-3 border-b border-[rgba(226,238,250,0.08)] px-1 py-2.5 no-underline" href="#" data-link><span class="text-base tracking-[-0.03em]">${label}</span><em class="font-mono text-[8px] not-italic uppercase tracking-[0.08em] text-[#5C6B7C]">${note}</em></a>`).join('\n')}
    </nav>
    <p class="m-0 mt-3 px-1 font-mono text-[7.5px] tracking-[0.16em] text-[#5C6B7C]">KINGSLAND ROAD · LONDON E8</p>
  </div>
  <div class="pointer-events-none absolute inset-x-0 bottom-0 top-[150px] flex items-end justify-between px-[15px] pb-3.5" aria-hidden="true">
    <span class="text-[76px] font-semibold leading-[0.8] tracking-[-0.06em] text-[rgba(226,238,250,0.07)]">08</span>
    <span class="h-px w-2/5 bg-gradient-to-r from-[rgba(53,224,208,0.5)] to-transparent"></span>
  </div>
</div>
`;

const twCss = `
div[data-gx="hamburger-menu"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-hm__bars i{position:absolute;left:0;height:1.5px;width:15px;border-radius:1px;background:#E9EFF6;transition:transform .4s cubic-bezier(.16,1,.3,1),opacity .25s}
.gx-hm__bars i:nth-child(1){top:0}
.gx-hm__bars i:nth-child(2){top:4.75px;width:11px}
.gx-hm__bars i:nth-child(3){top:9.5px}
.gx-hm__toggle[aria-expanded="true"] .gx-hm__bars i:nth-child(1){transform:translateY(4.75px) rotate(45deg)}
.gx-hm__toggle[aria-expanded="true"] .gx-hm__bars i:nth-child(2){opacity:0;transform:translateX(-4px)}
.gx-hm__toggle[aria-expanded="true"] .gx-hm__bars i:nth-child(3){transform:translateY(-4.75px) rotate(-45deg)}
.gx-hm__panel{transform:translateY(-104%);transition:transform .46s cubic-bezier(.16,1,.3,1)}
.gx-hm__panel.is-open{transform:none}
.gx-hm__link{opacity:0;transform:translateY(-8px);transition:opacity .3s,transform .34s cubic-bezier(.16,1,.3,1),color .2s;color:#E9EFF6}
.gx-hm__panel.is-open .gx-hm__link{opacity:1;transform:none}
.gx-hm__panel.is-open .gx-hm__link:nth-child(1){transition-delay:.06s}
.gx-hm__panel.is-open .gx-hm__link:nth-child(2){transition-delay:.12s}
.gx-hm__panel.is-open .gx-hm__link:nth-child(3){transition-delay:.18s}
.gx-hm__panel.is-open .gx-hm__link:nth-child(4){transition-delay:.24s}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const toggle = root.querySelector('[data-toggle]');
  const panel = root.querySelector('[data-panel]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let open = false;

  function setOpen(next) {
    open = next;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    panel.classList.toggle('is-open', open);
    read.classList.toggle('is-live', open);
    read.textContent = open ? 'MENU OPEN' : 'MENU CLOSED';
    stage.dataset.state = open ? 'open' : 'closed';
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  toggle.addEventListener('click', () => setOpen(!open), { signal });

  root.querySelectorAll('[data-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      setOpen(false);
      read.textContent = '→ ' + link.querySelector('span').textContent.toUpperCase();
    }, { signal });
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) {
      event.stopPropagation();
      setOpen(false);
      toggle.focus();
    }
  }, { signal });

  setOpen(false);
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-hm',
  componentName: 'HamburgerMenu'
});

export const mount = component.mount;
export const code = component.code;
export default component;

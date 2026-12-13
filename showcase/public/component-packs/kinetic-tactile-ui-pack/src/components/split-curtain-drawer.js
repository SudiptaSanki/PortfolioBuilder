import { define } from '../_kit.js';

/* 02 — Split curtain drawer
   Seven slats drop from the top edge, 38ms apart, and part over a menu that
   rises behind them. Escape, the trigger or any link folds it shut. */

export const meta = {
  slug: 'split-curtain-drawer',
  name: 'Split curtain drawer',
  group: 'Kinetic Navigation & Drawers',
  blurb: 'Seven slats drop 38ms apart and split over a rising menu. Escape, the trigger or any link folds the curtain shut again.',
  hint: 'open the drawer'
};

const links = [
  ['Index', '01'],
  ['Field notes', '02'],
  ['Archive', '03'],
  ['Contact', '04']
];

const html = `
<div class="gx-scd__stage" data-stage>
  <div class="gx-scd__poster">
    <span class="gx-scd__eyebrow">DRAWER / 02</span>
    <h3 class="gx-scd__title">Split<br />curtain</h3>
    <p class="gx-scd__copy">Seven slats, 38ms apart, folding over a menu that rises behind them.</p>
    <span class="gx-scd__num" aria-hidden="true">02</span>
  </div>
  <div class="gx-scd__curtain" data-curtain aria-hidden="true">
    <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
  </div>
  <div class="gx-scd__panel" data-panel>
    <div class="gx-scd__panelHead"><span>MENU / 02</span><span>4 DESTINATIONS</span></div>
    <nav class="gx-scd__links" aria-label="Drawer menu">
${links.map(([label, n]) => `      <button class="gx-scd__link" type="button" data-link><span>${label}</span><i>${n}</i></button>`).join('\n')}
    </nav>
    <div class="gx-scd__panelFoot"><span data-read>READY</span><span>ESC TO CLOSE</span></div>
  </div>
  <button class="gx-scd__trigger" type="button" data-trigger aria-expanded="false" aria-label="Toggle menu">
    <span class="gx-scd__triggerLines" aria-hidden="true"><b></b><b></b></span>
    <span data-trigger-label>MENU</span>
  </button>
</div>
`;

const css = `
.gx-scd{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(90% 90% at 12% 0%,#181818 0%,#0E0E0E 60%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-scd *,.gx-scd *::before,.gx-scd *::after{box-sizing:border-box}
.gx-scd__stage{position:absolute;inset:0;overflow:hidden}
.gx-scd__poster{position:absolute;inset:0;padding:46px 24px 24px;display:flex;flex-direction:column;gap:12px}
.gx-scd__eyebrow{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.18em;color:#767771}
.gx-scd__title{margin:0;font-size:clamp(34px,8.6cqi,54px);line-height:.9;font-weight:500;letter-spacing:-.05em}
.gx-scd__copy{max-width:26ch;margin:0;font-size:12px;line-height:1.55;color:#8A8B85}
.gx-scd__num{position:absolute;right:22px;bottom:16px;font-family:'Commit Mono',ui-monospace,monospace;font-size:64px;
  line-height:1;letter-spacing:-.06em;color:rgba(236,234,227,.06)}
.gx-scd__curtain{position:absolute;inset:0;display:flex;pointer-events:none;z-index:2}
.gx-scd__curtain i{flex:1;transform:scaleY(0);transform-origin:top;
  background:linear-gradient(180deg,#1C1C1C 0%,#121212 58%,#0C0C0C 100%);
  border-right:1px solid rgba(236,234,227,.06);transition:transform .62s cubic-bezier(.76,0,.24,1)}
.gx-scd__curtain i:nth-child(2n){background:linear-gradient(180deg,#191919 0%,#101010 60%,#0A0A0A 100%)}
.gx-scd__curtain i:nth-child(4){border-bottom:2px solid rgba(255,106,61,.55)}
.gx-scd__curtain i:nth-child(1){transition-delay:0ms}
.gx-scd__curtain i:nth-child(2){transition-delay:38ms}
.gx-scd__curtain i:nth-child(3){transition-delay:76ms}
.gx-scd__curtain i:nth-child(4){transition-delay:114ms}
.gx-scd__curtain i:nth-child(5){transition-delay:152ms}
.gx-scd__curtain i:nth-child(6){transition-delay:190ms}
.gx-scd__curtain i:nth-child(7){transition-delay:228ms}
.gx-scd.is-open .gx-scd__curtain i{transform:scaleY(1)}
.gx-scd__panel{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;overflow:hidden;
  opacity:0;transform:translateY(14px);pointer-events:none;
  transition:opacity .4s .34s,transform .5s .34s cubic-bezier(.16,1,.3,1)}
.gx-scd.is-open .gx-scd__panel{opacity:1;transform:none;pointer-events:auto}
.gx-scd__panelHead{display:flex;justify-content:space-between;padding:30px 24px 0;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.16em;color:#767771}
.gx-scd__links{flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 24px}
.gx-scd__link{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:11px 0;border:0;
  border-bottom:1px solid rgba(236,234,227,.09);background:transparent;color:#ECEAE3;font:inherit;
  font-size:clamp(19px,4.8cqi,26px);letter-spacing:-.03em;text-align:left;cursor:pointer;
  opacity:0;transform:translateY(10px);transition:opacity .4s,transform .4s,color .25s}
.gx-scd__link:nth-child(2){transition-delay:.42s}
.gx-scd__link:nth-child(3){transition-delay:.48s}
.gx-scd__link:nth-child(4){transition-delay:.54s}
.gx-scd__link:nth-child(1){transition-delay:.36s}
.gx-scd.is-open .gx-scd__link{opacity:1;transform:none}
.gx-scd__link i{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.12em;color:#767771;font-style:normal}
.gx-scd__link:hover{color:#FF6A3D}
.gx-scd__link:hover i{color:#FF6A3D}
.gx-scd__link:focus-visible{outline:none;color:#FF6A3D}
.gx-scd__panelFoot{display:flex;justify-content:space-between;padding:0 24px 18px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.16em;color:#767771}
.gx-scd__panelFoot [data-read]{color:#FF6A3D}
.gx-scd__trigger{position:absolute;z-index:4;top:14px;right:14px;display:flex;align-items:center;gap:9px;
  padding:9px 13px;border:1px solid rgba(236,234,227,.18);border-radius:999px;background:rgba(14,14,14,.72);
  backdrop-filter:blur(8px);color:#ECEAE3;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;
  letter-spacing:.16em;cursor:pointer;transition:border-color .3s,color .3s,background .3s}
.gx-scd__trigger:hover{border-color:rgba(255,106,61,.6);color:#FF6A3D}
.gx-scd__trigger:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.35)}
.gx-scd__triggerLines{display:flex;flex-direction:column;gap:3px;width:12px}
.gx-scd__triggerLines b{display:block;height:1px;background:currentColor;transition:transform .35s,width .35s}
.gx-scd.is-open .gx-scd__triggerLines b:first-child{transform:translateY(2px) rotate(45deg)}
.gx-scd.is-open .gx-scd__triggerLines b:last-child{transform:translateY(-2px) rotate(-45deg)}
`;

const twHtml = `
<div class="gx-scd relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 flex flex-col gap-3 px-6 pb-6 pt-12">
    <span class="font-mono text-[8.5px] tracking-[0.18em] text-[#767771]">DRAWER / 02</span>
    <h3 class="m-0 text-[clamp(34px,8.6cqi,54px)] font-medium leading-[0.9] tracking-[-0.05em]">Split<br />curtain</h3>
    <p class="m-0 max-w-[26ch] text-xs leading-relaxed text-[#8A8B85]">Seven slats, 38ms apart, folding over a menu that rises behind them.</p>
    <span class="absolute bottom-4 right-5 font-mono text-[64px] leading-none tracking-[-0.06em] text-[rgba(236,234,227,0.06)]" aria-hidden="true">02</span>
  </div>
  <div class="pointer-events-none absolute inset-0 z-[2] flex" data-curtain aria-hidden="true">
    <i class="flex-1 origin-top border-r border-[rgba(236,234,227,0.06)] bg-[linear-gradient(180deg,#191919,#101010_60%,#0A0A0A)] transition-transform duration-500"></i>
    <i class="flex-1 origin-top border-r border-[rgba(236,234,227,0.06)] bg-[linear-gradient(180deg,#1C1C1C,#121212_58%,#0C0C0C)] transition-transform delay-[38ms] duration-500"></i>
    <i class="flex-1 origin-top border-r border-[rgba(236,234,227,0.06)] bg-[linear-gradient(180deg,#191919,#101010_60%,#0A0A0A)] transition-transform delay-[76ms] duration-500"></i>
    <i class="flex-1 origin-top border-b-2 border-b-[rgba(255,106,61,0.55)] border-r border-r-[rgba(236,234,227,0.06)] bg-[linear-gradient(180deg,#1C1C1C,#121212_58%,#0C0C0C)] transition-transform delay-[114ms] duration-500"></i>
    <i class="flex-1 origin-top border-r border-[rgba(236,234,227,0.06)] bg-[linear-gradient(180deg,#191919,#101010_60%,#0A0A0A)] transition-transform delay-[152ms] duration-500"></i>
    <i class="flex-1 origin-top border-r border-[rgba(236,234,227,0.06)] bg-[linear-gradient(180deg,#1C1C1C,#121212_58%,#0C0C0C)] transition-transform delay-[190ms] duration-500"></i>
    <i class="flex-1 origin-top border-r border-[rgba(236,234,227,0.06)] bg-[linear-gradient(180deg,#191919,#101010_60%,#0A0A0A)] transition-transform delay-[228ms] duration-500"></i>
  </div>
  <div class="pointer-events-none absolute inset-0 z-[3] flex flex-col overflow-hidden opacity-0" data-panel>
    <div class="flex justify-between px-6 pt-8 font-mono text-[8.5px] tracking-[0.16em] text-[#767771]"><span>MENU / 02</span><span>4 DESTINATIONS</span></div>
    <nav class="flex flex-1 flex-col justify-center px-6" aria-label="Drawer menu">
      <button class="flex items-baseline justify-between gap-3 border-0 border-b border-[rgba(236,234,227,0.09)] bg-transparent py-3 text-left text-[clamp(19px,4.8cqi,26px)] tracking-[-0.03em] text-[#ECEAE3] transition-colors hover:text-[#FF6A3D]" type="button" data-link><span>Index</span><i class="font-mono text-[9px] not-italic tracking-[0.12em] text-[#767771]">01</i></button>
      <button class="flex items-baseline justify-between gap-3 border-0 border-b border-[rgba(236,234,227,0.09)] bg-transparent py-3 text-left text-[clamp(19px,4.8cqi,26px)] tracking-[-0.03em] text-[#ECEAE3] transition-colors hover:text-[#FF6A3D]" type="button" data-link><span>Field notes</span><i class="font-mono text-[9px] not-italic tracking-[0.12em] text-[#767771]">02</i></button>
      <button class="flex items-baseline justify-between gap-3 border-0 border-b border-[rgba(236,234,227,0.09)] bg-transparent py-3 text-left text-[clamp(19px,4.8cqi,26px)] tracking-[-0.03em] text-[#ECEAE3] transition-colors hover:text-[#FF6A3D]" type="button" data-link><span>Archive</span><i class="font-mono text-[9px] not-italic tracking-[0.12em] text-[#767771]">03</i></button>
      <button class="flex items-baseline justify-between gap-3 border-0 border-b border-[rgba(236,234,227,0.09)] bg-transparent py-3 text-left text-[clamp(19px,4.8cqi,26px)] tracking-[-0.03em] text-[#ECEAE3] transition-colors hover:text-[#FF6A3D]" type="button" data-link><span>Contact</span><i class="font-mono text-[9px] not-italic tracking-[0.12em] text-[#767771]">04</i></button>
    </nav>
    <div class="flex justify-between px-6 pb-5 font-mono text-[8.5px] tracking-[0.16em] text-[#767771]"><span class="text-[#FF6A3D]" data-read>READY</span><span>ESC TO CLOSE</span></div>
  </div>
  <button class="absolute right-3.5 top-3.5 z-[4] flex items-center gap-2 rounded-full border border-[rgba(236,234,227,0.18)] bg-[rgba(14,14,14,0.72)] px-3 py-2 font-mono text-[8.5px] tracking-[0.16em] text-[#ECEAE3] backdrop-blur transition-colors hover:border-[rgba(255,106,61,0.6)] hover:text-[#FF6A3D]" type="button" data-trigger aria-expanded="false" aria-label="Toggle menu">
    <span class="flex w-3 flex-col gap-[3px]" aria-hidden="true"><b class="block h-px bg-current"></b><b class="block h-px bg-current"></b></span>
    <span data-trigger-label>MENU</span>
  </button>
</div>
`;

const twCss = `
.gx-scd [data-curtain] i{transform:scaleY(0)}
.gx-scd.is-open [data-curtain] i{transform:scaleY(1)}
.gx-scd.is-open [data-panel]{opacity:1;transform:none;pointer-events:auto}
.gx-scd.is-open [data-trigger-label]{color:#FF6A3D}
.gx-scd.is-open [data-trigger] b:first-child{transform:translateY(2px) rotate(45deg)}
.gx-scd.is-open [data-trigger] b:last-child{transform:translateY(-2px) rotate(-45deg)}
`;

function setup(root) {
  const trigger = root.querySelector('[data-trigger]');
  const label = root.querySelector('[data-trigger-label]');
  const read = root.querySelector('[data-read]');
  const links = Array.from(root.querySelectorAll('[data-link]'));
  if (!trigger) return () => {};
  const ac = new AbortController();
  let open = false;
  let timer = 0;

  const set = (next) => {
    open = next;
    root.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (label) label.textContent = open ? 'CLOSE' : 'MENU';
    if (read) read.textContent = open ? 'OPEN' : 'READY';
  };

  trigger.addEventListener('click', () => set(!open), { signal: ac.signal });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      const name = link.querySelector('span');
      if (read) read.textContent = 'OPENED / ' + (name ? name.textContent.toUpperCase() : 'ITEM');
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { if (read) read.textContent = 'READY'; set(false); }, 420);
    }, { signal: ac.signal });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) set(false);
  }, { signal: ac.signal });

  return () => {
    window.clearTimeout(timer);
    ac.abort();
    root.classList.remove('is-open');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-scd',
  componentName: 'SplitCurtainDrawer'
});

export const mount = component.mount;
export const code = component.code;
export default component;

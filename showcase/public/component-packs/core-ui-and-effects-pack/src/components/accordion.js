import { define } from '../_kit.js';

/* 09 — Accordion
   Height-animated panels in single or multi mode, with a chevron
   that turns over and a readout that names what is open. */

export const meta = {
  slug: 'accordion',
  name: 'Accordion',
  group: 'Overlays & Navigation',
  blurb: 'Panels that open to their measured height with a turning chevron. One at a time by default; the mode switch lets several stay open.',
  hint: 'open two items, then switch to multi'
};

const items = [
  ['01', 'What is in the pack', 'Thirty modules, each a single ES module with its own scoped CSS, a mount function and three copy-ready stacks. Nothing imports anything else.'],
  ['02', 'How the snippets are written', 'Every snippet is generated from the same source as the live preview, so the code you copy is the code that ran in front of you.'],
  ['03', 'Using it in production', 'Drop the HTML and CSS into a page, call setup on the wrapper, and keep the cleanup function. No build step, no framework, no network requests.']
];

const html = `
<div class="gx-ac__stage" data-stage>
  <div class="gx-ac__bar">
    <span class="gx-ac__brand">DOCS / FAQ</span>
    <button class="gx-ac__mode" type="button" data-mode aria-pressed="false">Mode · single</button>
  </div>
  <p class="gx-ac__read" data-read>ALL CLOSED</p>

  <div class="gx-ac__list">
${items.map(([num, title, body], index) => `    <div class="gx-ac__item" data-item>
      <button class="gx-ac__head" type="button" data-head aria-expanded="false">
        <span class="gx-ac__num">${num}</span>
        <span class="gx-ac__title">${title}</span>
        <span class="gx-ac__chev" aria-hidden="true"><svg width="9" height="9" viewBox="0 0 10 10"><path d="M1 3.2 5 7l4-3.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></span>
      </button>
      <div class="gx-ac__panel" data-panel role="region">
        <p class="gx-ac__body">${body}</p>
      </div>
    </div>`).join('\n')}
  </div>
</div>
`;

const css = `
.gx-ac{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ac *,.gx-ac *::before,.gx-ac *::after{box-sizing:border-box}
.gx-ac__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-ac__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-ac__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-ac__mode{appearance:none;border:1px solid rgba(226,238,250,.16);background:transparent;color:#B6C2CF;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;text-transform:uppercase;
  padding:5px 8px;border-radius:2px;cursor:pointer;transition:color .2s,border-color .2s,background .2s}
.gx-ac__mode:hover{color:#E9EFF6;border-color:rgba(53,224,208,.55)}
.gx-ac__mode[aria-pressed="true"]{color:#8FF3E9;border-color:#35E0D0;background:rgba(53,224,208,.1)}
.gx-ac__read{margin:0;padding:10px 14px 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.12em;color:#35E0D0}
.gx-ac__list{padding:4px 14px 14px;display:flex;flex-direction:column}
.gx-ac__item{border-top:1px solid rgba(226,238,250,.12)}
.gx-ac__item:last-child{border-bottom:1px solid rgba(226,238,250,.12)}
.gx-ac__head{appearance:none;width:100%;display:grid;grid-template-columns:20px 1fr 18px;align-items:center;
  gap:8px;border:0;background:transparent;color:#E9EFF6;padding:11px 2px;text-align:left;cursor:pointer}
.gx-ac__num{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#5C6B7C}
.gx-ac__title{font-size:11.5px;letter-spacing:-.01em;transition:color .2s}
.gx-ac__head:hover .gx-ac__title{color:#8FF3E9}
.gx-ac__chev{display:grid;place-items:center;color:#5C6B7C;transition:transform .32s cubic-bezier(.16,1,.3,1),color .2s}
.gx-ac__item.is-open .gx-ac__chev{transform:rotate(180deg);color:#35E0D0}
.gx-ac__item.is-open .gx-ac__num{color:#35E0D0}
.gx-ac__panel{overflow:hidden;height:0;transition:height .34s cubic-bezier(.16,1,.3,1)}
.gx-ac__body{margin:0;padding:0 2px 13px 28px;font-size:10.5px;line-height:1.62;color:#8593A3}
.gx-ac__item.is-open .gx-ac__body{color:#A9B8C7}
@media (prefers-reduced-motion:reduce){.gx-ac__panel{transition:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">DOCS / FAQ</span>
    <button class="gx-ac__mode rounded-sm border border-[rgba(226,238,250,0.16)] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-[#B6C2CF]" type="button" data-mode aria-pressed="false">Mode · single</button>
  </div>
  <p class="m-0 px-3.5 pb-1.5 pt-2.5 font-mono text-[8px] tracking-[0.12em] text-[#35E0D0]" data-read>ALL CLOSED</p>
  <div class="flex flex-col px-3.5 pb-3.5 pt-1">
${items.map(([num, title, body], index) => `    <div class="border-t border-[rgba(226,238,250,0.12)]" data-item>
      <button class="grid w-full grid-cols-[20px_1fr_18px] items-center gap-2 border-0 bg-transparent px-0.5 py-2.5 text-left" type="button" data-head aria-expanded="false">
        <span class="font-mono text-[7.5px] tracking-[0.1em] text-[#5C6B7C]">${num}</span>
        <span class="text-[11.5px] tracking-[-0.01em]">${title}</span>
        <span class="gx-ac__chev grid place-items-center text-[#5C6B7C]">⌄</span>
      </button>
      <div class="gx-ac__panel overflow-hidden" data-panel>
        <p class="m-0 pb-3 pl-7 pr-0.5 text-[10.5px] leading-relaxed text-[#8593A3]">${body}</p>
      </div>
    </div>`).join('\n')}
  </div>
</div>
`;

const twCss = `
div[data-gx="accordion"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ac__panel{height:0;overflow:hidden;transition:height .34s cubic-bezier(.16,1,.3,1)}
.gx-ac__item.is-open .gx-ac__chev{transform:rotate(180deg);color:#35E0D0}
.gx-ac__item.is-open .gx-ac__num{color:#35E0D0}
.gx-ac__mode[aria-pressed="true"]{color:#8FF3E9;border-color:#35E0D0;background:rgba(53,224,208,0.1)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const read = root.querySelector('[data-read]');
  const modeBtn = root.querySelector('[data-mode]');
  const itemsEls = Array.from(root.querySelectorAll('[data-item]'));
  const ac = new AbortController();
  const signal = ac.signal;
  let multi = false;

  function label() {
    const open = itemsEls.filter((item) => item.classList.contains('is-open'));
    if (!open.length) return 'ALL CLOSED';
    if (open.length === 1) {
      const index = itemsEls.indexOf(open[0]) + 1;
      return 'OPEN · ' + index + ' / 3';
    }
    return 'OPEN · ' + open.length + ' PANELS';
  }

  function setPanel(item, open) {
    const panel = item.querySelector('[data-panel]');
    const head = item.querySelector('[data-head]');
    item.classList.toggle('is-open', open);
    head.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.style.height = open ? panel.scrollHeight + 'px' : '0px';
    if (open) {
      window.setTimeout(() => {
        if (item.classList.contains('is-open')) panel.style.height = 'auto';
      }, 360);
    }
  }

  itemsEls.forEach((item) => {
    item.querySelector('[data-head]').addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      if (!multi) itemsEls.forEach((other) => { if (other !== item) setPanel(other, false); });
      setPanel(item, willOpen);
      read.textContent = label();
      stage.dataset.open = String(itemsEls.filter((el) => el.classList.contains('is-open')).length);
    }, { signal });
  });

  modeBtn.addEventListener('click', () => {
    multi = !multi;
    modeBtn.setAttribute('aria-pressed', multi ? 'true' : 'false');
    modeBtn.textContent = 'Mode · ' + (multi ? 'multi' : 'single');
    stage.dataset.mode = multi ? 'multi' : 'single';
    read.textContent = label();
  }, { signal });

  stage.dataset.mode = 'single';
  stage.dataset.open = '0';
  return () => {
    ac.abort();
    itemsEls.forEach((item) => {
      const panel = item.querySelector('[data-panel]');
      if (panel) panel.style.height = '';
    });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-ac',
  componentName: 'Accordion'
});

export const mount = component.mount;
export const code = component.code;
export default component;

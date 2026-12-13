import { define } from '../_kit.js';

/* 12 — Toggle switch
   Three tactile switches with an overshooting thumb, aria-checked,
   Space and Enter support, and a still fallback under reduced motion. */

export const meta = {
  slug: 'toggle-switch',
  name: 'Toggle switch',
  group: 'Controls & Feedback',
  blurb: 'Springy switches that snap over with a small overshoot, answer Space and Enter, keep aria-checked honest, and sit still under reduced motion.',
  hint: 'click two, then tab and press Space'
};

const rows = [
  ['motion', 'Reduced motion', 'Fades and movement drop to a minimum.', true],
  ['digest', 'Weekly digest', 'One email on Friday, nothing else.', true],
  ['beta', 'Beta channel', 'New components arrive early and unfinished.', false]
];

const html = `
<div class="gx-tg__stage" data-stage>
  <div class="gx-tg__bar">
    <span class="gx-tg__brand">PREFERENCES</span>
    <span class="gx-tg__read" data-read>2 ON · 1 OFF</span>
  </div>

  <div class="gx-tg__list">
${rows.map(([key, title, copy, on]) => `    <div class="gx-tg__row" data-row="${key}">
      <div class="gx-tg__text"><b>${title}</b><span>${copy}</span></div>
      <button class="gx-tg__sw${on ? ' is-on' : ''}" type="button" role="switch" aria-checked="${on ? 'true' : 'false'}" data-switch="${key}" aria-label="${title}">
        <span class="gx-tg__thumb" aria-hidden="true"></span>
      </button>
    </div>`).join('\n')}
  </div>

  <p class="gx-tg__hint">Two of the three start on. Space and Enter both flip them.</p>
</div>
`;

const css = `
.gx-tg{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-tg *,.gx-tg *::before,.gx-tg *::after{box-sizing:border-box}
.gx-tg__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-tg__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-tg__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-tg__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#35E0D0}
.gx-tg__list{padding:6px 14px;display:flex;flex-direction:column}
.gx-tg__row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 0;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-tg__row:last-child{border-bottom:0}
.gx-tg__text b{display:block;font-size:11.5px;font-weight:500;letter-spacing:-.01em;margin-bottom:2px}
.gx-tg__text span{display:block;font-size:10px;line-height:1.45;color:#8593A3}
.gx-tg__sw{appearance:none;flex:none;width:38px;height:21px;padding:2px;border-radius:999px;cursor:pointer;
  border:1px solid rgba(226,238,250,.2);background:#1A222B;position:relative;
  transition:background .28s,border-color .28s}
.gx-tg__sw:hover{border-color:rgba(226,238,250,.36)}
.gx-tg__sw:focus-visible{outline:2px solid #35E0D0;outline-offset:2px}
.gx-tg__thumb{display:block;width:15px;height:15px;border-radius:50%;background:#8593A3;
  transform:translateX(0);transition:transform .42s cubic-bezier(.34,1.56,.64,1),background .28s}
.gx-tg__sw.is-on{border-color:rgba(53,224,208,.75);background:rgba(53,224,208,.22)}
.gx-tg__sw.is-on .gx-tg__thumb{transform:translateX(17px);background:#35E0D0;
  box-shadow:0 0 0 3px rgba(53,224,208,.16)}
.gx-tg__sw:active .gx-tg__thumb{width:18px}
.gx-tg__hint{margin:auto 0 0;padding:10px 14px 13px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7.5px;letter-spacing:.1em;color:#5C6B7C;text-transform:uppercase}
@media (prefers-reduced-motion:reduce){
  .gx-tg__thumb{transition:none}
  .gx-tg__sw:active .gx-tg__thumb{width:15px}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">PREFERENCES</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#35E0D0]" data-read>2 ON · 1 OFF</span>
  </div>
  <div class="flex flex-col px-3.5 py-1.5">
${rows.map(([key, title, copy, on]) => `    <div class="gx-tg__row flex items-center justify-between gap-3.5 border-b border-[rgba(226,238,250,0.1)] py-3 last:border-0" data-row="${key}">
      <div><b class="mb-0.5 block text-[11.5px] font-medium">${title}</b><span class="block text-[10px] leading-snug text-[#8593A3]">${copy}</span></div>
      <button class="gx-tg__sw relative h-[21px] w-[38px] shrink-0 rounded-full border border-[rgba(226,238,250,0.2)] bg-[#1A222B] p-0.5${on ? ' is-on' : ''}" type="button" role="switch" aria-checked="${on ? 'true' : 'false'}" data-switch="${key}" aria-label="${title}">
        <span class="gx-tg__thumb block h-[15px] w-[15px] rounded-full bg-[#8593A3]" aria-hidden="true"></span>
      </button>
    </div>`).join('\n')}
  </div>
  <p class="m-0 mt-auto px-3.5 py-3 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#5C6B7C]">Two of the three start on. Space and Enter both flip them.</p>
</div>
`;

const twCss = `
div[data-gx="toggle-switch"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-tg__thumb{transition:transform .42s cubic-bezier(.34,1.56,.64,1),background .28s;margin:0}
.gx-tg__sw.is-on{border-color:rgba(53,224,208,0.75);background:rgba(53,224,208,0.22)}
.gx-tg__sw.is-on .gx-tg__thumb{transform:translateX(17px);background:#35E0D0;box-shadow:0 0 0 3px rgba(53,224,208,0.16)}
.gx-tg__sw:active .gx-tg__thumb{width:18px}
@media (prefers-reduced-motion:reduce){.gx-tg__thumb{transition:none}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const read = root.querySelector('[data-read]');
  const switches = Array.from(root.querySelectorAll('[data-switch]'));
  const ac = new AbortController();
  const signal = ac.signal;

  function refresh() {
    const on = switches.filter((sw) => sw.getAttribute('aria-checked') === 'true').length;
    read.textContent = on + ' ON · ' + (switches.length - on) + ' OFF';
    stage.dataset.on = String(on);
  }

  switches.forEach((sw) => {
    const flip = () => {
      const next = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', next ? 'true' : 'false');
      sw.classList.toggle('is-on', next);
      refresh();
    };
    sw.addEventListener('click', flip, { signal });
    sw.addEventListener('keydown', (event) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        flip();
      }
    }, { signal });
  });

  refresh();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-tg',
  componentName: 'ToggleSwitch'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 05 — Mega menu
   A full-width dropdown with three link columns and a featured slot.
   Opens on click or hover, ArrowDown walks the links, Escape closes. */

export const meta = {
  slug: 'mega-menu',
  name: 'Mega menu',
  group: 'Overlays & Navigation',
  blurb: 'A wide three-column dropdown with a featured slot, opened by click or hover, walked with the arrow keys and dismissed with Escape.',
  hint: 'open Product, then use the arrow keys'
};

const html = `
<div class="gx-mm__stage" data-stage>
  <div class="gx-mm__bar">
    <span class="gx-mm__brand">NORTHWIND</span>
    <nav class="gx-mm__nav" aria-label="Main">
      <button class="gx-mm__trigger" type="button" data-menu="product" aria-expanded="false">Product</button>
      <button class="gx-mm__trigger" type="button" data-menu="resources" aria-expanded="false">Resources</button>
      <button class="gx-mm__trigger" type="button" data-menu="pricing" aria-expanded="false">Pricing</button>
    </nav>
    <span class="gx-mm__read" data-read>MENU CLOSED</span>
  </div>

  <div class="gx-mm__panel" data-panel hidden>
    <div class="gx-mm__cols" data-cols></div>
    <aside class="gx-mm__feat" data-feat>
      <p class="gx-mm__featEyebrow" data-featEyebrow>NEW</p>
      <p class="gx-mm__featTitle" data-featTitle>Edge previews</p>
      <p class="gx-mm__featCopy" data-featCopy>Every branch gets a link in about twenty seconds.</p>
      <span class="gx-mm__featCta" data-featCta>Read the note <i aria-hidden="true">→</i></span>
    </aside>
  </div>

  <div class="gx-mm__page">
    <p class="gx-mm__kicker">DASHBOARD / OVERVIEW</p>
    <p class="gx-mm__title">Five builds running</p>
    <div class="gx-mm__bars">
      <i data-bar="62"></i><i data-bar="38"></i><i data-bar="81"></i><i data-bar="47"></i>
    </div>
  </div>
</div>
`;

const css = `
.gx-mm{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-mm *,.gx-mm *::before,.gx-mm *::after{box-sizing:border-box}
.gx-mm__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-mm__bar{display:flex;align-items:center;gap:12px;padding:10px 13px;border-bottom:1px solid rgba(226,238,250,.1)}
.gx-mm__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.18em;color:#E9EFF6}
.gx-mm__nav{display:flex;gap:1px;margin-left:6px}
.gx-mm__trigger{appearance:none;border:0;background:transparent;color:#8593A3;font-size:10.5px;
  padding:6px 8px;border-radius:2px;cursor:pointer;transition:color .2s,background .2s}
.gx-mm__trigger:hover{color:#E9EFF6;background:#171E26}
.gx-mm__trigger[aria-expanded="true"]{color:#8FF3E9;background:rgba(53,224,208,.1)}
.gx-mm__read{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.1em;color:#5C6B7C}
.gx-mm__panel{position:absolute;left:10px;right:10px;top:47px;z-index:4;display:grid;
  grid-template-columns:2.15fr 1fr;gap:16px;padding:16px;
  background:#121822;border:1px solid rgba(226,238,250,.16);border-top:2px solid #35E0D0;
  box-shadow:0 26px 60px rgba(0,0,0,.55);border-radius:0 0 4px 4px;
  animation:gx-mm-in .26s cubic-bezier(.16,1,.3,1) both}
.gx-mm__panel[hidden]{display:none}
.gx-mm__cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.gx-mm__colTitle{margin:0 0 8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.16em;color:#5C6B7C;text-transform:uppercase}
.gx-mm__link{display:block;padding:5px 6px;margin-left:-6px;border-radius:2px;color:#B6C2CF;font-size:11px;
  text-decoration:none;transition:background .16s,color .16s;outline-offset:0}
.gx-mm__link:hover,.gx-mm__link:focus-visible{background:#1B232C;color:#E9EFF6}
.gx-mm__link:focus-visible{outline:1px solid #35E0D0}
.gx-mm__feat{background:#0D1319;border:1px solid rgba(226,238,250,.1);padding:12px;display:flex;
  flex-direction:column;gap:4px}
.gx-mm__featEyebrow{margin:0 0 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.18em;color:#35E0D0}
.gx-mm__featTitle{margin:0;font-size:13px;letter-spacing:-.02em;font-weight:500}
.gx-mm__featCopy{margin:0;font-size:10px;line-height:1.5;color:#8593A3;flex:1}
.gx-mm__featCta{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;
  color:#8FF3E9;display:flex;align-items:center;gap:5px}
.gx-mm__featCta i{font-style:normal;transition:transform .2s}
.gx-mm__feat:hover .gx-mm__featCta i{transform:translateX(3px)}
.gx-mm__page{padding:20px 15px}
.gx-mm__kicker{margin:0 0 7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.18em;color:#5C6B7C}
.gx-mm__title{margin:0 0 16px;font-size:20px;letter-spacing:-.035em;font-weight:500}
.gx-mm__bars{display:flex;align-items:flex-end;gap:6px;height:78px}
.gx-mm__bars i{flex:1;background:linear-gradient(180deg,rgba(53,224,208,.55),rgba(53,224,208,.08));
  border-top:1px solid #35E0D0;min-height:6px}
@keyframes gx-mm-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
@media (max-width:520px){.gx-mm__panel{grid-template-columns:1fr}.gx-mm__feat{display:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center gap-3 border-b border-[rgba(226,238,250,0.1)] px-[13px] py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.18em]">NORTHWIND</span>
    <nav class="ml-1.5 flex gap-px" aria-label="Main">
      <button class="rounded-sm px-2 py-1.5 text-[10.5px] text-[#8593A3] hover:bg-[#171E26] hover:text-[#E9EFF6]" type="button" data-menu="product" aria-expanded="false">Product</button>
      <button class="rounded-sm px-2 py-1.5 text-[10.5px] text-[#8593A3] hover:bg-[#171E26] hover:text-[#E9EFF6]" type="button" data-menu="resources" aria-expanded="false">Resources</button>
      <button class="rounded-sm px-2 py-1.5 text-[10.5px] text-[#8593A3] hover:bg-[#171E26] hover:text-[#E9EFF6]" type="button" data-menu="pricing" aria-expanded="false">Pricing</button>
    </nav>
    <span class="ml-auto font-mono text-[7.5px] tracking-[0.1em] text-[#5C6B7C]" data-read>MENU CLOSED</span>
  </div>
  <div class="gx-mm__panel absolute inset-x-2.5 top-[47px] z-[4] grid grid-cols-[2.15fr_1fr] gap-4 rounded-b border border-t-2 border-[rgba(226,238,250,0.16)] border-t-[#35E0D0] bg-[#121822] p-4 shadow-[0_26px_60px_rgba(0,0,0,0.55)]" data-panel hidden>
    <div class="grid grid-cols-3 gap-3.5" data-cols></div>
    <aside class="flex flex-col gap-1 border border-[rgba(226,238,250,0.1)] bg-[#0D1319] p-3" data-feat>
      <p class="mb-1 font-mono text-[7px] tracking-[0.18em] text-[#35E0D0]" data-featEyebrow>NEW</p>
      <p class="m-0 text-[13px] font-medium tracking-[-0.02em]" data-featTitle>Edge previews</p>
      <p class="m-0 flex-1 text-[10px] leading-snug text-[#8593A3]" data-featCopy>Every branch gets a link in about twenty seconds.</p>
      <span class="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.08em] text-[#8FF3E9]" data-featCta>Read the note <i aria-hidden="true">→</i></span>
    </aside>
  </div>
  <div class="px-[15px] py-5">
    <p class="mb-2 font-mono text-[8px] tracking-[0.18em] text-[#5C6B7C]">DASHBOARD / OVERVIEW</p>
    <p class="mb-4 text-[20px] font-medium tracking-[-0.035em]">Five builds running</p>
    <div class="flex h-[78px] items-end gap-1.5">
      <i class="min-h-[6px] flex-1 border-t border-[#35E0D0] bg-gradient-to-b from-[rgba(53,224,208,0.55)] to-[rgba(53,224,208,0.08)]"></i>
      <i class="min-h-[6px] flex-1 border-t border-[#35E0D0] bg-gradient-to-b from-[rgba(53,224,208,0.55)] to-[rgba(53,224,208,0.08)]"></i>
      <i class="min-h-[6px] flex-1 border-t border-[#35E0D0] bg-gradient-to-b from-[rgba(53,224,208,0.55)] to-[rgba(53,224,208,0.08)]"></i>
      <i class="min-h-[6px] flex-1 border-t border-[#35E0D0] bg-gradient-to-b from-[rgba(53,224,208,0.55)] to-[rgba(53,224,208,0.08)]"></i>
    </div>
  </div>
</div>
`;

const twCss = `
div[data-gx="mega-menu"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-mm__trigger[aria-expanded="true"]{color:#8FF3E9;background:rgba(53,224,208,0.1)}
.gx-mm__panel[hidden]{display:none}
.gx-mm__link{display:block;padding:5px 6px;margin-left:-6px;border-radius:2px;font-size:11px;color:#B6C2CF;text-decoration:none}
.gx-mm__link:hover{background:#1B232C;color:#E9EFF6}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const panel = root.querySelector('[data-panel]');
  const cols = root.querySelector('[data-cols]');
  const read = root.querySelector('[data-read]');
  const triggers = Array.from(root.querySelectorAll('[data-menu]'));
  const ac = new AbortController();
  const signal = ac.signal;

  const DATA = {
    product: {
      columns: [
        { title: 'Build', links: ['Components', 'Design tokens', 'Theme studio'] },
        { title: 'Ship', links: ['Deployments', 'Preview links', 'Rollbacks'] },
        { title: 'Measure', links: ['Events', 'Funnels', 'Weekly report'] }
      ],
      feature: ['NEW', 'Edge previews', 'Every branch gets a link in about twenty seconds.', 'Read the note']
    },
    resources: {
      columns: [
        { title: 'Learn', links: ['Docs', 'Guides', 'Changelog'] },
        { title: 'Community', links: ['Forum', 'Office hours', 'Showcase'] }
      ],
      feature: ['PACK', 'The 30-part set', 'Everything in this preview, in one folder.', 'Open the index']
    },
    pricing: {
      columns: [
        { title: 'Plans', links: ['Free', 'Studio', 'Agency'] }
      ],
      feature: ['STUDIO', 'Eighteen a month', 'Unlimited previews and five seats.', 'Compare plans']
    }
  };

  let openKey = null;

  function render(key) {
    const data = DATA[key];
    cols.innerHTML = data.columns.map((col) =>
      '<div><p class="gx-mm__colTitle">' + col.title + '</p>' +
      col.links.map((link) => '<a class="gx-mm__link" href="#" data-link>' + link + '</a>').join('') +
      '</div>'
    ).join('');
    root.querySelector('[data-featEyebrow]').textContent = data.feature[0];
    root.querySelector('[data-featTitle]').textContent = data.feature[1];
    root.querySelector('[data-featCopy]').textContent = data.feature[2];
    root.querySelector('[data-featCta]').firstChild.textContent = data.feature[3] + ' ';
  }

  function openMenu(key) {
    openKey = key;
    render(key);
    panel.hidden = false;
    panel.dataset.menu = key;
    stage.dataset.state = 'open';
    read.textContent = 'MENU · ' + key.toUpperCase();
    triggers.forEach((btn) => btn.setAttribute('aria-expanded', btn.dataset.menu === key ? 'true' : 'false'));
  }

  function closeMenu(focusTrigger, message) {
    if (!openKey) return;
    const key = openKey;
    openKey = null;
    panel.hidden = true;
    stage.dataset.state = 'closed';
    read.textContent = message || 'MENU CLOSED';
    triggers.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    if (focusTrigger) {
      const btn = triggers.find((item) => item.dataset.menu === key);
      if (btn) btn.focus();
    }
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (openKey === btn.dataset.menu) closeMenu();
      else openMenu(btn.dataset.menu);
    }, { signal });

    btn.addEventListener('pointerenter', () => {
      if (openKey && openKey !== btn.dataset.menu) openMenu(btn.dataset.menu);
    }, { signal });

    btn.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowDown') return;
      event.preventDefault();
      openMenu(btn.dataset.menu);
      window.setTimeout(() => {
        const first = panel.querySelector('[data-link]');
        if (first) first.focus();
      }, 30);
    }, { signal });
  });

  panel.addEventListener('keydown', (event) => {
    const links = Array.from(panel.querySelectorAll('[data-link]'));
    const index = links.indexOf(document.activeElement);
    if (event.key === 'Escape') {
      event.stopPropagation();
      closeMenu(true);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      links[Math.min(links.length - 1, index + 1)].focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      links[Math.max(0, index - 1)].focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      links[0].focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      links[links.length - 1].focus();
    }
  }, { signal });

  panel.addEventListener('click', (event) => {
    const link = event.target.closest('[data-link]');
    if (!link) return;
    event.preventDefault();
    closeMenu(false, 'PICKED · ' + link.textContent.toUpperCase());
  }, { signal });

  document.addEventListener('click', (event) => {
    if (!openKey) return;
    if (stage.contains(event.target)) return;
    closeMenu(false);
  }, { signal });

  stage.dataset.state = 'closed';
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-mm',
  componentName: 'MegaMenu'
});

export const mount = component.mount;
export const code = component.code;
export default component;

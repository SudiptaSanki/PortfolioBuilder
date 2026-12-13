import { define } from '../_kit.js';

/* 16 — Breadcrumbs
   The trail keeps the first steps and the last step on screen, and
   folds everything between them into an ellipsis menu as the width
   tightens. */

export const meta = {
  slug: 'breadcrumbs',
  name: 'Breadcrumbs',
  group: 'Controls & Feedback',
  blurb: 'A path that keeps the first steps and the current page, folding the middle into an ellipsis menu when the row runs out of room.',
  hint: 'open the ellipsis, then narrow the card'
};

const trail = ['Home', 'Projects', 'Winter catalogue', 'Plates', 'Riso', 'Proof 04'];

const html = `
<div class="gx-bc__stage" data-stage>
  <div class="gx-bc__bar">
    <span class="gx-bc__brand">DIRECTORY</span>
    <span class="gx-bc__read" data-read>PATH · 6 STEPS</span>
  </div>

  <nav class="gx-bc__nav" aria-label="Breadcrumb">
    <ol class="gx-bc__trail" data-trail>
${trail.map((label, index) => `      <li class="gx-bc__crumb" data-crumb="${index}">${index === trail.length - 1 ? `<span aria-current="page">${label}</span>` : `<a href="#" data-link>${label}</a>`}</li>`).join('\n')}
      <li class="gx-bc__more" data-moreLi hidden>
        <button class="gx-bc__moreBtn" type="button" data-more aria-expanded="false" aria-label="Show hidden steps">···</button>
        <div class="gx-bc__menu" data-menu hidden></div>
      </li>
    </ol>
  </nav>

  <div class="gx-bc__page">
    <p class="gx-bc__kicker">PROOF 04 / RISO</p>
    <p class="gx-bc__title">Blue plate, second pull</p>
    <p class="gx-bc__copy">The trail above holds six steps. Drag the window narrower and the middle ones move into the menu.</p>
  </div>
</div>
`;

const css = `
.gx-bc{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bc *,.gx-bc *::before,.gx-bc *::after{box-sizing:border-box}
.gx-bc__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-bc__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-bc__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-bc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#35E0D0}
.gx-bc__nav{padding:16px 14px 0;min-width:0}
.gx-bc__trail{list-style:none;display:flex;align-items:center;gap:0;margin:0;padding:0;min-width:0;
  font-size:10.5px;flex-wrap:nowrap}
.gx-bc__crumb{display:flex;align-items:center;min-width:0}
.gx-bc__crumb + .gx-bc__crumb:before,.gx-bc__more + .gx-bc__crumb:before,.gx-bc__crumb + .gx-bc__more:before{
  content:"/";color:#3A4753;padding:0 5px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px}
.gx-bc__crumb a{color:#8593A3;text-decoration:none;white-space:nowrap;padding:2px 0;transition:color .2s}
.gx-bc__crumb a:hover{color:#8FF3E9}
.gx-bc__crumb span{color:#E9EFF6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gx-bc__crumb.is-hidden{display:none}
.gx-bc__more{position:relative;display:flex;align-items:center}
.gx-bc__more[hidden]{display:none}
.gx-bc__moreBtn{appearance:none;border:1px solid transparent;background:transparent;color:#8593A3;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.04em;cursor:pointer;
  padding:1px 4px;border-radius:2px;line-height:1.2;transition:color .2s,border-color .2s}
.gx-bc__moreBtn:hover{color:#E9EFF6;border-color:rgba(226,238,250,.24)}
.gx-bc__moreBtn[aria-expanded="true"]{color:#8FF3E9;border-color:rgba(53,224,208,.5)}
.gx-bc__menu{position:absolute;top:calc(100% + 10px);left:-6px;z-index:6;min-width:150px;padding:5px;
  background:#161C25;border:1px solid rgba(226,238,250,.18);border-top:2px solid #35E0D0;
  border-radius:3px;box-shadow:0 18px 40px rgba(0,0,0,.55)}
.gx-bc__menu[hidden]{display:none}
.gx-bc__menu button{appearance:none;display:block;width:100%;text-align:left;border:0;background:transparent;
  color:#B6C2CF;font-family:inherit;font-size:10.5px;padding:6px 8px;border-radius:2px;cursor:pointer}
.gx-bc__menu button:hover{background:#1F2731;color:#E9EFF6}
.gx-bc__page{padding:22px 14px}
.gx-bc__kicker{margin:0 0 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.18em;
  color:#5C6B7C}
.gx-bc__title{margin:0 0 8px;font-size:19px;letter-spacing:-.035em;font-weight:500}
.gx-bc__copy{margin:0;font-size:10.5px;line-height:1.6;color:#8593A3;max-width:34ch}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">DIRECTORY</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#35E0D0]" data-read>PATH · 6 STEPS</span>
  </div>
  <nav class="min-w-0 px-3.5 pt-4" aria-label="Breadcrumb">
    <ol class="gx-bc__trail m-0 flex list-none items-center p-0 text-[10.5px]" data-trail>
${trail.map((label, index) => `      <li class="flex items-center" data-crumb="${index}">${index === trail.length - 1 ? `<span class="overflow-hidden text-ellipsis whitespace-nowrap text-[#E9EFF6]">${label}</span>` : `<a class="whitespace-nowrap text-[#8593A3] no-underline hover:text-[#8FF3E9]" href="#" data-link>${label}</a>`}</li>`).join('\n')}
      <li class="relative flex items-center" data-moreLi hidden>
        <button class="rounded-sm border border-transparent px-1 py-px font-mono text-[9px] text-[#8593A3] hover:text-[#E9EFF6]" type="button" data-more aria-expanded="false" aria-label="Show hidden steps">···</button>
        <div class="gx-bc__menu absolute left-[-6px] top-[calc(100%+10px)] z-[6] min-w-[150px] rounded-sm border border-[rgba(226,238,250,0.18)] border-t-2 border-t-[#35E0D0] bg-[#161C25] p-1 shadow-[0_18px_40px_rgba(0,0,0,0.55)]" data-menu hidden></div>
      </li>
    </ol>
  </nav>
  <div class="px-3.5 py-5">
    <p class="mb-1.5 font-mono text-[8px] tracking-[0.18em] text-[#5C6B7C]">PROOF 04 / RISO</p>
    <p class="mb-2 text-[19px] font-medium tracking-[-0.035em]">Blue plate, second pull</p>
    <p class="m-0 max-w-[34ch] text-[10.5px] leading-relaxed text-[#8593A3]">The trail above holds six steps. Drag the window narrower and the middle ones move into the menu.</p>
  </div>
</div>
`;

const twCss = `
div[data-gx="breadcrumbs"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bc__crumb + .gx-bc__crumb:before,.gx-bc__more + .gx-bc__crumb:before,.gx-bc__crumb + .gx-bc__more:before{content:"/";color:#3A4753;padding:0 5px;font-family:'Commit Mono',monospace;font-size:8px}
.gx-bc__crumb.is-hidden{display:none}
.gx-bc__more[hidden]{display:none}
.gx-bc__menu[hidden]{display:none}
.gx-bc__menu button{display:block;width:100%;text-align:left;border:0;background:transparent;padding:6px 8px;border-radius:2px;font-size:10.5px;color:#B6C2CF;cursor:pointer}
.gx-bc__menu button:hover{background:#1F2731;color:#E9EFF6}
.gx-bc__moreBtn[aria-expanded="true"]{color:#8FF3E9;border-color:rgba(53,224,208,0.5)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const trailEl = root.querySelector('[data-trail]');
  const moreLi = root.querySelector('[data-moreLi]');
  const moreBtn = root.querySelector('[data-more]');
  const menu = root.querySelector('[data-menu]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const crumbs = Array.from(root.querySelectorAll('[data-crumb]'));

  function hiddenList() {
    return crumbs.filter((crumb) => crumb.classList.contains('is-hidden'));
  }

  function layout() {
    const width = stage.clientWidth;
    const total = crumbs.length;
    const visible = width < 360 ? 3 : width < 460 ? 4 : 5;
    const keepFront = visible - 1;
    crumbs.forEach((crumb, index) => {
      const show = index < keepFront || index === total - 1;
      crumb.classList.toggle('is-hidden', !show);
    });
    const hidden = hiddenList();
    const last = crumbs[crumbs.length - 1];
    if (last && last.previousElementSibling !== moreLi) {
      last.parentElement.insertBefore(moreLi, last);
    }
    moreLi.hidden = hidden.length === 0;
    stage.dataset.visible = String(total - hidden.length);
    menu.innerHTML = hidden
      .map((crumb) => '<button type="button" data-jump="' + crumb.dataset.crumb + '">' + crumb.textContent.trim() + '</button>')
      .join('');
    read.textContent = hidden.length ? 'PATH · ' + hidden.length + ' FOLDED' : 'PATH · ' + total + ' STEPS';
    if (!hidden.length) closeMenu();
  }

  function openMenu() {
    menu.hidden = false;
    moreBtn.setAttribute('aria-expanded', 'true');
    if (menu.firstElementChild) menu.firstElementChild.focus();
  }

  function closeMenu() {
    menu.hidden = true;
    moreBtn.setAttribute('aria-expanded', 'false');
  }

  moreBtn.addEventListener('click', () => {
    if (menu.hidden) openMenu();
    else closeMenu();
  }, { signal });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      event.stopPropagation();
      closeMenu();
      moreBtn.focus();
    }
  }, { signal });

  menu.addEventListener('click', (event) => {
    const button = event.target.closest('[data-jump]');
    if (!button) return;
    read.textContent = '→ ' + button.textContent.trim().toUpperCase();
    closeMenu();
  }, { signal });

  document.addEventListener('click', (event) => {
    if (menu.hidden) return;
    if (moreLi.contains(event.target)) return;
    closeMenu();
  }, { signal });

  root.querySelectorAll('[data-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      read.textContent = '→ ' + link.textContent.trim().toUpperCase();
    }, { signal });
  });

  let raf = 0;
  const observer = new ResizeObserver(() => {
    window.cancelAnimationFrame(raf);
    raf = window.requestAnimationFrame(layout);
  });
  observer.observe(stage);

  layout();
  return () => {
    ac.abort();
    observer.disconnect();
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-bc',
  componentName: 'Breadcrumbs'
});

export const mount = component.mount;
export const code = component.code;
export default component;

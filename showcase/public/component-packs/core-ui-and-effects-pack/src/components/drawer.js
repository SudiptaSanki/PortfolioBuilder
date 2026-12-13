import { define } from '../_kit.js';

/* 02 — Drawer
   One panel that slides in from either edge, with a scrim, a close
   button, Escape, and a title that follows the side you opened. */

export const meta = {
  slug: 'drawer',
  name: 'Drawer',
  group: 'Overlays & Navigation',
  blurb: 'A slide-over that enters from the left or the right, dims the page behind it, and closes on Escape, the scrim, or its own button.',
  hint: 'open a side, then press Escape'
};

const html = `
<div class="gx-dr__stage" data-stage>
  <div class="gx-dr__bar">
    <button class="gx-dr__side" type="button" data-side="left" aria-expanded="false">Left panel</button>
    <span class="gx-dr__read" data-read>DRAWER CLOSED</span>
    <button class="gx-dr__side" type="button" data-side="right" aria-expanded="false">Right panel</button>
  </div>

  <div class="gx-dr__page">
    <p class="gx-dr__kicker">INBOX / 08</p>
    <p class="gx-dr__title">Fri, 08 Dec</p>
    <ul class="gx-dr__list">
      <li><span>Kaia Mendes</span><em>Proofs for the winter set</em></li>
      <li><span>Studio board</span><em>Weekly review moved to 16:30</em></li>
      <li><span>Ottoline</span><em>Two tickets held under your name</em></li>
    </ul>
  </div>

  <div class="gx-dr__scrim" data-scrim></div>

  <aside class="gx-dr__panel" data-panel data-side="right" aria-label="Side drawer">
    <div class="gx-dr__head">
      <span class="gx-dr__panelTitle" data-panelTitle>Notifications</span>
      <button class="gx-dr__close" type="button" data-close aria-label="Close drawer">
        <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </button>
    </div>
    <nav class="gx-dr__nav" data-nav>
      <a href="#" data-item>Today</a>
      <a href="#" data-item>Starred</a>
      <a href="#" data-item>Drafts</a>
      <a href="#" data-item>Archive</a>
    </nav>
    <div class="gx-dr__detail" data-detail hidden>
      <p class="gx-dr__kicker">THREAD 02</p>
      <p class="gx-dr__detailTitle">Weekly review moved to 16:30</p>
      <p class="gx-dr__detailCopy">Sana pushed the slot half an hour so the print proofs could land first.</p>
    </div>
    <div class="gx-dr__foot"><span data-foot>4 folders</span></div>
  </aside>
</div>
`;

const css = `
.gx-dr{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-dr *,.gx-dr *::before,.gx-dr *::after{box-sizing:border-box}
.gx-dr__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-dr__bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-dr__side{appearance:none;border:1px solid rgba(226,238,250,.16);background:transparent;color:#B6C2CF;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.1em;text-transform:uppercase;
  padding:6px 9px;border-radius:2px;cursor:pointer;transition:color .2s,border-color .2s}
.gx-dr__side:hover{color:#E9EFF6;border-color:rgba(158,140,255,.6)}
.gx-dr__side[aria-expanded="true"]{color:#C9BFFF;border-color:#9E8CFF;background:rgba(158,140,255,.1)}
.gx-dr__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#5C6B7C}
.gx-dr__page{padding:20px 16px;flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}
.gx-dr__kicker{margin:0 0 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.2em;color:#5C6B7C}
.gx-dr__title{margin:0 0 14px;font-size:19px;letter-spacing:-.03em;font-weight:500}
.gx-dr__list{list-style:none;margin:0;padding:0;display:grid;gap:1px;background:rgba(226,238,250,.07);
  border:1px solid rgba(226,238,250,.07)}
.gx-dr__list li{background:#0E1319;padding:9px 11px;display:flex;justify-content:space-between;gap:10px}
.gx-dr__list span{font-size:11px}
.gx-dr__list em{font-style:normal;font-size:10px;color:#5C6B7C;text-align:right}
.gx-dr__scrim{position:absolute;inset:0;background:rgba(4,7,10,.55);opacity:0;pointer-events:none;
  transition:opacity .3s}
.gx-dr__scrim.is-on{opacity:1;pointer-events:auto}
.gx-dr__panel{position:absolute;top:0;bottom:0;z-index:3;width:236px;display:flex;flex-direction:column;
  background:#11161C;border-right:1px solid rgba(226,238,250,.16);
  box-shadow:20px 0 50px rgba(0,0,0,.5);transform:translateX(-102%);
  transition:transform .4s cubic-bezier(.16,1,.3,1)}
.gx-dr__panel[data-side="right"]{left:auto;right:0;border-right:0;border-left:1px solid rgba(226,238,250,.16);
  box-shadow:-20px 0 50px rgba(0,0,0,.5);transform:translateX(102%)}
.gx-dr__panel.is-open{transform:none}
.gx-dr__head{display:flex;align-items:center;justify-content:space-between;padding:12px 13px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-dr__panelTitle{font-size:12px;font-weight:500;letter-spacing:-.01em}
.gx-dr__close{appearance:none;border:1px solid rgba(226,238,250,.16);background:transparent;color:#8593A3;
  width:22px;height:22px;display:grid;place-items:center;border-radius:2px;cursor:pointer}
.gx-dr__close:hover{color:#E9EFF6;border-color:rgba(226,238,250,.4)}
.gx-dr__nav{display:flex;flex-direction:column;padding:8px}
.gx-dr__nav a{color:#B6C2CF;font-size:11.5px;padding:8px 8px;border-radius:2px;text-decoration:none;
  transition:background .2s,color .2s}
.gx-dr__nav a:hover{background:#171E26;color:#E9EFF6}
.gx-dr__detail{padding:8px 13px}
.gx-dr__detail[hidden]{display:none}
.gx-dr__detailTitle{margin:0 0 6px;font-size:12.5px;line-height:1.3;letter-spacing:-.015em}
.gx-dr__detailCopy{margin:0;font-size:10.5px;line-height:1.55;color:#8593A3}
.gx-dr__foot{margin-top:auto;padding:10px 13px;border-top:1px solid rgba(226,238,250,.1);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;color:#5C6B7C}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between gap-2 border-b border-[rgba(226,238,250,0.1)] px-3 py-2.5">
    <button class="rounded-sm border border-[rgba(226,238,250,0.16)] px-2 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-[#B6C2CF] hover:border-[rgba(158,140,255,0.6)]" type="button" data-side="left" aria-expanded="false">Left panel</button>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#5C6B7C]" data-read>DRAWER CLOSED</span>
    <button class="rounded-sm border border-[rgba(226,238,250,0.16)] px-2 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-[#B6C2CF] hover:border-[rgba(158,140,255,0.6)]" type="button" data-side="right" aria-expanded="false">Right panel</button>
  </div>
  <div class="px-4 py-5">
    <p class="mb-1.5 font-mono text-[8px] tracking-[0.2em] text-[#5C6B7C]">INBOX / 08</p>
    <p class="mb-3.5 text-[19px] font-medium tracking-[-0.03em]">Fri, 08 Dec</p>
    <ul class="grid list-none gap-px border border-[rgba(226,238,250,0.07)] bg-[rgba(226,238,250,0.07)] p-0">
      <li class="flex justify-between gap-2.5 bg-[#0E1319] px-2.5 py-2"><span class="text-[11px]">Kaia Mendes</span><em class="text-right text-[10px] not-italic text-[#5C6B7C]">Proofs for the winter set</em></li>
      <li class="flex justify-between gap-2.5 bg-[#0E1319] px-2.5 py-2"><span class="text-[11px]">Studio board</span><em class="text-right text-[10px] not-italic text-[#5C6B7C]">Weekly review moved to 16:30</em></li>
      <li class="flex justify-between gap-2.5 bg-[#0E1319] px-2.5 py-2"><span class="text-[11px]">Ottoline</span><em class="text-right text-[10px] not-italic text-[#5C6B7C]">Two tickets held under your name</em></li>
    </ul>
  </div>
  <div class="gx-dr__scrim absolute inset-0 bg-[rgba(4,7,10,0.55)] opacity-0" data-scrim></div>
  <aside class="gx-dr__panel absolute inset-y-0 z-[3] flex w-[236px] flex-col border-r border-[rgba(226,238,250,0.16)] bg-[#11161C] shadow-[20px_0_50px_rgba(0,0,0,0.5)]" data-panel data-side="right" aria-label="Side drawer">
    <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3 py-3">
      <span class="text-xs font-medium" data-panelTitle>Notifications</span>
      <button class="grid h-[22px] w-[22px] place-items-center rounded-sm border border-[rgba(226,238,250,0.16)] text-[#8593A3] hover:text-[#E9EFF6]" type="button" data-close aria-label="Close drawer">✕</button>
    </div>
    <nav class="flex flex-col p-2" data-nav>
      <a class="rounded-sm px-2 py-2 text-[11.5px] text-[#B6C2CF] no-underline hover:bg-[#171E26] hover:text-[#E9EFF6]" href="#" data-item>Today</a>
      <a class="rounded-sm px-2 py-2 text-[11.5px] text-[#B6C2CF] no-underline hover:bg-[#171E26] hover:text-[#E9EFF6]" href="#" data-item>Starred</a>
      <a class="rounded-sm px-2 py-2 text-[11.5px] text-[#B6C2CF] no-underline hover:bg-[#171E26] hover:text-[#E9EFF6]" href="#" data-item>Drafts</a>
      <a class="rounded-sm px-2 py-2 text-[11.5px] text-[#B6C2CF] no-underline hover:bg-[#171E26] hover:text-[#E9EFF6]" href="#" data-item>Archive</a>
    </nav>
    <div class="px-3 py-2" data-detail hidden>
      <p class="mb-1.5 font-mono text-[8px] tracking-[0.2em] text-[#5C6B7C]">THREAD 02</p>
      <p class="mb-1.5 text-[12.5px] leading-tight tracking-[-0.015em]">Weekly review moved to 16:30</p>
      <p class="m-0 text-[10.5px] leading-relaxed text-[#8593A3]">Sana pushed the slot half an hour so the print proofs could land first.</p>
    </div>
    <div class="mt-auto border-t border-[rgba(226,238,250,0.1)] px-3 py-2.5 font-mono text-[8px] tracking-[0.12em] text-[#5C6B7C]"><span data-foot>4 folders</span></div>
  </aside>
</div>
`;

const twCss = `
div[data-gx="drawer"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-dr__panel{transform:translateX(-102%);transition:transform .4s cubic-bezier(.16,1,.3,1)}
.gx-dr__panel[data-side="right"]{transform:translateX(102%);border-right:0;border-left:1px solid rgba(226,238,250,0.16);box-shadow:-20px 0 50px rgba(0,0,0,0.5)}
.gx-dr__panel.is-open{transform:none}
.gx-dr__scrim.is-on{opacity:1;pointer-events:auto}
.gx-dr__side[aria-expanded="true"]{color:#C9BFFF;border-color:#9E8CFF;background:rgba(158,140,255,0.1)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const panel = root.querySelector('[data-panel]');
  const scrim = root.querySelector('[data-scrim]');
  const read = root.querySelector('[data-read]');
  const title = root.querySelector('[data-panelTitle]');
  const nav = root.querySelector('[data-nav]');
  const detail = root.querySelector('[data-detail]');
  const foot = root.querySelector('[data-foot]');
  const triggers = Array.from(root.querySelectorAll('[data-side]')).filter((el) => el.tagName === 'BUTTON');
  const ac = new AbortController();
  const signal = ac.signal;

  let open = false;
  let side = 'right';
  let lastFocus = null;

  function openDrawer(nextSide) {
    side = nextSide;
    open = true;
    lastFocus = document.activeElement;
    panel.dataset.side = side;
    panel.classList.add('is-open');
    scrim.classList.add('is-on');
    stage.dataset.state = 'open';
    stage.dataset.side = side;

    const isLeft = side === 'left';
    title.textContent = isLeft ? 'Browse' : 'Notifications';
    nav.hidden = !isLeft;
    detail.hidden = isLeft;
    foot.textContent = isLeft ? '4 folders' : '3 unread';
    read.textContent = 'DRAWER ' + side.toUpperCase() + ' · OPEN';
    triggers.forEach((btn) => btn.setAttribute('aria-expanded', btn.dataset.side === side ? 'true' : 'false'));
  }

  function closeDrawer(message) {
    if (!open) return;
    open = false;
    panel.classList.remove('is-open');
    scrim.classList.remove('is-on');
    stage.dataset.state = 'closed';
    read.textContent = message || 'DRAWER CLOSED';
    triggers.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (open && side === btn.dataset.side) closeDrawer();
      else openDrawer(btn.dataset.side);
    }, { signal });
  });

  scrim.addEventListener('click', closeDrawer, { signal });
  root.querySelector('[data-close]').addEventListener('click', closeDrawer, { signal });
  root.querySelectorAll('[data-item]').forEach((item) => {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      const name = item.textContent.toUpperCase();
      window.setTimeout(() => closeDrawer('PICKED · ' + name), 360);
    }, { signal });
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) {
      event.stopPropagation();
      closeDrawer();
    }
  }, { signal });

  stage.dataset.state = 'closed';
  stage.dataset.side = 'right';
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-dr',
  componentName: 'Drawer'
});

export const mount = component.mount;
export const code = component.code;
export default component;

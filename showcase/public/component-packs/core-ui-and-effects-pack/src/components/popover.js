import { define } from '../_kit.js';

/* 06 — Popover
   An anchored panel that measures the space around its trigger and
   flips above when there is no room below. Click outside or Escape. */

export const meta = {
  slug: 'popover',
  name: 'Popover',
  group: 'Overlays & Navigation',
  blurb: 'A floating panel anchored to a button. It measures the room, flips above when the bottom is tight, and closes on an outside click or Escape.',
  hint: 'open each anchor to see the flip'
};

const html = `
<div class="gx-po__stage" data-stage>
  <div class="gx-po__bar">
    <span class="gx-po__brand">FILTERS</span>
    <span class="gx-po__read" data-read>POPOVER CLOSED</span>
  </div>

  <div class="gx-po__body">
    <button class="gx-po__anchor" type="button" data-anchor="sort" data-prefer="bottom" aria-expanded="false" aria-haspopup="dialog">
      <span>Sort by</span><em data-value>Newest</em>
    </button>

    <div class="gx-po__list">
      <span class="gx-po__row"><i></i>Kerning pass</span>
      <span class="gx-po__row"><i></i>Plates, riso</span>
      <span class="gx-po__row"><i></i>Imposition tests</span>
      <span class="gx-po__row"><i></i>Colour separations</span>
    </div>

    <button class="gx-po__anchor gx-po__anchor--low" type="button" data-anchor="status" data-prefer="flip" aria-expanded="false" aria-haspopup="dialog">
      <span>Status</span><em data-value>All drafts</em>
    </button>
  </div>

  <div class="gx-po__panel" data-panel hidden>
    <p class="gx-po__head" data-head>Sort by</p>
    <div class="gx-po__options" data-options></div>
  </div>
</div>
`;

const css = `
.gx-po{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-po *,.gx-po *::before,.gx-po *::after{box-sizing:border-box}
.gx-po__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-po__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-po__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-po__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#9E8CFF}
.gx-po__body{position:relative;flex:1;padding:16px 14px;display:flex;flex-direction:column;gap:12px}
.gx-po__anchor{appearance:none;display:flex;align-items:center;justify-content:space-between;gap:12px;
  width:100%;border:1px solid rgba(226,238,250,.16);background:#0F141A;color:#E9EFF6;padding:9px 11px;
  border-radius:3px;font-size:11px;cursor:pointer;transition:border-color .2s,background .2s}
.gx-po__anchor:hover{border-color:rgba(158,140,255,.55);background:#141A21}
.gx-po__anchor[aria-expanded="true"]{border-color:#9E8CFF;background:rgba(158,140,255,.08)}
.gx-po__anchor em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;color:#8593A3}
.gx-po__anchor--low{margin-top:auto}
.gx-po__list{display:grid;gap:1px;background:rgba(226,238,250,.06);border:1px solid rgba(226,238,250,.06);
  padding:1px}
.gx-po__row{display:flex;align-items:center;gap:8px;background:#0E1319;padding:8px 10px;font-size:10.5px;color:#8593A3}
.gx-po__row i{width:3px;height:9px;background:rgba(158,140,255,.6);display:block}
.gx-po__panel{position:absolute;z-index:5;width:196px;padding:8px;background:#161C25;
  border:1px solid rgba(226,238,250,.18);border-radius:4px;box-shadow:0 20px 44px rgba(0,0,0,.55);
  animation:gx-po-in .18s ease-out both}
.gx-po__panel[hidden]{display:none}
.gx-po__panel[data-placement="bottom"]{border-top:2px solid #9E8CFF}
.gx-po__panel[data-placement="top"]{border-bottom:2px solid #9E8CFF}
.gx-po__head{margin:0 0 6px;padding:2px 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.16em;text-transform:uppercase;color:#5C6B7C}
.gx-po__option{appearance:none;display:flex;width:100%;align-items:center;justify-content:space-between;
  border:0;background:transparent;color:#B6C2CF;font-size:11px;padding:6px 6px;border-radius:2px;
  cursor:pointer;text-align:left}
.gx-po__option:hover{background:#1F2731;color:#E9EFF6}
.gx-po__option.is-on{color:#C9BFFF}
.gx-po__option.is-on:after{content:"✓";font-size:9px}
@keyframes gx-po-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">FILTERS</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#9E8CFF]" data-read>POPOVER CLOSED</span>
  </div>
  <div class="relative flex flex-1 flex-col gap-3 px-3.5 py-4">
    <button class="flex w-full items-center justify-between gap-3 rounded-sm border border-[rgba(226,238,250,0.16)] bg-[#0F141A] px-2.5 py-2 text-[11px] hover:border-[rgba(158,140,255,0.55)]" type="button" data-anchor="sort" aria-expanded="false">
      <span>Sort by</span><em class="font-mono text-[8.5px] not-italic text-[#8593A3]" data-value>Newest</em>
    </button>
    <div class="grid gap-px border border-[rgba(226,238,250,0.06)] bg-[rgba(226,238,250,0.06)] p-px">
      <span class="flex items-center gap-2 bg-[#0E1319] px-2.5 py-2 text-[10.5px] text-[#8593A3]"><i class="block h-[9px] w-[3px] bg-[rgba(158,140,255,0.6)]"></i>Kerning pass</span>
      <span class="flex items-center gap-2 bg-[#0E1319] px-2.5 py-2 text-[10.5px] text-[#8593A3]"><i class="block h-[9px] w-[3px] bg-[rgba(158,140,255,0.6)]"></i>Plates, riso</span>
      <span class="flex items-center gap-2 bg-[#0E1319] px-2.5 py-2 text-[10.5px] text-[#8593A3]"><i class="block h-[9px] w-[3px] bg-[rgba(158,140,255,0.6)]"></i>Imposition tests</span>
    </div>
    <button class="mt-auto flex w-full items-center justify-between gap-3 rounded-sm border border-[rgba(226,238,250,0.16)] bg-[#0F141A] px-2.5 py-2 text-[11px] hover:border-[rgba(158,140,255,0.55)]" type="button" data-anchor="status" aria-expanded="false">
      <span>Status</span><em class="font-mono text-[8.5px] not-italic text-[#8593A3]" data-value>All drafts</em>
    </button>
  </div>
  <div class="gx-po__panel absolute z-[5] w-[196px] rounded border border-[rgba(226,238,250,0.18)] bg-[#161C25] p-2 shadow-[0_20px_44px_rgba(0,0,0,0.55)]" data-panel hidden>
    <p class="mb-1.5 px-1 font-mono text-[7.5px] uppercase tracking-[0.16em] text-[#5C6B7C]">Options</p>
    <div class="grid" data-options></div>
  </div>
</div>
`;

const twCss = `
div[data-gx="popover"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-po__panel[hidden]{display:none}
.gx-po__panel[data-placement="bottom"]{border-top:2px solid #9E8CFF}
.gx-po__panel[data-placement="top"]{border-bottom:2px solid #9E8CFF}
.gx-po__option{display:flex;width:100%;align-items:center;justify-content:space-between;border:0;background:transparent;padding:6px;border-radius:2px;font-size:11px;color:#B6C2CF;text-align:left}
.gx-po__option:hover{background:#1F2731;color:#E9EFF6}
.gx-po__option.is-on{color:#C9BFFF}
.gx-po__anchor[aria-expanded="true"]{border-color:#9E8CFF;background:rgba(158,140,255,0.08)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const panel = root.querySelector('[data-panel]');
  const read = root.querySelector('[data-read]');
  const head = root.querySelector('[data-head]');
  const optionsEl = root.querySelector('[data-options]');
  const anchors = Array.from(root.querySelectorAll('[data-anchor]'));
  const ac = new AbortController();
  const signal = ac.signal;

  const OPTIONS = {
    sort: ['Newest', 'Oldest', 'A to Z', 'Most plates'],
    status: ['All drafts', 'Drafts only', 'In review', 'Ready']
  };

  let openAnchor = null;

  function place(anchor) {
    const stageRect = stage.getBoundingClientRect();
    const rect = anchor.getBoundingClientRect();
    const width = 196;
    const gap = 8;
    const height = panel.offsetHeight || 150;
    const spaceBelow = stageRect.bottom - rect.bottom;

    let placement = 'bottom';
    if (spaceBelow < height + gap + 4) placement = 'top';

    const left = Math.min(
      Math.max(8, rect.left - stageRect.left),
      stageRect.width - width - 8
    );
    const top = placement === 'bottom'
      ? rect.bottom - stageRect.top + gap
      : rect.top - stageRect.top - height - gap;

    panel.style.left = Math.round(left) + 'px';
    panel.style.top = Math.round(Math.max(8, top)) + 'px';
    panel.dataset.placement = placement;
    return placement;
  }

  function openFor(anchor) {
    openAnchor = anchor;
    const key = anchor.dataset.anchor;
    head.textContent = key === 'sort' ? 'Sort by' : 'Status';
    optionsEl.innerHTML = OPTIONS[key]
      .map((label) => '<button class="gx-po__option' + (anchor.querySelector('[data-value]').textContent === label ? ' is-on' : '') + '" type="button" data-option="' + label + '">' + label + '</button>')
      .join('');
    panel.hidden = false;
    const placement = place(anchor);
    anchors.forEach((btn) => btn.setAttribute('aria-expanded', btn === anchor ? 'true' : 'false'));
    stage.dataset.state = 'open';
    read.textContent = 'POPOVER · ' + placement.toUpperCase();
    window.setTimeout(() => {
      const first = panel.querySelector('[data-option]');
      if (first) first.focus();
    }, 20);
  }

  function close(message) {
    if (!openAnchor) return;
    panel.hidden = true;
    openAnchor = null;
    anchors.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    stage.dataset.state = 'closed';
    read.textContent = message || 'POPOVER CLOSED';
  }

  anchors.forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      event.stopPropagation();
      if (openAnchor === anchor) close();
      else openFor(anchor);
    }, { signal });
  });

  optionsEl.addEventListener('click', (event) => {
    const option = event.target.closest('[data-option]');
    if (!option || !openAnchor) return;
    openAnchor.querySelector('[data-value]').textContent = option.dataset.option;
    close('PICKED · ' + option.dataset.option.toUpperCase());
  }, { signal });

  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      const anchor = openAnchor;
      close();
      if (anchor) anchor.focus();
    }
  }, { signal });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && openAnchor) close();
  }, { signal });

  document.addEventListener('click', (event) => {
    if (!openAnchor) return;
    if (stage.contains(event.target)) return;
    close();
  }, { signal });

  stage.dataset.state = 'closed';
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-po',
  componentName: 'Popover'
});

export const mount = component.mount;
export const code = component.code;
export default component;

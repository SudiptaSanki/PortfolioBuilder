import { define } from '../_kit.js';

/* 23 — Chromatic focus ring
   A five-chip settings grid whose focus indicator is a single chromatic ring —
   a conic gradient edge with offset teal and pink ghost rings — that glides
   between chips as real keyboard focus moves. Tab in, arrow around the grid,
   press Enter to select a chip; the ring only shows for :focus-visible. */

export const meta = {
  slug: 'chromatic-focus-ring',
  name: 'Chromatic focus ring',
  group: 'Kinetic Feedback & Micro-Physics',
  use: 'Keyboard-first settings / command palette',
  pairing: 'A keyboard-first chip grid whose chromatic focus ring glides with real :focus-visible focus — settings panels, poster builders and command palettes.',
  blurb: 'A five-chip settings grid whose focus indicator is one chromatic ring — a conic-gradient edge with offset teal and pink ghost rings — that glides between chips as real keyboard focus moves. Tab in, arrow around the grid and press Enter to select; the ring only shows for focus-visible.',
  hint: 'press Tab, arrow around the grid, Enter to select',
  keyboard: 'Tab enters the grid; Arrow keys move (Down / Up ±3); Home / End first / last; Enter or Space selects the focused chip.',
  recipe: 'CHIPS at the top of setup() is the label list. The ring is placed from offsetLeft / offsetTop on focusin, so any chip count or layout works — keep the [data-chip] buttons and aria-pressed.'
};

const CHIPS = ['Title', 'Tone', 'Paper', 'Press', 'Sign'];

const chipHtml = CHIPS.map(function (c, i) {
  return '<button class="fx-tscf__chip fx-tscf__chip--' + i + '" type="button" data-chip="' + i + '" tabindex="' + (i === 0 ? '0' : '-1') + '" aria-pressed="false"><i aria-hidden="true"></i><span>' + c + '</span></button>';
}).join('\n      ');

const html = `
<div class="fx-tscf__inner" data-root>
  <p class="fx-tscf__read" data-read>Focus · none · Tab to start</p>
  <div class="fx-tscf__panel" data-panel>
    <div class="fx-tscf__grid" data-grid role="group" aria-label="Poster settings">
      ${chipHtml}
    </div>
    <span class="fx-tscf__ring" data-ring aria-hidden="true"><i></i><i></i></span>
  </div>
  <p class="fx-tscf__note" data-note aria-live="polite">Selected · none — press Enter on a chip</p>
</div>
`;

const css = `
.fx-tscf{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tscf,.fx-tscf *,.fx-tscf *::before,.fx-tscf *::after{box-sizing:border-box}
.fx-tscf__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:11px;padding:16px;background:radial-gradient(86% 82% at 50% 40%,#1E252C 0%,#13171C 60%,#0B0E12 100%)}
.fx-tscf__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;text-align:center}
.fx-tscf__panel{position:relative;width:min(100%,388px);padding:14px;border-radius:20px;border:1px solid rgba(230,237,243,.14);background:linear-gradient(170deg,#222A33 0%,#141A20 62%,#0E1217 100%);box-shadow:0 22px 38px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.12)}
.fx-tscf__grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:9px}
.fx-tscf__chip{appearance:none;position:relative;grid-column:span 2;min-height:58px;display:flex;align-items:center;gap:8px;padding:0 12px 0 10px;border-radius:14px;border:1px solid rgba(230,237,243,.16);background:linear-gradient(180deg,rgba(230,237,243,.08),rgba(230,237,243,.02));color:#D9E2E8;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;touch-action:manipulation;outline:none;-webkit-tap-highlight-color:transparent;transition:background .22s,border-color .22s,transform .3s cubic-bezier(.2,1.5,.4,1),color .22s}
.fx-tscf__chip--0{grid-column:1 / 3}
.fx-tscf__chip--1{grid-column:3 / 5}
.fx-tscf__chip--2{grid-column:5 / 7}
.fx-tscf__chip--3{grid-column:2 / 4}
.fx-tscf__chip--4{grid-column:4 / 6}
.fx-tscf__chip:focus-visible{outline:none}
.fx-tscf__chip:active{transform:scale(.96)}
@media (hover:hover){.fx-tscf__chip:hover{transform:translateY(-2px);background:linear-gradient(180deg,rgba(230,237,243,.14),rgba(230,237,243,.04));border-color:rgba(230,237,243,.34);color:#F4F7F8}}
.fx-tscf__chip i{flex:none;display:block;width:20px;height:20px;border-radius:6px;box-shadow:inset 0 1px 0 rgba(255,255,255,.4)}
.fx-tscf__chip--0 i{background:linear-gradient(140deg,#FFE6C8,#F4A261 52%,#9A5226)}
.fx-tscf__chip--1 i{border-radius:50%;background:conic-gradient(#2DD4BF 0 50%,#1A2229 50% 100%)}
.fx-tscf__chip--2 i{background:linear-gradient(170deg,#EDEBE2,#BDBAAE)}
.fx-tscf__chip--3 i{background:repeating-linear-gradient(90deg,#2DD4BF 0 3px,#0F1318 3px 6px)}
.fx-tscf__chip--4 i{border-radius:50% 50% 50% 4px;background:linear-gradient(140deg,#C8FBF4,#2DD4BF 54%,#0F766E)}
.fx-tscf__chip.is-picked{border-color:rgba(45,212,191,.6);background:linear-gradient(180deg,rgba(45,212,191,.18),rgba(45,212,191,.05));color:#EAFBF8}
.fx-tscf__chip.is-picked::after{content:"✓";position:absolute;right:8px;top:6px;font-size:10px;font-weight:700;color:#2DD4BF;line-height:1}
.fx-tscf__ring{position:absolute;left:0;top:0;pointer-events:none;opacity:0;z-index:4;border-radius:17px;transition:transform .34s cubic-bezier(.2,1.25,.3,1),width .34s cubic-bezier(.2,1.25,.3,1),height .34s cubic-bezier(.2,1.25,.3,1),opacity .16s ease-out;will-change:transform,width,height}
.fx-tscf__ring.is-on{opacity:1}
.fx-tscf__ring::before{content:"";position:absolute;inset:0;border-radius:17px;padding:2.5px;background:conic-gradient(from 0deg,#2DD4BF,#59A7FF,#FF5E9C,#F4A261,#2DD4BF);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
.fx-tscf__ring i{position:absolute;inset:0;border-radius:17px;border:2px solid transparent;mix-blend-mode:screen;pointer-events:none}
.fx-tscf__ring i:nth-child(1){border-color:rgba(255,94,156,.85);transform:translate(3px,1px)}
.fx-tscf__ring i:nth-child(2){border-color:rgba(89,167,255,.85);transform:translate(-3px,-1px)}
.fx-tscf__note{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;color:rgba(196,207,216,.68);text-align:center}
@container (max-width:390px){
  .fx-tscf__inner{padding:10px;gap:8px}
  .fx-tscf__panel{padding:10px;border-radius:16px}
  .fx-tscf__grid{gap:7px}
  .fx-tscf__chip{min-height:52px;padding:0 8px 0 8px;font-size:10.5px;gap:6px;border-radius:12px}
  .fx-tscf__chip i{width:17px;height:17px}
  .fx-tscf__read{font-size:7.5px}
  .fx-tscf__note{font-size:7px}
  .fx-tscf__ring{border-radius:14px}
  .fx-tscf__ring::before,.fx-tscf__ring i{border-radius:14px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tscf__chip,.fx-tscf__ring{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tscf__inner absolute inset-0 flex flex-col items-center justify-center gap-[11px] p-4" data-root>
  <p class="fx-tscf__read m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read>Focus · none · Tab to start</p>
  <div class="fx-tscf__panel relative w-full max-w-[388px] rounded-[20px] p-3.5" data-panel>
    <div class="fx-tscf__grid grid grid-cols-6 gap-[9px]" data-grid role="group" aria-label="Poster settings">
      ${chipHtml}
    </div>
    <span class="fx-tscf__ring pointer-events-none absolute left-0 top-0" data-ring aria-hidden="true"><i></i><i></i></span>
  </div>
  <p class="fx-tscf__note m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em]" data-note aria-live="polite">Selected · none — press Enter on a chip</p>
</div>
`;

const twCss = css;

function setup(root) {
  const panel = root.querySelector('[data-panel]');
  const grid = root.querySelector('[data-grid]');
  const ring = root.querySelector('[data-ring]');
  const readEl = root.querySelector('[data-read]');
  const noteEl = root.querySelector('[data-note]');
  const chips = Array.from(root.querySelectorAll('[data-chip]'));
  let picked = -1;

  function place(chip) {
    if (!chip) { ring.classList.remove('is-on'); return; }
    const pad = 5;
    ring.style.width = (chip.offsetWidth + pad * 2) + 'px';
    ring.style.height = (chip.offsetHeight + pad * 2) + 'px';
    ring.style.transform = 'translate(' + (chip.offsetLeft - pad) + 'px,' + (chip.offsetTop - pad) + 'px)';
  }
  function focusName(i) {
    readEl.textContent = 'Focus · ' + CHIPS[i] + ' · ' + (i + 1) + ' of ' + CHIPS.length;
    root.setAttribute('data-focus', String(i));
  }
  function select(i) {
    picked = i;
    chips.forEach(function (c, k) {
      c.classList.toggle('is-picked', k === picked);
      c.setAttribute('aria-pressed', k === picked ? 'true' : 'false');
    });
    noteEl.textContent = 'Selected · ' + CHIPS[picked] + ' · panel will print with ' + CHIPS[picked].toLowerCase();
    root.setAttribute('data-picked', String(picked));
  }
  function onFocusIn(e) {
    const chip = e.target.closest ? e.target.closest('[data-chip]') : null;
    if (!chip) return;
    const i = Number(chip.dataset.chip);
    chips.forEach(function (c, k) { c.setAttribute('tabindex', k === i ? '0' : '-1'); });
    place(chip);
    focusName(i);
    let visible = true;
    try { visible = chip.matches(':focus-visible'); } catch (error) { visible = true; }
    ring.classList.toggle('is-on', visible);
  }
  function onFocusOut(e) {
    const next = e.relatedTarget;
    if (!next || !grid.contains(next)) ring.classList.remove('is-on');
  }
  function onClick(e) {
    const chip = e.target.closest ? e.target.closest('[data-chip]') : null;
    if (!chip) return;
    select(Number(chip.dataset.chip));
    place(chip);
    let visible = true;
    try { visible = chip.matches(':focus-visible'); } catch (error) { visible = true; }
    ring.classList.toggle('is-on', visible);
  }
  function onKey(e) {
    const chip = e.target.closest ? e.target.closest('[data-chip]') : null;
    if (!chip) return;
    const cur = Number(chip.dataset.chip);
    let next = cur;
    if (e.key === 'ArrowRight') next = Math.min(CHIPS.length - 1, cur + 1);
    else if (e.key === 'ArrowLeft') next = Math.max(0, cur - 1);
    else if (e.key === 'ArrowDown') next = Math.min(CHIPS.length - 1, cur + 3);
    else if (e.key === 'ArrowUp') next = Math.max(0, cur - 3);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = CHIPS.length - 1;
    else return;
    e.preventDefault();
    if (next !== cur) {
      chips[next].setAttribute('tabindex', '0');
      chip.setAttribute('tabindex', '-1');
      chips[next].focus();
    }
  }

  grid.addEventListener('focusin', onFocusIn);
  grid.addEventListener('focusout', onFocusOut);
  grid.addEventListener('click', onClick);
  grid.addEventListener('keydown', onKey);
  place(null);

  let ro = null;
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(function () { place(document.activeElement && document.activeElement.closest ? document.activeElement.closest('[data-chip]') : null); });
    ro.observe(panel);
  }

  return function () {
    grid.removeEventListener('focusin', onFocusIn);
    grid.removeEventListener('focusout', onFocusOut);
    grid.removeEventListener('click', onClick);
    grid.removeEventListener('keydown', onKey);
    if (ro) ro.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tscf',
  componentName: 'ChromaticFocusRing'
});

export const mount = component.mount;
export const code = component.code;
export default component;

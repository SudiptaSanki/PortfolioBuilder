import { define } from '../_kit.js';

/* 17 — Split-flap departure row
   A Solari board with three 12-character rows. Every cell is a real
   split-flap: a top leaf falls to -90° over the old letter while a
   bottom leaf drops into place over the new one, staggered cell by cell.
   Next cycles the schedule; Auto runs it every five seconds. */

export const meta = {
  slug: 'split-flap-departure-row',
  name: 'Split-flap departure row',
  group: 'Physics & Tactile Controls',
  blurb: 'A three-row Solari board where every character is a real split-flap: the top leaf falls over the old letter, the bottom leaf drops over the new one, staggered across 36 cells. Next cycles the schedule and Auto boards it every five seconds.',
  hint: 'click Next · Auto boards every 5 s'
};

function cellHtml(c) {
  return '<span class="fx-sf__cell" data-cell>' +
    '<span class="fx-sf__half fx-sf__top"><b data-top>' + c + '</b></span>' +
    '<span class="fx-sf__half fx-sf__bot"><b data-bot>' + c + '</b></span>' +
    '<span class="fx-sf__flap fx-sf__flapA"><b data-fa>' + c + '</b></span>' +
    '<span class="fx-sf__flap fx-sf__flapB"><b data-fb>' + c + '</b></span>' +
    '</span>';
}

function rowHtml(text) {
  let out = '';
  for (let i = 0; i < text.length; i += 1) out += cellHtml(text.charAt(i));
  return '<div class="fx-sf__row" data-row>' + out + '</div>';
}

const ROWS = ['AURORA  0412', 'HARBOR  0440', 'CANYON  0505'];

const html = `
<div class="fx-sf" data-root>
  <span class="fx-sf__case" aria-hidden="true"></span>
  <div class="fx-sf__board" data-board>
    <div class="fx-sf__head" aria-hidden="true">
      <span>DEPARTURES</span><span>DEST</span><span>LOCAL</span>
    </div>
    <div class="fx-sf__rows" data-rows>
      ${rowHtml(ROWS[0])}
      ${rowHtml(ROWS[1])}
      ${rowHtml(ROWS[2])}
    </div>
  </div>

  <div class="fx-sf__hud">
    <span class="fx-sf__tag"><i aria-hidden="true"></i>SPLIT-FLAP · 36 CELLS</span>
    <span class="fx-sf__read" data-read>PAGE 01 / 02 · AUTO 5 S</span>
  </div>

  <div class="fx-sf__keys">
    <button class="fx-sf__key" type="button" data-next>Next departure</button>
    <button class="fx-sf__key" type="button" data-auto aria-pressed="true">Auto</button>
    <span class="fx-sf__note" data-note>SOLARI BOARD · STAGGERED FLAPS</span>
  </div>
</div>
`;

const css = `
.fx-sf{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(76% 66% at 50% 42%,#1B1612,#0A090C 78%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-sf,.fx-sf *,.fx-sf *::before,.fx-sf *::after{box-sizing:border-box}
.fx-sf [data-root]{position:absolute;inset:0}
.fx-sf__case{position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(112deg,rgba(245,240,230,.03) 0 1px,transparent 1px 8px),
    radial-gradient(50% 40% at 50% 30%,rgba(244,184,96,.14),transparent 74%)}
.fx-sf__board{position:absolute;left:8%;right:8%;top:50%;transform:translateY(-54%);border-radius:8px;
  padding:12px 12px 14px;background:linear-gradient(170deg,#1C1714,#0E0C0B 68%,#15110E);
  border:1px solid rgba(245,240,230,.16);box-shadow:0 26px 54px rgba(0,0,0,.66),inset 0 1px 0 rgba(245,240,230,.12)}
.fx-sf__head{display:flex;align-items:center;justify-content:space-between;padding:0 2px 8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.14em;color:rgba(245,240,230,.5)}
.fx-sf__rows{display:grid;gap:7px}
.fx-sf__row{display:flex;gap:3px}
.fx-sf__cell{position:relative;flex:1;height:clamp(34px,7.2cqw,46px);border-radius:3px;overflow:hidden;
  perspective:220px;background:#0D0B0A;box-shadow:inset 0 0 0 1px rgba(245,240,230,.08),0 2px 4px rgba(0,0,0,.5)}
.fx-sf__half,.fx-sf__flap{position:absolute;left:0;right:0;height:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;
  backface-visibility:hidden}
.fx-sf__half b,.fx-sf__flap b{display:block;font-family:'Silkscreen',ui-monospace,monospace;font-weight:400;
  font-size:clamp(12px,2.5cqw,17px);line-height:1;color:#F5F0E6;letter-spacing:.04em;text-shadow:0 1px 0 rgba(0,0,0,.8)}
.fx-sf__top{top:0;background:linear-gradient(180deg,#211C18,#181411);border-bottom:1px solid rgba(0,0,0,.65)}
.fx-sf__top b{transform:translateY(50%)}
.fx-sf__bot{bottom:0;background:linear-gradient(180deg,#151210,#1D1815);border-top:1px solid rgba(245,240,230,.06)}
.fx-sf__bot b{transform:translateY(-50%)}
.fx-sf__flap{z-index:3;opacity:0;pointer-events:none}
.fx-sf__flapA{top:0;transform-origin:50% 100%;background:linear-gradient(180deg,#26201B,#1A1512);border-bottom:1px solid rgba(0,0,0,.7)}
.fx-sf__flapA b{transform:translateY(50%)}
.fx-sf__flapB{bottom:0;transform-origin:50% 0;background:linear-gradient(180deg,#191512,#221C18);border-top:1px solid rgba(245,240,230,.08)}
.fx-sf__flapB b{transform:translateY(-50%)}
.fx-sf__cell.is-flipping .fx-sf__flapA{opacity:1;animation:fx-sf-A .17s ease-in forwards;animation-delay:var(--d,0ms)}
.fx-sf__cell.is-flipping .fx-sf__flapB{opacity:1;animation:fx-sf-B .19s ease-out forwards;animation-delay:calc(var(--d,0ms) + 170ms)}
.fx-sf__cell.is-settled .fx-sf__flap{opacity:0}
.fx-sf__cell.is-settled .fx-sf__top b,.fx-sf__cell.is-settled .fx-sf__bot b{color:#F4B860}
.fx-sf__row:first-child .fx-sf__cell.is-settled .fx-sf__top b,.fx-sf__row:first-child .fx-sf__cell.is-settled .fx-sf__bot b{color:#F5F0E6}
.fx-sf__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-sf__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2)}
.fx-sf__tag i{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0 0 7px #F4B860}
.fx-sf__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
.fx-sf__keys{position:absolute;left:8%;right:8%;bottom:24px;display:flex;align-items:center;gap:8px}
.fx-sf__key{appearance:none;cursor:pointer;padding:6px 11px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.26);background:rgba(10,9,12,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-sf__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12);transform:translateY(-1px)}
.fx-sf__key[aria-pressed="true"]{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.14)}
.fx-sf__note{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.5)}
@keyframes fx-sf-A{0%{transform:rotateX(0deg);opacity:1}100%{transform:rotateX(-90deg);opacity:1}}
@keyframes fx-sf-B{0%{transform:rotateX(90deg);opacity:1}100%{transform:rotateX(0deg);opacity:1}}
@container (max-width:480px){
  .fx-sf__board{left:5%;right:5%;padding:9px 9px 11px}
  .fx-sf__note{display:none}
  .fx-sf__cell{height:clamp(28px,7.6cqw,38px)}
  .fx-sf__head{font-size:5px}
}
@media (prefers-reduced-motion: reduce){
  .fx-sf__key{transition:none}
  .fx-sf__cell.is-flipping .fx-sf__flapA,.fx-sf__cell.is-flipping .fx-sf__flapB{animation:none;opacity:0}
}
`;

const twHtml = `
<div class="fx-sf relative h-full w-full overflow-hidden bg-[radial-gradient(76%_66%_at_50%_42%,#1B1612,#0A090C_78%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="absolute inset-x-[8%] top-1/2 -translate-y-[54%] rounded-lg border border-white/15 bg-[linear-gradient(170deg,#1C1714,#0E0C0B_68%,#15110E)] px-3 pb-3.5 pt-3 shadow-[0_26px_54px_rgba(0,0,0,0.66)]" data-board>
    <div class="flex items-center justify-between px-0.5 pb-2 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.14em] text-white/50" aria-hidden="true">
      <span>DEPARTURES</span><span>DEST</span><span>LOCAL</span>
    </div>
    <div class="fx-sf__rows grid gap-[7px]" data-rows>
      ${rowHtml(ROWS[0])}
      ${rowHtml(ROWS[1])}
      ${rowHtml(ROWS[2])}
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#F4B860] shadow-[0_0_7px_#F4B860]" aria-hidden="true"></i>SPLIT-FLAP · 36 CELLS</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>PAGE 01 / 02 · AUTO 5 S</span>
  </div>

  <div class="absolute inset-x-[8%] bottom-6 flex items-center gap-2">
    <button class="fx-sf__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-next>Next departure</button>
    <button class="fx-sf__key cursor-pointer rounded-sm border border-[#F4B860] bg-[rgba(244,184,96,0.14)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em] text-[#F4B860]" type="button" data-auto aria-pressed="true">Auto</button>
    <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50" data-note>SOLARI BOARD · STAGGERED FLAPS</span>
  </div>
</div>
`;

const twCss = `
.fx-sf__row{display:flex;gap:3px}
.fx-sf__cell{position:relative;flex:1;height:clamp(34px,7.2cqw,46px);border-radius:3px;overflow:hidden;perspective:220px;background:#0D0B0A;box-shadow:inset_0_0_0_1px_rgba(245,240,230,0.08),0_2px_4px_rgba(0,0,0,0.5)}
.fx-sf__half,.fx-sf__flap{position:absolute;left:0;right:0;height:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;backface-visibility:hidden}
.fx-sf__half b,.fx-sf__flap b{display:block;font-family:'Silkscreen',ui-monospace,monospace;font-weight:400;font-size:clamp(12px,2.5cqw,17px);line-height:1;color:#F5F0E6;letter-spacing:0.04em}
.fx-sf__top{top:0;background:linear-gradient(180deg,#211C18,#181411);border-bottom:1px_solid_rgba(0,0,0,0.65)}
.fx-sf__top b{transform:translateY(50%)}
.fx-sf__bot{bottom:0;background:linear-gradient(180deg,#151210,#1D1815);border-top:1px_solid_rgba(245,240,230,0.06)}
.fx-sf__bot b{transform:translateY(-50%)}
.fx-sf__flap{z-index:3;opacity:0;pointer-events:none}
.fx-sf__flapA{top:0;transform-origin:50%_100%;background:linear-gradient(180deg,#26201B,#1A1512)}
.fx-sf__flapA b{transform:translateY(50%)}
.fx-sf__flapB{bottom:0;transform-origin:50%_0;background:linear-gradient(180deg,#191512,#221C18)}
.fx-sf__flapB b{transform:translateY(-50%)}
.fx-sf__cell.is-flipping .fx-sf__flapA{opacity:1;animation:fx-sf-A_0.17s_ease-in_forwards;animation-delay:var(--d,0ms)}
.fx-sf__cell.is-flipping .fx-sf__flapB{opacity:1;animation:fx-sf-B_0.19s_ease-out_forwards;animation-delay:calc(var(--d,0ms)+170ms)}
.fx-sf__cell.is-settled .fx-sf__flap{opacity:0}
.fx-sf__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-sf__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12);transform:translateY(-1px)}
.fx-sf__key[aria-pressed="true"]{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.14)}
@keyframes fx-sf-A{0%{transform:rotateX(0deg);opacity:1}100%{transform:rotateX(-90deg);opacity:1}}
@keyframes fx-sf-B{0%{transform:rotateX(90deg);opacity:1}100%{transform:rotateX(0deg);opacity:1}}
@media (prefers-reduced-motion: reduce){.fx-sf__cell.is-flipping .fx-sf__flapA,.fx-sf__cell.is-flipping .fx-sf__flapB{animation:none;opacity:0}}
`;

function setup(root) {
  const rowsEl = root.querySelector('[data-rows]');
  const read = root.querySelector('[data-read]');
  const nextBtn = root.querySelector('[data-next]');
  const autoBtn = root.querySelector('[data-auto]');
  const note = root.querySelector('[data-note]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PAGES = [
    ['AURORA  0412', 'HARBOR  0440', 'CANYON  0505'],
    ['ZENITH  0530', 'VELVET  0558', 'CORONA  0620']
  ];
  const rowEls = Array.from(rowsEl.querySelectorAll('[data-row]'));
  let page = 0;
  let auto = true;
  let timer = 0;
  const timeouts = [];

  function setCell(cell, ch, delay) {
    const top = cell.querySelector('[data-top]');
    const bot = cell.querySelector('[data-bot]');
    const fa = cell.querySelector('[data-fa]');
    const fb = cell.querySelector('[data-fb]');
    const oldTop = top.textContent;
    const oldBot = bot.textContent;
    if (oldTop === ch && oldBot === ch) return;
    fa.textContent = oldTop;
    fb.textContent = ch;
    top.textContent = ch;
    cell.style.setProperty('--d', delay + 'ms');
    cell.classList.remove('is-settled', 'is-flipping');
    if (reduce) {
      bot.textContent = ch;
      cell.classList.add('is-settled');
      return;
    }
    void cell.offsetWidth;
    cell.classList.add('is-flipping');
    const t = window.setTimeout(() => {
      bot.textContent = ch;
      cell.classList.remove('is-flipping');
      cell.classList.add('is-settled');
    }, delay + 380);
    timeouts.push(t);
  }

  function board(texts) {
    rowEls.forEach((row, r) => {
      const cells = Array.from(row.querySelectorAll('[data-cell]'));
      const text = texts[r];
      cells.forEach((cell, c) => {
        const ch = text.charAt(c) || ' ';
        const delay = c * 34 + r * 90 + Math.round(Math.random() * 40);
        setCell(cell, ch, delay);
      });
    });
  }

  function paint() {
    read.textContent = 'PAGE 0' + (page + 1) + ' / 02 · ' + (auto ? 'AUTO 5 S' : 'MANUAL');
  }

  function schedule() {
    window.clearTimeout(timer);
    if (!auto) return;
    timer = window.setTimeout(() => {
      page = (page + 1) % PAGES.length;
      board(PAGES[page]);
      paint();
      schedule();
    }, 5000);
  }

  function next() {
    page = (page + 1) % PAGES.length;
    board(PAGES[page]);
    paint();
    schedule();
  }

  function toggleAuto() {
    auto = !auto;
    autoBtn.setAttribute('aria-pressed', auto ? 'true' : 'false');
    note.textContent = auto ? 'SOLARI BOARD · STAGGERED FLAPS' : 'AUTO PAUSED · STEP BY HAND';
    paint();
    schedule();
  }

  nextBtn.addEventListener('click', next);
  autoBtn.addEventListener('click', toggleAuto);

  board(PAGES[0]);
  paint();
  schedule();

  return () => {
    window.clearTimeout(timer);
    timeouts.forEach((t) => window.clearTimeout(t));
    nextBtn.removeEventListener('click', next);
    autoBtn.removeEventListener('click', toggleAuto);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sf',
  componentName: 'SplitFlapDepartureRow'
});

export const mount = component.mount;
export const code = component.code;
export default component;

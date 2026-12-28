import { define } from '../_kit.js';

/* 24 — Density-aware filter bar
   A tag filter bar that measures the space it actually has: chips that
   fit stay in the rail, the rest fold into a "+N" overflow popover that
   re-measures on every resize. The reel below filters live and the
   readout reports how many chips fit at the current density. */

export const meta = {
  slug: 'density-aware-filter-bar',
  name: 'Density-aware filter bar',
  group: 'Editorial & Telemetry Micro-UI',
  blurb: 'A tag rail that measures its own width: chips that fit stay inline, the rest fold into a +N overflow popover that re-measures on every resize. Selecting a chip filters the reel below and the readout reports the current density.',
  hint: 'click chips · resize to watch chips fold into +N'
};

const TAGS = ['All', '35 mm', '16 mm', 'Anamorphic', 'Colour', 'Black & white', 'Silent', 'Night'];
const ITEMS = [
  { name: 'Harbor Dusk', meta: '35 mm · 2.39:1 · colour', tags: ['35 mm', 'Anamorphic', 'Colour', 'Night'] },
  { name: 'Mountain Pass', meta: '16 mm · 1.66:1 · colour', tags: ['16 mm', 'Colour'] },
  { name: 'Night Drive', meta: '35 mm · 2.39:1 · B&W', tags: ['35 mm', 'Anamorphic', 'Black & white', 'Night', 'Silent'] },
  { name: 'Salt Flats', meta: '16 mm · 1.66:1 · B&W', tags: ['16 mm', 'Black & white'] },
  { name: 'Market Day', meta: '35 mm · 1.85:1 · colour', tags: ['35 mm', 'Colour'] },
  { name: 'Rain Window', meta: '16 mm · 1.85:1 · colour', tags: ['16 mm', 'Colour', 'Silent'] },
  { name: 'Reef Light', meta: '35 mm · 2.39:1 · colour', tags: ['35 mm', 'Anamorphic', 'Colour'] },
  { name: 'Desert Camp', meta: '16 mm · 2.39:1 · colour', tags: ['16 mm', 'Anamorphic', 'Colour', 'Night'] }
];

function tagId(t) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

const chipsHtml = TAGS.map((t) => '<button class="fx-fb__chip" type="button" data-chip="' + t + '" aria-pressed="' + (t === 'All' ? 'true' : 'false') + '">' + t + '</button>').join('');

const listHtml = ITEMS.map((it) =>
  '<li class="fx-fb__item" data-item data-tags="' + it.tags.join('|') + '">' +
    '<span class="fx-fb__dot" aria-hidden="true"></span>' +
    '<span class="fx-fb__name">' + it.name + '</span>' +
    '<span class="fx-fb__meta">' + it.meta + '</span>' +
  '</li>').join('');

const html = `
<div class="fx-fb" data-root>
  <div class="fx-fb__panel">
    <div class="fx-fb__bar" data-bar>
      <div class="fx-fb__rail" data-rail role="group" aria-label="Filter the reel by tag">
        ${chipsHtml}
      </div>
      <button class="fx-fb__more" type="button" data-more aria-haspopup="true" aria-expanded="false" hidden>+0</button>
    </div>

    <div class="fx-fb__pop" data-pop hidden>
      <p class="fx-fb__pophead">MORE FILTERS</p>
      <div class="fx-fb__poplist" data-poplist></div>
    </div>

    <ul class="fx-fb__list" data-list>
      ${listHtml}
    </ul>

    <div class="fx-fb__foot">
      <span data-foot>8 / 8 ITEMS</span>
      <span data-density data-density-text>DENSITY WIDE · 8 / 8 CHIPS</span>
    </div>
  </div>

  <div class="fx-fb__hud">
    <span class="fx-fb__tag"><i aria-hidden="true"></i>DENSITY-AWARE · RESIZE OBSERVED</span>
    <span class="fx-fb__read" data-read>ALL · 8 ITEMS · +0</span>
  </div>
</div>
`;

const css = `
.fx-fb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(76% 66% at 50% 38%,#17151A,#0A090C 78%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-fb,.fx-fb *,.fx-fb *::before,.fx-fb *::after{box-sizing:border-box}
.fx-fb [data-root]{position:absolute;inset:0}
.fx-fb__panel{position:absolute;left:5%;right:5%;top:42px;bottom:12px;display:flex;flex-direction:column;
  border-radius:5px;background:linear-gradient(170deg,rgba(23,20,25,.95),rgba(11,10,13,.95));
  border:1px solid rgba(245,240,230,.15);box-shadow:0 24px 48px rgba(0,0,0,.55);padding:12px 12px 8px;overflow:hidden}
.fx-fb__bar{display:flex;align-items:center;gap:6px;flex:none}
.fx-fb__rail{display:flex;align-items:center;gap:6px;flex:1;min-width:0;overflow:hidden}
.fx-fb__chip{appearance:none;flex:none;cursor:pointer;padding:7px 11px 6px;border-radius:999px;
  border:1px solid rgba(245,240,230,.22);background:rgba(245,240,230,.04);color:#BDB5A6;white-space:nowrap;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.06em;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-fb__chip:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.18);box-shadow:0 0 16px rgba(244,184,96,.3);transform:translateY(-2px)}
.fx-fb__chip[aria-pressed="true"]{border-color:#F4B860;background:#F4B860;color:#1A1206}
.fx-fb__chip[aria-pressed="true"]:hover{background:#FFD083;box-shadow:0 0 20px rgba(244,184,96,.55);transform:translateY(-2px)}
.fx-fb__chip:focus-visible{outline:2px solid #6FE3F2;outline-offset:2px;box-shadow:0 0 0 5px rgba(111,227,242,.28)}
.fx-fb__more{appearance:none;flex:none;cursor:pointer;padding:7px 10px 6px;border-radius:999px;
  border:1px dashed rgba(244,184,96,.6);background:rgba(244,184,96,.1);color:#F4B860;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.06em;
  transition:background .2s,border-color .2s,transform .2s}
.fx-fb__more:hover{background:rgba(244,184,96,.22);transform:translateY(-1px)}
.fx-fb__more:focus-visible{outline:2px solid #6FE3F2;outline-offset:2px}
.fx-fb__pop{flex:none;margin-top:7px;padding:8px;border-radius:4px;border:1px solid rgba(244,184,96,.35);
  background:rgba(20,17,22,.96);box-shadow:0 14px 26px rgba(0,0,0,.5)}
.fx-fb__pop[hidden]{display:none}
.fx-fb__pophead{margin:0 0 6px;font-family:'Silkscreen',ui-monospace,monospace;font-size:5px;letter-spacing:.1em;color:rgba(245,240,230,.45)}
.fx-fb__poplist{display:flex;flex-wrap:wrap;gap:5px}
.fx-fb__list{list-style:none;margin:10px 0 0;padding:0;flex:1;min-height:0;overflow:auto;border-top:1px solid rgba(245,240,230,.12);scrollbar-width:thin;scrollbar-color:rgba(244,184,96,.4) transparent}
.fx-fb__item{display:flex;align-items:center;gap:8px;padding:7px 4px;border-bottom:1px solid rgba(245,240,230,.07);
  transition:background .2s,padding .2s}
.fx-fb__item:hover{background:rgba(244,184,96,.07);padding-left:8px}
.fx-fb__item[hidden]{display:none}
.fx-fb__dot{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0 0 7px rgba(244,184,96,.7);flex:none}
.fx-fb__name{font-size:11.5px;font-weight:500;letter-spacing:-.01em;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-fb__meta{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;color:#A69F92;white-space:nowrap;flex:none}
.fx-fb__foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:7px;flex:none;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5px;letter-spacing:.08em;color:rgba(245,240,230,.55)}
.fx-fb__foot [data-density]{color:#6FE3F2}
.fx-fb__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-fb__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2)}
.fx-fb__tag i{width:5px;height:5px;border-radius:50%;background:#6FE3F2;box-shadow:0 0 7px #6FE3F2}
.fx-fb__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
@container (max-width:460px){
  .fx-fb__panel{left:3.5%;right:3.5%;top:38px;padding:10px 9px 7px}
  .fx-fb__chip{padding:6px 9px 5px;font-size:5.5px}
  .fx-fb__meta{font-size:7.5px}
}
@media (prefers-reduced-motion: reduce){
  .fx-fb__chip,.fx-fb__more,.fx-fb__item{transition:none}
}
`;

const twHtml = `
<div class="fx-fb relative h-full w-full overflow-hidden bg-[radial-gradient(76%_66%_at_50%_38%,#17151A,#0A090C_78%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="absolute inset-x-[5%] bottom-3 top-[42px] flex flex-col overflow-hidden rounded-[5px] border border-white/15 bg-[linear-gradient(170deg,rgba(23,20,25,0.95),rgba(11,10,13,0.95))] px-3 pb-2 pt-3 shadow-[0_24px_48px_rgba(0,0,0,0.55)]">
    <div class="flex flex-none items-center gap-1.5" data-bar>
      <div class="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden" data-rail role="group" aria-label="Filter the reel by tag">
        ${chipsHtml}
      </div>
      <button class="fx-fb__more flex-none cursor-pointer rounded-full border border-dashed border-[rgba(244,184,96,0.6)] bg-[rgba(244,184,96,0.1)] px-2.5 pb-1.5 pt-[7px] font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.06em] text-[#F4B860]" type="button" data-more aria-haspopup="true" aria-expanded="false" hidden>+0</button>
    </div>

    <div class="fx-fb__pop mt-[7px] flex-none rounded border border-[rgba(244,184,96,0.35)] bg-[rgba(20,17,22,0.96)] p-2" data-pop hidden>
      <p class="m-0 mb-1.5 font-[Silkscreen,ui-monospace,monospace] text-[5px] tracking-[0.1em] text-white/45">MORE FILTERS</p>
      <div class="flex flex-wrap gap-[5px]" data-poplist></div>
    </div>

    <ul class="m-0 mt-2.5 min-h-0 flex-1 list-none overflow-auto border-t border-white/10 p-0" data-list>
      ${listHtml}
    </ul>

    <div class="flex flex-none items-center justify-between gap-2 pt-[7px] font-[Silkscreen,ui-monospace,monospace] text-[5px] tracking-[0.08em] text-white/55">
      <span data-foot>8 / 8 ITEMS</span>
      <span class="text-[#6FE3F2]" data-density-text>DENSITY WIDE · 8 / 8 CHIPS</span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#6FE3F2] shadow-[0_0_7px_#6FE3F2]" aria-hidden="true"></i>DENSITY-AWARE · RESIZE OBSERVED</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>ALL · 8 ITEMS · +0</span>
  </div>
</div>
`;

const twCss = `
.fx-fb__chip{appearance:none;flex:none;cursor:pointer;padding:7px_11px_6px;border-radius:999px;border:1px_solid_rgba(245,240,230,0.22);background:rgba(245,240,230,0.04);color:#BDB5A6;white-space:nowrap;font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:0.06em;transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-fb__chip:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.18);box-shadow:0_0_16px_rgba(244,184,96,0.3);transform:translateY(-2px)}
.fx-fb__chip[aria-pressed="true"]{border-color:#F4B860;background:#F4B860;color:#1A1206}
.fx-fb__chip[aria-pressed="true"]:hover{background:#FFD083;box-shadow:0_0_20px_rgba(244,184,96,0.55)}
.fx-fb__chip:focus-visible{outline:2px_solid_#6FE3F2;outline-offset:2px;box-shadow:0_0_0_5px_rgba(111,227,242,0.28)}
.fx-fb__more:focus-visible{outline:2px_solid_#6FE3F2;outline-offset:2px}
.fx-fb__more:hover{background:rgba(244,184,96,0.22);transform:translateY(-1px)}
.fx-fb__pop[hidden]{display:none}
.fx-fb__item{display:flex;align-items:center;gap-2;padding:7px_4px;border-bottom:1px_solid_rgba(245,240,230,0.07);transition:background_0.2s,padding_0.2s}
.fx-fb__item:hover{background:rgba(244,184,96,0.07);padding-left:8px}
.fx-fb__item[hidden]{display:none}
.fx-fb__dot{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0_0_7px_rgba(244,184,96,0.7);flex:none}
.fx-fb__name{font-size:11.5px;font-weight:500;letter-spacing:-0.01em;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-fb__meta{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;color:#A69F92;white-space:nowrap;flex:none}
@media (prefers-reduced-motion: reduce){.fx-fb__chip,.fx-fb__more,.fx-fb__item{transition:none}}
`;

function setup(root) {
  const bar = root.querySelector('[data-bar]');
  const rail = root.querySelector('[data-rail]');
  const chips = Array.from(root.querySelectorAll('[data-chip]'));
  const more = root.querySelector('[data-more]');
  const pop = root.querySelector('[data-pop]');
  const popList = root.querySelector('[data-poplist]');
  const items = Array.from(root.querySelectorAll('[data-item]'));
  const foot = root.querySelector('[data-foot]');
  const densityText = root.querySelector('[data-density-text]');
  const read = root.querySelector('[data-read]');
  let active = 'All';
  let popOpen = false;
  let ro = null;
  let raf = 0;

  function applyFilter() {
    let shown = 0;
    items.forEach((item) => {
      const tags = (item.dataset.tags || '').split('|');
      const ok = active === 'All' || tags.indexOf(active) !== -1;
      item.hidden = !ok;
      if (ok) shown += 1;
    });
    chips.forEach((chip) => chip.setAttribute('aria-pressed', chip.dataset.chip === active ? 'true' : 'false'));
    Array.from(popList.querySelectorAll('[data-popchip]')).forEach((chip) => {
      chip.setAttribute('aria-pressed', chip.dataset.popchip === active ? 'true' : 'false');
    });
    foot.textContent = shown + ' / ' + ITEMS_COUNT() + ' ITEMS';
    updateRead();
  }

  function ITEMS_COUNT() { return items.length; }

  function overflowCount() {
    return chips.filter((chip) => chip.hidden).length;
  }

  function updateRead() {
    const over = overflowCount();
    read.textContent = (active === 'All' ? 'ALL' : active.toUpperCase()) + ' · ' + items.filter((i) => !i.hidden).length + ' ITEMS · +' + over;
  }

  function layout() {
    if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
    // make every chip measurable first
    chips.forEach((chip) => { chip.hidden = false; });
    more.hidden = true;
    pop.hidden = true;
    popOpen = false;
    more.setAttribute('aria-expanded', 'false');

    const railW = rail.getBoundingClientRect().width;
    const style = window.getComputedStyle(rail);
    const gap = parseFloat(style.columnGap || style.gap || '6') || 6;
    // measure the more button by temporarily showing it
    more.hidden = false;
    more.textContent = '+' + chips.length;
    const moreW = more.getBoundingClientRect().width || 34;
    more.hidden = true;

    const widths = chips.map((chip) => chip.getBoundingClientRect().width || 56);
    let used = 0;
    let fits = 0;
    for (let i = 0; i < chips.length; i += 1) {
      const next = used + (i ? gap : 0) + widths[i];
      const reserve = i < chips.length - 1 ? moreW + gap : 0;
      if (next + reserve <= railW + 0.5) {
        fits += 1;
        used = next;
      } else {
        break;
      }
    }
    if (fits < 1) fits = 1;
    const overflow = chips.length - fits;
    chips.forEach((chip, i) => { chip.hidden = i >= fits; });

    if (overflow > 0) {
      more.hidden = false;
      more.textContent = '+' + overflow;
    } else {
      more.hidden = true;
    }

    // rebuild popover list with the folded chips
    popList.innerHTML = '';
    chips.filter((chip) => chip.hidden).forEach((chip) => {
      const clone = document.createElement('button');
      clone.type = 'button';
      clone.className = 'fx-fb__chip';
      clone.dataset.popchip = chip.dataset.chip;
      clone.textContent = chip.dataset.chip;
      clone.setAttribute('aria-pressed', chip.dataset.chip === active ? 'true' : 'false');
      clone.addEventListener('click', () => {
        setActive(chip.dataset.chip);
        closePop();
      });
      popList.appendChild(clone);
    });

    const pct = Math.round((fits / chips.length) * 100);
    const mode = fits === chips.length ? 'WIDE' : fits >= 4 ? 'COMPACT' : 'TIGHT';
    densityText.textContent = 'DENSITY ' + mode + ' · ' + fits + ' / ' + chips.length + ' CHIPS';
    updateRead();
  }

  function scheduleLayout() {
    if (!raf) raf = window.requestAnimationFrame(layout);
  }

  function closePop() {
    popOpen = false;
    pop.hidden = true;
    more.setAttribute('aria-expanded', 'false');
  }

  function setActive(tag) {
    active = tag;
    applyFilter();
  }

  function onChipClick(event) {
    setActive(event.currentTarget.dataset.chip);
  }

  function onMoreClick() {
    popOpen = !popOpen;
    pop.hidden = !popOpen;
    more.setAttribute('aria-expanded', popOpen ? 'true' : 'false');
  }

  function onRailKey(event) {
    const visible = chips.filter((chip) => !chip.hidden);
    const i = visible.indexOf(document.activeElement);
    if (i < 0) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); visible[Math.min(visible.length - 1, i + 1)].focus(); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); visible[Math.max(0, i - 1)].focus(); }
    else if (event.key === 'Home') { event.preventDefault(); visible[0].focus(); }
    else if (event.key === 'End') { event.preventDefault(); visible[visible.length - 1].focus(); }
  }

  chips.forEach((chip) => chip.addEventListener('click', onChipClick));
  more.addEventListener('click', onMoreClick);
  rail.addEventListener('keydown', onRailKey);

  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(scheduleLayout);
    ro.observe(root);
  } else {
    window.addEventListener('resize', scheduleLayout);
  }

  applyFilter();
  layout();
  window.setTimeout(layout, 120);
  window.setTimeout(layout, 600);

  return () => {
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', scheduleLayout);
    chips.forEach((chip) => chip.removeEventListener('click', onChipClick));
    more.removeEventListener('click', onMoreClick);
    rail.removeEventListener('keydown', onRailKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fb',
  componentName: 'DensityAwareFilterBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 22 — Iridescent pill filter rail
   Five pills carrying a conic foil that sweeps as the pointer crosses, each a
   real toggle: the list below narrows to whatever carries at least one of the
   selected tags, and the rail counts what it is hiding. */

export const meta = {
  slug: 'iridescent-filter-rail',
  name: 'Iridescent filter rail',
  group: 'Navigation, Modals & Micro-UI',
  blurb: 'Five pills carrying a conic foil that sweeps as the pointer crosses. Each is a real toggle: the list narrows to what carries any selected tag, and the rail counts what it hides.',
  hint: 'toggle pills · clear all'
};

const TAGS = [
  { id: 'aqua', label: 'Aqua', hue: 'aqua' },
  { id: 'chrome', label: 'Chrome', hue: 'chrome' },
  { id: 'lime', label: 'Lime', hue: 'lime' },
  { id: 'gum', label: 'Gum', hue: 'gum' },
  { id: 'holo', label: 'Holo', hue: 'holo' }
];

const ITEMS = [
  { name: 'Aero Drift', tags: ['aqua', 'holo'], meta: 'MD · 3:34' },
  { name: 'Chrome Bloom', tags: ['chrome'], meta: 'MD · 3:07' },
  { name: 'Gel Static', tags: ['gum', 'aqua'], meta: 'MD · 4:03' },
  { name: 'Lime Wire', tags: ['lime'], meta: 'MD · 2:58' },
  { name: 'Deep Aqua', tags: ['aqua', 'chrome'], meta: 'MD · 3:18' }
];

const pillHtml = TAGS.map((tag) => `
      <button class="fx-ir__pill fx-ir__pill--${tag.hue}" type="button" data-tag="${tag.id}" aria-pressed="false">
        <i aria-hidden="true"></i>${tag.label}
      </button>`).join('');

const itemHtml = ITEMS.map((item) => `
      <li class="fx-ir__item" data-item data-tags="${item.tags.join(' ')}">
        <span class="fx-ir__dot" aria-hidden="true"></span>
        <b>${item.name}</b>
        <span class="fx-ir__tags">${item.tags.join(' · ')}</span>
        <i>${item.meta}</i>
      </li>`).join('');

const html = `
<div class="fx-ir" data-root>
  <span class="fx-ir__room" aria-hidden="true"></span>

  <div class="fx-ir__panel">
    <header class="fx-ir__head">
      <span class="fx-ir__kicker">AQUA LIBRARY · 05 TRACKS</span>
      <span class="fx-ir__count" data-count>SHOWING 05 / 05</span>
    </header>

    <div class="fx-ir__rail" role="group" aria-label="Filter by tag">${pillHtml}
    </div>

    <ul class="fx-ir__list">${itemHtml}
    </ul>

    <div class="fx-ir__foot">
      <span class="fx-ir__empty" data-empty hidden>NOTHING TAGGED THAT WAY</span>
      <button class="fx-ir__clear" type="button" data-clear>Clear all</button>
    </div>
  </div>

  <p class="fx-ir__hint">TOGGLE PILLS · THE LIST NARROWS TO ANY MATCH · CLEAR ALL RESETS</p>
</div>
`;

const css = `
.fx-ir{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 64% at 46% 26%,#EFE8FF,#CDBFF2 52%,#947FD1 100%);color:#221347;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-ir,.fx-ir *,.fx-ir *::before,.fx-ir *::after{box-sizing:border-box}
.fx-ir__room{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(34% 26% at 24% 12%,rgba(255,255,255,.94),transparent 70%),
    radial-gradient(46% 36% at 82% 84%,rgba(255,190,235,.5),transparent 74%),
    repeating-linear-gradient(116deg,rgba(255,255,255,.18) 0 1px,transparent 1px 10px)}
.fx-ir__panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92%,420px);
  padding:clamp(12px,3cqw,18px);border-radius:14px;
  background:linear-gradient(168deg,rgba(255,255,255,.88),rgba(240,231,255,.72) 52%,rgba(214,200,246,.82));
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 1px 0 #fff inset,0 20px 38px rgba(50,25,90,.28),0 0 0 1px rgba(50,25,90,.1);
  backdrop-filter:blur(8px)}
.fx-ir__head{display:flex;align-items:baseline;gap:8px;margin-bottom:10px}
.fx-ir__kicker{font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;
  color:#6A55A0;text-transform:uppercase}
.fx-ir__count{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.04em;
  color:#4A3480;font-variant-numeric:tabular-nums}
.fx-ir__rail{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
.fx-ir__pill{appearance:none;position:relative;cursor:pointer;display:inline-flex;align-items:center;gap:5px;
  padding:6px 11px 5px;border-radius:999px;overflow:hidden;
  border:1px solid rgba(255,255,255,.9);color:#221347;
  font-family:'Archivo','Segoe UI',sans-serif;font-size:11px;font-weight:600;letter-spacing:.005em;
  background:linear-gradient(180deg,rgba(255,255,255,.92),rgba(236,228,252,.72));
  box-shadow:0 1px 0 #fff inset,0 2px 6px rgba(50,25,90,.16);
  transition:transform .16s,box-shadow .2s}
.fx-ir__pill::before{content:"";position:absolute;inset:0;pointer-events:none;
  background:conic-gradient(from var(--ir-a, 0deg) at 30% 40%,
    rgba(160,240,255,.85),rgba(255,190,235,.85) 22%,rgba(255,246,180,.85) 42%,rgba(190,255,215,.85) 60%,rgba(200,210,255,.85) 80%,rgba(160,240,255,.85));
  opacity:0;transition:opacity .22s}
.fx-ir__pill:hover::before{opacity:.75}
.fx-ir__pill[aria-pressed="true"]{color:#12122E;transform:translateY(-1px);
  box-shadow:0 1px 0 rgba(255,255,255,.95) inset,0 6px 14px rgba(50,25,90,.28),0 0 0 1.5px rgba(255,255,255,.95)}
.fx-ir__pill[aria-pressed="true"]::before{opacity:1}
.fx-ir__pill i{position:relative;z-index:1;width:6px;height:6px;border-radius:50%;
  background:radial-gradient(circle at 34% 28%,#FFFFFF,#8E7CFF 62%,#4A3480);box-shadow:0 0 5px rgba(142,124,255,.9)}
.fx-ir__pill{position:relative}
.fx-ir__pill, .fx-ir__pill *{position:relative;z-index:1}
.fx-ir__pill::before{z-index:0}
.fx-ir__pill--chrome i{background:radial-gradient(circle at 34% 28%,#FFFFFF,#B9CBD6 62%,#6B8695)}
.fx-ir__pill--lime i{background:radial-gradient(circle at 34% 28%,#FFFFFF,#8BE04E 62%,#3D7A12)}
.fx-ir__pill--gum i{background:radial-gradient(circle at 34% 28%,#FFFFFF,#FF7EB6 62%,#8C1443)}
.fx-ir__pill--aqua i{background:radial-gradient(circle at 34% 28%,#FFFFFF,#38BEE6 62%,#0A5F7A)}
.fx-ir__pill--holo i{background:conic-gradient(from 0deg,#BFEFFF,#FFC6E6 30%,#FFF2BC 55%,#C3FFD6 78%,#CCD6FF)}
.fx-ir__pill:focus-visible{outline:2px solid #221347;outline-offset:2px}
.fx-ir__list{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.fx-ir__item{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:center;gap:7px;
  padding:6px 8px;border-radius:6px;border:1px solid rgba(255,255,255,.8);
  background:linear-gradient(168deg,rgba(255,255,255,.72),rgba(238,232,253,.5));
  box-shadow:0 1px 0 rgba(255,255,255,.9) inset}
.fx-ir__item[hidden]{display:none}
.fx-ir__dot{width:7px;height:7px;border-radius:2px;background:linear-gradient(168deg,#C6D9E4,#7E97A6);
  box-shadow:0 1px 0 rgba(255,255,255,.9) inset}
.fx-ir__item b{font-size:10.5px;color:#221347;font-weight:600;white-space:nowrap;overflow:hidden;
  text-overflow:ellipsis}
.fx-ir__tags{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.04em;color:#6A55A0;
  text-transform:uppercase}
.fx-ir__item i{font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:5.5px;
  letter-spacing:.03em;color:#4A3480}
.fx-ir__foot{display:flex;align-items:center;gap:8px;margin-top:10px}
.fx-ir__empty{font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.04em;color:#8C2C60}
.fx-ir__empty[hidden]{display:none}
.fx-ir__clear{margin-left:auto;appearance:none;cursor:pointer;padding:5px 9px 4px;border-radius:999px;
  border:1px solid rgba(34,19,71,.3);background:rgba(255,255,255,.7);color:#3A2A6E;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.05em;text-transform:uppercase;
  box-shadow:0 1px 0 #fff inset}
.fx-ir__clear:hover{background:#fff}
.fx-ir__clear:focus-visible{outline:2px solid #221347;outline-offset:2px}
.fx-ir__hint{position:absolute;left:0;right:0;bottom:6px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#3A2A6E}
@container (max-width:430px){
  .fx-ir__panel{width:min(94%,340px);padding:12px}
  .fx-ir__item{grid-template-columns:auto minmax(0,1fr) auto}
  .fx-ir__tags{display:none}
  .fx-ir__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(72%_64%_at_46%_26%,#EFE8FF,#CDBFF2_52%,#947FD1_100%)] text-[#221347] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(34%_26%_at_24%_12%,rgba(255,255,255,0.94),transparent_70%),radial-gradient(46%_36%_at_82%_84%,rgba(255,190,235,0.5),transparent_74%),repeating-linear-gradient(116deg,rgba(255,255,255,0.18)_0_1px,transparent_1px_10px)]" aria-hidden="true"></span>

  <div class="absolute left-1/2 top-1/2 w-[min(92%,420px)] -translate-x-1/2 -translate-y-1/2 rounded-[14px] border border-white/95 p-[clamp(12px,3cqw,18px)] shadow-[0_1px_0_#fff_inset,0_20px_38px_rgba(50,25,90,0.28),0_0_0_1px_rgba(50,25,90,0.1)] backdrop-blur-[8px]">
    <header class="mb-2.5 flex items-baseline gap-2">
      <span class="font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em] text-[#6A55A0]">AQUA LIBRARY · 05 TRACKS</span>
      <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[6px] tabular-nums tracking-[0.04em] text-[#4A3480]" data-count>SHOWING 05 / 05</span>
    </header>

    <div class="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter by tag">${pillHtml}
    </div>

    <ul class="fx-ir__list m-0 grid list-none gap-1 p-0">${itemHtml}
    </ul>

    <div class="mt-2.5 flex items-center gap-2">
      <span class="fx-ir__empty font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.04em] text-[#8C2C60]" data-empty hidden>NOTHING TAGGED THAT WAY</span>
      <button class="ml-auto cursor-pointer rounded-full border border-[rgba(34,19,71,0.3)] bg-white/70 px-2.5 pb-1 pt-[5px] font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#3A2A6E]" type="button" data-clear>Clear all</button>
    </div>
  </div>

  <p class="absolute inset-x-0 bottom-1.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#3A2A6E]">TOGGLE PILLS · THE LIST NARROWS TO ANY MATCH · CLEAR ALL RESETS</p>
</div>
`;

const twCss = `
.fx-ir__panel{background:linear-gradient(168deg,rgba(255,255,255,0.88),rgba(240,231,255,0.72)_52%,rgba(214,200,246,0.82))}
.fx-ir__pill{appearance:none;position:relative;cursor:pointer;display:inline-flex;align-items:center;gap:5px;padding:6px_11px_5px;border-radius:999px;overflow:hidden;border:1px_solid_rgba(255,255,255,0.9);color:#221347;font-size:11px;font-weight:600;background:linear-gradient(180deg,rgba(255,255,255,0.92),rgba(236,228,252,0.72));box-shadow:0_1px_0_#fff_inset,0_2px_6px_rgba(50,25,90,0.16);transition:transform_0.16s,box-shadow_0.2s}
.fx-ir__pill::before{content:"";position:absolute;inset:0;pointer-events:none;background:conic-gradient(from_var(--ir-a,0deg)_at_30%_40%,rgba(160,240,255,0.85),rgba(255,190,235,0.85)_22%,rgba(255,246,180,0.85)_42%,rgba(190,255,215,0.85)_60%,rgba(200,210,255,0.85)_80%,rgba(160,240,255,0.85));opacity:0;transition:opacity_0.22s}
.fx-ir__pill:hover::before{opacity:0.75}
.fx-ir__pill[aria-pressed="true"]{box-shadow:0_1px_0_rgba(255,255,255,0.95)_inset,0_6px_14px_rgba(50,25,90,0.28),0_0_0_1.5px_rgba(255,255,255,0.95)}
.fx-ir__pill[aria-pressed="true"]::before{opacity:1}
.fx-ir__pill i{position:relative;z-index:1;width:6px;height:6px;border-radius:50%;background:radial-gradient(circle_at_34%_28%,#FFFFFF,#8E7CFF_62%,#4A3480);box-shadow:0_0_5px_rgba(142,124,255,0.9)}
.fx-ir__pill > *{position:relative;z-index:1}
.fx-ir__pill--chrome i{background:radial-gradient(circle_at_34%_28%,#FFFFFF,#B9CBD6_62%,#6B8695)}
.fx-ir__pill--lime i{background:radial-gradient(circle_at_34%_28%,#FFFFFF,#8BE04E_62%,#3D7A12)}
.fx-ir__pill--gum i{background:radial-gradient(circle_at_34%_28%,#FFFFFF,#FF7EB6_62%,#8C1443)}
.fx-ir__pill--aqua i{background:radial-gradient(circle_at_34%_28%,#FFFFFF,#38BEE6_62%,#0A5F7A)}
.fx-ir__pill--holo i{background:conic-gradient(from_0deg,#BFEFFF,#FFC6E6_30%,#FFF2BC_55%,#C3FFD6_78%,#CCD6FF)}
.fx-ir__pill:focus-visible{outline:2px_solid_#221347;outline-offset:2px}
.fx-ir__item{display:grid;grid-template-columns:auto_minmax(0,1fr)_auto_auto;align-items:center;gap:7px;padding:6px_8px;border-radius:6px;border:1px_solid_rgba(255,255,255,0.8);background:linear-gradient(168deg,rgba(255,255,255,0.72),rgba(238,232,253,0.5));box-shadow:0_1px_0_rgba(255,255,255,0.9)_inset}
.fx-ir__item[hidden]{display:none}
.fx-ir__dot{width:7px;height:7px;border-radius:2px;background:linear-gradient(168deg,#C6D9E4,#7E97A6);box-shadow:0_1px_0_rgba(255,255,255,0.9)_inset}
.fx-ir__item b{font-size:10.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-ir__tags{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:0.04em;text-transform:uppercase;color:#6A55A0}
.fx-ir__item i{font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:5.5px;letter-spacing:0.03em;color:#4A3480}
.fx-ir__clear:hover{background:#fff}
.fx-ir__clear:focus-visible{outline:2px_solid_#221347;outline-offset:2px}
@container (max-width:430px){
  .fx-ir__item{grid-template-columns:auto_minmax(0,1fr)_auto}
  .fx-ir__tags{display:none}
}
`;

function setup(root) {
  const pills = Array.prototype.slice.call(root.querySelectorAll('[data-tag]'));
  const items = Array.prototype.slice.call(root.querySelectorAll('[data-item]'));
  const count = root.querySelector('[data-count]');
  const empty = root.querySelector('[data-empty]');
  const clear = root.querySelector('[data-clear]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const selected = new Set();
  const pad = (n) => String(n).padStart(2, '0');

  function apply() {
    let shown = 0;
    items.forEach((item) => {
      const tags = (item.dataset.tags || '').split(' ');
      const hit = selected.size === 0 || tags.some((tag) => selected.has(tag));
      item.hidden = !hit;
      if (hit) shown += 1;
    });
    count.textContent = 'SHOWING ' + pad(shown) + ' / ' + pad(items.length);
    empty.hidden = shown !== 0;
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const id = pill.dataset.tag;
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
      pill.setAttribute('aria-pressed', selected.has(id) ? 'true' : 'false');
      apply();
    });

    pill.addEventListener('pointermove', (event) => {
      if (reduce) return;
      const rect = pill.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / Math.max(1, rect.width);
      pill.style.setProperty('--ir-a', (nx * 220).toFixed(0) + 'deg');
    });

    pill.addEventListener('pointerleave', () => {
      pill.style.setProperty('--ir-a', '0deg');
    });
  });

  clear.addEventListener('click', () => {
    selected.clear();
    pills.forEach((pill) => pill.setAttribute('aria-pressed', 'false'));
    apply();
  });

  apply();
  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ir',
  componentName: 'IridescentFilterRail'
});

export const mount = component.mount;
export const code = component.code;
export default component;

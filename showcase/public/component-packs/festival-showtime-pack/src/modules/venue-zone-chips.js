import { define } from '../_kit.js';

/* 18 — Venue zone chips
   Zone chips filter a schematic site map: the chosen zone fills with its
   colour, the rest recede, and the detail line reports capacity and walk. */

export const meta = {
  slug: 'venue-zone-chips',
  name: 'Venue zone chips',
  group: 'Schedule & Rules',
  blurb: 'Zone chips that light one area of a schematic site map, recede the rest, and report capacity and walking time.',
  hint: 'pick a zone chip or tap the map'
};

const ZONES = [
  { id: 'attic', label: 'Attic', tone: '#8B6CFF', detail: 'ATTIC · 120 seats · 4 min from Gate A · acoustic only' },
  { id: 'kiln', label: 'Kiln Yard', tone: '#FFB347', detail: 'KILN YARD · 900 capacity · 3 min from Gate A · bass until 22:00' },
  { id: 'yard', label: 'The Yard', tone: '#C8FF00', detail: 'THE YARD · open market · 12 kitchens · step-free throughout' },
  { id: 'river', label: 'Riverside', tone: '#EC4899', detail: 'RIVERSIDE · 2,400 capacity · 6 min from Gate A · open air' },
  { id: 'gate', label: 'Gate A', tone: '#37E6D2', detail: 'GATE A · main entry · bag check · re-entry until 22:00' }
];

const chips = ZONES.map(
  (zone) => `    <button class="fx-vz__chip fx-vz__chip--${zone.id}" type="button" data-zone="${zone.id}" aria-pressed="false">${zone.label}</button>`
).join('\n');

const html = `
<div class="fx-vz">
  <div class="fx-vz__head">
    <p class="fx-vz__kicker">SITE MAP · FIVE ZONES</p>
    <p class="fx-vz__count" data-count>ALL ZONES</p>
  </div>

  <div class="fx-vz__chips" role="group" aria-label="Venue zones">
    <button class="fx-vz__chip fx-vz__chip--all is-on" type="button" data-zone="all" aria-pressed="true">All</button>
${chips}
  </div>

  <div class="fx-vz__mapWrap">
    <svg class="fx-vz__map" viewBox="0 0 400 170" preserveAspectRatio="xMidYMid meet" aria-label="Festival site map" role="img">
      <rect x="0" y="0" width="400" height="170" fill="#0B1016"/>
      <g class="fx-vz__grid" stroke="rgba(233,239,246,.06)" stroke-width="1">
        <path d="M0 40H400M0 80H400M0 120H400M80 0V170M160 0V170M240 0V170M320 0V170"/>
      </g>
      <g class="fx-vz__links" stroke="rgba(233,239,246,.16)" stroke-width="1" stroke-dasharray="3 4" fill="none">
        <path d="M62 68 62 92M134 127 200 127M200 127 250 96M250 96 300 120M300 120 300 140"/>
      </g>
      <g class="fx-vz__zone" data-zone="attic" tabindex="0" role="button" aria-label="Attic zone">
        <rect x="16" y="14" width="92" height="48" rx="3"/>
        <text x="24" y="34">ATTIC</text>
      </g>
      <g class="fx-vz__zone" data-zone="kiln" tabindex="0" role="button" aria-label="Kiln Yard zone">
        <rect x="16" y="96" width="108" height="58" rx="3"/>
        <text x="24" y="118">KILN YARD</text>
      </g>
      <g class="fx-vz__zone" data-zone="yard" tabindex="0" role="button" aria-label="The Yard zone">
        <rect x="148" y="92" width="96" height="66" rx="3"/>
        <text x="156" y="114">THE YARD</text>
      </g>
      <g class="fx-vz__zone" data-zone="river" tabindex="0" role="button" aria-label="Riverside zone">
        <path d="M254 30h128v54H254z"/>
        <text x="262" y="50">RIVERSIDE</text>
      </g>
      <g class="fx-vz__zone" data-zone="gate" tabindex="0" role="button" aria-label="Gate A zone">
        <rect x="272" y="126" width="56" height="28" rx="3"/>
        <text x="279" y="144">GATE A</text>
      </g>
      <g class="fx-vz__flags" fill="#EC4899">
        <circle cx="62" cy="68" r="2.5"/><circle cx="300" cy="120" r="2.5"/>
      </g>
    </svg>
  </div>

  <p class="fx-vz__detail" data-detail aria-live="polite">ALL ZONES · tap a chip to isolate one area of the site</p>
</div>
`;

const css = `
.fx-vz{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  padding:13px 16px 12px}
.fx-vz *,.fx-vz *::before,.fx-vz *::after{box-sizing:border-box}
.fx-vz__head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:8px}
.fx-vz__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.22em;
  color:#8492A2}
.fx-vz__count{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;
  color:#C8FF00}
.fx-vz__chips{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px}
.fx-vz__chip{appearance:none;cursor:pointer;border-radius:999px;border:1px solid rgba(233,239,246,.2);
  background:transparent;color:#B3C0CF;padding:4px 9px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.08em;transition:background .2s,color .2s,border-color .2s}
.fx-vz__chip:hover{border-color:rgba(233,239,246,.5);color:#E9EFF6}
.fx-vz__chip:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-vz__chip.is-on{background:#E9EFF6;border-color:#E9EFF6;color:#0D1117}
.fx-vz__chip--attic.is-on{background:#8B6CFF;border-color:#8B6CFF;color:#0D1117}
.fx-vz__chip--kiln.is-on{background:#FFB347;border-color:#FFB347;color:#0D1117}
.fx-vz__chip--yard.is-on{background:#C8FF00;border-color:#C8FF00;color:#0D1117}
.fx-vz__chip--river.is-on{background:#EC4899;border-color:#EC4899;color:#0D1117}
.fx-vz__chip--gate.is-on{background:#37E6D2;border-color:#37E6D2;color:#0D1117}
.fx-vz__mapWrap{flex:1;min-height:0;border:1px solid rgba(233,239,246,.12);overflow:hidden;background:#0B1016}
.fx-vz__map{display:block;width:100%;height:100%}
.fx-vz__zone{cursor:pointer;outline:none;transition:opacity .25s}
.fx-vz__zone rect,.fx-vz__zone path{fill:#17212C;stroke:rgba(233,239,246,.32);stroke-width:1;
  transition:fill .3s,stroke .3s}
.fx-vz__zone text{fill:#B6C4D4;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.1em;transition:fill .3s}
.fx-vz__zone:hover rect,.fx-vz__zone:hover path{stroke:#C8FF00}
.fx-vz__zone:focus-visible rect,.fx-vz__zone:focus-visible path{stroke:#C8FF00;stroke-width:2}
.fx-vz.is-on .fx-vz__zone{opacity:.42}
.fx-vz.is-on .fx-vz__zone.is-hot{opacity:1}
.fx-vz__zone.is-hot rect,.fx-vz__zone.is-hot path{stroke:#0D1117}
.fx-vz__zone.is-hot text{fill:#0D1117;font-weight:600}
.fx-vz__zone[data-zone="attic"].is-hot rect{fill:#8B6CFF}
.fx-vz__zone[data-zone="kiln"].is-hot rect{fill:#FFB347}
.fx-vz__zone[data-zone="yard"].is-hot rect{fill:#C8FF00}
.fx-vz__zone[data-zone="river"].is-hot path{fill:#EC4899}
.fx-vz__zone[data-zone="gate"].is-hot rect{fill:#37E6D2}
.fx-vz__detail{margin:8px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;
  line-height:1.5;letter-spacing:.06em;color:#5B6878;min-height:18px}
.fx-vz__detail.is-on{color:#C7D3E0}
@media (prefers-reduced-motion:reduce){.fx-vz__chip,.fx-vz__zone,.fx-vz__zone rect,.fx-vz__zone path{transition:none}}
`;

const twHtml = `
<div class="fx-vz relative flex h-full w-full flex-col overflow-hidden bg-[#0D1117] px-4 pb-3 pt-3.5 text-[#E9EFF6] font-sans">
  <div class="mb-2 flex items-baseline justify-between">
    <p class="m-0 font-mono text-[7px] tracking-[0.22em] text-[#8492A2]">SITE MAP · FIVE ZONES</p>
    <p class="m-0 font-mono text-[6.5px] tracking-[0.14em] text-[#C8FF00]" data-count>ALL ZONES</p>
  </div>

  <div class="mb-2 flex flex-wrap gap-1" role="group" aria-label="Venue zones">
    <button class="fx-vz__chip fx-vz__chip--all is-on cursor-pointer appearance-none rounded-full border border-[#E9EFF6] bg-[#E9EFF6] px-[9px] py-1 font-mono text-[6.5px] tracking-[0.08em] text-[#0D1117]" type="button" data-zone="all" aria-pressed="true">All</button>
${chips}
  </div>

  <div class="min-h-0 flex-1 overflow-hidden border border-[rgba(233,239,246,0.12)] bg-[#0B1016]">
    <svg class="block h-full w-full" viewBox="0 0 400 170" preserveAspectRatio="xMidYMid meet" aria-label="Festival site map" role="img">
      <rect x="0" y="0" width="400" height="170" fill="#0B1016"/>
      <g stroke="rgba(233,239,246,0.06)" stroke-width="1"><path d="M0 40H400M0 80H400M0 120H400M80 0V170M160 0V170M240 0V170M320 0V170"/></g>
      <g stroke="rgba(233,239,246,0.16)" stroke-width="1" stroke-dasharray="3 4" fill="none"><path d="M62 68 62 92M134 127 200 127M200 127 250 96M250 96 300 120M300 120 300 140"/></g>
      <g class="fx-vz__zone" data-zone="attic" tabindex="0" role="button" aria-label="Attic zone"><rect x="16" y="14" width="92" height="48" rx="3"/><text x="24" y="34">ATTIC</text></g>
      <g class="fx-vz__zone" data-zone="kiln" tabindex="0" role="button" aria-label="Kiln Yard zone"><rect x="16" y="96" width="108" height="58" rx="3"/><text x="24" y="118">KILN YARD</text></g>
      <g class="fx-vz__zone" data-zone="yard" tabindex="0" role="button" aria-label="The Yard zone"><rect x="148" y="92" width="96" height="66" rx="3"/><text x="156" y="114">THE YARD</text></g>
      <g class="fx-vz__zone" data-zone="river" tabindex="0" role="button" aria-label="Riverside zone"><path d="M254 30h128v54H254z"/><text x="262" y="50">RIVERSIDE</text></g>
      <g class="fx-vz__zone" data-zone="gate" tabindex="0" role="button" aria-label="Gate A zone"><rect x="272" y="126" width="56" height="28" rx="3"/><text x="279" y="144">GATE A</text></g>
      <g fill="#EC4899"><circle cx="62" cy="68" r="2.5"/><circle cx="300" cy="120" r="2.5"/></g>
    </svg>
  </div>

  <p class="mb-0 mt-2 min-h-[18px] font-mono text-[6px] leading-relaxed tracking-[0.06em] text-[#5B6878]" data-detail aria-live="polite">ALL ZONES · tap a chip to isolate one area of the site</p>
</div>
`;

const twCss = `
.fx-vz__chip{appearance:none;cursor:pointer;border-radius:999px;border:1px solid rgba(233,239,246,0.2);background:transparent;color:#B3C0CF;padding:4px 9px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;transition:background .2s,color .2s,border-color .2s}
.fx-vz__chip:hover{border-color:rgba(233,239,246,0.5);color:#E9EFF6}
.fx-vz__chip:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-vz__chip.is-on{color:#0D1117}
.fx-vz__chip--all.is-on{background:#E9EFF6;border-color:#E9EFF6}
.fx-vz__chip--attic.is-on{background:#8B6CFF;border-color:#8B6CFF}
.fx-vz__chip--kiln.is-on{background:#FFB347;border-color:#FFB347}
.fx-vz__chip--yard.is-on{background:#C8FF00;border-color:#C8FF00}
.fx-vz__chip--river.is-on{background:#EC4899;border-color:#EC4899}
.fx-vz__chip--gate.is-on{background:#37E6D2;border-color:#37E6D2}
.fx-vz__zone{cursor:pointer;outline:none;transition:opacity .25s}
.fx-vz__zone rect,.fx-vz__zone path{fill:#17212C;stroke:rgba(233,239,246,0.32);stroke-width:1;transition:fill .3s,stroke .3s}
.fx-vz__zone text{fill:#B6C4D4;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;transition:fill .3s}
.fx-vz__zone:hover rect,.fx-vz__zone:hover path{stroke:#C8FF00}
.fx-vz__zone:focus-visible rect,.fx-vz__zone:focus-visible path{stroke:#C8FF00;stroke-width:2}
.fx-vz.is-on .fx-vz__zone{opacity:.42}
.fx-vz.is-on .fx-vz__zone.is-hot{opacity:1}
.fx-vz__zone.is-hot rect,.fx-vz__zone.is-hot path{stroke:#0D1117}
.fx-vz__zone.is-hot text{fill:#0D1117;font-weight:600}
.fx-vz__zone[data-zone="attic"].is-hot rect{fill:#8B6CFF}
.fx-vz__zone[data-zone="kiln"].is-hot rect{fill:#FFB347}
.fx-vz__zone[data-zone="yard"].is-hot rect{fill:#C8FF00}
.fx-vz__zone[data-zone="river"].is-hot path{fill:#EC4899}
.fx-vz__zone[data-zone="gate"].is-hot rect{fill:#37E6D2}
.fx-vz__detail.is-on{color:#C7D3E0}
@media (prefers-reduced-motion:reduce){.fx-vz__chip,.fx-vz__zone,.fx-vz__zone rect,.fx-vz__zone path{transition:none}}
`;

function setup(root) {
  const chips = Array.from(root.querySelectorAll('.fx-vz__chip'));
  const zones = Array.from(root.querySelectorAll('.fx-vz__zone'));
  const detail = root.querySelector('[data-detail]');
  const count = root.querySelector('[data-count]');
  const ac = new AbortController();
  const signal = ac.signal;

  const DATA = [
  { id: 'attic', label: 'Attic', tone: '#8B6CFF', detail: 'ATTIC · 120 seats · 4 min from Gate A · acoustic only' },
  { id: 'kiln', label: 'Kiln Yard', tone: '#FFB347', detail: 'KILN YARD · 900 capacity · 3 min from Gate A · bass until 22:00' },
  { id: 'yard', label: 'The Yard', tone: '#C8FF00', detail: 'THE YARD · open market · 12 kitchens · step-free throughout' },
  { id: 'river', label: 'Riverside', tone: '#EC4899', detail: 'RIVERSIDE · 2,400 capacity · 6 min from Gate A · open air' },
  { id: 'gate', label: 'Gate A', tone: '#37E6D2', detail: 'GATE A · main entry · bag check · re-entry until 22:00' }
];

  function select(id) {
    if (!id || id === 'all') {
      root.classList.remove('is-on');
      zones.forEach((zone) => zone.classList.remove('is-hot'));
      chips.forEach((chip) => {
        const on = chip.dataset.zone === 'all';
        chip.classList.toggle('is-on', on);
        chip.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      detail.textContent = 'ALL ZONES · tap a chip to isolate one area of the site';
      detail.classList.remove('is-on');
      count.textContent = 'ALL ZONES';
      return;
    }
    const zone = DATA.find((item) => item.id === id);
    if (!zone) return;
    root.classList.add('is-on');
    zones.forEach((el) => el.classList.toggle('is-hot', el.dataset.zone === id));
    chips.forEach((chip) => {
      const on = chip.dataset.zone === id;
      chip.classList.toggle('is-on', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    detail.textContent = zone.detail;
    detail.classList.add('is-on');
    count.textContent = zone.label.toUpperCase();
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => select(chip.dataset.zone), { signal });
  });

  zones.forEach((zone) => {
    zone.addEventListener('click', () => select(zone.dataset.zone), { signal });
    zone.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        select(zone.dataset.zone);
      }
    }, { signal });
  });

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-vz',
  componentName: 'VenueZoneChips'
});

export const mount = component.mount;
export const code = component.code;
export default component;

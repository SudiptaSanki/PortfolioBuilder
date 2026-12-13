import { define } from '../_kit.js';

/* 13 — Day selector grid
   Six sharp-cornered day tiles (00–05) on Deep Plum, colour-coded, that
   switch a live schedule panel. Zero radius, 2px plum separation. */

export const meta = {
  slug: 'day-selector-grid',
  name: 'Day selector grid',
  group: 'Schedule & Rules',
  blurb: 'Six sharp-cornered, colour-coded day tiles on Deep Plum #27003E that swap a live schedule panel with no page reload.',
  hint: 'pick a day tile'
};

const DAYS = [
  {
    n: '00', date: '10 DEC', label: 'Warm-up', tone: 'lime',
    kicker: 'PRE-FEST · KILN YARD',
    title: 'Build-up night',
    rows: [
      ['17:30', 'Volunteer briefing', 'Kiln Yard'],
      ['19:00', 'Open decks', 'Kiln Yard'],
      ['21:00', 'Sound check, public', 'Riverside']
    ]
  },
  {
    n: '01', date: '12 DEC', label: 'Opening', tone: 'pink',
    kicker: 'NIGHT ONE · RIVERSIDE',
    title: 'The gates open',
    rows: [
      ['17:00', 'Gates + wristbands', 'Riverside'],
      ['18:30', 'Brass collective', 'Riverside'],
      ['21:00', 'Headline: Low Fog', 'Riverside']
    ]
  },
  {
    n: '02', date: '13 DEC', label: 'Kiln night', tone: 'cyan',
    kicker: 'NIGHT TWO · KILN YARD',
    title: 'Bass in the floor',
    rows: [
      ['18:00', 'Doors', 'Kiln Yard'],
      ['20:00', 'Plate reverb set', 'Kiln Yard'],
      ['22:30', 'Late DJ: Ember', 'Kiln Yard']
    ]
  },
  {
    n: '03', date: '14 DEC', label: 'Words', tone: 'amber',
    kicker: 'NIGHT THREE · ATTIC',
    title: 'Poetry and panels',
    rows: [
      ['17:00', 'Open mic sign-up', 'Attic'],
      ['18:00', 'Slam heat one', 'Attic'],
      ['20:00', 'Panel: making a scene', 'Attic']
    ]
  },
  {
    n: '04', date: '15 DEC', label: 'Market', tone: 'violet',
    kicker: 'NIGHT FOUR · THE YARD',
    title: 'Twelve kitchens',
    rows: [
      ['16:00', 'Market opens', 'The Yard'],
      ['19:00', "Chef's table", 'The Yard'],
      ['21:30', 'Acoustic encore', 'Attic']
    ]
  },
  {
    n: '05', date: '16 DEC', label: 'Finale', tone: 'bone',
    kicker: 'NIGHT FIVE · ALL STAGES',
    title: 'Last song, all in',
    rows: [
      ['17:00', 'Gates + re-entry', 'Riverside'],
      ['20:00', 'All-stage relay', 'All stages'],
      ['23:30', 'Encore, then lights', 'Riverside']
    ]
  }
];

const DAY_DATA = DAYS.map((d) => ({ kicker: d.kicker, title: d.title, rows: d.rows }));

const tiles = DAYS.map(
  (day, i) => `    <button class="fx-dg__tile fx-dg__tile--${day.tone}${i === 0 ? ' is-on' : ''}" type="button" role="tab" data-day="${i}" aria-selected="${i === 0 ? 'true' : 'false'}">
      <span class="fx-dg__n">${day.n}</span>
      <span class="fx-dg__date">${day.date}</span>
      <span class="fx-dg__label">${day.label}</span>
    </button>`
).join('\n');

const html = `
<div class="fx-dg">
  <div class="fx-dg__head">
    <p class="fx-dg__kicker">SCHEDULE · SIX TILES</p>
    <p class="fx-dg__hint">TAP A DAY</p>
  </div>

  <div class="fx-dg__grid" role="tablist" aria-label="Festival days">
${tiles}
  </div>

  <div class="fx-dg__panel" data-panel role="tabpanel" aria-live="polite">
    <p class="fx-dg__panelKicker" data-kicker>${DAYS[0].kicker}</p>
    <h3 class="fx-dg__panelTitle" data-title>${DAYS[0].title}</h3>
    <ul class="fx-dg__rows" data-rows>
${DAYS[0].rows
  .map((row) => `      <li class="fx-dg__row"><span class="fx-dg__time">${row[0]}</span><span class="fx-dg__event">${row[1]}</span><span class="fx-dg__stage">${row[2]}</span></li>`)
  .join('\n')}
    </ul>
  </div>
</div>
`;

const css = `
.fx-dg{position:relative;width:100%;height:100%;overflow:hidden;background:#27003E;color:#F3ECFA;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;padding:14px 16px 12px}
.fx-dg *,.fx-dg *::before,.fx-dg *::after{box-sizing:border-box}
.fx-dg__head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:9px}
.fx-dg__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.22em;
  color:#B98BD6}
.fx-dg__hint{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.16em;
  color:#9A6BB8}
.fx-dg__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
.fx-dg__tile{appearance:none;border:2px solid #27003E;border-radius:0;cursor:pointer;
  display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;
  padding:7px 8px;min-height:60px;text-align:left;transition:transform .16s,filter .2s;position:relative}
.fx-dg__tile:hover{transform:translateY(-2px);filter:brightness(1.1)}
.fx-dg__tile:focus-visible{outline:2px solid #F3ECFA;outline-offset:2px}
.fx-dg__tile.is-on{outline:2px solid #F3ECFA;outline-offset:0}
.fx-dg__tile--lime{background:#C8FF00;color:#1A2400}
.fx-dg__tile--pink{background:#EC4899;color:#22030F}
.fx-dg__tile--cyan{background:#37E6D2;color:#00201C}
.fx-dg__tile--amber{background:#FFB347;color:#241300}
.fx-dg__tile--violet{background:#8B6CFF;color:#11052B}
.fx-dg__tile--bone{background:#F3ECFA;color:#27003E}
.fx-dg__n{font-size:22px;line-height:.9;letter-spacing:-.05em;font-weight:600;font-variant-numeric:tabular-nums}
.fx-dg__date{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;margin-top:4px}
.fx-dg__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.06em;
  margin-top:2px;text-transform:uppercase;opacity:.75}
.fx-dg__panel{margin-top:10px;flex:1;min-height:0;background:#1B0029;border:2px solid #27003E;
  padding:10px 11px;display:flex;flex-direction:column;overflow:hidden}
.fx-dg__panelKicker{margin:0 0 3px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.18em;color:#C8FF00}
.fx-dg__panelTitle{margin:0 0 7px;font-size:14px;letter-spacing:-.025em;font-weight:500}
.fx-dg__rows{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:1px;overflow:auto;
  scrollbar-width:none}
.fx-dg__rows::-webkit-scrollbar{display:none}
.fx-dg__row{display:grid;grid-template-columns:40px 1fr auto;gap:7px;align-items:baseline;
  padding:4px 0;border-top:1px solid rgba(243,236,250,.12);font-size:9.5px}
.fx-dg__time{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.04em;color:#EC4899}
.fx-dg__event{color:#E7DCF2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-dg__stage{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.08em;
  color:#9A6BB8;text-transform:uppercase;white-space:nowrap}
.fx-dg__panel.is-swap{animation:fx-dg-swap .32s cubic-bezier(.2,.7,.2,1)}
@keyframes fx-dg-swap{0%{opacity:0;transform:translateY(6px)}100%{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.fx-dg__tile{transition:none}.fx-dg__panel.is-swap{animation:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#27003E] px-4 pb-3 pt-3.5 text-[#F3ECFA] font-sans">
  <div class="mb-2 flex items-baseline justify-between">
    <p class="m-0 font-mono text-[7px] tracking-[0.22em] text-[#B98BD6]">SCHEDULE · SIX TILES</p>
    <p class="m-0 font-mono text-[6.5px] tracking-[0.16em] text-[#9A6BB8]">TAP A DAY</p>
  </div>

  <div class="grid grid-cols-3 gap-[5px]" role="tablist" aria-label="Festival days">
${tiles}
  </div>

  <div class="fx-dg__panel mt-2.5 flex min-h-0 flex-1 flex-col overflow-hidden border-2 border-[#27003E] bg-[#1B0029] px-[11px] py-2.5" data-panel role="tabpanel" aria-live="polite">
    <p class="mb-1 mt-0 font-mono text-[6.5px] tracking-[0.18em] text-[#C8FF00]" data-kicker>${DAYS[0].kicker}</p>
    <h3 class="mb-[7px] mt-0 text-[14px] font-medium tracking-[-0.025em]" data-title>${DAYS[0].title}</h3>
    <ul class="fx-dg__rows m-0 flex list-none flex-col gap-px overflow-auto p-0" data-rows>
${DAYS[0].rows
  .map((row) => `      <li class="grid grid-cols-[40px_1fr_auto] items-baseline gap-[7px] border-t border-[rgba(243,236,250,0.12)] py-1 text-[9.5px]"><span class="font-mono text-[7.5px] tracking-[0.04em] text-[#EC4899]">${row[0]}</span><span class="truncate text-[#E7DCF2]">${row[1]}</span><span class="whitespace-nowrap font-mono text-[6px] uppercase tracking-[0.08em] text-[#9A6BB8]">${row[2]}</span></li>`)
  .join('\n')}
    </ul>
  </div>
</div>
`;

const twCss = `
.fx-dg__tile{appearance:none;border:2px solid #27003E;border-radius:0;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;padding:7px 8px;min-height:60px;text-align:left;transition:transform .16s,filter .2s}
.fx-dg__tile:hover{transform:translateY(-2px);filter:brightness(1.1)}
.fx-dg__tile:focus-visible{outline:2px solid #F3ECFA;outline-offset:2px}
.fx-dg__tile.is-on{outline:2px solid #F3ECFA;outline-offset:0}
.fx-dg__tile--lime{background:#C8FF00;color:#1A2400}
.fx-dg__tile--pink{background:#EC4899;color:#22030F}
.fx-dg__tile--cyan{background:#37E6D2;color:#00201C}
.fx-dg__tile--amber{background:#FFB347;color:#241300}
.fx-dg__tile--violet{background:#8B6CFF;color:#11052B}
.fx-dg__tile--bone{background:#F3ECFA;color:#27003E}
.fx-dg__n{font-size:22px;line-height:.9;letter-spacing:-.05em;font-weight:600}
.fx-dg__date{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;margin-top:4px}
.fx-dg__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.06em;margin-top:2px;text-transform:uppercase;opacity:.75}
.fx-dg__rows{scrollbar-width:none}
.fx-dg__rows::-webkit-scrollbar{display:none}
.fx-dg__panel.is-swap{animation:fx-dg-swap .32s cubic-bezier(.2,.7,.2,1)}
@keyframes fx-dg-swap{0%{opacity:0;transform:translateY(6px)}100%{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.fx-dg__tile{transition:none}.fx-dg__panel.is-swap{animation:none}}
`;

function setup(root) {
  const tiles = Array.from(root.querySelectorAll('[data-day]'));
  const panel = root.querySelector('[data-panel]');
  const kicker = root.querySelector('[data-kicker]');
  const title = root.querySelector('[data-title]');
  const rows = root.querySelector('[data-rows]');
  const ac = new AbortController();
  const signal = ac.signal;
  let active = 0;

  const DATA = [
  {
    n: '00', date: '10 DEC', label: 'Warm-up', tone: 'lime',
    kicker: 'PRE-FEST · KILN YARD',
    title: 'Build-up night',
    rows: [
      ['17:30', 'Volunteer briefing', 'Kiln Yard'],
      ['19:00', 'Open decks', 'Kiln Yard'],
      ['21:00', 'Sound check, public', 'Riverside']
    ]
  },
  {
    n: '01', date: '12 DEC', label: 'Opening', tone: 'pink',
    kicker: 'NIGHT ONE · RIVERSIDE',
    title: 'The gates open',
    rows: [
      ['17:00', 'Gates + wristbands', 'Riverside'],
      ['18:30', 'Brass collective', 'Riverside'],
      ['21:00', 'Headline: Low Fog', 'Riverside']
    ]
  },
  {
    n: '02', date: '13 DEC', label: 'Kiln night', tone: 'cyan',
    kicker: 'NIGHT TWO · KILN YARD',
    title: 'Bass in the floor',
    rows: [
      ['18:00', 'Doors', 'Kiln Yard'],
      ['20:00', 'Plate reverb set', 'Kiln Yard'],
      ['22:30', 'Late DJ: Ember', 'Kiln Yard']
    ]
  },
  {
    n: '03', date: '14 DEC', label: 'Words', tone: 'amber',
    kicker: 'NIGHT THREE · ATTIC',
    title: 'Poetry and panels',
    rows: [
      ['17:00', 'Open mic sign-up', 'Attic'],
      ['18:00', 'Slam heat one', 'Attic'],
      ['20:00', 'Panel: making a scene', 'Attic']
    ]
  },
  {
    n: '04', date: '15 DEC', label: 'Market', tone: 'violet',
    kicker: 'NIGHT FOUR · THE YARD',
    title: 'Twelve kitchens',
    rows: [
      ['16:00', 'Market opens', 'The Yard'],
      ['19:00', "Chef's table", 'The Yard'],
      ['21:30', 'Acoustic encore', 'Attic']
    ]
  },
  {
    n: '05', date: '16 DEC', label: 'Finale', tone: 'bone',
    kicker: 'NIGHT FIVE · ALL STAGES',
    title: 'Last song, all in',
    rows: [
      ['17:00', 'Gates + re-entry', 'Riverside'],
      ['20:00', 'All-stage relay', 'All stages'],
      ['23:30', 'Encore, then lights', 'Riverside']
    ]
  }
];

  function render(index) {
    active = index;
    const day = DATA[index];
    kicker.textContent = day.kicker;
    title.textContent = day.title;
    rows.innerHTML = day.rows.map((row) =>
      '<li class="fx-dg__row"><span class="fx-dg__time">' + row[0] + '</span>' +
      '<span class="fx-dg__event">' + row[1] + '</span>' +
      '<span class="fx-dg__stage">' + row[2] + '</span></li>'
    ).join('');
    tiles.forEach((tile, i) => {
      tile.classList.toggle('is-on', i === index);
      tile.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });
    panel.classList.remove('is-swap');
    void panel.offsetWidth;
    panel.classList.add('is-swap');
  }

  tiles.forEach((tile, i) => {
    tile.addEventListener('click', () => render(i), { signal });
    tile.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const next = (i + (event.key === 'ArrowRight' ? 1 : -1) + tiles.length) % tiles.length;
      tiles[next].focus();
      render(next);
    }, { signal });
  });

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dg',
  componentName: 'DaySelectorGrid'
});

export const mount = component.mount;
export const code = component.code;
export default component;

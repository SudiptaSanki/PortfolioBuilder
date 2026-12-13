/* Sable & Loom — loom bank: catalogue, filters, paging, part sheet */
(() => {
  'use strict';

  /* ---------- cutout art ---------- */
  const S = (inner, label) =>
    `<svg viewBox="0 0 200 140" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${label}">${inner}</svg>`;

  const artShuttle = (kind, label) => {
    const shapes = {
      boat: `<path d="M12 74C30 58 54 52 80 52h66c24 0 40 8 48 22-8 14-24 22-48 22H80c-26 0-50-6-68-22z"/>
        <path d="M62 64h88a10 10 0 0 1 0 20H62a10 10 0 0 1 0-20z" stroke-width="1.2"/>
        <path d="M84 68h44a6 6 0 0 1 0 12H84a6 6 0 0 1 0-12z" opacity=".8"/>
        <path d="M92 68v12M100 68v12M108 68v12M116 68v12" stroke-width=".7" opacity=".5"/>
        <path d="M194 74h6M12 74H2" opacity=".7"/>
        <circle cx="146" cy="74" r="2.6" fill="#E11D48" stroke="none"/>`,
      pirn: `<path d="M10 70C30 56 56 50 84 50h56c26 0 42 10 50 24-8 14-24 24-50 24H84c-28 0-54-6-74-28z"/>
        <path d="M70 62h74a12 12 0 0 1 0 24H70a12 12 0 0 1 0-24z" stroke-width="1.2"/>
        <path d="M70 62v24M144 62v24" opacity=".55"/>
        <path d="M88 68h42a6 6 0 0 1 0 12H88a6 6 0 0 1 0-12z" opacity=".85"/>
        <path d="M96 68v12M104 68v12M112 68v12M120 68v12" stroke-width=".7" opacity=".5"/>
        <path d="M190 74h8M10 70H0" opacity=".65"/>
        <circle cx="76" cy="74" r="2.6" fill="#E11D48" stroke="none"/>`,
      endfeed: `<path d="M24 70c18-12 36-18 62-18h56v36H86c-26 0-44-6-62-18z"/>
        <path d="M142 52v36M118 52v36" opacity=".7"/>
        <path d="M142 58h22v24h-22" opacity=".9"/>
        <path d="M24 70H6" opacity=".6"/><circle cx="132" cy="70" r="3" fill="#A3E635" stroke="none"/>`,
      ski: `<path d="M8 80c30-6 52-28 92-28h70c12 0 18 4 22 8-6 6-14 10-30 10H96c-32 0-56 12-88 10z"/>
        <path d="M30 76c26-8 46-16 70-16" opacity=".5"/>
        <path d="M8 80H0" opacity=".6"/><circle cx="126" cy="58" r="3" fill="#A3E635" stroke="none"/>`,
      cane: `<path d="M26 66c22-10 48-14 74-14h40c18 0 32 6 40 14-8 10-22 18-40 18H100c-26 0-52-6-74-18z" opacity=".9"/>
        <path d="M48 56v26M70 50v36M96 48v40M122 48v40M148 50v36M170 56v26" opacity=".55"/>
        <path d="M26 66H4" opacity=".7"/>
        <path d="M60 78c20 6 60 6 82 0" opacity=".4"/>`,
      stick: `<path d="M22 62h120c18 0 34 4 46 8-12 4-28 8-46 8H22z"/>
        <path d="M22 62v16M52 62v16" opacity=".5"/>
        <path d="M158 62c8 0 18 2 30 8-12 6-22 8-30 8" opacity=".7"/>
        <path d="M0 70h22" opacity=".6"/><circle cx="112" cy="70" r="3" fill="#E11D48" stroke="none"/>`
    };
    return S(shapes[kind], label);
  };

  const artReed = (wires, label, brass) => {
    let teeth = '';
    const x0 = 46, x1 = 154, y0 = 36, y1 = 104;
    for (let i = 0; i < wires; i++) {
      const x = x0 + ((x1 - x0) * i) / (wires - 1);
      teeth += `<path d="M${x.toFixed(1)} ${y0 + 8}V${y1 - 8}" stroke-width=".9" opacity=".8"/>`;
    }
    return S(`
      <rect x="${x0 - 6}" y="${y0 - 8}" width="${x1 - x0 + 12}" height="${y1 - y0 + 16}"/>
      <path d="M${x0 - 6} ${y0 + 8}h${x1 - x0 + 12}M${x0 - 6} ${y1 - 8}h${x1 - x0 + 12}" stroke-width="2"/>
      ${teeth}
      <path d="M100 ${y0 - 8}V${y0 - 22}M86 ${y0 - 22}h28" opacity=".75"/>
      ${brass ? `<circle cx="${x0 - 14}" cy="${(y0 + y1) / 2}" r="5"/><circle cx="${x1 + 14}" cy="${(y0 + y1) / 2}" r="5"/>` : ''}
      <path d="M30 124h140" opacity=".3"/>
    `, label);
  };

  const artCard = (cols, rows, seed, label, accent) => {
    let holes = '';
    const x0 = 40, y0 = 30, w = 120, h = 80;
    const dx = w / cols, dy = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const on = ((r * 3 + c * 5 + seed) % 7) < 3 || (r === 0 && c === 0) || (r === rows - 1 && c === cols - 1);
        if (on) {
          holes += `<rect x="${(x0 + c * dx + dx / 2 - 2).toFixed(1)}" y="${(y0 + r * dy + dy / 2 - 2).toFixed(1)}" width="4" height="4" fill="currentColor" stroke="none"/>`;
        }
      }
    }
    let grid = '';
    for (let c = 1; c < cols; c++) grid += `<path d="M${(x0 + c * dx).toFixed(1)} ${y0}v${h}" stroke-width=".5" opacity=".22"/>`;
    for (let r = 1; r < rows; r++) grid += `<path d="M${x0} ${(y0 + r * dy).toFixed(1)}h${w}" stroke-width=".5" opacity=".22"/>`;
    return S(`
      <rect x="${x0}" y="${y0}" width="${w}" height="${h}"/>
      <rect x="${x0 + 6}" y="${y0 + 6}" width="${w - 12}" height="${h - 12}" stroke-width=".8" opacity=".4"/>
      ${grid}${holes}
      <path d="M${x0 + 10} ${y0 + h + 8}h${w - 20}" stroke-width="2" opacity=".7"/>
      <circle cx="${x0 + 10}" cy="${y0 + h + 8}" r="3" fill="${accent}" stroke="none"/>
      <circle cx="${x0 + w - 10}" cy="${y0 + h + 8}" r="3" fill="${accent}" stroke="none"/>
    `, label);
  };

  const artChain = (count, label) => {
    let inner = '';
    const startX = 20;
    const w = 34, gap = 12;
    for (let i = 0; i < count; i++) {
      const x = startX + i * (w + gap);
      inner += `<rect x="${x}" y="34" width="${w}" height="72"/>
        <rect x="${x + 5}" y="40" width="${w - 10}" height="60" stroke-width=".7" opacity=".4"/>
        <rect x="${x + 9}" y="48" width="5" height="5" fill="currentColor" stroke="none"/>
        <rect x="${x + 20}" y="62" width="5" height="5" fill="currentColor" stroke="none"/>
        <rect x="${x + 11}" y="78" width="5" height="5" fill="currentColor" stroke="none"/>`;
      if (i < count - 1) inner += `<path d="M${x + w} 46c8 0 8 8 12 8M${x + w} 94c8 0 8-8 12-8" stroke-width=".9" opacity=".7"/>`;
    }
    return S(`${inner}<path d="M10 70h10" opacity=".6"/><circle cx="${startX + count * (w + gap) - gap - 4}" cy="70" r="3" fill="#A3E635" stroke="none"/>`, label);
  };

  /* ---------- bank data ---------- */
  const PARTS = [
    { id: 'LB-01', cat: 'shuttle', type: 'Shuttle', name: 'Boat shuttle, boxwood', cm: 46, g: 118, year: 1927, kind: 'boat',
      note: 'The one that stays in the hand. Boxwood, waxed twice a season, worn oval where the weaver’s thumb sits. Ran on loom 04 until the Dobcross was retired.',
      specs: [['Length', '46 cm'], ['Weight', '118 g'], ['Wood', 'Boxwood'], ['Ran on', 'Loom 04']] },
    { id: 'LB-02', cat: 'shuttle', type: 'Shuttle', name: 'End-feed shuttle, sycamore', cm: 38, g: 96, year: 1954, kind: 'endfeed',
      note: 'End-feed, tensioned by a spring in the nose. Lighter than the boat and kinder to fine silk, which is why it went to the Jacquard shed.',
      specs: [['Length', '38 cm'], ['Weight', '96 g'], ['Wood', 'Sycamore'], ['Ran on', 'Loom 11']] },
    { id: 'LB-03', cat: 'shuttle', type: 'Shuttle', name: 'Pirn shuttle, ash', cm: 52, g: 142, year: 1912, kind: 'pirn',
      note: 'Cut for a long pirn and a slow pick. Ash body, brass nose. The original 1912 pattern, repaired at the nose in 1961.',
      specs: [['Length', '52 cm'], ['Weight', '142 g'], ['Wood', 'Ash'], ['Repaired', '1961']] },
    { id: 'LB-04', cat: 'shuttle', type: 'Shuttle', name: 'Ski shuttle, laminate', cm: 62, g: 168, year: 1978, kind: 'ski',
      note: 'Beech laminate, nylon tips. Built for wide cotton at speed on the Saurer; the ski profile keeps the pick straight over 165 cm.',
      specs: [['Length', '62 cm'], ['Weight', '168 g'], ['Wood', 'Beech laminate'], ['Ran on', 'Loom 07']] },
    { id: 'LB-05', cat: 'shuttle', type: 'Shuttle', name: 'Cane shuttle, split', cm: 34, g: 64, year: 1898, kind: 'cane',
      note: 'Split cane over a wire frame, the oldest thing in the bank. Made for sampling: open enough to see the pirn run out.',
      specs: [['Length', '34 cm'], ['Weight', '64 g'], ['Frame', 'Split cane'], ['Use', 'Sampling']] },
    { id: 'LB-06', cat: 'shuttle', type: 'Shuttle', name: 'Stick shuttle, beech', cm: 44, g: 88, year: 1936, kind: 'stick',
      note: 'A flat stick with a notch at each end. Used for repair picks and for threading a new warp through the heddles without cutting the old one.',
      specs: [['Length', '44 cm'], ['Weight', '88 g'], ['Wood', 'Beech'], ['Use', 'Repair picks']] },

    { id: 'LB-07', cat: 'reed', type: 'Reed', name: 'Sley reed, 12 dents', cm: 120, g: 240, year: 1961, kind: 'reed12',
      note: 'Twelve dents to the centimetre, the general-purpose setting. Slight bow at the centre from forty years of beating up wool.',
      specs: [['Reed width', '120 cm'], ['Dents', '12 / cm'], ['Weight', '240 g'], ['Bow', '1.8 mm']] },
    { id: 'LB-08', cat: 'reed', type: 'Reed', name: 'Sley reed, 18 dents', cm: 120, g: 210, year: 1988, kind: 'reed18',
      note: 'Fine reed for silk and for the 400-hook Jacquard. Kept in a case, never hung, because one bent wire marks every metre it passes.',
      specs: [['Reed width', '120 cm'], ['Dents', '18 / cm'], ['Weight', '210 g'], ['Storage', 'Cased']] },
    { id: 'LB-09', cat: 'reed', type: 'Reed', name: 'Expansion comb, brass', cm: 96, g: 262, year: 1947, kind: 'reedbrass',
      note: 'Brass comb used to space a warp on the beam before threading. Teeth slide along the spine, so any width from 40 to 96 cm.',
      specs: [['Width', '96 cm'], ['Weight', '262 g'], ['Material', 'Brass'], ['Range', '40–96 cm']] },
    { id: 'LB-10', cat: 'reed', type: 'Reed', name: 'Raddle, 40-slot', cm: 84, g: 176, year: 1922, kind: 'raddle',
      note: 'Forty slots, one inch apart, for roughing a warp onto the back beam. Ash with steel pins; two pins replaced.',
      specs: [['Width', '84 cm'], ['Slots', '40'], ['Weight', '176 g'], ['Pitch', '1 inch']] },

    { id: 'LB-11', cat: 'jacquard', type: 'Jacquard', name: '400-hook card, laced', cm: 19, g: 42, year: 1927, kind: 'card400',
      note: 'One card of a 2,640 set for a florals repeat. Holes punched by hand on the piano machine; the lacing is original linen.',
      specs: [['Hooks', '400'], ['Size', '19 cm'], ['Weight', '42 g'], ['Set', '2,640 cards']] },
    { id: 'LB-12', cat: 'jacquard', type: 'Jacquard', name: '1,344-hook card', cm: 26, g: 58, year: 1950, kind: 'card1344',
      note: 'A single figure card from a coat lining run. Too far gone to re-lace, kept because the punch pattern is the only record of the design.',
      specs: [['Hooks', '1,344'], ['Size', '26 cm'], ['Weight', '58 g'], ['Run', 'Coat lining']] },
    { id: 'LB-13', cat: 'jacquard', type: 'Jacquard', name: 'Two-tier card, laced', cm: 31, g: 76, year: 1934, kind: 'cardtwo',
      note: 'Two tiers of holes on one card, the trick that doubled the figure without doubling the chain. Heavy card, heavy lacing.',
      specs: [['Hooks', '800'], ['Size', '31 cm'], ['Weight', '76 g'], ['Tiers', '2']] },
    { id: 'LB-14', cat: 'jacquard', type: 'Jacquard', name: 'Sample card, cut', cm: 12, g: 18, year: 1908, kind: 'cardsample',
      note: 'A hand-cut sample card, one repeat only. The corners are clipped because it lived in a pattern book, not on a chain.',
      specs: [['Hooks', '160'], ['Size', '12 cm'], ['Weight', '18 g'], ['Use', 'Pattern book']] },

    { id: 'LB-15', cat: 'punch', type: 'Chain', name: 'Chain segment, 40 cards', cm: 28, g: 118, year: 1927, kind: 'chain40',
      note: 'Forty cards laced as one segment. Swapped in when a figure changed; the rest of the chain stayed on the machine.',
      specs: [['Cards', '40'], ['Length', '28 cm'], ['Weight', '118 g'], ['Lacing', 'Linen']] },
    { id: 'LB-16', cat: 'punch', type: 'Chain', name: 'Lacing hook set', cm: 22, g: 36, year: 1914, kind: 'chain12',
      note: 'A short run of cards plus the two hooks used to lace them. Kept together because the hooks are made to the card pitch.',
      specs: [['Cards', '12'], ['Length', '22 cm'], ['Weight', '36 g'], ['Hooks', '2']] }
  ];

  const ART = {
    boat: (p) => artShuttle('boat', p.name), endfeed: (p) => artShuttle('endfeed', p.name),
    pirn: (p) => artShuttle('pirn', p.name), ski: (p) => artShuttle('ski', p.name),
    cane: (p) => artShuttle('cane', p.name), stick: (p) => artShuttle('stick', p.name),
    reed12: (p) => artReed(30, p.name, false), reed18: (p) => artReed(44, p.name, false),
    reedbrass: (p) => artReed(36, p.name, true), raddle: (p) => artReed(20, p.name, true),
    card400: (p) => artCard(10, 7, 1, p.name, '#E11D48'),
    card1344: (p) => artCard(14, 9, 4, p.name, '#A3E635'),
    cardtwo: (p) => artCard(8, 11, 2, p.name, '#E11D48'),
    cardsample: (p) => artCard(6, 5, 6, p.name, '#A3E635'),
    chain40: (p) => artChain(4, p.name), chain12: (p) => artChain(3, p.name)
  };

  /* ---------- state + render ---------- */
  const grid = document.getElementById('grid');
  const empty = document.getElementById('empty');
  const pager = document.getElementById('pager');
  const countEl = document.getElementById('count');
  const noteEl = document.getElementById('filter-note');
  const wRange = document.getElementById('w-range');
  const yRange = document.getElementById('y-range');
  const wOut = document.getElementById('w-out');
  const yOut = document.getElementById('y-out');
  const reset = document.getElementById('reset');
  const PER = 8;

  const state = { cat: 'all', wMax: 420, yMin: 1890, page: 1 };

  function filtered() {
    return PARTS.filter((p) => (state.cat === 'all' || p.cat === state.cat) && p.g <= state.wMax && p.year >= state.yMin);
  }

  function noteText() {
    const bits = [];
    if (state.wMax < 420) bits.push('≤ ' + state.wMax + ' g');
    if (state.yMin > 1890) bits.push('from ' + state.yMin);
    return bits.length ? bits.join(' · ') : 'no limits';
  }

  function card(p) {
    return `<article class="part-card">
      <button class="part-card__hit" type="button" data-id="${p.id}" aria-label="${p.name}, ${p.type}, ${p.cm} cm, ${p.g} g, ${p.year}. Open the ledger">
        <span class="part-card__art">${ART[p.kind](p)}</span>
        <span class="part-card__row"><span class="mono">${p.id}</span><span class="mono">${p.type}</span></span>
        <span class="part-card__name">${p.name}</span>
        <span class="part-card__specs mono">${p.cm} cm · ${p.g} g · ${p.year}</span>
        <span class="part-card__cta mono">Inspect <i aria-hidden="true">→</i></span>
      </button>
    </article>`;
  }

  function render() {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / PER));
    state.page = Math.min(state.page, pages);
    const slice = list.slice((state.page - 1) * PER, state.page * PER);

    grid.innerHTML = slice.length ? slice.map(card).join('') : '';
    grid.hidden = slice.length === 0;
    empty.hidden = slice.length !== 0;
    countEl.textContent = String(list.length);
    noteEl.textContent = noteText();

    pager.innerHTML = '';
    if (pages > 1) {
      const prev = document.createElement('button');
      prev.className = 'pager__btn';
      prev.type = 'button';
      prev.innerHTML = '←<span class="sr-only">Previous page</span>';
      prev.disabled = state.page === 1;
      prev.addEventListener('click', () => { state.page -= 1; render(); window.scrollTo({ top: grid.offsetTop - 120, behavior: 'smooth' }); });
      pager.appendChild(prev);
      for (let i = 1; i <= pages; i++) {
        const b = document.createElement('button');
        b.className = 'pager__btn' + (i === state.page ? ' is-on' : '');
        b.type = 'button';
        b.textContent = String(i).padStart(2, '0');
        b.setAttribute('aria-label', 'Page ' + i);
        if (i === state.page) b.setAttribute('aria-current', 'page');
        b.addEventListener('click', () => { state.page = i; render(); window.scrollTo({ top: grid.offsetTop - 120, behavior: 'smooth' }); });
        pager.appendChild(b);
      }
      const next = document.createElement('button');
      next.className = 'pager__btn';
      next.type = 'button';
      next.innerHTML = '→<span class="sr-only">Next page</span>';
      next.disabled = state.page === pages;
      next.addEventListener('click', () => { state.page += 1; render(); window.scrollTo({ top: grid.offsetTop - 120, behavior: 'smooth' }); });
      pager.appendChild(next);
    } else {
      const p = document.createElement('p');
      p.className = 'pager__single mono';
      p.textContent = list.length ? 'End of the bank' : 'Bank empty';
      pager.appendChild(p);
    }
  }

  /* chips */
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.cat = chip.dataset.cat;
      state.page = 1;
      document.querySelectorAll('.chip').forEach((c) => {
        c.classList.toggle('is-on', c === chip);
        c.setAttribute('aria-pressed', String(c === chip));
      });
      window.SL.audio.clack(0.35);
      render();
    });
  });

  /* sliders */
  wRange.addEventListener('input', () => {
    state.wMax = Number(wRange.value);
    wOut.textContent = state.wMax + ' g';
    state.page = 1;
    render();
  });
  yRange.addEventListener('input', () => {
    state.yMin = Number(yRange.value);
    yOut.textContent = String(state.yMin);
    state.page = 1;
    render();
  });

  function resetAll() {
    state.cat = 'all'; state.wMax = 420; state.yMin = 1890; state.page = 1;
    wRange.value = '420'; yRange.value = '1994';
    wOut.textContent = '420 g'; yOut.textContent = '1994';
    document.querySelectorAll('.chip').forEach((c) => {
      const on = c.dataset.cat === 'all';
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', String(on));
    });
    render();
  }
  reset.addEventListener('click', resetAll);
  document.getElementById('empty-reset').addEventListener('click', resetAll);

  /* part sheet */
  const sheet = document.getElementById('sheet');
  const sheetArt = document.getElementById('sheet-art');
  const sheetId = document.getElementById('sheet-id');
  const sheetName = document.getElementById('sheet-name');
  const sheetNote = document.getElementById('sheet-note');
  const sheetSpecs = document.getElementById('sheet-specs');
  let current = null;

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.part-card__hit');
    if (!btn) return;
    const part = PARTS.find((p) => p.id === btn.dataset.id);
    if (!part) return;
    current = part;
    sheetArt.innerHTML = ART[part.kind](part);
    sheetId.textContent = part.id + ' · ' + part.type;
    sheetName.textContent = part.name;
    sheetNote.textContent = part.note;
    sheetSpecs.innerHTML = part.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    if (typeof sheet.showModal === 'function') sheet.showModal();
    else sheet.setAttribute('open', '');
    window.SL.audio.clack(0.45);
  });

  document.getElementById('sheet-close').addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
  document.getElementById('sheet-request').addEventListener('click', () => {
    if (!current) return;
    window.SL.toast('Request logged', current.id + ' ' + current.name + ' is pencilled in for the Thursday inspection. We will call to confirm the collection.', 'lime');
    sheet.close();
  });

  /* first paint: skeleton, then the bank */
  setTimeout(render, 720);
  window.__bank = { render, resetAll, get list() { return filtered(); }, PARTS };
})();

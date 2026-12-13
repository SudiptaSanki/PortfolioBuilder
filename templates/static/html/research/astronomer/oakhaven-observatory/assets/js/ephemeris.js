/* Oakhaven Observatory — the instrument cabinet.
   Sixteen records, four families, three ranges, six to a page. Filtering runs
   through a skeleton pass so the grid never jumps without saying why. */

(() => {
  const { toast, copyText, clamp } = window.Oakhaven;
  const art = window.OakhavenOptics;

  const ITEMS = [
    {
      id: 'ok-ar-001', name: 'Astrolabe quadrant', family: 'astrolabe', art: 'astrolabe-3',
      year: 1488, aperture: 92, grad: 1, material: 'Brass, hammered plate', condition: 'Sound, one repaired limb',
      accession: 'OK-AR-001',
      text: 'A quarter of a planispheric plate, cut down for a traveller and hinged into an oak case. The degree scale is punched by hand, so the divisions run a little uneven until the 40th degree, where a second hand took over.',
      note: 'On the case lid: “I. V. 1488 · for the road”.'
    },
    {
      id: 'ok-ar-011', name: 'Universal astrolabe (saphea)', family: 'astrolabe', art: 'astrolabe-1',
      year: 1542, aperture: 186, grad: 0.5, material: 'Brass with silver rete', condition: 'Good, rete re-pierced',
      accession: 'OK-AR-011',
      text: 'The saphea projection works at any latitude, which is why it travelled. The rete carries six star pointers; two were re-pierced at Oakhaven in 1902 for declinations the original cutter had no use for.',
      note: 'Rete signed “A. F.” twice, twenty years apart.'
    },
    {
      id: 'ok-ar-014', name: 'Mariam planispheric astrolabe', family: 'astrolabe', art: 'astrolabe-0',
      year: 1571, aperture: 214, grad: 1, material: 'Brass, engraved', condition: 'Sound, pierced for 61° N in 1902',
      accession: 'OK-AR-014',
      text: 'The largest plate in the cabinet, cut in Arabic on the back and Latin on the front. It was made for 41° north and re-pierced for this latitude when the house opened, so the two horizons sit one inside the other.',
      note: 'Reads to one degree. The alidade is original.'
    },
    {
      id: 'ok-ar-003', name: "Mariner's astrolabe", family: 'astrolabe', art: 'astrolabe-2',
      year: 1593, aperture: 168, grad: 0.25, material: 'Bronze, weighted', condition: 'Recovered, alidade replaced',
      accession: 'OK-AR-003',
      text: 'Heavy enough to hang steady from a rolling deck, which is the whole point. It came up from a wreck off Karmøy in 1968 with the alidade gone; the replacement was cut to the surviving pivot marks.',
      note: 'Weight 3.1 kg. The only instrument here that has been underwater.'
    },
    {
      id: 'ok-sx-009', name: 'Box sextant', family: 'sextant', art: 'sextant-1',
      year: 1864, aperture: 76, grad: 1, material: 'Brass, black lacquer', condition: 'Working, lacquer worn',
      accession: 'OK-SX-009',
      text: 'A surveyor’s pocket instrument, 76 mm across the arc, with the horizon mirror set inside the box so it can be carried in a coat. It reads to one minute and no finer, which was enough for a boundary line.',
      note: 'Used on the ridge survey of 1895; the field book is in the clock room.'
    },
    {
      id: 'ok-sx-006', name: 'Quintant', family: 'sextant', art: 'sextant-3',
      year: 1878, aperture: 240, grad: 0.083,
      material: 'Brass, ivory scale', condition: 'Sound, scale checked 2024',
      accession: 'OK-SX-006',
      text: 'A quintant opens to 144°, which let a navigator take lunar distances without the awkward geometry of a 60° arc. The ivory scale reads to five seconds and has not shrunk measurably in a century and a half.',
      note: 'The largest arc in the cabinet: 240 mm radius.'
    },
    {
      id: 'ok-sx-021', name: 'Hughes & Son vernier sextant', family: 'sextant', art: 'sextant-0',
      year: 1909, aperture: 210, grad: 0.167,
      material: 'Brass, bronze limb', condition: 'Sound, mirrors re-silvered',
      accession: 'OK-SX-021',
      text: 'The working sextant of the house, used for latitude on clear evenings until the transit circle took over the job in 1931. The vernier reads to ten seconds; the mirrors were re-silvered in 1998 and again in 2024.',
      note: 'Fitted with a telescope of 3.5× — original.'
    },
    {
      id: 'ok-sx-031', name: 'Bubble sextant', family: 'sextant', art: 'sextant-2',
      year: 1943, aperture: 190, grad: 2,
      material: 'Aluminium, brass fittings', condition: 'Working, bubble vial slow',
      accession: 'OK-SX-031',
      text: 'Built for an aircraft, with an artificial horizon in place of the sea. The bubble takes eight seconds to settle, so a sight has to be planned rather than grabbed. It came here in 1946 with a navigation officer’s estate.',
      note: 'The only aluminium instrument in the collection.'
    },
    {
      id: 'ok-mc-000', name: 'Armillary ring', family: 'meridian', art: 'meridian-3',
      year: 1798, aperture: 310, grad: 10,
      material: 'Brass, lacquered', condition: 'Display only, axis seized',
      accession: 'OK-MC-000',
      text: 'The oldest object in the house: one graduated ring from a larger armillary sphere, 310 mm across, reading ten minutes in both directions. The lacquer was renewed in 1974 and has been left alone since.',
      note: 'The surviving ring is the equator; the rest was melted in 1811.'
    },
    {
      id: 'ok-mc-001', name: 'Repsold meridian circle', family: 'meridian', art: 'meridian-0',
      year: 1897, aperture: 108, grad: 2,
      material: 'Cast iron, brass circles', condition: 'In service',
      accession: 'OK-MC-001',
      text: 'Two graduated circles of 1,000 mm, read by four microscopes, on stone piers that never quite stop settling. The house still times the noon sun with it on 214 days a year; the record runs to 41 volumes.',
      note: 'Circle A reads to 2′, circle B to 2′. The difference is the instrument.'
    },
    {
      id: 'ok-op-002', name: 'Zenith prism', family: 'optic', art: 'optic-2',
      year: 1904, aperture: 108, grad: 3,
      material: 'Flint glass, brass cell', condition: 'In service, re-cemented 2011',
      accession: 'OK-OP-002',
      text: 'A small prism that holds a star at exactly 60° zenith distance, which is how the house measures latitude without leaving the floor. It is set into the west pier and points at a mercury dish in the cellar.',
      note: 'Latitude from this prism: 61°11′ 04″ N.'
    },
    {
      id: 'ok-op-007', name: 'Dome finder', family: 'optic', art: 'optic-3',
      year: 1911, aperture: 90, grad: 12,
      material: 'Brass and glass', condition: 'Working',
      accession: 'OK-OP-007',
      text: 'A short, fast guide scope bolted to the shutter, used to find a star before the dome is turned. Ninety millimetres of aperture at 4×, with a crosshair thick enough to read in the dark.',
      note: 'Its field is 7°, wide enough to hold the whole Plough.'
    },
    {
      id: 'ok-op-004', name: 'Coelostat flat', family: 'optic', art: 'optic-1',
      year: 1932, aperture: 420, grad: 0.5,
      material: 'Plate glass, silvered', condition: 'Silver faded, still flat',
      accession: 'OK-OP-004',
      text: 'The flat that feeds the horizontal spectroscope: 420 mm across, driven to follow the sun so the beam stays still while the room does not. The silver is thin at the rim, and the figure is still good to an eighth of a wave.',
      note: 'Re-silvered three times: 1958, 1984, 2016.'
    },
    {
      id: 'ok-op-001', name: 'Dome lens, 6.4 m', family: 'optic', art: 'optic-0',
      year: 1897, aperture: 6400, grad: null,
      material: 'Crown glass, iron ring', condition: 'In service, two clamps replaced',
      accession: 'OK-OP-001',
      text: 'Not a lens to look through: the crown glass that closes the slit when the wind is up. Six and a half metres of it in an iron ring, ground flat enough that a star does not double when the shutter is closed.',
      note: 'The largest piece of glass in the building. It takes four people to lift.'
    },
    {
      id: 'ok-mc-004', name: 'Transit instrument', family: 'meridian', art: 'meridian-1',
      year: 1911, aperture: 86, grad: 4,
      material: 'Brass tube, iron Ys', condition: 'In service, tube relacquered',
      accession: 'OK-MC-004',
      text: 'A broken telescope with a brass tube, reversible in its Ys so that the two halves of a transit can be averaged and the collimation thrown away. The wire micrometer reads to four minutes of arc.',
      note: 'Used for the 1911–1930 star catalogue; 2,140 transits.'
    },
    {
      id: 'ok-mc-006', name: 'Danjon astrolabe prism', family: 'meridian', art: 'meridian-2',
      year: 1954, aperture: 60, grad: 0.5,
      material: 'Glass, bronze cell', condition: 'In service, one face re-polished',
      accession: 'OK-MC-006',
      text: 'A prism that holds two images of the same star at 60° zenith distance, one direct and one through glass. The moment they meet gives the time; the house used it for thirty years to keep the clock honest.',
      note: 'The smallest aperture here, and the finest reading.'
    }
  ];

  const FAMILY = { astrolabe: 'Astrolabe', sextant: 'Sextant', optic: 'Dome optic', meridian: 'Meridian' };
  const PER_PAGE = 6;

  const grid = document.querySelector('[data-grid]');
  const pager = document.querySelector('[data-pager]');
  const countOut = document.querySelector('[data-count]');
  const labelOut = document.querySelector('[data-results-label]');
  const chips = Array.from(document.querySelectorAll('[data-family]'));
  const ranges = Array.from(document.querySelectorAll('[data-range]'));
  const resetBtn = document.querySelector('[data-reset]');

  const state = { family: 'all', aperture: 30, epoch: 1480, grad: 60, page: 1 };
  let timer = null;
  let lastFocus = null;

  const filtered = () => ITEMS
    .filter((it) => state.family === 'all' || it.family === state.family)
    .filter((it) => it.aperture >= state.aperture)
    .filter((it) => it.year >= state.epoch)
    .filter((it) => it.grad === null || it.grad <= state.grad)
    .sort((a, b) => a.year - b.year);

  function gradLabel(g) {
    if (g === null) return '—';
    if (g < 1) return (g * 60).toFixed(0) + '″';
    return g + '′';
  }

  function card(it) {
    return `<article class="inst-card" data-card>
      <div class="inst-art">${art.render(it)}</div>
      <div class="inst-body">
        <p class="inst-fam mono">${FAMILY[it.family]} · ${it.year}</p>
        <h3 class="inst-name">${it.name}</h3>
        <dl class="inst-specs mono">
          <div><dt>Aperture</dt><dd>${it.aperture >= 1000 ? (it.aperture / 1000) + ' m' : it.aperture + ' mm'}</dd></div>
          <div><dt>Grad.</dt><dd>${gradLabel(it.grad)}</dd></div>
          <div><dt>No.</dt><dd>${it.accession}</dd></div>
        </dl>
      </div>
      <button class="inst-open" type="button" data-open="${it.id}" aria-label="Open the record for ${it.name}">
        <span>Record</span>
        <svg width="16" height="9" viewBox="0 0 16 9" aria-hidden="true"><path d="M0 4.5h13M9.4 1l3.6 3.5L9.4 8" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
      </button>
    </article>`;
  }

  function skeleton() {
    return Array.from({ length: Math.min(PER_PAGE, Math.max(3, filtered().length || 6)) }).map(() => `
      <div class="inst-card is-skeleton" aria-hidden="true">
        <div class="inst-art"><span class="sk sk-ring"></span></div>
        <div class="inst-body">
          <span class="sk sk-line" style="width:38%"></span>
          <span class="sk sk-line sk-line--lg" style="width:78%"></span>
          <span class="sk sk-line" style="width:56%"></span>
        </div>
      </div>`).join('');
  }

  function emptyState() {
    return `<div class="empty" role="status">
      <svg class="empty-art" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="42" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 6" opacity=".55"/>
        <path d="M60 18v18M60 84v18M18 60h18M84 60h18" stroke="currentColor" stroke-width="1" opacity=".35"/>
        <circle cx="60" cy="60" r="10" fill="none" stroke="#F43F5E" stroke-width="1.2"/>
      </svg>
      <h3 class="h3">No instrument answers those three numbers.</h3>
      <p>Nothing in the cabinet combines that aperture, that epoch and that graduation. Widen one of the ranges, or go back to the full sixteen.</p>
      <button class="btn btn--ink btn--sm" type="button" data-empty-reset>Reset the filters</button>
    </div>`;
  }

  function renderPager(total) {
    const pages = Math.max(1, Math.ceil(total / PER_PAGE));
    if (pages <= 1) { pager.hidden = true; return; }
    pager.hidden = false;
    let html = `<button class="pg-btn" type="button" data-page="${state.page - 1}" ${state.page === 1 ? 'disabled' : ''} aria-label="Previous page">←</button>`;
    for (let i = 1; i <= pages; i++) {
      html += `<button class="pg-num${i === state.page ? ' is-current' : ''}" type="button" data-page="${i}" ${i === state.page ? 'aria-current="page"' : ''}>${String(i).padStart(2, '0')}</button>`;
    }
    html += `<button class="pg-btn" type="button" data-page="${state.page + 1}" ${state.page === pages ? 'disabled' : ''} aria-label="Next page">→</button>`;
    html += `<p class="pg-note mono">${total} records · 6 per page</p>`;
    pager.innerHTML = html;
  }

  function paint() {
    const list = filtered();
    const total = list.length;
    countOut.textContent = String(total);
    if (labelOut) {
      const fam = state.family === 'all' ? 'All families' : FAMILY[state.family];
      labelOut.textContent = `${fam} · aperture from ${state.aperture} mm · from ${state.epoch}`;
    }
    if (!total) {
      grid.innerHTML = emptyState();
      pager.hidden = true;
      grid.querySelector('[data-empty-reset]')?.addEventListener('click', reset);
      return;
    }
    const pages = Math.ceil(total / PER_PAGE);
    if (state.page > pages) state.page = pages;
    const slice = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
    grid.innerHTML = slice.map(card).join('');
    renderPager(total);
  }

  function paintSkeleton() {
    grid.innerHTML = skeleton();
    pager.hidden = true;
  }

  function refresh() {
    paintSkeleton();
    clearTimeout(timer);
    timer = setTimeout(paint, 480);
  }

  function reset() {
    state.family = 'all';
    state.aperture = 30;
    state.epoch = 1480;
    state.grad = 60;
    state.page = 1;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.family === 'all')));
    ranges.forEach((r) => {
      const key = r.dataset.range;
      r.value = key === 'aperture' ? 30 : key === 'epoch' ? 1480 : 60;
      updateOut(key, Number(r.value));
    });
    refresh();
  }

  function updateOut(key, value) {
    const out = document.querySelector(`[data-out="${key}"]`);
    if (!out) return;
    out.textContent = key === 'aperture' ? value + ' mm' : key === 'epoch' ? String(value) : value + '′';
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.family = chip.dataset.family;
      state.page = 1;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      refresh();
    });
  });

  ranges.forEach((r) => {
    r.addEventListener('input', () => {
      const key = r.dataset.range;
      state[key] = Number(r.value);
      state.page = 1;
      updateOut(key, Number(r.value));
      refresh();
    });
  });

  resetBtn?.addEventListener('click', reset);

  pager?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-page]');
    if (!btn || btn.disabled) return;
    state.page = Number(btn.dataset.page);
    paint();
    const top = document.querySelector('.cat-bar');
    if (top) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  grid.addEventListener('click', (e) => {
    const open = e.target.closest('[data-open]');
    if (open) openRecord(open.dataset.open, open);
  });

  /* ------------------------------------------------------------- record sheet */
  const modal = document.querySelector('[data-modal]');
  const scrim = document.querySelector('[data-scrim]');
  const mArt = modal.querySelector('[data-modal-art]');
  const mKicker = modal.querySelector('[data-modal-kicker]');
  const mTitle = modal.querySelector('[data-modal-title]');
  const mText = modal.querySelector('[data-modal-text]');
  const mSpecs = modal.querySelector('[data-modal-specs]');
  const mNote = modal.querySelector('[data-modal-note]');
  let current = null;

  function openRecord(id, opener) {
    const it = ITEMS.find((x) => x.id === id);
    if (!it) return;
    current = it;
    lastFocus = opener || document.activeElement;
    mArt.innerHTML = art.render(it);
    mKicker.textContent = `${FAMILY[it.family]} · ${it.year}`;
    mTitle.textContent = it.name;
    mText.textContent = it.text;
    mNote.textContent = it.note;
    mSpecs.innerHTML = [
      ['Aperture', it.aperture >= 1000 ? (it.aperture / 1000) + ' m' : it.aperture + ' mm'],
      ['Graduation', gradLabel(it.grad)],
      ['Material', it.material],
      ['Condition', it.condition],
      ['Accession', it.accession]
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    scrim.hidden = false;
    modal.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => {
      scrim.classList.add('is-on');
      modal.classList.add('is-on');
    });
    modal.querySelector('[data-modal-close]').focus();
  }

  function closeRecord() {
    if (modal.hidden) return;
    scrim.classList.remove('is-on');
    modal.classList.remove('is-on');
    document.body.classList.remove('is-locked');
    setTimeout(() => {
      modal.hidden = true;
      scrim.hidden = true;
    }, 260);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-modal-close]')) closeRecord();
    if (e.target.closest('[data-modal-copy]') && current) {
      copyText(current.accession).then((ok) => {
        toast({ title: ok ? 'Accession copied' : 'Copy blocked', body: current.accession, tone: ok ? 'mint' : 'rose', timeout: 3200 });
      });
    }
  });
  scrim.addEventListener('click', closeRecord);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeRecord();
    if (e.key !== 'Tab' || modal.hidden) return;
    const f = Array.from(modal.querySelectorAll('button, a[href]')).filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* -------------------------------------------------------------------- start */
  paint();
})();

/* Solenne Glassworks — glassware catalogue: filters, paging, skeleton, detail sheet. */
(function () {
  'use strict';

  const grid = document.querySelector('[data-grid]');
  const pager = document.querySelector('[data-pager]');
  const countOut = document.querySelector('[data-gw-count]');
  const wall = document.querySelector('[data-wall]');
  const cap = document.querySelector('[data-cap]');
  const wallOut = document.querySelector('[data-wall-out]');
  const capOut = document.querySelector('[data-cap-out]');
  const chips = Array.from(document.querySelectorAll('[data-cat]'));
  if (!grid) return;

  const CAT = {
    condensers: 'Condensers', columns: 'Columns', flasks: 'Flasks',
    traps: 'Traps', manifolds: 'Manifolds', valves: 'Valves'
  };

  const ITEMS = [
    { id: 'liebig', name: 'Liebig condenser', cat: 'condensers', socket: '29/32', dim: '300 mm', wall: 1.6, capacity: 0, price: 180,
      desc: 'A straight jacket over a straight tube. The default condenser for reflux, and the one you can watch the whole way down.',
      specs: [['Jacket', '250 mm'], ['Inner tube', 'Ø 12 mm'], ['Hose ports', '8 mm barbs'], ['Max temp', '480 °C']] },
    { id: 'graham', name: 'Graham condenser', cat: 'condensers', socket: '29/32', dim: '400 mm', wall: 1.4, capacity: 0, price: 240,
      desc: 'A coiled inner tube inside the jacket. More surface in the same length, so it holds low-boiling solvents that a straight tube lets past.',
      specs: [['Jacket', '340 mm'], ['Coil', '6 turns'], ['Hose ports', '8 mm barbs'], ['Max temp', '460 °C']] },
    { id: 'allihn', name: 'Allihn condenser', cat: 'condensers', socket: '24/29', dim: '300 mm', wall: 1.6, capacity: 0, price: 205,
      desc: 'Five bulbs down the inner tube. The shape slows vapour without narrowing the bore, which suits a steady reflux better than a coil.',
      specs: [['Jacket', '240 mm'], ['Bulbs', '5 × Ø 30 mm'], ['Hose ports', '8 mm barbs'], ['Max temp', '480 °C']] },
    { id: 'dimroth', name: 'Dimroth condenser', cat: 'condensers', socket: '29/32', dim: '250 mm', wall: 1.5, capacity: 0, price: 265,
      desc: 'Two coils, one inside the other, with the return path through the centre. Short, efficient, and awkward to clean if you run suspensions.',
      specs: [['Jacket', '200 mm'], ['Coils', '2, opposed'], ['Hose ports', '8 mm barbs'], ['Max temp', '460 °C']] },
    { id: 'west', name: 'West condenser', cat: 'condensers', socket: '24/29', dim: '180 mm', wall: 1.4, capacity: 0, price: 150,
      desc: 'A short jacket with a delivery arm at the bottom, so distillate runs straight into a receiving flask instead of down the wall.',
      specs: [['Jacket', '120 mm'], ['Delivery arm', '75 mm'], ['Hose ports', '8 mm barbs'], ['Max temp', '480 °C']] },
    { id: 'vigreux', name: 'Vigreux column', cat: 'columns', socket: '29/32', dim: '480 mm', wall: 1.8, capacity: 0, price: 320,
      desc: 'Eleven rows of inward points. Vapour and liquid meet on the glass rather than on packing, which keeps the hold-up low and the cleaning easy.',
      specs: [['Length', '480 mm'], ['Rows', '11 staggered'], ['Hold-up', '1.8 ml'], ['Theoretical plates', '6–8']] },
    { id: 'jacket', name: 'Vacuum-jacketed column', cat: 'columns', socket: '29/32', dim: '300 mm', wall: 2.2, capacity: 0, price: 465,
      desc: 'Two walls with a sealed gap between them. Heat stays in the column and the silvered band lets you see the reflux anyway.',
      specs: [['Length', '300 mm'], ['Gap', '10⁻⁴ mbar'], ['Side port', 'PTFE key'], ['Max temp', '520 °C']] },
    { id: 'three-neck', name: 'Three-neck flask', cat: 'flasks', socket: '24/29', dim: '1000 ml', wall: 2.4, capacity: 1000, price: 285,
      desc: 'Centre neck on axis, two side necks at 20°. Enough room for a stirrer, a thermometer and a dropping funnel without a adapter stack.',
      specs: [['Capacity', '1000 ml'], ['Centre', '24/29'], ['Sides', '2 × 14/23'], ['Base', 'Round']] },
    { id: 'two-neck', name: 'Two-neck flask', cat: 'flasks', socket: '29/32', dim: '500 ml', wall: 2.2, capacity: 500, price: 195,
      desc: 'One neck up, one at an angle. The workhorse for a reflux with a thermometer in it.',
      specs: [['Capacity', '500 ml'], ['Centre', '29/32'], ['Side', '14/23'], ['Base', 'Round']] },
    { id: 'erlenmeyer', name: 'Erlenmeyer flask', cat: 'flasks', socket: '34/35', dim: '2000 ml', wall: 2.6, capacity: 2000, price: 165,
      desc: 'A cone with a flat base, graduated at 500, 1000, 1500 and 2000 ml. It takes a stir bar and a wide neck at the same time.',
      specs: [['Capacity', '2000 ml'], ['Neck', '34/35'], ['Graduation', '250 ml'], ['Base', 'Flat']] },
    { id: 'buchner', name: 'Büchner flask', cat: 'flasks', socket: '29/32', dim: '1000 ml', wall: 2.2, capacity: 1000, price: 210,
      desc: 'A heavy-walled cone with a side arm for the pump. Thick enough to sit under vacuum without a cage, if you keep it cold.',
      specs: [['Capacity', '1000 ml'], ['Neck', '29/32'], ['Side arm', '10 mm'], ['Wall', '2.2 mm']] },
    { id: 'soxhlet', name: 'Soxhlet extractor', cat: 'traps', socket: '29/32', dim: '250 ml', wall: 1.8, capacity: 250, price: 340,
      desc: 'A thimble chamber, a siphon arm and a stopcock. Extraction runs in cycles, so the sample never sits in boiling solvent.',
      specs: [['Chamber', '250 ml'], ['Siphon', 'Automatic'], ['Top joint', '29/32'], ['Bottom joint', '24/29']] },
    { id: 'deanstark', name: 'Dean–Stark trap', cat: 'traps', socket: '24/29', dim: '100 ml', wall: 1.8, capacity: 100, price: 225,
      desc: 'A side receiver with a stopcock at the bottom. Water settles, you draw it off, and the solvent goes back up the column.',
      specs: [['Receiver', '100 ml'], ['Top joint', '24/29'], ['Key', 'PTFE, 2 mm'], ['Graduation', '5 ml']] },
    { id: 'manifold', name: 'Four-port manifold', cat: 'manifolds', socket: '14/23', dim: '4 ports', wall: 1.8, capacity: 0, price: 410,
      desc: 'A single bar with four keyed ports and a gauge at the inlet. Enough to run four Schlenk flasks from one pump.',
      specs: [['Ports', '4 × 14/23'], ['Keys', 'PTFE'], ['Gauge', '0–1013 mbar'], ['Bar', '12 mm']] },
    { id: 'schlenk', name: 'Schlenk manifold', cat: 'manifolds', socket: '14/23', dim: '3 ports', wall: 1.8, capacity: 0, price: 520,
      desc: 'Two bars, inert gas on one and vacuum on the other, with a three-way key at every port. The standard way to keep air off a sensitive line.',
      specs: [['Ports', '3 × 14/23'], ['Bars', '2, 12 mm'], ['Keys', '3-way PTFE'], ['Inlet', '8 mm barb']] },
    { id: 'stopcock', name: 'PTFE stopcock', cat: 'valves', socket: '14/23', dim: '2 mm bore', wall: 1.6, capacity: 0, price: 78,
      desc: 'A key cut from solid PTFE in a ground barrel. It will not seize after a hot run, and it can be taken apart without a press.',
      specs: [['Bore', '2 mm'], ['Barrel', '14/23'], ['Key', 'Solid PTFE'], ['Hose ports', '2 × 8 mm']] }
  ];

  const PER = 8;
  const state = { cat: 'all', wall: 2.6, cap: 0, page: 1, open: null, ready: false };

  const pad = (n) => String(n).padStart(2, '0');
  const money = (n) => '£' + n;

  function filtered() {
    return ITEMS.filter((it) =>
      (state.cat === 'all' || it.cat === state.cat) &&
      it.wall <= state.wall + 1e-6 &&
      it.capacity >= state.cap
    );
  }

  function skeletonGrid() {
    let html = '';
    for (let i = 0; i < PER; i++) {
      html += '<div class="gw-card gw-card--skel" aria-hidden="true">' +
        '<div class="skel skel--art"></div>' +
        '<div class="skel skel--line"></div>' +
        '<div class="skel skel--line2"></div>' +
        '</div>';
    }
    grid.innerHTML = html;
  }

  function cardHTML(it, i) {
    return '<button class="gw-card" type="button" data-item="' + it.id + '" aria-haspopup="dialog">' +
      '<span class="gw-card__idx mono">' + pad(i + 1) + '</span>' +
      '<span class="gw-card__art"><svg viewBox="0 0 200 260" aria-hidden="true"><use href="#cut-' + it.id + '"></use></svg></span>' +
      '<span class="gw-card__name">' + it.name + '</span>' +
      '<span class="gw-card__meta"><span>' + it.socket + '</span><span>' + it.dim + '</span></span>' +
      '<span class="gw-card__open">open ↗</span>' +
      '</button>';
  }

  function emptyHTML() {
    return '<div class="gw-empty">' +
      '<svg viewBox="0 0 200 260" aria-hidden="true"><use href="#cut-stopcock"></use></svg>' +
      '<h3>Nothing matches those limits.</h3>' +
      '<p>The bench holds 16 pieces. None of them sit under that wall thickness and over that capacity.</p>' +
      '<button class="btn btn--ghost btn--sm" type="button" data-reset>Reset the filters</button>' +
      '</div>';
  }

  function renderPager(pages) {
    if (!pager) return;
    let html = '<button type="button" class="pager__arrow" data-page="prev" aria-label="Previous page"' +
      (state.page <= 1 ? ' disabled' : '') + '>←</button>';
    for (let p = 1; p <= pages; p++) {
      html += '<button type="button" data-page="' + p + '"' + (p === state.page ? ' aria-current="page"' : '') + '>' + p + '</button>';
    }
    html += '<button type="button" class="pager__arrow" data-page="next" aria-label="Next page"' +
      (state.page >= pages ? ' disabled' : '') + '>→</button>';
    pager.innerHTML = html;
  }

  function render() {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / PER));
    if (state.page > pages) state.page = pages;
    const start = (state.page - 1) * PER;
    const slice = list.slice(start, start + PER);

    if (!list.length) {
      grid.innerHTML = emptyHTML();
    } else {
      grid.innerHTML = slice.map((it, i) => cardHTML(it, start + i)).join('');
    }

    if (countOut) {
      countOut.textContent = list.length
        ? list.length + (list.length === 1 ? ' piece' : ' pieces') + ' · page ' + state.page + ' of ' + pages
        : 'No pieces · page 1 of 1';
    }
    renderPager(pages);
    grid.setAttribute('data-visible', String(slice.length));
  }

  /* filters */
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.cat = chip.getAttribute('data-cat');
      state.page = 1;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      render();
    });
  });

  if (wall) {
    wall.addEventListener('input', () => {
      state.wall = parseFloat(wall.value);
      if (wallOut) wallOut.textContent = state.wall.toFixed(1);
      state.page = 1;
      render();
    });
  }
  if (cap) {
    cap.addEventListener('input', () => {
      state.cap = parseInt(cap.value, 10);
      if (capOut) capOut.textContent = String(state.cap);
      state.page = 1;
      render();
    });
  }

  grid.addEventListener('click', (e) => {
    const reset = e.target.closest('[data-reset]');
    if (reset) {
      state.cat = 'all'; state.wall = 2.6; state.cap = 0; state.page = 1;
      if (wall) wall.value = '2.6';
      if (cap) cap.value = '0';
      if (wallOut) wallOut.textContent = '2.6';
      if (capOut) capOut.textContent = '0';
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.getAttribute('data-cat') === 'all')));
      render();
      return;
    }
    const card = e.target.closest('[data-item]');
    if (card) openModal(card.getAttribute('data-item'), card);
  });

  if (pager) {
    pager.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-page]');
      if (!btn || btn.disabled) return;
      const v = btn.getAttribute('data-page');
      const pages = Math.max(1, Math.ceil(filtered().length / PER));
      if (v === 'prev') state.page = Math.max(1, state.page - 1);
      else if (v === 'next') state.page = Math.min(pages, state.page + 1);
      else state.page = parseInt(v, 10);
      render();
      const top = grid.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  }

  /* detail sheet */
  const modal = document.querySelector('[data-modal]');
  const modalArt = document.querySelector('[data-modal-art]');
  const modalName = document.querySelector('[data-modal-name]');
  const modalIdx = document.querySelector('[data-modal-idx]');
  const modalDesc = document.querySelector('[data-modal-desc]');
  const modalSpecs = document.querySelector('[data-modal-specs]');
  const modalPrice = document.querySelector('[data-modal-price]');
  const modalQuote = document.querySelector('[data-modal-quote]');
  let opener = null;

  function openModal(id, from) {
    const it = ITEMS.find((x) => x.id === id);
    if (!it || !modal) return;
    opener = from || document.activeElement;
    state.open = id;
    if (modalArt) modalArt.innerHTML = '<svg viewBox="0 0 200 260" aria-hidden="true"><use href="#cut-' + it.id + '"></use></svg>';
    if (modalName) modalName.textContent = it.name;
    if (modalIdx) modalIdx.textContent = pad(ITEMS.indexOf(it) + 1) + ' · ' + CAT[it.cat];
    if (modalDesc) modalDesc.textContent = it.desc;
    if (modalPrice) modalPrice.textContent = money(it.price);
    if (modalQuote) modalQuote.setAttribute('href', 'custom.html?piece=' + it.id);
    if (modalSpecs) {
      const rows = it.specs.map((s) => '<div><span>' + s[0] + '</span><span>' + s[1] + '</span></div>').join('');
      modalSpecs.innerHTML = rows + '<div><span>Socket</span><span>' + it.socket + '</span></div><div><span>Wall</span><span>' + it.wall.toFixed(1) + ' mm</span></div>';
    }
    modal.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => {
      modal.classList.add('is-on');
      const close = modal.querySelector('.modal__close');
      if (close) close.focus({ preventScroll: true });
    });
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    state.open = null;
    modal.classList.remove('is-on');
    document.body.classList.remove('is-locked');
    const done = () => { modal.hidden = true; };
    setTimeout(done, 300);
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }

  if (modal) {
    modal.querySelectorAll('[data-modal-close]').forEach((el) => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', (e) => {
      if (modal.hidden) return;
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key !== 'Tab') return;
      const focusable = Array.from(modal.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* first paint: skeleton, then the bench */
  skeletonGrid();
  const skelTimer = setTimeout(() => {
    state.ready = true;
    render();
  }, 620);

  window.addEventListener('pagehide', () => clearTimeout(skelTimer));

  window.__gw = {
    items: ITEMS,
    state,
    open: openModal,
    close: closeModal,
    isOpen: () => !!modal && !modal.hidden
  };
})();

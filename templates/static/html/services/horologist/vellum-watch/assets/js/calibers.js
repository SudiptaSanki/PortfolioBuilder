/* Vellum Watch — caliber library: filters, skeleton, pagination, spec sheet. */

(function () {
  'use strict';
  const V = window.VELLUM || {};
  const list = V.CALIBERS || [];
  const esc = V.esc || (s => String(s));

  const grid = document.querySelector('[data-grid]');
  if (!grid) return;

  const countEl = document.querySelector('[data-count]');
  const empty = document.querySelector('[data-empty]');
  const emptyCopy = document.querySelector('[data-empty-copy]');
  const pager = document.querySelector('[data-pager]');
  const rangeOut = document.querySelector('[data-range]');
  const pageBtns = document.querySelector('[data-page-btns]');
  const caseInput = document.querySelector('[data-case]');
  const reserveInput = document.querySelector('[data-reserve]');
  const caseOut = document.getElementById('caseOut');
  const reserveOut = document.getElementById('reserveOut');
  const chips = Array.from(document.querySelectorAll('[data-type]'));
  const resetBtns = Array.from(document.querySelectorAll('[data-reset], [data-reset-top]'));

  const PER_PAGE = 6;
  const state = {
    type: 'All',
    caseMax: 44,
    reserveMin: 40,
    page: 1,
    shown: 0
  };

  let skelTimer = 0;
  let pending = 0;

  function fmtMm(n) { return (Number.isInteger(n) ? n : n.toFixed(1)) + ' mm'; }

  function filtered() {
    return list.filter(c =>
      (state.type === 'All' || c.type === state.type) &&
      c.caseMm <= state.caseMax &&
      c.reserve >= state.reserveMin
    );
  }

  function skeleton() {
    let html = '';
    for (let i = 0; i < PER_PAGE; i++) {
      html += '<div class="skeleton" aria-hidden="true">' +
        '<div class="sk-block sk-plate" style="width:78%;margin-inline:auto;aspect-ratio:1;border-radius:50%"></div>' +
        '<div class="sk-block sk-line short"></div>' +
        '<div class="sk-block sk-line"></div>' +
        '<div class="sk-block sk-line" style="width:64%"></div>' +
        '</div>';
    }
    grid.innerHTML = html;
    grid.setAttribute('aria-busy', 'true');
    empty.hidden = true;
    pager.hidden = true;
  }

  function card(c) {
    const base = V.dialSVG(c, { uid: 'b' });
    const hal = V.dialSVG(c, { uid: 'h', halftone: true });
    return '<button class="caliber-card" type="button" data-id="' + c.id + '" aria-haspopup="dialog" ' +
      'aria-label="' + esc(c.ref + ' ' + c.name + ', ' + c.type + ', ' + c.caseMm + ' millimetres. Open the spec sheet.') + '">' +
      '<span class="caliber-plate">' + base +
        '<span class="halftone" aria-hidden="true">' + hal + '</span>' +
      '</span>' +
      '<span>' +
        '<span class="card-meta"><span class="card-ref">' + esc(c.ref) + '</span><span class="card-type">' + esc(c.type) + '</span></span>' +
        '<span class="card-title">' + esc(c.name) + '</span>' +
        '<span class="card-desc">' + esc(c.summary) + '</span>' +
        '<span class="card-specs"><span>case <b>' + fmtMm(c.caseMm) + '</b></span><span>reserve <b>' + c.reserve + ' h</b></span></span>' +
        '<span class="card-open">Spec sheet ' +
          '<svg width="12" height="10" viewBox="0 0 14 10" aria-hidden="true"><path d="M0 5h12M8.5 1 13 5l-4.5 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>' +
        '</span>' +
      '</span>' +
    '</button>';
  }

  function paint() {
    const rows = filtered();
    const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
    state.page = Math.min(state.page, pages);
    const start = (state.page - 1) * PER_PAGE;
    const slice = rows.slice(start, start + PER_PAGE);

    grid.setAttribute('aria-busy', 'false');

    if (!rows.length) {
      grid.innerHTML = '';
      empty.hidden = false;
      pager.hidden = true;
      if (emptyCopy) {
        emptyCopy.textContent = state.reserveMin >= 90
          ? 'No movement keeps ' + state.reserveMin + ' hours inside a ' + fmtMm(state.caseMax) + ' case. The largest reserve on the bench is 96 hours, in a 44 mm tourbillon.'
          : 'No movement in the ' + esc(state.type.toLowerCase()) + ' range fits inside ' + fmtMm(state.caseMax) + '. Widen the case size or lower the reserve.';
      }
    } else {
      empty.hidden = true;
      grid.innerHTML = slice.map(card).join('');
    }

    if (countEl) countEl.innerHTML = '<b>' + rows.length + '</b> ' + (rows.length === 1 ? 'movement' : 'movements');

    if (rows.length) {
      pager.hidden = false;
      rangeOut.textContent = (start + 1) + '–' + (start + slice.length) + ' of ' + rows.length;
      buildPager(pages);
    }

    grid.querySelectorAll('.caliber-card').forEach(btn => {
      btn.addEventListener('click', () => openSheet(btn.dataset.id));
    });
  }

  function buildPager(pages) {
    let html = '<button class="page-btn" type="button" data-prev aria-label="Previous page"' + (state.page === 1 ? ' disabled' : '') + '>←</button>';
    for (let p = 1; p <= pages; p++) {
      html += '<button class="page-btn" type="button" data-page="' + p + '" aria-label="Page ' + p + '"' +
        (p === state.page ? ' aria-current="page"' : '') + '>' + p + '</button>';
    }
    html += '<button class="page-btn" type="button" data-next aria-label="Next page"' + (state.page === pages ? ' disabled' : '') + '>→</button>';
    pageBtns.innerHTML = html;

    pageBtns.querySelector('[data-prev]').addEventListener('click', () => go(state.page - 1));
    pageBtns.querySelector('[data-next]').addEventListener('click', () => go(state.page + 1));
    pageBtns.querySelectorAll('[data-page]').forEach(b => {
      b.addEventListener('click', () => go(Number(b.dataset.page)));
    });
  }

  function go(page) {
    const rows = filtered();
    const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
    const next = Math.min(Math.max(1, page), pages);
    if (next === state.page) return;
    state.page = next;
    paint();
    const bar = document.querySelector('.filter-bar');
    const top = grid.getBoundingClientRect().top + window.scrollY - (bar ? bar.offsetHeight + 76 : 76) - 16;
    window.scrollTo({ top, behavior: V.reduce && V.reduce() ? 'auto' : 'smooth' });
  }

  function queueRender(withSkeleton) {
    if (skelTimer) clearTimeout(skelTimer);
    pending++;
    const mine = pending;
    if (withSkeleton) skeleton();
    skelTimer = setTimeout(() => {
      if (mine !== pending) return;
      paint();
    }, withSkeleton ? 420 : 0);
  }

  function syncOutputs() {
    caseOut.textContent = fmtMm(state.caseMax);
    reserveOut.textContent = state.reserveMin + ' h';
    chips.forEach(ch => ch.setAttribute('aria-pressed', ch.dataset.type === state.type ? 'true' : 'false'));
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (state.type === chip.dataset.type) return;
      state.type = chip.dataset.type;
      state.page = 1;
      syncOutputs();
      queueRender(true);
    });
  });

  caseInput.addEventListener('input', () => {
    state.caseMax = Number(caseInput.value);
    state.page = 1;
    syncOutputs();
    queueRender(false);
  });

  reserveInput.addEventListener('input', () => {
    state.reserveMin = Number(reserveInput.value);
    state.page = 1;
    syncOutputs();
    queueRender(false);
  });

  resetBtns.forEach(resetBtn => {
    resetBtn.addEventListener('click', () => {
      state.type = 'All';
      state.caseMax = 44;
      state.reserveMin = 40;
      state.page = 1;
      caseInput.value = '44';
      reserveInput.value = '40';
      syncOutputs();
      queueRender(true);
    });
  });

  /* ---------- spec sheet ---------- */
  const overlay = document.getElementById('sheetOverlay');
  const sheet = overlay ? overlay.querySelector('.sheet') : null;
  let lastFocus = null;
  let openId = null;

  function openSheet(id) {
    const c = list.find(x => x.id === id);
    if (!c || !overlay) return;
    openId = id;
    lastFocus = document.activeElement;

    overlay.querySelector('[data-sheet-dial]').innerHTML = V.dialSVG(c, { uid: 'sheet' });
    overlay.querySelector('[data-sheet-kicker]').textContent = c.ref + ' · ' + c.type.toUpperCase();
    overlay.querySelector('#sheetTitle').textContent = c.name;
    overlay.querySelector('#sheetDesc').textContent = c.summary;
    overlay.querySelector('[data-sheet-movement]').textContent = c.movement;
    overlay.querySelector('[data-sheet-note]').textContent = c.finish + ' · ' + c.jewels + ' jewels';
    overlay.querySelector('[data-sheet-link]').href = 'commission.html?caliber=' + encodeURIComponent(c.ref) + '#visit';

    const rows = [
      ['Calibre', c.ref + ' · ' + c.name],
      ['Type', c.type],
      ['Case size', fmtMm(c.caseMm)],
      ['Power reserve', c.reserve + ' hours'],
      ['Frequency', c.freq],
      ['Jewels', String(c.jewels)],
      ['Finishing', c.finish],
      ['Price from', 'CHF ' + c.price.toLocaleString('de-CH')]
    ];
    overlay.querySelector('[data-sheet-specs]').innerHTML = rows.map(r =>
      '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'
    ).join('');

    overlay.dataset.open = 'true';
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const closeBtn = sheet.querySelector('[data-sheet-close]');
    if (closeBtn) setTimeout(() => closeBtn.focus(), 40);
  }

  function closeSheet() {
    if (!overlay || overlay.dataset.open !== 'true') return;
    overlay.dataset.open = 'false';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    openId = null;
  }

  if (overlay) {
    overlay.querySelectorAll('[data-sheet-close]').forEach(b => b.addEventListener('click', closeSheet));
    overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) closeSheet(); });
    document.addEventListener('keydown', (e) => {
      if (overlay.dataset.open !== 'true') return;
      if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
      if (e.key === 'Tab') {
        const f = Array.from(sheet.querySelectorAll('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'))
          .filter(el => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- first paint ---------- */
  syncOutputs();
  skeleton();
  setTimeout(() => { paint(); }, 520);
})();

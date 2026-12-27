/* Kuroda Atelier — project index: filtering, sorting, detail sheet */

(function () {
  'use strict';

  const data = window.KURODA;
  if (!data) return;

  const grid = document.getElementById('projectsGrid');
  const empty = document.getElementById('emptyState');
  const resultCount = document.querySelector('[data-result-count]');
  const chips = Array.from(document.querySelectorAll('[data-filter]'));
  const sortBtn = document.querySelector('[data-sort]');
  const sortDir = document.querySelector('[data-sort-dir]');

  const SPANS = [6, 6, 4, 4, 4, 7, 5, 5, 7, 6, 6];

  let filter = 'all';
  let ascending = false;         // newest first
  let visible = [];
  let current = -1;
  let lastTrigger = null;

  /* ------------------------------------------------------------- render -- */
  function render() {
    let list = data.PROJECTS.slice();
    if (filter !== 'all') list = list.filter((p) => p.kind === filter);
    list.sort((a, b) => (ascending ? a.year - b.year : b.year - a.year));

    visible = list;
    grid.innerHTML = '';

    list.forEach((p, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pcard reveal';
      btn.style.gridColumn = 'span ' + (SPANS[i % SPANS.length] || 6);
      btn.dataset.id = p.id;
      btn.setAttribute('aria-label', `Open ${p.name}, ${p.location}, ${p.year}`);
      btn.innerHTML = `
        <span class="pmedia">
          <img src="${p.img}" alt="${p.name} — ${p.type}" loading="lazy" decoding="async" width="1400" height="900">
          <span class="pnum">${String(p.year).slice(2)} · ${p.kind.toUpperCase()}</span>
        </span>
        <span class="pcap">
          <span class="pname">${p.name}</span>
          <span class="pmeta">${p.location.split(',')[0]}</span>
        </span>
        <span class="ptype">${p.type}</span>`;
      btn.addEventListener('click', () => openSheet(i, btn));
      grid.appendChild(btn);
    });

    if (empty) empty.hidden = list.length > 0;
    if (resultCount) {
      resultCount.textContent = list.length + (list.length === 1 ? ' project' : ' projects');
    }
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === filter)));

    const revealed = grid.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || (window.KURODA_UI && window.KURODA_UI.prefersReduced())) {
      revealed.forEach((el) => el.classList.add('in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -4% 0px', threshold: 0.05 });
      revealed.forEach((el) => io.observe(el));
    }
  }

  /* -------------------------------------------------------------- sheet -- */
  const sheet = document.getElementById('projectSheet');
  const backdrop = document.querySelector('[data-sheet-backdrop]');
  const body = document.querySelector('[data-sheet-body]');
  const img = document.getElementById('sheetImg');
  const title = document.getElementById('sheetTitle');
  const type = document.getElementById('sheetType');
  const specs = document.getElementById('sheetSpecs');
  const text = document.getElementById('sheetText');
  const idxLabel = document.querySelector('[data-sheet-index]');
  const prevBtn = document.querySelector('[data-sheet-prev]');
  const nextBtn = document.querySelector('[data-sheet-next]');
  const closeBtn = document.querySelector('[data-sheet-close]');

  const sheetFocusables = () =>
    Array.from(sheet.querySelectorAll('a[href], button:not([disabled])'));

  function fill(i) {
    const p = visible[i];
    if (!p) return;
    current = i;
    img.src = p.img.replace('w=1400&h=900', 'w=1200&h=760');
    img.alt = p.name + ' — ' + p.type;
    title.textContent = p.name;
    type.textContent = p.type + ' · ' + p.use;
    specs.innerHTML = [
      ['Location', p.location],
      ['Year', String(p.year)],
      ['Area', p.area],
      ['Structure', p.structure],
      ['Status', p.status],
      ['Client', p.client]
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    text.innerHTML = p.text.map((t) => `<p>${t}</p>`).join('');
    idxLabel.textContent = `Project ${String(i + 1).padStart(2, '0')} / ${String(visible.length).padStart(2, '0')}`;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === visible.length - 1;
    body.scrollTop = 0;
  }

  function openSheet(i, trigger) {
    lastTrigger = trigger || null;
    fill(i);
    backdrop.hidden = false;
    sheet.removeAttribute('inert');
    sheet.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      sheet.classList.add('is-open');
    });
    const close = sheet.querySelector('[data-sheet-close]');
    if (close) window.setTimeout(() => close.focus(), 160);
    if (history.replaceState) history.replaceState(null, '', '#' + visible[i].id);
  }

  function closeSheet(returnFocus) {
    backdrop.classList.remove('is-open');
    sheet.classList.remove('is-open');
    sheet.setAttribute('aria-hidden', 'true');
    sheet.setAttribute('inert', '');
    document.body.classList.remove('is-locked');
    window.setTimeout(() => { backdrop.hidden = true; }, 380);
    if (history.replaceState) history.replaceState(null, '', location.pathname);
    if (returnFocus !== false) {
      const back = lastTrigger && document.contains(lastTrigger)
        ? lastTrigger
        : grid.querySelector('.pcard');
      if (back) back.focus();
    }
  }

  const isOpen = () => sheet.classList.contains('is-open');

  if (closeBtn) closeBtn.addEventListener('click', () => closeSheet(true));
  if (backdrop) backdrop.addEventListener('click', () => closeSheet(true));
  if (prevBtn) prevBtn.addEventListener('click', () => { if (current > 0) fill(current - 1); });
  if (nextBtn) nextBtn.addEventListener('click', () => { if (current < visible.length - 1) fill(current + 1); });

  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); closeSheet(true); return; }
    if (e.key === 'ArrowRight' && current < visible.length - 1) { fill(current + 1); return; }
    if (e.key === 'ArrowLeft' && current > 0) { fill(current - 1); return; }
    if (e.key === 'Tab') {
      const list = sheetFocusables();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ------------------------------------------------------------ controls -- */
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filter = chip.dataset.filter;
      render();
    });
  });

  if (sortBtn) {
    sortBtn.addEventListener('click', () => {
      ascending = !ascending;
      sortBtn.setAttribute('aria-label', ascending ? 'Sort by year, oldest first' : 'Sort by year, newest first');
      if (sortDir) sortDir.textContent = ascending ? '↑' : '↓';
      render();
    });
  }

  /* --------------------------------------------------------------- boot -- */
  render();

  // deep link: projects.html#yotsuya-archive
  const hash = decodeURIComponent(location.hash.replace('#', ''));
  if (hash) {
    const i = visible.findIndex((p) => p.id === hash);
    if (i > -1) {
      const card = grid.querySelectorAll('.pcard')[i];
      window.setTimeout(() => openSheet(i, card), 320);
    }
  }
})();

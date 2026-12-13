/* Kintsugi Audio — amplifiers page: chips, range filters, skeleton, empty state, pagination, sheet. */
(function () {
  'use strict';
  const { $, $$, toast, copy, reduced, trapFocus } = window.KAUI;
  const MODELS = window.KA.MODELS;
  const PER = 8;
  const state = { type: 'all', price: 4500000, power: 0, page: 1 };
  const grid = $('#grid');
  const empty = $('#empty');
  const countEl = $('#count');
  const pageLabel = $('#page-label');
  const pageTotal = $('#page-total');
  const pages = $('#pages');
  const pagerInfo = $('#pager-info');
  const sheet = $('#sheet');
  let lastFocus = null;
  let skTimer = 0;

  const yen = (n) => '¥' + n.toLocaleString('en-US');
  const pad = (n) => String(n).padStart(2, '0');

  $('#v-price').value = state.price;
  $('#v-power').value = state.power;

  function filtered() {
    return MODELS.filter((m) => {
      if (state.type !== 'all' && m.type !== state.type) return false;
      if (m.price > state.price) return false;
      if (m.output < state.power) return false;
      return true;
    });
  }

  function cell(m, i) {
    return `<article class="amp-cell" data-id="${m.id}">
      <div class="amp-cell__top"><span class="amp-cell__no">${pad(i + 1)}</span><span class="amp-cell__type">${m.typeLabel}</span></div>
      <div class="amp-cell__fig">${window.AmpArt.amp(m, { aria: m.code + ' ' + m.name + ' cutout elevation' })}</div>
      <h3 class="amp-cell__name">${m.name}</h3>
      <p class="amp-cell__tag">${m.code} · ${m.tag}</p>
      <div class="amp-cell__spec"><span><b>${m.outputLabel}</b></span><span>${yen(m.price)}</span></div>
      <button class="amp-cell__open" type="button" data-open="${m.id}" aria-label="Open the ${m.code} ${m.name} sheet">
        Open sheet
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M1 11 L11 1 M4 1 h7 v7" stroke="currentColor" stroke-width="1.2"/></svg>
      </button>
    </article>`;
  }

  function skeletons() {
    return Array.from({ length: PER }, () => `<div class="sk-cell" aria-hidden="true">
      <div class="sk sk--line"></div><div class="sk sk--fig"></div>
      <div class="sk sk--wide"></div><div class="sk sk--foot"></div>
    </div>`).join('');
  }

  function renderPages(total) {
    const totalPages = Math.max(1, Math.ceil(total / PER));
    if (state.page > totalPages) state.page = totalPages;
    let html = `<button class="pager__btn" type="button" data-page="prev" aria-label="Previous page" ${state.page === 1 ? 'disabled' : ''}>←</button>`;
    for (let p = 1; p <= totalPages; p++) {
      html += `<button class="pager__btn" type="button" data-page="${p}" ${p === state.page ? 'aria-current="page"' : ''} aria-label="Page ${p}">${pad(p)}</button>`;
    }
    html += `<button class="pager__btn" type="button" data-page="next" aria-label="Next page" ${state.page === totalPages ? 'disabled' : ''}>→</button>`;
    pages.innerHTML = html;
    pageLabel.textContent = String(state.page);
    pageTotal.textContent = String(totalPages);
    pagerInfo.textContent = PER + ' builds per page · ' + pad(total) + ' matches';
  }

  function paint(all) {
    const list = all;
    const start = (state.page - 1) * PER;
    const pageItems = list.slice(start, start + PER);
    grid.innerHTML = pageItems.map((m, i) => cell(m, (start + i))).join('');
    grid.style.display = pageItems.length ? '' : 'none';
    empty.classList.toggle('is-on', pageItems.length === 0);
    countEl.textContent = String(list.length);
    renderPages(list.length);
  }

  function update(withSkeleton) {
    const list = filtered();
    const pagesTotal = Math.max(1, Math.ceil(list.length / PER));
    if (state.page > pagesTotal) state.page = pagesTotal;
    clearTimeout(skTimer);
    if (withSkeleton && !reduced()) {
      grid.style.display = '';
      grid.innerHTML = skeletons();
      empty.classList.remove('is-on');
      countEl.textContent = String(list.length);
      renderPages(list.length);
      grid.setAttribute('aria-busy', 'true');
      skTimer = setTimeout(() => { grid.removeAttribute('aria-busy'); paint(list); }, 420);
    } else {
      paint(list);
    }
  }

  /* chips */
  $$('.chip[data-type]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.type = chip.dataset.type;
      state.page = 1;
      $$('.chip[data-type]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      update(true);
    });
  });

  /* sliders */
  const price = $('#f-price');
  const power = $('#f-power');
  price.addEventListener('input', () => {
    state.price = Number(price.value);
    $('#v-price').textContent = yen(state.price);
  });
  price.addEventListener('change', () => { state.page = 1; update(true); });
  power.addEventListener('input', () => {
    state.power = Number(power.value);
    $('#v-power').textContent = state.power + ' W';
  });
  power.addEventListener('change', () => { state.page = 1; update(true); });

  function reset() {
    Object.assign(state, { type: 'all', price: 4500000, power: 0, page: 1 });
    price.value = '4500000'; power.value = '0';
    $('#v-price').textContent = yen(4500000);
    $('#v-power').textContent = '0 W';
    $$('.chip[data-type]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.type === 'all')));
    update(true);
  }
  $('#reset').addEventListener('click', reset);
  $('#empty-reset').addEventListener('click', reset);

  /* pagination */
  pages.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-page]');
    if (!btn || btn.disabled) return;
    const v = btn.dataset.page;
    const total = Math.max(1, Math.ceil(filtered().length / PER));
    if (v === 'prev') state.page = Math.max(1, state.page - 1);
    else if (v === 'next') state.page = Math.min(total, state.page + 1);
    else state.page = Number(v);
    update(false);
    const y = grid.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: y, behavior: reduced() ? 'auto' : 'smooth' });
  });

  /* sheet */
  function openSheet(id) {
    const m = MODELS.find((x) => x.id === id);
    if (!m) return;
    lastFocus = document.activeElement;
    $('#sheet-fig').innerHTML = window.AmpArt.amp(m, { aria: m.code + ' ' + m.name + ' large cutout' });
    $('#sheet-tag').textContent = m.code + ' · ' + m.typeLabel + ' · ' + m.year;
    $('#sheet-title').textContent = m.name;
    $('#sheet-desc').textContent = m.desc;
    $('#sheet-specs').innerHTML = m.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('#sheet-cta').href = 'audition.html?model=' + m.id;
    $('#sheet-copy').dataset.id = m.id;
    sheet.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => sheet.classList.add('is-open'));
    const panel = sheet.querySelector('.sheet__panel');
    if (panel) panel.focus({ preventScroll: true });
    history.replaceState(null, '', '#' + m.id);
  }
  function closeSheet() {
    if (sheet.hidden) return;
    sheet.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => { sheet.hidden = true; }, 260);
    history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open]');
    if (btn) openSheet(btn.dataset.open);
  });
  sheet.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeSheet(); });
  document.addEventListener('keydown', (e) => {
    if (sheet.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeSheet(); }
    else trapFocus(sheet.querySelector('.sheet__panel'), e);
  });
  $('#sheet-copy').addEventListener('click', async () => {
    const m = MODELS.find((x) => x.id === $('#sheet-copy').dataset.id);
    if (!m) return;
    const text = [ 'KINTSUGI AUDIO — ' + m.code + ' ' + m.name, m.topology, 'Output: ' + m.outputLabel, 'Price: ' + yen(m.price), '', ...m.specs.map(([k, v]) => k + ': ' + v), '', m.desc ].join('\n');
    const ok = await copy(text);
    toast(ok ? m.code + ' specs copied' : 'Copy blocked', ok ? 'The full sheet is on your clipboard.' : 'Select the text in the sheet instead.');
  });

  /* deep links: ?type= and #model */
  const params = new URLSearchParams(location.search);
  const t = params.get('type');
  if (t && ['integrated', 'power', 'phono', 'headphone'].includes(t)) {
    state.type = t;
    $$('.chip[data-type]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.type === t)));
  }
  update(false);

  window.addEventListener('hashchange', () => {
    const id = location.hash.replace('#', '');
    if (MODELS.some((m) => m.id === id)) openSheet(id);
    else if (!sheet.hidden) closeSheet();
  });

  const hash = location.hash.replace('#', '');
  if (hash && MODELS.some((m) => m.id === hash)) {
    const model = MODELS.find((m) => m.id === hash);
    // make sure the deep-linked build passes the current filter, then page to it
    if (state.type !== 'all' && state.type !== model.type) {
      state.type = 'all';
      $$('.chip[data-type]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.type === 'all')));
    }
    const idx = filtered().findIndex((m) => m.id === hash);
    if (idx >= 0) state.page = Math.floor(idx / PER) + 1;
    update(false);
    setTimeout(() => openSheet(hash), 260);
  }
})();

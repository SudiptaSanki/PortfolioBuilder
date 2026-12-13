/* Cinder Press — editions catalogue: chips, range, segmented, skeleton, pagination, dialog */

(function () {
  const CP = window.CP;
  if (!CP) return;

  const state = {
    family: 'all',
    maxPrice: 140,
    stock: 'in',
    page: 1,
    perPage: 8,
    loading: false
  };

  const cardsEl = document.querySelector('[data-cards]');
  const emptyEl = document.querySelector('[data-empty]');
  const countEl = document.querySelector('[data-count]');
  const countWord = document.querySelector('[data-count-word]');
  const totalEl = document.querySelector('[data-total]');
  const pagesEl = document.querySelector('[data-pages]');
  const statusEl = document.querySelector('[data-page-status]');
  const prevBtn = document.querySelector('[data-prev]');
  const nextBtn = document.querySelector('[data-next]');
  const priceEl = document.querySelector('[data-price]');
  const priceOut = document.querySelector('[data-price-out]');
  const skSwitch = document.querySelector('[data-skeleton]');

  const name = (k) => (CP.inkName && CP.inkName[k]) || k;

  if (totalEl) totalEl.textContent = CP.EDITIONS.length;

  function filtered() {
    return CP.EDITIONS.filter((ed) => {
      if (state.family !== 'all' && ed.family !== state.family) return false;
      if (ed.price > state.maxPrice) return false;
      if (state.stock === 'in' && ed.stock !== 'in') return false;
      if (state.stock === 'archive' && ed.stock !== 'archive') return false;
      return true;
    });
  }

  function cardHTML(ed) {
    return `<article class="card" data-id="${ed.id}">
      <div class="card-media">
        <canvas aria-hidden="true" data-card-canvas="${ed.id}"></canvas>
        <span class="badge card-badge ${ed.stock === 'in' ? 'badge--live' : 'badge--cool'}"><i></i>${ed.stock === 'in' ? 'In stock' : 'Archive'}</span>
        <span class="card-run">RUN ${ed.run}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${ed.title}</h3>
        <p class="card-meta"><span>${ed.face}</span><span>${name(ed.inks[0])} + ${name(ed.inks[1])}</span></p>
        <div class="card-foot">
          <span class="card-price">&pound;${ed.price}</span>
          <button class="card-spec" type="button" data-spec="${ed.id}" aria-label="Print specs for ${ed.title}">
            Specs
            <svg width="11" height="8" viewBox="0 0 11 8" aria-hidden="true"><path d="M0 4h9M6.2 1 9.4 4 6.2 7" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>
          </button>
        </div>
      </div>
    </article>`;
  }

  function drawCards() {
    cardsEl.querySelectorAll('[data-card-canvas]').forEach((cv) => {
      const ed = CP.EDITIONS.find((e) => e.id === cv.dataset.cardCanvas);
      if (!ed) return;
      const r = cv.getBoundingClientRect();
      const opts = Object.assign(CP.editionPlate(ed), { w: r.width || 300, h: r.height || 375, pitch: 4.5 });
      CP.drawPlate(cv, opts);
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) CP.hoverPlate(cv, opts, 0.34);
    });
  }

  function render(keepScroll) {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / state.perPage));
    if (state.page > pages) state.page = pages;

    if (countEl) countEl.textContent = list.length;
    if (countWord) countWord.textContent = list.length === 1 ? 'edition' : 'editions';

    const start = (state.page - 1) * state.perPage;
    const slice = list.slice(start, start + state.perPage);

    if (state.loading) return;

    cardsEl.innerHTML = slice.map(cardHTML).join('');
    cardsEl.setAttribute('aria-busy', 'false');

    const hasCards = slice.length > 0;
    if (emptyEl) emptyEl.hidden = hasCards;
    cardsEl.hidden = !hasCards;
    drawCards();

    /* pagination */
    if (pagesEl) {
      let html = '';
      for (let i = 1; i <= pages; i++) {
        html += `<button class="page-btn" type="button" data-page="${i}" ${i === state.page ? 'aria-current="page"' : ''} aria-label="Page ${i}">${i}</button>`;
      }
      pagesEl.innerHTML = html;
    }
    if (prevBtn) prevBtn.disabled = state.page <= 1;
    if (nextBtn) nextBtn.disabled = state.page >= pages;
    if (statusEl) statusEl.textContent = list.length ? `Page ${state.page} of ${pages} · ${start + 1}–${Math.min(start + state.perPage, list.length)} of ${list.length}` : 'No results';

    const pagination = document.querySelector('[data-pagination]');
    if (pagination) pagination.hidden = !hasCards;

    if (keepScroll) {
      const y = document.getElementById('catalogue').getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  function showSkeleton() {
    state.loading = true;
    cardsEl.setAttribute('aria-busy', 'true');
    cardsEl.hidden = false;
    if (emptyEl) emptyEl.hidden = true;
    let html = '';
    for (let i = 0; i < state.perPage; i++) {
      html += `<div class="card skeleton" aria-hidden="true"><div class="sk sk-media"></div><div class="sk sk-line"></div><div class="sk sk-line short"></div></div>`;
    }
    cardsEl.innerHTML = html;
  }

  function setSwitch(on) {
    if (!skSwitch) return;
    skSwitch.setAttribute('aria-checked', on ? 'true' : 'false');
    if (on) {
      showSkeleton();
      setTimeout(() => {
        state.loading = false;
        if (skSwitch.getAttribute('aria-checked') === 'true') render();
        CP.toast('Loaded the shelf the way it feels on a bad press day.');
      }, 1250);
    } else {
      state.loading = false;
      render();
      CP.toast('Instant again. The press is still slow.');
    }
  }

  /* chips */
  document.querySelectorAll('[data-chips] .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-chips] .chip').forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
      state.family = chip.dataset.family;
      state.page = 1;
      render();
    });
  });

  /* segmented */
  document.querySelectorAll('[data-segmented] button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-segmented] button').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      state.stock = btn.dataset.stock;
      state.page = 1;
      render();
    });
  });

  /* price */
  function paintRange() {
    const pct = ((priceEl.value - priceEl.min) / (priceEl.max - priceEl.min)) * 100;
    priceEl.style.setProperty('--val', pct + '%');
    if (priceOut) priceOut.textContent = '£' + priceEl.value;
  }
  if (priceEl) {
    paintRange();
    priceEl.addEventListener('input', () => {
      paintRange();
      state.maxPrice = Number(priceEl.value);
      state.page = 1;
      render();
    });
  }

  /* skeleton switch */
  if (skSwitch) {
    skSwitch.addEventListener('click', () => setSwitch(skSwitch.getAttribute('aria-checked') !== 'true'));
  }

  /* pagination */
  document.addEventListener('click', (e) => {
    const pageBtn = e.target.closest('[data-page]');
    if (pageBtn) {
      state.page = Number(pageBtn.dataset.page);
      render(true);
      return;
    }
    if (e.target.closest('[data-prev]') && !prevBtn.disabled) {
      state.page -= 1;
      render(true);
      return;
    }
    if (e.target.closest('[data-next]') && !nextBtn.disabled) {
      state.page += 1;
      render(true);
      return;
    }
    const reset = e.target.closest('[data-reset]');
    if (reset) {
      state.family = 'all';
      state.maxPrice = 140;
      state.stock = 'in';
      state.page = 1;
      document.querySelectorAll('[data-chips] .chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.family === 'all' ? 'true' : 'false'));
      document.querySelectorAll('[data-segmented] button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.stock === 'in' ? 'true' : 'false'));
      if (priceEl) { priceEl.value = 140; paintRange(); }
      render();
      CP.toast('Filters cleared. Showing what is in stock.');
      return;
    }
    const spec = e.target.closest('[data-spec]');
    if (spec) openSpecs(spec.dataset.spec);
  });

  /* ---------- dialog ---------- */
  const dialog = document.getElementById('specs');
  const dTitle = document.querySelector('[data-spec-title]');
  const dSub = document.querySelector('[data-spec-sub]');
  const dCanvas = document.querySelector('[data-spec-canvas]');
  const dTable = document.querySelector('[data-spec-table]');
  const dNote = document.querySelector('[data-spec-note]');
  const dSave = document.querySelector('[data-spec-save]');
  const dMail = document.querySelector('[data-spec-mail]');
  let openId = null;

  function openSpecs(id) {
    const ed = CP.EDITIONS.find((e) => e.id === id);
    if (!ed || !dialog) return;
    openId = id;
    dTitle.textContent = ed.title;
    dSub.textContent = `Edition of ${ed.edition} · ${ed.year} · RUN ${ed.run}`;
    dNote.textContent = ed.note;
    dTable.innerHTML = `
      <div class="spec-row"><dt>Face</dt><dd>${ed.face}</dd></div>
      <div class="spec-row"><dt>Paper</dt><dd>${ed.paper}</dd></div>
      <div class="spec-row"><dt>Sheet</dt><dd>${ed.size}</dd></div>
      <div class="spec-row"><dt>Inks</dt><dd>${name(ed.inks[0])}, ${name(ed.inks[1])}</dd></div>
      <div class="spec-row"><dt>Edition</dt><dd>${ed.edition} numbered</dd></div>
      <div class="spec-row"><dt>Price</dt><dd>£${ed.price}, UK post included</dd></div>`;
    if (dMail) dMail.href = `mailto:studio@cinderpress.co.uk?subject=${encodeURIComponent('Question about ' + ed.title)}`;
    const saved = CP.proof.has(ed.id);
    dSave.textContent = saved ? 'On the proof list' : 'Save to proof list';
    dSave.setAttribute('aria-pressed', saved ? 'true' : 'false');
    const r = dCanvas.getBoundingClientRect();
    CP.drawPlate(dCanvas, Object.assign(CP.editionPlate(ed), { w: r.width || 620, h: r.height || 465, pitch: 5.2, registration: true }));
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeSpecs() {
    if (!dialog) return;
    dialog.close ? dialog.close() : dialog.removeAttribute('open');
    document.body.style.overflow = '';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  }

  if (dialog) {
    document.querySelector('[data-spec-close]').addEventListener('click', closeSpecs);
    dialog.addEventListener('click', (e) => { if (e.target === dialog) closeSpecs(); });
    dialog.addEventListener('close', () => { document.body.style.overflow = ''; });
    dSave.addEventListener('click', () => {
      const on = CP.proof.toggle(openId);
      dSave.textContent = on ? 'On the proof list' : 'Save to proof list';
      dSave.setAttribute('aria-pressed', on ? 'true' : 'false');
      const ed = CP.EDITIONS.find((e) => e.id === openId);
      CP.toast(on ? `${ed.title} saved to the proof list in this browser.` : `${ed.title} removed from the proof list.`);
    });
  }

  /* deep link */
  function fromHash() {
    const id = location.hash.replace('#', '');
    if (!id || !CP.EDITIONS.some((e) => e.id === id)) return;
    const ed = CP.EDITIONS.find((e) => e.id === id);
    if (state.stock === 'in' && ed.stock === 'archive') {
      state.stock = 'all';
      document.querySelectorAll('[data-segmented] button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.stock === 'all' ? 'true' : 'false'));
      render();
    }
    setTimeout(() => openSpecs(id), 260);
  }

  render();
  fromHash();
  window.addEventListener('hashchange', fromHash);

  /* redraw plates when the font lands, without rebuilding the grid */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      cardsEl.querySelectorAll('[data-card-canvas]').forEach((cv) => {
        const ed = CP.EDITIONS.find((e) => e.id === cv.dataset.cardCanvas);
        if (!ed) return;
        const r = cv.getBoundingClientRect();
        CP.drawPlate(cv, Object.assign(CP.editionPlate(ed), { w: r.width, h: r.height, pitch: 4.5 }));
      });
    });
  }
})();

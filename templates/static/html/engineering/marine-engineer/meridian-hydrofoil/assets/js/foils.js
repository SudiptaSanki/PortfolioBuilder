/* Meridian Hydrofoil — foil catalogue: filters, dual range windows, paging,
   skeleton while the stock re-filters, empty state, and the part modal. */

(function () {
  const { toast, $, $$ } = window.Meridian;
  const Atlas = window.FoilAtlas;
  if (!Atlas) return;

  const state = { family: 'all', spanMin: 400, spanMax: 6200, massMin: 2, massMax: 96, page: 1, per: 4 };
  const grid = $('[data-grid]');
  const skeleton = $('[data-skeleton]');
  const empty = $('[data-empty]');
  const status = $('[data-status]');
  const count = $('[data-count]');
  const pagerNums = $('[data-pager-nums]');
  const prevBtn = $('[data-prev]');
  const nextBtn = $('[data-next]');

  const rangeEls = {
    spanMin: $('[data-span-min]'), spanMax: $('[data-span-hi]'),
    massMin: $('[data-mass-min]'), massMax: $('[data-mass-hi]'),
  };
  const outs = { spanMin: $('[data-span-out]'), spanMax: $('[data-span-max]'), massMin: $('[data-mass-out]'), massMax: $('[data-mass-max]') };

  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  function filtered() {
    return Atlas.items.filter((it) =>
      (state.family === 'all' || it.family === state.family) &&
      it.span >= state.spanMin && it.span <= state.spanMax &&
      it.mass >= state.massMin && it.mass <= state.massMax);
  }

  function cardHTML(it) {
    return `<button class="foil-card" type="button" data-code="${it.code}" aria-label="${it.code} ${it.name}, ${Atlas.familyLabel[it.family]}, open the data sheet">
      <span class="foil-card-art">${Atlas.svg(it)}</span>
      <span class="foil-card-top"><span class="foil-code">${it.code}</span><span class="foil-fam">${Atlas.familyLabel[it.family]}</span></span>
      <span class="foil-name">${it.name}</span>
      <span class="foil-mini">
        <span><b>${fmt(it.span)}</b> span mm</span>
        <span><b>${it.chord}</b> chord mm</span>
        <span><b>${it.mass}</b> kg</span>
        <span><b>${it.lift ? it.lift.toFixed(1) : '—'}</b> kN</span>
      </span>
      <span class="foil-open">Data sheet
        <svg width="13" height="9" viewBox="0 0 13 9" aria-hidden="true"><path d="M0 4.5h11M7.8 1l3.6 3.5L7.8 8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
      </span>
    </button>`;
  }

  function renderPager(total) {
    const pages = Math.max(1, Math.ceil(total / state.per));
    pagerNums.innerHTML = '';
    for (let i = 1; i <= pages; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pager-num' + (i === state.page ? ' is-on' : '');
      b.textContent = String(i).padStart(2, '0');
      b.setAttribute('aria-label', `Page ${i} of ${pages}`);
      if (i === state.page) b.setAttribute('aria-current', 'page');
      b.addEventListener('click', () => { state.page = i; paint(false); });
      pagerNums.appendChild(b);
    }
    if (prevBtn) prevBtn.disabled = state.page <= 1;
    if (nextBtn) nextBtn.disabled = state.page >= pages;
    return pages;
  }

  function paint(fresh = true) {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / state.per));
    if (state.page > pages) state.page = pages;

    const start = (state.page - 1) * state.per;
    const slice = list.slice(start, start + state.per);

    grid.innerHTML = slice.map(cardHTML).join('');
    grid.dataset.total = String(list.length);
    count.textContent = String(list.length);

    const hasResults = list.length > 0;
    grid.hidden = !hasResults;
    empty.hidden = hasResults;
    document.querySelector('.pager').style.display = hasResults ? '' : 'none';

    if (status) {
      status.textContent = hasResults
        ? `Showing ${start + 1}–${Math.min(start + state.per, list.length)} of ${list.length} parts · page ${state.page} of ${pages}`
        : `No parts match · ${state.family === 'all' ? 'all families' : Atlas.familyLabel[state.family]} · ${fmt(state.spanMin)}–${fmt(state.spanMax)} mm · ${state.massMin}–${state.massMax} kg`;
    }
    renderPager(list.length);

    $$('.foil-card', grid).forEach((card) => {
      card.addEventListener('click', () => openModal(card.dataset.code));
    });
  }

  function withSkeleton(fn) {
    skeleton.hidden = false;
    grid.hidden = true;
    grid.setAttribute('aria-busy', 'true');
    empty.hidden = true;
    window.setTimeout(() => {
      skeleton.hidden = true;
      grid.hidden = false;
      grid.setAttribute('aria-busy', 'false');
      fn();
    }, 300);
  }

  /* ------------------------------------------------------------- filters */
  $$('[data-chip]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const fam = chip.dataset.chip;
      if (state.family === fam) return;
      state.family = fam;
      $$('[data-chip]').forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', String(on));
      });
      state.page = 1;
      withSkeleton(() => paint());
    });
  });

  function syncRanges(source) {
    let { spanMin, spanMax, massMin, massMax } = state;
    if (spanMin > spanMax) {
      if (source === 'spanMin') spanMax = spanMin; else spanMin = spanMax;
    }
    if (massMin > massMax) {
      if (source === 'massMin') massMax = massMin; else massMin = massMax;
    }
    state.spanMin = spanMin; state.spanMax = spanMax;
    state.massMin = massMin; state.massMax = massMax;
    rangeEls.spanMin.value = spanMin; rangeEls.spanMax.value = spanMax;
    rangeEls.massMin.value = massMin; rangeEls.massMax.value = massMax;
    outs.spanMin.textContent = fmt(spanMin);
    outs.spanMax.textContent = fmt(spanMax);
    outs.massMin.textContent = massMin;
    outs.massMax.textContent = massMax;
  }

  let sliderTimer = null;
  Object.entries(rangeEls).forEach(([key, el]) => {
    if (!el) return;
    el.addEventListener('input', () => {
      const v = Number(el.value);
      if (key === 'spanMin') state.spanMin = v;
      if (key === 'spanMax') state.spanMax = v;
      if (key === 'massMin') state.massMin = v;
      if (key === 'massMax') state.massMax = v;
      syncRanges(key);
      state.page = 1;
      if (sliderTimer) clearTimeout(sliderTimer);
      sliderTimer = setTimeout(() => withSkeleton(() => paint()), 260);
    });
  });

  function reset() {
    state.family = 'all';
    state.spanMin = 400; state.spanMax = 6200; state.massMin = 2; state.massMax = 96;
    state.page = 1;
    $$('[data-chip]').forEach((c) => {
      const on = c.dataset.chip === 'all';
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', String(on));
    });
    syncRanges('reset');
    withSkeleton(() => paint());
  }
  $$('[data-reset]').forEach((b) => b.addEventListener('click', reset));

  prevBtn?.addEventListener('click', () => { if (state.page > 1) { state.page -= 1; paint(false); } });
  nextBtn?.addEventListener('click', () => {
    const pages = Math.ceil(filtered().length / state.per);
    if (state.page < pages) { state.page += 1; paint(false); }
  });

  /* --------------------------------------------------------------- modal */
  const modal = $('[data-modal]');
  const modalCard = $('[data-modal-card]');
  const mArt = $('[data-modal-art]');
  const mName = $('[data-modal-name]');
  const mFam = $('[data-modal-family]');
  const mDesc = $('[data-modal-desc]');
  const mSpecs = $('[data-modal-specs]');
  let lastFocus = null;

  function openModal(code) {
    const it = Atlas.get(code);
    if (!it) return;
    lastFocus = document.activeElement;
    mArt.innerHTML = Atlas.svg(it);
    mName.textContent = `${it.code} · ${it.name}`;
    mFam.textContent = Atlas.familyLabel[it.family];
    mDesc.textContent = it.desc;
    mSpecs.innerHTML = [
      ['Span', `${fmt(it.span)} mm`],
      ['Chord', `${it.chord} mm`],
      ['Dry mass', `${it.mass} kg`],
      ['Lift @ 28 kt', it.lift ? `${it.lift.toFixed(1)} kN` : 'not a lifting surface'],
      ['Sea state', it.sea],
      ['Cassette', it.family === 'pod' ? 'BP rail, 4 bolts' : 'M14 × 4, 96 Nm'],
      ['Stock', 'Laksevåg · 2 on the shelf'],
    ].map(([k, v]) => `<div class="spec-row"><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    modal.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => modal.classList.add('is-open'));
    setTimeout(() => modalCard.querySelector('.modal-x')?.focus(), 80);
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(() => { modal.hidden = true; }, 260);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $$('[data-modal-close]').forEach((el) => el.addEventListener('click', closeModal));
  modal?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
    if (e.key !== 'Tab') return;
    const list = $$('button,a[href],input,[tabindex]:not([tabindex="-1"])', modalCard).filter((el) => el.offsetParent !== null);
    if (!list.length) return;
    const first = list[0], last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  $('[data-modal-add]')?.addEventListener('click', () => {
    const title = mName.textContent || 'Part';
    toast({
      title: `${title.split(' · ')[0]} added to the build sheet`,
      body: 'The yard will confirm stock and torque spec when the trial is booked.',
      code: 'BUILD SHEET M42-03',
      tone: 'teal',
    });
  });

  /* --------------------------------------------------------------- start */
  syncRanges('init');
  withSkeleton(() => paint());
})();

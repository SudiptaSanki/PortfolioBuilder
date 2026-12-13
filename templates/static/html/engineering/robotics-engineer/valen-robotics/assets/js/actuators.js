/* Valen Robotics — actuators catalogue.
   Family chips, three load windows, a shimmer pass between filters,
   six-per-page paging, an empty state, and one sheet that becomes a bottom
   sheet under 720 px. */

(() => {
  const { toast, clamp } = window.Valen;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const PER_PAGE = 6;
  const SKELETON_MS = 460;

  const grid = $('[data-specimens]');
  if (!grid) return;
  const cards = $$('[data-spec]', grid);
  const chips = $$('[data-chip]');
  const empty = $('[data-empty]');
  const pager = $('[data-pager]');
  const pageNums = $('[data-page-nums]');
  const prev = $('[data-page-prev]');
  const next = $('[data-page-next]');
  const shownEls = $$('[data-shown]');
  const shown2 = $('[data-shown-2]');
  const rangeLabel = $('[data-range-label]');
  const pageLabel = $('[data-page-label]');
  const outLoad = $('[data-out-load]');
  const outMass = $('[data-out-mass]');
  const outOffset = $('[data-out-reach]');
  const loadInput = $('[data-range="load"]');
  const massInput = $('[data-range="mass"]');
  const offsetInput = $('[data-range="offset"]');

  let state = { cat: 'all', load: 0, mass: 30, offset: 0, page: 1 };
  let busy = 0;
  let lastFocus = null;

  /* ---------------------------------------------------------- artwork */
  cards.forEach((card) => {
    const fig = $('.spec-fig', card);
    const kind = card.dataset.kind || 'hd';
    let opts = {};
    try { opts = JSON.parse(card.dataset.opts || '{}'); } catch (e) { opts = {}; }
    fig.insertAdjacentHTML('beforeend', window.ActuatorArt.render(kind, opts));
  });

  /* ---------------------------------------------------------- filters */
  function matches(card) {
    if (state.cat !== 'all' && card.dataset.cat !== state.cat) return false;
    const load = Number(card.dataset.load);
    const mass = Number(card.dataset.mass);
    const offset = Number(card.dataset.offset);
    return load >= state.load && mass <= state.mass && offset >= state.offset;
  }

  function visibleCards() {
    return cards.filter(matches);
  }

  function paintRange(input, output, unit, value) {
    const min = Number(input.min);
    const max = Number(input.max);
    const p = ((value - min) / (max - min)) * 100;
    input.style.setProperty('--p', `${p}%`);
    output.textContent = `${value} ${unit}`;
  }

  function renderNumbers(list) {
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    state.page = clamp(state.page, 1, pages);
    const start = (state.page - 1) * PER_PAGE;
    const end = Math.min(list.length, start + PER_PAGE);

    cards.forEach((c) => { c.hidden = true; });
    list.slice(start, end).forEach((c) => { c.hidden = false; });

    shownEls.forEach((el) => { el.textContent = String(list.length); });
    if (shown2) shown2.textContent = String(list.length);
    if (rangeLabel) rangeLabel.textContent = list.length ? `${start + 1}–${end}` : '0';
    if (pageLabel) pageLabel.textContent = `page ${state.page} of ${pages}`;

    pageNums.innerHTML = '';
    for (let i = 1; i <= pages; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pager-btn';
      b.textContent = String(i);
      b.dataset.pageGo = String(i);
      if (i === state.page) b.setAttribute('aria-current', 'page');
      b.addEventListener('click', () => {
        state.page = i;
        render(list);
        grid.scrollIntoView({ block: 'start', behavior: window.Valen.reduceMotion.matches ? 'auto' : 'smooth' });
      });
      pageNums.appendChild(b);
    }
    prev.disabled = state.page === 1;
    next.disabled = state.page >= pages;

    const none = list.length === 0;
    empty.hidden = !none;
    pager.hidden = none;
    grid.hidden = none;
  }

  function render(list) {
    renderNumbers(list || visibleCards());
  }

  function withSkeleton(fn) {
    busy += 1;
    grid.setAttribute('aria-busy', 'true');
    const skeletons = Array.from({ length: Math.min(PER_PAGE, 8) }, () => {
      return `<article class="spec spec--skeleton" aria-hidden="true">
        <div class="spec-fig"><div class="sk sk--fig"></div></div>
        <div class="sk sk--line w60"></div>
        <div class="sk sk--line w40"></div>
        <div class="sk sk--foot"></div>
      </article>`;
    }).join('');
    cards.forEach((c) => { c.hidden = true; });
    empty.hidden = true;
    pager.hidden = true;
    const holder = document.createElement('div');
    holder.style.display = 'contents';
    holder.innerHTML = skeletons;
    grid.appendChild(holder);
    const mine = busy;
    clearTimeout(withSkeleton._t);
    withSkeleton._t = setTimeout(() => {
      if (mine !== busy) { holder.remove(); return; }
      holder.remove();
      grid.setAttribute('aria-busy', 'false');
      fn();
    }, SKELETON_MS);
  }

  /* chips */
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      if (chip.getAttribute('aria-pressed') === 'true') return;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      state.cat = chip.dataset.chip;
      state.page = 1;
      withSkeleton(() => render());
    });
  });

  /* sliders */
  loadInput.addEventListener('input', () => {
    state.load = Number(loadInput.value);
    paintRange(loadInput, outLoad, 'kg', state.load);
    state.page = 1;
    clearTimeout(loadInput._t);
    loadInput._t = setTimeout(() => render(), 150);
  });
  massInput.addEventListener('input', () => {
    state.mass = Number(massInput.value);
    paintRange(massInput, outMass, 'kg', state.mass);
    state.page = 1;
    clearTimeout(massInput._t);
    massInput._t = setTimeout(() => render(), 150);
  });
  offsetInput.addEventListener('input', () => {
    state.offset = Number(offsetInput.value);
    paintRange(offsetInput, outOffset, 'mm', state.offset);
    state.page = 1;
    clearTimeout(offsetInput._t);
    offsetInput._t = setTimeout(() => render(), 150);
  });

  prev.addEventListener('click', () => { if (state.page > 1) { state.page -= 1; render(); } });
  next.addEventListener('click', () => {
    const pages = Math.ceil(visibleCards().length / PER_PAGE);
    if (state.page < pages) { state.page += 1; render(); }
  });

  function resetAll() {
    state = { cat: 'all', load: 0, mass: 30, offset: 0, page: 1 };
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.chip === 'all')));
    loadInput.value = '0';
    massInput.value = '30';
    offsetInput.value = '0';
    paintRange(loadInput, outLoad, 'kg', 0);
    paintRange(massInput, outMass, 'kg', 30);
    paintRange(offsetInput, outOffset, 'mm', 0);
    withSkeleton(() => render());
    toast({ title: 'Windows reset', body: 'All sixteen specimens are back in the catalogue.', code: 'CAT · REV 6.2', tone: 'cyan' });
  }
  $('[data-reset]')?.addEventListener('click', resetAll);
  $('[data-reset-empty]')?.addEventListener('click', resetAll);

  /* ------------------------------------------------------------ modal */
  const modal = $('[data-modal]');
  const mFamily = $('[data-m-family]');
  const mTitle = $('[data-m-title]');
  const mDesc = $('[data-m-desc]');
  const mFig = $('[data-m-fig]');
  const mDl = $('[data-m-dl]');
  const mLockCard = $('.modal-card', modal);

  function openModal(card) {
    lastFocus = document.activeElement;
    mFamily.textContent = card.dataset.family || 'Specimen sheet';
    mTitle.textContent = card.dataset.id;
    mDesc.textContent = card.dataset.desc || '';
    const price = card.querySelector('.spec-fig .spec-art');
    mFig.innerHTML = price ? price.outerHTML : '';
    let rows = [];
    try { rows = JSON.parse(card.dataset.specs || '[]'); } catch (e) { rows = []; }
    mDl.innerHTML = rows.map(([k, v]) => `<div class="row"><span>${k}</span><b>${v}</b></div>`).join('')
      + `<div class="row"><span>Part number</span><b>VLN-${card.dataset.id}</b></div>`;
    modal.hidden = false;
    document.body.classList.add('is-locked');
    $('.modal-x', modal).focus();
    mLockCard.scrollTop = 0;
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  cards.forEach((card) => {
    $('[data-open]', card).addEventListener('click', () => openModal(card));
  });
  $$('[data-close]', modal).forEach((el) => el.addEventListener('click', closeModal));
  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const list = $$('a[href], button:not([disabled]), [tabindex="0"]', modal).filter((el) => el.offsetParent !== null);
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  $('[data-m-copy]').addEventListener('click', async () => {
    const code = `VLN-${mTitle.textContent}`;
    const ok = await window.Valen.copyText(code);
    toast({ title: ok ? 'Part number copied' : 'Copy blocked', body: ok ? 'Paste it into a purchase order or the VRC-4 device list.' : code, code, tone: ok ? 'cyan' : 'amber' });
  });
  $('[data-m-sample]').addEventListener('click', () => {
    const code = `VLN-${mTitle.textContent}`;
    toast({ title: 'Sample request queued', body: `${code} goes on the next dispatch list. We confirm stock and freight by email within one working day.`, code: 'SAMPLE · ' + code.slice(4), tone: 'amber' });
  });

  /* ------------------------------------------------------------- boot */
  paintRange(loadInput, outLoad, 'kg', 0);
  paintRange(massInput, outMass, 'kg', 30);
  paintRange(offsetInput, outOffset, 'mm', 0);
  render();
})();

/* Camber Aero — catalogue: chips, sliders, skeleton, pager, sheet, empty state. */
import { $, $$, clamp, renderCutouts, toast } from './site.js';

const grid = $('[data-grid]');
if (grid) {
  const emptyEl = $('[data-empty]');
  const emptyMsg = $('[data-empty-msg]');
  const resEl = $('[data-res]');
  const pageCount = $('[data-page-count]');
  const pagesEl = $('[data-pages]');
  const prevBtn = $('[data-prev]');
  const nextBtn = $('[data-next]');
  const spanIn = $('[data-span]');
  const massIn = $('[data-mass]');
  const spanOut = $('[data-span-out]');
  const massOut = $('[data-mass-out]');
  const pagerEl = $('[data-pager]');
  const dlg = $('[data-dlg]');

  const state = { kind: 'all', span: 0, mass: 340, page: 1, per: 6 };
  let all = [];
  let busy = false;

  const fmt = (v, d = 0) => v.toFixed(d);

  function filtered() {
    return all.filter((c) => {
      if (state.kind !== 'all' && c.kind !== state.kind) return false;
      if (c.span < state.span) return false;
      if (c.mass > state.mass) return false;
      return true;
    });
  }

  function skeletons() {
    grid.innerHTML = Array.from({ length: 6 })
      .map(() => '<div class="cut sk" style="min-height:150px" aria-hidden="true"></div>')
      .join('');
  }

  function card(c) {
    return `<button class="cut" type="button" data-id="${c.id}" aria-label="Open the ${c.name} sheet">
      <div class="cut-art">${c.svg}</div>
      <div class="cut-meta">
        <div class="cut-id"><span>${c.code}</span><span class="tag">${c.kindLabel}</span></div>
        <div class="cut-nm">${c.name}</div>
        <div class="cut-sp"><span>${c.span.toFixed(1)} m</span><span>${c.chord} mm</span><span>${c.mass} kg</span></div>
      </div>
    </button>`;
  }

  function paintPager(total) {
    const pages = Math.max(1, Math.ceil(total / state.per));
    state.page = clamp(state.page, 1, pages);
    if (pageCount) pageCount.textContent = `Page ${state.page} of ${pages}`;
    if (pagesEl) {
      pagesEl.innerHTML = Array.from({ length: pages })
        .map((_, i) => `<button type="button" data-page="${i + 1}" aria-current="${i + 1 === state.page}">${i + 1}</button>`)
        .join('');
    }
    if (prevBtn) prevBtn.disabled = state.page === 1;
    if (nextBtn) nextBtn.disabled = state.page === pages;
    if (pagerEl) pagerEl.hidden = total === 0;
    return pages;
  }

  function render(withSkeleton = false) {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / state.per));
    state.page = clamp(state.page, 1, pages);
    if (resEl) resEl.innerHTML = `Showing <b>${list.length}</b> of ${all.length} components · page ${state.page} of ${pages}`;

    if (!list.length) {
      grid.innerHTML = '';
      grid.hidden = true;
      if (emptyEl) emptyEl.hidden = false;
      if (emptyMsg) {
        const bits = [];
        if (state.kind !== 'all') bits.push(`no ${state.kind} passes`);
        if (state.span > 0) bits.push(`a span floor of ${state.span.toFixed(1)} m`);
        if (state.mass < 340) bits.push(`a mass ceiling of ${state.mass} kg`);
        emptyMsg.textContent = bits.length
          ? `Nothing sits inside ${bits.join(' and ')}. Move one slider back and the rest of the sheet comes with it.`
          : 'Every wing is either shorter than your span floor or heavier than your mass ceiling.';
      }
      paintPager(0);
      return;
    }

    grid.hidden = false;
    if (emptyEl) emptyEl.hidden = true;
    paintPager(list.length);

    const slice = list.slice((state.page - 1) * state.per, state.page * state.per);
    const paint = () => {
      grid.innerHTML = slice.map(card).join('');
      busy = false;
    };
    if (withSkeleton && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (busy) return;
      busy = true;
      skeletons();
      setTimeout(paint, 380);
    } else {
      paint();
    }
  }

  renderCutouts().then((CUTOUTS) => {
    all = CUTOUTS;
    render();
  });

  $$('[data-kind]').forEach((b) =>
    b.addEventListener('click', () => {
      $$('[data-kind]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      state.kind = b.dataset.kind;
      state.page = 1;
      render(true);
    })
  );

  spanIn &&
    spanIn.addEventListener('input', () => {
      state.span = parseFloat(spanIn.value);
      spanOut.textContent = state.span.toFixed(1);
      state.page = 1;
      render(true);
    });
  massIn &&
    massIn.addEventListener('input', () => {
      state.mass = parseInt(massIn.value, 10);
      massOut.textContent = String(state.mass);
      state.page = 1;
      render(true);
    });

  $$('[data-clear]').forEach((b) =>
    b.addEventListener('click', () => {
      state.kind = 'all';
      state.span = 0;
      state.mass = 340;
      state.page = 1;
      if (spanIn) spanIn.value = '0';
      if (massIn) massIn.value = '340';
      if (spanOut) spanOut.textContent = '0.0';
      if (massOut) massOut.textContent = '340';
      $$('[data-kind]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.kind === 'all')));
      render(true);
      toast('Filters cleared. All sixteen components are back on the sheet.', 'Close');
    })
  );

  pagesEl &&
    pagesEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-page]');
      if (!b) return;
      state.page = parseInt(b.dataset.page, 10);
      render();
      grid.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  prevBtn &&
    prevBtn.addEventListener('click', () => {
      state.page = Math.max(1, state.page - 1);
      render();
    });
  nextBtn &&
    nextBtn.addEventListener('click', () => {
      state.page = state.page + 1;
      render();
    });

  /* sheet */
  let current = null;
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-id]');
    if (!b) return;
    const item = all.find((c) => c.id === b.dataset.id);
    if (!item) return;
    current = item;
    $('[data-dlg-art]').innerHTML = item.svg;
    $('[data-dlg-code]').textContent = `${item.code} · ${item.kindLabel}`;
    $('[data-dlg-name]').textContent = item.name;
    $('[data-dlg-note]').textContent = item.note;
    $('[data-dlg-spec]').innerHTML = [
      ['Span', `${item.span.toFixed(1)} m`],
      ['Root chord', `${item.chord} mm`],
      ['Mass', `${item.mass} kg`],
      item.ratio ? ['Glide', `${item.ratio}:1`] : ['Role', item.kindLabel.toLowerCase()],
      ['Layup', item.layup],
    ]
      .map(([k, v]) => `<div><span>${k}</span><span>${v}</span></div>`)
      .join('');
    if (typeof dlg.showModal === 'function') dlg.showModal();
  });

  if (dlg) {
    $('[data-dlg-close]', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => {
      const r = dlg.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dlg.close();
    });
    $('[data-dlg-hold]', dlg).addEventListener('click', () => {
      if (!current) return;
      try {
        sessionStorage.setItem('camber-airframe', current.id);
      } catch {}
      toast(`<b>${current.name}</b> is on the flight-test sheet. It travels with you to the booking page.`, 'Close');
      dlg.close();
    });
  }
}

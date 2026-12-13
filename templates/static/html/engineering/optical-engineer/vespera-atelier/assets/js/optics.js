/* Vespera Atelier — Optics shelf */
(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const toast = window.VA.toast;
  const items = window.VData.components;
  const PER = 8;

  const state = { cat: 'all', focal: 90, price: 2900, page: 1, loading: false };
  const grid = $('[data-grid]');
  const empty = $('[data-empty]');
  const pager = $('[data-pager]');
  const pagesHost = $('[data-pages]');
  const countEl = $('[data-count]');
  const pageInfo = $('[data-page-info]');
  const prevBtn = $('[data-prev]');
  const nextBtn = $('[data-next]');
  const focal = $('[data-focal]');
  const price = $('[data-price]');
  const focalOut = $('[data-focal-out]');
  const priceOut = $('[data-price-out]');
  const euro = (v) => '€' + v.toLocaleString('en-GB');
  let skeletonTimer = 0;
  let lastFocus = null;

  function filtered() {
    return items.filter((it) => {
      if (state.cat !== 'all' && it.cat !== state.cat) return false;
      if (state.focal < 90) {
        if (it.focal === null || it.focal > state.focal) return false;
      }
      if (it.price > state.price) return false;
      return true;
    });
  }

  function specLine(it) {
    if (it.cat === 'lens') return it.elements + ' · ' + it.mass + ' g';
    if (it.cat === 'shutter') return it.blades + ' · ' + it.travel;
    if (it.cat === 'finder') return it.mount + ' · ' + it.mass + ' g';
    return (it.elements !== '—' ? it.elements : it.blades !== '—' ? it.blades : it.travel) + ' · ' + it.mass + ' g';
  }

  function card(it, index) {
    return (
      '<article class="opt-card" data-id="' + it.id + '">' +
      '<div class="opt-card__art"><span class="opt-card__num">' + String(index + 1).padStart(2, '0') + '</span>' + window.VOpticsArt(it) + '</div>' +
      '<div class="opt-card__meta">' +
      '<p class="opt-card__kind"><span>' + it.kind + '</span><i>' + it.tagline + '</i></p>' +
      '<h3>' + it.name + '</h3>' +
      '<p class="opt-card__spec">' + specLine(it) + '</p>' +
      '</div>' +
      '<div class="opt-card__foot">' +
      '<span class="opt-card__price">' + euro(it.price) + '</span>' +
      '<button class="opt-card__open" type="button" data-open="' + it.id + '">Sheet <svg aria-hidden="true"><use href="#arrow-ne"/></svg></button>' +
      '</div></article>'
    );
  }

  function skeletons() {
    let s = '';
    for (let i = 0; i < PER; i++) {
      s += '<div class="sk-card" aria-hidden="true"><div class="sk sk--art"></div><div class="sk sk--line"></div><div class="sk sk--line short"></div><div class="sk sk--line tiny"></div></div>';
    }
    return s;
  }

  function paintPager(total, pages) {
    pagesHost.innerHTML = '';
    for (let i = 1; i <= pages; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pager__num';
      b.textContent = String(i).padStart(2, '0');
      b.setAttribute('data-page', String(i));
      if (i === state.page) b.setAttribute('aria-current', 'page');
      b.addEventListener('click', () => {
        if (state.page === i) return;
        state.page = i;
        render(true);
        grid.scrollIntoView({ behavior: window.VA.reduce.matches ? 'auto' : 'smooth', block: 'start' });
      });
      pagesHost.appendChild(b);
    }
    pageInfo.textContent = 'Page ' + state.page + ' of ' + pages;
    prevBtn.disabled = state.page <= 1;
    nextBtn.disabled = state.page >= pages;
    pager.hidden = total === 0;
  }

  function render(withSkeleton) {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / PER));
    if (state.page > pages) state.page = pages;
    const start = (state.page - 1) * PER;
    const slice = list.slice(start, start + PER);

    const draw = () => {
      state.loading = false;
      grid.removeAttribute('aria-busy');
      empty.hidden = list.length !== 0;
      grid.hidden = list.length === 0;
      if (list.length === 0) {
        grid.innerHTML = '';
        pager.hidden = true;
        countEl.textContent = 'No parts at these numbers';
        pageInfo.textContent = '';
        return;
      }
      grid.innerHTML = slice.map((it, i) => card(it, start + i)).join('');
      countEl.textContent = 'Showing ' + (start + 1) + '–' + (start + slice.length) + ' of ' + list.length;
      paintPager(list.length, pages);
    };

    clearTimeout(skeletonTimer);
    if (withSkeleton && !window.VA.reduce.matches) {
      state.loading = true;
      grid.hidden = false;
      empty.hidden = true;
      grid.setAttribute('aria-busy', 'true');
      grid.innerHTML = skeletons();
      pager.hidden = false;
      skeletonTimer = setTimeout(draw, 520);
    } else {
      draw();
    }
  }

  /* ------------------------------------------------------------ chips */
  $$('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
      chip.setAttribute('aria-pressed', 'true');
      state.cat = chip.getAttribute('data-cat');
      state.page = 1;
      render(true);
    });
  });

  /* --------------------------------------------------------- sliders */
  function sliderFill(el) {
    const min = Number(el.min);
    const max = Number(el.max);
    const pct = ((Number(el.value) - min) / (max - min)) * 100;
    el.style.setProperty('--fill', pct.toFixed(1) + '%');
  }

  if (focal) {
    sliderFill(focal);
    focal.addEventListener('input', () => {
      state.focal = Number(focal.value);
      focalOut.textContent = state.focal >= 90 ? 'any' : state.focal + ' mm';
      sliderFill(focal);
      state.page = 1;
      render(true);
    });
  }

  if (price) {
    sliderFill(price);
    price.addEventListener('input', () => {
      state.price = Number(price.value);
      priceOut.textContent = euro(state.price);
      sliderFill(price);
      state.page = 1;
      render(true);
    });
  }

  function reset() {
    state.cat = 'all';
    state.focal = 90;
    state.price = 2900;
    state.page = 1;
    if (focal) {
      focal.value = '90';
      sliderFill(focal);
      focalOut.textContent = '90 mm';
    }
    if (price) {
      price.value = '2900';
      sliderFill(price);
      priceOut.textContent = '€2,900';
    }
    $$('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.getAttribute('data-cat') === 'all')));
    render(true);
  }

  $$('[data-reset], [data-empty-reset]').forEach((b) => b.addEventListener('click', reset));

  prevBtn.addEventListener('click', () => {
    if (state.page > 1) {
      state.page--;
      render(true);
    }
  });

  nextBtn.addEventListener('click', () => {
    const pages = Math.max(1, Math.ceil(filtered().length / PER));
    if (state.page < pages) {
      state.page++;
      render(true);
    }
  });

  /* ------------------------------------------------------------ sheet */
  const sheet = $('[data-sheet]');
  const sheetArt = $('[data-sheet-art]');
  const sheetKind = $('[data-sheet-kind]');
  const sheetName = $('[data-sheet-name]');
  const sheetTag = $('[data-sheet-tagline]');
  const sheetSpecs = $('[data-sheet-specs]');
  const sheetNote = $('[data-sheet-note]');
  const sheetDetail = $('[data-sheet-detail]');
  const sheetTags = $('[data-sheet-tags]');
  const sheetPrice = $('[data-sheet-price]');
  const sheetAdd = $('[data-sheet-add]');
  const sheetCopy = $('[data-sheet-copy]');
  const sheetClose = $('[data-sheet-close]');
  let current = null;

  function openSheet(id, trigger) {
    const it = items.find((x) => x.id === id);
    if (!it || !sheet) return;
    current = it;
    lastFocus = trigger || document.activeElement;
    sheetArt.innerHTML = window.VOpticsArt(it);
    sheetKind.textContent = it.kind;
    sheetName.textContent = it.name;
    sheetTag.textContent = it.tagline;
    const rows = [
      ['Focal', it.focal ? it.focal + ' mm' : '—'],
      ['Aperture', it.aperture || '—'],
      ['Mass', it.mass + ' g'],
      ['Elements', it.elements || '—'],
      ['Coating', it.coating || '—'],
      ['Mount', it.mount || '—'],
      ['Blades', it.blades || '—'],
      ['Travel', it.travel || '—']
    ].filter((r) => r[1] !== '—');
    sheetSpecs.innerHTML = rows.map((r) => '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>').join('');
    sheetNote.textContent = it.note;
    sheetDetail.textContent = it.detail;
    sheetTags.innerHTML = it.tags.map((t) => '<span class="tag">' + t + '</span>').join('');
    sheetPrice.textContent = euro(it.price);
    sheet.setAttribute('data-open', 'true');
    sheet.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    setTimeout(() => sheetClose.focus({ preventScroll: true }), 200);
  }

  function closeSheet() {
    if (!sheet || sheet.getAttribute('data-open') !== 'true') return;
    sheet.setAttribute('data-open', 'false');
    sheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  if (sheet) {
    sheet.addEventListener('click', (e) => {
      if (e.target === sheet) closeSheet();
    });
    sheetClose.addEventListener('click', closeSheet);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSheet();
    });
    sheetAdd.addEventListener('click', () => {
      if (!current) return;
      toast(current.name + ' noted', 'Added to your commission draft. Nothing is ordered until you send the form.', 'violet');
    });
    sheetCopy.addEventListener('click', () => {
      if (!current) return;
      const spec = current.name + ' — ' + current.tagline + ' · ' + specLine(current) + ' · ' + euro(current.price);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(spec).then(
          () => toast('Spec copied', spec, 'violet'),
          () => toast('Copy blocked', 'Select the sheet text instead.', 'plain')
        );
      }
    });
  }

  grid.addEventListener('click', (e) => {
    const cardEl = e.target.closest('.opt-card');
    if (!cardEl) return;
    openSheet(cardEl.getAttribute('data-id'), cardEl.querySelector('.opt-card__open') || cardEl);
  });

  /* ------------------------------------------------------------ boot */
  render(false);
  setTimeout(() => {
    $$('[data-grid] .opt-card').forEach((c) => c.setAttribute('data-ready', 'true'));
  }, 500);
})();

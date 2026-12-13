/* Solis Velvet — gift shelves: chips, price and volume, pages, preview, skeleton, empty. */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const money = (n) => '€' + n;

  const CAT_LABEL = { sets: 'Gift set', signature: 'Perfume', home: 'Home', body: 'Balm', objects: 'Object' };

  const ITEMS = [
    {
      id: 'velvet-hours', name: 'The Velvet Hours', cat: 'sets', price: 38, ml: 10,
      shape: 'box', kind: 'petite', flag: 'Most sent',
      notes: ['Winter Pine', 'Midnight Fig', 'Frosted Citrus', 'Smoked Cedar'],
      blurb: 'Five 2 ml vials in a linen sleeve: all four winter scents, plus the extrait. The one we send most often.',
      contents: '5 × 2 ml', packing: 'Linen sleeve and card', ships: 'Within 2 days'
    },
    {
      id: 'winter-pine-50', name: 'Winter Pine', cat: 'signature', price: 96, ml: 50,
      shape: 'bottle', mood: 'pine', flag: '',
      notes: ['Silver fir', 'Cold resin', 'Moss', 'Vetiver'],
      blurb: 'Silver fir and cold resin over damp moss. Eau de parfum, 50 ml, about four months of daily wear.',
      contents: '50 ml eau de parfum', packing: 'Linen wrap over €120', ships: 'Within 2 days'
    },
    {
      id: 'midnight-fig-30', name: 'Midnight Fig', cat: 'signature', price: 128, ml: 30,
      shape: 'bottle', mood: 'fig', scale: 'extrait', flag: '41 bottles left',
      notes: ['Black fig', 'Fig leaf', 'Iris root', 'Warm milk'],
      blurb: 'Extrait, 30 ml. Black fig and iris with a spoon of warm milk. Two dabs last a dinner and the walk home.',
      contents: '30 ml extrait', packing: 'Linen wrap over €120', ships: 'Within 2 days'
    },
    {
      id: 'frosted-citrus-50', name: 'Frosted Citrus', cat: 'signature', price: 92, ml: 50,
      shape: 'bottle', mood: 'citrus', flag: '',
      notes: ['Yuzu peel', 'Bergamot', 'Frozen mandarin', 'White musk'],
      blurb: 'Yuzu and bergamot left on the windowsill overnight. Bright for an hour, then quiet, which is the part we like.',
      contents: '50 ml eau de parfum', packing: 'Linen wrap over €120', ships: 'Within 2 days'
    },
    {
      id: 'smoked-cedar-candle', name: 'Smoked Cedar candle', cat: 'home', price: 54, ml: 0,
      shape: 'candle', flag: '',
      notes: ['Cedar shavings', 'Cade oil', 'Ember'],
      blurb: '220 g in a smoked glass. About forty hours, more or less, depending on how long you leave it lit.',
      contents: '220 g, cotton wick', packing: 'Tissue and linen ribbon', ships: 'Within 2 days'
    },
    {
      id: 'fig-leaf-balm', name: 'Fig Leaf hand balm', cat: 'body', price: 24, ml: 75,
      shape: 'balm', flag: 'Small thing',
      notes: ['Fig leaf absolute', 'Shea', 'Sweet almond'],
      blurb: '75 ml. Shea, sweet almond and a little fig leaf absolute. It absorbs before you finish rubbing it in.',
      contents: '75 ml tube', packing: 'Paper sleeve', ships: 'Within 2 days'
    },
    {
      id: 'candle-trio', name: 'The three candles', cat: 'home', price: 72, ml: 0,
      shape: 'candle', flag: 'Set of three',
      notes: ['Winter Pine', 'Midnight Fig', 'Smoked Cedar'],
      blurb: 'Three 90 g tins, one for each room you actually sit in. Burn one at a time or all three, we are not the police.',
      contents: '3 × 90 g', packing: 'Kraft box, no plastic', ships: 'Within 2 days'
    },
    {
      id: 'pocket-flask', name: 'Engraved pocket flask', cat: 'objects', price: 46, ml: 10,
      shape: 'flask', flag: 'Engravable',
      notes: ['Brass', '10 ml', 'Three initials'],
      blurb: 'Brass, 10 ml, with up to three initials cut into the lid. We fill it with the extrait of your choice.',
      contents: '10 ml, refillable', packing: 'Felt pouch and card', ships: 'Engraving adds 2 days'
    },
    {
      id: 'linen-wrap', name: 'Linen wrap and wax seal', cat: 'objects', price: 8, ml: 0,
      shape: 'box', kind: 'petite', flag: 'Add-on',
      notes: ['Washed linen', 'Cotton cord', 'Beeswax'],
      blurb: 'One length of washed Portuguese linen, cord and a beeswax seal. Free with any order over €120.',
      contents: 'One wrap', packing: 'It is the packing', ships: 'With your order'
    },
    {
      id: 'atelier-box', name: 'The Atelier box', cat: 'sets', price: 248, ml: 130,
      shape: 'box', kind: 'atelier', flag: 'Built to order',
      notes: ['Six bottles', 'Handwritten card', 'Deep box'],
      blurb: 'Six full-size bottles, or four and a candle, in the deep box with a card written by hand. Build it in the atelier.',
      contents: '6 bottles or equivalent', packing: 'Deep linen box', ships: '3 days after you build it'
    },
    {
      id: 'petite-box', name: 'The Petite box', cat: 'sets', price: 164, ml: 60,
      shape: 'box', kind: 'petite', flag: '',
      notes: ['Two bottles', 'Linen wrap', 'Card'],
      blurb: 'Two 30 ml bottles in a smaller box, wrapped in linen. For the person you like, but do not love that much.',
      contents: '2 × 30 ml', packing: 'Linen box and card', ships: 'Within 2 days'
    },
    {
      id: 'brass-travel', name: 'Brass travel case', cat: 'sets', price: 88, ml: 20,
      shape: 'case', flag: 'Refillable',
      notes: ['Brass case', '2 × 10 ml', 'Refills'],
      blurb: 'A brass case with two 10 ml vials. Refill it from any 50 ml bottle at the counter, or post the vials back to us.',
      contents: '2 × 10 ml vials', packing: 'Felt pouch', ships: 'Within 2 days'
    }
  ];

  const state = { cat: 'all', min: 0, max: 260, vol: 0, page: 1, skeleton: false, per: 6 };
  const grid = $('#grid');
  const pagerPages = $('#pager-pages');
  const pagerNote = $('#pager-note');
  const countEl = $('#result-count');
  const chips = $$('[data-cat]');

  /* ---------- filter ---------- */
  function filtered() {
    return ITEMS.filter((it) => {
      if (state.cat === 'under60') { if (it.price >= 60) return false; }
      else if (state.cat !== 'all' && it.cat !== state.cat) return false;
      if (it.price < state.min || it.price > state.max) return false;
      if (state.vol > 0) {
        if (it.ml <= 0) return false;
        if (it.ml < state.vol) return false;
      }
      return true;
    });
  }

  /* ---------- art ---------- */
  function artFor(it, height) {
    const h = height || '86%';
    if (it.shape === 'box') return window.SV.box(it.kind || 'petite');
    if (it.shape === 'candle') return window.SV.candle();
    if (it.shape === 'balm') return window.SV.balm();
    if (it.shape === 'flask') return window.SV.flask();
    if (it.shape === 'case') return window.SV.caseArt();
    return window.SV.bottle(it.mood || 'pine', { scale: it.scale || 'edp' });
  }

  /* ---------- cards ---------- */
  function cardHTML(it) {
    const saved = window.SVWish.has(it.id);
    return `
    <article class="plate reveal is-in" data-item="${it.id}">
      <div class="plate__stage">
        ${it.flag ? `<span class="plate__flag">${it.flag}</span>` : ''}
        <button class="plate__save" type="button" data-wish="${it.id}" data-name="${escapeAttr(it.name)}" aria-pressed="${saved}" aria-label="${saved ? 'Remove' : 'Save'} ${escapeAttr(it.name)} ${saved ? 'from' : 'to'} your wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.5 3.2C19.5 15.4 12 20 12 20Z"/></svg>
        </button>
        <span class="halftone" aria-hidden="true"></span>
        ${artFor(it)}
      </div>
      <div class="plate__body">
        <div class="plate__meta"><span class="cat">${CAT_LABEL[it.cat]}</span><span class="price">${money(it.price)}</span></div>
        <h3>${it.name}</h3>
        <p>${it.blurb}</p>
        <div class="plate__foot">
          <button class="plate__open" type="button" data-open="${it.id}">Preview the box
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>
          </button>
          <span class="plate__ml">${it.ml > 0 ? it.ml + ' ml' : 'Gift wrapped'}</span>
        </div>
      </div>
    </article>`;
  }

  function escapeAttr(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function skeletonHTML() {
    return Array.from({ length: 6 }).map(() => `
      <div class="skel-card" aria-hidden="true">
        <div class="skel-card__stage"></div>
        <div class="skel-line"></div><div class="skel-line"></div><div class="skel-line"></div>
      </div>`).join('');
  }

  /* ---------- render ---------- */
  function updateChrome(list) {
    const total = list.length;
    const pages = Math.max(1, Math.ceil(total / state.per));
    if (state.page > pages) state.page = pages;
    const from = total ? (state.page - 1) * state.per + 1 : 0;
    const to = Math.min(total, state.page * state.per);
    countEl.innerHTML = state.skeleton
      ? 'Loading the shelf…'
      : `Showing <b>${from}–${to}</b> of <b>${total}</b> object${total === 1 ? '' : 's'}`;
    pagerPages.innerHTML = '';
    const prev = document.createElement('button');
    prev.className = 'pager__btn';
    prev.type = 'button';
    prev.setAttribute('aria-label', 'Previous page');
    prev.disabled = state.page <= 1 || state.skeleton;
    prev.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M14 8H3M7 4 3 8l4 4"/></svg>';
    prev.addEventListener('click', () => go(state.page - 1));
    pagerPages.appendChild(prev);

    for (let i = 1; i <= pages; i++) {
      const b = document.createElement('button');
      b.className = 'pager__btn';
      b.type = 'button';
      b.textContent = String(i).padStart(2, '0');
      b.disabled = state.skeleton;
      if (i === state.page) b.setAttribute('aria-current', 'page');
      b.setAttribute('aria-label', `Page ${i} of ${pages}`);
      b.addEventListener('click', () => go(i));
      pagerPages.appendChild(b);
    }

    const next = document.createElement('button');
    next.className = 'pager__btn';
    next.type = 'button';
    next.setAttribute('aria-label', 'Next page');
    next.disabled = state.page >= pages || state.skeleton;
    next.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>';
    next.addEventListener('click', () => go(state.page + 1));
    pagerPages.appendChild(next);

    pagerNote.textContent = total
      ? `${total} object${total === 1 ? '' : 's'} · ${pages} page${pages === 1 ? '' : 's'}`
      : 'Nothing on this page';
  }

  function render() {
    const list = filtered();
    updateChrome(list);

    if (state.skeleton) {
      grid.innerHTML = skeletonHTML();
      return;
    }

    const start = (state.page - 1) * state.per;
    const pageItems = list.slice(start, start + state.per);

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <svg class="empty-state__mark" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <rect x="7" y="16" width="34" height="24" rx="1"/><path d="M7 24h34M24 16v24M17 16c0-5 3-8 7-8s7 3 7 8"/>
          </svg>
          <h3>Nothing on this shelf with those filters.</h3>
          <p>The winter edit is twelve objects wide. Try a wider price band, a smaller bottle, or start again.</p>
          <button class="btn btn--ghost btn--sm" type="button" data-clear>Clear all filters</button>
        </div>`;
      const clear = $('[data-clear]', grid);
      if (clear) clear.addEventListener('click', resetFilters);
      return;
    }

    grid.innerHTML = pageItems.map(cardHTML).join('');
    window.SVWish.sync();
  }

  function go(page) {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / state.per));
    state.page = Math.min(pages, Math.max(1, page));
    render();
    const shelves = $('#shelves');
    if (shelves && window.scrollY > shelves.offsetTop + 200) {
      window.scrollTo({ top: shelves.offsetTop + 90, behavior: 'smooth' });
    }
  }

  /* ---------- chips ---------- */
  function counts() {
    return {
      all: ITEMS.length,
      sets: ITEMS.filter((i) => i.cat === 'sets').length,
      signature: ITEMS.filter((i) => i.cat === 'signature').length,
      home: ITEMS.filter((i) => i.cat === 'home').length,
      body: ITEMS.filter((i) => i.cat === 'body').length,
      objects: ITEMS.filter((i) => i.cat === 'objects').length,
      under60: ITEMS.filter((i) => i.price < 60).length
    };
  }
  const c = counts();
  chips.forEach((ch) => {
    const n = $('.n', ch);
    if (n && c[ch.dataset.cat] != null) n.textContent = c[ch.dataset.cat];
    ch.addEventListener('click', () => {
      state.cat = ch.dataset.cat;
      state.page = 1;
      chips.forEach((x) => x.setAttribute('aria-pressed', x === ch ? 'true' : 'false'));
      render();
    });
  });

  /* ---------- price range ---------- */
  const minEl = $('#price-min');
  const maxEl = $('#price-max');
  const priceOut = $('#price-out');
  const priceFill = $('#price-fill');

  function paintPrice() {
    let lo = Number(minEl.value);
    let hi = Number(maxEl.value);
    if (lo > hi - 10) {
      if (document.activeElement === minEl) { lo = Math.max(0, hi - 10); minEl.value = lo; }
      else { hi = Math.min(260, lo + 10); maxEl.value = hi; }
    }
    state.min = lo;
    state.max = hi;
    priceOut.textContent = `€${lo} to €${hi}`;
    priceFill.style.left = (lo / 260) * 100 + '%';
    priceFill.style.right = (1 - hi / 260) * 100 + '%';
    state.page = 1;
    render();
  }
  [minEl, maxEl].forEach((el) => el.addEventListener('input', paintPrice));
  [minEl, maxEl].forEach((el) => el.addEventListener('change', paintPrice));

  /* ---------- volume ---------- */
  const volEl = $('#vol');
  const volOut = $('#vol-out');
  const volFill = $('#vol-fill');
  function paintVol() {
    const v = Number(volEl.value);
    state.vol = v;
    volOut.textContent = v === 0 ? 'Any size' : `${v} ml and up`;
    volFill.style.left = '0%';
    volFill.style.right = (100 - (v / 200) * 100) + '%';
    state.page = 1;
    render();
  }
  volEl.addEventListener('input', paintVol);

  /* ---------- reset ---------- */
  function resetFilters() {
    state.cat = 'all'; state.min = 0; state.max = 260; state.vol = 0; state.page = 1;
    minEl.value = '0'; maxEl.value = '260'; volEl.value = '0';
    priceOut.textContent = '€0 to €260';
    priceFill.style.left = '0%'; priceFill.style.right = '0%';
    volOut.textContent = 'Any size';
    volFill.style.right = '100%';
    chips.forEach((x) => x.setAttribute('aria-pressed', x.dataset.cat === 'all' ? 'true' : 'false'));
    render();
    window.SVtoast('Filters cleared', 'All twelve objects are back on the table.', { icon: false, duration: 2600 });
  }

  /* ---------- skeleton switch ---------- */
  const skelSwitch = $('#skeleton-switch');
  let skelTimer = 0;
  if (skelSwitch) {
    skelSwitch.addEventListener('click', () => {
      const on = skelSwitch.getAttribute('aria-checked') !== 'true';
      skelSwitch.setAttribute('aria-checked', on ? 'true' : 'false');
      state.skeleton = on;
      render();
      window.clearTimeout(skelTimer);
      if (on) {
        skelTimer = window.setTimeout(() => {
          state.skeleton = false;
          skelSwitch.setAttribute('aria-checked', 'false');
          render();
        }, 1250);
      }
    });
  }

  /* ---------- preview dialog ---------- */
  const dialog = $('#gift-dialog');
  const sheetArt = $('#sheet-art');
  let current = null;

  function openPreview(id) {
    const it = ITEMS.find((x) => x.id === id);
    if (!it || !dialog) return;
    current = it;
    $('#sheet-cat').textContent = CAT_LABEL[it.cat] + (it.ml ? ` · ${it.ml} ml` : '');
    $('#gift-dialog-title').textContent = it.name;
    $('#sheet-price').textContent = money(it.price);
    $('#sheet-blurb').textContent = it.blurb;
    sheetArt.innerHTML = artFor(it);
    const notes = $('#sheet-notes');
    notes.innerHTML = '';
    it.notes.forEach((n) => {
      const s = document.createElement('span');
      s.textContent = n;
      notes.appendChild(s);
    });
    const ledger = $('#sheet-ledger');
    ledger.innerHTML = '';
    [['Contents', it.contents], ['Packing', it.packing], ['Dispatch', it.ships], ['Wrapping', it.price >= 120 ? 'Included' : '€8 at checkout']].forEach(([k, v]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      row.append(dt, dd);
      ledger.appendChild(row);
    });
    syncSheetSave();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    document.body.classList.add('is-locked');
  }

  function syncSheetSave() {
    const btn = $('#sheet-save');
    if (!btn || !current) return;
    const saved = window.SVWish.has(current.id);
    btn.dataset.wish = current.id;
    btn.dataset.name = current.name;
    btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    btn.childNodes[0].nodeValue = saved ? 'Saved to wishlist ' : 'Save to wishlist ';
  }

  document.addEventListener('click', (e) => {
    const open = e.target.closest('[data-open]');
    if (open) { openPreview(open.dataset.open); return; }
  });

  if (dialog) {
    $$('[data-sheet-close]').forEach((b) => b.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('is-locked');
      syncSheetSave();
    });
    $('#sheet-save').addEventListener('click', () => {
      window.setTimeout(() => { if (dialog.open) dialog.close(); }, 140);
    });
  }
  window.SVWish.onChange(() => { if (dialog && dialog.open) syncSheetSave(); });

  /* ---------- boot ---------- */
  paintPrice();
  paintVol();
  render();
})();

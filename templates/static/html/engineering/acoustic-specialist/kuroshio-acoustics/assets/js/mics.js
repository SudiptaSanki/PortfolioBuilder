/* Kuroshio Acoustics — instruments catalogue
   filter chips, range sliders, skeleton, pagination, empty state, sheet. */

import { $, $$, toast } from './site.js';
import { INSTRUMENTS, FAMILY_LABEL, YEN } from './data.js';
import { buildArt } from './mic-art.js';

const grid = $('[data-grid]');
const empty = $('[data-empty]');
const pager = $('[data-pager]');
const pagerNums = $('[data-pager-nums]');
const prevBtn = $('[data-page-prev]');
const nextBtn = $('[data-page-next]');
const resultCount = $('[data-result-count]');
const rangeText = $('[data-range-text]');
const resetBtn = $('[data-reset]');
const resetCount = $('[data-reset-count]');

const votes = $$('[data-family]');
const splRange = $('[data-spl-range]');
const priceRange = $('[data-price-range]');
const splOut = $('[data-spl-out]');
const priceOut = $('[data-price-out]');

const sheet = $('[data-sheet]');
const shortlist = new Set();

const state = { family: 'all', minSpl: 120, maxPrice: 600000, page: 1, perPage: 8 };
let renderToken = 0;

const matches = () =>
  INSTRUMENTS.filter((item) => {
    if (state.family !== 'all' && item.family !== state.family) return false;
    if (item.maxSpl && item.maxSpl < state.minSpl) return false;
    if (item.price > state.maxPrice) return false;
    return true;
  });

const card = (item) => `
  <article class="card">
    <div class="card-art">
      <span class="card-fam">${FAMILY_LABEL[item.family]}</span>
      <span class="card-id">${item.id.toUpperCase()}</span>
      ${buildArt(item)}
    </div>
    <div class="card-body">
      <div class="card-name">
        <h3>${item.name}</h3>
        <span class="price">${YEN(item.price)}</span>
      </div>
      <p class="card-kicker">${item.kicker}</p>
      <div class="card-spec">
        <span><b>${item.specs.Pattern || item.specs.Fit || item.specs.Size}</b></span>
        <span><b>${item.specs['Max SPL'] || item.specs.Thickness || item.specs.Thread}</b></span>
      </div>
      <button class="card-open" type="button" data-open="${item.id}" aria-label="Open the specification sheet for ${item.name}">
        Specification <svg aria-hidden="true"><use href="#arrow-ne"/></svg>
      </button>
    </div>
  </article>`;

const skeleton = () => `
  <article class="sk" aria-hidden="true">
    <div class="sk-art"></div>
    <div class="sk-line s1"></div>
    <div class="sk-line s2"></div>
    <div class="sk-line s3"></div>
  </article>`;

function paintPager(total, pages) {
  const has = total > 0;
  pager.hidden = !has;
  if (!has) return;
  pagerNums.innerHTML = Array.from({ length: pages }, (_, i) => {
    const n = i + 1;
    return `<button class="pager-num" type="button" data-page="${n}" ${n === state.page ? 'aria-current="page"' : ''} aria-label="Page ${n}">${String(n).padStart(2, '0')}</button>`;
  }).join('');
  $$('[data-page]', pagerNums).forEach((btn) =>
    btn.addEventListener('click', () => {
      state.page = Number(btn.dataset.page);
      render(false);
      scrollToGrid();
    })
  );
  prevBtn.disabled = state.page <= 1;
  nextBtn.disabled = state.page >= pages;
}

function scrollToGrid() {
  const y = grid.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top: y, behavior: 'smooth' });
}

function bindCards() {
  $$('[data-open]', grid).forEach((btn) =>
    btn.addEventListener('click', () => {
      const item = INSTRUMENTS.find((i) => i.id === btn.dataset.open);
      if (item) openSheet(item);
    })
  );
}

function render(showSkeleton = true) {
  const token = ++renderToken;
  const list = matches();
  const pages = Math.max(1, Math.ceil(list.length / state.perPage));
  if (state.page > pages) state.page = pages;
  const start = (state.page - 1) * state.perPage;
  const slice = list.slice(start, start + state.perPage);

  resultCount.textContent = String(list.length);
  resetCount.textContent = String(
    (state.family !== 'all' ? 1 : 0) + (state.minSpl > 120 ? 1 : 0) + (state.maxPrice < 600000 ? 1 : 0)
  );

  if (list.length) {
    rangeText.textContent = `Showing ${String(start + 1).padStart(2, '0')}–${String(start + slice.length).padStart(2, '0')} of ${String(list.length).padStart(2, '0')}`;
  } else {
    rangeText.textContent = 'Showing 00–00 of 00';
  }

  const commit = () => {
    if (token !== renderToken) return;
    grid.setAttribute('aria-busy', 'false');
    if (!list.length) {
      grid.innerHTML = '';
      empty.hidden = false;
      pager.hidden = true;
      return;
    }
    empty.hidden = true;
    grid.innerHTML = slice.map(card).join('');
    bindCards();
    paintPager(list.length, pages);
  };

  if (!showSkeleton) {
    commit();
    return;
  }

  grid.setAttribute('aria-busy', 'true');
  empty.hidden = true;
  pager.hidden = true;
  grid.innerHTML = Array.from({ length: Math.min(8, Math.max(4, slice.length)) }, skeleton).join('');
  window.setTimeout(commit, 340);
}

/* ------------------------------------------------------------------ chips */
votes.forEach((btn) =>
  btn.addEventListener('click', () => {
    state.family = btn.dataset.family;
    state.page = 1;
    votes.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    render();
  })
);

/* ---------------------------------------------------------------- sliders */
const paintSliderOutputs = () => {
  splOut.textContent = `${state.minSpl} dB`;
  priceOut.textContent = YEN(state.maxPrice);
};

splRange.addEventListener('input', () => {
  state.minSpl = Number(splRange.value);
  state.page = 1;
  paintSliderOutputs();
  render();
});

priceRange.addEventListener('input', () => {
  state.maxPrice = Number(priceRange.value);
  state.page = 1;
  paintSliderOutputs();
  render();
});

/* ------------------------------------------------------------------ reset */
function resetAll() {
  state.family = 'all';
  state.minSpl = 120;
  state.maxPrice = 600000;
  state.page = 1;
  votes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.family === 'all')));
  splRange.value = '120';
  priceRange.value = '600000';
  paintSliderOutputs();
  render();
}

resetBtn.addEventListener('click', resetAll);
$('[data-empty-reset]')?.addEventListener('click', resetAll);

prevBtn.addEventListener('click', () => {
  if (state.page > 1) {
    state.page -= 1;
    render(false);
    scrollToGrid();
  }
});
nextBtn.addEventListener('click', () => {
  const pages = Math.max(1, Math.ceil(matches().length / state.perPage));
  if (state.page < pages) {
    state.page += 1;
    render(false);
    scrollToGrid();
  }
});

/* ------------------------------------------------------------------ sheet */
function openSheet(item) {
  const art = $('[data-sheet-art]');
  art.innerHTML = buildArt(item);
  $('[data-sheet-family]').textContent = `${FAMILY_LABEL[item.family]} · ${item.id.toUpperCase()}`;
  $('[data-sheet-name]').textContent = item.name;
  $('[data-sheet-kicker]').textContent = item.kicker;
  $('[data-sheet-blurb]').textContent = item.blurb;
  $('[data-sheet-price]').textContent = YEN(item.price);
  $('[data-sheet-specs]').innerHTML = Object.entries(item.specs)
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
    .join('');

  const add = $('[data-shortlist]');
  const sync = () => {
    const inList = shortlist.has(item.id);
    add.textContent = inList ? 'On the shortlist' : 'Add to shortlist';
    add.setAttribute('aria-pressed', String(inList));
    add.classList.toggle('is-added', inList);
  };
  add.onclick = () => {
    if (shortlist.has(item.id)) {
      shortlist.delete(item.id);
      toast('Removed from the shortlist', item.name, 'mute');
    } else {
      shortlist.add(item.id);
      toast('On the shortlist', `${item.name} · ${YEN(item.price)}`);
    }
    sync();
  };
  sync();

  sheet.showModal();
}

$('[data-sheet-close]').addEventListener('click', () => sheet.close());
sheet.addEventListener('click', (e) => {
  if (e.target === sheet) sheet.close();
});

/* ------------------------------------------------------------------ boot */
paintSliderOutputs();
render();

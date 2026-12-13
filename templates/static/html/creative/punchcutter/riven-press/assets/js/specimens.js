/* Riven Press — the specimen case.
   16 cast sorts drawn as transparent cut-outs, plus filtering, pagination,
   skeleton loading, an empty drawer, and a modal / bottom sheet detail. */

const SORTS = [
  { id: 'r', glyph: 'R', series: 'Riven Grotesk', name: 'Capital R', cat: 'display', size: 72, width: '0.68 em', mould: 'M-04', sorts: 68, tone: 'steel', cast: '2026-11-19', note: 'The flag of the R was redrawn twice in 2023; this slug still carries the second cut.' },
  { id: 'a', glyph: 'A', series: 'Vesper Grotesk', name: 'Capital A', cat: 'display', size: 60, width: '0.71 em', mould: 'M-09', sorts: 54, tone: 'cobalt', cast: '2026-11-19', note: 'A flat apex, cut to sit beside lowercase without a step in the cap line.' },
  { id: 'v', glyph: 'V', series: 'Riven Grotesk', name: 'Capital V', cat: 'display', size: 60, width: '0.69 em', mould: 'M-04', sorts: 51, tone: 'steel', cast: '2026-11-20', note: 'The thinnest sort in the drawer. Cast at 60 pt to keep the join from filling.' },
  { id: 'e', glyph: 'E', series: 'Vesper Grotesk', name: 'Capital E', cat: 'display', size: 48, width: '0.62 em', mould: 'M-09', sorts: 72, tone: 'steel', cast: '2026-11-20', note: 'A short middle arm — the one letter where Vesper refuses symmetry.' },
  { id: 'p', glyph: 'P', series: 'Riven Grotesk', name: 'Capital P', cat: 'display', size: 48, width: '0.63 em', mould: 'M-04', sorts: 64, tone: 'crimson', cast: '2026-11-21', note: 'Cast in the crimson-marked mould so the proof hand knows it is a test sort.' },
  { id: 't', glyph: 'T', series: 'Marram Text', name: 'Capital T', cat: 'display', size: 36, width: '0.66 em', mould: 'M-11', sorts: 88, tone: 'steel', cast: '2026-11-21', note: 'Marram widens as it shrinks; this 36 pt T is nearly the same width as the 24 pt.' },
  { id: 'n', glyph: 'N', series: 'Marram Text', name: 'Capital N', cat: 'text', size: 36, width: '0.72 em', mould: 'M-11', sorts: 112, tone: 'cobalt', cast: '2026-11-24', note: 'The diagonal is 0.4 pt heavier than the stems — it is the only way it holds ink at 24 pt.' },
  { id: 's', glyph: 'S', series: 'Marram Text', name: 'Capital S', cat: 'text', size: 30, width: '0.58 em', mould: 'M-11', sorts: 130, tone: 'steel', cast: '2026-11-24', note: 'Cast with a 0.15 mm shoulder to stop the aperture closing under pressure.' },
  { id: 'k', glyph: 'K', series: 'Vesper Grotesk', name: 'Capital K', cat: 'text', size: 30, width: '0.66 em', mould: 'M-10', sorts: 74, tone: 'steel', cast: '2026-11-25', note: 'Two sorts in the drawer carry a chipped ear; they proof with a small black dot.' },
  { id: 'm', glyph: 'M', series: 'Marram Text', name: 'Capital M', cat: 'text', size: 24, width: '0.86 em', mould: 'M-11', sorts: 96, tone: 'steel', cast: '2026-11-25', note: 'The widest text sort we hold. Set solid, it opens a visible river in the line.' },
  { id: 'o', glyph: 'O', series: 'Riven Grotesk', name: 'Capital O', cat: 'text', size: 24, width: '0.71 em', mould: 'M-10', sorts: 140, tone: 'cobalt', cast: '2026-12-01', note: 'A true circle at 24 pt, and visibly oval at 18 — which is why there is no 18 pt O.' },
  { id: 'g', glyph: 'G', series: 'Vesper Grotesk', name: 'Capital G', cat: 'text', size: 24, width: '0.73 em', mould: 'M-10', sorts: 118, tone: 'steel', cast: '2026-12-01', note: 'The spur is a separate cut on the same matrix, filed by hand in 2019.' },
  { id: 'c', glyph: 'C', series: 'Marram Text', name: 'Capital C', cat: 'text', size: 36, width: '0.64 em', mould: 'M-11', sorts: 102, tone: 'crimson', cast: '2026-12-02', note: 'Kept in the crimson mould because it is the first sort to mushroom at 61 tonnes.' },
  { id: 'amp', glyph: '&', series: 'Marram Text', name: 'Ampersand', cat: 'ornament', size: 72, width: '0.78 em', mould: 'M-11', sorts: 24, tone: 'cobalt', cast: '2026-12-08', note: 'Drawn as an Et-loop. Fourteen pulls out of twenty, then the ear fills and it needs dressing.' },
  { id: 'sect', glyph: '§', series: 'Statute', name: 'Section mark', cat: 'ornament', size: 48, width: '0.44 em', mould: 'M-16', sorts: 36, tone: 'steel', cast: '2026-12-08', note: 'The oldest matrix on the floor — inherited from a Dordrecht printer in 1974.' },
  { id: 'pil', glyph: '¶', series: 'Statute', name: 'Pilcrow', cat: 'ornament', size: 48, width: '0.42 em', mould: 'M-16', sorts: 31, tone: 'crimson', cast: '2026-12-08', note: 'Only two of these are ever in a forme. The rest live in a tobacco tin that smells of ink.' }
];

const PER_PAGE = 6;
const state = { q: '', cat: 'all', min: 24, page: 1, imp: 58 };
let lastFocus = null;
let timer = 0;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

function toneGrad(tone) {
  return tone === 'cobalt' ? 'tpTopB' : tone === 'crimson' ? 'tpTopR' : 'tpTop';
}

function blockSVG(item, big) {
  const g = toneGrad(item.tone);
  const label = `${item.series} ${item.name}, ${item.size} point cast sort`;
  const letterSize = item.glyph === '&' || item.glyph === '§' || item.glyph === '¶' ? 58 : 66;
  return `<svg viewBox="0 4 200 134" role="img" aria-label="${label}">
  <g>
    <polygon points="22,58 100,98 100,128 22,88" fill="url(#tpL)"/>
    <polygon points="100,98 178,58 178,88 100,128" fill="url(#tpR)"/>
    <polygon points="100,16 178,56 100,96 22,56" fill="url(#${g})"/>
    <polyline points="22,56 100,16 178,56" fill="none" stroke="rgba(241,245,249,.55)" stroke-width="1.1"/>
    <polyline points="100,16 100,96" fill="none" stroke="rgba(241,245,249,.13)" stroke-width=".8"/>
    <line x1="22" y1="56" x2="22" y2="88" stroke="rgba(4,6,10,.7)" stroke-width="1"/>
    <line x1="100" y1="96" x2="100" y2="128" stroke="rgba(4,6,10,.6)" stroke-width="1"/>
    <line x1="178" y1="56" x2="178" y2="88" stroke="rgba(4,6,10,.4)" stroke-width="1"/>
    <!-- a single nick and the mould stamp on the shoulder -->
    <rect x="30" y="70" width="4.5" height="2.2" fill="rgba(4,6,10,.6)"/>
    <g font-family="Commit Mono, monospace" font-size="6" letter-spacing=".6" fill="rgba(241,245,249,.5)">
      <text x="44" y="82">${item.mould}</text>
      <text x="44" y="90" fill="rgba(241,245,249,.34)">${item.size} PT</text>
    </g>
    <!-- raised face -->
    <g transform="matrix(.866,.5,-.866,.5,100,55)">
      <text x="1.8" y="2" text-anchor="middle" dominant-baseline="central" font-family="'Commit Mono', monospace" font-weight="700" font-size="${letterSize}" fill="rgba(3,5,9,.85)">${item.glyph}</text>
      <text x="0" y="0" text-anchor="middle" dominant-baseline="central" font-family="'Commit Mono', monospace" font-weight="700" font-size="${letterSize}" fill="#E4ECF7" class="tb-ink">${item.glyph}</text>
    </g>
    ${big ? '<text x="100" y="152" text-anchor="middle" font-family="Commit Mono, monospace" font-size="7.5" letter-spacing="1.4" fill="rgba(241,245,249,.4)">' + item.series.toUpperCase() + ' · ' + item.mould + '</text>' : ''}
  </g>
</svg>`;
}

function matches(item) {
  if (state.cat !== 'all' && item.cat !== state.cat) return false;
  if (item.size < state.min) return false;
  if (state.q) {
    const hay = `${item.glyph} ${item.series} ${item.name} ${item.mould} ${item.size} ${item.cat}`.toLowerCase();
    if (!hay.includes(state.q)) return false;
  }
  return true;
}

function filtered() { return SORTS.filter(matches); }

function renderGrid(list) {
  const grid = $('#caseGrid');
  if (!grid) return;
  grid.setAttribute('aria-busy', 'false');
  if (!list.length) {
    grid.innerHTML = `<div class="empty">
      <svg width="56" height="40" viewBox="0 0 56 40" aria-hidden="true"><rect x="1" y="1" width="54" height="38" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="7" y="7" width="42" height="26" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="3 3"/><path d="M20 20h16M20 26h10" stroke="currentColor" stroke-width="1.2"/></svg>
      <h3>No slugs in that drawer</h3>
      <p>Nothing in the case answers to <span class="mono" style="color:#fff">${escapeHtml(state.q || 'your filters')}</span>. The type may be at the caster, or it may never have been cut.</p>
      <button class="btn btn--ghost btn--sm" type="button" data-clear>Clear the search &amp; filters</button>
    </div>`;
    return;
  }
  grid.innerHTML = list.map((it, i) => `
    <button class="type-block" type="button" data-sort="${it.id}" aria-label="${it.series} ${it.name}, ${it.size} point ${it.cat} sort. Open the specimen sheet.">
      <span class="tb-tag">${it.cat}</span>
      <span class="tb-art">${blockSVG(it)}</span>
      <span class="tb-row"><span class="tb-glyph">${escapeHtml(it.glyph)} <span>${it.mould}</span></span><span class="tb-spec">${it.size} pt</span></span>
      <span class="tb-name">${it.series} ${it.name}</span>
    </button>`).join('');
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderPager(total, pages) {
  const pager = $('[data-pager]');
  const info = $('[data-page-info]');
  if (!pager) return;
  if (info) info.textContent = total ? `Page ${state.page} of ${pages}` : 'Nothing on this page';
  if (!total) { pager.innerHTML = ''; return; }
  let html = `<button type="button" data-page="${state.page - 1}" aria-label="Previous page" ${state.page === 1 ? 'disabled' : ''}>
    <svg width="11" height="9" viewBox="0 0 11 9" aria-hidden="true"><path d="M11 4.5H1M4 .8 1 4.5 4 8.2" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>`;
  for (let p = 1; p <= pages; p++) {
    html += `<button type="button" data-page="${p}" ${p === state.page ? 'aria-current="page"' : ''} aria-label="Page ${p}">${String(p).padStart(2, '0')}</button>`;
  }
  html += `<button type="button" data-page="${state.page + 1}" aria-label="Next page" ${state.page === pages ? 'disabled' : ''}>
    <svg width="11" height="9" viewBox="0 0 11 9" aria-hidden="true"><path d="M0 4.5h10M7 .8l3 3.7L7 8.2" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>`;
  pager.innerHTML = html;
  $$('button[data-page]', pager).forEach(b => b.addEventListener('click', () => {
    const p = Number(b.getAttribute('data-page'));
    if (b.disabled || p < 1 || p > pages) return;
    state.page = p;
    paint();
    const grid = $('#caseGrid');
    if (grid) grid.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }));
}

function paint() {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  if (state.page > pages) state.page = pages;
  const start = (state.page - 1) * PER_PAGE;
  renderGrid(list.slice(start, start + PER_PAGE));
  renderPager(list.length, pages);

  const count = $('[data-result-count]');
  if (count) count.textContent = String(list.length);
  const detail = $('[data-case-detail]');
  if (detail) {
    const body = state.cat === 'all' ? 'all bodies' : state.cat;
    const q = state.q ? ` · “${state.q}”` : '';
    detail.textContent = `${body}${q} · ${state.min} pt and up · impression ${state.imp} %`;
  }
  const grid = $('#caseGrid');
  if (grid) {
    grid.style.setProperty('--imp', String(state.imp / 100));
    grid.querySelectorAll('.type-block').forEach(b => {
      b.style.setProperty('--imp', String(state.imp / 100));
    });
  }
}

function withSkeleton() {
  const grid = $('#caseGrid');
  if (!grid) return;
  clearTimeout(timer);
  grid.setAttribute('aria-busy', 'true');
  grid.innerHTML = Array.from({ length: 6 }).map(() => `
    <div class="skel-card" aria-hidden="true">
      <div class="skel-art"></div>
      <div class="skel-line"></div>
      <div class="skel-line s"></div>
    </div>`).join('');
  const pager = $('[data-pager]');
  if (pager) pager.innerHTML = '';
  const info = $('[data-page-info]');
  if (info) info.textContent = 'Pulling the drawer…';
  timer = setTimeout(paint, window.Riven && window.Riven.reduce.matches ? 60 : 460);
}

/* ---------------- specimen sheet ---------------- */
function openSheet(item, opener) {
  const scrim = $('[data-sheet-scrim]');
  const sheet = $('[data-sheet]');
  if (!scrim || !sheet) return;
  lastFocus = opener || document.activeElement;

  $('[data-sheet-kicker]').textContent = `Sort ${item.mould} · ${item.cat} · ${item.size} pt`;
  $('[data-sheet-title]').textContent = `${item.series} ${item.name}`;
  $('[data-sheet-art]').innerHTML = blockSVG(item, true);
  $('[data-sheet-note]').textContent = item.note;
  $('[data-sheet-specs]').innerHTML = `
    <div><dt>Face</dt><dd>${escapeHtml(item.glyph)}</dd></div>
    <div><dt>Series</dt><dd>${item.series}</dd></div>
    <div><dt>Body</dt><dd>${item.size} pt</dd></div>
    <div><dt>Set width</dt><dd>${item.width}</dd></div>
    <div><dt>Mould</dt><dd>${item.mould}</dd></div>
    <div><dt>In the case</dt><dd>${item.sorts} sorts</dd></div>
    <div><dt>Cast</dt><dd>${item.cast}</dd></div>
    <div><dt>Alloy</dt><dd>Pb 74 · Sb 16 · Sn 10</dd></div>`;

  const add = $('[data-sheet-add]');
  add.disabled = false;
  add.textContent = 'Add to casting list';
  add.onclick = () => {
    add.disabled = true;
    add.textContent = 'On the casting list';
    if (window.Riven) {
      window.Riven.clack(0.6);
      window.Riven.toast('Sort added', `${item.series} ${item.name} · ${item.mould} · ${item.size} pt. The caster will pull from stock on Thursday.`);
    }
  };

  scrim.removeAttribute('inert');
  scrim.setAttribute('aria-hidden', 'false');
  scrim.setAttribute('data-open', 'true');
  document.body.classList.add('is-locked');
  setTimeout(() => {
    const c = $('[data-sheet-close]');
    if (c) c.focus();
  }, 60);
  sheet.scrollTop = 0;
}

function closeSheet() {
  const scrim = $('[data-sheet-scrim]');
  if (!scrim || scrim.getAttribute('data-open') !== 'true') return;
  scrim.setAttribute('data-open', 'false');
  scrim.setAttribute('aria-hidden', 'true');
  scrim.setAttribute('inert', '');
  document.body.classList.remove('is-locked');
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

/* ---------------- wiring ---------------- */
export function initSpecimens() {
  const grid = $('#caseGrid');
  const search = $('#caseSearch');
  const sizeRange = $('#sizeRange');
  const sizeOut = $('#sizeOut');
  const impRange = $('#impRange2');
  const impOut = $('#impOut2');

  // initial counts on the chips
  $$('[data-chip]').forEach(chip => {
    const k = chip.getAttribute('data-chip');
    const n = k === 'all' ? SORTS.length : SORTS.filter(s => s.cat === k).length;
    const el = chip.querySelector('[data-cnt]');
    if (el) el.textContent = String(n);
  });

  $$('[data-chip]').forEach(chip => chip.addEventListener('click', () => {
    state.cat = chip.getAttribute('data-chip');
    state.page = 1;
    $$('[data-chip]').forEach(c => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
    withSkeleton();
  }));

  if (search) {
    let t = 0;
    search.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        state.q = search.value.trim().toLowerCase();
        state.page = 1;
        withSkeleton();
      }, 200);
    });
  }

  if (sizeRange) {
    sizeRange.addEventListener('input', () => {
      state.min = Number(sizeRange.value);
      if (sizeOut) sizeOut.textContent = state.min + ' pt';
      state.page = 1;
      withSkeleton();
    });
  }

  if (impRange) {
    impRange.addEventListener('input', () => {
      state.imp = Number(impRange.value);
      if (impOut) impOut.textContent = state.imp + ' %';
      paint();
    });
  }

  if (grid) {
    grid.addEventListener('click', e => {
      const clear = e.target.closest('[data-clear]');
      if (clear) {
        state.q = '';
        state.cat = 'all';
        state.min = 24;
        state.page = 1;
        if (search) search.value = '';
        if (sizeRange) sizeRange.value = '24';
        if (sizeOut) sizeOut.textContent = '24 pt';
        $$('[data-chip]').forEach(c => c.setAttribute('aria-pressed', c.getAttribute('data-chip') === 'all' ? 'true' : 'false'));
        withSkeleton();
        return;
      }
      const btn = e.target.closest('[data-sort]');
      if (!btn) return;
      const item = SORTS.find(s => s.id === btn.getAttribute('data-sort'));
      if (item) {
        if (window.Riven) window.Riven.clack(0.35);
        openSheet(item, btn);
      }
    });
  }

  const scrim = $('[data-sheet-scrim]');
  if (scrim) {
    scrim.addEventListener('click', e => { if (e.target === scrim) closeSheet(); });
    const closeBtn = $('[data-sheet-close]');
    if (closeBtn) closeBtn.addEventListener('click', closeSheet);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeSheet();
    });
  }

  if (impOut) impOut.textContent = state.imp + ' %';
  paint();
}

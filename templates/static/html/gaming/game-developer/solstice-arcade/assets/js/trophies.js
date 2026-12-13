/* Trophy collection — filters, pagination, skeleton, empty state, modal */
import { TROPHIES, RARITY_LABEL, RARITY_RANK } from './data.js';
import { trophySVG } from './trophy-art.js';
import { $, $$, toast, Sound, reduceMotion, copyText } from './site.js';

const grid = $('[data-grid]');
if (grid) {
  const chips = $$('[data-f]');
  const rSlider = $('#r-slider');
  const hSlider = $('#h-slider');
  const rOut = $('#r-out');
  const hOut = $('#h-out');
  const countEl = $('[data-count]');
  const pageEl = $('[data-page]');
  const pagesEl = $('[data-pages]');
  const pagesWrap = $('[data-pages-wrap]');
  const prev = $('[data-prev]');
  const next = $('[data-next]');
  const status = $('[data-status]');
  const live = $('[data-live]');
  const reset = $('[data-reset]');
  const modal = $('[data-modal]');
  const closeBtn = $('[data-modal-close]');
  const shareBtn = $('[data-m-share]');

  const state = { chip: 'all', rarity: 0, hours: 120, page: 1, per: 6 };
  const R_LABELS = ['All', 'Rare and up', 'Epic and up', 'Mythic only'];
  let renderToken = 0;
  let lastFocus = null;
  let current = null;

  function filtered() {
    return TROPHIES.filter((t) => {
      if (state.chip === 'earned' && !t.earned) return false;
      if (state.chip === 'locked' && t.earned) return false;
      if (state.chip === 'mythic' && t.rarity !== 'mythic') return false;
      if (RARITY_RANK[t.rarity] < state.rarity) return false;
      if (t.hours > state.hours) return false;
      return true;
    });
  }

  function cardHTML(t, i) {
    const n = TROPHIES.indexOf(t) + 1;
    return `<article class="tcard ${t.earned ? '' : 'is-locked'}">
      <div class="tcard-art">${trophySVG(t.kind, t.rarity, 'c' + n, { locked: !t.earned })}</div>
      <div class="tcard-info">
        <div class="tcard-top">
          <span class="tcard-idx">${String(n).padStart(2, '0')} / 18</span>
          <span class="rarity r-${t.rarity}">${RARITY_LABEL[t.rarity]}</span>
        </div>
        <h3>${t.name}</h3>
        <p class="tcard-sub">${t.earned ? t.date : 'Locked · ' + t.progress + '%'}</p>
        <div class="tcard-bar"><i><b style="width:${t.progress}%"></b></i><span>${t.progress}%</span></div>
      </div>
      <button class="tcard-open" type="button" data-open="${TROPHIES.indexOf(t)}" aria-label="Open ${t.name}, ${RARITY_LABEL[t.rarity]}${t.earned ? ', earned' : ', locked'}"></button>
    </article>`;
  }

  function skeletonHTML() {
    return Array.from({ length: 6 }, () => `<div class="skel" aria-hidden="true">
      <div class="skel-shape"></div>
      <div class="skel-line short"></div>
      <div class="skel-line wide"></div>
      <div class="skel-line"></div>
    </div>`).join('');
  }

  function emptyHTML() {
    return `<div class="empty-state">
      <span class="es-mark">NO SLOTS MATCH</span>
      <h3>Nothing on the shelf fits that.</h3>
      <p>The rarity floor and the hours ceiling between them leave no trophy. Try lowering the rarity or raising the hours.</p>
      <button class="btn btn--sm" type="button" data-empty-reset>Clear the filters</button>
    </div>`;
  }

  function pageButtons(pages) {
    pagesWrap.innerHTML = Array.from({ length: Math.min(pages, 9) }, (_, i) =>
      `<button type="button" data-page-btn="${i + 1}" aria-current="${i + 1 === state.page ? 'page' : 'false'}" aria-label="Page ${i + 1}">${String(i + 1).padStart(2, '0')}</button>`
    ).join('');
    pagesWrap.querySelectorAll('button').forEach((b) =>
      b.addEventListener('click', () => { state.page = Number(b.dataset.pageBtn); render(); }));
  }

  function render(opts = {}) {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / state.per));
    state.page = Math.min(state.page, pages);
    countEl.textContent = list.length;
    pageEl.textContent = list.length ? state.page : '—';
    pagesEl.textContent = list.length ? pages : '—';
    countEl.closest('.filter-count').setAttribute('aria-live', 'polite');

    prev.disabled = state.page <= 1 || !list.length;
    next.disabled = state.page >= pages || !list.length;
    if (list.length) {
      pagesWrap.hidden = false;
      pageButtons(pages);
    } else {
      pagesWrap.hidden = true;
      pagesWrap.innerHTML = '';
    }
    pagesWrap.querySelectorAll('button').forEach((b) => {
      b.setAttribute('aria-current', String(Number(b.dataset.pageBtn) === state.page ? 'page' : 'false'));
    });

    const start = (state.page - 1) * state.per;
    const slice = list.slice(start, start + state.per);
    status.textContent = list.length ? `Showing ${start + 1}–${start + slice.length} of ${list.length}` : 'Nothing to show';

    // skeleton pass on filter changes
    if (opts.skeleton && !reduceMotion.matches) {
      grid.setAttribute('aria-busy', 'true');
      grid.innerHTML = skeletonHTML();
      const token = ++renderToken;
      setTimeout(() => {
        if (token !== renderToken) return;
        paint(slice, list);
      }, 380);
      return;
    }
    paint(slice, list);
  }

  function paint(slice, list) {
    grid.removeAttribute('aria-busy');
    if (!list.length) {
      grid.innerHTML = emptyHTML();
      grid.querySelector('[data-empty-reset]').addEventListener('click', clearAll);
      if (live) live.textContent = 'No trophies match the filters.';
      return;
    }
    grid.innerHTML = slice.map(cardHTML).join('');
    grid.querySelectorAll('.tcard-open').forEach((btn) => {
      btn.addEventListener('click', () => openModal(Number(btn.dataset.open)));
    });
    if (live) live.textContent = `${list.length} trophies, page ${state.page} of ${Math.max(1, Math.ceil(list.length / state.per))}`;
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.chip = chip.dataset.f;
      state.page = 1;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      Sound.chime('step');
      render({ skeleton: true });
    });
  });

  rSlider.addEventListener('input', () => {
    state.rarity = Number(rSlider.value);
    rOut.textContent = R_LABELS[state.rarity];
    state.page = 1;
    render({ skeleton: true });
  });
  hSlider.addEventListener('input', () => {
    state.hours = Number(hSlider.value);
    hOut.textContent = state.hours + ' hrs';
    state.page = 1;
    render({ skeleton: true });
  });

  prev.addEventListener('click', () => { state.page -= 1; render(); });
  next.addEventListener('click', () => { state.page += 1; render(); });

  function clearAll() {
    state.chip = 'all';
    state.rarity = 0;
    state.hours = 120;
    state.page = 1;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.f === 'all')));
    rSlider.value = '0';
    hSlider.value = '120';
    rOut.textContent = 'All';
    hOut.textContent = '120 hrs';
    Sound.chime('step');
    render({ skeleton: true });
  }
  reset.addEventListener('click', clearAll);

  /* ---------- modal ---------- */
  const mArt = $('[data-m-art]');
  const mName = $('[data-m-name]');
  const mDesc = $('[data-m-desc]');
  const mRarity = $('[data-m-rarity]');
  const mIdx = $('[data-m-idx]');
  const mStatus = $('[data-m-status]');
  const mDate = $('[data-m-date]');
  const mHours = $('[data-m-hours]');
  const mPct = $('[data-m-pct]');
  const mBar = $('[data-m-bar]');
  const mProg = $('[data-m-prog]');

  function openModal(i) {
    const t = TROPHIES[i];
    current = t;
    mArt.innerHTML = trophySVG(t.kind, t.rarity, 'm' + i, { locked: !t.earned });
    mName.textContent = t.name;
    mDesc.textContent = t.desc;
    mRarity.className = 'rarity r-' + t.rarity;
    mRarity.textContent = RARITY_LABEL[t.rarity];
    mIdx.textContent = String(i + 1).padStart(2, '0') + ' / 18';
    mStatus.textContent = t.earned ? 'Earned' : 'In progress';
    mDate.textContent = t.earned ? t.date : 'Not yet';
    mHours.textContent = t.hours + ' hrs';
    mPct.textContent = t.progress + '%';
    mBar.style.width = t.progress + '%';
    mProg.style.display = t.earned ? 'none' : 'block';
    lastFocus = document.activeElement;
    modal.dataset.open = 'true';
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
    Sound.chime(t.earned ? 'pick' : 'step');
  }

  function closeModal() {
    modal.dataset.open = 'false';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus?.focus?.();
  }

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (modal.dataset.open !== 'true') return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
    if (e.key === 'Tab') {
      const f = $$('button, a[href]', modal).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  shareBtn.addEventListener('click', async () => {
    if (!current) return;
    const text = `Solstice Arcade 2026 — ${current.name} (${RARITY_LABEL[current.rarity]}). ${current.earned ? 'Earned ' + current.date : 'Locked at ' + current.progress + '%'}. ${current.hours} hours in.`;
    try {
      await copyText(text);
      toast('Trophy card copied', current.name + ' · ready to paste', 'info', 3600);
    } catch {
      toast('Copy blocked', 'Select the trophy name and copy it by hand.', 'info', 3600);
    }
  });

  render();
}

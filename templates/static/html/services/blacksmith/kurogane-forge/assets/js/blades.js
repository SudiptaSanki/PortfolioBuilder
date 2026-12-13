/* Kurogane Forge — the bench: filters, sliders, paging, dialog */

import './site.js';
import { bladeSVG } from './blade-art.js';

const TYPE_LABEL = {
  gyuto: 'Gyuto', santoku: 'Santoku', nakiri: 'Nakiri', sujihiki: 'Sujihiki',
  petty: 'Petty', honesuki: 'Honesuki', chuka: 'Chūka'
};
const TYPE_JP = {
  gyuto: '牛刀', santoku: '三徳', nakiri: '菜切', sujihiki: '筋引',
  petty: 'ペティ', honesuki: '骨スキ', chuka: '中華'
};

const BLADES = [
  { id: 'kaze', name: 'Kaze', jp: '風', type: 'gyuto', length: 210, hrc: 65, layers: 68, steel: 'Aogami Super', price: 58000, note: 'Tall enough for a cabbage, thin enough behind the edge for shallots. Quenched hard in 58 °C oil, so it rewards a light hand and punishes a bone.' },
  { id: 'sumi', name: 'Sumi', jp: '墨', type: 'santoku', length: 180, hrc: 62, layers: 96, steel: 'Shirogami #2', price: 42000, note: 'The house santoku: a soft spine, a hard edge and a belly that will take a rocking cut. The most-replaced knife on the bench, and the one we recommend first.' },
  { id: 'tsuru', name: 'Tsuru', jp: '鶴', type: 'nakiri', length: 165, hrc: 64, layers: 132, steel: 'Aogami #2', price: 46000, note: 'A flat, thin rectangle for vegetables. The spine is left at 2.4 mm so it does not wedge in a carrot; the edge is straight to the heel for push cuts.' },
  { id: 'kage', name: 'Kage', jp: '影', type: 'sujihiki', length: 270, hrc: 65, layers: 196, steel: 'Aogami Super', price: 74000, note: 'A slicer for fish and large roasts. 196 layers, drawn long, with a needle tip that finds the seam of a loin without tearing it.' },
  { id: 'hana', name: 'Hana', jp: '花', type: 'petty', length: 150, hrc: 61, layers: 68, steel: 'Ginsan', price: 29000, note: 'Stainless ginsan for the jobs between knives — herbs, garlic, a lemon at the pass. Tempered softer on purpose so it survives a sink.' },
  { id: 'tsuchi', name: 'Tsuchi', jp: '土', type: 'honesuki', length: 150, hrc: 63, layers: 84, steel: 'Shirogami #2', price: 36000, note: 'A triangular boning knife with a 20° edge. Thick at the spine, stiff at the tip, made to travel around a joint rather than through it.' },
  { id: 'umi', name: 'Umi', jp: '海', type: 'gyuto', length: 240, hrc: 64, layers: 148, steel: 'Aogami #2', price: 66000, note: 'The long gyuto for a line cook with a big board. 240 mm, a gentle belly and a spine that tapers late so the tip stays honest.' },
  { id: 'hotaru', name: 'Hotaru', jp: '蛍', type: 'santoku', length: 170, hrc: 61, layers: 72, steel: 'Ginsan', price: 38000, note: 'A smaller santoku in stainless, for a home kitchen and a small board. Same profile as the Sumi, eight fewer layers and a softer temper.' },
  { id: 'ishikari', name: 'Ishikari', jp: '石狩', type: 'sujihiki', length: 300, hrc: 64, layers: 120, steel: 'Shirogami #1', price: 88000, note: 'Three hundred millimetres of white paper steel for a whole salmon. It is a two-hand knife; the handle is longer than standard to say so.' },
  { id: 'kumo', name: 'Kumo', jp: '雲', type: 'nakiri', length: 180, hrc: 65, layers: 176, steel: 'Aogami Super', price: 52000, note: 'The heavy nakiri. 176 layers, a tall blade and enough mass to fall through a squash without a second pass.' },
  { id: 'tsuki', name: 'Tsuki', jp: '月', type: 'petty', length: 135, hrc: 63, layers: 110, steel: 'Aogami #2', price: 31000, note: 'A 135 mm petty that lives in a hand. Carbon core, stainless cladding, and a handle sized for a smaller grip.' },
  { id: 'kawa', name: 'Kawa', jp: '川', type: 'gyuto', length: 180, hrc: 61, layers: 64, steel: 'Ginsan', price: 44000, note: 'A short gyuto for a narrow counter. Stainless throughout, tempered at 61 so it can be left wet for a minute while you plate.' },
  { id: 'mori', name: 'Mori', jp: '森', type: 'chuka', length: 210, hrc: 63, layers: 104, steel: 'Aogami #2', price: 54000, note: 'A chūka bochō with a thin, tall blade for scooping as much as cutting. The spine is rounded by hand so it can be used as a bench scraper.' },
  { id: 'tora', name: 'Tora', jp: '虎', type: 'honesuki', length: 180, hrc: 65, layers: 190, steel: 'Aogami Super', price: 49000, note: 'A long honesuki in the hardest steel we run. For poultry in volume; the tip is reinforced and the edge is deliberately obtuse.' },
  { id: 'ame', name: 'Ame', jp: '雨', type: 'santoku', length: 190, hrc: 64, layers: 128, steel: 'Shirogami #1', price: 47000, note: 'A wide santoku in white paper #1, the cleanest steel to sharpen in the shop. It will take a patina in a week and look better for it.' },
  { id: 'kiri', name: 'Kiri', jp: '霧', type: 'gyuto', length: 225, hrc: 64, layers: 156, steel: 'Aogami #2', price: 63000, note: 'Between the 210 and the 240: a 225 mm gyuto for cooks who work a small pass and still want reach. One of two on the bench.' },
  { id: 'hoshi', name: 'Hoshi', jp: '星', type: 'petty', length: 120, hrc: 60, layers: 56, steel: 'Ginsan', price: 26000, note: 'The smallest knife we make. A 120 mm stainless petty for bar prep and pastry; tempered at 60 so it can be abused all service.' },
  { id: 'oni', name: 'Oni', jp: '鬼', type: 'chuka', length: 220, hrc: 63, layers: 104, steel: 'Aogami #2', price: 54000, note: 'A heavier chūka bochō with a flat edge and a squared tip. Built for a wok station, where the knife is also the spatula.' }
];

const state = { type: 'all', len: [120, 300], hrc: [60, 65], page: 1, per: 6 };

const list = document.querySelector('[data-list]');
const pager = document.querySelector('[data-pager]');
const pagesEl = document.querySelector('[data-pages]');
const pageInfo = document.querySelector('[data-page-info]');
const countEl = document.querySelector('[data-count]');
const chips = Array.from(document.querySelectorAll('.chip'));
const ranges = {
  length: document.querySelector('[data-range="length"]'),
  hrc: document.querySelector('[data-range="hrc"]')
};

let lastFocus = null;
let modal = document.querySelector('[data-modal]');

/* chip counts from the data, so they can never drift */
chips.forEach((chip) => {
  const t = chip.dataset.type;
  const n = t === 'all' ? BLADES.length : BLADES.filter((b) => b.type === t).length;
  const span = chip.querySelector('span');
  if (span) span.textContent = String(n);
});

function matches(b) {
  if (state.type !== 'all' && b.type !== state.type) return false;
  if (b.length < state.len[0] || b.length > state.len[1]) return false;
  if (b.hrc < state.hrc[0] || b.hrc > state.hrc[1]) return false;
  return true;
}

function results() {
  return BLADES.filter(matches);
}

function money(n) {
  return `¥${n.toLocaleString('en-US')}`;
}

function skeleton() {
  const items = Array.from({ length: 6 }, () => `
    <li class="skeleton sk-card" aria-hidden="true">
      <div class="skeleton sk-art"></div>
      <div class="skeleton sk-line" style="width:34%"></div>
      <div class="skeleton sk-line" style="width:58%"></div>
      <div class="skeleton sk-line" style="width:42%"></div>
    </li>`).join('');
  list.innerHTML = items;
  list.setAttribute('aria-busy', 'true');
  pager.hidden = true;
}

function card(b, i) {
  return `
    <li>
      <button class="blade-card" type="button" data-blade="${b.id}" aria-haspopup="dialog" aria-label="${b.name}, ${TYPE_LABEL[b.type]} ${b.length} millimetres, ${b.hrc} HRC — open details">
        <div class="blade-card__art">${bladeSVG({ type: b.type, id: `${b.id}-${i}`, halftone: true })}</div>
        <span class="blade-card__open" aria-hidden="true">
          <svg viewBox="0 0 14 14" width="12" height="12" fill="none"><path d="M1 13L13 1M13 1H5M13 1v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
        </span>
        <span class="blade-card__body">
          <span class="blade-card__type">${TYPE_LABEL[b.type]} — ${b.length} mm</span>
          <span class="blade-card__name">${b.name}</span>
          <span class="blade-card__meta">${b.steel}<i></i>${b.hrc} HRC<i></i>${b.layers} layers</span>
          <span class="blade-card__price">${money(b.price)}</span>
        </span>
      </button>
    </li>`;
}

function empty() {
  return `
    <li class="empty">
      <p class="eyebrow">Nothing in that window</p>
      <h2>No blade on the bench fits those numbers.</h2>
      <p>Every blade is 120–300 mm and 60–65 HRC. Widen one of the sliders, or clear the form filter, and the rack fills again.</p>
      <button class="btn" type="button" data-reset>Reset the filters</button>
    </li>`;
}

function render({ animate = false } = {}) {
  const all = results();
  const totalPages = Math.max(1, Math.ceil(all.length / state.per));
  if (state.page > totalPages) state.page = totalPages;
  const start = (state.page - 1) * state.per;
  const slice = all.slice(start, start + state.per);

  list.setAttribute('aria-busy', 'false');
  list.innerHTML = all.length ? slice.map(card).join('') : empty();

  if (all.length) {
    const first = start + 1;
    const last = Math.min(start + state.per, all.length);
    countEl.textContent = `Showing ${first}–${last} of ${all.length}`;
    pager.hidden = all.length <= state.per;
    pageInfo.textContent = `${all.length} blades · page ${state.page} of ${totalPages}`;
    pagesEl.innerHTML = [
      `<button class="pager__btn" type="button" data-prev ${state.page === 1 ? 'disabled' : ''} aria-label="Previous page">
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M9 2L4 7l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>Prev</button>`,
      Array.from({ length: totalPages }, (_, i) => {
        const p = i + 1;
        return `<button class="pager__btn" type="button" data-page-to="${p}" ${p === state.page ? 'aria-current="page"' : ''} aria-label="Page ${p}">${p}</button>`;
      }).join(''),
      `<button class="pager__btn" type="button" data-next ${state.page === totalPages ? 'disabled' : ''} aria-label="Next page">Next
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M5 2l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>`
    ].join('');
  } else {
    countEl.textContent = 'No matches';
    pager.hidden = true;
  }

  if (animate) {
    Array.from(list.children).forEach((el, i) => {
      el.animate(
        [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
        { duration: 420, delay: i * 45, easing: 'cubic-bezier(0.22,0.61,0.36,1)', fill: 'backwards' }
      );
    });
  }
}

/* ---------- sliders ---------- */

function setupRange(key, fmt, sustain) {
  const root = ranges[key];
  const lo = root.querySelector('[data-lo]');
  const hi = root.querySelector('[data-hi]');
  const val = root.querySelector('[data-range-val]');
  const min = Number(lo.min);
  const max = Number(lo.max);

  const paint = () => {
    const a = ((Number(lo.value) - min) / (max - min)) * 100;
    const b = ((Number(hi.value) - min) / (max - min)) * 100;
    root.style.setProperty('--a', `${a}%`);
    root.style.setProperty('--b', `${b}%`);
    val.textContent = fmt(Number(lo.value), Number(hi.value));
    lo.setAttribute('aria-valuetext', fmt(Number(lo.value), Number(hi.value)));
    hi.setAttribute('aria-valuetext', fmt(Number(lo.value), Number(hi.value)));
  };

  const read = () => {
    let a = Number(lo.value);
    let b = Number(hi.value);
    if (a > b) { [a, b] = [b, a]; lo.value = String(a); hi.value = String(b); }
    state[key] = [a, b];
    state.page = 1;
    paint();
    render();
  };

  lo.addEventListener('input', read);
  hi.addEventListener('input', read);
  paint();
  void sustain;
}

setupRange('length', (a, b) => `${a} – ${b} mm`);
setupRange('hrc', (a, b) => `${a} – ${b} HRC`);

/* ---------- chips, reset, paging ---------- */

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
    state.type = chip.dataset.type;
    state.page = 1;
    skeleton();
    setTimeout(() => render({ animate: true }), 260);
  });
});

document.addEventListener('click', (e) => {
  const reset = e.target.closest('[data-reset]');
  if (reset) {
    chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.type === 'all' ? 'true' : 'false'));
    state.type = 'all';
    state.page = 1;
    Object.entries(ranges).forEach(([key, root]) => {
      const lo = root.querySelector('[data-lo]');
      const hi = root.querySelector('[data-hi]');
      lo.value = lo.min;
      hi.value = hi.max;
      lo.dispatchEvent(new Event('input'));
    });
    render({ animate: true });
    return;
  }

  const pageBtn = e.target.closest('[data-page-to]');
  if (pageBtn) {
    state.page = Number(pageBtn.dataset.pageTo);
    render({ animate: true });
    list.scrollIntoView({ block: 'start', behavior: 'smooth' });
    return;
  }
  if (e.target.closest('[data-prev]')) {
    state.page = Math.max(1, state.page - 1);
    render({ animate: true });
    list.scrollIntoView({ block: 'start', behavior: 'smooth' });
    return;
  }
  if (e.target.closest('[data-next]')) {
    const total = Math.max(1, Math.ceil(results().length / state.per));
    state.page = Math.min(total, state.page + 1);
    render({ animate: true });
    list.scrollIntoView({ block: 'start', behavior: 'smooth' });
    return;
  }

  const opener = e.target.closest('[data-blade]');
  if (opener) openModal(opener.dataset.blade, opener);
});

/* ---------- dialog ---------- */

const panel = modal.querySelector('.modal__panel');
const modalArt = modal.querySelector('[data-modal-art]');
const modalType = modal.querySelector('[data-modal-type]');
const modalName = modal.querySelector('[data-modal-name]');
const modalJp = modal.querySelector('[data-modal-jp]');
const modalSpecs = modal.querySelector('[data-modal-specs]');
const modalNote = modal.querySelector('[data-modal-note]');
const modalCta = modal.querySelector('[data-modal-cta]');

function openModal(id, opener) {
  const b = BLADES.find((x) => x.id === id);
  if (!b) return;
  lastFocus = opener || document.activeElement;

  modalArt.innerHTML = bladeSVG({ type: b.type, id: `m-${b.id}`, halftone: false, label: `${b.name}, ${TYPE_LABEL[b.type]}` });
  modalType.textContent = `${TYPE_LABEL[b.type]} · ${b.length} mm · one of one`;
  modalName.textContent = b.name;
  modalJp.textContent = `${b.jp} — ${TYPE_JP[b.type]}`;
  modalSpecs.innerHTML = [
    ['Steel', b.steel],
    ['Lamination', `${b.layers} layers`],
    ['Edge hardness', `${b.hrc} HRC`],
    ['Blade length', `${b.length} mm`],
    ['Grind', b.type === 'honesuki' ? '20° per side' : '15° per side'],
    ['Handle', 'Octagonal bog oak'],
    ['Price', money(b.price)]
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  modalNote.textContent = b.note;
  modalCta.href = `commission.html?form=${b.type}`;

  modal.hidden = false;
  document.body.classList.add('is-locked');
  requestAnimationFrame(() => {
    modal.dataset.in = 'true';
    modal.querySelector('[data-modal-close]').focus();
  });
}

function closeModal() {
  modal.dataset.in = 'false';
  document.body.classList.remove('is-locked');
  setTimeout(() => {
    modal.hidden = true;
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }, 240);
}

modal.querySelector('[data-modal-close]').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

addEventListener('keydown', (e) => {
  if (modal.hidden) return;
  if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
  if (e.key === 'Tab') {
    const f = Array.from(panel.querySelectorAll('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'))
      .filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ---------- boot with a skeleton, as a real rack would ---------- */

skeleton();
setTimeout(() => render({ animate: true }), 520);

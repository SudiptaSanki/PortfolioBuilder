/* Solara Optics — the line.
   Engraved barrel faces drawn from data, foil tilt, 3D flip cards with a
   managed accessibility state, and the three-filter catalogue. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const cards = Array.from(document.querySelectorAll('[data-card]'));

/* ------------------------------------------------- engraved barrel faces */
/* A side elevation of the barrel, drawn to length: the longer the focal, the
   longer the tube. Engraving, focus scale, aperture ring and a brass mount. */
const barrelSvg = (index, focal, stopLabel, series, mount, kind) => {
  const f = Number(focal) || 50;
  const len = kind === 'zoom' ? 232 : Math.min(258, 146 + f * 0.74);
  const x0 = 24;
  const x1 = x0 + len;
  const top = 38;
  const hgt = 62;
  const cy = top + hgt / 2;
  const focusX = x0 + len * 0.52;
  const irX = x0 + len * 0.78;
  const label = kind === 'zoom' ? focal : String(focal);
  const numSize = label.length > 2 ? 22 : 30;

  const knurl = [];
  for (let i = 0; i < 14; i += 1) {
    const x = focusX + 5 + i * 2.3;
    knurl.push(`<line x1="${x.toFixed(1)}" y1="${top + 4}" x2="${x.toFixed(1)}" y2="${top + hgt - 4}" stroke="#F1F5F9" stroke-width="1.1" opacity=".09"/>`);
  }
  const focusMarks = [];
  const marks = kind === 'zoom' ? ['24', '35', '50', '75'] : ['∞', '3', '1.5', '1', '0.7'];
  marks.forEach((m, i) => {
    const x = focusX + 4 + (i / (marks.length - 1)) * 28;
    focusMarks.push(`<line x1="${x.toFixed(1)}" y1="${top + hgt - 15}" x2="${x.toFixed(1)}" y2="${top + hgt - 8}" stroke="#F1F5F9" stroke-width="1" opacity=".45"/>`);
    focusMarks.push(`<text x="${x.toFixed(1)}" y="${top + hgt - 18}" text-anchor="middle" fill="#C7D2DF" opacity=".72" font-family="IBM Plex Mono, monospace" font-size="5.6">${m}</text>`);
  });
  const stopMarks = [];
  const stops = ['4', '8', '16'];
  stops.forEach((m, i) => {
    const x = irX + 5.5 + i * 5.4;
    stopMarks.push(`<text x="${x.toFixed(1)}" y="${cy + 12}" text-anchor="middle" fill="#C7D2DF" opacity=".6" font-family="IBM Plex Mono, monospace" font-size="5.2">${m}</text>`);
  });

  return `<svg viewBox="0 22 ${(x1 + 24).toFixed(0)} 100" role="presentation">
    <defs>
      <linearGradient id="body-${index}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#243040"/>
        <stop offset=".28" stop-color="#121C28"/>
        <stop offset=".78" stop-color="#0A1119"/>
        <stop offset="1" stop-color="#060B11"/>
      </linearGradient>
      <linearGradient id="glass-${index}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2A6E85"/>
        <stop offset=".5" stop-color="#0B2634"/>
        <stop offset="1" stop-color="#04090E"/>
      </linearGradient>
      <linearGradient id="brass-${index}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#C9A25E"/>
        <stop offset=".35" stop-color="#8A6B3A"/>
        <stop offset=".62" stop-color="#E0BA79"/>
        <stop offset="1" stop-color="#5E4726"/>
      </linearGradient>
      <linearGradient id="shadow-${index}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="rgba(0,0,0,0)"/>
        <stop offset=".5" stop-color="rgba(0,0,0,.55)"/>
        <stop offset="1" stop-color="rgba(0,0,0,0)"/>
      </linearGradient>
    </defs>

    <rect x="${x0 + 6}" y="${top + hgt + 12}" width="${len}" height="6" fill="url(#shadow-${index})" opacity=".8"/>

    <rect x="${x0}" y="${top}" width="${len}" height="${hgt}" rx="5" fill="url(#body-${index})" stroke="#2B3949" stroke-width=".8"/>
    <rect x="${x0}" y="${top + 2}" width="${len}" height="9" rx="4" fill="#F1F5F9" opacity=".07"/>
    <rect x="${x0}" y="${top + hgt - 8}" width="${len}" height="6" fill="#04080E" opacity=".45"/>

    <rect x="${x0}" y="${top - 2}" width="15" height="${hgt + 4}" rx="4" fill="#0A121B" stroke="#2B3949" stroke-width=".7"/>
    <ellipse cx="${x0 + 1}" cy="${cy}" rx="6" ry="${hgt / 2 - 3}" fill="url(#glass-${index})" stroke="#22D3EE" stroke-width=".8" opacity=".95"/>

    <rect x="${focusX}" y="${top - 1}" width="40" height="${hgt + 2}" rx="3" fill="#0B141E" stroke="#2B3949" stroke-width=".7"/>
    ${knurl.join('')}
    ${focusMarks.join('')}

    <rect x="${irX}" y="${top}" width="22" height="${hgt}" fill="#0A1119" stroke="#2B3949" stroke-width=".7"/>
    ${stopMarks.join('')}

    <rect x="${x1}" y="${top + 1}" width="15" height="${hgt - 2}" rx="3" fill="url(#brass-${index})" opacity=".92"/>
    <line x1="${x1 + 4}" y1="${top + 8}" x2="${x1 + 4}" y2="${top + hgt - 8}" stroke="#3A2C15" stroke-width=".7" opacity=".7"/>
    <circle cx="${x1 + 10}" cy="${top + 12}" r="1.4" fill="#4A3718" opacity=".8"/>
    <circle cx="${x1 + 10}" cy="${top + hgt - 12}" r="1.4" fill="#4A3718" opacity=".8"/>

    <text x="${x0 + 20}" y="${cy - 14}" fill="#DCE5F0" opacity=".72" font-family="IBM Plex Mono, monospace" font-size="5.2" letter-spacing="2">SOLARA</text>
    <text x="${x0 + 20}" y="${cy + 8}" fill="#F1F5F9" font-family="Saira Condensed, Arial Narrow, sans-serif" font-weight="700" font-size="${numSize}" letter-spacing=".4">${label}<tspan font-family="IBM Plex Mono, monospace" font-size="7" letter-spacing=".8" dx="1.5">mm</tspan></text>
    <text x="${x0 + 20}" y="${cy + 22}" fill="#F59E0B" font-family="IBM Plex Mono, monospace" font-size="6.2" letter-spacing="1.8" opacity=".9">${stopLabel}</text>
  </svg>`;
};

cards.forEach((card, i) => {
  const holder = card.querySelector('[data-face]');
  if (!holder) return;
  const name = card.querySelector('.lens-name small');
  const stopLabel = name ? name.textContent.split('·')[0].trim() : 'T1.4';
  const code = card.querySelector('.lens-code');
  const series = code ? code.textContent.replace('·', '').replace(/\s+/g, ' ').trim() : 'SOLARA';
  const mountEl = card.querySelector('.lens-mount');
  const mount = mountEl ? mountEl.textContent.trim() : 'PL';
  const kind = card.dataset.series === 'z7' ? 'zoom' : 'prime';
  holder.innerHTML = barrelSvg(i, holder.dataset.focal, stopLabel, series, mount, kind);
  card.style.setProperty('--hue0', (['s1'].includes(card.dataset.series) ? -18 : card.dataset.series === 'a2' ? 26 : 8) + 'deg');
});

/* --------------------------------------------------------------- flip cards */
const setFlipped = (card, on) => {
  const front = card.querySelector('[data-front]');
  const back = card.querySelector('[data-back]');
  card.classList.toggle('is-flipped', on);
  front.toggleAttribute('inert', on);
  back.toggleAttribute('inert', !on);
  front.setAttribute('aria-hidden', String(on));
  back.setAttribute('aria-hidden', String(!on));
  card.querySelectorAll('[data-flip]').forEach((btn) => {
    btn.setAttribute('aria-expanded', String(on));
  });
};

cards.forEach((card) => {
  const front = card.querySelector('[data-front]');
  const back = card.querySelector('[data-back]');
  front.setAttribute('aria-hidden', 'false');
  back.setAttribute('aria-hidden', 'true');
  back.setAttribute('inert', '');

  card.addEventListener('click', (event) => {
    if (event.target.closest('[data-flip]')) return;
    if (event.target.closest('a')) return;
    /* a tap on the front turns the card over; on the back, only the button
       turns it, so reading the spec sheet never closes it by accident */
    if (card.classList.contains('is-flipped')) return;
    setFlipped(card, true);
    const b = back.querySelector('[data-flip]');
    if (b) b.focus({ preventScroll: true });
  });

  card.querySelectorAll('[data-flip]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      const on = !card.classList.contains('is-flipped');
      setFlipped(card, on);
      const target = on ? back : front;
      const next = target.querySelector('[data-flip]');
      if (next) next.focus({ preventScroll: true });
    });
  });

  /* foil tilt: the film shifts hue and the specular lobe follows the pointer */
  if (!reduce.matches) {
    let frame = 0;
    let mx = 50;
    let my = 40;
    const paint = () => {
      card.style.setProperty('--mx', mx + '%');
      card.style.setProperty('--my', my + '%');
      card.style.setProperty('--hue', ((mx - 50) * 1.6).toFixed(1) + 'deg');
      card.style.setProperty('--rx', ((my - 50) * -0.12).toFixed(2) + 'deg');
      card.style.setProperty('--ry', ((mx - 50) * 0.16).toFixed(2) + 'deg');
      frame = 0;
    };
    card.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      mx = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
      my = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
      if (!frame) frame = window.requestAnimationFrame(paint);
    });
    card.addEventListener('pointerleave', () => {
      mx = 50;
      my = 40;
      if (!frame) frame = window.requestAnimationFrame(paint);
    });
  }
});

/* ---------------------------------------------------------------- filtering */
const grid = document.querySelector('[data-grid]');
const empty = document.querySelector('[data-empty]');
const countEl = document.querySelector('[data-count]');
const liveEl = document.querySelector('[data-live]');
const searchEl = document.querySelector('[data-search]');
const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
const state = { series: 'all', format: 'all', mount: 'all', q: '' };

const apply = () => {
  const q = state.q.trim().toLowerCase();
  let shown = 0;
  cards.forEach((card) => {
    const match =
      (state.series === 'all' || card.dataset.series === state.series) &&
      (state.format === 'all' || card.dataset.format === state.format) &&
      (state.mount === 'all' || card.dataset.mount === state.mount) &&
      (!q || card.dataset.query.includes(q));
    card.hidden = !match;
    if (match) shown += 1;
  });
  if (countEl) countEl.textContent = shown + ' of ' + cards.length;
  if (empty) empty.hidden = shown !== 0;
  if (grid) grid.hidden = shown === 0;
  if (liveEl) liveEl.textContent = shown + (shown === 1 ? ' lens shown' : ' lenses shown');
};

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const group = btn.dataset.filter;
    state[group] = btn.dataset.value;
    filterButtons
      .filter((b) => b.dataset.filter === group)
      .forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    apply();
  });
});

if (searchEl) {
  searchEl.addEventListener('input', () => {
    state.q = searchEl.value;
    apply();
  });
}

document.querySelectorAll('[data-reset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.series = 'all';
    state.format = 'all';
    state.mount = 'all';
    state.q = '';
    if (searchEl) searchEl.value = '';
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === 'all')));
    apply();
  });
});

/* deep links: #s1 / #a2 / #z7 from the home page and the footer */
const applyHash = () => {
  const key = (window.location.hash || '').replace('#', '').toLowerCase();
  if (!['s1', 'a2', 'z7'].includes(key)) return;
  state.series = key;
  filterButtons.forEach((b) => {
    if (b.dataset.filter === 'series') b.setAttribute('aria-pressed', String(b.dataset.value === key));
  });
  apply();
};
applyHash();
window.addEventListener('hashchange', applyHash);
apply();

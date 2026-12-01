/* Kairo & Vale — home interactions */
(() => {
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- scroll-lit manifesto ---------- */

const manifesto = $('.manifesto');
const mText = $('.manifesto-text');

if (manifesto && mText) {
  const raw = mText.textContent.replace(/\s+/g, ' ').trim();
  const chars = [];

  const frag = document.createDocumentFragment();
  raw.split(' ').forEach((word, wi, arr) => {
    const wordEl = document.createElement('span');
    wordEl.style.whiteSpace = 'nowrap';
    Array.from(word).forEach((ch) => {
      const span = document.createElement('span');
      span.className = 'ch';
      span.textContent = ch;
      wordEl.appendChild(span);
      chars.push(span);
    });
    frag.appendChild(wordEl);
    if (wi < arr.length - 1) frag.appendChild(document.createTextNode(' '));
  });

  mText.textContent = '';
  mText.appendChild(frag);
  mText.setAttribute('aria-label', raw);

  const bar = $('.manifesto-foot .bar i', manifesto);
  let lastLit = -1;

  const paint = () => {
    const rect = mText.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.86;
    const end = vh * 0.24;
    const total = rect.height + (start - end);
    const travelled = start - rect.top;
    let p = travelled / Math.max(1, total);
    p = Math.max(0, Math.min(1, p));
    const lit = Math.round(p * (chars.length + 8));
    if (lit !== lastLit) {
      chars.forEach((el, i) => el.classList.toggle('lit', i < lit));
      lastLit = lit;
      if (bar) bar.style.setProperty('--p', p.toFixed(3));
    }
  };

  paint();
  let raf = null;
  const schedule = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = null;
      paint();
    });
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  if (reduceMotion) {
    chars.forEach((el) => el.classList.add('lit'));
    if (bar) bar.style.setProperty('--p', 1);
  }
}

/* ---------- showcase parallax ---------- */

const arts = $$('.showcase-art .art');
if (arts.length && !reduceMotion) {
  let raf = null;
  const paint = () => {
    raf = null;
    const vh = window.innerHeight;
    arts.forEach((art) => {
      const rect = art.parentElement.getBoundingClientRect();
      const centre = rect.top + rect.height / 2;
      const off = (centre - vh / 2) / vh;
      art.style.transform = `translate3d(0, ${(-off * 34).toFixed(2)}px, 0)`;
    });
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(paint);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  paint();
}

/* ---------- testimonials ---------- */

const testiRoot = $('.testi');
const testiDataEl = document.getElementById('testiData');

function initials(name) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

if (testiRoot && testiDataEl) {
  let items = [];
  try {
    items = JSON.parse(testiDataEl.textContent);
  } catch (e) {
    items = [];
  }

  const tabs = $$('.testi-tab', testiRoot);
  const quoteEl = $('.testi-quote', testiRoot);
  const personEl = $('.testi-person', testiRoot);
  const whoEl = $('.testi-who', testiRoot);
  const avatarEl = $('.testi-avatar', testiRoot);
  const projEl = $('.testi-proj', testiRoot);
  const yearEl = $('[data-testi-year]', testiRoot);
  const indexEl = $('[data-testi-index]', testiRoot);
  const scopeEl = $('[data-testi-scope]', testiRoot);
  const panel = $('.testi-panel', testiRoot);

  const render = (i) => {
    const item = items[i];
    if (!item) return;
    if (!quoteEl || !whoEl || !avatarEl) return;
    quoteEl.classList.add('is-swapping');
    if (personEl) personEl.classList.add('is-swapping');
    setTimeout(() => {
      quoteEl.innerHTML = `“${item.quote}”`;
      whoEl.innerHTML = `<b>${item.name}</b><span>${item.role}</span>`;
      avatarEl.textContent = initials(item.name);
      if (projEl) {
        projEl.textContent = item.project;
        projEl.setAttribute('href', `work.html?open=${item.slug}`);
      }
      if (yearEl) yearEl.textContent = item.year;
      if (scopeEl) scopeEl.textContent = item.scope || '';
      if (indexEl) indexEl.textContent = `0${i + 1} / 0${items.length}`;
      if (panel && tabs[i]) panel.setAttribute('aria-labelledby', tabs[i].id);
      quoteEl.classList.remove('is-swapping');
      if (personEl) personEl.classList.remove('is-swapping');
    }, 260);
  };

  const select = (i) => {
    tabs.forEach((t, ti) => {
      const on = ti === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    render(i);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowRight' && e.key !== 'ArrowUp' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
      const next = (i + dir + tabs.length) % tabs.length;
      select(next);
      tabs[next].focus();
    });
  });

  select(0);
}

/* ---------- concept cards fan ---------- */

const stage = $('.concept-stage');
if (stage) {
  const cards = $$('.concept-card', stage);
  const isMobile = () => window.matchMedia('(max-width: 620px)').matches;
  let raf = null;

  const paint = () => {
    raf = null;
    if (isMobile() || reduceMotion) {
      cards.forEach((c) => (c.style.transform = ''));
      return;
    }
    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight;
    let p = (vh * 0.92 - rect.top) / (vh * 0.72);
    p = Math.max(0, Math.min(1, p));
    const mid = (cards.length - 1) / 2;
    cards.forEach((card, i) => {
      const d = i - mid;
      const rot = d * 6.2 * (0.25 + p * 0.75);
      const lift = Math.abs(d) * 12 * p;
      const y = (1 - p) * 34 + lift;
      card.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
    });
  };

  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(paint);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  paint();
}

/* ---------- project sheet links ---------- */

if (window.KAIRO && window.KAIRO.modal) {
  const sheetButtons = $$('[data-project]');
  sheetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = {
        title: btn.dataset.title,
        client: btn.dataset.client || '',
        year: btn.dataset.year || '',
        scope: btn.dataset.scope || '',
        team: btn.dataset.team || '',
        tags: btn.dataset.tags || '',
        body: btn.dataset.body || '',
        body2: btn.dataset.body2 || '',
        art: btn.querySelector('svg') ? btn.querySelector('svg').outerHTML : '',
      };
      if (window.KAIRO.openProject) window.KAIRO.openProject(data);
    });
  });
}
})();

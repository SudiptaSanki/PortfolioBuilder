/* ==========================================================================
   Aomori Lens — optics catalogue: filters, cutout gallery, sheets, paging
   ========================================================================== */

import { drawSideLens, drawBody, drawCrossSection } from './art.js';
import { boot, reduced } from './core.js';

boot();

const money = (n) => '¥' + n.toLocaleString('en-US');
const CLASS_LABEL = { wide: 'Wide', standard: 'Standard', tele: 'Tele', body: 'Body' };

const LENSES = [
  {
    id: 'hak-21', name: 'Hakkōda 21/3.5', klass: 'wide', focal: 21, aper: 3.5, mount: 'M bayonet',
    price: 214000, preset: 'wide', len: 0.40, girth: 1.0, tab: true, hood: true, tint: 'cyan',
    note: 'Built for a fishing co-op in Ajigasawa that photographs nets at dawn. Straight lines stay straight to the last millimetre of the frame.',
    formula: { elements: 9, groups: 7, blades: 11, weight: 318, length: 58, close: 0.25, filter: 72 }
  },
  {
    id: 'shr-24', name: 'Shirakami 24/2.8', klass: 'wide', focal: 24, aper: 2.8, mount: 'M bayonet',
    price: 196000, preset: 'wide', len: 0.35, girth: 1.0, tint: 'cyan',
    note: 'The lens we send to architects. It keeps two clicks of barrel distortion and we ship a correction profile we wrote on the collimator bench.',
    formula: { elements: 9, groups: 8, blades: 11, weight: 286, length: 52, close: 0.28, filter: 62 }
  },
  {
    id: 'tsu-28', name: 'Tsugaru 28/2', klass: 'wide', focal: 28, aper: 2, mount: 'M bayonet',
    price: 182000, preset: 'wide', len: 0.42, girth: 1.02, tab: true, tint: 'violet',
    note: 'A wide that refuses to flare, even pointed at the sun over the Tsugaru plain in February. The front coating is the reason.',
    formula: { elements: 10, groups: 8, blades: 11, weight: 358, length: 61, close: 0.3, filter: 62 }
  },
  {
    id: 'oso-35', name: 'Osore 35/2', klass: 'standard', focal: 35, aper: 2, mount: 'M bayonet',
    price: 168000, preset: 'short', len: 0.38, girth: 0.94, tab: true, tint: 'cyan',
    note: 'Small enough to forget on the body. The focus tab is cut wide for a gloved hand, which matters more here than it sounds.',
    formula: { elements: 7, groups: 5, blades: 11, weight: 214, length: 44, close: 0.35, filter: 46 }
  },
  {
    id: 'aor-35', name: 'Aori 35/1.4', klass: 'standard', focal: 35, aper: 1.4, mount: 'M bayonet',
    price: 268000, preset: 'short', len: 0.48, girth: 1.02, tint: 'violet',
    note: 'Our fastest thirty-five. The rear group sits deep in the barrel, so it clears a mirrorless sensor without a spacer.',
    formula: { elements: 9, groups: 7, blades: 11, weight: 402, length: 56, close: 0.3, filter: 58 }
  },
  {
    id: 'hak-40', name: 'Hakkōda 40/2.8', klass: 'standard', focal: 40, aper: 2.8, mount: 'M bayonet',
    price: 158000, preset: 'short', len: 0.24, girth: 0.86, finish: 'black', tint: 'cyan',
    note: 'A compact forty for the body cap. Half a stop slower than the thirty-five and a third of the weight, which is the whole argument.',
    formula: { elements: 6, groups: 4, blades: 11, weight: 148, length: 32, close: 0.4, filter: 40.5 }
  },
  {
    id: 'sum-50', name: 'Sumi 50/2', klass: 'standard', focal: 50, aper: 2, mount: 'M bayonet',
    price: 176000, preset: 'normal', len: 0.42, girth: 0.96, tab: true, tint: 'cyan',
    note: 'The standard we make the most of. Seven elements, one doublet, a barrel that fits a coat pocket and a price that does not.',
    formula: { elements: 7, groups: 5, blades: 11, weight: 236, length: 47, close: 0.45, filter: 46 }
  },
  {
    id: 'hak-55', name: 'Hakkōda 55/1.4', klass: 'standard', focal: 55, aper: 1.4, mount: 'M bayonet',
    price: 298000, preset: 'normal', len: 0.49, girth: 1.02, tint: 'cyan', hero: true,
    note: 'The lens on the front page. Seven elements, eleven blades, and the only barrel where every surface is polished by hand rather than on the drum.',
    formula: { elements: 7, groups: 4, blades: 11, weight: 386, length: 54, close: 0.45, filter: 62 }
  },
  {
    id: 'aor-58', name: 'Aori 58/1.2', klass: 'standard', focal: 58, aper: 1.2, mount: 'M bayonet',
    price: 342000, preset: 'normal', len: 0.56, girth: 1.06, tint: 'violet',
    note: 'Fifty-eight millimetres at f/1.2 and 620 grams. It is not a small lens and we do not pretend otherwise.',
    formula: { elements: 9, groups: 6, blades: 11, weight: 620, length: 68, close: 0.5, filter: 72 }
  },
  {
    id: 'mut-75', name: 'Mutsu 75/2', klass: 'tele', focal: 75, aper: 2, mount: 'M bayonet',
    price: 236000, preset: 'tele', len: 0.52, girth: 0.9, tint: 'amber',
    note: 'For faces at four metres. The rear element is recessed so the background comes apart slowly instead of all at once.',
    formula: { elements: 7, groups: 6, blades: 11, weight: 372, length: 62, close: 0.55, filter: 49 }
  },
  {
    id: 'tsu-90', name: 'Tsugaru 90/2.8', klass: 'tele', focal: 90, aper: 2.8, mount: 'M bayonet',
    price: 224000, preset: 'tele', len: 0.56, girth: 0.84, tint: 'amber',
    note: 'A short tele with a long focus throw, built for a rangefinder patch rather than a screen. Ninety degrees lock to lock.',
    formula: { elements: 6, groups: 4, blades: 11, weight: 344, length: 76, close: 0.7, filter: 46 }
  },
  {
    id: 'mut-105', name: 'Mutsu 105/2.5', klass: 'tele', focal: 105, aper: 2.5, mount: 'M bayonet',
    price: 268000, preset: 'long', len: 0.64, girth: 0.8, collar: true, tint: 'amber',
    note: 'The press lens. Sealed at the mount, and the barrel is two pieces so a dent can be replaced without touching the glass.',
    formula: { elements: 7, groups: 5, blades: 11, weight: 468, length: 94, close: 0.8, filter: 52 }
  },
  {
    id: 'shr-135', name: 'Shirakami 135/4', klass: 'tele', focal: 135, aper: 4, mount: 'M bayonet',
    price: 248000, preset: 'long', len: 0.68, girth: 0.72, finish: 'chrome', collar: true, tint: 'cyan',
    note: 'Long, thin, light enough to hand-hold at a 250th. The tripod collar is a separate piece of brass and comes off with one screw.',
    formula: { elements: 5, groups: 4, blades: 11, weight: 396, length: 112, close: 1.0, filter: 49 }
  },
  {
    id: 'oso-180', name: 'Osore 180/4.5', klass: 'tele', focal: 180, aper: 4.5, mount: 'M bayonet',
    price: 312000, preset: 'long', len: 0.75, girth: 0.68, hood: true, tint: 'cyan',
    note: 'The longest we make. Three elements in the rear group, and a focus ring wide enough for two hands in winter.',
    formula: { elements: 6, groups: 5, blades: 11, weight: 640, length: 146, close: 1.6, filter: 58 }
  },
  {
    id: 'bod-m7', name: 'Aori M-7', klass: 'body', mount: 'M bayonet',
    price: 468000, body: true,
    note: 'Our own rangefinder body, cut from a solid block of aluminium. 0.72 finder, mechanical shutter to a 2000th, no meter inside.',
    formula: { elements: 0, groups: 0, blades: 0, weight: 584, length: 138, close: 0, filter: 0 }
  },
  {
    id: 'bod-s2', name: 'Aori S-2', klass: 'body', mount: 'M bayonet',
    price: 386000, body: true,
    note: 'The same body with a 0.85 finder and no self-timer. Built for people who shoot one lens and would rather see it larger.',
    formula: { elements: 0, groups: 0, blades: 0, weight: 566, length: 138, close: 0, filter: 0 }
  }
];

/* ---------- state ---------- */

const state = { klass: 'all', focal: 18, aper: 4.5, page: 1 };
const PER_PAGE = 6;
const gallery = document.querySelector('[data-gallery]');
const skeleton = document.querySelector('[data-skeleton]');
const emptyBox = document.querySelector('[data-empty]');
const pager = document.querySelector('[data-pager]');
const countOut = document.querySelector('[data-count]');
const pageCountOut = document.querySelector('[data-page-count]');
const focalRead = document.querySelector('[data-focal-read]');
const aperRead = document.querySelector('[data-aper-read]');
const focalSlider = document.querySelector('[data-focal-slider]');
const aperSlider = document.querySelector('[data-aper-slider]');
const reducedMotion = reduced();

let cards = [];

function matches(item) {
  if (state.klass !== 'all' && item.klass !== state.klass) return false;
  if (item.klass === 'body') return true;
  if (item.focal < state.focal) return false;
  if (item.aper > state.aper + 0.001) return false;
  return true;
}

function filtered() {
  return LENSES.filter(matches);
}

function bandFor(item) {
  if (item.klass === 'tele') return [{ from: 0.28, to: 0.44, mat: 'black', knurl: true }, { from: 0.9, to: 1, mat: 'brass' }];
  if (item.klass === 'wide') return [{ from: 0.42, to: 0.58, mat: 'black', knurl: true }, { from: 0.9, to: 1, mat: 'brass' }];
  return [{ from: 0.34, to: 0.52, mat: 'black', knurl: true }, { from: 0.9, to: 1, mat: 'brass' }];
}

function drawItem(canvas, item) {
  const w = canvas.clientWidth || 360;
  const h = canvas.clientHeight || 272;
  if (item.body) {
    drawBody(canvas, { name: item.name.replace(/\s\d.*$/, '') }, w, h);
  } else {
    drawSideLens(canvas, {
      preset: item.preset,
      len: item.len,
      girth: item.girth,
      tab: item.tab,
      hood: item.hood,
      collar: item.collar,
      finish: item.finish,
      tint: item.tint,
      label: item.name.replace(' ', ' ').toUpperCase().slice(0, 22),
      bands: bandFor(item),
      orange: true
    }, w, h);
  }
}

function card(item) {
  const el = document.createElement('article');
  el.className = 'gitem';
  el.setAttribute('data-reveal', '');
  const spec = item.body
    ? `Body · ${item.mount}`
    : `${item.focal} mm · f/${item.aper} · ${item.mount}`;
  el.innerHTML = `
    <div class="gitem__stage">
      <span class="reg reg--tl" aria-hidden="true"></span>
      <span class="reg reg--tr" aria-hidden="true"></span>
      <span class="reg reg--bl" aria-hidden="true"></span>
      <span class="reg reg--br" aria-hidden="true"></span>
    </div>
    <div class="gitem__cap">
      <h3>${item.name}</h3>
      <span class="price">${money(item.price)}</span>
      <span class="spec">${spec}</span>
    </div>
    <button class="gitem__hit" type="button" aria-label="Open the sheet for ${item.name}"></button>`;
  const stage = el.querySelector('.gitem__stage');
  const cv = document.createElement('canvas');
  stage.insertBefore(cv, stage.firstChild);
  el.querySelector('.gitem__hit').addEventListener('click', () => openSheet(item));
  cards.push({ el, cv, item });
  return el;
}

function render() {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  if (state.page > pages) state.page = pages;
  const start = (state.page - 1) * PER_PAGE;
  const slice = list.slice(start, start + PER_PAGE);

  cards = [];
  gallery.innerHTML = '';
  slice.forEach((item) => gallery.appendChild(card(item)));

  if (countOut) countOut.textContent = String(list.length);
  if (pageCountOut) pageCountOut.textContent = `Page ${state.page} of ${pages}`;
  gallery.classList.toggle('is-off', list.length === 0);
  emptyBox.classList.toggle('is-on', list.length === 0);
  buildPager(pages);

  requestAnimationFrame(() => {
    cards.forEach(({ cv, item }, i) => {
      drawItem(cv, item);
      setTimeout(() => cv.parentElement.parentElement.classList.add('is-in'), 40 * i);
    });
    observeParallax();
  });
}

function buildPager(pages) {
  if (!pager) return;
  pager.innerHTML = '';
  const prev = document.createElement('button');
  prev.className = 'pager__btn';
  prev.type = 'button';
  prev.setAttribute('aria-label', 'Previous page');
  prev.textContent = '←';
  prev.disabled = state.page === 1;
  prev.addEventListener('click', () => go(state.page - 1));
  pager.appendChild(prev);

  for (let p = 1; p <= pages; p++) {
    const b = document.createElement('button');
    b.className = 'pager__btn';
    b.type = 'button';
    b.textContent = String(p).padStart(2, '0');
    if (p === state.page) b.setAttribute('aria-current', 'page');
    b.setAttribute('aria-label', 'Page ' + p);
    b.addEventListener('click', () => go(p));
    pager.appendChild(b);
  }

  const next = document.createElement('button');
  next.className = 'pager__btn';
  next.type = 'button';
  next.setAttribute('aria-label', 'Next page');
  next.textContent = '→';
  next.disabled = state.page === pages;
  next.addEventListener('click', () => go(state.page + 1));
  pager.appendChild(next);
}

function go(p) {
  state.page = p;
  render();
  const sec = document.getElementById('catalogue');
  const top = sec.getBoundingClientRect().top + window.scrollY + 0;
  window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
}

function withSkeleton(fn) {
  if (!skeleton) { fn(); return; }
  skeleton.hidden = false;
  skeleton.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const item = document.createElement('div');
    item.className = 'skel__item';
    item.innerHTML = '<div class="skel__box"></div><div class="skel__line"></div><div class="skel__line short"></div>';
    skeleton.appendChild(item);
  }
  gallery.style.visibility = 'hidden';
  setTimeout(() => {
    fn();
    skeleton.hidden = true;
    gallery.style.visibility = '';
  }, 380);
}

/* ---------- controls ---------- */

document.querySelectorAll('[data-class]').forEach((chip) => {
  chip.addEventListener('click', () => {
    state.klass = chip.dataset.class;
    state.page = 1;
    document.querySelectorAll('[data-class]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    withSkeleton(render);
  });
});

function paintSlider(el) {
  const min = Number(el.min), max = Number(el.max), v = Number(el.value);
  el.style.setProperty('--fill', ((v - min) / (max - min)) * 100 + '%');
}

if (focalSlider) {
  focalSlider.addEventListener('input', () => {
    state.focal = Number(focalSlider.value);
    state.page = 1;
    if (focalRead) focalRead.textContent = '\u2265 ' + state.focal + ' mm';
    paintSlider(focalSlider);
    withSkeleton(render);
  });
  paintSlider(focalSlider);
}
if (aperSlider) {
  aperSlider.addEventListener('input', () => {
    state.aper = Number(aperSlider.value);
    state.page = 1;
    if (aperRead) aperRead.textContent = 'f/' + Number(aperSlider.value).toFixed(1);
    paintSlider(aperSlider);
    withSkeleton(render);
  });
  paintSlider(aperSlider);
}

document.querySelectorAll('[data-reset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.klass = 'all'; state.focal = 18; state.aper = 4.5; state.page = 1;
    if (focalSlider) { focalSlider.value = '18'; paintSlider(focalSlider); }
    if (aperSlider) { aperSlider.value = '4.5'; paintSlider(aperSlider); }
    if (focalRead) focalRead.textContent = '\u2265 18 mm';
    if (aperRead) aperRead.textContent = 'f/4.5';
    document.querySelectorAll('[data-class]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.class === 'all')));
    withSkeleton(render);
  });
});

/* ---------- parallax float ---------- */

let parallaxOn = false;
function observeParallax() {
  if (parallaxOn || reducedMotion) return;
  parallaxOn = true;
  let raf = 0;
  const move = () => {
    raf = 0;
    for (const { cv } of cards) {
      const r = cv.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > window.innerHeight + 100) continue;
      const mid = r.top + r.height / 2 - window.innerHeight / 2;
      const k = (mid / window.innerHeight) * -18;
      cv.style.setProperty('--py', k.toFixed(1) + 'px');
    }
  };
  window.addEventListener('scroll', () => {
    if (!raf) raf = requestAnimationFrame(move);
  }, { passive: true });
  move();
}

/* ---------- sheet ---------- */

const dlg = document.getElementById('itemSheet');
const sheetBody = document.querySelector('[data-sheet-body]');
const sheetKicker = document.querySelector('[data-sheet-kicker]');
let lastFocus = null;

function openSheet(item) {
  if (!dlg || !sheetBody) return;
  lastFocus = document.activeElement;
  const cls = CLASS_LABEL[item.klass] || '';
  const rows = item.body
    ? [['Mount', item.mount], ['Weight', item.formula.weight + ' g'], ['Body length', item.formula.length + ' mm'], ['Finder', item.id === 'bod-s2' ? '0.85×' : '0.72×'], ['Shutter', '1 s to 1/2000'], ['Serial range', 'M-7000 to M-7420']]
    : [
        ['Focal length', item.focal + ' mm'],
        ['Maximum aperture', 'f/' + item.aper],
        ['Mount', item.mount],
        ['Filter thread', item.formula.filter + ' mm'],
        ['Closest focus', item.formula.close.toFixed(2) + ' m'],
        ['Weight', item.formula.weight + ' g'],
        ['Length', item.formula.length + ' mm'],
        ['Price', money(item.price)]
      ];

  sheetKicker.textContent = item.body ? 'Body sheet' : 'Sheet ' + item.id.slice(-2).toUpperCase() + ' · ' + cls;
  sheetBody.innerHTML = `
    <div class="optics-sheet">
      <div class="optics-sheet__art">
        <div class="frame"><canvas data-sheet-canvas></canvas></div>
        <div class="frame" style="aspect-ratio:2.15"><canvas data-sheet-cross></canvas></div>
        <div class="formula">
          <div><b>${item.body ? '—' : item.formula.elements}</b><span>Elements</span></div>
          <div><b>${item.body ? '—' : item.formula.groups}</b><span>Groups</span></div>
          <div><b>${item.body ? '—' : item.formula.blades}</b><span>Blades</span></div>
        </div>
      </div>
      <div class="optics-sheet__txt">
        <span class="mono">${cls}${item.body ? '' : ' · ' + money(item.price)}</span>
        <h3 id="sheetName">${item.name}</h3>
        <p>${item.note}</p>
        <table class="spec-table">
          <tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody>
        </table>
        <div style="display:flex;gap:8px;margin-top:20px;flex-wrap:wrap">
          <a class="btn btn--sm" href="service.html">Book this on the bench <span class="arw" aria-hidden="true"></span></a>
          <button class="btn btn--ghost btn--sm" type="button" data-sheet-close>Close</button>
        </div>
      </div>
    </div>`;

  dlg.showModal();
  document.body.classList.add('is-locked');

  requestAnimationFrame(() => {
    const c1 = sheetBody.querySelector('[data-sheet-canvas]');
    const c2 = sheetBody.querySelector('[data-sheet-cross]');
    if (c1) {
      const r = c1.parentElement.getBoundingClientRect();
      c1.width = 0;
      if (item.body) drawBody(c1, { name: item.name.replace(/\s\d.*$/, '') }, r.width, r.height);
      else drawSideLens(c1, { preset: item.preset, len: item.len, girth: item.girth, tab: item.tab, hood: item.hood, collar: item.collar, finish: item.finish, tint: item.tint, bands: bandFor(item), label: item.name.toUpperCase().slice(0, 22), orange: true }, r.width, r.height);
    }
    if (c2) {
      const r2 = c2.parentElement.getBoundingClientRect();
      drawCrossSection(c2, { elements: item.formula.elements || 5, shape: item.klass === 'tele' ? 'tele' : 'normal' }, r2.width, r2.height);
    }
  });

  sheetBody.querySelectorAll('[data-sheet-close]').forEach((b) => b.addEventListener('click', closeSheet));
}

function closeSheet() {
  if (!dlg || !dlg.open) return;
  dlg.close();
}

if (dlg) {
  dlg.addEventListener('close', () => {
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) closeSheet(); });
}

/* ---------- first render ---------- */

render();

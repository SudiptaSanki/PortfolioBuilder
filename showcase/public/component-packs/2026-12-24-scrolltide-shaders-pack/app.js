/* ============================================================
   Previewer — builds 24 cards from the registry, mounts each live
   stage as it approaches the viewport, filters and searches, opens
   the copy-code drawer, and runs the live glass-bar caustics
   diorama in the hero.
   ============================================================ */

import { components, groups } from './src/registry.js';

const grid = document.getElementById('grid');
const countEl = document.getElementById('count');
const searchEl = document.getElementById('search');
const filtersEl = document.getElementById('filters');
const drawer = document.getElementById('drawer');
const scrim = document.getElementById('scrim');
const drawerTitle = document.getElementById('drawerTitle');
const drawerSlug = document.getElementById('drawerSlug');
const drawerCode = document.getElementById('drawerCode');
const drawerCopy = document.getElementById('drawerCopy');
const drawerClose = document.getElementById('drawerClose');
const toastEl = document.getElementById('toast');
const progressEl = document.getElementById('progress');

const instances = new Map();
const cards = [];
const TOTAL = components.length;

const STACK_LABELS = {
  htmlCssJs: 'HTML/CSS/JS',
  tailwind: 'Tailwind',
  react: 'React JSX'
};

const groupIdOf = (name) => {
  const found = groups.find((group) => group.name === name);
  return found ? found.id : 'a';
};
const pad = (n) => String(n).padStart(2, '0');

let filtering = { group: 'all', q: '' };

/* ---------- scroll progress ---------- */

let progressTick = 0;
function paintProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  progressEl.style.width = (ratio * 100).toFixed(2) + '%';
}
window.addEventListener('scroll', () => {
  if (progressTick) return;
  progressTick = window.requestAnimationFrame(() => {
    progressTick = 0;
    paintProgress();
  });
}, { passive: true });
window.addEventListener('resize', paintProgress);

/* ---------- group sections ---------- */

const sectionMap = new Map();

groups.forEach((group) => {
  const section = document.createElement('section');
  section.className = 'group';
  section.id = group.id;
  section.dataset.group = group.id;
  section.setAttribute('aria-labelledby', group.id + '-title');

  const head = document.createElement('div');
  head.className = 'group__head';

  const index = document.createElement('span');
  index.className = 'group__index';
  index.textContent = group.index;

  const title = document.createElement('h2');
  title.className = 'group__name';
  title.id = group.id + '-title';
  title.textContent = group.name;

  const note = document.createElement('p');
  note.className = 'group__note';
  note.textContent = group.note;

  const count = document.createElement('span');
  count.className = 'group__count';
  count.textContent = '00 PIECES';

  head.append(index, title, note, count);

  const list = document.createElement('div');
  list.className = 'grid';

  section.append(head, list);
  grid.appendChild(section);
  sectionMap.set(group.id, { section, list, count });
});

/* ---------- cards ---------- */

function buildCard(mod, index) {
  const meta = mod.meta;
  const key = groupIdOf(meta.group);

  const card = document.createElement('article');
  card.className = 'card';
  card.dataset.slug = meta.slug;
  card.dataset.group = key;

  const stage = document.createElement('div');
  stage.className = 'card__stage';

  const mountEl = document.createElement('div');
  mountEl.className = 'card__mount';
  stage.appendChild(mountEl);

  const foot = document.createElement('div');
  foot.className = 'card__foot';

  const id = document.createElement('div');
  id.className = 'card__id';
  const num = document.createElement('span');
  num.className = 'card__num';
  num.textContent = pad(index + 1);
  const grp = document.createElement('span');
  grp.className = 'card__groupname';
  grp.textContent = meta.group;
  id.append(num, grp);

  const name = document.createElement('h3');
  name.className = 'card__name';
  name.textContent = meta.name;

  const slug = document.createElement('span');
  slug.className = 'card__slug';
  slug.textContent = meta.slug + '.json';

  const summary = document.createElement('p');
  summary.className = 'card__summary';
  summary.textContent = meta.blurb;

  const hint = document.createElement('p');
  hint.className = 'card__hint';
  hint.textContent = meta.hint ? 'TRY · ' + meta.hint.toUpperCase() : '';

  const actions = document.createElement('div');
  actions.className = 'card__actions';
  const replay = document.createElement('button');
  replay.type = 'button';
  replay.className = 'mini';
  replay.textContent = 'Replay';
  replay.setAttribute('aria-label', 'Replay ' + meta.name);
  const codeBtn = document.createElement('button');
  codeBtn.type = 'button';
  codeBtn.className = 'mini mini--code';
  codeBtn.textContent = 'Code';
  codeBtn.setAttribute('aria-label', 'Open code for ' + meta.name);
  actions.append(replay, codeBtn);

  foot.append(id, name, slug, summary, hint, actions);
  card.append(stage, foot);
  sectionMap.get(key).list.appendChild(card);

  const entry = { card, slug: meta.slug, mountEl, stage, mod, key, pinned: false };

  replay.addEventListener('click', () => {
    entry.pinned = true;
    destroyCard(meta.slug);
    mountCard(meta.slug);
  });

  codeBtn.addEventListener('click', () => openCode(meta.slug));

  cards.push(entry);
  return entry;
}

/* ---------- mount lifecycle ---------- */

function mountOne(entry) {
  if (instances.has(entry.slug)) return instances.get(entry.slug);
  try {
    const instance = entry.mod.mount(entry.mountEl, {});
    instances.set(entry.slug, instance);
    return instance;
  } catch (error) {
    console.error('[preview] mount failed for ' + entry.slug, error);
    return null;
  }
}

function mountCard(slug) {
  const entry = cards.find((item) => item.slug === slug);
  if (!entry) return null;
  entry.pinned = true;
  return mountOne(entry);
}

function destroyCard(slug) {
  const instance = instances.get(slug);
  if (!instance) return false;
  instance.destroy();
  instances.delete(slug);
  return true;
}

function unmountAll() {
  instances.forEach((instance) => instance.destroy());
  instances.clear();
}

function mountAll() {
  cards.forEach((entry) => {
    if (!entry.card.hidden) mountOne(entry);
  });
}

let observer = null;

const inViewport = (card) => {
  const rect = card.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight;
};
const isNear = (card) => {
  const rect = card.getBoundingClientRect();
  return rect.bottom > -160 && rect.top < window.innerHeight + 160;
};
/* Five live cards on desktop, three on a phone: enough to keep a row of
   previews running either side of the fold, never enough to stack a dozen
   rAF loops on a small device. */
const MAX_LIVE = () => (window.innerWidth < 760 ? 3 : 5);

function evictFarthest() {
  const live = cards.filter((entry) => instances.has(entry.slug) && !entry.pinned);
  const offscreen = live.filter((entry) => !inViewport(entry.card));
  const candidates = offscreen.length ? offscreen : live;
  if (!candidates.length) return false;
  const mid = window.innerHeight / 2;
  let worst = candidates[0];
  let best = -1;
  candidates.forEach((entry) => {
    const rect = entry.card.getBoundingClientRect();
    const distance = Math.abs(rect.top + rect.height / 2 - mid);
    if (distance > best) { best = distance; worst = entry; }
  });
  destroyCard(worst.slug);
  return true;
}

let sweepQueued = false;
function sweep() {
  sweepQueued = false;
  const mid = window.innerHeight / 2;
  const waiting = cards
    .filter((entry) => !entry.card.hidden && !instances.has(entry.slug) && isNear(entry.card))
    .map((entry) => {
      const rect = entry.card.getBoundingClientRect();
      return { entry, distance: Math.abs(rect.top + rect.height / 2 - mid) };
    })
    .sort((a, b) => a.distance - b.distance);

  waiting.forEach(({ entry }) => {
    while (instances.size >= MAX_LIVE()) {
      if (!evictFarthest()) return;
    }
    mountOne(entry);
  });
}
function scheduleSweep() {
  if (sweepQueued) return;
  sweepQueued = true;
  window.requestAnimationFrame(sweep);
}
window.addEventListener('scroll', scheduleSweep, { passive: true });
window.addEventListener('resize', scheduleSweep);

function watchCards() {
  if (!('IntersectionObserver' in window)) {
    mountAll();
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((item) => {
        const entry = cards.find((card) => card.card === item.target);
        if (!entry) return;
        if (item.isIntersecting) {
          if (entry.card.hidden || instances.has(entry.slug)) return;
          if (instances.size >= MAX_LIVE() && !evictFarthest()) return;
          mountOne(entry);
        } else if (!entry.pinned && instances.has(entry.slug) && !isNear(entry.card)) {
          destroyCard(entry.slug);
        }
      });
    },
    { rootMargin: '320px 0px' }
  );
  cards.forEach((entry) => observer.observe(entry.card));
}

/* ---------- filtering ---------- */

function matches(entry) {
  const meta = entry.mod.meta;
  if (filtering.group !== 'all' && entry.key !== filtering.group) return false;
  if (!filtering.q) return true;
  const hay = (meta.name + ' ' + meta.slug + ' ' + meta.blurb + ' ' + meta.group + ' ' + (meta.hint || '')).toLowerCase();
  return filtering.q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

function applyFilters() {
  let shown = 0;
  cards.forEach((entry) => {
    const show = matches(entry);
    entry.card.hidden = !show;
    if (!show) destroyCard(entry.slug);
    else shown += 1;
  });

  sectionMap.forEach((group) => {
    const visible = Array.from(group.list.children).filter((card) => !card.hidden).length;
    group.section.hidden = visible === 0;
    group.count.textContent = pad(visible) + (visible === 1 ? ' PIECE' : ' PIECES');
  });

  const old = grid.querySelector('.noresult');
  if (old) old.remove();

  if (shown === 0) {
    const empty = document.createElement('div');
    empty.className = 'noresult';
    empty.innerHTML =
      '<h2>No module with that name.</h2><p>Try a shorter word, or clear the family filter.</p>' +
      '<button class="pill" type="button" id="resetFilters" aria-pressed="true">Reset filters</button>';
    grid.appendChild(empty);
    empty.querySelector('#resetFilters').addEventListener('click', () => {
      filtering = { group: 'all', q: '' };
      searchEl.value = '';
      syncPills();
      applyFilters();
    });
  }

  countEl.textContent = 'SHOWING ' + pad(shown) + ' / ' + TOTAL;
  if (observer) cards.forEach((entry) => observer.observe(entry.card));
  window.setTimeout(() => {
    cards.forEach((entry) => {
      if (entry.card.hidden) return;
      const rect = entry.card.getBoundingClientRect();
      if (rect.top < window.innerHeight + 320 && rect.bottom > -320) mountOne(entry);
    });
    scheduleSweep();
  }, 60);
}

function syncPills() {
  filtersEl.querySelectorAll('.pill').forEach((pill) => {
    pill.setAttribute('aria-pressed', pill.dataset.filter === filtering.group ? 'true' : 'false');
  });
}

filtersEl.addEventListener('click', (event) => {
  const pill = event.target.closest('.pill');
  if (!pill) return;
  filtering.group = pill.dataset.filter;
  syncPills();
  applyFilters();
});

let searchTimer = 0;
searchEl.addEventListener('input', () => {
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(() => {
    filtering.q = searchEl.value.trim();
    applyFilters();
  }, 90);
});

document.addEventListener('keydown', (event) => {
  const tag = document.activeElement ? document.activeElement.tagName : '';
  const typing = tag === 'INPUT' || tag === 'TEXTAREA';
  if (event.key === '/' && !typing && !drawer.classList.contains('is-open')) {
    event.preventDefault();
    searchEl.focus();
  }
});

/* ---------- code drawer ---------- */

let activeSlug = null;
let activeStack = 'htmlCssJs';
let lastFocus = null;
let toastTimer = 0;

function paintCode() {
  const entry = cards.find((item) => item.slug === activeSlug);
  if (!entry) return;
  const text = entry.mod.code[activeStack] || '';
  drawerCode.textContent = text;
  drawer.querySelectorAll('.dtab').forEach((tab) => {
    tab.setAttribute('aria-selected', tab.dataset.stack === activeStack ? 'true' : 'false');
  });
  drawer.querySelector('.drawer__body').scrollTop = 0;
}

function openCode(slug) {
  const entry = cards.find((item) => item.slug === slug);
  if (!entry) return;
  lastFocus = document.activeElement;
  activeSlug = slug;
  activeStack = 'htmlCssJs';
  drawerTitle.textContent = entry.mod.meta.name;
  drawerSlug.textContent = 'modules/' + entry.mod.meta.slug + '.json';
  paintCode();
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  scrim.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  window.setTimeout(() => drawerClose.focus(), 60);
}

function closeCode() {
  if (!drawer.classList.contains('is-open')) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  scrim.classList.remove('is-open');
  document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

drawer.querySelectorAll('.dtab').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeStack = tab.dataset.stack;
    paintCode();
  });
});

drawerClose.addEventListener('click', closeCode);
scrim.addEventListener('click', closeCode);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeCode();
  if (event.key === 'Tab' && drawer.classList.contains('is-open')) {
    const focusable = drawer.querySelectorAll('button, [href], pre[tabindex]');
    const list = Array.from(focusable).filter((el) => el.offsetParent !== null);
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    }
  }
});

function flash(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-on');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('is-on'), 1700);
}

drawerCopy.addEventListener('click', async () => {
  const text = drawerCode.textContent || '';
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch (error) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    document.body.appendChild(area);
    area.select();
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    area.remove();
  }
  drawerCopy.textContent = ok ? 'Copied' : 'Select above';
  drawerCopy.classList.toggle('is-copied', ok);
  flash(ok ? 'Copied · ' + STACK_LABELS[activeStack] : 'Select the code and copy');
  window.setTimeout(() => {
    drawerCopy.textContent = 'Copy';
    drawerCopy.classList.remove('is-copied');
  }, 1600);
});

/* ---------- hero: live glass-bar caustics diorama ---------- */

(function heroDiorama() {
  const stage = document.getElementById('heroStage');
  const canvas = document.getElementById('heroCanvas');
  const tiltEl = document.getElementById('heroTilt');
  if (!stage || !canvas) return;
  const ctx = canvas.getContext('2d');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const BARS = 11;
  const COOL = '34,211,238';
  const WARM = '245,158,11';
  let W = 1, H = 1, dpr = 1;
  let clock = 1.5, raf = 0, last = 0, alive = true, visible = true;
  let tilt = 0, tiltTarget = 0;

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0B141E');
    bg.addColorStop(0.55, '#080C12');
    bg.addColorStop(1, '#06080B');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* flat amber disc behind the glass */
    const dx = W * 0.76, dy = H * 0.34, dr = Math.min(W, H) * 0.24;
    ctx.globalCompositeOperation = 'lighter';
    const disc = ctx.createRadialGradient(dx, dy, 0, dx, dy, dr * 1.9);
    disc.addColorStop(0, 'rgba(245,158,11,.5)');
    disc.addColorStop(0.42, 'rgba(245,158,11,.22)');
    disc.addColorStop(1, 'rgba(245,158,11,0)');
    ctx.fillStyle = disc;
    ctx.fillRect(dx - dr * 2, dy - dr * 2, dr * 4, dr * 4);
    ctx.fillStyle = 'rgba(245,158,11,.82)';
    ctx.beginPath();
    ctx.arc(dx, dy, dr, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(8,12,18,.9)';
    for (let s = 0; s < 4; s += 1) ctx.fillRect(dx - dr, dy + dr * (0.1 + s * 0.24), dr * 2, 2 + s * 2.2);

    for (let i = 0; i < 4; i += 1) {
      const px = W * (0.14 + i * 0.24) + Math.sin(t * 0.3 + i * 1.7) * W * 0.06;
      const py = H * (0.36 + 0.1 * Math.cos(t * 0.25 + i * 2.1));
      const pr = Math.max(W, H) * 0.26;
      const g = ctx.createRadialGradient(px, py, 0, px, py, pr);
      g.addColorStop(0, 'rgba(' + COOL + ',0.3)');
      g.addColorStop(0.5, 'rgba(' + COOL + ',0.08)');
      g.addColorStop(1, 'rgba(' + COOL + ',0)');
      ctx.fillStyle = g;
      ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
    }
    ctx.globalCompositeOperation = 'source-over';

    const step = W / (BARS + 1);
    const bw = Math.max(22, step * 0.5);
    for (let i = 0; i < BARS; i += 1) {
      const wave = 0.5 + 0.5 * Math.sin(t * 0.42 + i * 0.72);
      const top = H * 0.16 + (1 - wave) * H * 0.2;
      const bottom = H * 0.84;
      const bh = bottom - top;
      const sway = Math.sin(t * 0.38 + i * 0.8) * step * 0.14;
      const bx = step * (i + 1) - bw / 2 + sway + tilt * (i - (BARS - 1) / 2) * 4.5;

      rr(bx, top, bw, bh, Math.min(bw * 0.46, 24));
      const body = ctx.createLinearGradient(bx, top, bx + bw, top + bh);
      body.addColorStop(0, 'rgba(244,244,241,.14)');
      body.addColorStop(0.45, 'rgba(244,244,241,.05)');
      body.addColorStop(1, 'rgba(244,244,241,.1)');
      ctx.fillStyle = body;
      ctx.fill();

      ctx.save();
      ctx.clip();
      for (let k = 0; k < 3; k += 1) {
        const speed = k % 2 === 0 ? 44 : -32;
        const bandH = 76;
        const cyc = bh + bandH * 2;
        let by = ((t * speed + k * (cyc / 3) + i * 47) % cyc + cyc) % cyc - bandH + top;
        const band = ctx.createLinearGradient(0, by, 0, by + bandH);
        band.addColorStop(0, 'rgba(255,255,255,0)');
        band.addColorStop(0.34, k === 1 ? 'rgba(244,244,241,.4)' : 'rgba(' + COOL + ',0.46)');
        band.addColorStop(0.56, 'rgba(165,243,252,.5)');
        band.addColorStop(0.76, 'rgba(' + COOL + ',0.24)');
        band.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = band;
        ctx.fillRect(bx, by, bw, bandH);
      }
      ctx.lineWidth = 1;
      for (let m = 0; m < 6; m += 1) {
        const ly = top + bh * (0.1 + m * 0.15) + Math.sin(t * 0.7 + m * 1.1 + i) * 6;
        ctx.strokeStyle = m % 3 === 0 ? 'rgba(244,244,241,.48)' : 'rgba(' + WARM + ',0.34)';
        ctx.beginPath();
        for (let x = 0; x <= bw; x += 6) {
          const yy = ly + Math.sin(x * 0.09 + t * 1.5 + m * 0.8 + i * 0.6) * 4;
          if (x === 0) ctx.moveTo(bx + x, yy); else ctx.lineTo(bx + x, yy);
        }
        ctx.stroke();
      }
      const edge = ctx.createLinearGradient(bx, 0, bx + bw, 0);
      edge.addColorStop(0, 'rgba(4,6,10,.5)');
      edge.addColorStop(0.24, 'rgba(4,6,10,0)');
      edge.addColorStop(0.76, 'rgba(4,6,10,0)');
      edge.addColorStop(1, 'rgba(4,6,10,.55)');
      ctx.fillStyle = edge;
      ctx.fillRect(bx, top, bw, bh);
      ctx.restore();

      rr(bx, top, bw, bh, Math.min(bw * 0.46, 24));
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = 'rgba(244,244,241,.42)';
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx + bw * 0.28, top + 7);
      ctx.lineTo(bx + bw * 0.72, top + 7);
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(255,255,255,.55)';
      ctx.stroke();
    }

    /* two low tide ribbons in front */
    ctx.globalCompositeOperation = 'lighter';
    for (let w = 0; w < 2; w += 1) {
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 12) {
        const y = H * (0.84 + w * 0.05) + Math.sin(x * 0.008 + t * (0.9 + w * 0.4) + w * 1.8) * (8 + w * 5) + Math.sin(x * 0.021 - t * 0.6) * 3.5;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = w === 0 ? 'rgba(' + COOL + ',0.14)' : 'rgba(' + WARM + ',0.1)';
      ctx.fill();
    }

    for (let s = 0; s < 30; s += 1) {
      const sx = ((s * 977 + t * 14 * ((s % 3) + 1)) % (W + 40)) - 20;
      const sy = H * 0.2 + ((s * 331) % Math.round(H * 0.6)) + Math.sin(t + s) * 6;
      const a = Math.max(0, 0.14 + 0.16 * Math.sin(t * 1.4 + s * 2.3));
      ctx.fillStyle = s % 4 === 0 ? 'rgba(244,244,241,' + a.toFixed(3) + ')' : 'rgba(' + COOL + ',' + a.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(sx, sy, 1 + (s % 3) * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function paintTilt() {
    const deg = tilt * 14;
    tiltEl.textContent = (deg >= 0 ? '+' : '') + deg.toFixed(1) + '°';
  }

  function measure() {
    const r = stage.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(80, r.width);
    H = Math.max(80, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(clock);
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    tilt += (tiltTarget - tilt) * Math.min(1, dt * 5.5);
    draw(clock);
    paintTilt();
    if (visible) raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || !visible || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    tiltTarget = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2));
    if (reduce) { tilt = tiltTarget; draw(clock); paintTilt(); } else start();
  });
  stage.addEventListener('pointerleave', () => { tiltTarget = 0; });

  measure();
  paintTilt();
  if (reduce) {
    draw(1.5);
  } else {
    start();
  }

  if (window.ResizeObserver) { const ro = new window.ResizeObserver(measure); ro.observe(stage); }
  else window.addEventListener('resize', measure);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.01 });
    io.observe(stage);
  }
})();

/* ---------- boot ---------- */

components.forEach((mod, index) => buildCard(mod, index));
watchCards();
applyFilters();
paintProgress();

window.__fxPack = {
  components: components.length,
  groups: groups.length,
  cards,
  instances,
  mountAll,
  mountCard,
  destroyCard,
  unmountAll,
  openCode,
  closeCode,
  filterGroup(id) {
    filtering.group = id;
    syncPills();
    applyFilters();
  },
  search(text) {
    searchEl.value = text;
    filtering.q = text.trim();
    applyFilters();
  },
  get mounted() { return instances.size; },
  get drawerOpen() { return drawer.classList.contains('is-open'); },
  get activeSlug() { return activeSlug; },
  get activeStack() { return activeStack; }
};

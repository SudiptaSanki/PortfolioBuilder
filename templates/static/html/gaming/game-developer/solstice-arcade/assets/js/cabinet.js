/* Interactive isometric trophy cabinet */
import { drawCabinet, TONES } from './iso.js';
import { TROPHIES, RARITY_LABEL } from './data.js';
import { Sound, toast, reduceMotion, clamp } from './site.js';

const canvas = document.getElementById('cabinet-canvas');
if (canvas) {
  const wrap = canvas.parentElement;
  const detail = document.querySelector('[data-cd]');
  const indexWrap = document.querySelector('[data-cindex]');
  const live = document.querySelector('[data-cab-live]');
  const chips = Array.from(document.querySelectorAll('[data-filter]'));
  const ctx = canvas.getContext('2d');

  const tones = TROPHIES.map((t) => TONES[t.rarity] || TONES.standard);
  const kinds = TROPHIES.map((t) => t.kind);
  const earned = TROPHIES.map((t) => t.earned);

  let selected = 0;
  let hover = -1;
  let filter = 'all';
  let hits = [];
  let w = 0, h = 0, visible = false;
  const pinned = new Set();

  const dimmedFor = (f) => TROPHIES.map((t) => {
    if (f === 'all') return false;
    if (f === 'earned') return !t.earned;
    if (f === 'locked') return t.earned;
    return true;
  });

  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    render(performance.now());
  }

  function render(t) {
    if (!w || !h) return;
    hits = drawCabinet(ctx, w, h, {
      hoverIndex: hover, activeIndex: selected,
      tones, kinds, earned, time: t, dimmed: dimmedFor(filter)
    });
  }

  function rarityBadge(t) {
    return `<span class="rarity r-${t.rarity}">${RARITY_LABEL[t.rarity]}</span>`;
  }

  function renderDetail() {
    const t = TROPHIES[selected];
    const shelf = Math.floor(selected / 6) + 1;
    const progress = t.earned ? '' : `
      <div class="cd-progress" role="img" aria-label="Progress ${t.progress} percent"><i style="width:${t.progress}%"></i></div>`;
    detail.innerHTML = `
      <div class="cd-top">${rarityBadge(t)}<span class="mono">${String(selected + 1).padStart(2, '0')} / 18</span></div>
      <div class="cd-name">${t.name}</div>
      <p class="cd-desc">${t.desc}</p>
      <div class="cd-meta">
        <span>Shelf <b>${shelf}</b></span>
        <span>${t.earned ? t.date : `Locked <b>${t.progress}%</b>`}</span>
        <span><b>${t.hours}</b> hrs</span>
      </div>
      ${progress}`;
    if (live) {
      live.textContent = `${t.name}, ${RARITY_LABEL[t.rarity]}${t.earned ? ', earned ' + t.date : ', locked, ' + t.progress + ' percent'}`;
    }
  }

  function buildIndex() {
    indexWrap.innerHTML = TROPHIES.map((t, i) => `
      <button type="button" data-idx="${i}" aria-pressed="${i === selected}" class="${t.earned ? '' : 'is-locked'}">
        <span class="ci-idx">${String(i + 1).padStart(2, '0')} · ${({ standard: 'STD', rare: 'RARE', epic: 'EPIC', mythic: 'MYTH' })[t.rarity]}</span>
        <span class="ci-name">${t.name}</span>
      </button>`).join('');
    indexWrap.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => select(Number(b.dataset.idx)));
    });
  }

  function syncIndex() {
    indexWrap.querySelectorAll('button').forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === selected));
    });
  }

  function select(i, fromPointer = false) {
    selected = i;
    syncIndex();
    renderDetail();
    render(performance.now());
    const t = TROPHIES[i];
    Sound.chime('pick');
    if (t.earned && !pinned.has(t.id)) {
      pinned.add(t.id);
      toast('Trophy pinned', `${t.name} · ${RARITY_LABEL[t.rarity]} · ${t.date}`, 'trophy');
    } else if (!t.earned && !fromPointer) {
      toast('Still locked', `${t.name} · ${t.progress}% complete`, 'info');
    }
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filter = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      render(performance.now());
      Sound.chime('step');
      const count = filter === 'all' ? 18 : filter === 'earned' ? TROPHIES.filter((t) => t.earned).length : TROPHIES.filter((t) => !t.earned).length;
      toast(`${count} ${filter === 'all' ? 'slots on the wall' : filter + ' trophies'}`, filter === 'all' ? 'Every plinth, lit and unlit.' : 'Dimmed slots still open.', 'step', 3200);
    });
  });

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    let best = -1;
    let bestD = Infinity;
    hits.forEach((hit, i) => {
      const d = Math.hypot(hit.x - x, hit.y - y);
      if (d < hit.r * 1.5 && d < bestD) { bestD = d; best = i; }
    });
    if (best !== hover) {
      hover = best;
      canvas.style.cursor = hover > -1 ? 'pointer' : 'default';
      render(performance.now());
    }
  });
  canvas.addEventListener('pointerleave', () => {
    hover = -1;
    canvas.style.cursor = 'default';
    render(performance.now());
  });
  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    let best = hover;
    let bestD = Infinity;
    hits.forEach((hit, i) => {
      const d = Math.hypot(hit.x - x, hit.y - y);
      if (d < hit.r * 1.6 && d < bestD) { bestD = d; best = i; }
    });
    if (best > -1) select(best, true);
  });
  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); select(clamp(selected + 1, 0, 17)); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); select(clamp(selected - 1, 0, 17)); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(hover > -1 ? hover : selected); }
  });

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (visible) render(performance.now());
  }, { threshold: 0.05 }).observe(canvas);

  buildIndex();
  renderDetail();
  resize();

  if (!reduceMotion.matches) {
    const loop = (t) => {
      if (visible) render(t);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

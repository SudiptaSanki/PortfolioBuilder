/* Mersi Spatial / home: split-clip dual slider, pinned horizontal track, ledger. */
import { PROJECTS, HERO_IDS, byId } from './data.js';
import { drawing } from './drawings.js';
import { $, $$, clamp, boot, initSpec } from './site.js';

boot();

/* ==========================================================================
   DUAL SLIDER
   ========================================================================== */
const hero = $('[data-hero]');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const KINDS = ['plan', 'section'];
const TOTAL = HERO_IDS.length;
let cur = 0;
let token = 0;

function buildHero() {
  KINDS.forEach((kind) => {
    const wrap = $(`[data-slides="${kind}"]`);
    if (!wrap) return;
    wrap.innerHTML = HERO_IDS.map((id, i) => {
      const p = byId(id);
      const label = kind === 'plan' ? `Plan of ${p.name}` : `Section of ${p.name}`;
      return `<article class="slide${i === 0 ? ' is-live' : ''}" data-i="${i}" aria-hidden="true">
        <div class="slide__art">${drawing(id, kind, { label })}</div>
      </article>`;
    }).join('');
  });

  const dots = $('[data-dots]');
  if (dots) {
    dots.innerHTML = HERO_IDS.map((id, i) => {
      const p = byId(id);
      return `<button type="button" data-dot="${i}" data-active="${i === 0}" aria-label="Show ${p.name}" aria-pressed="${i === 0}"></button>`;
    }).join('');
    $$('[data-dot]', dots).forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.dot))));
  }
  const total = $('[data-total]');
  if (total) total.textContent = String(TOTAL).padStart(2, '0');
}

function paintCaptions(i) {
  const p = byId(HERO_IDS[i]);
  const set = (sel, val) => {
    const el = $(sel);
    if (el) el.textContent = val;
  };
  set('[data-cap="name"]', p.name);
  set('[data-cap="type"]', p.type);
  set('[data-cap="sub"]', p.summary);
  set('[data-duo-name]', p.name);
  set('[data-duo-meta]', `${p.typology} / ${p.city}`);
  set('[data-cur]', p.no);
  set('[data-sheet]', `Sheet ${p.no} / ${String(TOTAL).padStart(2, '0')}`);
  const specs = $('[data-specs]');
  if (specs) {
    const rows = [
      ['Area', p.area],
      ['Status', p.status],
      ['Year', p.year],
      ['Type', p.typology]
    ];
    specs.innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  }
  $$('[data-dot]').forEach((b, n) => {
    b.dataset.active = String(n === i);
    b.setAttribute('aria-pressed', String(n === i));
  });
}

function go(next) {
  const target = ((next % TOTAL) + TOTAL) % TOTAL;
  if (target === cur) return;
  const run = (token += 1);
  const duration = reduce ? 0 : 800;

  KINDS.forEach((kind) => {
    const slides = $$(`[data-slides="${kind}"] .slide`);
    const out = slides[cur];
    const inn = slides[target];
    if (!out || !inn) return;
    inn.classList.add('is-live', 'is-in');
    inn.style.zIndex = '3';
    out.style.zIndex = '1';
    void inn.offsetWidth;
    setTimeout(() => {
      if (run !== token) return;
      slides.forEach((s, n) => {
        s.classList.toggle('is-live', n === target);
        s.classList.remove('is-in');
        s.style.zIndex = '';
      });
    }, duration);
  });

  cur = target;
  paintCaptions(cur);
}

function wireHero() {
  const prev = $('[data-prev]');
  const next = $('[data-next]');
  if (prev) prev.addEventListener('click', () => go(cur - 1));
  if (next) next.addEventListener('click', () => go(cur + 1));

  /* keyboard: only while the hero is on screen and focus is not in a field */
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (['input', 'textarea', 'select'].includes(tag)) return;
    const rect = hero.getBoundingClientRect();
    const visible = rect.bottom > 120 && rect.top < window.innerHeight - 120;
    if (!visible) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(cur - 1);
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(cur + 1);
    }
  });

  /* pointer swipe */
  let sx = 0;
  let sy = 0;
  let down = false;
  hero.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    down = true;
    sx = e.clientX;
    sy = e.clientY;
  });
  hero.addEventListener('pointerup', (e) => {
    if (!down) return;
    down = false;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) go(cur + (dx < 0 ? 1 : -1));
  });
  hero.addEventListener('pointercancel', () => {
    down = false;
  });
}

if (hero) {
  buildHero();
  paintCaptions(0);
  wireHero();
}

/* ==========================================================================
   PINNED HORIZONTAL TRACK
   ========================================================================== */
const trackSec = $('[data-track]');
if (trackSec) {
  const track = $('.h-track', trackSec);
  const viewport = $('.track__viewport', trackSec);
  const fill = $('[data-track-fill]', trackSec);
  const pct = $('[data-track-pct]', trackSec);
  const plateNo = $('[data-track-plate]', trackSec);
  const mobileRail = $('[data-mobile-rail]', trackSec);
  const isMobile = () => window.matchMedia('(max-width: 768px)').matches;
  const TOTAL_PLATES = $$('.plate', trackSec).length || 5;

  let maxX = 0;
  let x = 0;
  let skew = 0;
  let active = true;
  let raf = 0;

  const measure = () => {
    maxX = Math.max(0, track.scrollWidth - viewport.clientWidth);
  };

  const paint = () => {
    const rect = trackSec.getBoundingClientRect();
    const run = Math.max(1, trackSec.offsetHeight - window.innerHeight);
    const p = clamp(-rect.top / run, 0, 1);
    const target = p * maxX;
    const v = target - x;
    x += v * 0.18;
    if (Math.abs(v) < 0.1) x = target;
    const vel = v * 0.18;
    skew = clamp(skew * 0.86 - vel * 0.055, -3.2, 3.2);
    if (reduce) skew = 0;
    if (Math.abs(skew) < 0.02) skew = 0;
    track.style.transform = `translate3d(${-x.toFixed(2)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
    if (fill) fill.style.width = `${(p * 100).toFixed(1)}%`;
    if (pct) pct.textContent = String(Math.round(p * 100)).padStart(2, '0');
    if (plateNo) plateNo.textContent = `PLATE ${String(clamp(Math.round(p * (TOTAL_PLATES - 1)) + 1, 1, TOTAL_PLATES)).padStart(2, '0')}`;
    raf = requestAnimationFrame(paint);
  };

  const start = () => {
    if (!raf && active) raf = requestAnimationFrame(paint);
  };
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  const mobilePaint = () => {
    if (!mobileRail) return;
    const p = track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth);
    const w = Math.max(18, (track.clientWidth / track.scrollWidth) * 100);
    mobileRail.style.width = `${w}%`;
    mobileRail.style.left = `${clamp(p, 0, 1) * (100 - w)}%`;
  };

  window.addEventListener('resize', () => {
    measure();
    if (isMobile()) {
      stop();
      track.style.transform = '';
      mobilePaint();
    } else {
      start();
    }
  });
  track.addEventListener('scroll', () => {
    if (isMobile()) mobilePaint();
  }, { passive: true });

  measure();
  mobilePaint();
  if (!isMobile()) start();

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        active = entry.isIntersecting;
        if (active && !isMobile()) start();
        else stop();
      });
    },
    { rootMargin: '20% 0px 20% 0px' }
  );
  io.observe(trackSec);
  window.addEventListener('load', measure);
}

/* plate + section drawings */
$$('[data-art]').forEach((el) => {
  if (el.dataset.painted === 'true') return;
  const [id, kind] = el.dataset.art.split(':');
  el.innerHTML = drawing(id, kind || 'plan', { label: el.dataset.label || 'Architectural drawing' });
  el.dataset.painted = 'true';
});

/* ==========================================================================
   LEDGER / hover preview + drawer
   ========================================================================== */
const ghost = $('[data-ghost]');
const ledger = $('[data-ledger]');
let frame = 0;
let gx = 0;
let gy = 0;

function placeGhost(px, py) {
  if (!ghost) return;
  const w = 300;
  const h = 300;
  const pad = 14;
  let left = px + 22;
  let top = py - h * 0.55;
  if (left + w > window.innerWidth - pad) left = px - w - 22;
  left = clamp(left, pad, window.innerWidth - w - pad);
  top = clamp(top, pad + 76, window.innerHeight - h - pad);
  ghost.style.transform = `translate3d(${left}px, ${top}px, 0)`;
}

function showGhost(row, px, py) {
  if (!ghost) return;
  const p = byId(row.dataset.openSpec);
  if (!p) return;
  const art = $('.ghost__art', ghost);
  if (art.dataset.for !== p.id) {
    art.dataset.for = p.id;
    art.innerHTML = drawing(p.id, 'axon', { label: `${p.name}, massing` });
    $('.ghost__name', ghost).textContent = p.name;
    $('.ghost__meta', ghost).textContent = `${p.typology} / ${p.city} / ${p.year}`;
    $('.ghost__no', ghost).textContent = `MS-${p.no}`;
    $('.ghost__area', ghost).textContent = p.area;
  }
  ghost.dataset.show = 'true';
  placeGhost(px, py);
}

function hideGhost() {
  if (ghost) ghost.dataset.show = 'false';
}

if (ghost && ledger) {
  $$('tbody tr', ledger).forEach((row) => {
    row.addEventListener('mouseenter', (e) => {
      showGhost(row, e.clientX, e.clientY);
    });
    row.addEventListener('mousemove', (e) => {
      gx = e.clientX;
      gy = e.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        placeGhost(gx, gy);
      });
    });
    row.addEventListener('mouseleave', hideGhost);
    const btn = row.querySelector('button');
    if (btn) {
      btn.addEventListener('focus', () => {
        const r = row.getBoundingClientRect();
        showGhost(row, r.right - 120, r.top + r.height / 2);
      });
      btn.addEventListener('blur', hideGhost);
    }
  });
  window.addEventListener('scroll', hideGhost, { passive: true });
}

initSpec({ order: PROJECTS.map((p) => p.id) });

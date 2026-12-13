/* Kestrel Rail — shared shell behaviour: clock, drawer, season, toasts, reveals. */

import { SEASON_COPY } from '../data/line.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const season = {
  get current() { return document.documentElement.dataset.season || 'blizzard'; },
  copy() { return SEASON_COPY[this.current]; },
  set(next) {
    if (!SEASON_COPY[next] || next === this.current) return;
    document.documentElement.dataset.season = next;
    try { sessionStorage.setItem('kestrel-season', next); } catch (e) { /* private mode */ }
    document.querySelectorAll('[data-season-set]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.seasonSet === next));
    });
    window.dispatchEvent(new CustomEvent('kestrel:season', { detail: { season: next } }));
  },
  restore() {
    let saved = null;
    try { saved = sessionStorage.getItem('kestrel-season'); } catch (e) { /* ignore */ }
    if (saved && SEASON_COPY[saved]) {
      document.documentElement.dataset.season = saved;
      document.querySelectorAll('[data-season-set]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.seasonSet === saved));
      });
    }
  },
};

export function fmtClock(d) {
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
}

export function fmtHM(d) {
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
}

export function minutesLabel(mins) {
  const m = Math.max(0, Math.round(mins));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${String(r).padStart(2, '0')}` : `${h} h`;
}

export function hoursLabel(h) {
  const whole = Math.floor(h);
  const mins = Math.round((h - whole) * 60);
  return mins ? `${whole}h ${String(mins).padStart(2, '0')}` : `${whole}h 00`;
}

/* ---------------- toasts ---------------- */
const TOAST_ICON = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 1.6 14.2 13H1.8L8 1.6Z"/><path d="M8 6v3.2M8 11.2v.4"/></svg>';
const CHECK_ICON = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 8.6 6.2 12 13.5 4.4"/></svg>';

export function toast(message, { label = 'Platform alert', kind = 'emerald', icon = 'alert', timeout = 6200 } = {}) {
  let region = document.querySelector('.toast-stack');
  if (!region) {
    region = document.createElement('div');
    region.className = 'toast-stack';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    document.body.append(region);
  }
  while (region.children.length >= 3) region.firstElementChild.remove();

  const el = document.createElement('div');
  el.className = 'toast' + (kind === 'amber' ? ' toast--amber' : '');
  el.innerHTML = `
    <span class="toast__ico">${icon === 'check' ? CHECK_ICON : TOAST_ICON}</span>
    <span class="toast__body"><span class="toast__lab">${label}</span><span class="toast__msg">${message}</span></span>
    <button class="toast__x" type="button" aria-label="Dismiss alert"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg></button>
    <span class="toast__bar"></span>`;
  region.append(el);

  const kill = () => {
    if (el.classList.contains('is-out')) return;
    el.classList.add('is-out');
    el.addEventListener('animationend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 500);
  };
  el.querySelector('.toast__x').addEventListener('click', kill);
  setTimeout(kill, timeout);
  return el;
}

/* ---------------- drawer ---------------- */
function initDrawer() {
  const burger = document.querySelector('[data-burger]');
  const drawer = document.querySelector('[data-drawer]');
  const veil = document.querySelector('[data-veil]');
  if (!burger || !drawer || !veil) return;
  let lastFocus = null;

  const setOpen = (open) => {
    drawer.classList.toggle('is-on', open);
    veil.classList.toggle('is-on', open);
    burger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.inert = !open;
    document.body.classList.toggle('is-locked', open);
    if (open) {
      lastFocus = document.activeElement;
      setTimeout(() => drawer.querySelector('a, button')?.focus(), 60);
    } else if (lastFocus) {
      lastFocus.focus();
    }
  };

  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  veil.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-on')) setOpen(false);
    if (e.key === 'Tab' && drawer.classList.contains('is-on')) {
      const items = [...drawer.querySelectorAll('a, button')].filter((n) => !n.disabled);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 980 && drawer.classList.contains('is-on')) setOpen(false);
  });
  drawer.setAttribute('aria-hidden', 'true');
  drawer.inert = true;
  drawer._setOpen = setOpen;
}

/* ---------------- reveals ---------------- */
function initReveals() {
  const nodes = document.querySelectorAll('.rv');
  if (!nodes.length) return;
  if (reduceMotion) { nodes.forEach((n) => n.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
  nodes.forEach((n) => io.observe(n));
}

/* ---------------- header clock ---------------- */
function initClock() {
  const time = document.querySelector('[data-clock]');
  const label = document.querySelector('[data-clock-label]');
  if (label && !label.textContent.trim()) label.textContent = 'Local time';
  if (!time) return;
  const tick = () => {
    const now = new Date();
    time.textContent = fmtClock(now);
    time.setAttribute('datetime', now.toISOString());
    time.title = now.toLocaleString();
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------------- season controls ---------------- */
function initSeason() {
  document.querySelectorAll('[data-season-set]').forEach((b) => {
    b.addEventListener('click', () => {
      season.set(b.dataset.seasonSet);
      toast(
        b.dataset.seasonSet === 'blizzard'
          ? 'Season set to <b>Winter blizzard</b> — two services holding for snow clearing.'
          : 'Season set to <b>Clear starlight</b> — timetable restored, aurora above 1,600 m.',
        { label: 'Season board', icon: 'check' }
      );
    });
  });
}

export function initSite() {
  season.restore();
  initClock();
  initDrawer();
  initSeason();
  initReveals();
  const yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = String(new Date().getFullYear());
}

export { reduceMotion };

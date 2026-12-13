/* Soraia Glass — shared behaviour: sticky header, drawer, reveal observer,
   kiln toasts and the non-blocking glass-harp chime. */

(function () {
  'use strict';

  const doc = document;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- header ---------------- */
  const header = doc.querySelector('[data-header]');
  if (header) {
    const onScroll = () => {
      header.dataset.scrolled = window.scrollY > 12 ? 'true' : 'false';
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- drawer ---------------- */
  const drawer = doc.querySelector('[data-drawer]');
  const menuOpen = doc.querySelector('[data-menu-open]');
  const menuClose = doc.querySelector('[data-menu-close]');
  let lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = doc.activeElement;
    drawer.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    doc.body.dataset.locked = 'true';
    if (menuOpen) menuOpen.setAttribute('aria-expanded', 'true');
    const first = drawer.querySelector('[data-menu-close]');
    if (first) window.setTimeout(() => first.focus(), 180);
  }
  function closeDrawer(returnFocus = true) {
    if (!drawer) return;
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    delete doc.body.dataset.locked;
    if (menuOpen) menuOpen.setAttribute('aria-expanded', 'false');
    if (returnFocus && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (menuOpen) menuOpen.addEventListener('click', openDrawer);
  if (menuClose) menuClose.addEventListener('click', () => closeDrawer());
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeDrawer(false);
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => closeDrawer(false));
    });
  }
  doc.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.dataset.open === 'true') {
      closeDrawer();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 900 && drawer && drawer.dataset.open === 'true') closeDrawer(false);
  });

  /* ---------------- reveal ---------------- */
  const revealEls = doc.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-in'));
    }
  }

  /* ---------------- year ---------------- */
  doc.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------------- toasts ---------------- */
  const stack = doc.querySelector('[data-toast-stack]');
  const seen = new Set();

  function closeToast(el) {
    if (!el || el.dataset.leaving) return;
    el.dataset.leaving = 'true';
    window.setTimeout(() => el.remove(), reduce.matches ? 0 : 340);
  }

  function toast(opts) {
    if (!stack) return;
    const key = opts.key || opts.head || '';
    if (key && seen.has(key)) return;
    if (key) seen.add(key);

    const el = doc.createElement('div');
    el.className = 'toast';
    el.dataset.leaving = 'false';
    el.innerHTML =
      '<p class="toast__head"></p>' +
      '<button class="toast__close" type="button" aria-label="Dismiss notification">' +
      '<svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M1 1l9 9M10 1l-9 9" stroke="currentColor" stroke-width="1.4"/></svg>' +
      '</button>' +
      '<p class="toast__body"></p>';
    el.querySelector('.toast__head').textContent = opts.head || 'Kiln 02';
    el.querySelector('.toast__body').innerHTML = opts.body || '';
    el.querySelector('.toast__close').addEventListener('click', () => closeToast(el));
    stack.prepend(el);

    const live = stack.querySelectorAll('.toast:not([data-leaving="true"])');
    if (live.length > 3) closeToast(live[live.length - 1]);

    const ms = opts.timeout === 0 ? 0 : (opts.timeout || 6200);
    if (ms) window.setTimeout(() => closeToast(el), ms);
    return el;
  }

  /* ---------------- glass-harp chime (Web Audio, non-blocking) ---------------- */
  const soundBtn = doc.querySelector('[data-sound-toggle]');
  const soundLabel = doc.querySelector('[data-sound-label]');
  let ctx = null;
  let master = null;
  let soundOn = false;
  const notes = [1046.5, 1174.66, 1396.91, 1567.98, 1760.0, 2093.0];

  function ensureAudio() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.16;
      master.connect(ctx.destination);
      return true;
    } catch (err) {
      ctx = null;
      return false;
    }
  }

  function strike(freq, opts) {
    if (!soundOn || !ensureAudio()) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const t = ctx.currentTime + (opts && opts.delay ? opts.delay : 0);
    const dur = (opts && opts.dur) || 1.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime((opts && opts.gain) || 0.5, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(master);

    [1, 2.02, 3.01].forEach((mult, i) => {
      const o = ctx.createOscillator();
      o.type = i === 0 ? 'sine' : 'triangle';
      o.frequency.value = freq * mult;
      const og = ctx.createGain();
      og.gain.value = i === 0 ? 1 : 0.16 / i;
      o.connect(og).connect(g);
      o.start(t);
      o.stop(t + dur + 0.05);
    });
  }

  function chime(kind) {
    if (!soundOn) return;
    if (kind === 'row') {
      strike(notes[2], { gain: 0.32, dur: 1.4 });
      strike(notes[4], { gain: 0.16, dur: 1.2, delay: 0.055 });
    } else if (kind === 'confirm') {
      strike(notes[0], { gain: 0.3, dur: 1.8 });
      strike(notes[3], { gain: 0.28, dur: 1.9, delay: 0.09 });
      strike(notes[5], { gain: 0.18, dur: 2.1, delay: 0.19 });
    } else if (kind === 'alert') {
      strike(notes[1], { gain: 0.26, dur: 1.5 });
      strike(notes[5], { gain: 0.14, dur: 1.2, delay: 0.12 });
    } else {
      strike(notes[3], { gain: 0.26, dur: 1.5 });
    }
  }

  function setSound(on) {
    soundOn = !!on;
    if (soundBtn) soundBtn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    if (soundLabel) soundLabel.textContent = soundOn ? 'Sound on' : 'Sound off';
    if (soundOn) {
      ensureAudio();
      chime('confirm');
    } else if (ctx && ctx.state === 'running') {
      ctx.suspend().catch(() => {});
    }
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', () => setSound(!soundOn));
  }

  /* ---------------- export ---------------- */
  window.Soraia = { toast, closeToast, chime, setSound, isSoundOn: () => soundOn, reduce };
})();

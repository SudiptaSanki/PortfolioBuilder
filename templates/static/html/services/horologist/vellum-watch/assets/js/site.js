/* Vellum Watch — shared behaviour: header, drawer, chapter rail, reveals, toasts. */

(function () {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const V = window.VELLUM = window.VELLUM || {};
  V.reduce = function () { return reduce.matches; };

  document.documentElement.classList.remove('no-js');

  /* ---------- header ---------- */
  const header = document.querySelector('[data-header]');
  const onScroll = () => {
    if (!header) return;
    header.dataset.scrolled = window.scrollY > 24 ? 'true' : 'false';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile drawer ---------- */
  const drawer = document.querySelector('[data-drawer]');
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');

  function focusables(root) {
    return Array.from(root.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter(el => el.offsetParent !== null || el === document.activeElement);
  }

  let lastFocus = null;
  function setDrawer(open) {
    if (!drawer || !openBtn) return;
    drawer.dataset.open = open ? 'true' : 'false';
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      lastFocus = document.activeElement;
      const f = focusables(drawer);
      if (f[0]) f[0].focus();
    } else if (lastFocus) {
      lastFocus.focus();
    }
  }

  if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (link) setDrawer(false);
    });
    document.addEventListener('keydown', (e) => {
      if (drawer.dataset.open !== 'true') return;
      if (e.key === 'Escape') { e.preventDefault(); setDrawer(false); return; }
      if (e.key === 'Tab') {
        const f = focusables(drawer);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && drawer && drawer.dataset.open === 'true') setDrawer(false);
  });

  /* ---------- chapter rail ---------- */
  const rail = document.querySelector('[data-rail]');
  if (rail) {
    const items = Array.from(rail.querySelectorAll('.rail-item'));
    const sections = items.map(it => document.getElementById(it.dataset.target)).filter(Boolean);
    const progress = rail.querySelector('[data-rail-progress]');
    const count = rail.querySelector('[data-rail-count]');
    const total = String(items.length).padStart(2, '0');

    const setCurrent = (idx) => {
      items.forEach((it, i) => {
        if (i === idx) it.setAttribute('aria-current', 'true');
        else it.removeAttribute('aria-current');
        const tick = it.querySelector('.rail-tick');
        if (tick) tick.setAttribute('aria-hidden', 'true');
      });
      if (count) count.textContent = String(idx + 1).padStart(2, '0') + ' / ' + total;
    };

    items.forEach((it, i) => {
      const label = it.querySelector('.rail-label');
      if (label) it.setAttribute('aria-label', 'Chapter ' + String(i + 1).padStart(2, '0') + ': ' + label.textContent.trim());
      it.addEventListener('click', () => {
        const target = document.getElementById(it.dataset.target);
        if (!target) return;
        const top = target.getBoundingClientRect().top + window.scrollY - (window.innerWidth > 900 ? 76 : 68) + 1;
        window.scrollTo({ top, behavior: reduce.matches ? 'auto' : 'smooth' });
        setCurrent(items.indexOf(it));
      });
    });

    if ('IntersectionObserver' in window && sections.length) {
      const io = new IntersectionObserver((entries) => {
        const visible = entries.filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setCurrent(sections.indexOf(visible.target));
      }, { rootMargin: '-38% 0px -52% 0px', threshold: [0, 0.2, 0.6, 1] });
      sections.forEach(s => io.observe(s));
    }

    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      if (!progress) return;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      const span = progress.parentElement.getBoundingClientRect().height - 176;
      progress.style.height = Math.max(0, p * span) + 'px';
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); }
    }, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
    setCurrent(0);
  }

  /* ---------- reveals ---------- */
  const reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      const rio = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.dataset.in = 'true'; rio.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.06 });
      reveals.forEach(el => rio.observe(el));
    } else {
      reveals.forEach(el => { el.dataset.in = 'true'; });
    }
  }

  /* ---------- toasts ---------- */
  const region = document.querySelector('[data-toasts]');
  let live = [];

  function dismissToast(el) {
    if (!el || el.dataset.leaving === 'true') return;
    el.dataset.leaving = 'true';
    if (el._timer) clearTimeout(el._timer);
    if (el._hideTimer) clearTimeout(el._hideTimer);
    el.style.transition = 'opacity 200ms ease, transform 200ms ease';
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    el._hideTimer = setTimeout(() => {
      el.remove();
      live = live.filter(x => x !== el);
    }, 210);
  }

  function toast(opts) {
    if (!region) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.innerHTML =
      '<svg class="t-ic" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">' +
      '<circle cx="10" cy="10" r="7.5"/><path d="M10 6v4.5l3 1.8"/></svg>' +
      '<div class="t-body"><span class="t-title"></span><span class="t-text"></span></div>' +
      '<button class="t-close" type="button" aria-label="Dismiss">×</button>';
    el.querySelector('.t-title').textContent = opts.title || 'Bench note';
    el.querySelector('.t-text').textContent = opts.text || '';
    el.querySelector('.t-close').addEventListener('click', () => dismissToast(el));

    region.appendChild(el);
    live.push(el);
    while (live.length > 2) dismissToast(live[0]);

    const wait = opts.duration || 6000;
    let remaining = wait, start = Date.now();
    const arm = () => {
      start = Date.now();
      el._timer = setTimeout(() => dismissToast(el), remaining);
    };
    arm();

    const pause = () => {
      if (!el._timer) return;
      clearTimeout(el._timer);
      el._timer = null;
      remaining -= Date.now() - start;
      if (remaining < 1200) remaining = 1200;
    };
    const resume = () => { if (!el._timer && elapsedRunning(el)) arm(); };
    const elapsedRunning = (node) => !node._paused && document.visibilityState === 'visible';
    el.addEventListener('mouseenter', () => { el._paused = true; pause(); });
    el.addEventListener('mouseleave', () => { el._paused = false; resume(); });
    el.addEventListener('focusin', () => { el._paused = true; pause(); });
    el.addEventListener('focusout', () => { el._paused = false; resume(); });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') pause();
      else if (!el._paused) resume();
    });
    return el;
  }

  V.toast = toast;
  V.dismissToast = dismissToast;

  /* ---------- footnote year ---------- */
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();

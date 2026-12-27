/* VELA CONSERVATORY — shared behaviour: header, drawer, reveal, depth stage, clock */
(() => {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ------------------------------------------------------------- header stuck */
  const head = $('.site-head');
  if (head) {
    const onScroll = () => head.classList.toggle('is-stuck', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------- drawer */
  const drawer = $('[data-drawer]');
  const burger = $('[data-burger]');
  let drawerReturn = null;

  const focusables = (root) =>
    $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', root)
      .filter((el) => el.offsetParent !== null || el === document.activeElement);

  function openDrawer() {
    if (!drawer) return;
    drawerReturn = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (burger) burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    const panel = $('.drawer__panel', drawer);
    const first = focusables(panel)[0];
    window.setTimeout(() => (first || panel).focus(), 120);
  }

  function closeDrawer(returnFocus = true) {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-open');
    document.body.style.overflow = '';
    if (returnFocus && drawerReturn) drawerReturn.focus();
  }

  if (burger) burger.addEventListener('click', () => {
    drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
  });

  if (drawer) {
    $$('[data-drawer-close]', drawer).forEach((el) => el.addEventListener('click', () => closeDrawer()));
    drawer.addEventListener('click', (e) => { if (e.target.classList.contains('drawer__veil')) closeDrawer(); });

    drawer.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      const items = focusables($('.drawer__panel', drawer));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) closeDrawer();
  });

  let rt = null;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (window.innerWidth > 900) closeDrawer(false);
    }, 180);
  });

  /* ------------------------------------------------------------- reveal */
  const revealEls = $$('[data-reveal]');
  if (revealEls.length) {
    if (reduce.matches) {
      revealEls.forEach((el) => el.classList.add('is-in'));
    } else {
      let pending = revealEls.slice();
      let queued = false;
      const check = () => {
        queued = false;
        const vh = window.innerHeight;
        pending = pending.filter((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < vh * 0.94 && r.bottom > -40) {
            el.classList.add('is-in');
            return false;
          }
          return true;
        });
      };
      const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
      check();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      window.addEventListener('load', () => { check(); requestAnimationFrame(check); });
      reduce.addEventListener?.('change', (e) => {
        if (e.matches) revealEls.forEach((el) => el.classList.add('is-in'));
      });
    }
  }

  /* ------------------------------------------------------------- depth stage */
  const stage = $('[data-stage]');
  if (stage && !reduce.matches) {
    const inner = $('.stage__inner', stage);
    let tiltX = 0, tiltY = 0, curX = 0, curY = 0, scrolled = 0, frame = null, active = true;

    const apply = () => {
      frame = null;
      curX += (tiltX - curX) * 0.09;
      curY += (tiltY - curY) * 0.09;
      inner.style.transform = `rotateX(${curX.toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg)`;
      if (Math.abs(tiltX - curX) > 0.02 || Math.abs(tiltY - curY) > 0.02) schedule();
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(apply); };

    stage.addEventListener('pointermove', (e) => {
      if (!active) return;
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tiltY = px * 7;
      tiltX = -py * 5;
      schedule();
    });

    stage.addEventListener('pointerleave', () => { tiltX = 0; tiltY = 0; schedule(); });

    const onScroll = () => {
      const r = stage.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (0 - r.top) / (r.height * 1.1)));
      scrolled = p.toFixed(3);
      stage.style.setProperty('--py', `${(p * 46).toFixed(1)}px`);
      stage.style.setProperty('--ty', `${(p * -58).toFixed(1)}px`);
      stage.style.setProperty('--ly', `${(p * -104).toFixed(1)}px`);
      stage.style.setProperty('--ly2', `${(p * -66).toFixed(1)}px`);
      stage.style.setProperty('--scroll', scrolled);
      stage.style.setProperty('--dof', `${(p * 2.2).toFixed(2)}px`);
      stage.style.setProperty('--dof3', `${(p * 0.9).toFixed(2)}px`);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    reduce.addEventListener?.('change', (e) => {
      active = !e.matches;
      if (e.matches) { inner.style.transform = ''; }
    });
  }

  /* ------------------------------------------------------------- plate parallax (light) */
  const parallaxEls = $$('[data-parallax]');
  if (parallaxEls.length && !reduce.matches) {
    let tick = null;
    const run = () => {
      tick = null;
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        const amt = Number(el.dataset.parallax || 14);
        el.style.transform = `translate3d(0, ${(p * amt).toFixed(2)}px, 0) scale(1.06)`;
      });
    };
    const onScroll = () => { if (!tick) tick = requestAnimationFrame(run); };
    run();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }

  /* ------------------------------------------------------------- opening state */
  const OPEN = { 0: false, 1: false, 2: true, 3: true, 4: true, 5: true, 6: true }; // Mon closed, Tue by appointment
  const now = new Date();
  const stateEls = $$('[data-open-state]');
  if (stateEls.length) {
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    let label = 'Closed today';
    if (OPEN[day] && mins >= 480 && mins < 1020) label = 'Open now';
    else if (OPEN[day] && mins < 480) label = 'Opens 08:00';
    else if (day === 2) label = 'Roasting day';
    stateEls.forEach((el) => { el.textContent = label; });
  }

  const todayRows = $$('[data-day]');
  if (todayRows.length) {
    const names = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const today = names[now.getDay()];
    todayRows.forEach((row) => {
      if (row.dataset.day === today) row.setAttribute('data-today', 'true');
    });
  }

  const yearEls = $$('[data-year]');
  yearEls.forEach((el) => { el.textContent = String(now.getFullYear()); });

  /* expose a couple of helpers to page scripts */
  window.VELA = {
    reduce, $, $$,
    money: (n) => `£${n.toFixed(2)}`,
    focusables,
  };
})();

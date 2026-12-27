/* Kuroda Atelier — shared behaviour
   Header state · mobile drawer (Escape + focus return) · reveal · counters ·
   hero parallax (scroll + pointer) · technical HUD readouts */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReduced = () => reduceMotion.matches;

  /* ------------------------------------------------------------- header -- */
  const header = document.querySelector('[data-header]');
  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle('is-solid', window.scrollY > 40);
  };
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ------------------------------------------------------------- drawer -- */
  const drawer = document.getElementById('drawer');
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');
  let lastFocus = null;

  const focusables = () =>
    drawer ? Array.from(drawer.querySelectorAll('a[href], button:not([disabled])')) : [];

  function openDrawer() {
    if (!drawer || !openBtn) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    drawer.removeAttribute('inert');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    const first = focusables()[0];
    if (first) window.setTimeout(() => first.focus(), 120);
  }

  function closeDrawer(returnFocus) {
    if (!drawer || !openBtn || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    if (returnFocus !== false) {
      (lastFocus && document.contains(lastFocus) ? lastFocus : openBtn).focus();
    }
  }

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', () => closeDrawer(true));

  if (drawer) {
    drawer.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => closeDrawer(false))
    );

    document.addEventListener('keydown', (e) => {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer(true);
        return;
      }
      if (e.key === 'Tab') {
        const list = focusables();
        if (!list.length) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024 && drawer.classList.contains('is-open')) closeDrawer(false);
    });
  }

  /* ------------------------------------------------------------- reveal -- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if (!('IntersectionObserver' in window) || prefersReduced()) {
      revealEls.forEach((el) => el.classList.add('in'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ----------------------------------------------------------- counters -- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const runCount = (el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const decimals = (el.getAttribute('data-count').split('.')[1] || '').length;
      const comma = el.getAttribute('data-format') === 'comma';
      const fmt = (v) => (comma ? Math.round(v).toLocaleString('en-US') : v.toFixed(decimals));
      if (prefersReduced()) {
        el.textContent = fmt(target);
        return;
      }
      const dur = 1100;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io2 = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCount(entry.target);
            io2.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => io2.observe(el));
  }

  /* ------------------------------------------------------------ parallax -- */
  const stages = Array.from(document.querySelectorAll('[data-stage]'));
  if (stages.length && !prefersReduced()) {
    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;
    let running = false;

    const hudDepth = document.querySelector('[data-depth-readout]');
    const hudShift = document.querySelector('[data-shift-readout]');

    const frame = () => {
      const vh = window.innerHeight;
      stages.forEach((stage) => {
        const rect = stage.getBoundingClientRect();
        const stageTop = rect.top + window.scrollY;
        const origin = stageTop - vh * 0.3;
        const raw = (window.scrollY - origin) / rect.height;
        const p = Math.max(0, Math.min(1.12, raw));
        stage.style.setProperty('--p', p.toFixed(4));
        if (stage.hasAttribute('data-stage-hud')) {
          const depth = Math.round(Math.max(0, Math.min(1, raw)) * 100);
          if (hudDepth) hudDepth.textContent = String(depth).padStart(3, '0') + '%';
          if (hudShift) hudShift.textContent = (Math.round(Math.max(0, Math.min(1, raw)) * 205)).toString().padStart(3, '0') + 'PX';
        }
      });
      tmx += (mx - tmx) * 0.08;
      tmy += (my - tmy) * 0.08;
      stages.forEach((stage) => {
        stage.style.setProperty('--mx', tmx.toFixed(4));
        stage.style.setProperty('--my', tmy.toFixed(4));
      });
      if (Math.abs(mx - tmx) > 0.001 || Math.abs(my - tmy) > 0.001) {
        requestAnimationFrame(frame);
      } else {
        running = false;
      }
    };

    const kick = () => {
      if (!running) {
        running = true;
        requestAnimationFrame(frame);
      }
    };

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
      kick();
    }, { passive: true });
    kick();
  }

  /* ------------------------------------------------------------- year ---- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ------------------------------------------------------- accordions ---- */
  document.querySelectorAll('[data-acc]').forEach((group) => {
    group.querySelectorAll('.acc-btn').forEach((btn) => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      btn.addEventListener('click', () => {
        const open = btn.getAttribute('aria-expanded') === 'true';
        group.querySelectorAll('.acc-btn').forEach((other) => {
          if (other === btn) return;
          other.setAttribute('aria-expanded', 'false');
          const op = document.getElementById(other.getAttribute('aria-controls'));
          if (op) op.style.height = '0px';
        });
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
        panel.style.height = open ? '0px' : panel.scrollHeight + 'px';
      });
    });
    window.addEventListener('resize', () => {
      group.querySelectorAll('.acc-btn[aria-expanded="true"]').forEach((btn) => {
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (panel) panel.style.height = panel.scrollHeight + 'px';
      });
    });
  });

  window.KURODA_UI = { closeDrawer, prefersReduced };
})();

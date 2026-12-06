/* Kintaro Atelier — shared behaviour: menu, blinds, collection pin, exploded view, reveals. */
(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = () => window.innerWidth > 900;

  /* ---------- mobile drawer ---------- */
  const menuBtn = document.querySelector('.menu-btn');
  const drawer = document.getElementById('drawer');

  if (menuBtn && drawer) {
    const closeBtn = drawer.querySelector('.drawer-close');
    const setOpen = (open) => {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('is-locked', open);
      if (open) {
        drawer.hidden = false;
        closeBtn && closeBtn.focus({ preventScroll: true });
      } else if (desktop()) {
        drawer.hidden = true;
      }
    };

    setOpen(false);
    drawer.hidden = true;
    menuBtn.addEventListener('click', () => {
      const open = !drawer.classList.contains('is-open');
      drawer.hidden = false;
      requestAnimationFrame(() => setOpen(open));
    });
    closeBtn && closeBtn.addEventListener('click', () => setOpen(false));
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        menuBtn.focus({ preventScroll: true });
      }
    });
    window.addEventListener('resize', () => {
      if (desktop() && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  /* ---------- blinds reveal ---------- */
  const media = document.querySelector('.hero-media');
  if (media) {
    const reveal = () => {
      media.classList.remove('is-revealed');
      void media.offsetWidth;
      window.setTimeout(() => media.classList.add('is-revealed'), reduced.matches ? 0 : 140);
    };
    if (reduced.matches) media.classList.add('is-revealed');
    else window.setTimeout(reveal, 90);

    const replay = media.querySelector('.replay');
    replay && replay.addEventListener('click', reveal);
  }

  /* ---------- horizontal collection track ---------- */
  const pin = document.querySelector('.pin');
  const track = document.querySelector('.track');
  const bar = document.querySelector('.pin-bar span');

  if (pin && track) {
    let distance = 0;
    let ticking = false;

    const measure = () => {
      if (!desktop()) {
        pin.style.height = '';
        track.style.transform = '';
        if (bar) bar.style.transform = '';
        return;
      }
      pin.style.height = '';
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      pin.style.height = `${distance + window.innerHeight}px`;
      update();
    };

    const update = () => {
      ticking = false;
      if (!desktop()) return;
      const total = pin.offsetHeight - window.innerHeight;
      const top = pin.getBoundingClientRect().top;
      const p = total > 0 ? Math.min(1, Math.max(0, -top / total)) : 0;
      track.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
      if (bar) bar.style.transform = `scaleX(${p})`;
    };

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });

    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    document.fonts && document.fonts.ready.then(measure);
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(track);
    measure();
  }

  /* ---------- exploded view ---------- */
  const rig = document.querySelector('.rig');
  const stage = document.querySelector('.stage');
  const explodeInput = document.getElementById('explode');

  if (rig && stage && explodeInput) {
    const out = document.querySelector('.stage-ctl output');
    const layers = document.querySelector('.layers');
    let value = 0;

    const apply = (v) => {
      value = Math.min(100, Math.max(0, Math.round(v)));
      stage.style.setProperty('--e', String(value / 100));
      if (layers) layers.style.setProperty('--e', String(value / 100));
      explodeInput.value = String(value);
      if (out) out.value = `${value}%`;
    };

    apply(0);
    explodeInput.addEventListener('input', () => apply(Number(explodeInput.value)));

    if (window.matchMedia('(pointer: fine)').matches) {
      let dragging = false;
      let startY = 0;
      let startValue = 0;

      stage.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        dragging = true;
        startY = e.clientY;
        startValue = value;
        stage.setPointerCapture(e.pointerId);
        stage.style.cursor = 'grabbing';
      });
      stage.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        apply(startValue + ((e.clientY - startY) / 2.2));
      });
      const stop = () => {
        dragging = false;
        stage.style.cursor = '';
      };
      stage.addEventListener('pointerup', stop);
      stage.addEventListener('pointercancel', stop);
    }

    /* separate once when it first comes into view */
    if (!reduced.matches && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          const run = (to) => {
            const from = value;
            const t0 = performance.now();
            const dur = 900;
            const tick = (now) => {
              const k = Math.min(1, (now - t0) / dur);
              const eased = 1 - Math.pow(1 - k, 3);
              apply(from + (to - from) * eased);
              if (k < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          };
          window.setTimeout(() => run(64), 260);
        });
      }, { threshold: 0.45 });
      io.observe(stage);
    }
  }

  /* ---------- scroll reveals ---------- */
  const risers = document.querySelectorAll('.rise');
  if (risers.length) {
    if (reduced.matches || !('IntersectionObserver' in window)) {
      risers.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      risers.forEach((el) => io.observe(el));
    }
  }

  /* ---------- year ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();

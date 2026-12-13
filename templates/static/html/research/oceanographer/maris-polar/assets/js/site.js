/* Maris Polar — shared shell: compass dock, telemetry, reveal, toasts */
(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MP = (window.MP = window.MP || {});
  MP.reduced = reduced;
  MP.clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  MP.fitCanvas = (canvas) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || canvas.parentElement.clientWidth || 1;
    const h = canvas.clientHeight || canvas.parentElement.clientHeight || 1;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h, dpr };
  };

  /* ---- compass ticks + heading ---- */
  const ticks = document.querySelector('[data-ticks]');
  if (ticks) {
    const ns = 'http://www.w3.org/2000/svg';
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const major = i % 6 === 0;
      const r1 = major ? 39 : 42;
      const x1 = 60 + Math.sin(a) * r1;
      const y1 = 60 - Math.cos(a) * r1;
      const x2 = 60 + Math.sin(a) * 46;
      const y2 = 60 - Math.cos(a) * 46;
      const line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', x1.toFixed(2));
      line.setAttribute('y1', y1.toFixed(2));
      line.setAttribute('x2', x2.toFixed(2));
      line.setAttribute('y2', y2.toFixed(2));
      line.setAttribute('class', major ? 'tick tick-major' : 'tick');
      ticks.appendChild(line);
    }
  }

  const needle = document.querySelector('[data-needle]');
  const hdgEls = [...document.querySelectorAll('[data-hdg]')];
  let heading = 58;
  const setHeading = (v) => {
    heading = v;
    if (needle) needle.style.transform = `rotate(${v.toFixed(1)}deg)`;
    hdgEls.forEach((el) => { el.textContent = String(Math.round(v)).padStart(3, '0'); });
  };
  setHeading(heading);
  if (!reduced) {
    setInterval(() => {
      heading += Math.random() * 1.4 - 0.7;
      if (heading > 63) heading = 63;
      if (heading < 54) heading = 54;
      setHeading(heading);
    }, 2400);
  }

  /* ---- clock ---- */
  const clocks = [...document.querySelectorAll('[data-clock]')];
  if (clocks.length) {
    const tick = () => {
      const d = new Date();
      const p = (n) => String(n).padStart(2, '0');
      const text = `${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())}`;
      clocks.forEach((el) => { el.textContent = text; });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---- dock nav ---- */
  const dock = document.querySelector('[data-dock]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('docknav');
  if (dock && toggle && nav) {
    const setNav = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setNav(!nav.classList.contains('is-open'));
    });
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) setNav(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setNav(false);
        toggle.focus();
      }
    });
    let lastY = window.scrollY;
    let ticking = false;
    const alwaysCompact = dock.dataset.compact === 'true';
    const park = (y) => dock.classList.toggle('is-parked', alwaysCompact || y > 220);
    park(lastY);
    window.addEventListener('scroll', () => {
      lastY = window.scrollY;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        park(lastY);
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---- reveal ---- */
  const reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      reveals.forEach((el) => io.observe(el));
    }
  }

  /* ---- toasts ---- */
  const host = document.querySelector('[data-toasts]');
  const live = [];
  MP.toastsOn = true;

  MP.toast = ({ title, body = '', signal = false, meta = 'Bridge' }) => {
    if (!host || !MP.toastsOn) return;
    const el = document.createElement('div');
    el.className = 'toast' + (signal ? ' toast--signal' : '');
    el.setAttribute('role', 'status');

    const metaRow = document.createElement('div');
    metaRow.className = 'toast__meta';
    const badge = document.createElement('b');
    badge.textContent = meta;
    const time = document.createElement('span');
    const d = new Date();
    time.textContent = `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')} UTC`;
    metaRow.append(badge, time);

    const titleEl = document.createElement('div');
    titleEl.className = 'toast__title';
    titleEl.textContent = title;

    const close = document.createElement('button');
    close.className = 'toast__close';
    close.type = 'button';
    close.setAttribute('aria-label', 'Dismiss alert');
    close.textContent = '×';

    el.append(metaRow, titleEl, close);
    if (body) {
      const bodyEl = document.createElement('div');
      bodyEl.className = 'toast__body';
      bodyEl.textContent = body;
      el.append(bodyEl);
    }

    const timers = new WeakMap();
    function dismiss(node) {
      if (!node || !node.isConnected) return;
      clearTimeout(timers.get(node));
      node.classList.remove('is-in');
      const idx = live.indexOf(node);
      if (idx > -1) live.splice(idx, 1);
      setTimeout(() => node.remove(), 420);
    }

    host.appendChild(el);
    live.push(el);
    while (live.length > 3) dismiss(live[0]);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => el.classList.add('is-in'));
    });

    timers.set(el, setTimeout(() => dismiss(el), 7000));
    close.addEventListener('click', () => dismiss(el));
    el._dismiss = () => dismiss(el);
    return el;
  };

  /* ---- shared icon set for dynamic paging buttons ---- */
  MP.icon = (name) => {
    const paths = {
      left: '<path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="1.4" fill="none"/>',
      right: '<path d="M6 3l5 5-5 5" stroke="currentColor" stroke-width="1.4" fill="none"/>',
    };
    return `<svg viewBox="0 0 16 16" aria-hidden="true">${paths[name] || ''}</svg>`;
  };
})();

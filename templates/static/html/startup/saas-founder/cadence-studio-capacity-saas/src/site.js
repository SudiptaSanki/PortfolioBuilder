/* Cadence Cloud — shared behaviour */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const api = { theme: null, pricing: null, tabs: null, tilt: null };
  window.CADENCE = api;

  /* ---------------- theme ---------------- */
  const root = document.documentElement;
  const toggle = $('[data-theme-toggle]');

  const applyTheme = (theme, persist) => {
    root.setAttribute('data-theme', theme);
    api.theme = theme;
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
      toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0c11' : '#f5f4ef');
    if (persist) {
      try { localStorage.setItem('cadence-theme', theme); } catch (err) { /* private mode */ }
    }
  };

  let stored = null;
  try { stored = localStorage.getItem('cadence-theme'); } catch (err) { stored = null; }
  applyTheme(root.getAttribute('data-theme') || (stored === 'dark' ? 'dark' : 'light'), false);

  if (toggle) {
    toggle.addEventListener('click', () => {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ---------------- header + drawer ---------------- */
  const bar = $('.topbar');
  const onScroll = () => { if (bar) bar.classList.toggle('is-stuck', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const burger = $('.burger');
  const drawer = $('.drawer');
  if (burger && drawer) {
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    const scrim = document.createElement('div');
    scrim.className = 'menu-scrim';
    scrim.setAttribute('aria-hidden', 'true');
    document.body.appendChild(scrim);
    const setMenu = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (open) drawer.scrollTop = 0;
      drawer.classList.toggle('is-open', open);
      scrim.classList.toggle('is-on', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if (open) drawer.removeAttribute('inert');
      else drawer.setAttribute('inert', '');
      document.body.classList.toggle('is-locked', open);
    };
    burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
    scrim.addEventListener('click', () => setMenu(false));
    $$('a', drawer).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    /* a tap anywhere outside the panel dismisses it */
    document.addEventListener('click', (e) => {
      if (!drawer.classList.contains('is-open')) return;
      if (e.target.closest('.drawer') || e.target.closest('.burger')) return;
      setMenu(false);
    });
    /* the desktop nav takes over above 960px: never leave the page locked */
    window.matchMedia('(min-width: 961px)').addEventListener('change', () => setMenu(false));
  }

  /* ---------------- marquee loops ---------------- */
  $$('.marquee').forEach((marquee) => {
    const track = $('.marquee-track', marquee);
    if (!track) return;
    const clone = track.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    marquee.appendChild(clone);
  });

  /* ---------------- reveal ---------------- */
  const reveals = $$('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-in'));
    }
  }

  /* ---------------- count up ---------------- */
  const counters = $$('[data-count-up]');
  if (counters.length) {
    const run = (el) => {
      const target = Number(el.getAttribute('data-count-up'));
      if (!Number.isFinite(target)) return;
      const suffix = el.getAttribute('data-suffix') || '';
      const decimal = el.getAttribute('data-decimal') === '1';
      const fmt = (n) => (decimal ? (n / 10).toFixed(1) : Math.round(n).toLocaleString('en-US')) + suffix;
      if (reduce) { el.textContent = fmt(target); return; }
      const start = performance.now();
      const dur = 1200;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window) {
      const cio = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { run(entry.target); cio.unobserve(entry.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach((el) => cio.observe(el));
    } else {
      counters.forEach(run);
    }
  }

  /* ---------------- tilt ---------------- */
  const stage = $('.preview-stage');
  if (stage && !reduce && window.matchMedia('(min-width: 900px)').matches) {
    const shell = $('.preview-shell', stage);
    const cards = $$('.float-card', stage);
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;

    const paint = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      stage.style.setProperty('--ry', `${(-13 + cx * 9).toFixed(2)}deg`);
      stage.style.setProperty('--rx', `${(6 - cy * 7).toFixed(2)}deg`);
      cards.forEach((card, i) => {
        card.style.setProperty('--fx', `${(cx * (10 + i * 6)).toFixed(2)}px`);
        card.style.setProperty('--fy', `${(cy * (8 + i * 4)).toFixed(2)}px`);
      });
      api.tilt = { rx: Number((-13 + cx * 9).toFixed(2)), ry: Number((6 - cy * 7).toFixed(2)) };
      raf = requestAnimationFrame(paint);
    };

    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    });
    stage.addEventListener('pointerleave', () => { tx = 0; ty = 0; });

    if (shell) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !raf) raf = requestAnimationFrame(paint);
        });
      }, { threshold: 0.1 });
      io.observe(stage);
    }
  }

  /* ---------------- tabs ---------------- */
  const tabList = $('[data-tabs]');
  if (tabList) {
    const tabs = $$('[role="tab"]', tabList);
    const indicator = $('.tab-indicator', tabList);
    const panels = $$('[data-panel]');
    const state = { active: tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true') };

    const place = () => {
      const tab = tabs[state.active];
      if (!tab || !indicator) return;
      indicator.style.setProperty('--x', `${tab.offsetLeft}px`);
      indicator.style.setProperty('--w', `${tab.offsetWidth}px`);
    };

    const select = (index) => {
      state.active = (index + tabs.length) % tabs.length;
      tabs.forEach((tab, i) => {
        const on = i === state.active;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
      });
      const key = tabs[state.active].getAttribute('data-tab');
      panels.forEach((panel) => panel.classList.toggle('is-active', panel.getAttribute('data-panel') === key));
      place();
      api.tabs = { active: key };
    };

    tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));
    tabList.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); select(state.active + 1); tabs[state.active].focus(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); select(state.active - 1); tabs[state.active].focus(); }
      if (e.key === 'Home') { e.preventDefault(); select(0); tabs[0].focus(); }
      if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1); tabs[state.active].focus(); }
    });

    place();
    window.addEventListener('resize', place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    api.tabs = { active: tabs[state.active].getAttribute('data-tab') };
  }

  /* ---------------- pricing ---------------- */
  const pricing = $('[data-pricing]');
  if (pricing) {
    const buttons = $$('[data-cycle]', pricing);
    const vals = $$('.price .val', pricing);
    const notes = $$('[data-price-note]', pricing);
    const state = { cycle: 'monthly' };

    const setCycle = (cycle) => {
      state.cycle = cycle;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-cycle') === cycle)));
      vals.forEach((el) => {
        const next = el.getAttribute(cycle === 'yearly' ? 'data-yearly' : 'data-monthly');
        if (next === null || el.textContent === next) return;
        el.textContent = next;
        el.classList.remove('is-tick');
        void el.offsetWidth;
        el.classList.add('is-tick');
      });
      notes.forEach((el) => {
        el.textContent = cycle === 'yearly' ? 'per seat, billed once a year' : 'per seat, billed monthly';
      });
      api.pricing = { cycle };
    };

    buttons.forEach((b) => b.addEventListener('click', () => setCycle(b.getAttribute('data-cycle'))));
    api.pricing = { cycle: state.cycle };
  }

  /* ---------------- re-plan demo ---------------- */
  const shuffleBtn = $('[data-shuffle]');
  if (shuffleBtn) {
    shuffleBtn.addEventListener('click', () => {
      const rows = $$('[data-sched] .sched-blocks');
      rows.forEach((row, rowIndex) => {
        const cells = Array.from(row.children);
        cells.forEach((cell) => cell.classList.remove('hot'));
        const start = Math.max(0, 4 - rowIndex);
        for (let i = 0; i < 2; i += 1) {
          const cell = cells[Math.min(cells.length - 1, start + i)];
          if (cell) cell.classList.add('hot');
        }
      });
      shuffleBtn.classList.remove('is-done');
      void shuffleBtn.offsetWidth;
      shuffleBtn.classList.add('is-done');
    });
  }

  /* ---------------- faq ---------------- */
  $$('.faq-item').forEach((item) => {
    const q = $('.faq-q', item);
    const a = $('.faq-a', item);
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      q.setAttribute('aria-expanded', String(open));
      a.style.maxHeight = open ? `${a.scrollHeight}px` : '0px';
    });
  });

  /* ---------------- contact form ---------------- */
  const form = $('[data-contact-form]');
  if (form) {
    const success = $('[data-contact-success]');
    const fields = $$('.field', form);
    const setError = (field, message) => {
      if (!field) return;
      field.classList.add('has-error');
      const err = $$('.field-error', field);
      if (err.length) err.forEach((e) => { e.textContent = message; });
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      fields.forEach((field) => field.classList.remove('has-error'));

      const name = $('#name', form);
      const email = $('#email', form);
      const message = $('#message', form);

      if (name && name.value.trim().length < 2) { setError(name.closest('.field'), 'Tell us who we are writing to.'); ok = false; }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { setError(email.closest('.field'), 'That email looks incomplete.'); ok = false; }
      if (message && message.value.trim().length < 8) { setError(message.closest('.field'), 'A sentence or two is enough.'); ok = false; }

      if (!ok) {
        const first = $('.field.has-error input, .field.has-error textarea', form);
        if (first) first.focus();
        return;
      }

      const emailValue = email ? email.value.trim() : '';
      form.style.display = 'none';
      if (success) {
        success.classList.add('is-on');
        const slot = $('[data-contact-email]', success);
        if (slot) slot.textContent = emailValue;
      }
      api.contact = { email: emailValue };
    });

    fields.forEach((field) => {
      const input = $('input, textarea, select', field);
      if (input) input.addEventListener('input', () => field.classList.remove('has-error'));
    });
  }
})();

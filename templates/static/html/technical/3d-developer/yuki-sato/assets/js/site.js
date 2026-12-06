/* Yuki Sato — shared behaviour: clock, drawer, reveals, the ledger preview. */

(function () {
  const doc = document;

  /* ---------- Tokyo clock ---------- */
  const clocks = doc.querySelectorAll('[data-clock]');
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tokyo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const tick = () => {
      const t = fmt.format(new Date());
      clocks.forEach((el) => (el.textContent = t));
    };
    tick();
    setInterval(tick, 20000);
  }

  /* ---------- drawer ---------- */
  const burger = doc.querySelector('.burger');
  const drawer = doc.getElementById('drawer');
  if (burger && drawer) {
    const focusables = () => Array.from(drawer.querySelectorAll('a[href], button'));

    const open = () => {
      drawer.hidden = false;
      // force a reflow so the opening transition runs from the hidden state
      void drawer.offsetWidth;
      drawer.setAttribute('data-open', 'true');
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Close menu');
      doc.body.classList.add('is-locked');
      const first = drawer.querySelector('.drawer__nav a') || focusables()[0];
      if (first) first.focus({ preventScroll: true });
    };

    const close = (restore) => {
      drawer.setAttribute('data-open', 'false');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Open menu');
      doc.body.classList.remove('is-locked');
      window.setTimeout(() => {
        if (drawer.getAttribute('data-open') !== 'true') drawer.hidden = true;
      }, 400);
      if (restore) burger.focus({ preventScroll: true });
    };

    burger.addEventListener('click', () => {
      const isOpen = burger.getAttribute('aria-expanded') === 'true';
      isOpen ? close(true) : open();
    });

    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target.closest('[data-drawer-close]')) close(true);
    });

    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.getAttribute('data-open') === 'true') {
        close(true);
      }
      if (e.key === 'Tab' && drawer.getAttribute('data-open') === 'true') {
        const items = focusables();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && doc.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && doc.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && drawer.getAttribute('data-open') === 'true') close(false);
    });
  }

  /* ---------- reveal on scroll ---------- */
  const revealables = Array.from(doc.querySelectorAll('[data-reveal]'));
  if (revealables.length) {
    revealables.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i * 40, 240)}ms`;
    });

    const show = (el) => el.classList.add('is-in');
    let ticking = false;

    const scan = () => {
      ticking = false;
      const vh = window.innerHeight || doc.documentElement.clientHeight;
      revealables.forEach((el) => {
        if (el.classList.contains('is-in')) return;
        const r = el.getBoundingClientRect();
        // reveal anything in view, and anything already scrolled past
        if (r.top < vh * 0.94 && r.bottom > -40) show(el);
        else if (r.bottom <= 0) show(el);
      });
    };

    const request = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(scan);
      }
    };

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    scan();
  }

  /* ---------- ledger preview ---------- */
  const ledger = doc.querySelector('[data-ledger]');
  const peek = doc.querySelector('[data-peek-card]');
  if (ledger && peek && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const COPY = {
      kanto: ['Identity, 2026', 'A roastery that needed to look like the neighbourhood it opens into.'],
      sable: ['Film, 2025', 'Three brothers, one workshop, and a camera patient enough to wait.'],
      meridian: ['Brand, 2025', 'A hotel that wanted to feel like a house someone actually lives in.'],
      nozomi: ['Identity, 2024', 'A foundation that funds quiet work, so the identity had to stop shouting.'],
      terrace: ['Art direction, 2024', 'Twelve sleeves that read as one shelf, not twelve arguments.'],
      akiyama: ['Film, 2023', 'Wood-fired ceramics filmed at the speed they are made.'],
      harbor: ['Digital, 2023', 'A ferry timetable that people stopped complaining about.'],
      field: ['Identity, 2022', 'A seed library, and a mark that grows a little each season.']
    };

    const plate = peek.querySelector('.plate');
    const meta = peek.querySelector('[data-peek-meta]');
    const text = peek.querySelector('[data-peek-text]');
    let raf = 0;
    let px = 0;
    let py = 0;

    const move = () => {
      raf = 0;
      const w = peek.offsetWidth || 252;
      const h = peek.offsetHeight || 220;
      let x = px + 26;
      let y = py - h / 2;
      if (x + w > window.innerWidth - 16) x = px - w - 26;
      y = Math.max(16, Math.min(window.innerHeight - h - 16, y));
      peek.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    ledger.addEventListener('pointerover', (e) => {
      const row = e.target.closest('[data-peek]');
      if (!row) return;
      const key = row.getAttribute('data-peek');
      const copy = COPY[key];
      if (!copy) return;
      plate.setAttribute('data-plate', key);
      plate.querySelector('.plate__word').textContent =
        row.querySelector('.ledger__title').textContent.split(' ')[0];
      meta.textContent = copy[0];
      text.textContent = copy[1];
      peek.setAttribute('data-show', 'true');
    });

    ledger.addEventListener('pointerleave', () => peek.setAttribute('data-show', 'false'));

    ledger.addEventListener('pointermove', (e) => {
      if (peek.getAttribute('data-show') !== 'true') return;
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(move);
    });
  }

  /* ---------- cursor ring ---------- */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const ring = doc.createElement('div');
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');
    doc.body.appendChild(ring);

    let x = -100;
    let y = -100;
    let cx = -100;
    let cy = -100;
    let shown = false;

    window.addEventListener(
      'pointermove',
      (e) => {
        x = e.clientX;
        y = e.clientY;
        if (!shown) {
          shown = true;
          ring.setAttribute('data-visible', 'true');
        }
        const inter = e.target.closest('a, button, [data-cursor-grow]');
        ring.setAttribute('data-grow', inter ? 'true' : 'false');
      },
      { passive: true }
    );

    window.addEventListener('pointerleave', () => {
      ring.setAttribute('data-visible', 'false');
      shown = false;
    });

    const loop = () => {
      cx += (x - cx) * 0.16;
      cy += (y - cy) * 0.16;
      ring.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    };
    loop();
  }
})();

/* ==========================================================================
   app.js — shared studio behaviour
   header state · drawer · scroll reveals · four-plane depth stage ·
   count-ups · clinic clock, hours and next opening
   No dependencies. Every control degrades to a working page without JS.
   ========================================================================== */
(() => {
  'use strict';

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TZ = 'Asia/Kolkata';

  /* ------------------------------------------------------------------ head */
  const head = $('[data-head]');
  if (head) {
    const onScroll = () => head.classList.toggle('is-stuck', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------------------------------------------------------- drawer */
  const drawer = $('[data-drawer]');
  const openBtn = $('[data-drawer-open]');
  if (drawer && openBtn) {
    let lastFocus = null;

    const focusables = () => $$('a[href], button:not([disabled])', drawer)
      .filter(el => el.offsetParent !== null);

    const open = () => {
      lastFocus = document.activeElement;
      drawer.classList.add('is-open');
      document.body.classList.add('drawer-open');
      openBtn.setAttribute('aria-expanded', 'true');
      const first = focusables()[0];
      if (first) first.focus({ preventScroll: true });
    };

    const close = () => {
      drawer.classList.remove('is-open');
      document.body.classList.remove('drawer-open');
      openBtn.setAttribute('aria-expanded', 'false');
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };

    openBtn.addEventListener('click', open);
    $$('[data-drawer-close]', drawer).forEach(b => b.addEventListener('click', close));
    $$('.drawer__nav a, .drawer__foot a', drawer).forEach(a => a.addEventListener('click', close));

    document.addEventListener('keydown', e => {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      const list = focusables();
      if (!list.length) return;
      const first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 920 && drawer.classList.contains('is-open')) close();
    });
  }

  /* --------------------------------------------------------------- reveals */
  const revealables = $$('[data-reveal]');
  if (revealables.length) {
    if (!('IntersectionObserver' in window) || reduced.matches) {
      revealables.forEach(el => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealables.forEach(el => io.observe(el));
    }
  }

  /* ------------------------------------------------------ four-plane stage */
  const stage = $('[data-stage]');
  if (stage) {
    const planesBox = $('[data-planes]', stage);
    const planes = $$('.plane', stage).map(el => ({
      el,
      z: parseFloat(el.dataset.z || 0),
      depth: parseFloat(el.dataset.depth || 0.2)
    }));
    const canHover = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    let px = 0, py = 0, cx = 0, cy = 0, raf = null, scrollShift = 0;

    // A plane at z is projected to a scale of P / (P - z) at perspective P —
    // the same read as a true 3D translate, painted flat so a clipping frame
    // never has to clip a 3D layer.
    const P = 1150;
    const project = (z) => P / (P - z);

    const paint = () => {
      raf = null;
      cx += (px - cx) * 0.12;
      cy += (py - cy) * 0.12;
      planes.forEach(p => {
        const dx = cx * p.depth * 52;
        const dy = cy * p.depth * 44 + scrollShift * p.depth;
        const s = project(p.z);
        const rot = p.z > 80 ? cx * 1.4 : cx * 0.5;
        p.el.style.transform =
          `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${s.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
      });
    };

    const request = () => { if (raf === null) raf = requestAnimationFrame(paint); };

    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
      request();
    };

    const onScroll = () => {
      const r = stage.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(-1, Math.min(1, (r.top + r.height * 0.5 - vh * 0.5) / vh));
      scrollShift = -progress * 62;
      request();
    };

    if (!reduced.matches) {
      if (canHover) {
        stage.addEventListener('pointermove', onMove);
        stage.addEventListener('pointerleave', () => { px = 0; py = 0; request(); });
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
    } else {
      planes.forEach(p => { p.el.style.transform = `scale(${(1150 / (1150 - p.z)).toFixed(4)})`; });
    }
  }

  /* -------------------------------------------------------------- count-ups */
  const counters = $$('[data-count]');
  const formatCount = (el, value) => {
    const target = parseFloat(el.dataset.count);
    const decimals = (String(target).split('.')[1] || '').length;
    const suffix = el.dataset.suffix || '';
    el.textContent = value.toLocaleString('en-IN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }) + suffix;
  };

  if (counters.length) {
    if (!('IntersectionObserver' in window) || reduced.matches) {
      counters.forEach(el => formatCount(el, parseFloat(el.dataset.count)));
    } else {
      const co = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          co.unobserve(el);
          const target = parseFloat(el.dataset.count);
          const start = performance.now();
          const dur = 1150;
          const step = (t) => {
            const k = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - k, 3);
            formatCount(el, target * eased);
            if (k < 1) requestAnimationFrame(step);
            else formatCount(el, target);
          };
          requestAnimationFrame(step);
        });
      }, { threshold: 0.4 });
      counters.forEach(el => co.observe(el));
    }
  }

  /* ------------------------------------------------ clinic clock and hours */
  const HOURS = {
    0: null,                         // Sunday — closed
    1: [10 * 60, 19 * 60 + 30],
    2: [10 * 60, 19 * 60 + 30],
    3: [10 * 60, 19 * 60 + 30],
    4: [10 * 60, 19 * 60 + 30],
    5: [10 * 60, 19 * 60 + 30],
    6: [9 * 60 + 30, 16 * 60]
  };
  const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const SLOT_STEP = 20;

  const clinicNow = () => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: TZ, hour12: false,
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', weekday: 'short'
    }).formatToParts(new Date()).reduce((acc, p) => (acc[p.type] = p.value, acc), {});
    const dayIndex = DAY_NAMES.findIndex(d => d.slice(0, 3) === parts.weekday);
    return {
      y: +parts.year, m: +parts.month, d: +parts.day,
      minutes: (+parts.hour % 24) * 60 + (+parts.minute),
      dayIndex
    };
  };

  const hhmm = (mins) => {
    const h = Math.floor(mins / 60), m = mins % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  };

  // next bookable slot, at least 90 minutes out, inside opening hours
  const nextOpening = () => {
    const now = clinicNow();
    let day = now.dayIndex;
    let minutes = now.minutes + 90;
    for (let i = 0; i < 14; i++) {
      const span = HOURS[day];
      if (span) {
        const [open, close] = span;
        let candidate = Math.max(open, Math.ceil(minutes / SLOT_STEP) * SLOT_STEP);
        if (candidate <= close - SLOT_STEP) {
          const offset = (i === 0) ? 0 : i;
          return { day, minutes: candidate, offset };
        }
      }
      day = (day + 1) % 7;
      minutes = 0;
    }
    return { day: 1, minutes: 10 * 60, offset: 1 };
  };

  const shortDate = (offset) => {
    const now = clinicNow();
    const base = new Date(Date.UTC(now.y, now.m - 1, now.d));
    base.setUTCDate(base.getUTCDate() + offset);
    const label = base.toLocaleDateString('en-GB', {
      weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC'
    });
    return offset === 0 ? 'Today' : label;
  };

  const slot = nextOpening();
  $$('[data-next-time]').forEach(el => { el.textContent = hhmm(slot.minutes); });
  $$('[data-next-day]').forEach(el => {
    el.textContent = slot.offset === 0 ? 'Today' : shortDate(slot.offset);
  });

  // open / closed state
  const stateChip = $('[data-open-chip]');
  const stateLabel = $('[data-open-label]');
  const todayFacts = $$('[data-hours-today]');
  const now = clinicNow();
  const todaySpan = HOURS[now.dayIndex];
  const isOpen = !!todaySpan && now.minutes >= todaySpan[0] && now.minutes < todaySpan[1];

  if (stateChip && stateLabel) {
    stateLabel.textContent = isOpen ? 'Open now' : (todaySpan ? 'Closed — opens ' + hhmm(todaySpan[0]) : 'Closed today');
  }
  todayFacts.forEach(el => {
    el.textContent = todaySpan ? `${hhmm(todaySpan[0])}–${hhmm(todaySpan[1])}` : 'closed';
  });

  // hours table
  const hoursHost = $('[data-hours]');
  if (hoursHost) {
    const order = [1, 2, 3, 4, 5, 6, 0];
    hoursHost.innerHTML = order.map(i => {
      const span = HOURS[i];
      const isToday = i === now.dayIndex;
      const text = span ? `${hhmm(span[0])}–${hhmm(span[1])}` : 'Closed';
      return `<div class="hours-row${isToday ? ' is-today' : ''}">
        <span>${DAY_NAMES[i]}${isToday ? '<em>today</em>' : ''}</span>
        <span>${text}</span>
      </div>`;
    }).join('');
  }

  /* anything else can read the clinic clock */
  window.VegaClinic = { HOURS, DAY_NAMES, SLOT_STEP, clinicNow, hhmm, shortDate, nextOpening };
})();

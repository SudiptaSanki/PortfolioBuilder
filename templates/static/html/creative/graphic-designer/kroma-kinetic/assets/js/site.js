/* Kroma Kinetic — shared behaviour: header, mobile drawer, reveals, studio
   clock, ticker tilt, toast and clipboard. */
(function () {
  const KK = (window.KK = window.KK || {});
  const q = (sel, ctx) => (ctx || document).querySelector(sel);
  const qa = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  KK.q = q;
  KK.qa = qa;
  KK.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header shadow once the page moves */
  const head = q('[data-head]');
  if (head) {
    const onScroll = () => head.classList.toggle('is-stuck', window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile drawer */
  const drawer = q('[data-drawer]');
  if (drawer) {
    const openBtn = q('[data-drawer-open]');
    const closeBtn = q('.drawer__close', drawer);
    const scrim = q('.drawer__scrim', drawer);
    const panel = q('.drawer__panel', drawer);
    let lastFocus = null;

    const focusables = () =>
      qa('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', panel)
        .filter((el) => el.offsetParent !== null);

    function openDrawer() {
      lastFocus = document.activeElement;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-locked');
      window.setTimeout(() => closeBtn && closeBtn.focus(), 60);
    }
    function closeDrawer(restore) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
      if (restore !== false && lastFocus) lastFocus.focus();
    }

    openBtn && openBtn.addEventListener('click', openDrawer);
    closeBtn && closeBtn.addEventListener('click', () => closeDrawer());
    scrim && scrim.addEventListener('click', () => closeDrawer());
    qa('a', drawer).forEach((a) => a.addEventListener('click', () => closeDrawer(false)));

    document.addEventListener('keydown', (e) => {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    const wide = window.matchMedia('(min-width: 901px)');
    const onWide = (e) => {
      if (e.matches && drawer.classList.contains('is-open')) closeDrawer(false);
    };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else wide.addListener(onWide);
  }

  /* Scroll reveals */
  const revealEls = qa('[data-reveal]');
  KK.observeReveals = function (root) {
    const els = root ? qa('[data-reveal]', root) : qa('[data-reveal]');
    if (KK.reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => {
      if (!el.classList.contains('is-in')) io.observe(el);
    });
  };
  KK.observeReveals();

  /* Studio clock, Rotterdam / Amsterdam time */
  const timeFmt = (() => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Amsterdam',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (err) {
      return null;
    }
  })();

  function studioClock() {
    if (!timeFmt) return { time: '09:00', open: true, label: 'Studio open' };
    const now = new Date();
    const time = timeFmt.format(now);
    let open = true;
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Amsterdam',
        weekday: 'short',
        hour: 'numeric',
        hour12: false
      }).formatToParts(now);
      const get = (type) => (parts.find((p) => p.type === type) || {}).value;
      const day = get('weekday');
      const hour = Number(get('hour')) % 24;
      const weekday = ['Mon', 'Tue', 'Wed', 'Thu'].indexOf(day) > -1;
      open = weekday ? hour >= 9 && hour < 18 : day === 'Fri' ? hour >= 9 && hour < 16 : false;
    } catch (err) {
      open = true;
    }
    return { time: time, open: open, label: open ? 'Studio open' : 'Studio closed' };
  }

  function paintClock() {
    const state = studioClock();
    qa('[data-clock]').forEach((el) => {
      el.textContent = state.time;
    });
    qa('[data-status-text]').forEach((el) => {
      el.textContent = state.label + ' · ' + state.time;
    });
    qa('[data-open-state]').forEach((el) => {
      el.textContent = state.open ? 'Open now' : 'Closed now';
    });
  }
  paintClock();
  window.setInterval(paintClock, 30000);

  qa('[data-year]').forEach((el) => {
    el.textContent = '2026';
  });

  /* Ticker velocity tilt */
  const tracks = qa('.ticker__track');
  if (tracks.length) {
    let lastY = window.scrollY;
    let target = 0;
    let current = 0;
    let running = false;
    const loop = () => {
      current += (target - current) * 0.16;
      target *= 0.88;
      tracks.forEach((track) => {
        track.style.transform = 'skewX(' + current.toFixed(2) + 'deg)';
      });
      if (Math.abs(current) > 0.04 || Math.abs(target) > 0.04) {
        window.requestAnimationFrame(loop);
      } else {
        tracks.forEach((track) => {
          track.style.transform = '';
        });
        running = false;
      }
    };
    window.addEventListener(
      'scroll',
      () => {
        const dy = window.scrollY - lastY;
        lastY = window.scrollY;
        target = Math.max(-7, Math.min(7, dy * 0.28));
        if (!running) {
          running = true;
          window.requestAnimationFrame(loop);
        }
      },
      { passive: true }
    );
  }

  /* Toast */
  let toastEl = null;
  let toastTimer = 0;
  KK.toast = function (message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    window.clearTimeout(toastTimer);
    requestAnimationFrame(() => toastEl.classList.add('is-on'));
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  };

  /* Clipboard with a fallback for restricted contexts */
  KK.copy = async function (text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {
      /* fall through */
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch (err) {
      return false;
    }
  };
})();

/* Cinder Press — shared UI: header, mega menu, drawer, toast, reveal, proof list */

var CP = (window.CP = window.CP || {});

/* ---------- toast ---------- */
CP.toast = function (message, opts) {
  const cfg = Object.assign({ ms: 4200 }, opts || {});
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('role', 'status');
    stack.setAttribute('aria-live', 'polite');
    document.body.appendChild(stack);
  }
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = '<i aria-hidden="true"></i><p class="toast-msg"></p><span class="toast-bar" aria-hidden="true"></span>';
  el.querySelector('.toast-msg').textContent = message;
  stack.appendChild(el);
  if (stack.children.length > 3) stack.firstElementChild.remove();

  const bar = el.querySelector('.toast-bar');
  bar.style.animation = `toastBar ${cfg.ms}ms linear forwards`;

  let left = cfg.ms;
  let started = Date.now();
  let timer = setTimeout(close, left);

  function pause() {
    clearTimeout(timer);
    left -= Date.now() - started;
    bar.style.animationPlayState = 'paused';
  }
  function resume() {
    started = Date.now();
    bar.style.animationPlayState = 'running';
    timer = setTimeout(close, Math.max(400, left));
  }
  function close() {
    clearTimeout(timer);
    el.classList.add('is-out');
    el.addEventListener('animationend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 500);
  }
  el.addEventListener('mouseenter', pause);
  el.addEventListener('mouseleave', resume);
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : resume()));
  el.addEventListener('click', close);
  return el;
};

const style = document.createElement('style');
style.textContent = '@keyframes toastBar{from{transform:scaleX(1)}to{transform:scaleX(0)}}';
document.head.appendChild(style);

/* ---------- proof list (local only) ---------- */
CP.proof = {
  key: 'cinder.proof.v1',
  list() {
    try {
      return JSON.parse(localStorage.getItem(this.key) || '[]');
    } catch (e) {
      return [];
    }
  },
  has(id) {
    return this.list().includes(id);
  },
  add(id) {
    const l = this.list();
    if (!l.includes(id)) l.push(id);
    localStorage.setItem(this.key, JSON.stringify(l));
    return l.length;
  },
  remove(id) {
    const l = this.list().filter((x) => x !== id);
    localStorage.setItem(this.key, JSON.stringify(l));
    return l.length;
  },
  toggle(id) {
    if (this.has(id)) {
      this.remove(id);
      return false;
    }
    this.add(id);
    return true;
  }
};

/* ---------- clipboard ---------- */
CP.copy = async function (text, okMessage) {
  try {
    await navigator.clipboard.writeText(text);
    CP.toast(okMessage || 'Copied: ' + text);
  } catch (e) {
    CP.toast('Could not reach the clipboard. The address is ' + text);
  }
};

/* ---------- header ---------- */
(function header() {
  const megaBtn = document.querySelector('[data-mega-toggle]');
  const mega = document.querySelector('[data-mega]');
  const headerEl = document.querySelector('.site-header');

  function setMega(open) {
    if (!mega || !megaBtn) return;
    mega.dataset.open = open ? 'true' : 'false';
    megaBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (megaBtn && mega) {
    megaBtn.addEventListener('click', () => setMega(mega.dataset.open !== 'true'));

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (fine) {
      let t;
      const openNow = () => {
        clearTimeout(t);
        setMega(true);
      };
      const closeSoon = () => {
        clearTimeout(t);
        t = setTimeout(() => setMega(false), 160);
      };
      megaBtn.addEventListener('pointerenter', openNow);
      mega.addEventListener('pointerenter', openNow);
      megaBtn.addEventListener('pointerleave', closeSoon);
      mega.addEventListener('pointerleave', closeSoon);
    }

    document.addEventListener('click', (e) => {
      if (!mega.contains(e.target) && !megaBtn.contains(e.target)) setMega(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mega.dataset.open === 'true') {
        setMega(false);
        megaBtn.focus();
      }
    });
    mega.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMega(false)));
  }

  /* drawer */
  const drawer = document.querySelector('[data-drawer]');
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');

  function setDrawer(open) {
    if (!drawer) return;
    drawer.dataset.open = open ? 'true' : 'false';
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.dataset.nav = open ? 'open' : 'closed';
    if (openBtn) {
      openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      openBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    if (open) {
      const first = drawer.querySelector('a, button');
      if (first) setTimeout(() => first.focus(), 120);
    }
  }

  if (openBtn) openBtn.addEventListener('click', () => setDrawer(drawer.dataset.open !== 'true'));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) setDrawer(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.dataset.open === 'true') {
        setDrawer(false);
        if (openBtn) openBtn.focus();
      }
      if (e.key === 'Tab' && drawer.dataset.open === 'true') {
        const f = drawer.querySelectorAll('a[href], button:not([disabled])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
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
      if (window.innerWidth > 900 && drawer.dataset.open === 'true') setDrawer(false);
    });
  }

  /* header shadow on scroll */
  if (headerEl) {
    const onScroll = () => {
      headerEl.style.borderBottomColor = window.scrollY > 8 ? 'rgba(17,24,39,0.24)' : 'rgba(17,24,39,0.14)';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();

/* ---------- reveal ---------- */
(function reveal() {
  const nodes = document.querySelectorAll('[data-reveal]');
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '-40px 0px -40px' });
  nodes.forEach((n) => io.observe(n));
})();

/* ---------- year ---------- */
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

/* ---------- anchor offset ---------- */
document.documentElement.style.setProperty(
  '--anchor-off',
  (document.querySelector('.site-header') ? 62 : 0) + (document.querySelector('.crumbs') ? 34 : 0) + 12 + 'px'
);

// Kuroda & Voss — shared site behaviour. No dependencies.

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- theme ---------- */

const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme, persist = true) {
  document.documentElement.setAttribute('data-theme', theme);
  if (persist) {
    try {
      localStorage.setItem('kv-theme', theme);
    } catch (e) {}
  }
  if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#ecebe3' : '#08080a');
  window.dispatchEvent(new CustomEvent('kv:theme', { detail: { theme } }));
}

$$('.theme-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
  });
});

/* ---------- word splitting ---------- */

$$('[data-split]').forEach((el) => {
  if (el.dataset.split === 'done') return;
  const parts = el.textContent.trim().split(/\s+/);
  const build = () => {
    el.setAttribute('aria-label', el.textContent.trim());
    el.textContent = '';
    parts.forEach((word, i) => {
      const wrap = document.createElement('span');
      wrap.className = 'w';
      wrap.setAttribute('aria-hidden', 'true');
      const inner = document.createElement('span');
      inner.className = 'wi';
      inner.textContent = word;
      inner.style.setProperty('--i', i);
      wrap.appendChild(inner);
      el.appendChild(wrap);
      el.appendChild(document.createTextNode(' '));
    });
    el.dataset.split = 'done';
  };
  build();
});

/* ---------- scroll reveal ---------- */

const revealEls = $$('.reveal, .split-line, [data-reveal]');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-in'));
}

// word stagger for split headings
$$('.display[data-split="words"]').forEach((el) => {
  if (reduceMotion) return;
  const words = $$('.wi', el);
  words.forEach((w) => {
    w.style.display = 'inline-block';
    w.style.transform = 'translateY(110%)';
    w.style.transition = 'transform .95s cubic-bezier(.22,1,.36,1)';
    w.style.transitionDelay = `${Number(w.style.getPropertyValue('--i') || 0) * 60}ms`;
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        words.forEach((w) => (w.style.transform = 'none'));
        io.unobserve(el);
      });
    },
    { threshold: 0.2 }
  );
  io.observe(el);
});

/* ---------- header + progress ---------- */

const head = $('.site-head');
const progress = $('.scroll-progress');

function onScroll() {
  const y = window.scrollY || 0;
  if (head) head.classList.toggle('is-stuck', y > 24);
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- overlay menu ---------- */

const menu = $('#overlayMenu');
const menuTrigger = $('.menu-trigger');

if (menu && menuTrigger) {
  const links = $$('.overlay-link', menu);
  const cards = $$('.preview-card', menu);
  let lastFocus = null;

  const showCard = (key) => {
    cards.forEach((c) => c.classList.toggle('is-on', c.dataset.for === key));
  };

  links.forEach((link, i) => {
    link.style.setProperty('--i', i);
    link.addEventListener('mouseenter', () => showCard(link.dataset.key));
    link.addEventListener('focus', () => showCard(link.dataset.key));
  });

  const openMenu = () => {
    lastFocus = document.activeElement;
    document.body.classList.add('menu-open', 'is-locked');
    menuTrigger.setAttribute('aria-expanded', 'true');
    const first = $('.overlay-link', menu);
    if (first) setTimeout(() => first.focus({ preventScroll: true }), 260);
  };

  const closeMenu = () => {
    document.body.classList.remove('menu-open', 'is-locked');
    menuTrigger.setAttribute('aria-expanded', 'false');
    showCard('');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };

  menuTrigger.addEventListener('click', () => {
    if (document.body.classList.contains('menu-open')) closeMenu();
    else openMenu();
  });

  menu.addEventListener('click', (e) => {
    if (e.target === menu) closeMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (!document.body.classList.contains('menu-open')) return;
    if (e.key === 'Escape') {
      closeMenu();
      return;
    }
    if (e.key !== 'Tab') return;
    const focusables = [menuTrigger].concat(
      $$('a[href], button:not([disabled])', menu).filter((el) => el.offsetParent !== null)
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* ---------- custom cursor + magnetic ---------- */

const cursor = $('.cursor');
const cursorDot = $('.cursor-dot');

if (finePointer && cursor && cursorDot && !reduceMotion) {
  document.body.classList.add('has-cursor');
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let cx = mx;
  let cy = my;
  let dx = mx;
  let dy = my;

  window.addEventListener(
    'pointermove',
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursorDot.style.transform = `translate(${mx - 2.5}px, ${my - 2.5}px)`;
      const labelEl = e.target.closest('[data-cursor]');
      if (labelEl) {
        cursor.classList.add('is-label');
        const text = cursor.querySelector('.cursor-text');
        if (text) text.textContent = labelEl.dataset.cursor;
      } else {
        cursor.classList.remove('is-label');
      }
    },
    { passive: true }
  );

  const loop = () => {
    cx += (mx - cx) * 0.16;
    cy += (my - cy) * 0.16;
    const size = cursor.classList.contains('is-label') ? 84 : 42;
    cursor.style.transform = `translate(${cx - size / 2}px, ${cy - size / 2}px)`;
    document.documentElement.style.setProperty('--cursor-x', `${mx}px`);
    document.documentElement.style.setProperty('--cursor-y', `${my}px`);
    requestAnimationFrame(loop);
  };
  loop();

  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.transform = `translate(${px * 7}px, ${py * 5}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });

  document.addEventListener('mouseleave', () => document.body.classList.remove('has-cursor'));
  document.addEventListener('mouseenter', () => document.body.classList.add('has-cursor'));
}

/* ---------- marquees ---------- */

$$('[data-marquee]').forEach((box) => {
  const track = box.firstElementChild;
  if (!track) return;
  const original = track.innerHTML;
  track.innerHTML = original + original;
  box.dataset.marquee = 'on';
});

/* ---------- counters ---------- */

$$('[data-count]').forEach((el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  if (reduceMotion) {
    el.textContent = `${target}${suffix}`;
    return;
  }
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    const start = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && run()),
    { threshold: 0.5 }
  );
  io.observe(el);
});

/* ---------- years / clock ---------- */

$$('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));

/* ---------- generic modal ---------- */

const modal = $('#siteModal');
const modalBody = modal ? $('#siteModalBody', modal) : null;
let modalLastFocus = null;

function openModal(html) {
  if (!modal) return;
  modalLastFocus = document.activeElement;
  if (modalBody) modalBody.innerHTML = html;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  const closer = $('.modal-close', modal);
  if (closer) setTimeout(() => closer.focus({ preventScroll: true }), 60);
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (modalLastFocus && modalLastFocus.focus) modalLastFocus.focus({ preventScroll: true });
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.closest('.modal-close')) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });
}

window.KV = { $, $$, openModal, closeModal, reduceMotion, applyTheme };

/* boot */
document.documentElement.classList.add('js-ready');

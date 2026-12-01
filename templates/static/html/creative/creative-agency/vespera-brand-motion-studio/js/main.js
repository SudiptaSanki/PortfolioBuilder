/* Vespera Studio — interaction layer (ES module, no dependencies) */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

/* ---------- theme ---------- */

const root = document.documentElement;
const themeButtons = $$('[data-theme-toggle]');

function storedTheme() {
  try { return localStorage.getItem('vespera-theme'); } catch (e) { return null; }
}
function applyTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  themeButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(dark));
    if (button.hasAttribute('data-theme-label')) {
      button.textContent = dark ? 'Light mode' : 'Dark mode';
      button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    } else {
      button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }
  });
}

const saved = storedTheme();
applyTheme(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

themeButtons.forEach((button) => button.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('vespera-theme', next); } catch (e) { /* storage blocked */ }
}));

/* ---------- intro curtain ---------- */

const curtain = $('[data-curtain]');
const splitTitles = $$('[data-split]');

function playHero() {
  splitTitles.forEach((title) => title.classList.add('is-live'));
}

if (curtain && !reduced) {
  document.body.classList.add('is-locked');
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    curtain.classList.add('is-lifting');
    document.body.classList.remove('is-locked');
    playHero();
    try { sessionStorage.setItem('vespera-intro', '1'); } catch (e) { /* storage blocked */ }
    window.setTimeout(() => curtain.remove(), 1000);
  };
  window.setTimeout(finish, 1050);
  curtain.addEventListener('click', finish);
  window.addEventListener('keydown', (event) => {
    if (finished) return;
    if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      finish();
    }
  }, { once: true });
} else {
  curtain?.remove();
  document.body.classList.remove('is-locked');
  playHero();
}

/* ---------- split text ---------- */

function splitWords(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  let index = 0;
  nodes.forEach((node) => {
    const text = node.textContent || '';
    if (!text.trim()) return;
    const fragment = document.createDocumentFragment();
    text.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(' '));
        return;
      }
      const outer = document.createElement('span');
      outer.className = 'split-word';
      const inner = document.createElement('span');
      inner.className = 'split-word-inner';
      inner.textContent = part;
      inner.style.setProperty('--i', String(index));
      index += 1;
      outer.appendChild(inner);
      fragment.appendChild(outer);
    });
    node.parentNode?.replaceChild(fragment, node);
  });
}

$$('[data-split]').forEach(splitWords);

/* ---------- reveal on scroll ---------- */

const revealItems = $$('[data-reveal]');
if ('IntersectionObserver' in window && !reduced) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-in'));
}

const workItems = $$('.work-item[data-reveal]');
workItems.forEach((item, i) => item.style.setProperty('--d', `${i * 70}ms`));

/* ---------- header state ---------- */

const header = $('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- mobile drawer ---------- */

const drawer = $('[data-drawer]');
const openButton = $('[data-menu-open]');
const closeButton = $('[data-menu-close]');
let lastFocus = null;

function setDrawer(open) {
  if (!drawer || !openButton) return;
  drawer.classList.toggle('is-open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  if (open) {
    drawer.removeAttribute('inert');
    drawer.scrollTop = 0;
    lastFocus = document.activeElement;
    document.body.classList.add('is-locked');
    closeButton?.focus();
  } else {
    drawer.setAttribute('inert', '');
    document.body.classList.remove('is-locked');
    if (lastFocus instanceof HTMLElement) lastFocus.focus();
  }
  openButton.setAttribute('aria-expanded', String(open));
}

openButton?.addEventListener('click', () => setDrawer(true));
closeButton?.addEventListener('click', () => setDrawer(false));
$$('.drawer-nav a').forEach((link) => link.addEventListener('click', () => setDrawer(false)));
/* Escape works wherever the focus is, not only inside the drawer. */
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && drawer?.classList.contains('is-open')) setDrawer(false);
});
/* Rotating the phone or resizing past the desktop breakpoint must not leave the
   page locked behind an invisible drawer. */
const desktopQuery = window.matchMedia('(min-width: 981px)');
desktopQuery.addEventListener('change', () => {
  if (drawer?.classList.contains('is-open')) setDrawer(false);
});

/* ---------- custom cursor + magnetic buttons ---------- */

if (finePointer && !reduced) {
  root.classList.add('has-cursor');
  const cursor = $('.cursor');
  const dot = $('.cursor-dot');
  const ring = $('.cursor-ring');
  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let ringX = pointerX;
  let ringY = pointerY;

  window.addEventListener('pointermove', (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (dot) dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
  }, { passive: true });

  const tick = () => {
    ringX += (pointerX - ringX) * 0.16;
    ringY += (pointerY - ringY) * 0.16;
    if (ring) ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(tick);
  };
  if (cursor && dot && ring) requestAnimationFrame(tick);

  document.addEventListener('pointerover', (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest('a, button, summary, select, label, [data-cursor-hover]')) {
      cursor?.classList.add('is-hover');
    }
  });
  document.addEventListener('pointerout', (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest('a, button, summary, select, label, [data-cursor-hover]')) {
      cursor?.classList.remove('is-hover');
    }
  });
  window.addEventListener('pointerdown', () => cursor?.classList.add('is-down'));
  window.addEventListener('pointerup', () => cursor?.classList.remove('is-down'));

  $$('[data-magnetic]').forEach((element) => {
    element.addEventListener('pointermove', (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.22;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.3;
      element.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    element.addEventListener('pointerleave', () => {
      element.style.transform = '';
    });
  });
}

/* ---------- work list hover preview ---------- */

const workList = $('[data-work-list]');
const preview = $('[data-work-preview]');
if (workList && preview) {
  const panels = $$('[data-art-panel]', preview);
  const caption = $('[data-preview-caption]', preview);
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rotation = -4;
  let running = false;

  const place = (x, y) => {
    currentX += (x - currentX) * 0.18;
    currentY += (y - currentY) * 0.18;
    rotation += (-3.5 - rotation) * 0.12;
    preview.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${rotation.toFixed(2)}deg)`;
  };

  const loop = () => {
    if (!running) return;
    place(targetX, targetY);
    requestAnimationFrame(loop);
  };

  const show = (row, x, y) => {
    const key = row.dataset.art;
    panels.forEach((panel) => panel.classList.toggle('is-shown', panel.dataset.artPanel === key));
    if (caption && row.dataset.preview) caption.textContent = row.dataset.preview;
    if (!running) {
      currentX = x;
      currentY = y;
      targetX = x;
      targetY = y;
    }
    targetX = x;
    targetY = y;
    preview.classList.add('is-active');
    preview.setAttribute('aria-hidden', 'false');
    if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  };

  const hide = () => {
    preview.classList.remove('is-active');
    preview.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => { running = false; }, 220);
  };

  workList.addEventListener('pointermove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    const row = event.target instanceof Element ? event.target.closest('.work-row') : null;
    if (row && preview.classList.contains('is-active')) {
      targetX = event.clientX;
      targetY = event.clientY;
    }
  });

  $$('.work-row', workList).forEach((row) => {
    row.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      const bounds = row.getBoundingClientRect();
      const x = event.clientX || bounds.right - 120;
      const y = event.clientY || bounds.top + bounds.height / 2;
      show(row, x, y);
    });
    row.addEventListener('pointerleave', hide);
    row.addEventListener('focus', () => {
      const bounds = row.getBoundingClientRect();
      show(row, bounds.right - 120, bounds.top + bounds.height / 2);
    });
    row.addEventListener('blur', hide);
  });

  window.addEventListener('scroll', hide, { passive: true });
}

/* ---------- work filters ---------- */

const filterBar = $('[data-filters]');
if (filterBar) {
  const cards = $$('[data-case-grid] .case-card');
  const buttons = $$('.filter-btn', filterBar);
  const count = $('[data-filter-count]');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter || 'all';
      buttons.forEach((other) => {
        const active = other === button;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      let visible = 0;
      cards.forEach((card) => {
        const show = filter === 'all' || (card.dataset.cat || '').split(' ').includes(filter);
        card.classList.remove('is-shown');
        if (show) {
          card.hidden = false;
          visible += 1;
          requestAnimationFrame(() => card.classList.add('is-shown'));
        } else {
          card.hidden = true;
        }
      });
      if (count) count.textContent = `${visible} project${visible === 1 ? '' : 's'}`;
    });
  });
}

/* ---------- contact form ---------- */

const form = $('[data-contact-form]');
if (form) {
  const success = $('[data-form-success]');
  const nameSuccess = $('[data-success-name]');
  const showError = (field, message) => {
    const wrapper = field.closest('.field');
    wrapper?.classList.add('is-error');
    const error = wrapper?.querySelector('.field-error');
    if (error) error.textContent = message;
    field.setAttribute('aria-invalid', 'true');
  };
  const clearError = (field) => {
    const wrapper = field.closest('.field');
    wrapper?.classList.remove('is-error');
    field.removeAttribute('aria-invalid');
  };

  $$('input, textarea, select', form).forEach((field) => {
    field.addEventListener('input', () => clearError(field));
    field.addEventListener('change', () => clearError(field));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;
    const name = $('#name', form);
    const email = $('#email', form);
    const message = $('#message', form);

    if (name && name.value.trim().length < 2) {
      showError(name, 'Please tell us your name.');
      valid = false;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
      showError(email, 'That email address looks incomplete.');
      valid = false;
    }
    if (message && message.value.trim().length < 10) {
      showError(message, 'A sentence or two is enough, ten characters minimum.');
      valid = false;
    }
    if (!valid) {
      const firstError = form.querySelector('.field.is-error input, .field.is-error textarea');
      firstError?.focus();
      return;
    }

    if (nameSuccess && name) nameSuccess.textContent = name.value.trim().split(/\s+/)[0];
    form.hidden = true;
    success?.classList.add('is-visible');
    success?.querySelector('h2')?.focus();
  });
}

/* ---------- misc ---------- */

$$('[data-year]').forEach((node) => { node.textContent = String(new Date().getFullYear()); });

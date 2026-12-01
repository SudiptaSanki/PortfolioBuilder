/* Kestrel & Co. — interaction layer (ES module, no dependencies) */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- page transitions ---------- */

const transition = $('[data-transition]');

if (root.classList.contains('coming-in')) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => root.classList.remove('coming-in'));
  });
}

window.addEventListener('pageshow', () => {
  transition?.classList.remove('is-covering');
  root.classList.remove('coming-in');
});

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
  let url;
  try { url = new URL(link.href, window.location.href); } catch (e) { return; }
  if (url.origin !== window.location.origin) return;
  if (!url.pathname.endsWith('.html')) return;
  if (url.pathname === window.location.pathname && url.hash) return;
  if (reduced || !transition) return;
  event.preventDefault();
  transition.classList.add('is-covering');
  try { sessionStorage.setItem('kestrel-transition', '1'); } catch (e) { /* blocked */ }
  window.setTimeout(() => { window.location.href = url.href; }, 520);
});

/* ---------- header ---------- */

const header = $('[data-header]');
const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

/* ---------- drawer ---------- */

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
/* Escape works wherever the focus is; the menu never stays stuck over the page. */
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && drawer?.classList.contains('is-open')) setDrawer(false);
});
window.matchMedia('(min-width: 961px)').addEventListener('change', () => {
  if (drawer?.classList.contains('is-open')) setDrawer(false);
});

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
      if (/^\s+$/.test(part)) { fragment.appendChild(document.createTextNode(' ')); return; }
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

$$('[data-split]').forEach((title) => {
  splitWords(title);
  requestAnimationFrame(() => requestAnimationFrame(() => title.classList.add('is-live')));
});

/* ---------- reveal ---------- */

const revealItems = $$('[data-reveal]');
if ('IntersectionObserver' in window && !reduced) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-in'));
}

const workItems = $$('.work-item[data-reveal]');
workItems.forEach((item, i) => item.style.setProperty('--d', `${i * 65}ms`));

/* ---------- work preview ---------- */

const workList = $('[data-work-list]');
const preview = $('[data-work-preview]');
if (workList && preview) {
  const panels = $$('[data-art-panel]', preview);
  const caption = $('[data-preview-caption]', preview);
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let spin = -3;
  let running = false;
  let lastX = 0;

  const show = (row, x, y) => {
    const key = row.dataset.art;
    panels.forEach((panel) => panel.classList.toggle('is-shown', panel.dataset.artPanel === key));
    if (caption && row.dataset.preview) caption.textContent = row.dataset.preview;
    targetX = x;
    targetY = y;
    if (!running) {
      currentX = x;
      currentY = y;
      lastX = x;
      running = true;
      preview.classList.add('is-active');
      preview.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(loop);
    }
  };

  const loop = () => {
    if (!running) return;
    const dx = targetX - currentX;
    currentX += dx * 0.16;
    currentY += (targetY - currentY) * 0.16;
    spin += (Math.max(-9, Math.min(9, dx * 0.35)) - spin) * 0.1;
    const tilt = -3 + spin;
    preview.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${tilt.toFixed(2)}deg)`;
    lastX = currentX;
    requestAnimationFrame(loop);
  };

  const hide = () => {
    preview.classList.remove('is-active');
    preview.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => { running = false; }, 200);
  };

  workList.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const row = event.target instanceof Element ? event.target.closest('.work-row') : null;
    if (!row || !workList.contains(row)) return;
    show(row, event.clientX, event.clientY);
  });
  workList.addEventListener('pointerleave', hide);

  $$('.work-row', workList).forEach((row) => {
    row.addEventListener('focus', () => {
      const bounds = row.getBoundingClientRect();
      show(row, bounds.right - 150, bounds.top + bounds.height / 2);
    });
  });
  workList.addEventListener('focusout', (event) => {
    if (!workList.contains(event.relatedTarget)) hide();
  });

  window.addEventListener('scroll', hide, { passive: true });
}

/* ---------- 3D tilt ---------- */

if (!reduced) {
  $$('[data-tilt]').forEach((card) => {
    const inner = $('.tilt-inner', card);
    if (!inner) return;
    const move = (event) => {
      if (event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateX = (0.5 - py) * 8;
      const rotateY = (px - 0.5) * 10;
      inner.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      inner.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      inner.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    };
    const reset = () => {
      inner.style.transform = '';
    };
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', reset);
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
    field.closest('.field')?.classList.remove('is-error');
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
    if (name && name.value.trim().length < 2) { showError(name, 'Please tell us your name.'); valid = false; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { showError(email, 'That email address looks incomplete.'); valid = false; }
    if (message && message.value.trim().length < 10) { showError(message, 'A sentence about the project is enough to start.'); valid = false; }
    if (!valid) {
      form.querySelector('.field.is-error input, .field.is-error textarea')?.focus();
      return;
    }
    if (nameSuccess && name) nameSuccess.textContent = name.value.trim().split(/\s+/)[0];
    form.hidden = true;
    success?.classList.add('is-visible');
    success?.querySelector('h2')?.focus();
  });
}

$$('[data-year]').forEach((node) => { node.textContent = String(new Date().getFullYear()); });

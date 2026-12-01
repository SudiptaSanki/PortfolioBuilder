/* Northline Craft — interaction layer (ES module, no dependencies) */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- header ---------- */

const header = $('[data-header]');
const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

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
/* Escape works wherever the focus is; the menu never stays stuck over the page. */
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && drawer?.classList.contains('is-open')) setDrawer(false);
});
window.matchMedia('(min-width: 981px)').addEventListener('change', () => {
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

const rule = $('[data-rule]');
if (rule) {
  if ('IntersectionObserver' in window && !reduced) {
    const ruleObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          rule.classList.add('is-drawn');
          ruleObserver.unobserve(rule);
        }
      });
    }, { threshold: 0.9 });
    ruleObserver.observe(rule);
  } else {
    rule.classList.add('is-drawn');
  }
}

/* ---------- counters ---------- */

function animateCount(element) {
  const target = Number(element.dataset.count || 0);
  const suffix = element.dataset.suffix || '';
  const duration = 1500;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = String(Math.round(target * eased)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  if (reduced) {
    element.textContent = String(target) + suffix;
    return;
  }
  requestAnimationFrame(step);
}

const counters = $$('[data-count]');
if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach((counter) => counterObserver.observe(counter));
} else {
  counters.forEach(animateCount);
}

/* ---------- layered parallax ---------- */

const hero = $('[data-hero]');
if (hero && !reduced) {
  const layers = $$('[data-speed]', hero).map((element) => ({
    element,
    speed: Number(element.dataset.speed || 0),
    depth: Number(element.dataset.depth || 0),
    x: 0,
    y: 0,
  }));
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;
  let frame = 0;

  hero.addEventListener('pointermove', (event) => {
    const bounds = hero.getBoundingClientRect();
    targetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    targetY = (event.clientY - bounds.top) / bounds.height - 0.5;
  });
  hero.addEventListener('pointerleave', () => { targetX = 0; targetY = 0; });

  const render = () => {
    const offset = Math.min(window.scrollY, window.innerHeight * 1.1);
    pointerX += (targetX - pointerX) * 0.06;
    pointerY += (targetY - pointerY) * 0.06;
    layers.forEach((layer) => {
      const x = -pointerX * layer.depth;
      const y = offset * layer.speed - pointerY * layer.depth;
      layer.element.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    });
    frame = requestAnimationFrame(render);
  };
  render();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
    } else {
      cancelAnimationFrame(frame);
      render();
    }
  });
}

/* ---------- project filters ---------- */

const filterBar = $('[data-filters]');
if (filterBar) {
  const cards = $$('[data-project-grid] .project-card');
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
      if (count) count.textContent = `${visible} piece${visible === 1 ? '' : 's'}`;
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
    if (message && message.value.trim().length < 10) { showError(message, 'Tell us the room or the piece, even in a sentence.'); valid = false; }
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

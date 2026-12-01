/* Kora Darkroom: navigation, sticker drift, paper reveals, filters,
   the print lightbox, the journal counter and the commission brief. */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------------------------------------------------------------- nav --- */
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

function closeNav() {
  if (!navToggle || !navLinks) return;
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
  navLinks.classList.remove('is-open');
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    navToggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    navLinks.classList.toggle('is-open', !open);
  });

  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeNav();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav')) closeNav();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) closeNav();
  });
}

/* ----------------------------------------------------------- stickers --- */
const hero = document.querySelector('.hero');
const stickers = hero ? [...hero.querySelectorAll('[data-depth]')] : [];

if (hero && stickers.length && !reduced.matches) {
  let mx = 0;
  let my = 0;
  let sy = 0;
  let queued = false;

  const paint = () => {
    queued = false;
    stickers.forEach((el) => {
      const d = parseFloat(el.dataset.depth) || 1;
      el.style.setProperty('--px', `${(mx * 12 * d).toFixed(2)}px`);
      el.style.setProperty('--py', `${(my * 9 * d).toFixed(2)}px`);
      el.style.setProperty('--sy', `${(sy * -0.022 * d).toFixed(2)}px`);
      el.style.setProperty('--rr', `${(mx * 1.1 * d).toFixed(2)}deg`);
    });
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(paint);
    }
  };

  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    queue();
  });
  hero.addEventListener('pointerleave', () => {
    mx = 0;
    my = 0;
    queue();
  });
  window.addEventListener('scroll', () => {
    sy = Math.max(-30, Math.min(30, window.scrollY));
    queue();
  }, { passive: true });
}

/* ------------------------------------------------------------ reveals --- */
const revealables = document.querySelectorAll('.reveal');
if (revealables.length) {
  if (reduced.matches || !('IntersectionObserver' in window)) {
    revealables.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealables.forEach((el) => io.observe(el));
  }
}

/* --------------------------------------------------------- craft notes --- */
document.querySelectorAll('.note-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    if (panel) panel.hidden = open;
  });
});

/* ------------------------------------------------------------- filters --- */
const gallery = document.getElementById('gallery');
if (gallery) {
  const chips = [...document.querySelectorAll('.chip')];
  const tiles = [...gallery.querySelectorAll('.tile')];
  const count = document.getElementById('filter-count');
  const empty = document.getElementById('gallery-empty');

  const apply = (filter) => {
    let shown = 0;
    tiles.forEach((tile) => {
      const keep = filter === 'all' || tile.dataset.cat === filter;
      tile.hidden = !keep;
      if (keep) shown += 1;
    });
    chips.forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter));
    });
    if (count) {
      count.textContent = filter === 'all'
        ? `Showing all ${shown} prints`
        : `Showing ${shown} ${shown === 1 ? 'print' : 'prints'}`;
    }
    if (empty) empty.hidden = shown !== 0;
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => apply(chip.dataset.filter));
  });
}

/* ------------------------------------------------------------ lightbox --- */
const dialog = document.getElementById('lightbox');
if (dialog && gallery) {
  const tiles = () => [...gallery.querySelectorAll('.tile')].filter((t) => !t.hidden);
  const img = document.getElementById('lb-img');
  const series = document.getElementById('lb-series');
  const title = document.getElementById('lb-title');
  const note = document.getElementById('lb-note');
  const film = document.getElementById('lb-film');
  const camera = document.getElementById('lb-camera');
  const place = document.getElementById('lb-place');
  const year = document.getElementById('lb-year');
  const size = document.getElementById('lb-size');
  const counter = document.getElementById('lb-count');
  let current = 0;

  const paint = () => {
    const list = tiles();
    const tile = list[current];
    if (!tile) return;
    const d = tile.dataset;
    img.src = d.src;
    img.alt = d.alt || '';
    series.textContent = `${d.series} · ${d.no}`;
    title.textContent = d.title;
    note.textContent = d.note;
    film.textContent = d.film;
    camera.textContent = d.camera;
    place.textContent = d.place;
    year.textContent = d.year;
    size.textContent = d.size;
    counter.textContent = `Frame ${String(current + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
  };

  const open = (tile) => {
    const list = tiles();
    current = list.indexOf(tile);
    if (current < 0) current = 0;
    paint();
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    if (dialog.open) dialog.close();
  };

  const step = (dir) => {
    const list = tiles();
    if (!list.length) return;
    current = (current + dir + list.length) % list.length;
    paint();
  };

  gallery.addEventListener('click', (e) => {
    const tile = e.target.closest('.tile');
    if (tile) open(tile);
  });

  dialog.querySelector('.lb-close').addEventListener('click', close);
  dialog.querySelector('[data-lb="prev"]').addEventListener('click', () => step(-1));
  dialog.querySelector('[data-lb="next"]').addEventListener('click', () => step(1));

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  });

  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
  });
}

/* ------------------------------------------------------- journal meter --- */
const frameCount = document.getElementById('frame-count');
const frameMeter = document.getElementById('frame-meter');
if (frameCount && frameMeter) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    const frame = Math.max(1, Math.min(36, Math.ceil(p * 36)));
    frameCount.textContent = String(frame).padStart(2, '0');
    frameMeter.style.width = `${Math.max(4, p * 100)}%`;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

/* --------------------------------------------------------------- form --- */
const form = document.getElementById('brief-form');
if (form) {
  const success = document.getElementById('brief-success');
  const status = document.getElementById('form-status');
  const mailto = document.getElementById('brief-mailto');
  const refOut = document.getElementById('brief-ref');
  const summary = document.getElementById('brief-summary');
  const edit = document.getElementById('brief-edit');

  const fields = {
    name: { el: document.getElementById('name'), error: document.getElementById('name-error') },
    email: { el: document.getElementById('email'), error: document.getElementById('email-error') },
    kind: { el: document.getElementById('kind'), error: document.getElementById('kind-error') },
    message: { el: document.getElementById('message'), error: document.getElementById('message-error') },
    consent: { el: document.getElementById('consent'), error: document.getElementById('consent-error') },
  };

  const validateField = (key) => {
    const { el, error } = fields[key];
    let msg = '';
    const value = el.type === 'checkbox' ? el.checked : el.value.trim();

    if (key === 'name' && (value === false || value.length < 2)) msg = 'Please add a name I can use.';
    if (key === 'email') {
      if (!value) msg = 'I need an email to reply to.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) msg = 'That address looks incomplete.';
    }
    if (key === 'kind' && !value) msg = 'Choose what the pictures are for.';
    if (key === 'message' && value.length < 20) msg = 'A sentence or two, so I know what to quote for.';
    if (key === 'consent' && !value) msg = 'Please tick the box so I can reply.';

    if (error) error.textContent = msg;
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };

  Object.keys(fields).forEach((key) => {
    const { el } = fields[key];
    const evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evt, () => {
      if (el.getAttribute('aria-invalid') === 'true') validateField(key);
    });
    el.addEventListener('blur', () => {
      if (el.value || el.type === 'checkbox') validateField(key);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const order = ['name', 'email', 'kind', 'message', 'consent'];
    const results = order.map(validateField);
    const firstBad = order[results.indexOf(false)];
    if (firstBad) {
      if (status) status.textContent = 'One field still needs a look.';
      fields[firstBad].el.focus();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const email = String(data.get('email')).trim();
    const kind = String(data.get('kind'));
    const month = String(data.get('month') || '').trim();
    const place = String(data.get('place') || '').trim();
    const budget = String(data.get('budget') || 'Not sure yet');
    const message = String(data.get('message')).trim();

    const now = new Date();
    const stamp = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, '0')}`;
    const ref = `KD-${stamp}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const lines = [
      `Reference: ${ref}`,
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `For: ${kind}`,
      `Month: ${month || 'not decided'}`,
      `Where: ${place || 'to be decided'}`,
      `Budget: ${budget}`,
      '',
      message,
      '',
      'Sent from the Kora Darkroom commission form.',
    ];

    if (status) status.textContent = '';
    if (refOut) refOut.textContent = ref;
    if (summary) {
      summary.innerHTML = '';
      [
        ['Name', name],
        ['Email', email],
        ['For', kind],
        ['When', month || 'Not decided'],
        ['Where', place || 'Not decided'],
        ['Budget', budget],
      ].forEach(([k, v]) => {
        const row = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = k;
        dd.textContent = v;
        row.append(dt, dd);
        summary.append(row);
      });
    }

    if (mailto) {
      const subject = `Commission brief ${ref} · ${kind}`;
      mailto.href = `mailto:hello@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    }

    form.hidden = true;
    success.classList.add('is-on');
    success.focus({ preventScroll: true });
    success.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'center' });
  });

  if (edit) {
    edit.addEventListener('click', () => {
      success.classList.remove('is-on');
      form.hidden = false;
      fields.name.el.focus();
    });
  }
}

/* Lumen Craft — shared behaviour */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const api = { gallery: null, filter: 'all' };
  window.LUMEN = api;

  /* ---------------- mobile menu ---------------- */
  const menuBtn = $('.menu-btn');
  const mobileNav = $('.mobile-nav');
  if (menuBtn && mobileNav) {
    mobileNav.setAttribute('aria-hidden', 'true');
    mobileNav.setAttribute('inert', '');
    const scrim = document.createElement('div');
    scrim.className = 'menu-scrim';
    scrim.setAttribute('aria-hidden', 'true');
    document.body.appendChild(scrim);
    const setMenu = (open) => {
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (open) mobileNav.scrollTop = 0;
      mobileNav.classList.toggle('is-open', open);
      scrim.classList.toggle('is-on', open);
      mobileNav.setAttribute('aria-hidden', String(!open));
      if (open) mobileNav.removeAttribute('inert');
      else mobileNav.setAttribute('inert', '');
      document.body.classList.toggle('is-locked', open);
    };
    menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
    scrim.addEventListener('click', () => setMenu(false));
    $$('a', mobileNav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    /* a tap anywhere outside the panel dismisses it */
    document.addEventListener('click', (e) => {
      if (!mobileNav.classList.contains('is-open')) return;
      if (e.target.closest('.mobile-nav') || e.target.closest('.menu-btn')) return;
      setMenu(false);
    });
    /* the desktop nav takes over above 880px: never leave the page locked */
    window.matchMedia('(min-width: 881px)').addEventListener('change', () => setMenu(false));
  }

  /* ---------------- marquee loops ---------------- */
  $$('.strip').forEach((strip) => {
    const track = $('.strip-track', strip);
    if (!track) return;
    const clone = track.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    strip.appendChild(clone);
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
      }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });

      reveals.forEach((el) => {
        if (!el.style.getPropertyValue('--d')) {
          const peers = el.parentElement ? $$('.reveal', el.parentElement) : [];
          const i = Math.max(0, peers.indexOf(el));
          el.style.setProperty('--d', `${Math.min(i * 90, 450)}ms`);
        }
        io.observe(el);
      });
    } else {
      reveals.forEach((el) => el.classList.add('is-in'));
    }
  }

  /* ---------------- statement word reveal ---------------- */
  const statement = $('[data-words]');
  if (statement) {
    const words = [];
    const wrapText = (node) => {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
        const span = document.createElement('span');
        span.className = 'w';
        span.textContent = part;
        frag.appendChild(span);
        if (!reduce) words.push(span);
      });
      return frag;
    };

    const source = Array.from(statement.childNodes);
    source.forEach((node) => {
      if (node.nodeType === 3) statement.replaceChild(wrapText(node), node);
      else if (node.nodeType === 1 && node.tagName === 'EM') {
        node.classList.add('w');
        if (!reduce) words.push(node);
      }
    });

    if (!reduce && words.length) {
      let raf = 0;
      const paint = () => {
        raf = 0;
        const rect = statement.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (vh * 0.75 - rect.top) / (rect.height + vh * 0.25)));
        const lit = Math.round(progress * words.length);
        words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
      };
      const schedule = () => { if (!raf) raf = requestAnimationFrame(paint); };
      paint();
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
    }
  }

  /* ---------------- steps rail ---------------- */
  const steps = $('.steps');
  const rail = $('.rail span');
  if (steps && rail && !reduce) {
    let raf = 0;
    const paint = () => {
      raf = 0;
      const rect = steps.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - rect.top) / rect.height));
      rail.parentElement.style.setProperty('--p', progress.toFixed(3));
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }

  /* ---------------- gallery filter ---------------- */
  const cards = $$('.card');
  const filters = $$('[data-filter]');

  const setFilter = (key) => {
    api.filter = key;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === key)));
    cards.forEach((card) => {
      const show = key === 'all' || card.getAttribute('data-cat') === key;
      card.classList.toggle('is-hidden', !show);
    });
    api.visible = cards.filter((c) => !c.classList.contains('is-hidden')).length;
  };

  filters.forEach((b) => b.addEventListener('click', () => setFilter(b.getAttribute('data-filter'))));
  if (cards.length) setFilter('all');

  /* ---------------- lightbox ---------------- */
  const lightbox = $('#lightbox');
  if (lightbox && cards.length) {
    const media = $('.lb-media .ph', lightbox);
    const title = $('[data-lb-title]', lightbox);
    const cat = $('[data-lb-cat]', lightbox);
    const desc = $('[data-lb-desc]', lightbox);
    const count = $('[data-lb-count]', lightbox);
    let list = [];
    let current = 0;

    const render = () => {
      const card = list[current];
      if (!card) return;
      const ph = $('.card-media .ph', card);
      media.className = `ph ${ph.className.replace('ph', '').trim()}`;
      media.setAttribute('role', 'img');
      media.setAttribute('aria-label', card.getAttribute('data-title'));
      title.textContent = card.getAttribute('data-title');
      cat.textContent = card.getAttribute('data-cat-label');
      desc.textContent = card.getAttribute('data-desc');
      count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
    };

    const open = (card) => {
      list = cards.filter((c) => !c.classList.contains('is-hidden'));
      current = Math.max(0, list.indexOf(card));
      render();
      lightbox.showModal();
      document.body.classList.add('is-locked');
    };

    const close = () => {
      lightbox.close();
      document.body.classList.remove('is-locked');
    };

    const step = (dir) => {
      if (!list.length) return;
      current = (current + dir + list.length) % list.length;
      render();
    };

    cards.forEach((card) => {
      const btn = $('.card-btn', card);
      if (btn) btn.addEventListener('click', () => open(card));
    });

    $('[data-lb-close]', lightbox).addEventListener('click', close);
    $('[data-lb-prev]', lightbox).addEventListener('click', () => step(-1));
    $('[data-lb-next]', lightbox).addEventListener('click', () => step(1));

    lightbox.addEventListener('cancel', (e) => {
      e.preventDefault();
      close();
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target !== lightbox) return;
      const r = lightbox.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
    });

    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });

    api.gallery = { open, close, step, count: () => list.length };
  }

  /* ---------------- inquiry form ---------------- */
  const form = $('[data-inquiry]');
  if (form) {
    const success = $('[data-inquiry-success]');
    const setError = (input, message) => {
      const field = input.closest('.field');
      if (!field) return;
      field.classList.add('has-error');
      const err = $('.field-error', field);
      if (err) err.textContent = message;
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      $$('.field', form).forEach((f) => f.classList.remove('has-error'));

      const name = $('#name', form);
      const email = $('#email', form);
      const message = $('#message', form);
      let ok = true;

      if (!name || name.value.trim().length < 2) { setError(name, 'Tell us who we are writing to.'); ok = false; }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { setError(email, 'That email looks incomplete.'); ok = false; }
      if (!message || message.value.trim().length < 10) { setError(message, 'A sentence about the project is enough.'); ok = false; }

      if (!ok) {
        const first = $('.field.has-error input, .field.has-error textarea', form);
        if (first) first.focus();
        return;
      }

      const address = email.value.trim();
      form.style.display = 'none';
      if (success) {
        success.classList.add('is-on');
        const slot = $('[data-inquiry-email]', success);
        if (slot) slot.textContent = address;
      }
      api.inquiry = { email: address };
    });

    $$('.field', form).forEach((field) => {
      const input = $('input, textarea, select', field);
      if (input) input.addEventListener('input', () => field.classList.remove('has-error'));
    });
  }
})();

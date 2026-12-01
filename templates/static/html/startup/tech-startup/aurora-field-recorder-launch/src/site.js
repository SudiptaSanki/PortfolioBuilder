/* Aether Labs — shared behaviour */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------- header ---------------- */
  const head = $('.site-head');
  const onScroll = () => {
    if (head) head.classList.toggle('is-stuck', window.scrollY > 18);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const menuBtn = $('.menu-btn');
  const mobileMenu = $('.mobile-menu');
  let menuScrim = null;
  const closeMenu = () => {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenu.setAttribute('inert', '');
    menuScrim?.classList.remove('is-on');
    document.body.classList.remove('is-locked');
  };

  if (menuBtn && mobileMenu) {
    menuScrim = document.createElement('div');
    menuScrim.className = 'menu-scrim';
    menuScrim.setAttribute('aria-hidden', 'true');
    document.body.appendChild(menuScrim);
    menuScrim.addEventListener('click', closeMenu);
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenu.setAttribute('inert', '');
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      menuBtn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      if (!open) mobileMenu.scrollTop = 0;
      mobileMenu.classList.toggle('is-open', !open);
      menuScrim.classList.toggle('is-on', !open);
      mobileMenu.setAttribute('aria-hidden', String(open));
      if (open) mobileMenu.setAttribute('inert', '');
      else mobileMenu.removeAttribute('inert');
      document.body.classList.toggle('is-locked', !open);
    });
    $$('a', mobileMenu).forEach((a) => a.addEventListener('click', closeMenu));
    /* a tap anywhere else on the page dismisses the menu */
    document.addEventListener('click', (e) => {
      if (!mobileMenu.classList.contains('is-open')) return;
      if (e.target.closest('.mobile-menu') || e.target.closest('.menu-btn')) return;
      closeMenu();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  /* the desktop nav takes over above 900px: never leave the page locked */
  window.matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);

  /* ---------------- reveal ---------------- */
  const revealNodes = $$('.reveal');
  if (revealNodes.length) {
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

      revealNodes.forEach((node, i) => {
        if (!node.style.getPropertyValue('--d')) {
          const group = node.parentElement;
          const peers = group ? $$('.reveal', group) : [];
          const index = Math.max(0, peers.indexOf(node));
          node.style.setProperty('--d', `${Math.min(index * 70, 420)}ms`);
        }
        io.observe(node);
      });
    } else {
      revealNodes.forEach((node) => node.classList.add('is-in'));
    }
  }

  /* ---------------- countdown ---------------- */
  const count = $('[data-countdown]');
  if (count) {
    const target = Date.UTC(2027, 1, 11, 16, 0, 0);
    const fields = {
      days: $('[data-unit="days"]', count),
      hours: $('[data-unit="hours"]', count),
      minutes: $('[data-unit="minutes"]', count),
      seconds: $('[data-unit="seconds"]', count),
    };
    const prev = { days: '', hours: '', minutes: '', seconds: '' };

    const write = (key, value) => {
      const el = fields[key];
      if (!el) return;
      const text = String(value).padStart(2, '0');
      if (prev[key] === text) return;
      prev[key] = text;
      el.textContent = text;
      el.classList.remove('is-tick');
      void el.offsetWidth;
      el.classList.add('is-tick');
    };

    const tick = () => {
      const diff = target - Date.now();
      const lead = $('[data-count-lead]', count);
      if (diff <= 0) {
        write('days', 0);
        write('hours', 0);
        write('minutes', 0);
        write('seconds', 0);
        if (lead) lead.textContent = 'Halo is shipping';
        clearInterval(timer);
        return;
      }
      write('days', Math.floor(diff / 86400000));
      write('hours', Math.floor((diff / 3600000) % 24));
      write('minutes', Math.floor((diff / 60000) % 60));
      write('seconds', Math.floor((diff / 1000) % 60));
    };

    const timer = setInterval(tick, 1000);
    tick();
  }

  /* ---------------- toast ---------------- */
  let toastTimer = null;
  const toastEl = $('.toast');
  const toast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2200);
  };

  /* ---------------- copy ---------------- */
  const fallbackCopy = (text) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (err) { /* no clipboard */ }
    document.body.removeChild(ta);
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const value = btn.getAttribute('data-copy');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(() => toast(`Copied ${value}`)).catch(() => {
        fallbackCopy(value);
        toast(`Copied ${value}`);
      });
    } else {
      fallbackCopy(value);
      toast(`Copied ${value}`);
    }
  });

  /* ---------------- notify ---------------- */
  const dialog = $('#notify');
  const storeKey = 'aether-notify';

  const readStore = () => {
    try { return JSON.parse(localStorage.getItem(storeKey) || 'null'); } catch (err) { return null; }
  };
  const writeStore = (data) => {
    try { localStorage.setItem(storeKey, JSON.stringify(data)); } catch (err) { /* private mode */ }
  };

  if (dialog) {
    const formBody = $('[data-form-body]', dialog);
    const success = $('[data-success]', dialog);
    const form = $('form', dialog);
    const input = form ? $('input[type="email"]', form) : null;
    const field = form ? $('.field', form) : null;
    const errEl = form ? $('.field-error', form) : null;
    const codeEl = $('[data-code]', dialog);
    const successEmail = $('[data-success-email]', dialog);
    let lastFocus = null;

    const showSuccess = (email, code) => {
      if (formBody) formBody.classList.add('is-off');
      if (success) success.classList.add('is-on');
      if (successEmail) successEmail.textContent = email;
      if (codeEl) codeEl.textContent = `REF ${code}`;
    };

    const makeCode = () => {
      const n = Math.floor(Math.random() * 0xfff).toString(16).toUpperCase().padStart(3, '0');
      return `AL-${n}`;
    };

    const open = () => {
      lastFocus = document.activeElement;
      dialog.showModal();
      document.body.classList.add('is-locked');
      const saved = readStore();
      if (saved && saved.email) {
        showSuccess(saved.email, saved.code || 'AL-001');
      } else if (input) {
        setTimeout(() => input.focus(), 90);
      }
    };

    const close = () => {
      dialog.classList.add('is-closing');
      document.body.classList.remove('is-locked');
      setTimeout(() => {
        dialog.classList.remove('is-closing');
        if (dialog.open) dialog.close();
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      }, reduce ? 0 : 250);
    };

    $$('[data-notify-open]').forEach((btn) => btn.addEventListener('click', open));
    $$('[data-close]', dialog).forEach((btn) => btn.addEventListener('click', close));

    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      close();
    });

    dialog.addEventListener('click', (e) => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const outside = e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
      if (outside) close();
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = (input && input.value ? input.value : '').trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
        if (!valid) {
          if (field) field.classList.add('has-error');
          if (errEl) errEl.textContent = email ? 'That address looks incomplete.' : 'Add an email we can write to.';
          if (input) input.focus();
          return;
        }
        if (field) field.classList.remove('has-error');
        const code = makeCode();
        writeStore({ email, code, at: Date.now() });
        showSuccess(email, code);
        toast('Added to the launch list');
      });

      if (input) {
        input.addEventListener('input', () => {
          if (field) field.classList.remove('has-error');
        });
      }
    }
  }

  /* ---------------- inline notify ---------------- */
  $$('[data-inline-form]').forEach((form) => {
    const input = $('input[type="email"]', form);
    const field = $('.field', form);
    const errEl = $('.field-error', form);
    const done = $('[data-inline-done]', form.parentElement || document);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (input && input.value ? input.value : '').trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
      if (!valid) {
        if (field) field.classList.add('has-error');
        if (errEl) errEl.textContent = email ? 'That address looks incomplete.' : 'Add an email we can write to.';
        return;
      }
      if (field) field.classList.remove('has-error');
      const code = Math.floor(Math.random() * 0xfff).toString(16).toUpperCase().padStart(3, '0');
      writeStore({ email, code: `AL-${code}`, at: Date.now() });
      form.classList.add('is-off');
      if (done) {
        done.classList.add('is-on');
        const slot = $('[data-inline-email]', done);
        if (slot) slot.textContent = email;
        const ref = $('[data-inline-code]', done);
        if (ref) ref.textContent = `REF AL-${code}`;
      }
      toast('Added to the launch list');
    });

    if (input) {
      input.addEventListener('input', () => {
        if (field) field.classList.remove('has-error');
      });
    }
  });

  /* ---------------- wordmark asset (press) ---------------- */
  const wordmark = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64" role="img" aria-label="Aether Labs">
      <circle cx="32" cy="32" r="17" fill="none" stroke="#7bf7cf" stroke-width="1.4"/>
      <circle cx="32" cy="32" r="6" fill="#7bf7cf"/>
      <text x="66" y="41" font-family="Instrument Sans, Helvetica, Arial, sans-serif" font-size="24" letter-spacing="5.5" fill="#f2f4f8">AETHER LABS</text>
    </svg>`;

  const preview = $('#wordmarkPreview');
  if (preview) preview.innerHTML = wordmark;

  const downloadSvg = $('[data-download-wordmark]');
  if (downloadSvg) {
    downloadSvg.addEventListener('click', () => {
      const blob = new Blob([wordmark.trim()], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'aether-labs-wordmark.svg';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      toast('Wordmark downloaded');
    });
  }

  const copySvg = $('[data-copy-wordmark]');
  if (copySvg) {
    copySvg.addEventListener('click', () => {
      const text = wordmark.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => toast('Wordmark SVG copied')).catch(() => {
          fallbackCopy(text);
          toast('Wordmark SVG copied');
        });
      } else {
        fallbackCopy(text);
        toast('Wordmark SVG copied');
      }
    });
  }

  const factsheet = $('[data-download-factsheet]');
  if (factsheet) {
    factsheet.addEventListener('click', () => {
      const text = [
        'Aether Labs — press fact sheet',
        '',
        'Company: Aether Labs ApS',
        'Founded: 2024, Copenhagen',
        'Founders: Mara Ilves and Jonas Reuter',
        'Product: Halo, a two-capsule field recorder',
        'Price: EUR 640 at launch',
        'Launch: 11 February 2027',
        'Contact: hello@example.com',
        '',
        'Halo records 32-bit float WAV at up to 96 kHz to 128 GB of internal storage.',
        'The pair of 14 mm capsules is measured per unit and corrected in firmware.',
        'Battery runs 12 hours at 48 kHz. Body is machined aluminium, rated IP54.',
        '',
        'Press images and prototype loan units: hello@example.com',
      ].join('\n');
      const blob = new Blob([text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'aether-labs-fact-sheet.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      toast('Fact sheet downloaded');
    });
  }

  /* ---------------- roadmap rail ---------------- */
  const timeline = $('[data-timeline]');
  if (timeline) {
    let raf = 0;
    const paint = () => {
      raf = 0;
      const rect = timeline.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight * 0.35);
      const passed = window.innerHeight * 0.6 - rect.top;
      const fill = Math.min(1, Math.max(0, passed / total));
      timeline.style.setProperty('--fill', fill.toFixed(3));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }
})();

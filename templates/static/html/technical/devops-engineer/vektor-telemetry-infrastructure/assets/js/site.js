/* Vektor Mono — interaction layer. No dependencies, no build step. */
(() => {
  'use strict';

  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  /* Keep Tab inside an open modal dialog (Chrome's native dialog already
     blocks interaction behind it; this closes the loop at the boundaries). */
  const trapFocus = (dialog) => {
    dialog.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const focusable = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', dialog)
        .filter((el) => el.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  };

  /* Cross-document view transitions --------------------------------------- */
  window.addEventListener('pagereveal', (event) => {
    // Fires only when the browser ran a cross-document view transition.
    if (event.viewTransition) document.documentElement.dataset.vt = 'cross';
  });

  /* Header ---------------------------------------------------------------- */
  const head = $('[data-head]');
  if (head) {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        head.classList.toggle('is-scrolled', window.scrollY > 8);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* UTC clock ------------------------------------------------------------- */
  const clock = $('[data-clock]');
  if (clock) {
    const draw = () => {
      const now = new Date();
      const parts = [now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds()].map((n) => String(n).padStart(2, '0'));
      clock.textContent = `${parts.join(':')} UTC`;
    };
    draw();
    setInterval(draw, 1000);
  }

  /* Mobile menu ----------------------------------------------------------- */
  const menu = $('[data-menu]');
  if (menu) {
    const openBtn = $('[data-menu-open]');
    const closeBtn = $('[data-menu-close]');
    const open = () => {
      if (typeof menu.showModal === 'function') menu.showModal();
      else menu.setAttribute('open', '');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      if (menu.open) menu.close();
      else menu.removeAttribute('open');
      document.body.style.overflow = '';
    };
    openBtn?.addEventListener('click', open);
    closeBtn?.addEventListener('click', close);
    menu.addEventListener('close', () => { document.body.style.overflow = ''; });
    menu.addEventListener('click', (event) => {
      if (event.target === menu) close();
    });
    trapFocus(menu);
  }

  /* Telemetry ticker (home) ---------------------------------------------- */
  const telePath = $('[data-tele-path]');
  if (telePath) {
    const areaPath = $('[data-tele-area]');
    const cursor = $('[data-tele-cursor]');
    const values = {
      spans: $('[data-tele="spans"]'),
      p95: $('[data-tele="p95"]'),
      err: $('[data-tele="err"]'),
      queue: $('[data-tele="queue"]'),
    };
    const W = 320;
    const H = 92;
    let series = Array.from({ length: 34 }, (_, i) => 0.42 + Math.sin(i / 3.1) * 0.18 + Math.sin(i / 1.7) * 0.06);
    let tick = 0;

    const toPath = (pts) => {
      const step = W / (pts.length - 1);
      return pts.map((v, i) => {
        const x = +(i * step).toFixed(2);
        const y = +(H - 8 - clamp(v, 0.05, 0.95) * (H - 18)).toFixed(2);
        return `${i === 0 ? 'M' : 'L'}${x} ${y}`;
      }).join(' ');
    };
    const render = () => {
      const d = toPath(series);
      telePath.setAttribute('d', d);
      if (areaPath) areaPath.setAttribute('d', `${d} L${W} ${H} L0 ${H} Z`);
      if (cursor) {
        const last = series.at(-1);
        cursor.setAttribute('cx', W);
        cursor.setAttribute('cy', (H - 8 - clamp(last, 0.05, 0.95) * (H - 18)).toFixed(2));
      }
    };
    const sample = (base, spread, digits = 0) => (base + (Math.random() - 0.5) * spread).toFixed(digits);

    const advance = () => {
      tick += 1;
      const next = 0.44 + Math.sin(tick / 3.1) * 0.16 + Math.sin(tick / 1.37) * 0.07 + (Math.random() - 0.5) * 0.05;
      series = series.slice(1).concat(clamp(next, 0.06, 0.94));
      render();
      if (values.spans) values.spans.textContent = `${sample(418, 26)}k`;
      if (values.p95) values.p95.textContent = `${sample(38, 4, 1)}ms`;
      if (values.err) values.err.textContent = `${sample(0.021, 0.008, 3)}%`;
      if (values.queue) values.queue.textContent = `${sample(2.4, 1.1, 1)}k`;
    };

    render();
    if (!reduce()) {
      let timer = setInterval(advance, 2600);
      document.addEventListener('visibilitychange', () => {
        clearInterval(timer);
        if (!document.hidden) timer = setInterval(advance, 2600);
      });
    }
  }

  /* Anchor tooltip placement -------------------------------------------------
     Chromium resolves these with CSS anchor positioning. This pass only
     corrects the two edge cases a tooltip can hit on a narrow screen, and
     supplies measured coordinates where anchor positioning is unsupported. */
  const anchorSupported = (() => {
    try {
      return CSS.supports('anchor-name: --vm') && CSS.supports('position-anchor: --vm');
    } catch {
      return false;
    }
  })();

  $$('.mchip-wrap').forEach((wrap) => {
    const chip = $('.mchip', wrap);
    const tip = $('.mtip', wrap);
    if (!chip || !tip) return;

    const place = () => {
      if (!anchorSupported) {
        const r = chip.getBoundingClientRect();
        const width = Math.min(250, window.innerWidth - 16);
        const left = clamp(r.left, 8, window.innerWidth - width - 8);
        const below = r.bottom + 8;
        const flip = below + tip.offsetHeight > window.innerHeight - 8 && r.top - tip.offsetHeight - 8 > 8;
        tip.style.position = 'fixed';
        tip.style.width = `${width}px`;
        tip.style.left = `${left}px`;
        tip.style.top = `${flip ? r.top - tip.offsetHeight - 8 : below}px`;
        return;
      }
      tip.classList.remove('is-up', 'is-left');
      const box = tip.getBoundingClientRect();
      if (box.right > window.innerWidth - 8) tip.classList.add('is-left');
      if (box.bottom > window.innerHeight - 8 && box.top > 8) tip.classList.add('is-up');
    };

    chip.addEventListener('mouseenter', place);
    chip.addEventListener('focus', place);
    chip.addEventListener('mouseleave', () => {
      tip.classList.remove('is-up', 'is-left');
      if (!anchorSupported) tip.style.width = '';
    });
  });

  /* Exclusion clip-path tabs (systems) ----------------------------------- */
  const excl = $('[data-excl]');
  if (excl) {
    const rail = $('[data-excl-rail]', excl);
    const row = $('[data-excl-row]', excl);
    const overlay = $('[data-excl-overlay]', excl);
    const pill = $('[data-excl-pill]', excl);
    const tabs = $$('[role="tab"]', row);
    const cards = $$('[data-sys]');
    const countOut = $('[data-catalog-count]');

    if (overlay && row) {
      overlay.innerHTML = '';
      tabs.forEach((tab) => {
        const ghost = document.createElement('span');
        ghost.className = 'excl-btn';
        ghost.setAttribute('aria-hidden', 'true');
        ghost.innerHTML = tab.innerHTML;
        overlay.appendChild(ghost);
      });
      excl.classList.add('is-live');
    }

    const movePill = (tab) => {
      if (!tab || !rail) return;
      const railBox = rail.getBoundingClientRect();
      const tabbox = tab.getBoundingClientRect();
      rail.style.setProperty('--px', `${tabbox.left - railBox.left - rail.clientLeft}px`);
      rail.style.setProperty('--pw', `${tabbox.width}px`);
    };

    const activate = (tab, focus = false) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      movePill(tab);
      if (focus) tab.focus();
      const filter = tab.dataset.filter || 'all';
      let shown = 0;
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.plane === filter;
        if (!match && card.classList.contains('is-open')) setCard(card, false);
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (countOut) countOut.textContent = `${String(shown).padStart(2, '0')} of ${String(cards.length).padStart(2, '0')} systems`;
      const grid = cards[0]?.parentElement;
      if (grid) {
        grid.dataset.count = String(shown);
        grid.setAttribute('aria-labelledby', tab.id);
      }
    };

    /* System card morph --------------------------------------------------- */
    const setCard = (card, open) => {
      card.classList.toggle('is-open', open);
      const hit = $('.sys-hit', card);
      if (hit) hit.setAttribute('aria-expanded', String(open));
    };

    const morph = (card, force) => {
      const open = typeof force === 'boolean' ? force : !card.classList.contains('is-open');
      if (open) $$('.sys-card.is-open').forEach((other) => { if (other !== card) setCard(other, false); });
      const reveal = () => {
        const box = card.getBoundingClientRect();
        if (box.top > window.innerHeight * 0.45 || box.top < 60) {
          card.scrollIntoView({ block: 'start', behavior: reduce() ? 'auto' : 'smooth' });
        }
      };
      const name = `sys-${card.dataset.id}`;
      if (!document.startViewTransition || reduce()) {
        setCard(card, open);
        if (open) {
          $('.sys-close', card)?.focus({ preventScroll: true });
          reveal();
        }
        return;
      }
      card.style.viewTransitionName = name;
      const transition = document.startViewTransition(() => setCard(card, open));
      transition.finished.finally(() => {
        card.style.viewTransitionName = '';
        if (open) reveal();
      });
      if (open) {
        transition.ready.then(() => $('.sys-close', card)?.focus({ preventScroll: true })).catch(() => {});
      }
    };

    cards.forEach((card) => {
      $('.sys-hit', card)?.addEventListener('click', () => morph(card, true));
      $('.sys-close', card)?.addEventListener('click', () => morph(card, false));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && card.classList.contains('is-open')) {
          event.stopPropagation();
          morph(card, false);
          $('.sys-hit', card)?.focus({ preventScroll: true });
        }
      });
    });

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', (event) => {
        let next = null;
        if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        else if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (event.key === 'Home') next = tabs[0];
        else if (event.key === 'End') next = tabs.at(-1);
        if (next) {
          event.preventDefault();
          activate(next, true);
        }
      });
    });

    const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
    activate(current);
    window.addEventListener('resize', () => movePill(tabs.find((t) => t.getAttribute('aria-selected') === 'true')));
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        movePill(tabs.find((t) => t.getAttribute('aria-selected') === 'true'));
      }).catch(() => {});
    }
  }

  /* Spec sheet dialog ----------------------------------------------------- */
  const sheet = $('[data-sheet]');
  if (sheet) {
    const body = $('[data-sheet-body]', sheet);
    const title = $('[data-sheet-title]', sheet);
    const closeBtn = $('.sheet-close', sheet);

    const openSheet = (card) => {
      const grid = $('.spec-grid', card);
      if (!grid || !body) return;
      const clone = grid.cloneNode(true);
      $$('.spec-actions', clone).forEach((el) => el.remove());
      $$('.mtip', clone).forEach((el) => el.remove());
      $$('.mchip', clone).forEach((el) => {
        el.removeAttribute('style');
        el.removeAttribute('aria-describedby');
      });
      body.innerHTML = '';
      body.appendChild(clone);
      const name = $('h3', card)?.textContent?.trim() || 'System spec';
      if (title) title.textContent = name;
      if (typeof sheet.showModal === 'function') sheet.showModal();
      else sheet.setAttribute('open', '');
      closeBtn?.focus({ preventScroll: true });
    };

    $$('[data-sheet-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('[data-sys]');
        if (card) openSheet(card);
      });
    });
    closeBtn?.addEventListener('click', () => sheet.close());
    sheet.addEventListener('click', (event) => {
      if (event.target === sheet) sheet.close();
    });
    trapFocus(sheet);
  }

  /* Changelog ------------------------------------------------------------- */
  const log = $('[data-log]');
  if (log) {
    const items = $$('.log-item', log);
    const pills = $$('[data-log-filter]');
    const counter = $('[data-log-count]');

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
        const filter = pill.dataset.logFilter;
        let shown = 0;
        items.forEach((item) => {
          const match = filter === 'all' || item.dataset.kind === filter;
          item.hidden = !match;
          if (match) shown += 1;
        });
        if (counter) counter.textContent = `${String(shown).padStart(2, '0')} entries`;
        const visible = items.find((item) => !item.hidden);
        if (visible) setFocus(visible, false);
      });
    });

    const setFocus = (item, scroll = true) => {
      items.forEach((i) => i.classList.toggle('is-focus', i === item));
      const btn = $('.log-toggle', item);
      if (btn) {
        if (scroll) btn.focus({ preventScroll: true });
        if (scroll) item.scrollIntoView({ block: 'nearest', behavior: reduce() ? 'auto' : 'smooth' });
      }
    };

    $$('.log-toggle', log).forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
      });
    });

    let cursor = -1;
    document.addEventListener('keydown', (event) => {
      const target = event.target;
      const typing = target instanceof HTMLElement && (target.matches('input, textarea, select, [contenteditable="true"]') || target.closest('[contenteditable="true"]'));
      if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      const key = event.key.toLowerCase();
      if (key !== 'j' && key !== 'k') return;
      const visible = items.filter((item) => !item.hidden);
      if (!visible.length) return;
      const active = document.activeElement;
      const activeItem = active instanceof Element ? active.closest('.log-item') : null;
      if (activeItem) {
        const index = visible.indexOf(activeItem);
        if (index >= 0) cursor = index;
      }
      const step = event.key.toLowerCase() === 'j' ? 1 : -1;
      const next = visible[clamp(cursor + step, 0, visible.length - 1)];
      cursor = visible.indexOf(next);
      event.preventDefault();
      setFocus(next);
    });

    const first = items.find((item) => !item.hidden);
    if (first) first.classList.add('is-focus');
    if (counter) counter.textContent = `${String(items.length).padStart(2, '0')} entries`;
  }

  /* Contact form ---------------------------------------------------------- */
  const form = $('[data-contact-form]');
  if (form) {
    const shell = form.closest('.form-shell');
    const success = $('.form-success', shell);
    const fields = {
      name: { el: $('#f-name'), test: (v) => v.trim().length >= 2, message: 'Use at least two characters so we know who we are replying to.' },
      email: { el: $('#f-email'), test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), message: 'That address is missing something. Check for a typo.' },
      scope: { el: $('#f-scope'), test: (v) => v !== '', message: 'Pick a range so we can size the work.' },
      message: { el: $('#f-message'), test: (v) => v.trim().length >= 20, message: 'Twenty characters or more, please. The shape of the problem helps most.' },
    };

    const errorFor = (el) => el.closest('.field')?.querySelector('.err');

    const validate = (key) => {
      const field = fields[key];
      if (!field?.el) return true;
      const ok = field.test(field.el.value);
      const wrap = field.el.closest('.field');
      const err = errorFor(field.el);
      wrap?.classList.toggle('has-error', !ok);
      field.el.setAttribute('aria-invalid', String(!ok));
      if (err) err.textContent = ok ? '' : field.message;
      return ok;
    };

    Object.keys(fields).forEach((key) => {
      const el = fields[key].el;
      if (!el) return;
      el.addEventListener('blur', () => {
        if (el.value.trim() !== '') validate(key);
      });
      el.addEventListener('input', () => {
        if (el.closest('.field')?.classList.contains('has-error')) validate(key);
      });
    });

    const messageEl = fields.message.el;
    const counter = $('[data-char-count]');
    if (messageEl && counter) {
      const draw = () => { counter.textContent = `${messageEl.value.length} / 1200`; };
      messageEl.addEventListener('input', draw);
      draw();
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const results = Object.keys(fields).map(validate);
      if (results.includes(false)) {
        const firstBad = Object.keys(fields).find((key) => fields[key].el?.closest('.field')?.classList.contains('has-error'));
        fields[firstBad]?.el?.focus();
        return;
      }
      const ref = `VM-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
      const refEl = $('[data-ref]', shell);
      if (refEl) refEl.textContent = ref;
      shell.classList.add('is-sent');
      success?.focus();
      window.scrollTo({ top: shell.getBoundingClientRect().top + window.scrollY - 110, behavior: reduce() ? 'auto' : 'smooth' });
    });
  }
})();

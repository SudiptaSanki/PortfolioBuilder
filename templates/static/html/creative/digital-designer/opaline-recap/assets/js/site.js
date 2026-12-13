/* Opaline Recap — shared shell behaviour
   Drawer, toast, reveal, scroll spy, counters, dialog/bottom-sheet controller. */

(function () {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const body = document.body;

  /* ---------------- toast ---------------- */

  const toastEl = $('[data-toast-el]');
  const toastText = $('[data-toast-text]');
  let toastTimer = 0;

  function toast(message) {
    if (!toastEl || !toastText) return;
    toastText.textContent = message;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 3600);
  }

  /* ---------------- copy link ---------------- */

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(() => true, () => legacyCopy(text));
    }
    return Promise.resolve(legacyCopy(text));
  }

  function copyLink() {
    return copyText(location.href.split('#')[0]);
  }

  function legacyCopy(text) {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;top:-1000px;left:0;opacity:0';
    document.body.appendChild(field);
    field.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    field.remove();
    return ok;
  }

  $$('[data-share]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const message = btn.getAttribute('data-toast') || 'Link copied.';
      copyLink().then((ok) => {
        toast(ok ? message : 'Copy blocked by the browser. The address is in the bar above.');
      });
    });
  });

  /* ---------------- drawer ---------------- */

  const drawer = $('#drawer');
  const scrim = $('#scrim');
  const openBtn = $('#drawerOpen');
  const closeBtn = $('#drawerClose');
  let lastFocus = null;

  const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

  function trapInside(container, event) {
    const items = $$(FOCUSABLE, container).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  let drawerCloseTimer = 0;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    clearTimeout(drawerCloseTimer);
    drawer.classList.add('is-mounted');
    void drawer.offsetWidth;
    requestAnimationFrame(() => drawer.classList.add('is-open'));
    drawer.setAttribute('aria-hidden', 'false');
    if (scrim) { scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-open')); }
    body.classList.add('is-locked');
    if (openBtn) { openBtn.classList.add('is-on'); openBtn.setAttribute('aria-expanded', 'true'); openBtn.setAttribute('aria-label', 'Close menu'); }
    const first = $$(FOCUSABLE, drawer)[0];
    if (first) setTimeout(() => first.focus(), 120);
  }

  function closeDrawer(restore) {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    clearTimeout(drawerCloseTimer);
    drawerCloseTimer = setTimeout(() => {
      if (!drawer.classList.contains('is-open')) drawer.classList.remove('is-mounted');
    }, 520);
    if (scrim) {
      scrim.classList.remove('is-open');
      setTimeout(() => { if (!scrim.classList.contains('is-open')) scrim.hidden = true; }, 320);
    }
    body.classList.remove('is-locked');
    if (openBtn) { openBtn.classList.remove('is-on'); openBtn.setAttribute('aria-expanded', 'false'); openBtn.setAttribute('aria-label', 'Open menu'); }
    if (restore !== false && lastFocus) lastFocus.focus();
  }

  if (openBtn) openBtn.addEventListener('click', () => {
    if (drawer.classList.contains('is-open')) closeDrawer(); else openDrawer();
  });
  if (closeBtn) closeBtn.addEventListener('click', () => closeDrawer());
  if (scrim) scrim.addEventListener('click', () => closeDrawer());
  $$('#drawer a').forEach((a) => a.addEventListener('click', () => closeDrawer(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeDrawer();
    if (window.Opaline && window.Opaline.sheet) window.Opaline.sheet.close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !drawer || !drawer.classList.contains('is-open')) return;
    trapInside(drawer, e);
  });

  /* ---------------- dialog / bottom sheet ---------------- */

  const sheetState = { wrap: null, opener: null };

  const sheet = {
    open(id, opener) {
      const wrap = typeof id === 'string' ? document.getElementById(id) : id;
      if (!wrap) return;
      sheetState.wrap = wrap;
      sheetState.opener = opener || document.activeElement;
      wrap.classList.add('is-open');
      wrap.setAttribute('aria-hidden', 'false');
      body.classList.add('is-locked');
      const panel = $('.sheet', wrap);
      const focusable = panel ? $$(FOCUSABLE, panel) : [];
      const target = panel && panel.querySelector('[data-autofocus]');
      setTimeout(() => (target || focusable[0] || panel).focus(), 160);
      wrap.addEventListener('keydown', onSheetKey);
      document.dispatchEvent(new CustomEvent('sheet:open', { detail: { id: wrap.id } }));
    },
    close() {
      const wrap = sheetState.wrap;
      if (!wrap || !wrap.classList.contains('is-open')) return;
      wrap.classList.remove('is-open');
      wrap.setAttribute('aria-hidden', 'true');
      wrap.removeEventListener('keydown', onSheetKey);
      body.classList.remove('is-locked');
      if (sheetState.opener && sheetState.opener.focus) sheetState.opener.focus();
      document.dispatchEvent(new CustomEvent('sheet:close', { detail: { id: wrap.id } }));
      sheetState.wrap = null;
    }
  };

  function onSheetKey(e) {
    const wrap = sheetState.wrap;
    if (!wrap) return;
    if (e.key === 'Escape') {
      e.stopPropagation();
      sheet.close();
      return;
    }
    if (e.key === 'Tab') {
      const panel = $('.sheet', wrap);
      if (panel) trapInside(panel, e);
    }
  }

  document.addEventListener('click', (e) => {
    const close = e.target.closest('[data-sheet-close]');
    if (close && sheetState.wrap) { sheet.close(); return; }
    const rim = e.target.classList && e.target.classList.contains('rim');
    if (rim && sheetState.wrap) sheet.close();
  });

      window.Opaline = { toast: toast, sheet: sheet, reduce: reduce, copyLink: copyLink, copyText: copyText };

  /* ---------------- reveal ---------------- */

  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealItems.forEach((el) => io.observe(el));
    setTimeout(() => revealItems.forEach((el) => el.classList.add('is-in')), 2600);
  } else {
    revealItems.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------------- scroll spy + progress ---------------- */

  const spyLinks = $$('[data-spy-links] a[href^="#"]');
  const sections = $$('[data-step]');
  const progressEls = $$('[data-progress]');
  const progressLabels = $$('[data-progress-label]');

  function stepFor(id) {
    return spyLinks.filter((a) => a.getAttribute('href') === '#' + id);
  }

  function markStep(id) {
    spyLinks.forEach((a) => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }

  if (sections.length) {
    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) markStep(entry.target.id);
        });
      }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
      sections.forEach((s) => spy.observe(s));
    }
    // anchor clicks always win the highlight immediately
    spyLinks.forEach((a) => a.addEventListener('click', () => {
      const id = a.getAttribute('href').slice(1);
      markStep(id);
      if (window.Opaline && reduce.matches) {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView();
      }
    }));
    if (sections[0]) markStep(sections[0].id);
  }

  let rafTick = 0;
  function updateProgress() {
    rafTick = 0;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressEls.forEach((el) => { el.style.width = pct.toFixed(1) + '%'; });
    progressLabels.forEach((el) => { el.textContent = Math.round(pct) + '%'; });
  }
  function queueProgress() {
    if (!rafTick) rafTick = requestAnimationFrame(updateProgress);
  }
  window.addEventListener('scroll', queueProgress, { passive: true });
  window.addEventListener('resize', queueProgress);
  updateProgress();

  /* ---------------- counters ---------------- */

  const countGroups = $$('[data-count-group]');
  function runCounts(group) {
    $$('[data-count]', group).forEach((el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      if (!isFinite(target)) return;
      if (reduce.matches) {
        el.textContent = target.toLocaleString('en-GB');
        return;
      }
      const duration = 1100;
      const start = performance.now();
      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-GB');
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }
  if (countGroups.length) {
    if ('IntersectionObserver' in window && !reduce.matches) {
      const cio = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { runCounts(entry.target); cio.unobserve(entry.target); }
        });
      }, { threshold: 0.35 });
      countGroups.forEach((g) => cio.observe(g));
    } else {
      countGroups.forEach(runCounts);
    }
  }

  /* ---------------- page prefs ---------------- */

  if (document.documentElement.scrollHeight <= window.innerHeight + 4 && !drawer) {
    body.classList.add('is-short');
  }
})();

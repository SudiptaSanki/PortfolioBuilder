/* Zingara 2026 — shared UI helpers */
(function () {
  'use strict';

  const $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  const $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lockCount = 0;
  function lockScroll(on) {
    lockCount = Math.max(0, lockCount + (on ? 1 : -1));
    document.body.classList.toggle('is-locked', lockCount > 0);
  }

  /* ---------- generic focus trap ---------- */
  function focusables(container) {
    return $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement; });
  }
  function trapTab(container, e) {
    if (e.key !== 'Tab') return;
    const list = focusables(container);
    if (!list.length) return;
    const first = list[0], last = list[list.length - 1];
    if (e.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  /* ---------- modal ---------- */
  const openModals = [];
  document.addEventListener('keydown', function (e) {
    if (!openModals.length) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal(openModals[openModals.length - 1].modal);
    } else if (e.key === 'Tab') {
      trapTab(openModals[openModals.length - 1].modal, e);
    }
  });
  function openModal(modal, opts) {
    if (!modal) return;
    opts = opts || {};
    const prev = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    lockScroll(true);
    openModals.push({ modal: modal, prev: prev });
    const target = opts.focus ? $(opts.focus, modal) : null;
    const fallback = $('.modal__close', modal);
    setTimeout(function () {
      const f = target || fallback;
      if (f) f.focus({ preventScroll: true }); else modal.focus();
    }, 60);
    function modalKey(e) { trapTab(modal, e); }
    modal.addEventListener('keydown', modalKey);
    modal._key = modalKey;
    if (opts.onClose) modal._onClose = opts.onClose;
  }
  function closeModal(modal) {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    lockScroll(false);
    const idx = openModals.map(function (o) { return o.modal; }).lastIndexOf(modal);
    let prev = null;
    if (idx > -1) prev = openModals.splice(idx, 1)[0].prev;
    if (modal._key) { modal.removeEventListener('keydown', modal._key); modal._key = null; }
    if (typeof modal._onClose === 'function') { modal._onClose(); modal._onClose = null; }
    if (prev && prev.focus) setTimeout(function () { prev.focus(); }, 20);
  }

  /* ---------- toast ---------- */
  let toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ---------- drawer ---------- */
  const burger = $('#burger');
  const drawer = $('#drawer');
  let drawerKey = null;
  function openDrawer() {
    if (!drawer) return;
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    drawer.classList.add('is-open');
    lockScroll(true);
    const first = $('.drawer__link', drawer);
    setTimeout(function () { if (first) first.focus(); }, 120);
    drawerKey = function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); }
      else trapTab(drawer, e);
    };
    drawer.addEventListener('keydown', drawerKey);
    document.addEventListener('keydown', drawerEsc);
  }
  function drawerEsc(e) { if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer(); }
  function closeDrawer(restore) {
    if (!drawer) return;
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    drawer.classList.remove('is-open');
    lockScroll(false);
    if (drawerKey) { drawer.removeEventListener('keydown', drawerKey); drawerKey = null; }
    document.removeEventListener('keydown', drawerEsc);
    if (restore !== false) burger.focus();
  }
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer(); else openDrawer();
    });
    $$('.drawer__link', drawer).forEach(function (a) {
      a.addEventListener('click', function () { closeDrawer(false); });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && drawer.classList.contains('is-open')) closeDrawer(false);
    });
  }

  /* ---------- close buttons ---------- */
  $$('.modal').forEach(function (m) {
    $$('[data-close]', m).forEach(function (btn) {
      btn.addEventListener('click', function () { closeModal(m); });
    });
  });

  /* ---------- reveal ---------- */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-seen'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-seen'); });
  }

  /* ---------- copy ---------- */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
    return Promise.resolve();
  }

  window.ZGUI = {
    $: $, $$: $$, reduce: reduce, openModal: openModal, closeModal: closeModal,
    toast: toast, copyText: copyText, lockScroll: lockScroll, trapTab: trapTab
  };
})();

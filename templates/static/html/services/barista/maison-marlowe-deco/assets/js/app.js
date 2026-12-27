/* Maison Marlowe — shared behaviour
   header state · drawer · reveal-on-scroll · hero depth parallax */

(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var head = document.getElementById('head');
  var drawer = document.getElementById('drawer');
  var burger = document.getElementById('burger');
  var drawerClose = document.getElementById('drawer-close');
  var lastFocus = null;

  /* ---------- header ---------- */
  function onScroll() {
    if (!head) return;
    var solid = window.scrollY > 24 || head.dataset.forceSolid === 'true';
    head.classList.toggle('is-solid', solid);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- drawer ---------- */
  function focusables(root) {
    return Array.prototype.slice
      .call(root.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.removeAttribute('hidden');
    if (burger) burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    var first = drawer.querySelector('a, button');
    window.setTimeout(function () { if (first) first.focus(); }, 120);
  }

  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    window.setTimeout(function () {
      drawer.setAttribute('hidden', '');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }, 480);
  }

  if (burger) {
    burger.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });
  }
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer();
    });
    drawer.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = focusables(drawer);
      if (!f.length) return;
      var first = f[0];
      var last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 960) closeDrawer();
  });

  /* ---------- reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && !reduce.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- hero depth ---------- */
  var hero = document.querySelector('.hero');
  var stage = hero ? hero.querySelector('.stage') : null;
  var cut = hero ? hero.querySelector('.stage__cut') : null;

  if (hero && stage && !reduce.matches) {
    var tx = 0, ty = 0, cx = 0, cy = 0, sy = 0, raf = null, active = false;

    function render() {
      raf = null;
      stage.style.setProperty('--mx', cx.toFixed(3));
      stage.style.setProperty('--my', cy.toFixed(3));
      if (cut) {
        cut.style.setProperty('--rx', (-cy * 5).toFixed(2) + 'deg');
        cut.style.setProperty('--ry', (cx * 7).toFixed(2) + 'deg');
        cut.style.setProperty('--sy', sy.toFixed(1) + 'px');
      }
    }
    function schedule() { if (!raf) raf = window.requestAnimationFrame(render); }

    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      active = true;
      lerp();
    });
    hero.addEventListener('pointerleave', function () {
      tx = 0; ty = 0; active = false; lerp();
    });

    function lerp() {
      if (active) {
        cx += (tx - cx) * 0.14;
        cy += (ty - cy) * 0.14;
        schedule();
        if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) window.requestAnimationFrame(lerp);
      } else {
        cx += (0 - cx) * 0.08;
        cy += (0 - cy) * 0.08;
        schedule();
        if (Math.abs(cx) > 0.001 || Math.abs(cy) > 0.001) window.requestAnimationFrame(lerp);
      }
    }
    window.addEventListener('scroll', function () {
      var y = Math.min(window.scrollY, hero.offsetHeight);
      sy = -(y * 0.13);
      if (cut) cut.style.setProperty('--sy', sy.toFixed(1) + 'px');
    }, { passive: true });
  }

  /* ---------- year ---------- */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = String(new Date().getFullYear());
})();

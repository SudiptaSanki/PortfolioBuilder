/* Valentina Moreau — haute-couture rebuild.
   Three jobs only: the rail-ticket mobile menu, the Pull the Look
   tag (credits, total, returns), the booking form, and reveal.
   No audio — the stub's hover shutter synth failed the sound
   need-test (styling is not a sound trade) and was deleted. */
(function () {
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile menu: the curtain panel ---------- */
  var btn = document.querySelector('.menu-btn');
  var panel = document.getElementById('mobile-panel');
  if (btn && panel) {
    var firstLink = panel.querySelector('a');
    function setOpen(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.classList.toggle('open', open);
      if (open && firstLink) { firstLink.focus({ preventScroll: true }); }
      if (!open) { btn.focus({ preventScroll: true }); }
    }
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) { setOpen(false); }
    });
    document.addEventListener('click', function (e) {
      if (panel.classList.contains('open') && !panel.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
        btn.setAttribute('aria-expanded', 'false');
        panel.classList.remove('open');
      }
    });
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        btn.setAttribute('aria-expanded', 'false');
        panel.classList.remove('open');
      });
    });
  }

  /* ---------- Pull the Look ---------- */
  var lookCard = document.querySelector('.look-card');
  if (lookCard) {
    var fmt = function (n) { return '€' + n.toLocaleString('en-US'); };
    var picked = {};
    var statusWords = {
      sample: 'showroom sample',
      archive: 'insured archive loan',
      loan: 'secured loan',
      purchased: 'purchased piece'
    };
    function current(slot) {
      return document.querySelector('.opt[data-slot="' + slot + '"][aria-pressed="true"]');
    }
    function refresh() {
      var slots = ['garment', 'shoes', 'finish'];
      var total = 0, credits = [], borrowed = [], statuses = [];
      slots.forEach(function (slot) {
        var el = current(slot);
        if (!el) { return; }
        var d = el.dataset;
        picked[slot] = d;
        total += parseInt(d.price, 10);
        credits.push(d.name + ', ' + d.house + '.');
        document.getElementById('row-' + slot + '-name').textContent =
          d.name.split(',')[0] + ' — ' + d.house;
        document.getElementById('row-' + slot + '-price').textContent = fmt(parseInt(d.price, 10));
        if (d.status !== 'purchased') {
          borrowed.push(d);
          statuses.push(statusWords[d.status]);
        }
      });
      document.getElementById('credit-line').textContent = credits.join(' ');
      document.getElementById('look-total').textContent = fmt(total);
      var loan = document.getElementById('loan-line');
      if (borrowed.length === 3) {
        loan.innerHTML = '<strong>Returns:</strong> all 3 pieces are borrowed — ' +
          statuses.join(', ').replace(/, ([^,]*)$/, ' and $1') +
          '. Everything is condition-checked, steamed and back with its house by <strong>Tuesday, 18:00</strong>.';
      } else if (borrowed.length === 0) {
        loan.innerHTML = '<strong>Returns:</strong> nothing to return — all 3 pieces were purchased against the client budget and stay with the client. The rail travels home empty, which is its own kind of luxury.';
      } else {
        var bought = 3 - borrowed.length;
        loan.innerHTML = '<strong>Returns:</strong> ' + borrowed.length + ' of 3 pieces are borrowed (' +
          statuses.join(', ').replace(/, ([^,]*)$/, ' and $1') + '); ' + bought +
          (bought === 1 ? ' piece was' : ' pieces were') +
          ' purchased and stays with the client. The borrowed pieces are condition-checked, steamed and back with their houses by <strong>Tuesday, 18:00</strong>.';
      }
      var titles = {
        'Atelier Lumière': 'The opening look',
        'Maison Verre': 'The opening look',
        'Studio Ansel archive': 'The archive look'
      };
      document.getElementById('look-title').textContent =
        titles[picked.garment.house] || 'The opening look';
    }
    document.querySelectorAll('.opt').forEach(function (el) {
      el.addEventListener('click', function () {
        var slot = el.dataset.slot;
        document.querySelectorAll('.opt[data-slot="' + slot + '"]').forEach(function (o) {
          o.setAttribute('aria-pressed', o === el ? 'true' : 'false');
        });
        refresh();
      });
    });
    refresh();
  }

  /* ---------- reveal on scroll (reading order, nothing more) ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length && !reduceMotion && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- booking form (demonstration — transmits nothing) ---------- */
  var form = document.getElementById('book-form');
  if (form) {
    var fields = {
      name: { el: document.getElementById('f-name'), err: document.getElementById('e-name'),
              ok: function (v) { return v.trim().length >= 2; } },
      email: { el: document.getElementById('f-email'), err: document.getElementById('e-email'),
               ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
      type: { el: document.getElementById('f-type'), err: document.getElementById('e-type'),
              ok: function (v) { return v !== ''; } },
      when: { el: document.getElementById('f-when'), err: document.getElementById('e-when'),
              ok: function (v) { return v.trim().length >= 4; } },
      msg: { el: document.getElementById('f-msg'), err: document.getElementById('e-msg'),
             ok: function (v) { return v.trim().length >= 10; } }
    };
    function validate(key, focus) {
      var f = fields[key];
      var valid = f.ok(f.el.value);
      f.el.setAttribute('aria-invalid', valid ? 'false' : 'true');
      f.err.classList.toggle('show', !valid);
      if (!valid && focus) { f.el.focus(); }
      return valid;
    }
    Object.keys(fields).forEach(function (key) {
      fields[key].el.addEventListener('blur', function () { validate(key, false); });
      fields[key].el.addEventListener('input', function () {
        if (fields[key].el.getAttribute('aria-invalid') === 'true') { validate(key, false); }
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var keys = Object.keys(fields);
      var firstBad = null;
      keys.forEach(function (key) {
        if (!validate(key, false) && !firstBad) { firstBad = key; }
      });
      if (firstBad) { fields[firstBad].el.focus(); return; }
      var ref = 'VM-2026-' + String(Math.floor(1000 + Math.random() * 9000));
      document.getElementById('conf-ref').textContent = ref;
      form.style.display = 'none';
      var conf = document.getElementById('confirmation');
      conf.classList.add('show');
      conf.setAttribute('tabindex', '-1');
      conf.focus({ preventScroll: false });
    });
  }
})();

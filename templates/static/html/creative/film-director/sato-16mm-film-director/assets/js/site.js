/* Soren Sato, shared interactions.
   Small, dependency free, one module per page section. */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var openLayers = 0;

  function lockScroll(on) {
    openLayers = Math.max(0, openLayers + (on ? 1 : -1));
    document.body.style.overflow = openLayers > 0 ? 'hidden' : '';
  }

  function focusables(root) {
    return Array.prototype.slice
      .call(
        root.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
        )
      )
      .filter(function (el) {
        return el.offsetParent !== null || el === document.activeElement;
      });
  }

  function trap(container) {
    function onKey(e) {
      if (e.key !== 'Tab') return;
      var items = focusables(container);
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    container.addEventListener('keydown', onKey);
    return function () { container.removeEventListener('keydown', onKey); };
  }

  /* ---------------------------------------------------------------- year */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* --------------------------------------------------------- sticky header */
  var topbar = document.getElementById('topbar');
  if (topbar) {
    var onScroll = function () {
      topbar.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --------------------------------------------------------- mobile drawer */
  var drawer = document.getElementById('drawer');
  var openBtn = document.getElementById('menu-open');
  var closeBtn = document.getElementById('menu-close');

  if (drawer && openBtn && closeBtn) {
    var lastFocus = null;
    var releaseTrap = null;

    var openDrawer = function () {
      lastFocus = document.activeElement;
      drawer.inert = false;
      drawer.setAttribute('data-open', 'true');
      openBtn.setAttribute('aria-expanded', 'true');
      lockScroll(true);
      releaseTrap = trap(drawer);
      var first = drawer.querySelector('.drawer-nav a');
      if (first) first.focus();
    };

    var closeDrawer = function () {
      drawer.setAttribute('data-open', 'false');
      drawer.inert = true;
      openBtn.setAttribute('aria-expanded', 'false');
      lockScroll(false);
      if (releaseTrap) { releaseTrap(); releaseTrap = null; }
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    openBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.getAttribute('data-open') === 'true') closeDrawer();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && drawer.getAttribute('data-open') === 'true') closeDrawer();
    });
  }

  /* ---------------------------------------------------------------- chips */
  function wireFilters(selector, itemSelector, attr) {
    var bar = document.querySelector(selector);
    if (!bar) return;

    var chips = Array.prototype.slice.call(bar.querySelectorAll('.chip'));
    var items = Array.prototype.slice.call(document.querySelectorAll(itemSelector));
    var result = document.querySelector('[data-result]');

    function apply(value) {
      var shown = 0;
      items.forEach(function (item) {
        var match = value === 'all' || item.getAttribute(attr) === value;
        item.hidden = !match;
        if (match) shown += 1;
      });
      if (result) {
        var word = result.getAttribute('data-word') || 'items';
        result.textContent = shown + ' ' + (shown === 1 ? word.replace(/s$/, '') : word);
      }
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
        chip.setAttribute('aria-pressed', 'true');
        apply(chip.getAttribute('data-filter'));
      });
    });

    apply('all');
  }

  wireFilters('[data-filters="work"]', '.work', 'data-cat');
  wireFilters('[data-filters="rooms"]', '.ledger-row', 'data-city');

  /* ------------------------------------------------------------ reel modal */
  var modal = document.getElementById('reel-modal');
  if (modal) {
    var panel = modal.querySelector('.modal-panel');
    var media = document.getElementById('modal-media');
    var titleEl = document.getElementById('modal-title');
    var catEl = document.getElementById('modal-cat');
    var yearEl = document.getElementById('modal-year');
    var descEl = document.getElementById('modal-desc');
    var listEl = document.getElementById('modal-spec');
    var trigger = null;
    var releaseModalTrap = null;
    var scrubTimer = null;

    var stopScrub = function () {
      if (scrubTimer) { clearInterval(scrubTimer); scrubTimer = null; }
      var bar = modal.querySelector('.scrub i');
      var tc = modal.querySelector('[data-timecode]');
      if (bar) bar.style.width = '0%';
      if (tc) tc.textContent = '00:00';
    };

    var openModal = function (btn) {
      trigger = btn;
      var data = btn.dataset;
      titleEl.textContent = data.title;
      catEl.textContent = data.cat;
      yearEl.textContent = data.year;
      descEl.textContent = data.desc;

      media.innerHTML = '';
      if (data.img) {
        var img = document.createElement('img');
        img.src = data.img;
        img.alt = data.alt || '';
        media.appendChild(img);
      } else {
        var plate = document.createElement('div');
        plate.className = 'frame';
        var span = document.createElement('span');
        span.textContent = data.title;
        plate.appendChild(span);
        media.appendChild(plate);
      }

      var bar = document.createElement('div');
      bar.className = 'player-bar';
      bar.innerHTML =
        '<div class="player-top"><span class="rec"><i></i> preview</span>' +
        '<span data-timecode>00:00</span></div>' +
        '<div class="scrub" role="presentation"><i></i></div>';
      media.appendChild(bar);

      var spec = [
        ['format', data.format],
        ['running time', data.runtime],
        ['role', data.role],
        ['year', data.year]
      ];
      listEl.innerHTML = spec
        .map(function (row) {
          return '<div><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></div>';
        })
        .join('');

      var playBtnEl = document.getElementById('play-btn');
      if (playBtnEl) playBtnEl.dataset.runtime = data.runtime;

      modal.setAttribute('open', '');
      lockScroll(true);
      releaseModalTrap = trap(panel);
      var close = modal.querySelector('.modal-close');
      if (close) close.focus();
    };

    var closeModal = function () {
      stopScrub();
      modal.removeAttribute('open');
      lockScroll(false);
      if (releaseModalTrap) { releaseModalTrap(); releaseModalTrap = null; }
      if (trigger) trigger.focus();
    };

    document.querySelectorAll('.work').forEach(function (btn) {
      btn.addEventListener('click', function () { openModal(btn); });
    });

    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.hasAttribute('open')) closeModal();
    });

    var playBtn = document.getElementById('play-btn');
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        stopScrub();
        var bar = modal.querySelector('.scrub i');
        var tc = modal.querySelector('[data-timecode]');
        var raw = playBtn.dataset.runtime || '12 min';
        var minutes = /min/i.test(raw) ? parseInt(raw, 10) || 12 : 0;
        var total = minutes ? minutes * 60 : parseInt(raw, 10) || 90;
        var stamp = function (s) {
          return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
        };
        if (reduceMotion.matches) {
          bar.style.width = '100%';
          tc.textContent = stamp(total);
          return;
        }
        var started = Date.now();
        var length = 16000;
        scrubTimer = setInterval(function () {
          var p = Math.min(1, (Date.now() - started) / length);
          bar.style.width = (p * 100).toFixed(1) + '%';
          tc.textContent = stamp(Math.round(p * total));
          if (p >= 1) stopScrub();
        }, 120);
      });
    }
  }

  /* --------------------------------------------------------- ticket sheet */
  var sheet = document.getElementById('ticket-sheet');
  if (sheet) {
    var sheetPanel = sheet.querySelector('.sheet-panel');
    var sheetTitle = document.getElementById('sheet-title');
    var sheetList = document.getElementById('sheet-list');
    var sheetForm = document.getElementById('sheet-form');
    var sheetOk = document.getElementById('sheet-ok');
    var sheetOkText = document.getElementById('sheet-ok-text');
    var sheetTrigger = null;
    var releaseSheetTrap = null;

    var openSheet = function (btn) {
      sheetTrigger = btn;
      var d = btn.dataset;
      sheetTitle.textContent = d.programme;
      sheetList.innerHTML =
        '<li><span>date</span><b>' + d.date + '</b></li>' +
        '<li><span>venue</span><b>' + d.venue + '</b></li>' +
        '<li><span>city</span><b>' + d.city + '</b></li>' +
        '<li><span>doors</span><b>' + d.time + '</b></li>' +
        '<li><span>seats left</span><b>' + d.seats + '</b></li>';
      sheetForm.hidden = false;
      sheetOk.hidden = true;
      sheetForm.reset();
      sheetForm.querySelectorAll('[aria-invalid]').forEach(function (el) {
        el.removeAttribute('aria-invalid');
      });
      sheetForm.querySelectorAll('.err').forEach(function (el) { el.textContent = ''; });

      sheet.setAttribute('open', '');
      lockScroll(true);
      releaseSheetTrap = trap(sheetPanel);
      var first = sheetForm.querySelector('input');
      if (first) setTimeout(function () { first.focus(); }, 60);
    };

    var closeSheet = function () {
      sheet.removeAttribute('open');
      lockScroll(false);
      if (releaseSheetTrap) { releaseSheetTrap(); releaseSheetTrap = null; }
      if (sheetTrigger) sheetTrigger.focus();
    };

    document.querySelectorAll('[data-reserve]').forEach(function (btn) {
      btn.addEventListener('click', function () { openSheet(btn); });
    });

    sheet.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) closeSheet();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sheet.hasAttribute('open')) closeSheet();
    });

    if (sheetForm) {
      sheetForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = sheetForm.querySelector('#seat-name');
        var mail = sheetForm.querySelector('#seat-email');
        var ok = true;

        var nameErr = sheetForm.querySelector('[data-err="name"]');
        if (name.value.trim().length < 2) {
          name.setAttribute('aria-invalid', 'true');
          nameErr.textContent = 'A name for the door list, please.';
          ok = false;
        } else {
          name.removeAttribute('aria-invalid');
          nameErr.textContent = '';
        }

        var mailErr = sheetForm.querySelector('[data-err="email"]');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail.value.trim())) {
          mail.setAttribute('aria-invalid', 'true');
          mailErr.textContent = 'This email looks incomplete.';
          ok = false;
        } else {
          mail.removeAttribute('aria-invalid');
          mailErr.textContent = '';
        }

        if (!ok) {
          (name.hasAttribute('aria-invalid') ? name : mail).focus();
          return;
        }

        var seats = sheetForm.querySelector('#seat-count').value;
        var code = 'SS-' + Math.floor(100 + Math.random() * 899);
        sheetOkText.textContent =
          'Seat' + (seats === '1' ? '' : 's') + ' for ' + seats + ' held under ' +
          name.value.trim() + ' for ' + sheetTitle.textContent + '. The door list closes 24 hours before the screening.';
        var codeEl = document.getElementById('sheet-code');
        if (codeEl) codeEl.textContent = code;
        sheetForm.hidden = true;
        sheetOk.hidden = false;
        sheetOk.querySelector('b').focus();
      });
    }
  }

  /* -------------------------------------------------------- contact form */
  var form = document.getElementById('inquiry');
  if (form) {
    var fields = {
      name: { el: form.querySelector('#name'), err: form.querySelector('[data-err="name"]'), test: function (v) { return v.trim().length >= 2; }, msg: 'Tell me who you are.' },
      email: { el: form.querySelector('#email'), err: form.querySelector('[data-err="email"]'), test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, msg: 'This email looks incomplete.' },
      message: { el: form.querySelector('#message'), err: form.querySelector('[data-err="message"]'), test: function (v) { return v.trim().length >= 20; }, msg: 'A few more words, at least twenty characters.' }
    };

    Object.keys(fields).forEach(function (key) {
      var f = fields[key];
      f.el.addEventListener('blur', function () { check(f); });
      f.el.addEventListener('input', function () {
        if (f.el.getAttribute('aria-invalid') === 'true') check(f);
      });
    });

    function check(f) {
      var good = f.test(f.el.value);
      f.el.setAttribute('aria-invalid', good ? 'false' : 'true');
      f.err.textContent = good ? '' : f.msg;
      return good;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(fields).forEach(function (key) {
        var f = fields[key];
        var good = check(f);
        if (!good && !firstBad) firstBad = f.el;
      });
      var consent = form.querySelector('#consent');
      var consentErr = form.querySelector('[data-err="consent"]');
      if (!consent.checked) {
        consentErr.textContent = 'Please tick the note so I know where this came from.';
        if (!firstBad) firstBad = consent;
      } else {
        consentErr.textContent = '';
      }
      if (firstBad) { firstBad.focus(); return; }

      var data = new FormData(form);
      var summary = document.getElementById('sent-summary');
      summary.innerHTML = [
        ['project', data.get('kind')],
        ['timeline', data.get('timeline')],
        ['budget', data.get('budget')],
        ['name', data.get('name')],
        ['email', data.get('email')]
      ]
        .map(function (row) { return '<dt>' + row[0] + '</dt><dd>' + row[1] + '</dd>'; })
        .join('');

      var body = [
        'Name: ' + data.get('name'),
        'Email: ' + data.get('email'),
        'Project: ' + data.get('kind'),
        'Timeline: ' + data.get('timeline'),
        'Budget: ' + data.get('budget'),
        '',
        data.get('message')
      ].join('\n');
      var mailLink = document.getElementById('sent-mail');
      if (mailLink) {
        mailLink.href = 'mailto:hello@example.com?subject=' +
          encodeURIComponent('Project inquiry: ' + data.get('kind')) +
          '&body=' + encodeURIComponent(body);
      }

      form.hidden = true;
      var sent = document.getElementById('sent');
      sent.hidden = false;
      sent.querySelector('h2').focus();
    });
  }
})();

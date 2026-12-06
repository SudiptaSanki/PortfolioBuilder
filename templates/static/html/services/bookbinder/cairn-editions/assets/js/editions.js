/* Cairn Editions. Catalogue: live counts, filtering, and the slide-over
   specification drawer with a #ce-01 deep link. */
(function () {
  'use strict';

  var data = window.CAIRN_EDITIONS || [];
  var byId = {};
  data.forEach(function (e) { byId[e.id] = e; });

  var grid = document.querySelector('[data-catalog]');
  var bar = document.querySelector('[data-count-total]');
  var liveCount = document.querySelector('[data-live-count]');
  var empty = document.querySelector('[data-catalog-empty]');
  var dialog = document.querySelector('#spec-drawer');
  var body = dialog ? dialog.querySelector('[data-spec-body]') : null;
  var noEl = dialog ? dialog.querySelector('[data-spec-no]') : null;
  var lastTrigger = null;

  function motif(cat) {
    return window.CAIRN_MOTIF ? window.CAIRN_MOTIF(cat) : '';
  }

  /* ---------- render catalogue ---------- */
  if (grid) {
    data.forEach(function (e) {
      var art = document.createElement('article');
      art.className = 'entry';
      art.id = e.id;
      art.setAttribute('data-cat', e.category);
      art.setAttribute('data-reveal', '');
      art.innerHTML =
        '<button class="book" type="button" data-open="' + e.id + '" aria-haspopup="dialog" aria-label="Specifications for ' + e.title + ' by ' + e.author + '">' +
          '<span class="book__cover" style="--jacket:' + e.jacket + ';--jacket-ink:' + e.jacketInk + '">' +
            '<span class="book__motif" aria-hidden="true">' + motif(e.category) + '</span>' +
            '<span class="book__top">' +
              '<span class="book__imprint">Cairn Editions</span>' +
              '<span class="book__no">' + e.no + '</span>' +
            '</span>' +
            '<span class="book__mid">' +
              '<span class="book__title">' + e.title + '</span>' +
              '<span class="book__rule"></span>' +
            '</span>' +
            '<span class="book__foot">' +
              '<b>' + e.author + '</b>' +
              '<span>' + e.year + '</span>' +
            '</span>' +
            '<span class="book__foil" aria-hidden="true"></span>' +
          '</span>' +
        '</button>' +
        '<div class="entry__meta">' +
          '<span class="entry__cat">' + e.category + '<b>' + e.status + '</b></span>' +
          '<span class="entry__title">' + e.title + '</span>' +
          '<span class="entry__author">' + e.author + '</span>' +
          '<span class="entry__actions"><span class="entry__price">£' + e.price + '</span>' +
          '<button class="entry__link" type="button" data-open="' + e.id + '">Specs</button></span>' +
        '</div>';
      grid.appendChild(art);
    });
  }

  /* ---------- counts ---------- */
  var filters = document.querySelectorAll('[data-filter]');
  var counts = {};
  data.forEach(function (e) {
    counts[e.category] = (counts[e.category] || 0) + 1;
  });

  Array.prototype.forEach.call(filters, function (btn) {
    var key = btn.getAttribute('data-filter');
    var span = btn.querySelector('[data-filter-count]');
    var n = key === 'all' ? data.length : (counts[key] || 0);
    if (span) span.textContent = String(n);
  });
  if (bar) bar.textContent = String(data.length);

  var current = 'all';

  function applyFilter(key) {
    current = key;
    var shown = 0;
    Array.prototype.forEach.call(filters, function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-filter') === key ? 'true' : 'false');
    });
    var entries = grid ? grid.querySelectorAll('.entry') : [];
    Array.prototype.forEach.call(entries, function (entry) {
      var match = key === 'all' || entry.getAttribute('data-cat') === key;
      entry.classList.toggle('is-hidden', !match);
      entry.classList.remove('is-filtering');
      if (match) {
        shown += 1;
        /* retrigger the entry animation */
        void entry.offsetWidth;
        entry.classList.add('is-filtering');
        entry.removeAttribute('data-reveal');
        entry.classList.add('is-in');
      }
    });
    if (liveCount) {
      liveCount.textContent = shown === data.length
        ? 'All ' + data.length + ' editions'
        : 'Showing ' + shown + ' of ' + data.length + ' editions';
    }
    if (empty) empty.classList.toggle('is-on', shown === 0);
  }

  Array.prototype.forEach.call(filters, function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  /* ---------- spec drawer ---------- */
  function fill(e) {
    if (!body) return;
    body.innerHTML =
      '<div class="spec-drawer__figure">' +
        '<div class="spec-drawer__book" style="--jacket:' + e.jacket + ';--jacket-ink:' + e.jacketInk + '">' +
          '<span class="spec-drawer__motif" aria-hidden="true">' + motif(e.category) + '</span>' +
          '<small>' + e.no + '</small>' +
          '<b>' + e.title + '</b>' +
          '<small>' + e.author + '</small>' +
        '</div>' +
      '</div>' +
      '<span class="spec-drawer__cat">' + e.category + ' · ' + e.status + '</span>' +
      '<h2 id="spec-title">' + e.title + '</h2>' +
      '<p class="spec-drawer__byline">' + e.author + '</p>' +
      '<p class="spec-drawer__note">' + e.note + '</p>' +
      '<dl class="spec-list">' +
        '<div><dt>ISBN</dt><dd>' + e.isbn + '</dd></div>' +
        '<div><dt>Binding</dt><dd>' + e.binding + '</dd></div>' +
        '<div><dt>Paper</dt><dd>' + e.paper + '</dd></div>' +
        '<div><dt>Print run</dt><dd>' + e.run + '</dd></div>' +
        '<div><dt>Extent</dt><dd>' + e.extent + '</dd></div>' +
        '<div><dt>Format</dt><dd>' + e.format + '</dd></div>' +
        '<div><dt>Published</dt><dd>' + e.year + '</dd></div>' +
      '</dl>' +
      '<p class="spec-drawer__note">' + e.quote + '</p>' +
      '<div class="spec-drawer__foot">' +
        '<span class="spec-drawer__price">£' + e.price + '<small>Retail, incl. UK post</small></span>' +
        '<a class="btn btn--jade" href="mailto:desk@cairneditions.example?subject=' + encodeURIComponent('Proof request: ' + e.title + ' (' + e.no + ')') + '">Request a proof' +
          '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13.2M11 4.8 16.2 10 11 15.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</a>' +
      '</div>' +
      '<div class="spec-drawer__hash">' +
        '<code>#' + e.id + '</code>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-copy="' + (location.origin + location.pathname) + '#' + e.id + '">Copy link</button>' +
      '</div>';
    if (noEl) noEl.textContent = e.no + ' · ISBN ' + e.isbn;
    bindCopy(body);
  }

  function bindCopy(scope) {
    Array.prototype.forEach.call(scope.querySelectorAll('[data-copy]'), function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy');
        var done = function () {
          var old = btn.textContent;
          btn.textContent = 'Copied';
          window.setTimeout(function () { btn.textContent = old; }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          done();
        }
      });
    });
  }

  function openSpec(id, opts) {
    var e = byId[id];
    if (!e || !dialog) return;
    fill(e);
    lastTrigger = opts && opts.trigger ? opts.trigger : document.activeElement;
    if (!dialog.open) dialog.showModal();
    var closeFocus = dialog.querySelector('[data-spec-close]');
    if (closeFocus) closeFocus.focus({ preventScroll: true });
    if (!opts || opts.push !== false) {
      history.pushState({ spec: id }, '', '#' + id);
    }
    Array.prototype.forEach.call(document.querySelectorAll('.entry'), function (entry) {
      entry.classList.toggle('is-current', entry.id === id);
    });
  }

  function closeSpec(returnFocus) {
    if (!dialog || !dialog.open) return;
    dialog.close();
    if (history.state && history.state.spec) {
      history.replaceState(null, '', location.pathname + location.search);
    } else if (location.hash) {
      history.replaceState(null, '', location.pathname + location.search);
    }
    Array.prototype.forEach.call(document.querySelectorAll('.entry'), function (entry) {
      entry.classList.remove('is-current');
    });
    if (returnFocus !== false && lastTrigger && lastTrigger.focus) {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  if (dialog) {
    document.addEventListener('click', function (ev) {
      var open = ev.target.closest('[data-open]');
      if (!open) return;
      ev.preventDefault();
      openSpec(open.getAttribute('data-open'), { trigger: open, push: true });
    });

    var closeBtn = dialog.querySelector('[data-spec-close]');
    if (closeBtn) closeBtn.addEventListener('click', function () { closeSpec(true); });

    dialog.addEventListener('cancel', function (ev) {
      ev.preventDefault();
      closeSpec(true);
    });

    dialog.addEventListener('close', function () {
      if (history.state && history.state.spec) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    });

    dialog.addEventListener('click', function (ev) {
      if (ev.target !== dialog) return;
      var r = dialog.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) {
        closeSpec(true);
      }
    });

    dialog.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Tab') return;
      var f = Array.prototype.slice.call(
        dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0];
      var last = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    });

    window.addEventListener('popstate', function () {
      var id = location.hash.replace('#', '');
      if (id && byId[id]) openSpec(id, { push: false, trigger: lastTrigger });
      else closeSpec(false);
    });

    /* deep link on load */
    var startId = location.hash.replace('#', '');
    if (startId && byId[startId]) {
      var trigger = document.querySelector('[data-open="' + startId + '"]');
      openSpec(startId, { push: false, trigger: trigger });
      window.setTimeout(function () {
        var closeFocus = dialog.querySelector('[data-spec-close]');
        if (closeFocus && dialog.open) closeFocus.focus({ preventScroll: true });
      }, 120);
    }
  }

  applyFilter(current);

  /* open from the hash when a link inside the page changes it */
  window.addEventListener('hashchange', function () {
    var id = location.hash.replace('#', '');
    if (id && byId[id] && dialog && !dialog.open) {
      openSpec(id, { push: false, trigger: document.querySelector('[data-open="' + id + '"]') });
    }
  });
})();

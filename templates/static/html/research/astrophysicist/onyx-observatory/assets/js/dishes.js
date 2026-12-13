/* Onyx Observatory — dish inventory: cutout SVG dishes, filters, sheet, log */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- inventory data ---------- */
  var DISHES = [
    { id: 'D-01', name: 'Ash', band: 'L', el: 62, base: 38, status: 'observing', feed: 'Quadrupod', temp: '15.0 K', note: 'The reference dish. Sits closest to the correlator hut and takes the calibrator every morning at 05:05.' },
    { id: 'D-02', name: 'Basalt', band: 'L', el: 48, base: 96, status: 'observing', feed: 'Tripod', temp: '15.2 K', note: 'First dish poured onto the shelf. Its concrete pad has a hairline crack we watch but do not worry about.' },
    { id: 'D-03', name: 'Cinder', band: 'S', el: 34, base: 141, status: 'observing', feed: 'Conical', temp: '15.1 K', note: 'Runs the 2.2 GHz monitor for RFI from the highway. Loud, useful, never pointed at anything pretty.' },
    { id: 'D-04', name: 'Dune', band: 'L', el: 76, base: 188, status: 'standby', feed: 'Quadrupod', temp: '15.3 K', note: 'Stowed high between runs. Its elevation encoder was replaced in October and has not drifted since.' },
    { id: 'D-05', name: 'Ember', band: 'UHF', el: 22, base: 226, status: 'observing', feed: 'Dipole', temp: '15.0 K', note: 'The low-frequency odd one out. Listens for the redshifted 21 cm line in nearby clusters.' },
    { id: 'D-06', name: 'Fracture', band: 'L', el: 55, base: 262, status: 'observing', feed: 'Quadrupod', temp: '15.1 K', note: 'Named for the seam in the basalt under its pad. The seam has never moved. Neither has the dish.' },
    { id: 'D-07', name: 'Granite', band: 'S', el: 68, base: 297, status: 'observing', feed: 'Tripod', temp: '15.4 K', note: 'Our quietest S-band feed, measured at 22.1 K system temperature on a cold, dry night.' },
    { id: 'D-08', name: 'Hollow', band: 'L', el: 12, base: 318, status: 'service', feed: 'Conical', temp: '—', note: 'Cryostat open since Tuesday. The cold head is on the bench and the replacement arrives Thursday.' },
    { id: 'D-09', name: 'Iron', band: 'L', el: 41, base: 342, status: 'observing', feed: 'Quadrupod', temp: '15.0 K', note: 'The long-baseline workhorse. Pairs with Ash for the sharpest 1.8 arcminute beam we can make.' },
    { id: 'D-10', name: 'Juniper', band: 'UHF', el: 79, base: 366, status: 'standby', feed: 'Dipole', temp: '15.2 K', note: 'Parked high to keep the feed out of the dust. Its dipole arms were re-tensioned in September.' },
    { id: 'D-11', name: 'Kestrel', band: 'L', el: 29, base: 381, status: 'observing', feed: 'Tripod', temp: '15.1 K', note: 'Tracks the galactic centre most of the winter. The crew calls the overnight run Kestrel watch.' },
    { id: 'D-12', name: 'Lark', band: 'S', el: 63, base: 392, status: 'observing', feed: 'Conical', temp: '15.3 K', note: 'Fastest slew in the array, 2.1 degrees per second. It gets all the last-minute target changes.' },
    { id: 'D-13', name: 'Mesa', band: 'L', el: 18, base: 402, status: 'standby', feed: 'Quadrupod', temp: '15.2 K', note: 'Low and east, where the horizon is cleanest. Comes online for anything rising before midnight.' },
    { id: 'D-14', name: 'Nimbus', band: 'UHF', el: 71, base: 407, status: 'standby', feed: 'Dipole', temp: '15.5 K', note: 'The highest pad on the shelf. Wind hits it first, so it stows first when the gust alarm trips.' },
    { id: 'D-15', name: 'Ochre', band: 'S', el: 52, base: 410, status: 'observing', feed: 'Tripod', temp: '15.4 K', note: 'Paired with Pumice at 410 metres, the longest baseline in the field. The delay line lives in a shed.' },
    { id: 'D-16', name: 'Pumice', band: 'L', el: 85, base: 412, status: 'observing', feed: 'Quadrupod', temp: '15.0 K', note: 'Almost always at zenith, sweeping the same strip of sky. Its data is boring, which is the point.' }
  ];

  /* ---------- cutout dish drawings ---------- */
  var VARIANTS = [
    { rx: 70, ry: 18, tilt: -9, seg: 6, twin: false, feed: 'quad' },
    { rx: 74, ry: 20, tilt: 4, seg: 8, twin: false, feed: 'tri' },
    { rx: 64, ry: 16, tilt: 15, seg: 5, twin: true, feed: 'cone' },
    { rx: 72, ry: 17, tilt: -15, seg: 7, twin: false, feed: 'dual' }
  ];

  function dishArt(dish, index) {
    var v = VARIANTS[index % VARIANTS.length];
    var cx = 100;
    var cy = 64;
    var rx = v.rx;
    var ry = v.ry;
    var bottom = cy + 36;
    var feedY = cy - 34;
    var tilt = v.tilt;
    var lines = '';

    for (var i = 1; i < v.seg; i += 1) {
      var a = Math.PI * (0.08 + 0.84 * (i / v.seg));
      var x = cx + rx * 0.9 * Math.cos(a);
      var y = cy + ry * 0.8 * Math.sin(a);
      lines += '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + cx + '" y2="' + (bottom - 3) + '" opacity=".2"/>';
    }

    var feedExtra = v.twin
      ? '<ellipse cx="' + cx + '" cy="' + (feedY + 2) + '" rx="11" ry="4" opacity=".55"/>'
      : '';
    var strutCount = v.feed === 'tri' ? 3 : 4;
    var struts = '';
    for (var s = 0; s < strutCount; s += 1) {
      var ang = Math.PI * (0.1 + 0.8 * (s / Math.max(1, strutCount - 1)));
      var sx = cx + rx * 0.92 * Math.cos(ang);
      var sy = cy + ry * 0.86 * Math.sin(ang);
      struts += '<path d="M' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' L' + (cx + (s % 2 ? 3 : -3)) + ' ' + (feedY + 7) + '" opacity=".6"/>';
    }

    return (
      '<svg viewBox="0 0 200 150" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" aria-hidden="true">' +
        '<g transform="rotate(' + tilt + ' ' + cx + ' ' + (bottom + 4) + ')">' +
          '<path d="M' + (cx - rx) + ' ' + cy + ' C' + (cx - rx * 0.94) + ' ' + (cy + 26) + ' ' + (cx - rx * 0.42) + ' ' + bottom + ' ' + cx + ' ' + bottom +
            ' C' + (cx + rx * 0.42) + ' ' + bottom + ' ' + (cx + rx * 0.94) + ' ' + (cy + 26) + ' ' + (cx + rx) + ' ' + cy + ' Z"' +
            ' fill="currentColor" fill-opacity=".07" stroke-width="1.6"/>' +
          '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" stroke-width="1.7"/>' +
          '<ellipse cx="' + cx + '" cy="' + (cy + 1) + '" rx="' + (rx * 0.9) + '" ry="' + (ry * 0.76) + '" opacity=".45"/>' +
          '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="' + (rx * 0.62) + '" ry="' + (ry * 0.48) + '" opacity=".22"/>' +
          lines +
          '<path d="M' + (cx - rx * 0.55) + ' ' + (cy + 3) + ' L' + (cx - 4) + ' ' + feedY + 'M' + (cx + rx * 0.55) + ' ' + (cy + 3) + ' L' + (cx + 4) + ' ' + feedY + '" opacity=".8"/>' +
          struts + feedExtra +
          '<rect x="' + (cx - 4) + '" y="' + (feedY - 4) + '" width="8" height="14" rx="1.4" stroke-width="1.3"/>' +
          '<circle cx="' + cx + '" cy="' + (feedY + 12) + '" r="2.6" fill="currentColor" stroke="none"/>' +
          '<path d="M' + cx + ' ' + bottom + 'v28" opacity=".85"/>' +
          '<path d="M' + (cx - 7) + ' ' + (bottom + 28) + 'h14" opacity=".5"/>' +
          '<ellipse cx="' + cx + '" cy="' + (bottom + 29) + '" rx="19" ry="4" opacity=".38"/>' +
          '<ellipse cx="' + cx + '" cy="' + (bottom + 29) + '" rx="11" ry="2.2" opacity=".3"/>' +
        '</g>' +
      '</svg>'
    );
  }

  var statusLabel = { observing: 'Observing', standby: 'Standby', service: 'Service' };

  /* ---------- render ---------- */
  var inventory = $('[data-inventory]');
  var empty = $('[data-empty]');
  var countOut = $('[data-count]');
  var cards = [];

  function render() {
    inventory.innerHTML = DISHES.map(function (d, i) {
      return (
        '<button class="dish" type="button" data-dish="' + d.id + '" aria-haspopup="dialog" aria-label="' + d.id + ' ' + d.name + ' — open engineering sheet">' +
          '<span class="dish__top">' +
            '<span class="dish__id">' + d.id + ' · ' + d.band + '</span>' +
            '<span class="tag ' + (d.status === 'observing' ? 'tag--live' : d.status === 'service' ? 'tag--warn' : 'tag--off') + '">' + statusLabel[d.status] + '</span>' +
          '</span>' +
          '<span class="dish__art" style="color:' + (d.band === 'L' ? '#22D3EE' : d.band === 'S' ? '#84CC16' : '#A9BCD8') + '">' + dishArt(d, i) + '</span>' +
          '<span class="dish__foot">' +
            '<span class="dish__name">' + d.name + ' <span>' + d.feed + '</span></span>' +
            '<span class="dish__specs"><span>EL <b>' + d.el + '°</b></span><span>BASE <b>' + d.base + ' m</b></span><span>T <b>' + d.temp + '</b></span></span>' +
          '</span>' +
          '<span class="dish__go"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg></span>' +
        '</button>'
      );
    }).join('');
    cards = $$('[data-dish]', inventory);
  }
  render();

  /* ---------- filters ---------- */
  var band = 'all';
  var status = 'all';
  var minEl = 0;
  var minBase = 38;
  var bandChips = $$('[data-band]');
  var statusChips = $$('[data-status]');
  var elRange = $('[data-el-range]');
  var baseRange = $('[data-base-range]');
  var elOut = $('[data-el-out]');
  var baseOut = $('[data-base-out]');

  function apply() {
    var shown = 0;
    cards.forEach(function (card) {
      var d = DISHES.find(function (x) { return x.id === card.getAttribute('data-dish'); });
      var ok = (band === 'all' || d.band === band) &&
               (status === 'all' || d.status === status) &&
               d.el >= minEl && d.base >= minBase;
      card.hidden = !ok;
      if (ok) shown += 1;
    });
    if (countOut) countOut.textContent = String(shown);
    if (empty) empty.classList.toggle('is-on', shown === 0);
    inventory.style.display = shown === 0 ? 'none' : '';
  }

  bandChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      band = chip.getAttribute('data-band');
      bandChips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      apply();
    });
  });
  statusChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      status = chip.getAttribute('data-status');
      statusChips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      apply();
    });
  });

  function bindRange() {
    if (elRange) {
      elRange.addEventListener('input', function () {
        minEl = Number(elRange.value);
        if (elOut) elOut.textContent = minEl + '°';
        apply();
      });
    }
    if (baseRange) {
      baseRange.addEventListener('input', function () {
        minBase = Number(baseRange.value);
        if (baseOut) baseOut.textContent = minBase + ' m';
        apply();
      });
    }
  }
  bindRange();

  $$('[data-reset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      band = 'all'; status = 'all'; minEl = 0; minBase = 38;
      bandChips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-band') === 'all' ? 'true' : 'false'); });
      statusChips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-status') === 'all' ? 'true' : 'false'); });
      if (elRange) elRange.value = '0';
      if (baseRange) baseRange.value = '38';
      if (elOut) elOut.textContent = '0°';
      if (baseOut) baseOut.textContent = '38 m';
      apply();
    });
  });

  apply();

  /* ---------- dish sheet ---------- */
  var overlay = $('[data-overlay]');
  var modal = $('[data-modal]');
  var lastFocus = null;

  function openSheet(id) {
    var d = DISHES.find(function (x) { return x.id === id; });
    if (!d || !overlay) return;
    lastFocus = document.activeElement;
    $('[data-modal-id]').textContent = d.id + ' · ' + d.band + '-BAND · ' + statusLabel[d.status];
    $('[data-modal-kicker]').textContent = d.id + ' / ' + d.name;
    $('[data-modal-name]').textContent = d.name;
    $('[data-modal-lede]').textContent = d.note;
    $('[data-modal-art]').innerHTML = dishArt(d, DISHES.indexOf(d));
    $('[data-modal-specs]').innerHTML = [
      ['Band', d.band + '-band'],
      ['Diameter', '6.1 m'],
      ['Feed', d.feed],
      ['Cryostat', d.temp],
      ['Elevation now', d.el + '°'],
      ['Longest baseline', d.base + ' m'],
      ['Status', statusLabel[d.status]],
      ['Pad', d.id.replace('D-', 'P-') + ' · basalt']
    ].map(function (row) { return '<div class="spec"><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></div>'; }).join('');
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    var close = $('[data-close]', overlay);
    if (close) close.focus({ preventScroll: true });
  }

  function closeSheet() {
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  inventory.addEventListener('click', function (e) {
    var card = e.target.closest('[data-dish]');
    if (card) openSheet(card.getAttribute('data-dish'));
  });

  $$('[data-close]', overlay || document).forEach(function (b) {
    b.addEventListener('click', closeSheet);
    b.setAttribute('data-close-on-esc', '');
  });
  if (overlay) {
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSheet(); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !overlay || !overlay.classList.contains('is-open') || !modal) return;
    var items = $$('button, a[href], input', modal).filter(function (el) { return el.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  var slew = $('[data-modal-slew]');
  if (slew) slew.addEventListener('click', function () {
    var name = $('[data-modal-name]').textContent;
    if (window.Onyx) window.Onyx.toast({ title: 'Slew queued — ' + name, body: 'Beam on target in 38 seconds. The correlator is watching fringe lock.', tone: 'lime' });
  });
  var watch = $('[data-modal-watch]');
  if (watch) watch.addEventListener('click', function () {
    if (window.Onyx) window.Onyx.toast('saved');
  });

  /* ---------- diagnostic scan ---------- */
  var scanBtn = $('[data-scan]');
  var skel = $('[data-diag-skeleton]');
  var result = $('[data-diag-result]');
  if (scanBtn) {
    scanBtn.addEventListener('click', function () {
      if (scanBtn.disabled) return;
      scanBtn.disabled = true;
      scanBtn.textContent = 'Scanning…';
      if (result) result.classList.remove('is-on');
      if (skel) skel.classList.add('is-on');
      setTimeout(function () {
        if (skel) skel.classList.remove('is-on');
        if (result) result.classList.add('is-on');
        scanBtn.disabled = false;
        scanBtn.textContent = 'Run scan';
        if (window.Onyx) window.Onyx.toast('scan');
      }, 1250);
    });
  }

  /* ---------- maintenance log + pagination ---------- */
  var LOG = [
    ['2026-12-09', 'D-08', 'Cryostat opened, cold head pulled', 'R. Vance', 'warn', 'Service'],
    ['2026-12-04', 'D-04', 'Elevation encoder replaced', 'M. Ortiz', 'ok', 'Closed'],
    ['2026-11-28', 'D-15', 'Delay line re-terminated at 410 m', 'J. Ibe', 'ok', 'Closed'],
    ['2026-11-21', 'D-12', 'Azimuth brake pads set', 'R. Vance', 'ok', 'Closed'],
    ['2026-11-14', 'D-07', 'Feed horn cleaned after dust event', 'S. Kaur', 'ok', 'Closed'],
    ['2026-11-07', 'D-02', 'Pad crack measured, 0.3 mm', 'M. Ortiz', 'ok', 'Monitor'],
    ['2026-10-30', 'D-10', 'Dipole arm tension corrected', 'J. Ibe', 'ok', 'Closed'],
    ['2026-10-22', 'D-16', 'Drive grease, all three axes', 'S. Kaur', 'ok', 'Closed'],
    ['2026-10-15', 'D-05', 'UHF filter swapped for 1.0 GHz cut', 'R. Vance', 'ok', 'Closed'],
    ['2026-10-03', 'D-13', 'Limit switch replaced', 'M. Ortiz', 'warn', 'Monitor'],
    ['2026-09-26', 'D-09', 'Baseline survey re-run, 342 m', 'J. Ibe', 'ok', 'Closed'],
    ['2026-09-18', 'D-01', 'Reference cal load re-measured', 'S. Kaur', 'ok', 'Closed']
  ];
  var PER = 4;
  var page = 1;
  var pages = Math.ceil(LOG.length / PER);
  var body = $('[data-log-body]');
  var pageWrap = $('[data-pages]');
  var pageCount = $('[data-page-count]');

  function renderLog() {
    if (!body) return;
    var start = (page - 1) * PER;
    body.innerHTML = LOG.slice(start, start + PER).map(function (row) {
      return '<tr><td>' + row[0] + '</td><td><b>' + row[1] + '</b></td><td>' + row[2] + '</td><td>' + row[3] + '</td><td class="st ' + row[4] + '">' + row[5] + '</td></tr>';
    }).join('');
    if (pageCount) pageCount.textContent = 'Entries ' + (start + 1) + '–' + Math.min(start + PER, LOG.length) + ' of ' + LOG.length;
    if (pageWrap) {
      var html = '<button class="page-btn" type="button" data-page="prev" aria-label="Previous page"' + (page === 1 ? ' disabled' : '') + '><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button>';
      for (var i = 1; i <= pages; i += 1) {
        html += '<button class="page-btn" type="button" data-page="' + i + '"' + (i === page ? ' aria-current="page"' : '') + ' aria-label="Page ' + i + '">' + i + '</button>';
      }
      html += '<button class="page-btn" type="button" data-page="next" aria-label="Next page"' + (page === pages ? ' disabled' : '') + '><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button>';
      pageWrap.innerHTML = html;
    }
  }
  renderLog();

  if (pageWrap) {
    pageWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-page]');
      if (!btn) return;
      var v = btn.getAttribute('data-page');
      if (v === 'prev') page = Math.max(1, page - 1);
      else if (v === 'next') page = Math.min(pages, page + 1);
      else page = Number(v);
      renderLog();
      var heading = $('#log-title');
      if (heading) heading.scrollIntoView({ block: 'start', behavior: window.Onyx && window.Onyx.reduced ? 'auto' : 'smooth' });
    });
  }
})();

/* ==========================================================================
   KRANTZ WERK — home.js
   live workshop line in the masthead, whole-row links in the register table
   ========================================================================== */
(function () {
  'use strict';
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------------------------------------------------- workshop line */
  var line = $('[data-werk]');
  if (line) {
    var now = new Date();
    var parts;
    try {
      parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Berlin', weekday: 'short', day: '2-digit', month: 'short',
        hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(now);
    } catch (e) { parts = null; }
    var map = {};
    if (parts) parts.forEach(function (p) { map[p.type] = p.value; });
    var wd = map.weekday || '';
    var hh = parseInt(map.hour, 10);
    var isSunday = wd === 'Sun';
    var isSat = wd === 'Sat';
    var open = !isSunday && ((isSat && hh >= 8 && hh < 12) || (!isSat && hh >= 8 && hh < 17));
    var clock = (map.hour || '--') + ':' + (map.minute || '--');
    var stamp = (wd ? wd + ' ' : '') + (map.day || '') + (map.month ? '. ' + map.month : '');
    line.textContent = (open ? 'Werkstatt offen' : 'Werkstatt geschlossen') +
      ' · ' + stamp.trim() + ' · ' + clock + ' Dessau';
    line.title = 'Werkstatt II hours: Mon–Fri 08–17, Sat 08–12, Sunday closed (Europe/Berlin).';
  }

  /* ------------------------------------------- register rows as one link */
  $$('.ledger tbody tr').forEach(function (tr) {
    var link = tr.querySelector('th a');
    if (!link) return;
    tr.style.cursor = 'pointer';
    tr.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      if (window.getSelection && String(window.getSelection())) return;
      location.href = link.getAttribute('href');
    });
  });
})();

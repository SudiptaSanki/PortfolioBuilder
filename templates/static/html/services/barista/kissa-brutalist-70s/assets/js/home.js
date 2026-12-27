/* Bar Kissa 77 — hero filmstrip plate switcher + nightly listening ledger */
(function () {
  'use strict';

  /* ——— filmstrip plates ——— */
  var CAPTIONS = {
    '01': 'PLATE 01 — THE HORN WALL. TWO ALNICO HORNS, ONE CONCRETE ROOM.',
    '02': 'PLATE 02 — THE CONCRETE BAY. BOARD-FORMED WALLS POURED IN SHŌWA 52.',
    '03': 'PLATE 03 — THE COUNTER AT NINE. TWELVE STOOLS, ONE AMBER TUBE.',
    '04': 'PLATE 04 — THE RECORD BAR. WOODEN STOOLS AND THE CELLAR SHELF.',
    '05': 'PLATE 05 — THE LIGHTWELL. PENDANTS LOW OVER RAW CONCRETE.',
    '06': 'PLATE 06 — THE WALL OF SLEEVES. TWELVE UP, 2,288 IN THE CELLAR.'
  };
  var frames = Array.prototype.slice.call(document.querySelectorAll('[data-plate-btn]'));
  var plates = Array.prototype.slice.call(document.querySelectorAll('.plate'));
  var plateNum = document.querySelector('[data-plate-num]');
  var plateCap = document.querySelector('[data-plate-caption]');
  var track = document.querySelector('[data-plate-track]');

  function selectPlate(id) {
    plates.forEach(function (p) { p.setAttribute('data-on', p.getAttribute('data-plate') === id ? 'true' : 'false'); });
    frames.forEach(function (b) {
      var on = b.getAttribute('data-plate-btn') === id;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on && track && track.scrollWidth > track.clientWidth + 2) {
        var target = b.offsetLeft - track.offsetLeft - 16;
        track.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
      }
    });
    if (plateNum) plateNum.textContent = id;
    if (plateCap) plateCap.textContent = CAPTIONS[id] || '';
  }
  frames.forEach(function (btn, i) {
    btn.addEventListener('click', function () { selectPlate(btn.getAttribute('data-plate-btn')); });
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
      e.preventDefault();
      var next = i;
      if (e.key === 'ArrowRight') next = (i + 1) % frames.length;
      if (e.key === 'ArrowLeft') next = (i - 1 + frames.length) % frames.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = frames.length - 1;
      frames[next].focus();
      selectPlate(frames[next].getAttribute('data-plate-btn'));
    });
  });

  /* ——— nightly listening ledger ——— */
  var LP = {
    'K77-001': ['Concrete Nocturne', 'Reiji Aoki Quartet', '1971'],
    'K77-002': ['Sōtō Blues', 'Mariko Fujii Trio', '1972'],
    'K77-003': ['Late Set, No. 7', 'Jun Ishikawa Quintet', '1973'],
    'K77-004': ['Red Lantern Suite', 'Hana Sasaki Group', '1974'],
    'K77-005': ['Glass Morning', 'Toshi Amemiya', '1975'],
    'K77-006': ['Paper Moon Standards', 'Kiyomi Ueda Trio', '1976'],
    'K77-007': ['Basalt', 'Tsuyoshi Kano Orchestra', '1977'],
    'K77-008': ['Crossover Studies, Vol. 1', 'The K-77 Workshop Band', '1977'],
    'K77-009': ['Night Ferry', 'Hiroshi Takagi Quartet', '1978'],
    'K77-010': ['Broom & Sleeve', 'Yuko Nakanishi Duo', '1978'],
    'K77-011': ['Horn Song', 'Kagami Takashi Ensemble', '1979'],
    'K77-012': ['Last Train, Shibuya', 'Noboru Sato Band', '1979']
  };

  var DAYS = {
    wed: {
      name: 'Wednesday 16 December',
      summary: '6 sets · modal night · last drop 00:40',
      slots: [
        { time: '18:30', cat: 'K77-001', side: 'Side A · 24 min', pick: 'House pick', live: true, pour: 'Kissa Blend', note: 'The first drop of the evening. Aoki opens on a single bass figure and lets the concrete finish every phrase. Lights stay at half until side B.' },
        { time: '19:45', cat: 'K77-007', side: 'Side A · 21 min', pour: 'Kissa Blend', note: 'Eighteen players arranged like a block plan — saxophones on the edges, rhythm section dead centre. Best heard from the long bench.' },
        { time: '21:00', cat: 'K77-009', side: 'Side A · 19 min', pour: 'Denki Highball', note: 'A ferry crossing in three keys. The piano is recorded slightly too loud, the way late-night rooms always are.' },
        { time: '22:20', cat: 'K77-001', side: 'Side B · 22 min', pour: 'Midnight Cocoa', note: 'The second half loosens its tie: brushes on the snare, the horn walking down to the cellar and back.' },
        { time: '23:35', cat: 'K77-005', side: 'Side A · 18 min', pour: 'Midnight Cocoa', note: 'Cool and pale, like a window before sunrise. We lower the horn trim one decibel for this one.' },
        { time: '00:40', cat: 'K77-009', side: 'Side B · 20 min', pour: 'Kissa Blend — decaf', note: 'Last drop. The room goes quiet and the run-out groove gets a full ten seconds before anyone moves.' }
      ]
    },
    thu: {
      name: 'Thursday 17 December',
      summary: '6 sets · hard bop · last drop 00:40',
      slots: [
        { time: '18:30', cat: 'K77-002', side: 'Side A · 20 min', pick: 'House pick', live: true, pour: 'Kissa Blend', note: 'Fujii plays the blues the way the room was built for — dry, unbothered, with the concrete holding the last note.' },
        { time: '19:45', cat: 'K77-003', side: 'Side A · 23 min', pour: 'Kissa Blend', note: 'The title track from the late-set sessions. Trumpet forward, piano pushed to the left horn.' },
        { time: '21:00', cat: 'K77-012', side: 'Side A · 19 min', pour: 'Denki Highball', note: 'A train-window groove from 1979 — the last recordings made in the annex before the shutters were repaired.' },
        { time: '22:20', cat: 'K77-002', side: 'Side B · 21 min', pour: 'Denki Highball', note: 'Side B turns the tempo up a notch and keeps it there for the whole pour.' },
        { time: '23:35', cat: 'K77-006', side: 'Side A · 18 min', pour: 'Midnight Cocoa', note: 'Standards for the hour when nobody wants to hear a title they do not know.' },
        { time: '00:40', cat: 'K77-003', side: 'Side B · 20 min', pour: 'Kissa Blend — decaf', note: 'Close with the quiet take. Ten seconds of run-out groove, then the room breathes out.' }
      ]
    },
    fri: {
      name: 'Friday 18 December',
      summary: '6 sets · free & fire · last drop 00:40',
      slots: [
        { time: '18:30', cat: 'K77-004', side: 'Side A · 26 min', pick: 'House pick', live: true, pour: 'Kissa Blend', note: 'Free jazz in red lantern light. Sasaki lets the group stretch past twenty minutes — we do not lift the needle.' },
        { time: '19:45', cat: 'K77-010', side: 'Side A · 20 min', pour: 'Denki Highball', note: 'A duo that plays the room as much as the instruments: brushes, a bowed bass, and the hum of one transformer.' },
        { time: '21:00', cat: 'K77-008', side: 'Side A · 22 min', pour: 'Denki Highball', note: 'Workshop experiments with the crossover wide open. The horns finally get to show their edges.' },
        { time: '22:20', cat: 'K77-004', side: 'Side B · 24 min', pour: 'Midnight Cocoa', note: 'Side B is the fire half. Somebody always asks what the pianist is doing; nobody can answer.' },
        { time: '23:35', cat: 'K77-010', side: 'Side B · 19 min', pour: 'Midnight Cocoa', note: 'Quieter, close-miked, almost domestic after the storm of side A.' },
        { time: '00:40', cat: 'K77-007', side: 'Side B · 21 min', pour: 'Kissa Blend — decaf', note: 'Friday closes on the orchestra at full weight. The horn wall takes it without a trace of glare.' }
      ]
    },
    sat: {
      name: 'Saturday 19 December',
      summary: '6 sets · long players · last drop 00:40',
      slots: [
        { time: '18:30', cat: 'K77-011', side: 'Side A · 25 min', pick: 'House pick', live: true, pour: 'Kissa Blend', note: 'A horn-led suite written for a room this size. Saturday starts wide and slow.' },
        { time: '19:45', cat: 'K77-006', side: 'Side A · 18 min', pour: 'Denki Highball', note: 'Standards played straight and warm — the counter crowd knows every bridge.' },
        { time: '21:00', cat: 'K77-008', side: 'Side B · 21 min', pour: 'Denki Highball', note: 'The flip side of the workshop record: two bass players, one microphone, no overdubs.' },
        { time: '22:20', cat: 'K77-011', side: 'Side B · 24 min', pour: 'Denki Highball', note: 'The ensemble builds the final movement from a single repeated figure. Stay for the coda.' },
        { time: '23:35', cat: 'K77-005', side: 'Side B · 17 min', pour: 'Midnight Cocoa', note: 'Pale, cool, and over too soon — a good thing to hear before the last train.' },
        { time: '00:40', cat: 'K77-012', side: 'Side B · 19 min', pour: 'Kissa Blend — decaf', note: 'Last train music. The counter stays open for one more pour after the needle lifts.' }
      ]
    },
    sun: {
      name: 'Sunday 20 December',
      summary: '6 sets · cool close · last drop 00:40',
      slots: [
        { time: '18:30', cat: 'K77-005', side: 'Side A · 18 min', pick: 'House pick', live: true, pour: 'Kissa Blend', note: 'Sunday opens cool and unhurried. Amemiya’s trio plays behind the beat as if the week has not started.' },
        { time: '19:45', cat: 'K77-006', side: 'Side B · 17 min', pour: 'Kissa Blend', note: 'The second side of Paper Moon — ballads only, the volume set low even by our standards.' },
        { time: '21:00', cat: 'K77-001', side: 'Side A · 24 min', pour: 'Midnight Cocoa', note: 'Back to where the week began: the 1971 quartet and its long, patient opening.' },
        { time: '22:20', cat: 'K77-009', side: 'Side A · 19 min', pour: 'Midnight Cocoa', note: 'Night ferry, again — the Sunday audience always lets it play out in silence.' },
        { time: '23:35', cat: 'K77-003', side: 'Side A · 23 min', pour: 'Midnight Cocoa', note: 'The late-set record ends the week. Trumpet first, the room second.' },
        { time: '00:40', cat: 'K77-005', side: 'Side B · 17 min', pour: 'Kissa Blend — decaf', note: 'The week closes on the palest track in the cellar. Shutter up, lights off, Monday for cleaning.' }
      ]
    }
  };

  var dayBtns = Array.prototype.slice.call(document.querySelectorAll('[data-ledger-days] [data-day]'));
  var listEl = document.querySelector('[data-ledger-list]');
  var sumEl = document.querySelector('[data-ledger-summary]');
  var currentDay = 'wed';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function renderDay(day) {
    var d = DAYS[day];
    if (!d || !listEl) return;
    currentDay = day;
    dayBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-day') === day ? 'true' : 'false'); });
    if (sumEl) sumEl.innerHTML = '<span>' + esc(d.name) + ' — ' + esc(d.summary) + '</span><b>' + d.slots.length + ' sets · all played in full</b>';
    var html = d.slots.map(function (s, i) {
      var lp = LP[s.cat] || ['', '', ''];
      var id = 'lg-' + day + '-' + i;
      return '<li class="ledger-row' + (s.live ? ' is-live' : '') + '">' +
        '<button class="ledger-row__btn" type="button" aria-expanded="false" aria-controls="' + id + '">' +
          '<span class="lr-time">' + esc(s.time) + '</span>' +
          '<span class="lr-title">' + esc(lp[0]) + (s.pick ? ' <span class="stamp">' + esc(s.pick) + '</span>' : '') + '</span>' +
          '<span class="lr-artist">' + esc(lp[1]) + ' · ' + esc(lp[2]) + '</span>' +
          '<span class="lr-meta">' + esc(s.cat) + ' · ' + esc(s.side.split(' · ')[0]) + '</span>' +
          '<span class="lr-plus" aria-hidden="true">+</span>' +
        '</button>' +
        '<div class="ledger-row__panel" id="' + id + '" hidden>' +
          '<p class="ledger-note"><b>Liner note — ' + esc(s.cat) + '</b>' + esc(s.note) + '</p>' +
          '<div class="ledger-side">' +
            '<span class="mono">Format — 12-inch LP · ' + esc(s.side) + '</span>' +
            '<span class="mono">Pour pairing — ' + esc(s.pour) + '</span>' +
            '<a class="text-link" href="reserve.html?item=' + encodeURIComponent(s.cat) + '">Request this spin</a>' +
          '</div>' +
        '</div>' +
      '</li>';
    }).join('');
    listEl.innerHTML = html;
  }

  if (listEl) {
    renderDay(currentDay);
    dayBtns.forEach(function (b) {
      b.addEventListener('click', function () { renderDay(b.getAttribute('data-day')); });
    });
    listEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.ledger-row__btn');
      if (!btn) return;
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (panel) panel.hidden = open;
    });
  }
})();

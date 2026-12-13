/* Nordkapp Solstice — index page: the sky, the countdown and the programme ledger. */
(function () {
  'use strict';

  var NK = window.NK || {};
  var reduced = NK.reducedMotion ? NK.reducedMotion() : false;

  /* ------------------------------------------------------------- hero sky */
  var canvas = document.getElementById('heroCanvas');
  if (canvas && NK.Sky) {
    var sky = new NK.Sky(canvas, {
      snow: 46,
      wind: 5,
      aurora: 66,
      sea: true,
      parallax: true,
      seed: 12
    });
    sky.start();

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) sky.start();
            else sky.stop();
          });
        },
        { threshold: 0.02 }
      ).observe(canvas);
    }
    window.addEventListener('load', function () { sky.resize(); });
  }

  /* ------------------------------------------------------------- countdown */
  var box = document.querySelector('[data-countdown]');
  if (!box) return;

  var units = {
    days: box.querySelector('[data-unit="days"]'),
    hours: box.querySelector('[data-unit="hours"]'),
    minutes: box.querySelector('[data-unit="minutes"]'),
    seconds: box.querySelector('[data-unit="seconds"]')
  };
  var yearLabel = box.querySelector('[data-target-year]');
  var screenText = box.querySelector('[data-countdown-text]');
  var openLine = box.querySelector('[data-countdown-open]');

  function capeMidnight(now) {
    var y = new Date(now).getUTCFullYear();
    var t = Date.UTC(y, 11, 31, 23, 0, 0); // 00:00 on 1 January, UTC+1
    if (t <= now) t = Date.UTC(y + 1, 11, 31, 23, 0, 0);
    return t;
  }

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function setUnit(el, str) {
    if (!el) return;
    while (el.children.length < str.length) {
      var extra = document.createElement('span');
      extra.className = 'digit';
      el.appendChild(extra);
    }
    while (el.children.length > str.length) el.removeChild(el.lastElementChild);
    for (var i = 0; i < str.length; i++) {
      var d = el.children[i];
      var ch = str.charAt(i);
      if (d.textContent === ch) continue;
      if (!d.textContent || reduced) {
        d.textContent = ch;
        continue;
      }
      d.classList.remove('is-flipping');
      void d.offsetWidth;
      d.classList.add('is-flipping');
      if (d._timer) clearTimeout(d._timer);
      d._timer = window.setTimeout(function (node, value) {
        return function () { node.textContent = value; };
      }(d, ch), 140);
    }
  }

  var next = 0;
  function tick() {
    var now = Date.now();
    if (!next || now > next + 1000) next = capeMidnight(now);
    var diff = Math.max(0, next - now);
    var totalSec = Math.floor(diff / 1000);
    var days = Math.floor(totalSec / 86400);
    var hours = Math.floor((totalSec % 86400) / 3600);
    var mins = Math.floor((totalSec % 3600) / 60);
    var secs = totalSec % 60;

    setUnit(units.days, pad(days));
    setUnit(units.hours, pad(hours));
    setUnit(units.minutes, pad(mins));
    setUnit(units.seconds, pad(secs));

    if (yearLabel) {
      try {
        yearLabel.textContent = new Intl.DateTimeFormat('en-GB', {
          year: 'numeric',
          timeZone: 'Europe/Oslo'
        }).format(next);
      } catch (e) {
        yearLabel.textContent = String(new Date(next).getUTCFullYear() + 1);
      }
    }

    if (screenText && secs === 0) {
      screenText.textContent =
        days + ' days, ' + hours + ' hours and ' + mins + ' minutes until midnight at North Cape.';
    }
  }
  tick();
  window.setInterval(tick, 1000);

  if (openLine) {
    var opens = Date.parse('2026-12-21T13:00:00+01:00');
    var closes = Date.parse('2027-01-01T13:00:00+01:00');
    var nowMs = Date.now();
    if (nowMs < opens) {
      var daysLeft = Math.max(1, Math.ceil((opens - nowMs) / 86400000));
      openLine.textContent = 'Festival opens 21 December at 13:00 · ' + daysLeft + ' days to go';
    } else if (nowMs < closes) {
      openLine.textContent = 'The festival is under way. The harbour is the place to be on the 31st.';
    } else {
      openLine.textContent = 'The 2026/27 festival has ended. The calendar returns in December.';
    }
  }

  /* -------------------------------------------------------- programme ledger */
  var rows = Array.prototype.slice.call(document.querySelectorAll('.prog-row'));

  function setRow(row, open) {
    row.classList.toggle('is-open', open);
    var head = row.querySelector('.prog-head');
    if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
    var detail = row.querySelector('.prog-detail');
    if (detail) detail.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  function closeOthers(keep) {
    rows.forEach(function (row) {
      if (row !== keep) {
        setRow(row, false);
        row._pinned = false;
      }
    });
  }

  rows.forEach(function (row) {
    var head = row.querySelector('.prog-head');
    row._pinned = false;
    setRow(row, false);

    row.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      closeOthers(row);
      setRow(row, true);
      row._hoverAt = Date.now();
    });

    row.addEventListener('pointerleave', function () {
      if (row._pinned) return;
      setRow(row, false);
    });

    head.addEventListener('click', function () {
      // a tap on a phone arrives just after pointerenter; keep the row it just revealed open
      if (row.classList.contains('is-open') && row._hoverAt && Date.now() - row._hoverAt < 700) {
        row._pinned = true;
        return;
      }
      var willOpen = !row.classList.contains('is-open');
      if (willOpen) closeOthers(row);
      setRow(row, willOpen);
      row._pinned = willOpen;
    });

    row.addEventListener('focusin', function () {
      closeOthers(row);
      setRow(row, true);
    });

    row.addEventListener('focusout', function (e) {
      if (row._pinned) return;
      if (!row.contains(e.relatedTarget)) setRow(row, false);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = rows.filter(function (r) { return r.classList.contains('is-open'); });
    if (!open.length) return;
    open.forEach(function (r) {
      setRow(r, false);
      r._pinned = false;
      var head = r.querySelector('.prog-head');
      if (head) head.focus();
    });
  });
})();

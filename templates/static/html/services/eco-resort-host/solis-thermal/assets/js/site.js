/* Solis Thermal, one script for four pages.
   Each module waits for its own elements, so every page loads the same file. */

(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pad = function (n) { return String(n).padStart(2, '0'); };

  /* ---------- shared bits ---------- */

  function paintDotMeters() {
    $$('[data-dot-meter]').forEach(function (meter) {
      if (meter.children.length) return;
      var total = parseInt(meter.getAttribute('data-of'), 10) || 12;
      var on = parseInt(meter.getAttribute('data-dot-meter'), 10) || 0;
      for (var i = 0; i < total; i += 1) {
        var dot = document.createElement('i');
        if (i < on) dot.className = 'on';
        meter.appendChild(dot);
      }
    });
  }

  function setYear() {
    $$('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ---------- drawer ---------- */

  function initDrawer() {
    var drawer = $('#drawer');
    var openBtn = $('[data-menu-open]');
    if (!drawer || !openBtn) return;
    var closeBtns = $$('[data-menu-close]', drawer);
    var lastFocus = null;
    var trapHandler = null;

    function focusables() {
      return $$('a[href], button:not([disabled])', drawer).filter(function (el) {
        return el.getBoundingClientRect().width > 0;
      });
    }

    function open() {
      lastFocus = document.activeElement;
      drawer.setAttribute('data-open', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-locked');
      var closeBtn = closeBtns[0];
      if (closeBtn) {
        void drawer.offsetHeight;
        closeBtn.focus({ preventScroll: true });
        window.requestAnimationFrame(function () {
          if (drawer.getAttribute('data-open') === 'true') closeBtn.focus({ preventScroll: true });
        });
      }

      trapHandler = function (e) {
        if (e.key === 'Escape') {
          e.preventDefault();
          close();
          return;
        }
        if (e.key !== 'Tab') return;
        var items = focusables();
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
      };
      document.addEventListener('keydown', trapHandler);
    }

    function close() {
      drawer.setAttribute('data-open', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
      if (trapHandler) {
        document.removeEventListener('keydown', trapHandler);
        trapHandler = null;
      }
      var target = lastFocus && lastFocus.focus ? lastFocus : openBtn;
      if (target) target.focus();
    }

    openBtn.addEventListener('click', open);
    closeBtns.forEach(function (b) { b.addEventListener('click', close); });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1000 && drawer.getAttribute('data-open') === 'true') close();
    });
  }

  /* ---------- index: live water telemetry ---------- */

  function initTelemetry() {
    var plate = $('[data-telemetry]');
    if (!plate) return;

    var sensors = {
      long: { base: 38.4, out: null, value: 38.4 },
      hot: { base: 41.8, out: null, value: 41.8 },
      mist: { base: 34.2, out: null, value: 34.2 },
      fjord: { base: 4.6, out: null, value: 4.6 }
    };
    Object.keys(sensors).forEach(function (k) {
      sensors[k].out = $('[data-tel="' + k + '"]', plate);
    });
    var clock = $('[data-tel-clock]', plate);
    var chip = $('.hero-chip .chip-v');
    var timeFormat = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Oslo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });

    function stamp() {
      if (!clock) return;
      clock.textContent = timeFormat.format(new Date());
    }

    function drift(key) {
      var s = sensors[key];
      var next = s.base + (Math.random() - 0.5) * 0.7;
      if (Math.abs(next - s.value) < 0.05) next = s.value + 0.1;
      s.value = Math.round(next * 10) / 10;
      if (s.out) s.out.textContent = s.value.toFixed(1);
    }

    function tick() {
      Object.keys(sensors).forEach(drift);
      stamp();
      if (chip) {
        var first = chip.firstChild;
        if (first && first.nodeType === 3) first.nodeValue = sensors.long.value.toFixed(1);
      }
    }

    stamp();
    tick();
    if (!reduced) window.setInterval(tick, 4000);
  }

  /* ---------- index: pool scale ---------- */

  function initScale() {
    var rows = $$('[data-mark]');
    if (!rows.length) return;
    var timer = null;

    function light(key) {
      $$('.pool').forEach(function (p) {
        p.classList.toggle('is-lit', p.getAttribute('data-pool') === key);
      });
      $$('.scale-row').forEach(function (r) {
        r.setAttribute('aria-pressed', r.getAttribute('data-mark') === key ? 'true' : 'false');
      });
    }

    function clear() {
      $$('.pool').forEach(function (p) { p.classList.remove('is-lit'); });
      $$('.scale-row').forEach(function (r) { r.setAttribute('aria-pressed', 'false'); });
    }

    rows.forEach(function (row) {
      var key = row.getAttribute('data-mark');
      row.setAttribute('aria-pressed', 'false');
      row.addEventListener('mouseenter', function () { light(key); });
      row.addEventListener('focus', function () { light(key); });
      row.addEventListener('mouseleave', clear);
      row.addEventListener('blur', clear);
      row.addEventListener('click', function () {
        if (timer) window.clearTimeout(timer);
        light(key);
        var card = document.querySelector('[data-pool="' + key + '"]');
        if (card) card.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
        timer = window.setTimeout(clear, 2600);
      });
      row.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          row.click();
        }
      });
    });
  }

  /* ---------- index: OKLCH ramp ---------- */

  var RAMP = [
    { key: '050', l: 97.0, c: 0.008, h: 196, desc: 'Paper, used only for text on the deep ground.' },
    { key: '100', l: 93.5, c: 0.018, h: 198, desc: 'Mist plate, the lightest surface that still carries text.' },
    { key: '200', l: 88.0, c: 0.032, h: 199, desc: 'Second plate, for panels inside a card.' },
    { key: '300', l: 80.0, c: 0.048, h: 200, desc: 'Hairline and quiet type on mist.' },
    { key: '400', l: 70.0, c: 0.062, h: 202, desc: 'Muted body, still at 5:1 on the ground.' },
    { key: '500', l: 60.0, c: 0.072, h: 204, desc: 'Chroma peak. Lines, meters and the dot fields.' },
    { key: '600', l: 50.0, c: 0.068, h: 205, desc: 'Lifted ground, used by the explorer panel.' },
    { key: '700', l: 41.0, c: 0.058, h: 206, desc: 'Card ground, where photographs sit.' },
    { key: '800', l: 33.0, c: 0.047, h: 207, desc: 'Section ground and the closing band.' },
    { key: '900', l: 27.5, c: 0.038, h: 208, desc: 'Page ground, the base of the site.' },
    { key: '950', l: 25.0, c: 0.036, h: 209, desc: 'Deep plate, behind the hero and the footer.' },
    { key: '1000', l: 22.0, c: 0.030, h: 210, desc: 'Shadows and the drawer. The darkest value on the site.' }
  ];

  function initRamp() {
    var strip = $('[data-ramp-strip]');
    if (!strip) return;
    var out = $('[data-ramp-out]');
    var desc = $('[data-ramp-desc]');
    var chip = $('[data-ramp-chip]');
    var line = $('[data-taper-line]');
    var dots = $('[data-taper-dots]');
    var cells = [];

    function select(i, focus) {
      cells.forEach(function (cell, n) {
        cell.setAttribute('aria-pressed', n === i ? 'true' : 'false');
      });
      var s = RAMP[i];
      if (out) out.textContent = 'oklch(' + s.l + '% ' + s.c + ' ' + s.h + ')';
      if (desc) desc.textContent = s.desc;
      if (chip) chip.style.setProperty('--sel', 'oklch(' + s.l + '% ' + s.c + ' ' + s.h + ')');
      if (focus) cells[i].focus();
    }

    RAMP.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ramp-cell';
      b.style.setProperty('--c', 'oklch(' + s.l + '% ' + s.c + ' ' + s.h + ')');
      b.style.setProperty('--cell-ink', s.l > 62 ? '#0b2124' : '#eef7f7');
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', 'Step ' + s.key + ', oklch lightness ' + s.l + ' percent, chroma ' + s.c + ', hue ' + s.h);
      var label = document.createElement('span');
      label.textContent = s.key;
      b.appendChild(label);
      b.addEventListener('click', function () { select(i); });
      b.addEventListener('mouseenter', function () { select(i); });
      b.addEventListener('focus', function () { select(i); });
      strip.appendChild(b);
      cells.push(b);
    });
    select(1);

    if (line && dots) {
      var max = 0.072;
      var pts = RAMP.map(function (s, i) {
        var x = (i / (RAMP.length - 1)) * 420;
        var y = 86 - (s.c / max) * 68;
        return x.toFixed(1) + ',' + y.toFixed(1);
      });
      line.setAttribute('points', pts.join(' '));
      var ns = 'http://www.w3.org/2000/svg';
      RAMP.forEach(function (s, i) {
        var c = document.createElementNS(ns, 'circle');
        c.setAttribute('cx', ((i / (RAMP.length - 1)) * 420).toFixed(1));
        c.setAttribute('cy', (86 - (s.c / max) * 68).toFixed(1));
        c.setAttribute('r', i === 5 ? '3.4' : '2');
        dots.appendChild(c);
      });
    }
  }

  /* ---------- colour maths for the explorer ---------- */

  function hexToRgb(hex) {
    var v = hex.replace('#', '');
    return [
      parseInt(v.slice(0, 2), 16) / 255,
      parseInt(v.slice(2, 4), 16) / 255,
      parseInt(v.slice(4, 6), 16) / 255
    ];
  }
  function toLinear(c) { return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function fromLinear(c) { return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055; }
  function rgbToOklab(rgb) {
    var r = toLinear(rgb[0]), g = toLinear(rgb[1]), b = toLinear(rgb[2]);
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return {
      L: 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
      a: 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
      b: 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    };
  }
  function oklabToRgb(lab) {
    var l = Math.pow(lab.L + 0.3963377774 * lab.a + 0.2158037573 * lab.b, 3);
    var m = Math.pow(lab.L - 0.1055613458 * lab.a - 0.0638541728 * lab.b, 3);
    var s = Math.pow(lab.L - 0.0894841775 * lab.a - 1.2914855480 * lab.b, 3);
    var r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    var g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    var b = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
    return [r, g, b].map(function (v) {
      var x = fromLinear(Math.min(1, Math.max(0, v)));
      return Math.round(x * 255);
    });
  }
  function mixLab(a, b, t) {
    return { L: a.L + (b.L - a.L) * t, a: a.a + (b.a - a.a) * t, b: a.b + (b.b - a.b) * t };
  }
  function labToOklch(lab) {
    var C = Math.sqrt(lab.a * lab.a + lab.b * lab.b);
    var h = Math.atan2(lab.b, lab.a) * 180 / Math.PI;
    if (h < 0) h += 360;
    return { L: lab.L * 100, C: C, h: h };
  }
  function rgbToHex(rgb) {
    return '#' + rgb.map(function (v) { return pad(Math.min(255, Math.max(0, v)).toString(16)); }).join('');
  }
  function luminance(rgb) {
    var c = rgb.map(function (v) { return toLinear(v > 1 ? v / 255 : v); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(rgbA, rgbB) {
    var a = luminance(rgbA), b = luminance(rgbB);
    var hi = Math.max(a, b), lo = Math.min(a, b);
    return (hi + 0.05) / (lo + 0.05);
  }

  /* ---------- baths: circuits ---------- */

  var CIRCUITS = {
    'long-warm': {
      tag: 'Warm circuit', name: 'Long Warm', idx: '01', time: '95 min', temp: '38 to 42°C', price: 'NOK 890', holds: '10 guests',
      sum: 'The full loop at an unhurried pace: stone sauna first, then the Long Pool, a rest on the deck, and the Hot Spring to finish.',
      steps: [['Stone sauna', '12 min'], ['Long Pool', '20 min'], ['Rest deck, wool', '15 min'], ['Hot Spring', '15 min'], ['Mist Pool, optional', '20 min']],
      includes: ['Towel and wool blanket', 'Tea and dried apple', 'Locker and sandals', 'A host at each pool change'],
      note: 'Bring wool for the rest deck. The route is not timed inside the pools; the host keeps the order, you keep the pace.'
    },
    'cold-axis': {
      tag: 'Cold circuit', name: 'Cold Axis', idx: '02', time: '45 min', temp: '4 to 12°C', price: 'NOK 420', holds: '6 guests',
      sum: 'Three cold stops in a row, with breathing between them and no hot pool at the end. A host counts the seconds and watches hands and faces.',
      steps: [['Cold shower', '2 min'], ['Fjord intake', '3 breaths'], ['Mist Pool edge', '6 min'], ['Fjord intake again', '3 breaths'], ['Warm room, no pool', '15 min']],
      includes: ['Towel and wool blanket', 'Neoprene socks in winter', 'Tea in the warm room', 'A host with a thermometer'],
      note: 'This circuit is not recommended for anyone with a heart condition. Tell the host if it is your first cold circuit.'
    },
    'salt-steam': {
      tag: 'Steam circuit', name: 'Salt and Steam', idx: '03', time: '70 min', temp: '40 to 44°C', price: 'NOK 690', holds: '8 guests',
      sum: 'The stone sauna with salt on the coals, then straight into the mist pool. Two rounds, with a cold shower between them.',
      steps: [['Stone sauna, salt on coals', '12 min'], ['Cold shower', '1 min'], ['Mist Pool', '10 min'], ['Stone sauna, second round', '10 min'], ['Long Pool, slow', '20 min']],
      includes: ['Towel and wool blanket', 'Salt and birch whisk', 'Cold water and tea', 'Locker and sandals'],
      note: 'The sauna holds eight people and closes at 21:30. Salt is added at the start of each round, not during it.'
    },
    'night-bath': {
      tag: 'Evening circuit', name: 'Night Bath', idx: '04', time: '120 min', temp: '32 to 39°C', price: 'NOK 1,150', holds: '14 guests',
      sum: 'After 19:00, with the roof lights off and the pools lit from below. Soup at the halfway mark, and the sauna kept quiet.',
      steps: [['Long Pool, lights low', '25 min'], ['Stone sauna', '12 min'], ['Soup on the deck', '20 min'], ['Hot Spring', '15 min'], ['Mist Pool and rest', '35 min']],
      includes: ['Towel and wool blanket', 'Soup and bread', 'Locker and sandals', 'A quiet room with no phones'],
      note: 'The Night Bath runs Thursday to Sunday. The last one starts at 20:00, and the water is drained at 22:00.'
    },
    'fjord-plunge': {
      tag: 'Cold circuit', name: 'Fjord Plunge', idx: '05', time: '25 min', temp: '4 to 6°C', price: 'NOK 280', holds: '4 guests',
      sum: 'The ladder, three breaths in the fjord, and the Hot Spring afterwards. Short, and colder than it sounds.',
      steps: [['Warm shower', '3 min'], ['Fjord ladder, three breaths', '1 min'], ['Hot Spring', '12 min'], ['Rest on the deck', '9 min']],
      includes: ['Towel and wool blanket', 'Neoprene socks in winter', 'Tea at the rail', 'A host at the ladder'],
      note: 'The tide changes the depth at the ladder. The host checks it before you go down and will shorten the dip on a spring tide.'
    },
    'mineral-steam': {
      tag: 'Steam circuit', name: 'Mineral Steam', idx: '06', time: '55 min', temp: '42°C', price: 'NOK 620', holds: '4 guests',
      sum: 'The small cabin behind the boiler room, kept at 42°C and almost silent. Two benches, one window, and no music.',
      steps: [['Mineral Steam cabin', '15 min'], ['Cold shower', '1 min'], ['Mineral Steam cabin', '12 min'], ['Mist Pool', '15 min'], ['Rest room', '12 min']],
      includes: ['Towel and wool blanket', 'Mineral water', 'Locker and sandals', 'Ear plugs, if you want them'],
      note: "The cabin is the hottest room on site. The window stays open a hand's width, winter and summer."
    },
    'shallow-hour': {
      tag: 'Warm circuit', name: 'Shallow Hour', idx: '07', time: '60 min', temp: '33 to 35°C', price: 'NOK 480', holds: '10 guests',
      sum: 'The mist pool with the deep end closed off, held at 34°C. For children, and for anyone who would rather stand than swim.',
      steps: [['Mist Pool, shallow half', '30 min'], ['Rest room with juice', '15 min'], ['Mist Pool again', '15 min']],
      includes: ['Towel for each guest', 'Juice and fruit', 'Locker and sandals', 'A host at the pool edge'],
      note: 'Children under eight bring an adult. The deep end reopens at the end of the hour, so the last ten minutes are adults only.'
    },
    'drawing-shore': {
      tag: 'Guided walk', name: 'Drawing the Shore', idx: '08', time: '80 min', temp: '8°C outside', price: 'NOK 540', holds: '8 guests',
      sum: 'A walk along the shelf with one of the architects, then a short drawing session indoors. Pencils and paper are provided.',
      steps: [['Shelf walk, north side', '25 min'], ['Spring outlet and wall detail', '15 min'], ['Studio table, drawing', '30 min'], ['Tea by the model shelf', '10 min']],
      includes: ['Pencils, paper and a board', 'Tea in the studio', 'Wool blanket for the walk', 'A print of the north wall section'],
      note: 'The walk goes over wet rock and two steps without a rail. Boots are lent at the door, sizes 36 to 47.'
    }
  };

  function initCircuits() {
    var grid = $('[data-circuits]');
    if (!grid) return;
    var cards = $$('.circuit', grid);
    var buttons = $$('[data-filter]');
    var countOut = $('[data-filter-count]');

    function apply(filter) {
      var shown = 0;
      cards.forEach(function (card) {
        var match = filter === 'all' || card.getAttribute('data-cat') === filter;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (countOut) countOut.textContent = shown + (shown === 1 ? ' circuit' : ' circuits');
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-filter') === filter ? 'true' : 'false');
      });
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); });
    });
    apply('all');

    /* dialog */
    var dlg = $('#circuit-dialog');
    if (!dlg) return;
    var lastOpen = null;

    function fill(id) {
      var c = CIRCUITS[id];
      if (!c) return;
      $('[data-cd-idx]', dlg).textContent = c.idx;
      $('[data-cd-tag]', dlg).textContent = c.tag;
      $('[data-cd-title]', dlg).textContent = c.name;
      $('[data-cd-sum]', dlg).textContent = c.sum;
      $('[data-cd-time]', dlg).textContent = c.time;
      $('[data-cd-temp]', dlg).textContent = c.temp;
      $('[data-cd-price]', dlg).textContent = c.price;
      $('[data-cd-holds]', dlg).textContent = c.holds;
      $('[data-cd-note]', dlg).textContent = c.note;
      var steps = $('[data-cd-steps]', dlg);
      steps.textContent = '';
      c.steps.forEach(function (s, i) {
        var li = document.createElement('li');
        var n = document.createElement('span');
        n.className = 'st-n';
        n.textContent = pad(i + 1);
        var label = document.createElement('span');
        label.textContent = s[0];
        var time = document.createElement('span');
        time.className = 'st-t';
        time.textContent = s[1];
        li.appendChild(n);
        li.appendChild(label);
        li.appendChild(time);
        steps.appendChild(li);
      });
      var inc = $('[data-cd-includes]', dlg);
      inc.textContent = '';
      c.includes.forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        inc.appendChild(li);
      });
      var book = $('[data-cd-book]', dlg);
      if (book) book.setAttribute('href', 'visit.html?circuit=' + id);
    }

    function openCard(id, trigger) {
      lastOpen = trigger || null;
      fill(id);
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
      document.body.classList.add('is-locked');
      dlg.scrollTop = 0;
    }

    function closeCard() {
      if (dlg.open) dlg.close();
      document.body.classList.remove('is-locked');
      if (lastOpen) lastOpen.focus();
    }

    $$('[data-open]', grid).forEach(function (b) {
      b.addEventListener('click', function () {
        openCard(b.getAttribute('data-open'), b);
      });
    });
    $$('[data-cd-close]', dlg).forEach(function (b) {
      b.addEventListener('click', closeCard);
    });
    dlg.addEventListener('close', function () {
      document.body.classList.remove('is-locked');
      if (lastOpen) lastOpen.focus();
    });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) closeCard();
    });
  }

  /* ---------- baths: temperature and contrast ---------- */

  var ANCHOR_COOL = rgbToOklab(hexToRgb('#1c4a51'));
  var ANCHOR_MIST = rgbToOklab(hexToRgb('#8fa9ab'));
  var ANCHOR_WARM = rgbToOklab(hexToRgb('#ff6b35'));
  var INK_DARK = hexToRgb('#0b2124');
  var INK_LIGHT = hexToRgb('#eef7f7');

  function zoneFor(t) {
    if (t < 8) return { name: 'Fjord intake', note: 'Cold enough that the body loses heat faster than it makes it. Two minutes is a full dip.' };
    if (t < 25) return { name: 'Cooling pool', note: 'Between the pool and the fjord. This range carries the least colour, which is why it reads as shade rather than as water.' };
    if (t < 33) return { name: 'Mist pool', note: 'The range where steam starts to sit on the surface. The palette passes through mist here, not through green.' };
    if (t < 37) return { name: 'Warm pool', note: 'A warm pool takes the coral lightly and keeps a dark label. The water looks warmer than the number on the board.' };
    if (t < 40.5) return { name: 'Long pool', note: 'The working temperature of the house. Coral is strong enough that every control near this water uses the same colour.' };
    return { name: 'Hot spring', note: 'Water above 40°C reads as the source. The label stays dark; the coral carries the heat.' };
  }

  function initExplorer() {
    var root = $('[data-explorer]');
    if (!root) return;
    var slider = $('[data-ex-slider]', root);
    if (!slider) return;
    var tempOut = $('[data-ex-temp]', root);
    var tile = $('[data-ex-tile]', root);
    var tileTemp = $('[data-ex-tile-temp]', root);
    var tileZone = $('[data-ex-tile-zone]', root);
    var hexOut = $('[data-ex-hex]', root);
    var oklchOut = $('[data-ex-oklch]', root);
    var mixOut = $('[data-ex-mix]', root);
    var note = $('[data-ex-note]', root);
    var verdict = $('[data-ex-verdict]', root);
    var dots = $('[data-ex-dots]', root);
    var zoneOut = $('[data-ex-zone]', root);

    if (dots && !dots.children.length) {
      for (var i = 0; i < 12; i += 1) dots.appendChild(document.createElement('i'));
    }

    function render() {
      var t = parseFloat(slider.value);
      var hue = (t - 4) / 40;
      var lab;
      var mixText;
      if (hue <= 0.42) {
        var p1 = hue / 0.42;
        lab = mixLab(ANCHOR_COOL, ANCHOR_MIST, p1);
        mixText = 'Cold to mist at ' + Math.round(p1 * 100) + '%';
      } else {
        var p2 = (hue - 0.42) / 0.58;
        lab = mixLab(ANCHOR_MIST, ANCHOR_WARM, p2);
        mixText = 'Mist to coral at ' + Math.round(p2 * 100) + '%';
      }
      var rgb = oklabToRgb(lab);
      var oklch = labToOklch(lab);
      var dDark = contrast(INK_DARK, rgb);
      var dLight = contrast(INK_LIGHT, rgb);
      var useDark = dDark >= dLight;
      var zone = zoneFor(t);

      if (tempOut) tempOut.textContent = t.toFixed(1);
      if (tileTemp) tileTemp.textContent = t.toFixed(1) + '°';
      if (tileZone) tileZone.textContent = zone.name;
      if (zoneOut) zoneOut.textContent = zone.name;
      if (hexOut) hexOut.textContent = rgbToHex(rgb);
      if (oklchOut) {
        oklchOut.textContent = 'oklch(' + oklch.L.toFixed(1) + '% ' + oklch.C.toFixed(3) + ' ' + oklch.h.toFixed(0) + ')';
      }
      if (mixOut) mixOut.textContent = mixText;
      if (note) note.textContent = zone.note;
      if (tile) {
        tile.style.setProperty('--tile', rgbToHex(rgb));
        tile.style.setProperty('--tile-ink', useDark ? '#0b2124' : '#eef7f7');
      }
      if (dots) {
        var on = Math.max(1, Math.round(hue * 12));
        Array.prototype.forEach.call(dots.children, function (d, n) {
          d.classList.toggle('on', n < on);
        });
      }

      [['dark', dDark, INK_DARK], ['light', dLight, INK_LIGHT]].forEach(function (row) {
        var ratioOut = $('[data-ink-ratio="' + row[0] + '"]', root);
        var badge = $('[data-ink-badge="' + row[0] + '"]', root);
        var line = $('.ink-row[data-ink="' + row[0] + '"]', root);
        var ratio = row[1];
        if (ratioOut) ratioOut.textContent = ratio.toFixed(2) + ':1';
        if (badge) {
          badge.textContent = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large' : 'Low';
          badge.className = 'badge' + (ratio >= 4.5 ? '' : ' badge-off');
        }
        if (line) line.classList.toggle('is-current', useDark === (row[0] === 'dark'));
      });

      if (verdict) {
        var chosen = useDark ? 'Deep ink' : 'Mist ink';
        var ratio = Math.max(dDark, dLight).toFixed(2);
        verdict.textContent = chosen + ' reads at ' + ratio + ':1, so the tile takes the ' + (useDark ? 'dark' : 'light') + ' label.';
      }
    }

    slider.addEventListener('input', render);
    render();
  }

  /* ---------- architecture: materials ---------- */

  var MATERIALS = {
    basalt: {
      name: 'Basalt', idx: '01',
      copy: 'Split from blocks quarried at Ulvik. The wet rooms use it where a hand lands: the rims of both outdoor pools, the floor of the spring room, and the step into the fjord.',
      origin: 'Ulvik, 38 km by road', thermal: 'Stores heat and gives it back slowly',
      carbon: '0.08 kg CO2e per kg', life: '80 years and up',
      swatch: 'linear-gradient(150deg, #40504f, #273435)', solid: '#37474a',
      uses: ['Rims of both outdoor pools', 'Floor of the spring room', 'Step into the fjord']
    },
    'charred-pine': {
      name: 'Charred pine', idx: '02',
      copy: 'Pine from Sogn, charred on both faces and brushed back. The roof soffit and the sauna benches take it because it warms quickly under a hand and does not sweat.',
      origin: 'Sogn, 120 km by road', thermal: 'Low conductivity, warm to touch',
      carbon: '0.31 kg CO2e per kg', life: '40 years, re-charred at 20',
      swatch: 'repeating-linear-gradient(90deg, #141c1a 0 3px, #26332f 3px 5px)', solid: '#1d2927',
      uses: ['Roof soffit', 'Sauna benches', 'Changing room ceiling']
    },
    concrete: {
      name: 'Board formed concrete', idx: '03',
      copy: 'Poured against the rock in forms made from pine felled on site. The boards left a grain that holds a shadow, which is why no wall in the building is painted.',
      origin: 'Aggregate from the fjord floor', thermal: 'High mass, slow to warm and slow to cool',
      carbon: '0.12 kg CO2e per kg', life: '100 years and up',
      swatch: 'linear-gradient(170deg, #b9c9c8, #8b9c9d)', solid: '#a9b9b9',
      uses: ['North wall', 'Spring room shell', 'Stair to the water']
    },
    tile: {
      name: 'Mist glazed tile', idx: '04',
      copy: 'Hand dipped in Bergen and laid in the mist pool room. The glaze is matt so the ceiling does not throw light back at the water, and the grout is the same tone as the tile.',
      origin: 'Bergen, 180 km by road', thermal: 'Reflects steam, dries in minutes',
      carbon: '0.94 kg CO2e per kg', life: '30 years, replaceable by row',
      swatch: 'linear-gradient(150deg, #cfe6e8, #a9cccf)', solid: '#bcd8da',
      uses: ['Mist pool room', 'Shower alcoves', 'Steam cabin floor']
    },
    brass: {
      name: 'Brushed brass', idx: '05',
      copy: 'Recycled billet, turned in the workshop next door. Spouts, valves and 62 m of handrail. Brass takes a hand temperature in seconds, so the rails never feel colder than the room.',
      origin: 'Recycled, turned on site', thermal: 'Matches hand temperature quickly',
      carbon: '2.6 kg CO2e per kg', life: '60 years, re-brushed yearly',
      swatch: 'linear-gradient(90deg, #b07a3c, #e2b579 45%, #a56a30)', solid: '#c08b4c',
      uses: ['Nine spouts', '62 m of handrail', 'Four valves']
    },
    hemp: {
      name: 'Tarred hemp', idx: '06',
      copy: 'Rope from Alesund, tarred and wrapped around the pipe runs where they cross the cold wall. It insulates, and it tells you where the heat is going by staying warm.',
      origin: 'Alesund, 300 km by road', thermal: 'Insulates pipe runs and joints',
      carbon: '0.05 kg CO2e per kg', life: '15 years, re-tarred at 7',
      swatch: 'repeating-linear-gradient(90deg, #6b5a3c 0 2px, #86734f 2px 4px)', solid: '#6b5a3c',
      uses: ['Pipe runs', 'Door pulls', 'Sauna vents']
    }
  };

  function initMaterials() {
    var root = $('[data-materials]');
    if (!root) return;
    var panel = $('.mat-panel', root);
    var buttons = $$('[data-mat-btn]');
    var bands = $$('.as-band', root);

    function ratio(a, b) { return contrast(hexToRgb(a), hexToRgb(b)); }

    function select(key) {
      var m = MATERIALS[key];
      if (!m) return;
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-mat-btn') === key ? 'true' : 'false');
      });
      bands.forEach(function (band) {
        band.classList.toggle('is-on', band.getAttribute('data-mat') === key);
      });
      var swatch = $('[data-mat-swatch]', panel);
      if (swatch) swatch.style.setProperty('--swatch', m.swatch);
      $('[data-mat-name]', panel).textContent = m.name;
      $('[data-mat-idx]', panel).textContent = m.idx;
      $('[data-mat-copy]', panel).textContent = m.copy;
      $('[data-mat-origin]', panel).textContent = m.origin;
      $('[data-mat-thermal]', panel).textContent = m.thermal;
      $('[data-mat-carbon]', panel).textContent = m.carbon;
      $('[data-mat-life]', panel).textContent = m.life;
      var uses = $('[data-mat-uses]', panel);
      if (uses) {
        uses.textContent = '';
        m.uses.forEach(function (use) {
          var li = document.createElement('li');
          li.textContent = use;
          uses.appendChild(li);
        });
      }
      var dark = ratio('#0b2124', m.solid);
      var light = ratio('#eef7f7', m.solid);
      var useLight = light >= dark;
      var out = $('[data-mat-ink]', panel);
      var outRatio = $('[data-mat-ratio]', panel);
      if (out) out.textContent = useLight ? 'Mist ink' : 'Deep ink';
      if (outRatio) outRatio.textContent = Math.max(dark, light).toFixed(1) + ':1';
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () { select(b.getAttribute('data-mat-btn')); });
    });
    select('basalt');
  }

  /* ---------- architecture: process accordion ---------- */

  function initAccordion() {
    var acc = $('[data-accordion]');
    if (!acc) return;
    var items = $$('.acc-item', acc);

    items.forEach(function (item) {
      var btn = $('.acc-btn', item);
      if (!btn) return;
      btn.addEventListener('click', function () {
        items.forEach(function (other) {
          var open = other === item;
          other.classList.toggle('is-open', open);
          var b = $('.acc-btn', other);
          var panel = $('.acc-panel', other);
          if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
          if (panel) panel.setAttribute('aria-hidden', open ? 'false' : 'true');
        });
      });
    });
  }

  /* ---------- visit: reservation brief ---------- */

  function initVisit() {
    var form = $('#brief');
    if (!form) return;
    var sent = $('#brief-sent');
    var summary = $('[data-summary]', sent);
    var refOut = $('[data-ref]', sent);
    var estOut = $('[data-est]', form);
    var estNote = $('[data-est-note]', form);
    var sentEst = $('[data-sent-est]', sent);
    var mail = $('[data-mail]', sent);
    var dateInput = $('#date');
    var guests = $('#guests');
    var circuit = $('#circuit');
    var notes = $('#notes');
    var noteCount = $('[data-note-count]');
    var errorBox = $('#form-errors');
    var errorList = $('.fe-list', errorBox);
    var lastRef = null;

    function isoDay(d) {
      return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + 180);
    if (dateInput) {
      dateInput.min = isoDay(today);
      dateInput.max = isoDay(maxDate);
    }

    var warmthLabels = { warm: 'Mostly warm', mixed: 'A mix', cold: 'Mostly cold' };

    function rules() {
      return [
        {
          id: 'name', label: 'Name',
          test: function () { return $('#name').value.trim().length >= 2; },
          msg: 'Tell us who the bath is for. Two letters is enough.'
        },
        {
          id: 'email', label: 'Email',
          test: function () { return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test($('#email').value.trim()); },
          msg: 'We need an address that accepts mail, for the confirmation.'
        },
        {
          id: 'phone', label: 'Phone',
          test: function () { return $('#phone').value.replace(/\D/g, '').length >= 7; },
          msg: 'A number with at least seven digits, in case the road closes.'
        },
        {
          id: 'date', label: 'Date',
          test: function () {
            var v = dateInput.value;
            if (!v) return false;
            if (v < isoDay(today)) return false;
            if (v > isoDay(maxDate)) return false;
            var d = new Date(v + 'T12:00:00');
            return d.getDay() !== 1 && d.getDay() !== 2;
          },
          msg: function () {
            var v = dateInput.value;
            if (!v) return 'Choose a date. We are open Wednesday to Sunday.';
            if (v < isoDay(today)) return 'That date has passed. Pick one from today onwards.';
            if (v > isoDay(maxDate)) return 'We take bookings up to six months ahead.';
            return 'The baths are closed on Monday and Tuesday.';
          }
        },
        {
          id: 'guests', label: 'Guests',
          test: function () {
            var v = Number(guests.value);
            return Number.isInteger(v) && v >= 1 && v <= 8;
          },
          msg: 'Between one and eight guests. Write to the studio for a larger group.'
        },
        {
          id: 'circuit', label: 'Circuit',
          test: function () { return circuit.value !== ''; },
          msg: 'Choose one of the eight circuits.'
        },
        {
          id: 'arrival', label: 'Arrival window',
          test: function () { return $('#arrival').value !== ''; },
          msg: 'Pick a window so the host knows when to expect you.'
        },
        {
          id: 'consent', label: 'Pool rules',
          test: function () { return $('#consent').checked; },
          msg: 'Please confirm you have read the pool rules.'
        }
      ];
    }

    function fieldEl(id) { return document.querySelector('[data-field="' + id + '"]'); }

    function setError(id, message) {
      var field = fieldEl(id);
      var input = document.getElementById(id);
      var err = document.getElementById(id + '-err');
      if (field) field.classList.add('is-invalid');
      if (input) input.setAttribute('aria-invalid', 'true');
      if (err) {
        err.textContent = message;
        err.hidden = false;
      }
    }

    function clearError(id) {
      var field = fieldEl(id);
      var input = document.getElementById(id);
      var err = document.getElementById(id + '-err');
      if (field) field.classList.remove('is-invalid');
      if (input) input.removeAttribute('aria-invalid');
      if (err) {
        err.textContent = '';
        err.hidden = true;
      }
    }

    function clearAll() {
      rules().forEach(function (r) { clearError(r.id); });
      errorBox.hidden = true;
      errorList.textContent = '';
    }

    function validate(showAll) {
      var bad = [];
      rules().forEach(function (r) {
        var ok = false;
        try { ok = !!r.test(); } catch (e) { ok = false; }
        if (!ok) {
          bad.push(r);
          if (showAll) {
            var msg = typeof r.msg === 'function' ? r.msg() : r.msg;
            setError(r.id, msg);
          }
        } else if (showAll) {
          clearError(r.id);
        }
      });
      if (showAll && bad.length === 0 && errorBox) {
        errorBox.hidden = true;
        errorList.textContent = '';
      }
      return bad;
    }

    function priceNow() {
      var opt = circuit.options[circuit.selectedIndex];
      var price = opt && opt.getAttribute('data-price') ? Number(opt.getAttribute('data-price')) : 0;
      var n = Number(guests.value) || 0;
      return { price: price, guests: n, total: price * n, label: opt && circuit.value ? opt.textContent.split(' · ')[0] : '' };
    }

    function updateEstimate() {
      var p = priceNow();
      if (estOut) estOut.textContent = 'NOK ' + p.total.toLocaleString('en-GB');
      if (estNote) {
        estNote.textContent = p.price && p.guests
          ? p.label + ' for ' + p.guests + (p.guests === 1 ? ' guest' : ' guests') + ', towels and tea included.'
          : 'Choose a circuit and a party size.';
      }
    }

    form.addEventListener('input', function (e) {
      var field = e.target.closest ? e.target.closest('.field') : null;
      if (field && field.classList.contains('is-invalid')) {
        var id = e.target.id;
        var rule = rules().filter(function (r) { return r.id === id; })[0];
        if (rule) {
          var ok = false;
          try { ok = !!rule.test(); } catch (err) { ok = false; }
          if (ok) clearError(id);
        }
      }
      if (e.target === notes && noteCount) noteCount.textContent = String(notes.value.length);
      if (errorBox && !errorBox.hidden) validate(true);
      updateEstimate();
    });

    form.addEventListener('change', function () {
      updateEstimate();
    });

    notes && notes.addEventListener('input', function () {
      if (noteCount) noteCount.textContent = String(notes.value.length);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = validate(true);
      if (bad.length) {
        errorList.textContent = '';
        bad.forEach(function (r) {
          var li = document.createElement('li');
          var a = document.createElement('a');
          a.href = '#' + r.id;
          a.textContent = r.label;
          li.appendChild(a);
          errorList.appendChild(li);
        });
        var title = $('.fe-title', errorBox);
        if (title) title.textContent = bad.length + (bad.length === 1 ? ' field needs attention' : ' fields need attention');
        errorBox.hidden = false;
        var first = document.getElementById(bad[0].id);
        if (first) {
          first.focus();
          if (first.scrollIntoView) first.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
        }
        return;
      }

      var p = priceNow();
      var year = new Date().getFullYear();
      var ref = 'ST-' + year + '-' + String(Math.floor(1000 + Math.random() * 9000));
      lastRef = ref;
      if (refOut) refOut.textContent = ref;
      if (sentEst) sentEst.textContent = 'NOK ' + p.total.toLocaleString('en-GB');

      var dateValue = dateInput.value;
      var dateText = new Date(dateValue + 'T12:00:00').toLocaleDateString('en-GB', {
        weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
      });
      var warmth = form.querySelector('input[name="warmth"]:checked');
      var rows = [
        ['Name', $('#name').value.trim()],
        ['Email', $('#email').value.trim()],
        ['Date', dateText],
        ['Circuit', p.label],
        ['Guests', String(p.guests)],
        ['Arrival', $('#arrival').value],
        ['Warmth', warmth ? warmthLabels[warmth.value] : 'A mix']
      ];
      summary.textContent = '';
      rows.forEach(function (row) {
        var div = document.createElement('div');
        var dt = document.createElement('dt');
        dt.textContent = row[0];
        var dd = document.createElement('dd');
        dd.textContent = row[1];
        div.appendChild(dt);
        div.appendChild(dd);
        summary.appendChild(div);
      });

      var body = [
        'Reservation brief ' + ref,
        '',
        'Name: ' + rows[0][1],
        'Email: ' + rows[1][1],
        'Date: ' + dateText,
        'Circuit: ' + p.label,
        'Guests: ' + p.guests,
        'Arrival: ' + rows[5][1],
        'Warmth: ' + rows[6][1],
        'Estimate: NOK ' + p.total.toLocaleString('en-GB'),
        '',
        'Notes: ' + ($('#notes').value.trim() || 'None'),
        '',
        'Sent from the Solis Thermal reservation page.'
      ].join('\n');
      if (mail) {
        mail.setAttribute('href', 'mailto:post@solis.studio?subject=' + encodeURIComponent('Reservation brief ' + ref) + '&body=' + encodeURIComponent(body));
      }

      form.hidden = true;
      sent.hidden = false;
      var heading = $('#sent-title');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus();
      }
    });

    var again = $('[data-again]');
    if (again) {
      again.addEventListener('click', function () {
        form.reset();
        clearAll();
        if (dateInput) {
          dateInput.min = isoDay(today);
          dateInput.max = isoDay(maxDate);
        }
        if (noteCount) noteCount.textContent = '0';
        updateEstimate();
        sent.hidden = true;
        form.hidden = false;
        var name = $('#name');
        if (name) name.focus();
      });
    }

    var params = new URLSearchParams(window.location.search);
    var wanted = params.get('circuit');
    if (wanted && CIRCUITS[wanted]) {
      circuit.value = wanted;
    }
    updateEstimate();
    if (params.get('circuit')) {
      var briefTop = document.getElementById('brief');
      if (briefTop) briefTop.scrollIntoView({ block: 'start' });
    }
  }

  /* ---------- boot ---------- */

  paintDotMeters();
  setYear();
  initDrawer();
  initTelemetry();
  initScale();
  initRamp();
  initCircuits();
  initExplorer();
  initMaterials();
  initAccordion();
  initVisit();

  window.__solisReady = true;
})();

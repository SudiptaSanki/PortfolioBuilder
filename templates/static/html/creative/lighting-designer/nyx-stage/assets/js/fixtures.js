/* Nyx Stage — fixture stockroom: filters, paging, skeleton, sheet */
(function () {
  'use strict';

  var FIXTURES = [
    {
      id: 'nx-beam-480', name: 'NX Beam 480', type: 'Beam', code: 'NX-480',
      watt: 480, throwM: 45, lumens: 42000, angle: '0.8° – 6°', weight: 23.5,
      dmx: 19, ip: 'IP20', lamp: '480 W LED', stock: 12, rate: 180,
      desc: 'The workhorse of the FOH truss. A hard-edged 0.8° pencil at full narrow, wide enough at 6° to cover a drum riser from 45 m. Irirs, frost and a rotating gobo wheel; no colour wheel, it mixes CMY.',
      tags: ['FOH', 'Arena', 'Beam']
    },
    {
      id: 'nx-beam-380', name: 'NX Beam 380', type: 'Beam', code: 'NX-380',
      watt: 380, throwM: 38, lumens: 31000, angle: '1.2° – 7°', weight: 21,
      dmx: 19, ip: 'IP20', lamp: '380 W LED', stock: 16, rate: 150,
      desc: 'Same optical train as the 480 with a smaller engine. The one we send to rooms with a 9 m trim where the 480 would blow the haze out of the air.',
      tags: ['Club', 'Theatre', 'Beam']
    },
    {
      id: 'nx-beam-220', name: 'NX Beam 220', type: 'Beam', code: 'NX-220',
      watt: 220, throwM: 28, lumens: 18500, angle: '1.5° – 9°', weight: 15.5,
      dmx: 16, ip: 'IP20', lamp: '220 W LED', stock: 8, rate: 110,
      desc: 'A small beam for low ceilings and side ladders. Fast enough for a 1/16 chase, quiet enough for a spoken-word set.',
      tags: ['Club', 'Low trim', 'Beam']
    },
    {
      id: 'mini-beam-150', name: 'Nyx Mini Beam 150', type: 'Beam', code: 'NX-M150',
      watt: 150, throwM: 20, lumens: 14000, angle: '2° – 12°', weight: 9.8,
      dmx: 14, ip: 'IP20', lamp: '150 W LED', stock: 24, rate: 75,
      desc: 'Ten kilos with a clamp, so one person can hang a bar of six. Used for mirror-ball kicks and side fills where a full beam would read as a wall.',
      tags: ['Bar', 'Mirror ball', 'Beam']
    },
    {
      id: 'halo-spot-700', name: 'Halo Spot 700', type: 'Spot', code: 'HS-700',
      watt: 700, throwM: 52, lumens: 46000, angle: '6° – 42°', weight: 32,
      dmx: 32, ip: 'IP20', lamp: '700 W LED', stock: 10, rate: 210,
      desc: 'Profile-quality optics in a moving head: four framing shutters, two gobo wheels, animation wheel. The fixture we use when the look needs a shape rather than a shaft.',
      tags: ['Profile', 'Framing', 'Spot']
    },
    {
      id: 'halo-spot-550', name: 'Halo Spot 550', type: 'Spot', code: 'HS-550',
      watt: 550, throwM: 44, lumens: 38500, angle: '5° – 38°', weight: 28,
      dmx: 32, ip: 'IP20', lamp: '550 W LED', stock: 14, rate: 180,
      desc: 'The 700 with a shorter throw and a lighter yoke. Framing shutters still there, gobo set trimmed to six patterns that actually get used.',
      tags: ['Profile', 'Touring', 'Spot']
    },
    {
      id: 'split-framing-600', name: 'Split Framing 600', type: 'Spot', code: 'SF-600',
      watt: 600, throwM: 60, lumens: 44000, angle: '7° – 48°', weight: 30,
      dmx: 34, ip: 'IP20', lamp: '600 W LED', stock: 6, rate: 195,
      desc: 'Long-throw framing for balconies and side hangs. Shutter blades cut clean at 60 m, which is the only reason it stays in the van.',
      tags: ['Long throw', 'Balcony', 'Spot']
    },
    {
      id: 'vega-wash-19', name: 'Vega Wash 19', type: 'Wash', code: 'VW-19',
      watt: 420, throwM: 22, lumens: 26000, angle: '12° – 62°', weight: 19,
      dmx: 24, ip: 'IP20', lamp: '420 W LED', stock: 20, rate: 120,
      desc: 'Nineteen cells, zoom to 62°, and a diffusion filter that makes a back wall look like a cyclorama. Our default wash for clubs.',
      tags: ['Back wall', 'Club', 'Wash']
    },
    {
      id: 'vega-wash-37', name: 'Vega Wash 37', type: 'Wash', code: 'VW-37',
      watt: 650, throwM: 18, lumens: 33000, angle: '8° – 55°', weight: 26,
      dmx: 24, ip: 'IP20', lamp: '650 W LED', stock: 8, rate: 160,
      desc: 'Thirty-seven cells in a wide face. Even coverage to the edges of a 20 m stage with no hot centre, which is what a camera wants.',
      tags: ['Broadcast', 'Wide', 'Wash']
    },
    {
      id: 'strata-batten-16', name: 'Strata Batten 16', type: 'Wash', code: 'SB-16',
      watt: 300, throwM: 9, lumens: 18000, angle: '90° fixed', weight: 12,
      dmx: 16, ip: 'IP20', lamp: '300 W LED', stock: 18, rate: 65,
      desc: 'A one-metre batten for footlights, riser edges and under-balcony strips. Pixel-mappable in groups of four, which is enough for a chase.',
      tags: ['Footlight', 'Riser', 'Wash']
    },
    {
      id: 'aperture-wash-12', name: 'Aperture Wash 12', type: 'Wash', code: 'AW-12',
      watt: 280, throwM: 16, lumens: 21000, angle: '14° – 68°', weight: 14,
      dmx: 18, ip: 'IP65', lamp: '280 W LED', stock: 12, rate: 90,
      desc: 'The IP65 one. Flies outside the tent, sits in rain on a festival delay, and still zooms. We keep twelve for exactly that.',
      tags: ['Outdoor', 'Festival', 'Wash']
    },
    {
      id: 'prism-hybrid-620', name: 'Prism Hybrid 620', type: 'Hybrid', code: 'PH-620',
      watt: 620, throwM: 48, lumens: 40000, angle: '1° – 46°', weight: 29,
      dmx: 30, ip: 'IP20', lamp: '620 W LED', stock: 16, rate: 230,
      desc: 'Beam at one end, spot at the other, and a useful wash in between. One fixture covers three cues in the plot, which is how we keep truck space down.',
      tags: ['Hybrid', 'Touring', 'Beam + spot']
    },
    {
      id: 'prism-hybrid-450', name: 'Prism Hybrid 450', type: 'Hybrid', code: 'PH-450',
      watt: 450, throwM: 40, lumens: 34000, angle: '1° – 42°', weight: 25,
      dmx: 30, ip: 'IP20', lamp: '450 W LED', stock: 10, rate: 190,
      desc: 'The 620 in a lighter body for mid-size rooms. Same gobo set, same 1° pencil, 4 kg less on the truss.',
      tags: ['Hybrid', 'Mid-size', 'Spot']
    },
    {
      id: 'vector-laser-3w', name: 'Vector Laser 3W', type: 'Laser', code: 'VL-3',
      watt: 90, throwM: 120, lumens: 12000, angle: '0.5°', weight: 8,
      dmx: 22, ip: 'IP54', lamp: '3 W diode', stock: 4, rate: 260,
      desc: 'Full-colour 3 W for beams over the audience. Comes with a variance pack, a safety case and our own risk assessment template — we do not hand it over without an operator.',
      tags: ['Laser', 'Overhead', 'Licensed']
    },
    {
      id: 'vector-laser-8w', name: 'Vector Laser 8W', type: 'Laser', code: 'VL-8',
      watt: 220, throwM: 180, lumens: 28000, angle: '0.4°', weight: 11,
      dmx: 26, ip: 'IP54', lamp: '8 W diode', stock: 2, rate: 420,
      desc: 'Festival-scale laser with a 180 m usable throw. Only leaves the studio with two operators and a pre-show scan test on site.',
      tags: ['Laser', 'Festival', 'Licensed']
    },
    {
      id: 'lumen-blinder-4', name: 'Lumen Blinder 4', type: 'Special', code: 'LB-4',
      watt: 1200, throwM: 12, lumens: 96000, angle: '60°', weight: 34,
      dmx: 8, ip: 'IP20', lamp: '4 × 300 W', stock: 6, rate: 140,
      desc: 'Four cells facing the audience, for the hit on the downbeat and nothing else. Draws 32 A on its own; we send a distro with it.',
      tags: ['Blinder', 'Downbeat', 'Special']
    },
    {
      id: 'cinder-strobe-8', name: 'Cinder Strobe 8', type: 'Special', code: 'CS-8',
      watt: 800, throwM: 30, lumens: 55000, angle: '70°', weight: 22,
      dmx: 6, ip: 'IP20', lamp: '8 × 100 W', stock: 10, rate: 130,
      desc: 'Eight tubes, adjustable rate, and a proper shutter for the slow strobe. The only fixture on our shelves that can make a room feel like it has no walls.',
      tags: ['Strobe', 'Impact', 'Special']
    },
    {
      id: 'haze-column-4', name: 'Haze Column 4', type: 'Special', code: 'HC-4',
      watt: 240, throwM: 24, lumens: 0, angle: '—', weight: 18,
      dmx: 4, ip: 'IP20', lamp: 'Glycol heater', stock: 9, rate: 95,
      desc: 'A hazer with a directional column and a settling chamber, so it does not spit droplets onto the front row. Density is set in percent, not by eye.',
      tags: ['Haze', 'Atmos', 'Special']
    }
  ];

  var state = { type: 'all', watt: 0, throwM: 0, page: 1, per: 6 };
  var loading = false;
  var loadTimer = null;

  var grid = document.querySelector('[data-grid]');
  var countOut = document.querySelector('[data-count]');
  var rangeOut = document.querySelector('[data-range-label]');
  var empty = document.querySelector('[data-empty]');
  var pager = document.querySelector('[data-pager]');
  var pagerCount = document.querySelector('[data-pager-count]');
  var prevBtn = document.querySelector('[data-page-prev]');
  var nextBtn = document.querySelector('[data-page-next]');
  var pageNums = Array.prototype.slice.call(document.querySelectorAll('[data-page]'));

  function filtered() {
    return FIXTURES.filter(function (f) {
      if (state.type !== 'all' && f.type !== state.type) return false;
      if (f.watt < state.watt) return false;
      if (f.throwM < state.throwM) return false;
      return true;
    });
  }

  function cardMarkup(f, i) {
    var reach = Math.round(Math.min(100, (f.throwM / 120) * 100));
    return '' +
      '<article class="fx-card" data-type="' + f.type + '" data-id="' + f.id + '" style="--i:' + i + '">' +
        '<div class="fx-art fx-art--v' + (i % 3) + '">' +
          '<span class="fx-art-label">' + f.code + '</span>' +
          '<div class="fx-truss"></div>' +
          '<div class="fx-beam fx-beam--l"></div>' +
          '<div class="fx-beam fx-beam--c"></div>' +
          '<div class="fx-beam fx-beam--r"></div>' +
          '<div class="fx-lens"></div>' +
          '<div class="halftone"></div>' +
          '<span class="fx-art-type">' + f.type + '</span>' +
        '</div>' +
        '<div class="fx-body">' +
          '<div class="fx-top"><h3 class="fx-name">' + f.name + '</h3><span class="fx-rate">€' + f.rate + ' / day</span></div>' +
          '<div class="fx-stats">' +
            '<span><b>' + f.watt + ' W</b></span>' +
            '<span><b>' + f.throwM + ' m</b> throw</span>' +
            (f.lumens ? '<span><b>' + f.lumens.toLocaleString('en-GB') + ' lm</b></span>' : '<span><b>Haze</b></span>') +
          '</div>' +
          '<div class="fx-bar"><i style="width:' + reach + '%"></i></div>' +
          '<span class="fx-open">Open spec sheet' +
            '<svg class="arw" width="14" height="9" viewBox="0 0 14 9" aria-hidden="true"><path d="M0 4.5h11M7.8 1l3.6 3.5L7.8 8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>' +
          '</span>' +
        '</div>' +
        '<button class="fx-hit" type="button" data-open="' + f.id + '" aria-label="Open the ' + f.name + ' spec sheet"></button>' +
      '</article>';
  }

  function skeletonMarkup() {
    var out = '';
    for (var i = 0; i < state.per; i++) {
      out += '<div class="sk-card" aria-hidden="true"><div class="sk-art"></div>' +
        '<div class="sk-body"><div class="sk-line sk-line--md"></div><div class="sk-line sk-line--sm"></div><div class="sk-line sk-line--lg"></div></div></div>';
    }
    return out;
  }

  function render() {
    var list = filtered();
    var pages = Math.max(1, Math.ceil(list.length / state.per));
    if (state.page > pages) state.page = pages;

    var start = (state.page - 1) * state.per;
    var shown = list.slice(start, start + state.per);

    grid.innerHTML = shown.map(cardMarkup).join('');

    if (countOut) countOut.textContent = list.length + (list.length === 1 ? ' fixture' : ' fixtures');
    if (rangeOut) {
      rangeOut.textContent = list.length
        ? 'Showing ' + (start + 1) + '–' + (start + shown.length) + ' of ' + list.length
        : 'No matches';
    }
    if (empty) {
      var none = list.length === 0 && !loading;
      empty.hidden = !none;
      grid.style.display = none ? 'none' : '';
    }
    if (pager) pager.hidden = list.length === 0;
    if (pagerCount) pagerCount.textContent = String(state.page).padStart(2, '0') + ' / ' + String(pages).padStart(2, '0');
    pageNums.forEach(function (btn, i) {
      var n = i + 1;
      btn.hidden = n > pages;
      btn.disabled = n > pages;
      btn.setAttribute('data-on', n === state.page ? 'true' : 'false');
      if (n === state.page) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    if (prevBtn) prevBtn.disabled = state.page <= 1;
    if (nextBtn) nextBtn.disabled = state.page >= pages;
    if (loading) {
      grid.innerHTML = skeletonMarkup();
      empty.hidden = true;
      grid.style.display = '';
    }
  }

  function reload(withSkeleton) {
    if (loadTimer) window.clearTimeout(loadTimer);
    if (withSkeleton) {
      loading = true;
      grid.innerHTML = skeletonMarkup();
      if (empty) empty.hidden = true;
      grid.style.display = '';
      loadTimer = window.setTimeout(function () {
        loading = false;
        render();
      }, 420);
    } else {
      loading = false;
      render();
    }
  }

  /* type chips */
  document.querySelectorAll('[data-type]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.type = chip.getAttribute('data-type');
      state.page = 1;
      document.querySelectorAll('[data-type]').forEach(function (c) {
        c.setAttribute('data-on', c === chip ? 'true' : 'false');
      });
      reload(true);
    });
  });

  /* sliders */
  var wattRange = document.querySelector('[data-watt]');
  var throwRange = document.querySelector('[data-throw]');
  var wattOut = document.querySelector('[data-watt-out]');
  var throwOut = document.querySelector('[data-throw-out]');
  var debounce = null;

  function sliderFilter() {
    if (debounce) window.clearTimeout(debounce);
    debounce = window.setTimeout(function () { reload(true); }, 140);
  }

  if (wattRange) {
    wattRange.addEventListener('input', function () {
      state.watt = Number(wattRange.value);
      state.page = 1;
      if (wattOut) wattOut.textContent = state.watt ? state.watt + ' W +' : '0 W +';
      sliderFilter();
    });
  }
  if (throwRange) {
    throwRange.addEventListener('input', function () {
      state.throwM = Number(throwRange.value);
      state.page = 1;
      if (throwOut) throwOut.textContent = state.throwM ? state.throwM + ' m +' : '0 m +';
      sliderFilter();
    });
  }

  /* reset */
  document.querySelectorAll('[data-reset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state = { type: 'all', watt: 0, throwM: 0, page: 1, per: 6 };
      if (wattRange) wattRange.value = '0';
      if (throwRange) throwRange.value = '0';
      if (wattOut) wattOut.textContent = '0 W +';
      if (throwOut) throwOut.textContent = '0 m +';
      document.querySelectorAll('[data-type]').forEach(function (c) {
        c.setAttribute('data-on', c.getAttribute('data-type') === 'all' ? 'true' : 'false');
      });
      reload(true);
    });
  });

  /* paging */
  if (prevBtn) prevBtn.addEventListener('click', function () { if (state.page > 1) { state.page--; render(); scrollTop(); } });
  if (nextBtn) nextBtn.addEventListener('click', function () { state.page++; render(); scrollTop(); });
  pageNums.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.disabled) return;
      state.page = Number(btn.getAttribute('data-page'));
      render();
      scrollTop();
    });
  });
  function scrollTop() {
    var top = document.querySelector('.filter-bar').getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  /* ---------- spec sheet ---------- */
  var overlay = document.getElementById('sheetOverlay');
  var sheet = overlay ? overlay.querySelector('.sheet') : null;
  var lastFocus = null;

  function openSheet(id) {
    var f = FIXTURES.filter(function (x) { return x.id === id; })[0];
    if (!f || !overlay) return;
    lastFocus = document.activeElement;

    overlay.querySelector('[data-sheet-kicker]').textContent = f.type + ' · ' + f.code;
    overlay.querySelector('[data-sheet-title]').textContent = f.name;
    overlay.querySelector('[data-sheet-desc]').textContent = f.desc;
    overlay.querySelector('[data-sheet-price]').textContent = '€' + f.rate;
    overlay.querySelector('[data-sheet-stock]').textContent = f.stock + ' in stock · Berlin';

    var rows = [
      ['Type', f.type],
      ['Per fixture', '€' + f.rate + ' / show day'],
      ['Wattage', f.watt + ' W'],
      ['Throw', 'up to ' + f.throwM + ' m'],
      ['Output', f.lumens ? f.lumens.toLocaleString('en-GB') + ' lm' : '— (atmospheric)'],
      ['Beam angle', f.angle],
      ['DMX channels', String(f.dmx)],
      ['Weight', f.weight.toFixed(1) + ' kg'],
      ['Lamp / engine', f.lamp],
      ['Rating', f.ip],
      ['Available', f.stock + ' units']
    ];
    overlay.querySelector('[data-sheet-specs]').innerHTML = rows.map(function (r) {
      return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td></tr>';
    }).join('');

    overlay.querySelector('[data-sheet-tags]').innerHTML = f.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('');
    overlay.querySelector('[data-sheet-book]').setAttribute('href', 'book.html');

    overlay.setAttribute('data-open', 'true');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('sheet-open');
    if (sheet) sheet.focus();
  }

  function closeSheet() {
    if (!overlay) return;
    overlay.setAttribute('data-open', 'false');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('sheet-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (grid) {
    grid.addEventListener('click', function (e) {
      var hit = e.target.closest('[data-open]');
      if (hit) openSheet(hit.getAttribute('data-open'));
    });
  }
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeSheet();
    });
    var closeBtn = overlay.querySelector('[data-sheet-close]');
    if (closeBtn) closeBtn.addEventListener('click', closeSheet);
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay && overlay.getAttribute('data-open') === 'true') closeSheet();
  });

  render();
})();

/* Brume Alpine: run book filtering, telemetry, pagination */
(function () {
  'use strict';

  var RUNS = [
    {
      name: 'Mésanges', diff: 'blue', top: 1980, base: 1640, length: 2.1, snow: 45, groom: '06:10',
      avalanche: 'Low', lift: 'Fil Neige, then Brume I', aspect: 'North-west', exposure: 'Sheltered by larch',
      note: 'The village nursery run. Wide at the top, narrows between the chalets, and holds snow late because the larches shade it.'
    },
    {
      name: 'Bois du Chamois', diff: 'blue', top: 2180, base: 1720, length: 2.9, snow: 52, groom: '05:50',
      avalanche: 'Low', lift: 'Brume I to the mid-station', aspect: 'North-west', exposure: 'Open with benches',
      note: 'Long, rolling blue with two shelves. Good in flat light; the middle section is often the best-groomed snow on the mountain.'
    },
    {
      name: 'Pas du Renard', diff: 'red', top: 2120, base: 1780, length: 2.4, snow: 58, groom: '06:40',
      avalanche: 'Moderate', lift: 'Brume I', aspect: 'North', exposure: 'Open under the cable',
      note: 'Steep first pitch under the cable, then a rhythm of three turns and a traverse. Patrol lowers the rope here first after snow.'
    },
    {
      name: 'Crête du Corbeau', diff: 'red', top: 2858, base: 2120, length: 3.4, snow: 74, groom: '07:05',
      avalanche: 'Moderate', lift: 'Téléphérique du Sommet', aspect: 'All aspects', exposure: 'Ridge, wind-packed',
      note: 'The ridge traverse from the summit platform. Wind-packed at the top, soft in the last third; avoid the cornice edge after a south wind.'
    },
    {
      name: "L'Aiguille Noire", diff: 'black', top: 2858, base: 2240, length: 2.6, snow: 82, groom: '07:20',
      avalanche: 'High', lift: 'Téléphérique du Sommet', aspect: 'North-east', exposure: 'Steep face, two chokes',
      note: 'The steep face under the summit car. Two chokes, both about 38 degrees, and a runout that ends in the couloir apron.'
    },
    {
      name: 'Combe du Loup', diff: 'black', top: 2640, base: 2060, length: 3.1, snow: 91, groom: '06:55',
      avalanche: 'High', lift: 'Téléphérique du Sommet', aspect: 'North', exposure: 'Deep bowl',
      note: 'Deep north bowl. Entry is a 20 metre traverse from the summit; the lower fan is where the snow piles up.'
    },
    {
      name: 'Sous-Bois', diff: 'red', top: 2060, base: 1700, length: 1.9, snow: 61, groom: '08:10',
      avalanche: 'Low', lift: 'Brume I', aspect: 'North-west', exposure: 'Spruce forest',
      note: 'Tree run through old spruce. Tight at the entry gate, opens into a glade, and rejoins Bois du Chamois above the lodge.'
    },
    {
      name: 'Le Mur', diff: 'black', top: 2420, base: 2180, length: 0.9, snow: 88, groom: '07:40',
      avalanche: 'Moderate', lift: 'Summit cable, then traverse', aspect: 'North', exposure: 'Short wall, icy base',
      note: 'A short, sharp wall off the Belvédère ridge. Ten turns and you are back on the red; the surface is often icy in the morning.'
    },
    {
      name: 'Grand Vallon', diff: 'itin', top: 2858, base: 1640, length: 6.2, snow: 118, groom: 'Not groomed',
      avalanche: 'Considerable', lift: 'Téléphérique du Sommet', aspect: 'North-west', exposure: 'High alpine, guide advised',
      note: 'The long way down. Marked with poles but never groomed; a guide is required before January and after 15 March.'
    },
    {
      name: 'Fil Neige', diff: 'blue', top: 1720, base: 1640, length: 0.7, snow: 38, groom: '08:00',
      avalanche: 'Low', lift: 'Fil Neige surface lift', aspect: 'Sheltered', exposure: 'Village edge',
      note: 'The beginner slope beside the village. 80 metres of vertical and a surface lift that runs at walking pace.'
    },
    {
      name: 'Crête Sud', diff: 'red', top: 2520, base: 2060, length: 2.2, snow: 68, groom: '06:30',
      avalanche: 'Moderate', lift: 'Téléphérique du Sommet', aspect: 'South', exposure: 'Sun-facing shoulder',
      note: 'Sun-facing shoulder. Firm and fast before 10:00, heavy by noon; the exit traverse catches the wind.'
    },
    {
      name: 'Combe des Mésanges', diff: 'blue', top: 2340, base: 1980, length: 3.0, snow: 57, groom: '06:20',
      avalanche: 'Low', lift: 'Brume I, then summit cable', aspect: 'East', exposure: 'Wide bowl',
      note: 'A wide, forgiving bowl on the east side. Best in the afternoon when the light comes over the col.'
    }
  ];

  var LABEL = { blue: 'Blue', red: 'Red', black: 'Black', itin: 'Itinéraire' };
  var BAND = { valley: 'Valley', mid: 'Mid', high: 'High' };
  var PAGE_SIZE = 4;
  var state = { diff: 'all', band: 'all', drop: 0, length: 0, page: 1 };
  var grid = document.querySelector('[data-runs]');
  var pagerInfo = document.querySelector('[data-pager-info]');
  var pagerBtns = document.querySelector('[data-pager-btns]');
  var countEl = document.querySelector('[data-count]');
  var summaryEl = document.querySelector('[data-active-summary]');
  var dialog = document.querySelector('[data-run-dialog]');
  var renderTimer = null;
  var lastTrigger = null;

  function bandOf(run) {
    if (run.top < 1950) return 'valley';
    if (run.top < 2300) return 'mid';
    return 'high';
  }
  function gradient(run) {
    return Math.round((run.top - run.base) / (run.length * 1000) * 100);
  }
  function seeded(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function trailPath(i) {
    var r = seeded(i * 13 + 5);
    var x = 16 + r() * 26;
    var y = 20 + r() * 26;
    var d = 'M' + x.toFixed(1) + ' ' + y.toFixed(1);
    for (var s = 0; s < 4; s++) {
      var nx = x + 44 + r() * 22;
      var ny = 22 + r() * 92;
      var cx = (x + nx) / 2 + (r() - 0.5) * 34;
      var cy = (y + ny) / 2 + (r() - 0.5) * 58;
      d += ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + nx.toFixed(1) + ' ' + ny.toFixed(1);
      x = nx; y = ny;
    }
    return d;
  }

  function contours(i) {
    var r = seeded(i * 7 + 2);
    var out = '';
    for (var c = 0; c < 4; c++) {
      var y0 = 20 + c * 26 + r() * 12;
      out += '<path class="contour" d="M-10 ' + y0.toFixed(1) + ' Q 70 ' + (y0 - 14 - r() * 10).toFixed(1) +
        ' 150 ' + (y0 + 6).toFixed(1) + ' T 320 ' + (y0 - 8).toFixed(1) + '"/>';
    }
    return out;
  }

  function filtered() {
    return RUNS.map(function (r, i) { return { run: r, index: i, band: bandOf(r), grad: gradient(r) }; })
      .filter(function (it) {
        if (state.diff !== 'all' && it.run.diff !== state.diff) return false;
        if (state.band !== 'all' && it.band !== state.band) return false;
        if (it.run.top - it.run.base < state.drop) return false;
        if (it.run.length < state.length) return false;
        return true;
      });
  }

  function chipState() {
    document.querySelectorAll('[data-diff]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-diff') === state.diff ? 'true' : 'false');
    });
    document.querySelectorAll('[data-band]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-band') === state.band ? 'true' : 'false');
    });
    var dropOut = document.querySelector('[data-drop-out]');
    var lenOut = document.querySelector('[data-length-out]');
    if (dropOut) dropOut.textContent = state.drop ? state.drop + ' m +' : 'Any';
    if (lenOut) lenOut.textContent = state.length ? state.length.toFixed(1) + ' km +' : 'Any';
    document.querySelector('[data-diff-label]').textContent = state.diff === 'all' ? 'All' : LABEL[state.diff];
    document.querySelector('[data-band-label]').textContent = state.band === 'all' ? 'All heights' : BAND[state.band];

    document.querySelectorAll('input[type="range"]').forEach(function (input) {
      var max = Number(input.max) || 1;
      var value = Number(input.value) || 0;
      input.style.setProperty('--fill', Math.round(value / max * 100) + '%');
    });
  }

  function skeleton() {
    grid.setAttribute('aria-busy', 'true');
    grid.innerHTML = '';
    for (var i = 0; i < 4; i++) {
      var card = document.createElement('div');
      card.className = 'run-card sk';
      card.innerHTML =
        '<div class="sk-body">' +
          '<div class="sk-block" style="height:10px;width:42%"></div>' +
          '<div class="sk-block" style="height:24px;width:68%"></div>' +
          '<div class="sk-block" style="height:10px;width:88%"></div>' +
          '<div class="sk-block" style="height:10px;width:54%;margin-top:12px"></div>' +
        '</div>' +
        '<div class="sk-plate"></div>';
      grid.appendChild(card);
    }
  }

  function emptyState() {
    var hint = 'No run in the book matches that combination. Lower the drop or widen the elevation band.';
    if (state.band === 'valley' && (state.diff === 'black' || state.diff === 'itin')) {
      hint = 'Black and itinerary lines start above 2,300 m. Move the elevation band to High, or clear the difficulty filter.';
    } else if (state.drop >= 600) {
      hint = 'Only the summit lines drop more than 600 m. Lower the vertical drop, or choose High elevation.';
    }
    grid.innerHTML =
      '<div class="empty">' +
        '<svg viewBox="0 0 54 54" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">' +
          '<path d="M4 44 20 14l9 16 5-8 12 22z" stroke-linejoin="round"/>' +
          '<path d="M8 47h38" stroke-linecap="round"/>' +
          '<path d="M27 20v9" stroke-linecap="round"/><circle cx="27" cy="34" r="1.4" fill="currentColor" stroke="none"/>' +
        '</svg>' +
        '<h3>Nothing on the board with those filters</h3>' +
        '<p>' + hint + '</p>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-empty-reset>Clear all filters</button>' +
      '</div>';
    var btn = grid.querySelector('[data-empty-reset]');
    if (btn) btn.addEventListener('click', reset);
    if (countEl) countEl.textContent = '0';
    if (summaryEl) summaryEl.textContent = 'No runs match';
    pagerInfo.textContent = 'Showing 0 of 12';
    pagerBtns.innerHTML = '';
    grid.removeAttribute('aria-busy');
  }

  function card(it) {
    var run = it.run;
    var band = BAND[it.band];
    var el = document.createElement('article');
    el.className = 'run-card';
    el.innerHTML =
      '<div class="run-body">' +
        '<div class="run-top"><span class="run-no">Run ' + String(it.index + 1).padStart(2, '0') + ' · ' + band + '</span>' +
        '<span class="tag tag--' + (run.diff === 'itin' ? 'itin' : run.diff) + '">' + LABEL[run.diff] + '</span></div>' +
        '<h3>' + run.name + '</h3>' +
        '<p class="run-sub">' + run.top.toLocaleString('en-US') + ' to ' + run.base.toLocaleString('en-US') + ' m · ' + run.aspect + '</p>' +
        '<div class="run-stats">' +
          '<div><span>Drop</span><b>' + (run.top - run.base).toLocaleString('en-US') + ' m</b></div>' +
          '<div><span>Length</span><b>' + run.length.toFixed(1) + ' km</b></div>' +
          '<div><span>Average</span><b>' + it.grad + '%</b></div>' +
        '</div>' +
      '</div>' +
      '<div class="run-plate" aria-hidden="true">' +
        '<svg class="plate-map" viewBox="0 0 300 136" preserveAspectRatio="none">' +
          contours(it.index) +
          '<path class="lift-line" d="M-4 30 Q 90 18 160 52 T 306 40"/>' +
          '<path class="trail" d="' + trailPath(it.index) + '"/>' +
        '</svg>' +
        '<div class="halftone"></div>' +
        '<span class="plate-tag">' + run.length.toFixed(1) + ' km · ' + it.grad + '%</span>' +
      '</div>' +
      '<button class="run-hit" type="button" data-open-run="' + it.index + '" aria-label="Open telemetry for ' + run.name + '"></button>';
    return el;
  }

  function renderCards(list) {
    grid.innerHTML = '';
    list.forEach(function (it) { grid.appendChild(card(it)); });
    grid.removeAttribute('aria-busy');
  }

  function updateMeta(list) {
    if (countEl) countEl.textContent = String(list.length);
    var parts = [];
    parts.push(state.diff === 'all' ? 'All difficulties' : LABEL[state.diff]);
    parts.push(state.band === 'all' ? 'all heights' : BAND[state.band] + ' elevation');
    if (state.drop) parts.push(state.drop + ' m drop +');
    if (state.length) parts.push(state.length.toFixed(1) + ' km +');
    if (summaryEl) summaryEl.textContent = parts.join(' · ');
  }

  function renderPager(total) {
    var maxPage = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > maxPage) state.page = maxPage;
    pagerBtns.innerHTML = '';
    var start = (state.page - 1) * PAGE_SIZE;
    var end = Math.min(total, start + PAGE_SIZE);
    pagerInfo.textContent = total ? 'Showing ' + (start + 1) + ' to ' + end + ' of ' + total : 'Showing 0 of 12';

    var prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'pager-btn';
    prev.setAttribute('aria-label', 'Previous page');
    prev.innerHTML = '<svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true"><path d="M12 5H1M5 1 1 5l4 4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
    prev.disabled = state.page === 1;
    prev.addEventListener('click', function () {
      if (state.page > 1) { state.page -= 1; render(); }
    });
    pagerBtns.appendChild(prev);

    for (var p = 1; p <= maxPage; p++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pager-btn';
      b.textContent = String(p).padStart(2, '0');
      if (p === state.page) b.setAttribute('aria-current', 'page');
      (function (page) {
        b.addEventListener('click', function () {
          if (state.page !== page) { state.page = page; render(); }
        });
      })(p);
      pagerBtns.appendChild(b);
    }

    var next = document.createElement('button');
    next.type = 'button';
    next.className = 'pager-btn';
    next.setAttribute('aria-label', 'Next page');
    next.innerHTML = '<svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true"><path d="M1 5h11M8 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
    next.disabled = state.page === maxPage;
    next.addEventListener('click', function () {
      if (state.page < maxPage) { state.page += 1; render(); }
    });
    pagerBtns.appendChild(next);
  }

  function render(withSkeleton) {
    var list = filtered();
    updateMeta(list);
    chipState();

    window.clearTimeout(renderTimer);
    if (withSkeleton !== false) {
      skeleton();
      renderTimer = window.setTimeout(function () {
        if (!list.length) { emptyState(); return; }
        renderPager(list.length);
        var start = (state.page - 1) * PAGE_SIZE;
        renderCards(list.slice(start, start + PAGE_SIZE));
      }, 430);
    } else {
      if (!list.length) { emptyState(); return; }
      renderPager(list.length);
      var start = (state.page - 1) * PAGE_SIZE;
      renderCards(list.slice(start, start + PAGE_SIZE));
    }
  }

  function reset() {
    state.diff = 'all'; state.band = 'all'; state.drop = 0; state.length = 0; state.page = 1;
    document.querySelector('[data-drop]').value = '0';
    document.querySelector('[data-length]').value = '0';
    render();
  }

  /* chips */
  document.querySelectorAll('[data-diff]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.diff = btn.getAttribute('data-diff');
      state.page = 1;
      render();
    });
  });
  document.querySelectorAll('[data-band]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.band = btn.getAttribute('data-band');
      state.page = 1;
      render();
    });
  });
  document.querySelector('[data-reset]').addEventListener('click', reset);

  /* sliders */
  var drop = document.querySelector('[data-drop]');
  var length = document.querySelector('[data-length]');
  function onSlide(input, key) {
    input.addEventListener('input', function () {
      state[key] = Number(input.value);
      state.page = 1;
      chipState();
      window.clearTimeout(input._t);
      input._t = window.setTimeout(function () { render(); }, 220);
    });
  }
  onSlide(drop, 'drop');
  onSlide(length, 'length');

  /* card open */
  grid.addEventListener('click', function (e) {
    var hit = e.target.closest('[data-open-run]');
    if (!hit) return;
    openRun(Number(hit.getAttribute('data-open-run')));
  });

  function openRun(index) {
    var run = RUNS[index];
    var it = { run: run, index: index, band: bandOf(run), grad: gradient(run) };
    var no = document.querySelector('[data-dlg-no]');
    var title = document.querySelector('[data-dlg-title]');
    var sub = document.querySelector('[data-dlg-sub]');
    var body = document.querySelector('[data-dlg-body]');
    no.textContent = 'Run ' + String(index + 1).padStart(2, '0') + ' · ' + LABEL[run.diff] + ' · ' + BAND[it.band] + ' elevation';
    title.textContent = run.name;
    sub.textContent = run.top.toLocaleString('en-US') + ' to ' + run.base.toLocaleString('en-US') + ' m · ' + run.aspect;
    body.innerHTML =
      '<div class="dlg-stats">' +
        '<div class="dlg-stat"><span>Vertical drop</span><b>' + (run.top - run.base).toLocaleString('en-US') + ' m</b></div>' +
        '<div class="dlg-stat"><span>Length</span><b>' + run.length.toFixed(1) + ' km</b></div>' +
        '<div class="dlg-stat"><span>Average gradient</span><b>' + it.grad + '%</b></div>' +
        '<div class="dlg-stat"><span>Snow at top</span><b>' + run.snow + ' cm</b></div>' +
        '<div class="dlg-stat"><span>Last groomed</span><b>' + run.groom + '</b></div>' +
        '<div class="dlg-stat"><span>Avalanche risk</span><b>' + run.avalanche + '</b></div>' +
      '</div>' +
      '<p class="dlg-note">' + run.note + '</p>' +
      '<div class="dlg-rows">' +
        '<div class="dlg-row"><span>Lift access</span><b>' + run.lift + '</b></div>' +
        '<div class="dlg-row"><span>Aspect</span><b>' + run.aspect + '</b></div>' +
        '<div class="dlg-row"><span>Exposure</span><b>' + run.exposure + '</b></div>' +
        '<div class="dlg-row"><span>Marked</span><b>Poles and edge flags</b></div>' +
      '</div>' +
      '<div class="dlg-foot">' +
        '<span class="small">Telemetry written by patrol 2 at 07:30. Conditions change before noon.</span>' +
        '<a class="btn btn--primary btn--sm" href="passes.html">Build a pass</a>' +
      '</div>';

    if (dialog.showModal) {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.classList.add('is-locked');
    lastTrigger = document.activeElement;
  }

  document.querySelector('[data-dlg-close]').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('close', function () {
    document.body.classList.remove('is-locked');
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  });
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) dialog.close();
  });

  chipState();
  render(true);
})();

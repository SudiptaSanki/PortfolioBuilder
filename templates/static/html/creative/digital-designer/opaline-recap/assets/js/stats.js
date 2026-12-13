/* Opaline Recap — stats page
   Heat map, filters, segmented chart, skeleton refresh, empty state. */

(function () {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const fmt = (n) => Math.round(n).toLocaleString('en-GB');

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTH_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const LEADING = window.OpalineYear ? window.OpalineYear.leading : 3;
  const YEAR_START = Date.UTC(2026, 0, 1);
  const DAY = 864e5;
  const days = window.OpalineYear ? window.OpalineYear.days : [];

  const CATS = {
    all: { label: 'All work' },
    client: { label: 'Client' },
    internal: { label: 'Internal' },
    labs: { label: 'Labs' },
    writing: { label: 'Writing' }
  };

  const state = { cat: 'all', metric: 'hours', min: 0, max: 90, seg: 'quarter' };

  function value(day) {
    if (state.metric === 'projects') {
      if (state.cat === 'all') return day.p;
      const hours = day.h[state.cat];
      if (hours <= 0) return 0;
      return Math.max(1, Math.round(day.p * hours / Math.max(1, day.total)));
    }
    if (state.cat === 'all') return day.total;
    return day.h[state.cat];
  }
  const unitShort = () => (state.metric === 'hours' ? 'h' : 'proj');
  const maxSlider = () => (state.metric === 'hours' ? 90 : 6);
  function inRange(v) { return v >= state.min && v <= state.max; }
  function active(day) { const v = value(day); return v > 0 && inRange(v); }

  let levelCache = { key: '', cuts: [1, 2, 3] };

  function cutPoints() {
    const key = state.metric + ':' + state.cat;
    if (levelCache.key === key) return levelCache.cuts;
    const values = days.map(value).filter((v) => v > 0).sort((a, b) => a - b);
    const at = (p) => values.length ? values[Math.min(values.length - 1, Math.floor(values.length * p))] : p;
    const cuts = [at(0.25), at(0.5), at(0.78)];
    levelCache = { key: key, cuts: cuts };
    return cuts;
  }

  function level(v) {
    if (v <= 0) return 0;
    const cuts = cutPoints();
    if (v <= cuts[0]) return 1;
    if (v <= cuts[1]) return 2;
    if (v <= cuts[2]) return 3;
    return 4;
  }

  function fullDate(day) {
    const date = new Date(YEAR_START + day.i * DAY);
    const name = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][date.getUTCDay()];
    return name + ' ' + day.dom + ' ' + MONTH_LONG[day.m] + ' 2026';
  }

  /* ---------------- rail ---------------- */

  const railLive = $('[data-rail-live]');
  const liveHours = $('[data-live-hours]');
  const liveScope = $('[data-live-scope]');
  const liveDays = $('[data-live-days]');
  const liveAvg = $('[data-live-avg]');
  const liveWeek = $('[data-live-week]');
  const liveUnit = $('.rail-unit');

  function currentTotals() {
    let total = 0;
    let count = 0;
    const weeks = new Map();
    days.forEach((d) => {
      const v = value(d);
      if (v > 0 && inRange(v)) {
        total += v;
        count += 1;
        weeks.set(d.week, (weeks.get(d.week) || 0) + v);
      }
    });
    let best = { week: -1, v: 0 };
    weeks.forEach((v, week) => { if (v > best.v) best = { week: week, v: v }; });
    return { total: total, count: count, avg: count ? total / count : 0, best: best };
  }

  function weekStart(week) {
    // week 0 starts Monday 29 December 2025
    const monday = new Date(Date.UTC(2025, 11, 29) + week * 7 * DAY);
    return monday;
  }

  function updateRail(totals) {
    if (!liveHours) return;
    liveHours.textContent = fmt(totals.total);
    if (liveUnit) liveUnit.textContent = state.metric === 'hours' ? 'h' : 'proj';
    if (liveScope) liveScope.textContent = CATS[state.cat].label + ' · ' + state.min + '–' + state.max + ' ' + unitShort();
    if (liveDays) liveDays.textContent = totals.count ? fmt(totals.count) : '0';
    if (liveAvg) liveAvg.textContent = totals.count ? totals.avg.toFixed(1) + (state.metric === 'hours' ? ' h' : ' proj') : '—';
    if (liveWeek) {
      if (totals.count) {
        const d = weekStart(totals.best.week);
        liveWeek.textContent = 'Wk ' + (totals.best.week + 1) + ' · ' + fmt(totals.best.v) + ' ' + unitShort();
      } else {
        liveWeek.textContent = '—';
      }
    }
    if (railLive) {
      railLive.classList.add('is-updating');
      setTimeout(() => railLive.classList.remove('is-updating'), 180);
    }
  }

  /* ---------------- heat map ---------------- */

  const grid = $('[data-heat-grid]');
  const monthsEl = $('[data-heat-months]');
  const readout = $('[data-day-readout]');
  const cells = [];
  let selected = null;

  function buildGrid() {
    if (!grid) return;
    const frag = document.createDocumentFragment();
    const slots = [];
    for (let i = 0; i < LEADING; i++) slots.push(null);
    days.forEach((d) => slots.push(d));
    while (slots.length % 7 !== 0) slots.push(null);

    slots.forEach((day) => {
      if (!day) {
        const blank = document.createElement('span');
        blank.className = 'cell blank';
        frag.appendChild(blank);
        cells.push(null);
        return;
      }
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'cell';
      cell.setAttribute('role', 'gridcell');
      cell.tabIndex = -1;
      cell.setAttribute('data-day', day.i);
      cell.addEventListener('click', () => select(day, false));
      cell.addEventListener('focus', () => select(day, false));
      cell.addEventListener('pointerenter', () => { if (!selected) readDay(day); });
      frag.appendChild(cell);
      cells.push(cell);
    });
    grid.appendChild(frag);

    // month labels
    if (monthsEl) {
      let lastWeek = -2;
      for (let m = 0; m < 12; m++) {
        const first = days.findIndex((d) => d.m === m && d.dom === 1);
        if (first < 0) continue;
        const week = days[first].week;
        if (week === lastWeek) continue;
        lastWeek = week;
        const label = document.createElement('span');
        label.textContent = MONTHS[m];
        label.style.left = (week / 53 * 100).toFixed(2) + '%';
        monthsEl.appendChild(label);
      }
    }

    const firstCell = cells.find((c, i) => c && days[i]);
    if (firstCell) firstCell.tabIndex = 0;
  }

  function readDay(day) {
    if (!readout) return;
    const v = value(day);
    const parts = [];
    if (state.cat === 'all' && state.metric === 'hours') {
      [['client', day.h.client], ['internal', day.h.internal], ['labs', day.h.labs], ['writing', day.h.writing]]
        .filter((p) => p[1] > 0)
        .forEach((p) => parts.push(p[0] + ' ' + fmtValue(p[1])));
    }
    readout.innerHTML = '<b>' + day.dom + ' ' + MONTH_LONG[day.m] + '</b> · ' +
      (v > 0 ? fmtValue(v) + ' ' + (state.metric === 'hours' ? 'h' : 'projects') : 'no entry') +
      (parts.length ? ' · ' + parts.join(' · ') : '') +
      (v > 0 && !inRange(v) ? ' · outside the range' : '');
  }

  function fmtValue(v) {
    return state.metric === 'hours' ? fmt(v) : String(Math.round(v));
  }

  function select(day, focus) {
    selected = day;
    cells.forEach((cell, idx) => {
      if (!cell) return;
      const on = idx === day.i + LEADING;
      cell.classList.toggle('is-selected', on);
      cell.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) cell.tabIndex = 0; else if (cell.tabIndex === 0) cell.tabIndex = -1;
    });
    const cell = cells[day.i + LEADING];
    if (cell && focus) cell.focus();
    readDay(day);
  }

  function paintGrid() {
    days.forEach((day) => {
      const cell = cells[day.i + LEADING];
      if (!cell) return;
      const v = value(day);
      const lv = level(v);
      cell.className = 'cell' + (lv ? ' l' + lv : '') + (v > 0 && !inRange(v) ? ' is-out' : '');
      if (selected && selected.i === day.i) cell.classList.add('is-selected');
      cell.setAttribute('aria-label', fullDate(day) + ', ' + (v > 0 ? fmtValue(v) + ' ' + (state.metric === 'hours' ? 'hours' : 'projects') : 'no entry'));
      cell.setAttribute('aria-selected', selected && selected.i === day.i ? 'true' : 'false');
      cell.title = fullDate(day) + ' · ' + (v > 0 ? fmtValue(v) + ' ' + (state.metric === 'hours' ? 'h' : 'projects') : 'no entry');
    });
    if (grid) grid.setAttribute('data-cat', state.cat);
  }

  function gridKey(e) {
    const cell = e.target.closest('.cell[data-day]');
    if (!cell) return;
    const i = parseInt(cell.getAttribute('data-day'), 10);
    let next = null;
    if (e.key === 'ArrowRight') next = i + 1;
    if (e.key === 'ArrowLeft') next = i - 1;
    if (e.key === 'ArrowDown') next = i + 7;
    if (e.key === 'ArrowUp') next = i - 7;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = days.length - 1;
    if (next === null) return;
    e.preventDefault();
    next = Math.max(0, Math.min(days.length - 1, next));
    select(days[next], true);
  }

  if (grid) grid.addEventListener('keydown', gridKey);

  /* ---------------- chart ---------------- */

  const chart = $('[data-chart]');
  const chartArea = $('[data-chart-area]');
  const chartEmpty = $('[data-empty]');
  const chartCaption = $('[data-chart-caption]');
  const chartTotal = $('[data-chart-total]');
  const skeleton = $('[data-skeleton]');

  const SEGLABELS = {
    quarter: ['Q1', 'Q2', 'Q3', 'Q4'],
    month: MONTHS
  };

  function totalsBy(key) {
    const buckets = new Array(key === 'quarter' ? 4 : 12).fill(0);
    days.forEach((d) => {
      const v = value(d);
      if (v > 0 && inRange(v)) buckets[key === 'quarter' ? Math.floor(d.m / 3) : d.m] += v;
    });
    return buckets;
  }

  function ghostFor(i) {
    return 0.82 + ((i * 37) % 13) / 100;
  }

  function renderChart() {
    if (!chart) return;
    const totals = currentTotals();
    const values = totalsBy(state.seg);
    const labels = SEGLABELS[state.seg];
    const ghosts = values.map((v, i) => v * ghostFor(i));
    const max = Math.max.apply(null, values.concat(ghosts).concat([1]));

    if (chartCaption) {
      chartCaption.textContent = (state.seg === 'quarter' ? 'Four quarters' : 'Twelve months') +
        ' · ' + state.metric + ' vs 2025 · ' + CATS[state.cat].label.toLowerCase();
    }
    if (chartTotal) chartTotal.textContent = fmt(totals.total) + ' ' + (state.metric === 'hours' ? 'h' : 'projects') + ' total';

    const isEmpty = totals.count === 0;
    chart.hidden = isEmpty;
    if (chartEmpty) chartEmpty.hidden = !isEmpty;
    let legend = $('.chart-legend', chart.parentNode);
    if (legend) legend.hidden = isEmpty;
    if (isEmpty) {
      chart.setAttribute('aria-label', 'No days match the current filters');
      return;
    }

    chart.style.setProperty('--bars', String(values.length));
    chart.innerHTML = values.map((v, i) => {
      const h = Math.max(v > 0 ? 2 : 0, v / max * 100);
      const g = Math.max(0, ghosts[i] / max * 100);
      const label = labels[i];
      return '<div class="bar-col' + (v === 0 ? ' is-empty' : '') + '">' +
        '<span class="bar-val mono">' + (v > 0 ? fmt(v) : '—') + '</span>' +
        '<span class="bar-stack"><i class="bar-ghost" style="--g:' + g.toFixed(1) + '%"></i>' +
        '<i class="bar" style="--h:' + h.toFixed(1) + '%"></i></span>' +
        '<span class="bar-label">' + label + '</span>' +
        '</div>';
    }).join('');
    chart.setAttribute('aria-label', (state.seg === 'quarter' ? 'Quarterly' : 'Monthly') + ' ' + state.metric + ' for 2026, filtered to ' + CATS[state.cat].label.toLowerCase());
  }

  function ensureLegend() {
    let legend = $('.chart-legend', chart.parentNode);
    if (legend) return legend;
    legend = document.createElement('div');
    legend.className = 'chart-legend';
    legend.innerHTML = '<span><i></i>2026</span><span><i class="ghost"></i>2025</span>';
    chart.insertAdjacentElement('afterend', legend);
    return legend;
  }

  /* ---------------- segmented control ---------------- */

  const segButtons = $$('[data-seg]');
  const segThumb = $('[data-seg-thumb]');

  function placeThumb() {
    if (!segThumb) return;
    const on = segButtons.find((b) => b.getAttribute('aria-pressed') === 'true') || segButtons[0];
    if (!on) return;
    segThumb.style.transform = 'translateX(' + (on.offsetLeft - 3) + 'px)';
    segThumb.style.width = on.offsetWidth + 'px';
  }

  segButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const seg = btn.getAttribute('data-seg');
      if (seg === state.seg) return;
      state.seg = seg;
      segButtons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      placeThumb();
      renderChart();
    });
  });

  /* ---------------- range ---------------- */

  const rangeMin = $('[data-range-min]');
  const rangeMax = $('[data-range-max]');
  const rangeOut = $('[data-range-out]');
  const rangeFill = $('[data-range-fill]');

  function paintRange() {
    const max = maxSlider();
    if (rangeMin) { rangeMin.max = String(max); rangeMin.value = String(state.min); }
    if (rangeMax) { rangeMax.max = String(max); rangeMax.value = String(state.max); }
    if (rangeOut) rangeOut.textContent = state.min + ' – ' + state.max + ' ' + (state.metric === 'hours' ? 'h' : 'projects');
    if (rangeFill) {
      const left = state.min / max * 100;
      const width = (state.max - state.min) / max * 100;
      rangeFill.style.left = left + '%';
      rangeFill.style.width = width + '%';
    }
  }

  function applyRange() {
    paintRange();
    updateRail(currentTotals());
    paintGrid();
    renderChart();
    if (selected) readDay(selected);
  }

  if (rangeMin) rangeMin.addEventListener('input', () => {
    let v = Number(rangeMin.value);
    if (v > state.max) v = state.max;
    state.min = v;
    applyRange();
  });
  if (rangeMax) rangeMax.addEventListener('input', () => {
    let v = Number(rangeMax.value);
    if (v < state.min) v = state.min;
    state.max = v;
    applyRange();
  });

  /* ---------------- metric switch ---------------- */

  const metricButtons = $$('[data-metric]');
  metricButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const metric = btn.getAttribute('data-metric');
      if (metric === state.metric) return;
      state.metric = metric;
      metricButtons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      state.min = 0;
      state.max = maxSlider();
      applyRange();
    });
  });

  /* ---------------- chips ---------------- */

  const chips = $$('[data-chip]');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cat = chip.getAttribute('data-chip');
      if (cat === state.cat) return;
      state.cat = cat;
      chips.forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
      applyRange();
    });
  });

  /* ---------------- refresh + skeleton ---------------- */

  const refreshBtn = $('[data-refresh]');
  if (refreshBtn) refreshBtn.addEventListener('click', () => {
    if (!chartArea || chartArea.classList.contains('is-loading')) return;
    chartArea.classList.add('is-loading');
    chartArea.setAttribute('aria-busy', 'true');
    if (skeleton) skeleton.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      chartArea.classList.remove('is-loading');
      chartArea.setAttribute('aria-busy', 'false');
      renderChart();
      window.Opaline.toast('Ledger pulled again. Same numbers as this morning.');
    }, reduce.matches ? 320 : 900);
  });

  /* ---------------- reset ---------------- */

  function reset() {
    state.cat = 'all';
    state.metric = 'hours';
    state.min = 0;
    state.max = 90;
    chips.forEach((c) => c.setAttribute('aria-pressed', c.getAttribute('data-chip') === 'all' ? 'true' : 'false'));
    metricButtons.forEach((b) => b.setAttribute('aria-pressed', b.getAttribute('data-metric') === 'hours' ? 'true' : 'false'));
    applyRange();
    window.Opaline.toast('Filters reset to the full year.');
  }
  $$('[data-reset], [data-reset-soft]').forEach((b) => b.addEventListener('click', reset));

  /* ---------------- read card ---------------- */

  function updateRead() {
    const totals = currentTotals();
    const t1 = $('[data-read-busy-title]');
    const b1 = $('[data-read-busy-body]');
    const t2 = $('[data-read-quiet-title]');
    const b2 = $('[data-read-quiet-body]');
    const t3 = $('[data-read-empty-title]');
    const b3 = $('[data-read-empty-body]');

    if (totals.count) {
      const d = weekStart(totals.best.week);
      const label = d.getUTCDate() + ' ' + MONTH_LONG[d.getUTCMonth()];
      if (t1) t1.textContent = 'The week of ' + label + ' carried this view';
      if (b1) b1.textContent = fmt(totals.best.v) + ' ' + (state.metric === 'hours' ? 'hours' : 'project touches') + ' across six people, the highest week for ' + CATS[state.cat].label.toLowerCase() + '.';
    }

    const monthTotals = new Array(12).fill(0);
    days.forEach((d) => { const v = value(d); if (v > 0 && inRange(v)) monthTotals[d.m] += v; });
    let quiet = 0, busy = 0;
    monthTotals.forEach((v, i) => {
      if (v < monthTotals[quiet]) quiet = i;
      if (v > monthTotals[busy]) busy = i;
    });
    if (t2) t2.textContent = MONTH_LONG[quiet] + ' is the quietest month in this view';
    if (b2) b2.textContent = fmt(monthTotals[quiet]) + ' ' + (state.metric === 'hours' ? 'hours' : 'project touches') + ', against ' + fmt(monthTotals[busy]) + ' in ' + MONTH_LONG[busy] + '.';

    let run = 0, bestRun = 0, bestStart = -1, start = -1;
    days.forEach((d) => {
      if (d.total === 0) {
        if (run === 0) start = d.i;
        run += 1;
        if (run > bestRun) { bestRun = run; bestStart = start; }
      } else run = 0;
    });
    if (bestRun && bestStart >= 0) {
      const a = days[bestStart];
      const b = days[bestStart + bestRun - 1];
      if (t3) t3.textContent = bestRun + ' days are genuinely empty';
      if (b3) b3.textContent = a.dom + ' ' + MONTH_LONG[a.m] + ' to ' + b.dom + ' ' + MONTH_LONG[b.m] + ' has no entries at all, not zeroes. Empty and zero are different things when the insurance asks.';
    }
  }

  /* ---------------- copy summary ---------------- */

  const copyBtn = $('[data-copy-summary]');
  if (copyBtn) copyBtn.addEventListener('click', () => {
    const t = currentTotals();
    const text = 'Opaline 2026 — ' + CATS[state.cat].label + ', ' + state.min + '–' + state.max + ' ' + unitShort() +
      ' per day: ' + fmt(t.total) + ' ' + (state.metric === 'hours' ? 'hours' : 'project touches') +
      ' across ' + t.count + ' days.' + (t.count ? ' Busiest week ' + fmt(t.best.v) + ' ' + unitShort() + '.' : '');
    window.Opaline.copyText(text).then((ok) => {
      window.Opaline.toast(ok ? 'Summary copied as plain text.' : 'Copy blocked by the browser.');
    });
  });

  /* ---------------- boot ---------------- */

  ensureLegend();
  buildGrid();
  paintRange();
  paintGrid();
  if (days[0]) select(days[0], false);
  updateRail(currentTotals());
  renderChart();
  updateRead();
  placeThumb();

  let rsz = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rsz);
    rsz = setTimeout(placeThumb, 160);
  });

  const app = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Re-render bar labels if the segmented control changes width after fonts load.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(placeThumb, 60));

  void app;
})();

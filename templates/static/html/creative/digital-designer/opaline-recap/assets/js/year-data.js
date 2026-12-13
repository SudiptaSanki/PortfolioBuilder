/* Opaline Recap — one ledger for the whole report
   The cover, the chapters and the stats page all quote the same 2026 numbers.
   This file is the only place those numbers are made. */

(function () {
  'use strict';

  const LEADING = 3; // 1 January 2026 is a Thursday, the grid starts Monday
  const YEAR_START = Date.UTC(2026, 0, 1);
  const DAY = 864e5;
  const round1 = (n) => Math.round(n * 10) / 10;

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const days = (function build() {
    const rnd = mulberry32(260108);
    const out = [];
    for (let i = 0; i < 365; i++) {
      const date = new Date(YEAR_START + i * DAY);
      const m = date.getUTCMonth();
      const dom = date.getUTCDate();
      const dow = date.getUTCDay();
      let factor = 1;
      if (m === 7) factor *= 0.28;                 // August
      if (m === 11 && dom >= 24) factor *= 0.08;   // Christmas
      if (m === 0 && dom <= 11) factor = 0;        // studio closed
      if (m === 5 && dom >= 8 && dom <= 19) factor = 0;   // the flood
      if (m === 10 && dom >= 2 && dom <= 21) factor = 0;  // three weeks closed
      if (dow === 0 || dow === 6) factor = 0;

      let total = 0;
      const weekendRare = (dow === 0 || dow === 6) && rnd() > 0.965;
      if (weekendRare) factor = 0.2;
      if (factor > 0) total = (34 + rnd() * 26) * factor * (0.86 + rnd() * 0.3);

      const weights = {
        client: 0.5 + (rnd() - 0.5) * 0.16,
        internal: 0.19 + (rnd() - 0.5) * 0.08,
        labs: 0.16 + (rnd() - 0.5) * 0.08,
        writing: 0.13 + (rnd() - 0.5) * 0.06
      };
      const wsum = weights.client + weights.internal + weights.labs + weights.writing;
      const h = {
        client: round1(total * weights.client / wsum),
        internal: round1(total * weights.internal / wsum),
        labs: round1(total * weights.labs / wsum),
        writing: 0
      };
      h.writing = round1(Math.max(0, total - h.client - h.internal - h.labs));
      const dayTotal = round1(h.client + h.internal + h.labs + h.writing);
      const touches = dayTotal > 0 ? Math.max(1, Math.min(5, Math.round(dayTotal / 13 + (rnd() - 0.5) * 1.6))) : 0;

      out.push({
        i: i, m: m, dom: dom, dow: dow,
        week: Math.floor((LEADING + i) / 7),
        h: h, total: dayTotal, p: touches
      });
    }

    // scale to the 12,480 hours the cover quotes
    const raw = out.reduce((a, d) => a + d.total, 0);
    const k = 12480 / raw;
    out.forEach((d) => {
      d.h.client = round1(d.h.client * k);
      d.h.internal = round1(d.h.internal * k);
      d.h.labs = round1(d.h.labs * k);
      d.h.writing = round1(d.h.writing * k);
      d.total = round1(d.h.client + d.h.internal + d.h.labs + d.h.writing);
    });
    const after = out.reduce((a, d) => a + d.total, 0);
    const diff = round1(12480 - after);
    const biggest = out.reduce((best, d) => (d.total > best.total ? d : best), out[0]);
    biggest.h.client = round1(biggest.h.client + diff);
    biggest.total = round1(biggest.h.client + biggest.h.internal + biggest.h.labs + biggest.h.writing);
    return out;
  })();

  const monthTotals = new Array(12).fill(0);
  const quarterTotals = [0, 0, 0, 0];
  days.forEach((d) => {
    monthTotals[d.m] += d.total;
    quarterTotals[Math.floor(d.m / 3)] += d.total;
  });

  const total = days.reduce((a, d) => a + d.total, 0);
  const dayCount = days.filter((d) => d.total > 0).length;

  const weeks = new Map();
  days.forEach((d) => weeks.set(d.week, (weeks.get(d.week) || 0) + d.total));
  let busiest = { week: 0, value: 0 };
  weeks.forEach((value, week) => { if (value > busiest.value) busiest = { week: week, value: value }; });

  let run = 0, bestRun = 0, bestStart = -1, start = -1;
  days.forEach((d) => {
    if (d.total === 0) {
      if (run === 0) start = d.i;
      run += 1;
      if (run > bestRun) { bestRun = run; bestStart = start; }
    } else run = 0;
  });

  window.OpalineYear = {
    days: days,
    leading: LEADING,
    total: total,
    dayCount: dayCount,
    monthTotals: monthTotals,
    quarterTotals: quarterTotals,
    averageMonth: total / 12,
    busiestWeek: busiest,
    emptyRun: { length: bestRun, start: bestStart },
    dateOf: (i) => new Date(YEAR_START + i * DAY)
  };
})();

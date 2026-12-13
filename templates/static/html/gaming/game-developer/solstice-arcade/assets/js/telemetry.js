/* Telemetry — heat map, ASCII reveal, mascot eyes, popover, carousel */
import { LEADERBOARD, MILESTONES, MONTH_LABELS } from './data.js';
import { $, $$, toast, Sound, reduceMotion, clamp } from './site.js';

/* ---------------- 52-week heat map ---------------- */
const heat = $('[data-heat]');
if (heat) {
  const START = Date.UTC(2026, 0, 5); // Monday
  const DAY = 86400000;
  const TOTAL_MIN = 847 * 60;
  let seed = 20261231;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const weekdayW = [1.06, 1.0, 0.94, 1.34, 1.16, 1.52, 0.88];
  const raw = [];

  for (let i = 0; i < 364; i++) {
    const d = new Date(START + i * DAY);
    const dow = (d.getUTCDay() + 6) % 7;
    const month = d.getUTCMonth();
    const seasonal = 0.82 + 0.36 * Math.cos(((month - 11) / 12) * Math.PI * 2);
    const holidayGap = i >= 204 && i <= 210; // one week away in July
    const quietWeek = i >= 116 && i <= 121;
    const rareGap = rand() < 0.19;
    let mins = 0;
    if (!holidayGap && !quietWeek && !rareGap) {
      mins = Math.round(40 + rand() * 190 * weekdayW[dow] * seasonal);
    }
    raw.push({ i, d, mins });
  }
  const sum = raw.reduce((a, b) => a + b.mins, 0);
  const k = TOTAL_MIN / sum;
  raw.forEach((r) => { r.mins = Math.round(r.mins * k); });
  const nonzero = raw.filter((r) => r.mins > 0).map((r) => r.mins).sort((a, b) => a - b);
  const q = (p) => nonzero[Math.floor(nonzero.length * p)] || 1;
  const t1 = q(0.28), t2 = q(0.58), t3 = q(0.82);
  const level = (m) => (m === 0 ? 0 : m <= t1 ? 1 : m <= t2 ? 2 : m <= t3 ? 3 : 4);

  const fmtDate = (d) => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const fmtDur = (m) => (m === 0 ? 'No play' : m < 60 ? m + ' min' : Math.floor(m / 60) + 'h ' + String(m % 60).padStart(2, '0') + 'm');

  heat.innerHTML = raw.map((r, i) => `
    <button class="heat-cell" type="button" tabindex="${i === 0 ? 0 : -1}" data-l="${level(r.mins)}"
      data-date="${fmtDate(r.d)}" data-mins="${r.mins}" data-dow="${(r.d.getUTCDay() + 6) % 7}"
      aria-label="${fmtDate(r.d)}, ${fmtDur(r.mins)}"></button>`).join('');

  const cells = $$('.heat-cell', heat);

  /* tooltip */
  const tip = document.createElement('div');
  tip.className = 'tooltip';
  document.body.appendChild(tip);
  const showTip = (cell) => {
    tip.textContent = cell.getAttribute('aria-label');
    const r = cell.getBoundingClientRect();
    tip.style.left = r.left + r.width / 2 + 'px';
    tip.style.top = r.top + 'px';
    tip.dataset.show = 'true';
  };
  const hideTip = () => { tip.dataset.show = 'false'; };
  cells.forEach((c) => {
    c.addEventListener('pointerenter', () => showTip(c));
    c.addEventListener('pointerleave', hideTip);
    c.addEventListener('focus', () => showTip(c));
    c.addEventListener('blur', hideTip);
    c.addEventListener('click', () => showTip(c));
  });
  document.querySelector('.heat-scroll')?.addEventListener('scroll', hideTip, { passive: true });

  /* keyboard navigation inside the grid */
  heat.addEventListener('keydown', (e) => {
    const idx = cells.indexOf(document.activeElement);
    if (idx < 0) return;
    const map = { ArrowRight: 7, ArrowLeft: -7, ArrowDown: 1, ArrowUp: -1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = clamp(idx + map[e.key], 0, cells.length - 1);
    cells.forEach((c) => c.setAttribute('tabindex', '-1'));
    cells[next].setAttribute('tabindex', '0');
    cells[next].focus();
  });

  /* summaries */
  let activeDays = 0, busiest = { w: 0, m: 0 }, quietest = { w: 0, m: Infinity }, peak = { d: null, m: 0 };
  const weekTotals = Array.from({ length: 52 }, () => 0);
  raw.forEach((r) => {
    if (r.mins > 0) activeDays++;
    weekTotals[Math.floor(r.i / 7)] += r.mins;
    if (r.mins > peak.m) peak = { d: r.d, m: r.mins };
  });
  weekTotals.forEach((m, w) => {
    if (m > busiest.m) busiest = { w, m };
    if (m < quietest.m) quietest = { w, m };
  });
  let gap = 0, run = 0;
  raw.forEach((r) => { if (r.mins === 0) { run++; gap = Math.max(gap, run); } else run = 0; });

  $('[data-active-days]').textContent = activeDays;
  $('[data-busy-week]').textContent = 'W' + String(busiest.w + 1).padStart(2, '0');
  $('[data-gap]').textContent = gap + ' days';
  $('[data-heat-week]').textContent = `W${String(busiest.w + 1).padStart(2, '0')} · ${Math.round(busiest.m / 60)} hrs`;
  $('[data-heat-quiet]').textContent = `W${String(quietest.w + 1).padStart(2, '0')} · ${Math.round(quietest.m / 60)} hrs`;
  $('[data-heat-peak]').textContent = `${fmtDate(peak.d).slice(0, 6)} · ${fmtDur(peak.m)}`;

  /* month labels aligned to week columns */
  const monthsWrap = $('[data-months]');
  function placeMonths() {
    if (!cells[0]) return;
    const pitch = cells[7] ? cells[7].getBoundingClientRect().left - cells[0].getBoundingClientRect().left : 14;
    monthsWrap.innerHTML = '';
    monthsWrap.style.width = Math.round(pitch * 52) + 'px';
    const base = new Date(START);
    let lastWeek = -1;
    for (let m = 0; m < 12; m++) {
      const d = new Date(Date.UTC(2026, m, 1));
      const week = Math.floor((d.getTime() - base.getTime()) / (7 * DAY));
      if (week === lastWeek) continue;
      lastWeek = week;
      const span = document.createElement('span');
      span.textContent = MONTH_LABELS[m];
      span.style.left = Math.round(Math.max(0, week) * pitch) + 'px';
      monthsWrap.appendChild(span);
    }
  }
  placeMonths();
  window.addEventListener('resize', placeMonths);
  setTimeout(placeMonths, 400);
}

/* ---------------- ASCII reveal leaderboard ---------------- */
const board = $('[data-board]');
if (board) {
  const GLYPHS = '#$%&@?!0123456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const randChar = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

  board.innerHTML = LEADERBOARD.map((row) => `
    <button class="board-row ${row.you ? 'is-you' : ''}" type="button"
      aria-label="Rank ${row.rank}, ${row.name}, ${row.score} points, ${row.cab} cabinet">
      <span class="b-rank">${String(row.rank).padStart(2, '0')}</span>
      <span class="b-name" data-final="${row.name}"></span>
      <span class="b-score" data-final="${row.score}"></span>
      <span class="b-cab">${row.cab}</span>
    </button>`).join('');

  const rows = $$('.board-row', board);

  function revealRow(row, speed = 620, delay = 0) {
    const nameEl = row.querySelector('.b-name');
    const scoreEl = row.querySelector('.b-score');
    const name = nameEl.dataset.final;
    const score = scoreEl.dataset.final;
    if (reduceMotion.matches) { nameEl.textContent = name; scoreEl.textContent = Number(score).toLocaleString('en-US'); return; }
    const start = performance.now() + delay;
    const dur = speed;
    const tick = (now) => {
      const p = clamp((now - start) / dur, 0, 1);
      const nChars = Math.floor(p * name.length);
      let out = '';
      for (let i = 0; i < name.length; i++) out += i < nChars ? name[i] : (name[i] === ' ' ? ' ' : randChar());
      nameEl.textContent = out;
      const sChars = Math.floor(p * score.length);
      let sOut = '';
      for (let i = 0; i < score.length; i++) sOut += i < sChars ? score[i] : String(Math.floor(Math.random() * 10));
      scoreEl.textContent = Number(sOut).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(tick);
      else { nameEl.textContent = name; scoreEl.textContent = Number(score).toLocaleString('en-US'); }
    };
    requestAnimationFrame(tick);
  }

  function revealAll() {
    rows.forEach((r, i) => revealRow(r, 700, i * 70));
  }

  let revealed = false;
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !revealed) {
      revealed = true;
      revealAll();
    }
  }, { threshold: 0.25 }).observe(board);

  rows.forEach((r) => r.addEventListener('click', () => revealRow(r, 460)));

  $('[data-replay]')?.addEventListener('click', () => {
    Sound.chime('step');
    rows.forEach((r) => {
      r.querySelector('.b-name').textContent = '';
      r.querySelector('.b-score').textContent = '';
    });
    revealAll();
    toast('Board replayed', 'Ten scores, decoded from noise.', 'step', 2600);
  });
}

/* ---------------- mascot eyes ---------------- */
const badge = $('[data-mascot]');
if (badge) {
  const svg = badge.querySelector('svg');
  const pupils = $$('[data-pupil]', svg);
  const statusEl = $('[data-mas-status]');
  const noteEl = $('[data-mas-note]');
  let target = { x: 0, y: 0 };
  let cur = { x: 0, y: 0 };
  const notes = ['watching', 'noted', 'still here', 'logged', 'on the board'];

  function look(x, y) {
    const r = svg.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height * 0.48;
    target.x = clamp((x - cx) / 26, -8, 8);
    target.y = clamp((y - cy) / 26, -6, 6);
  }

  window.addEventListener('pointermove', (e) => look(e.clientX, e.clientY), { passive: true });
  window.addEventListener('pointerdown', (e) => {
    look(e.clientX, e.clientY);
    statusEl.textContent = notes[Math.floor(Math.random() * notes.length)];
  }, { passive: true });

  if (!reduceMotion.matches) {
    const animate = () => {
      cur.x += (target.x - cur.x) * 0.16;
      cur.y += (target.y - cur.y) * 0.16;
      pupils.forEach((p) => p.setAttribute('transform', `translate(${cur.x.toFixed(2)} ${cur.y.toFixed(2)})`));
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);

    const blink = () => {
      svg.classList.add('is-blink');
      setTimeout(() => svg.classList.remove('is-blink'), 130);
      setTimeout(blink, 2600 + Math.random() * 3600);
    };
    setTimeout(blink, 2200);
  }

  badge.addEventListener('click', () => {
    Sound.chime('pick');
    svg.classList.add('is-wink');
    setTimeout(() => svg.classList.remove('is-wink'), 700);
    statusEl.textContent = 'winked';
    if (noteEl) noteEl.textContent = 'noted';
    toast('Sable blinked first', 'The cabinet keeper does not do autographs.', 'info', 3000);
  });
}

/* ---------------- popover ---------------- */
const popBtn = $('[data-pop]');
const popPanel = $('[data-pop-panel]');
if (popBtn && popPanel) {
  const setOpen = (open) => {
    popPanel.dataset.open = open ? 'true' : 'false';
    popBtn.setAttribute('aria-expanded', String(open));
  };
  popBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(popPanel.dataset.open !== 'true');
  });
  document.addEventListener('click', (e) => {
    if (!popPanel.contains(e.target) && e.target !== popBtn) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

/* ---------------- milestone carousel ---------------- */
const track = $('[data-car-track]');
if (track) {
  const dotsWrap = $('[data-car-dots]');
  const prevBtn = $('[data-car-prev]');
  const nextBtn = $('[data-car-next]');

  track.innerHTML = MILESTONES.map((m) => `
    <article class="car-card">
      <div class="cc-idx"><span>${m.idx}</span><span>2026</span></div>
      <h3>${m.title}</h3>
      <p>${m.body}</p>
      <div class="cc-stat">${m.stat}</div>
    </article>`).join('');

  dotsWrap.innerHTML = MILESTONES.map((m, i) =>
    `<button type="button" data-dot="${i}" aria-current="${i === 0 ? 'true' : 'false'}" aria-label="Show milestone ${i + 1}"></button>`).join('');
  const dots = $$('[data-dot]', dotsWrap);

  const step = () => {
    const card = track.querySelector('.car-card');
    if (!card) return 300;
    const gap = parseFloat(getComputedStyle(track).columnGap || '12') || 12;
    return card.getBoundingClientRect().width + gap;
  };

  function sync() {
    const s = step();
    const i = Math.round(track.scrollLeft / s);
    dots.forEach((d, n) => d.setAttribute('aria-current', String(n === i)));
    prevBtn.disabled = track.scrollLeft < 8;
    nextBtn.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8;
  }

  const scrollByCards = (dir) => {
    track.scrollBy({ left: dir * step(), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    Sound.chime('step');
  };

  prevBtn.addEventListener('click', () => scrollByCards(-1));
  nextBtn.addEventListener('click', () => scrollByCards(1));
  dots.forEach((d) => d.addEventListener('click', () => {
    track.scrollTo({ left: Number(d.dataset.dot) * step(), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }));
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  window.addEventListener('resize', sync);
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollByCards(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByCards(-1); }
    if (e.key === 'Home') { e.preventDefault(); track.scrollTo({ left: 0, behavior: 'smooth' }); }
    if (e.key === 'End') { e.preventDefault(); track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' }); }
  });

  /* drag to scroll */
  let dragging = false, moved = false, startX = 0, startScroll = 0;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true; moved = false;
    startX = e.clientX; startScroll = track.scrollLeft;
    track.classList.add('is-drag');
    track.setPointerCapture?.(e.pointerId);
  });
  track.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) moved = true;
    track.scrollLeft = startScroll - dx;
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('is-drag');
    const s = step();
    track.scrollTo({ left: Math.round(track.scrollLeft / s) * s, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  track.addEventListener('pointerleave', endDrag);

  sync();
  setTimeout(sync, 300);
}

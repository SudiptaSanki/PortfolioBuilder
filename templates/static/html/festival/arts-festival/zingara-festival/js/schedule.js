/* Zingara 2026 — schedule page */
(function () {
  'use strict';
  const $ = ZGUI.$, $$ = ZGUI.$$;
  const tabsEl = $('#dayTabs'), tt = $('#tt'), titleEl = $('#dayTitle'), metaEl = $('#dayMeta'), noteEl = $('#schedNote');
  const chipsEl = $('#stageChips'), summaryEl = $('#daySummary'), statsEl = $('#stageStats'), simBtn = $('#simToggle');
  const zoneCard = $('#zoneCard'), modal = $('#schedModal'), modalContent = $('#schedEvContent');
  if (!tabsEl) return;

  const params = new URLSearchParams(location.search);
  const state = {
    day: Number(params.get('day') || 1),
    stage: params.get('stage') || 'all',
    sim: false
  };
  if (!(state.day >= 0 && state.day <= 5)) state.day = 1;
  if (state.stage !== 'all' && !ZG.stageById[state.stage]) state.stage = 'all';

  const ZONE_INFO = {
    prism: { cap: '2,400', type: 'Open-air main stage', note: 'Full backline, 12m stage and the only rig tall enough for the closing fireworks.' },
    halo: { cap: '420', type: 'Indoor black box', note: 'Close, loud and low-ceilinged. No barrier, so the front row is basically on stage.' },
    underglass: { cap: '300', type: 'Print room and projection space', note: 'Glasshouse by day, mapped light by night. Wet ink is a safety hazard and a design choice.' },
    makers: { cap: 'Open site', type: 'Yard and busking pitch', note: 'Spray walls, workbenches and the unofficial meeting point. Dust is part of the programme.' },
    north: { cap: '800', type: 'Courts, track and field', note: 'Floodlit courts and a 400m loop. Covered seating on the east side.' }
  };

  /* ---------- day tabs ---------- */
  function renderTabs() {
    tabsEl.innerHTML = ZG.DAYS.map(function (d) {
      const on = d.n === state.day;
      return '<button class="sday' + (on ? ' is-on' : '') + '" type="button" role="tab" aria-selected="' + on + '" aria-controls="tt" style="--c:' + d.color + '" data-day="' + d.n + '">' +
        '<b>0' + d.n + '</b><span>' + d.name + '<i>' + d.dates + '</i></span></button>';
    }).join('');
    $$('.sday', tabsEl).forEach(function (b) {
      b.addEventListener('click', function () {
        state.day = Number(b.dataset.day);
        renderTabs(); renderDay(); updateStatuses(); updateZoneCard();
        syncUrl();
      });
    });
  }

  /* ---------- stage chips ---------- */
  function renderChips() {
    chipsEl.innerHTML = '<button class="stage-chip' + (state.stage === 'all' ? ' is-on' : '') + '" type="button" data-stage="all" aria-pressed="' + (state.stage === 'all') + '" style="--c:#F4F6FA"><i></i>All stages</button>' +
      ZG.STAGES.map(function (s) {
        const on = state.stage === s.id;
        return '<button class="stage-chip' + (on ? ' is-on' : '') + '" type="button" data-stage="' + s.id + '" aria-pressed="' + on + '" style="--c:' + s.color + '"><i></i>' + s.name + '</button>';
      }).join('');
  }
  chipsEl.addEventListener('click', function (e) {
    const b = e.target.closest('[data-stage]');
    if (!b) return;
    state.stage = b.dataset.stage;
    renderChips(); renderDay(); updateZoneCard(); syncUrl();
  });

  function visibleStages() {
    return state.stage === 'all' ? ZG.STAGES : [ZG.stageById[state.stage]];
  }

  /* ---------- timetable ---------- */
  function renderDay() {
    const d = ZG.dayN(state.day);
    const evs = ZG.eventsForDay(state.day);
    titleEl.textContent = d.name + ' — ' + d.dates;
    metaEl.textContent = d.dateLong + ' · ' + evs.length + ' events';
    noteEl.innerHTML = '<span><b>Doors</b> 30 minutes before the first slot</span><span><b>Last entry</b> 22:30</span><span><b>Desk</b> open 09:00—21:30</span>' +
      (state.stage !== 'all' ? '<span><b>Filter</b> ' + ZG.stageById[state.stage].name + '</span>' : '');

    const stages = visibleStages();
    tt.style.setProperty('--stages', stages.length);
    const slots = ZG.SLOTS.filter(function (slot) {
      return evs.some(function (e) { return e.time === slot && (state.stage === 'all' || e.stage === state.stage); });
    });
    let html = '<div class="tt-head"><div>Time</div>' + stages.map(function (s) {
      return '<div style="--c:' + s.color + '"><i></i>' + s.name + '</div>';
    }).join('') + '</div>';
    slots.forEach(function (slot) {
      html += '<div class="tt-row"><div class="tt-time">' + slot + '</div>';
      stages.forEach(function (s) {
        const cell = evs.filter(function (e) { return e.time === slot && e.stage === s.id; });
        html += '<div class="tt-cell">';
        if (!cell.length) html += '<span class="tt-empty">—</span>';
        cell.forEach(function (e) {
          html += '<button class="tt-event" type="button" data-ev="' + e.id + '" style="--c:' + e.catColor + '">' +
            '<b>' + e.name + '</b><span><em>' + e.catName + '</em> · ' + e.team + ' · ' + e.level + '</span></button>';
        });
        html += '</div>';
      });
      html += '</div>';
    });
    tt.innerHTML = html;
    $$('.tt-event', tt).forEach(function (b) {
      b.addEventListener('click', function () { openEvent(b.dataset.ev); });
    });
    $('#ttFoot').textContent = slots.length ? 'All times local. Doors 30 minutes before the first slot.' : 'No events match this stage filter on this day.';

    // summary
    const dayEvs = evs.filter(function (e) { return state.stage === 'all' || e.stage === state.stage; });
    const usedStages = {};
    dayEvs.forEach(function (e) { usedStages[e.stage] = 1; });
    const times = dayEvs.map(function (e) { return e.time; }).sort();
    const first = times[0] || '—';
    const last = times.length ? times[times.length - 1] : '—';
    summaryEl.innerHTML =
      '<div><b>' + dayEvs.length + '</b><span>events on the grid</span></div>' +
      '<div><b>' + Object.keys(usedStages).length + '</b><span>stages in use</span></div>' +
      '<div><b>' + first + '</b><span>first slot</span></div>' +
      '<div><b>' + last + '</b><span>last start</span></div>';
  }

  /* ---------- live status ---------- */
  function toMins(t) { const p = t.split(':'); return Number(p[0]) * 60 + Number(p[1]); }
  function festNow() {
    if (state.sim) return { day: state.day, mins: 18 * 60, label: 'PREVIEW · 18:00' };
    const now = new Date();
    const isDec = now.getMonth() === 11;
    const date = now.getDate();
    if (isDec && date >= 18 && date <= 22) {
      return { day: date - 17, mins: now.getHours() * 60 + now.getMinutes(), label: 'LIVE CLOCK' };
    }
    return null;
  }
  function countdown() {
    const now = new Date();
    const start = new Date(2026, 11, 18, 9, 0, 0);
    const diff = start - now;
    const days = Math.max(0, Math.ceil(diff / 86400000));
    return days;
  }
  function updateStatuses() {
    const info = festNow();
    statsEl.innerHTML = ZG.STAGES.map(function (s) {
      let status = 'standby', text = 'STANDBY';
      if (info) {
        const list = ZG.eventsForDay(info.day).filter(function (e) { return e.stage === s.id; });
        const live = list.some(function (e) { const m = toMins(e.time); return m <= info.mins && info.mins < m + 60; });
        const soon = list.some(function (e) { const m = toMins(e.time); return m > info.mins && m - info.mins <= 90; });
        if (live) { status = 'live'; text = 'LIVE NOW'; }
        else if (soon) { status = 'soon'; text = 'NEXT UP'; }
      }
      return '<span class="stage-stat" data-state="' + status + '" title="' + s.name + '"><i></i>' + s.short + ' · ' + text + '</span>';
    }).join('');
    if (state.sim) {
      const simDay = ZG.dayN(state.day);
      noteEl.innerHTML = '<span><b>Preview clock</b> ' + simDay.name + ' · 18:00 · simulated</span><span><b>Real gates</b> open in ' + countdown() + ' days</span>' + (state.stage !== 'all' ? '<span><b>Filter</b> ' + ZG.stageById[state.stage].name + '</span>' : '') + '<span><b>Desk</b> 09:00—21:30</span>';
      simBtn.classList.add('is-on');
      simBtn.setAttribute('aria-pressed', 'true');
      simBtn.lastChild.textContent = ' Exit preview';
    } else {
      simBtn.classList.remove('is-on');
      simBtn.setAttribute('aria-pressed', 'false');
      simBtn.lastChild.textContent = ' Preview live';
      const d = ZG.dayN(state.day);
      noteEl.innerHTML = '<span><b>Doors</b> 30 minutes before the first slot</span><span><b>Last entry</b> 22:30</span>' + (state.stage !== 'all' ? '<span><b>Filter</b> ' + ZG.stageById[state.stage].name + '</span>' : '') + '<span><b>Desk</b> 09:00—21:30</span>';
    }
  }
  simBtn.addEventListener('click', function () {
    state.sim = !state.sim;
    updateStatuses();
  });

  /* ---------- event modal ---------- */
  function openEvent(id) {
    const e = ZG.byId[id];
    if (!e) return;
    const d = ZG.dayN(e.day);
    modalContent.innerHTML =
      '<div class="ev-modal__top" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px"><span class="modal__tag" style="background:' + e.catColor + '">' + e.catName + '</span><span class="modal__tag">' + e.code + '</span></div>' +
      '<h3 id="schedEvTitle" style="font-size:clamp(28px,4vw,44px)">' + e.name + '</h3>' +
      '<p style="font-size:15px;line-height:1.6;color:rgba(21,19,25,.7);margin:10px 0 18px">' + e.blurb + '</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:20px">' +
      '<span class="modal__meta" style="margin:0"><span>' + d.name + '</span><span>' + e.time + '</span><span>' + e.stageName + '</span><span>' + e.team + '</span><span>' + e.level + '</span></span></div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="register.html?event=' + e.id + '">Register <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 12L12 4M5 4h7v7"/></svg></a><a class="btn btn--frost" href="events.html?category=' + e.cat + '">All ' + e.catName + '</a></div>';
    ZGUI.openModal(modal, { focus: '.modal__close' });
  }

  /* ---------- venue map ---------- */
  function updateZoneCard() {
    const id = state.zone || 'prism';
    const s = ZG.stageById[id];
    const info = ZONE_INFO[id];
    const dayEvs = ZG.eventsForDay(state.day).filter(function (e) { return e.stage === id; });
    const next = dayEvs.slice().sort(function (a, b) { return a.time.localeCompare(b.time); })[0];
    zoneCard.innerHTML =
      '<span class="zone-card__tag" style="--c:' + s.color + '"><i></i>' + info.type + '</span>' +
      '<h3>' + s.name + '</h3>' +
      '<p>' + s.blurb + '</p>' +
      '<dl><div><dt>Capacity</dt><dd>' + info.cap + '</dd></div><div><dt>Today</dt><dd>' + dayEvs.length + ' events</dd></div>' +
      '<div><dt>First up</dt><dd>' + (next ? next.time + ' · ' + next.name : 'Nothing booked') + '</dd></div><div><dt>Surface</dt><dd>' + (id === 'halo' || id === 'underglass' ? 'Indoor' : 'Outdoor') + '</dd></div></dl>' +
      '<p style="font-size:12px;color:rgba(21,19,25,.5);margin-bottom:14px">' + info.note + '</p>' +
      '<button class="link-arrow" type="button" data-show="' + id + '">Show only this stage <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 8h12M10 4l4 4-4 4"/></svg></button>';
    const btn = $('[data-show]', zoneCard);
    if (btn) btn.addEventListener('click', function () {
      state.stage = id; renderChips(); renderDay(); updateZoneCard(); syncUrl();
      document.getElementById('tt').scrollIntoView({ behavior: ZGUI.reduce ? 'auto' : 'smooth', block: 'center' });
    });
  }
  const zones = $$('.map-zone');
  function pickZone(id) {
    state.zone = id;
    zones.forEach(function (z) { z.classList.toggle('is-on', z.dataset.zone === id); });
    updateZoneCard();
  }
  zones.forEach(function (z) {
    z.addEventListener('click', function () { pickZone(z.dataset.zone); });
    z.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickZone(z.dataset.zone); }
    });
    z.addEventListener('mouseenter', function () { if (window.matchMedia('(hover:hover)').matches) pickZone(z.dataset.zone); });
  });

  function syncUrl() {
    const p = new URLSearchParams();
    p.set('day', String(state.day));
    if (state.stage !== 'all') p.set('stage', state.stage);
    history.replaceState(null, '', '?' + p.toString());
  }

  renderTabs(); renderChips(); renderDay(); updateStatuses(); pickZone('prism');
  if (params.get('stage') && ZG.stageById[params.get('stage')]) {
    // keep stage filter from a shared link, and make the map reflect it
    pickZone(params.get('stage'));
  }
})();

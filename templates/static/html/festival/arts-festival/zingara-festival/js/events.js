/* Zingara 2026 — events directory */
(function () {
  'use strict';
  const $ = ZGUI.$, $$ = ZGUI.$$;
  const grid = $('#evGrid'), empty = $('#evEmpty'), countEl = $('#evCount'), countLabel = $('#evCountLabel');
  const chipsEl = $('#evChips'), levelsEl = $('#evLevels'), searchEl = $('#evSearch'), teamEl = $('#teamRange'), teamOut = $('#teamOut'), resetBtn = $('#evReset');
  const modal = $('#eventModal'), content = $('#eventContent');
  if (!grid) return;

  const MIN = { 'Solo': 1, 'Duo': 2, '2–4': 2, '3–6': 3, '4–8': 4 };
  const params = new URLSearchParams(location.search);
  const state = {
    cat: params.get('category') || 'all',
    q: params.get('q') || '',
    level: params.get('level') || 'all',
    team: 8
  };
  if (state.cat !== 'all' && !ZG.catById[state.cat]) state.cat = 'all';
  if (['all', 'Open', 'Charged', 'Elite'].indexOf(state.level) === -1) state.level = 'all';

  /* chips */
  const allChip = '<button class="chip' + (state.cat === 'all' ? ' is-on' : '') + '" type="button" data-cat="all" aria-pressed="' + (state.cat === 'all') + '"><i style="--c:#151319"></i>All worlds</button>';
  chipsEl.innerHTML = allChip + ZG.CATEGORIES.map(function (c) {
    return '<button class="chip' + (state.cat === c.id ? ' is-on' : '') + '" type="button" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '" style="--c:' + c.color + '"><i></i>' + c.name + '</button>';
  }).join('');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; });
  }

  function filtered() {
    const q = state.q.trim().toLowerCase();
    return ZG.EVENTS.filter(function (e) {
      if (state.cat !== 'all' && e.cat !== state.cat) return false;
      if (state.level !== 'all' && e.level !== state.level) return false;
      if ((MIN[e.team] || 1) > state.team) return false;
      if (q) {
        const hay = (e.name + ' ' + e.blurb + ' ' + e.catName + ' ' + e.stageName + ' ' + e.level + ' ' + e.team).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function card(e) {
    const d = ZG.dayN(e.day);
    const dayShort = e.day === 0 ? 'PRE-FEST' : 'D' + e.day;
    return '<article class="evcard" style="--c:' + e.catColor + '">' +
      '<button class="evcard__hit" type="button" data-ev="' + e.id + '" aria-haspopup="dialog" aria-label="' + esc(e.name) + ' — open the brief">' +
      '<span class="evcard__top"><span class="evcard__cat"><i></i>' + esc(e.catName) + '</span><span>' + e.code + '</span></span>' +
      '<span class="evcard__title">' + esc(e.name) + '</span>' +
      '<span class="evcard__desc">' + esc(e.blurb) + '</span>' +
      '<span class="evcard__meta"><span>' + dayShort + ' · ' + d.dates + '</span><span>' + e.time + '</span><span>' + esc(e.stageName) + '</span><span>' + e.team + '</span></span>' +
      '<span class="evcard__foot"><span class="evcard__lvl"><i></i>' + e.level + '</span><span class="evcard__view">View brief <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 12L12 4M5 4h7v7"/></svg></span></span>' +
      '</button></article>';
  }

  function render() {
    const list = filtered();
    grid.innerHTML = list.map(card).join('');
    countEl.textContent = list.length;
    countLabel.textContent = list.length === ZG.EVENTS.length ? 'events live' : 'of ' + ZG.EVENTS.length + ' events';
    empty.classList.toggle('is-on', list.length === 0);
    grid.style.display = list.length ? '' : 'none';
    // bind
    $$('.evcard__hit', grid).forEach(function (btn) {
      btn.addEventListener('click', function () { openEvent(btn.dataset.ev, btn); });
    });
    syncUrl();
  }

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.cat !== 'all') p.set('category', state.cat);
    if (state.q) p.set('q', state.q);
    if (state.level !== 'all') p.set('level', state.level);
    const s = p.toString();
    history.replaceState(null, '', s ? '?' + s : location.pathname);
  }

  function fmtTeam(n) { return n + (n === 1 ? ' person' : ' people'); }
  function updateRange() {
    const pct = ((state.team - 1) / 7) * 100;
    teamEl.style.setProperty('--fill', pct + '%');
    teamOut.textContent = fmtTeam(state.team);
  }

  chipsEl.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    state.cat = btn.dataset.cat;
    $$('[data-cat]', chipsEl).forEach(function (c) {
      const on = c.dataset.cat === state.cat;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', String(on));
    });
    render();
  });

  levelsEl.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-level]');
    if (!btn) return;
    state.level = btn.dataset.level;
    $$('[data-level]', levelsEl).forEach(function (b) {
      const on = b.dataset.level === state.level;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    render();
  });

  let searchRaf = 0;
  searchEl.value = state.q;
  searchEl.addEventListener('input', function () {
    state.q = searchEl.value;
    if (searchRaf) return;
    searchRaf = requestAnimationFrame(function () { searchRaf = 0; render(); });
  });

  teamEl.addEventListener('input', function () {
    state.team = Number(teamEl.value);
    updateRange();
    render();
  });

  resetBtn.addEventListener('click', function () {
    state.cat = 'all'; state.q = ''; state.level = 'all'; state.team = 8;
    searchEl.value = '';
    teamEl.value = 8;
    updateRange();
    $$('[data-cat]', chipsEl).forEach(function (c) {
      const on = c.dataset.cat === 'all'; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on));
    });
    $$('[data-level]', levelsEl).forEach(function (b) {
      const on = b.dataset.level === 'all'; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on));
    });
    render();
    searchEl.focus();
  });

  function openEvent(id, trigger) {
    const e = ZG.byId[id];
    if (!e) return;
    const d = ZG.dayN(e.day);
    const levelNote = e.level === 'Open'
      ? 'No shortlist. Sign in at the desk and you are in the first round.'
      : e.level === 'Charged'
        ? 'A shortlist of twelve goes through. The rest of the bracket is drawn on the day.'
        : 'Invite-only after the prelims. Bring your finished version, not your first.';
    content.innerHTML =
      '<div class="ev-modal__top"><span class="modal__tag" style="background:' + e.catColor + '">' + e.catName + ' · ' + e.code + '</span><span class="modal__tag">' + e.level + '</span></div>' +
      '<h3 id="evTitle">' + esc(e.name) + '</h3>' +
      '<p class="ev-modal__blurb">' + esc(e.blurb) + '</p>' +
      '<dl class="ev-facts">' +
      '<div><dt>Day</dt><dd>' + d.name + '</dd><dd style="font-family:Commit Mono,monospace;font-size:10px;font-weight:400;color:rgba(21,19,25,.55);margin-top:2px">' + d.dates + '</dd></div>' +
      '<div><dt>Start</dt><dd>' + e.time + '</dd></div>' +
      '<div><dt>Venue</dt><dd>' + e.stageName + '</dd></div>' +
      '<div><dt>Team size</dt><dd>' + e.team + '</dd></div>' +
      '<div><dt>Level</dt><dd>' + e.level + '</dd></div>' +
      '<div><dt>Format</dt><dd>On-site bracket</dd></div>' +
      '</dl>' +
      '<p style="font-size:13.5px;color:rgba(21,19,25,.65);border-left:3px solid ' + e.catColor + ';padding-left:12px;margin-bottom:20px">' + levelNote + '</p>' +
      '<div class="ev-modal__cta"><a class="btn" href="register.html?event=' + encodeURIComponent(e.id) + '">Register for this <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 12L12 4M5 4h7v7"/></svg></a>' +
      '<a class="btn btn--frost" href="schedule.html?day=' + e.day + '&stage=' + e.stage + '">See it on the grid</a>' +
      '<span class="ev-modal__note">Entries close 17 Dec, 13:00</span></div>';
    ZGUI.openModal(modal, { focus: '.modal__close' });
  }

  updateRange();
  render();
})();

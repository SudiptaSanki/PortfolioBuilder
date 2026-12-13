/* Zingara 2026 — registration stepper */
(function () {
  'use strict';
  const $ = ZGUI.$, $$ = ZGUI.$$;
  const form = $('#regForm');
  if (!form) return;
  const panels = [$('#step1'), $('#step2'), $('#step3'), $('#stepPass')];
  const tabs = $$('.step-tab');
  const reviewArea = $('#reviewArea'), passArea = $('#passArea');
  const picksEl = $('#eventPicks'), pickCount = $('#pickCount');
  const sizeEl = $('#fSize'), sizeOut = $('#sizeOut');
  const state = { step: 0, picks: [], pass: null };

  /* ---------- populate ---------- */
  const catSel = $('#fCat');
  catSel.innerHTML = '<option value="">Choose a world</option>' + ZG.CATEGORIES.map(function (c) {
    return '<option value="' + c.id + '">' + c.name + '</option>';
  }).join('');

  let pickInputs = [];
  function renderPicks() {
    const catId = catSel.value;
    const cats = catId && ZG.catById[catId] ? [ZG.catById[catId]] : ZG.CATEGORIES;
    picksEl.innerHTML = cats.map(function (c) {
      const evs = ZG.EVENTS.filter(function (e) { return e.cat === c.id; });
      return '<div style="grid-column:1/-1;display:flex;align-items:center;gap:6px;padding:5px 2px 2px;font-family:\'Commit Mono\',monospace;font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(21,19,25,.42)"><i style="width:6px;height:6px;border-radius:50%;background:' + c.color + ';display:block"></i>' + c.name + '</div>' +
        evs.map(function (e) {
          const on = state.picks.indexOf(e.id) > -1;
          return '<label class="pick' + (on ? ' is-on' : '') + '"><input type="checkbox" value="' + e.id + '"' + (on ? ' checked' : '') + '><i><svg viewBox="0 0 16 16" fill="none" stroke="#151319" stroke-width="2.6"><path d="M3 8l4 4 6-7"/></svg></i><span>' + e.name + '<small>' + e.team + ' · ' + e.level + '</small></span></label>';
        }).join('');
    }).join('');
    pickInputs = $$('input[type="checkbox"]', picksEl);
    pickInputs.forEach(function (inp) {
      inp.addEventListener('change', function () {
        const chosen = pickInputs.filter(function (i) { return i.checked; });
        if (chosen.length > 3) {
          inp.checked = false;
          ZGUI.toast('Three events per team. Deselect one first.');
        }
        state.picks = pickInputs.filter(function (i) { return i.checked; }).map(function (i) { return i.value; });
        syncPickVisuals();
        syncUrl();
      });
    });
    syncPickVisuals();
    const scope = $('#pickScope');
    if (scope) scope.textContent = catId ? (ZG.catById[catId].name + ' only') : 'All worlds';
  }
  function syncPickVisuals() {
    pickInputs.forEach(function (i) {
      const label = i.closest('.pick');
      label.classList.toggle('is-on', i.checked);
      const full = state.picks.length >= 3 && !i.checked;
      i.disabled = full;
      label.style.opacity = full ? '.45' : '';
    });
    pickCount.textContent = state.picks.length + ' / 3';
  }
  catSel.addEventListener('change', function () {
    state.picks = [];
    renderPicks();
    syncUrl();
  });
  renderPicks();

  const preselect = new URLSearchParams(location.search).get('event');
  if (preselect && ZG.byId[preselect]) {
    const ev = ZG.byId[preselect];
    catSel.value = ev.cat;
    state.picks = [preselect];
    renderPicks();
  }

  sizeEl.addEventListener('input', function () {
    sizeOut.textContent = sizeEl.value;
    const pct = ((Number(sizeEl.value) - 1) / 7) * 100;
    sizeEl.style.setProperty('--fill', pct + '%');
  });
  sizeEl.dispatchEvent(new Event('input'));

  /* ---------- rules accordion ---------- */
  $('#rulesAcc').innerHTML = ZG.RULES.map(function (r) {
    return '<details class="acc"><summary>' + r.title + '<span class="plus" aria-hidden="true">+</span></summary><div class="acc__body"><ul>' +
      r.points.slice(0, 3).map(function (p) { return '<li>' + p + '</li>'; }).join('') +
      '</ul><p style="margin:8px 0 0"><a href="index.html#rules" class="review__edit">Read all four rules</a></p></div></details>';
  }).join('');

  /* ---------- validation ---------- */
  const V = {
    college: function (v) { return v.trim().length >= 3; },
    ic: function (v) { return /^[A-Za-z0-9-]{6,12}$/.test(v.trim()); },
    city: function (v) { return v.trim().length >= 2; },
    rep: function (v) { return v.trim().length >= 2; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    phone: function (v) { return v.replace(/\D/g, '').length >= 8; },
    team: function (v) { return v.trim().length >= 3 && v.trim().length <= 40; },
    cat: function (v) { return !!v; }
  };
  const fieldMap = { college: '#fCollege', ic: '#fIc', city: '#fCity', rep: '#fRep', email: '#fEmail', phone: '#fPhone', team: '#fTeam', cat: '#fCat' };

  function fieldEl(key) {
    const input = $(fieldMap[key]);
    return { input: input, wrap: input.closest('.field') };
  }
  function checkField(key, show) {
    const ref = fieldEl(key);
    if (!ref.input) return true;
    const ok = V[key](ref.input.value);
    if (show || ref.input.dataset.touched === '1') {
      ref.wrap.classList.toggle('is-bad', !ok);
      ref.wrap.classList.toggle('is-ok', ok && ref.input.value.trim() !== '');
    }
    return ok;
  }
  Object.keys(fieldMap).forEach(function (key) {
    const ref = fieldEl(key);
    if (!ref.input) return;
    ref.input.addEventListener('blur', function () { ref.input.dataset.touched = '1'; checkField(key, true); });
    ref.input.addEventListener('input', function () {
      if (ref.input.dataset.touched === '1' || ref.wrap.classList.contains('is-bad')) checkField(key, true);
    });
    ref.input.addEventListener('change', function () {
      if (ref.input.dataset.touched === '1' || ref.wrap.classList.contains('is-bad')) checkField(key, true);
    });
  });

  function validateStep(step) {
    let keys = [];
    if (step === 0) keys = ['college', 'ic', 'city', 'rep', 'email', 'phone'];
    if (step === 1) keys = ['team', 'cat'];
    let firstBad = null;
    keys.forEach(function (k) {
      const ok = checkField(k, true);
      if (!ok && !firstBad) firstBad = fieldEl(k).input;
    });
    if (firstBad) { firstBad.focus(); ZGUI.toast('Check the highlighted fields.'); }
    return !firstBad;
  }

  /* ---------- stepper ---------- */
  function show(step) {
    state.step = step;
    panels.forEach(function (p, i) { p.classList.toggle('is-on', i === step); });
    tabs.forEach(function (t, i) {
      t.classList.toggle('is-on', i === Math.min(step, 2));
      t.classList.toggle('is-done', step > i || step === 3);
      t.setAttribute('aria-selected', String(i === Math.min(step, 2)));
    });
    if (step === 2) buildReview();
  }
  $$('[data-next]').forEach(function (b) {
    b.addEventListener('click', function () {
      const target = Number(b.dataset.next);
      if (validateStep(state.step)) show(target);
    });
  });
  $$('[data-back]').forEach(function (b) {
    b.addEventListener('click', function () {
      show(Math.max(0, Number(b.dataset.back)));
      const card = document.querySelector('.reg-card');
      if (card) card.scrollIntoView({ behavior: ZGUI.reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      const target = Number(t.dataset.step);
      if (target < state.step || state.step === 3) { show(target); return; }
      if (target > state.step) {
        if (state.step === 0 && !validateStep(0)) return;
        if (state.step === 1 && !validateStep(1)) return;
        show(target);
      }
    });
  });

  /* ---------- review ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
  function pickNames() {
    return state.picks.map(function (id) { return ZG.byId[id] ? ZG.byId[id].name : id; });
  }
  function buildReview() {
    const val = function (id) { return $(id).value.trim(); };
    const cat = ZG.catById[catSel.value];
    reviewArea.innerHTML =
      '<dl class="review">' +
      '<div class="review__row"><dt>College</dt><dd>' + esc(val('#fCollege')) + '<small>' + esc(val('#fCity')) + ' · IC ' + esc(val('#fIc')) + '</small></dd></div>' +
      '<div class="review__row"><dt>Representative</dt><dd>' + esc(val('#fRep')) + '<small>' + esc(val('#fEmail')) + ' · ' + esc(val('#fPhone')) + '</small></dd></div>' +
      '<div class="review__row"><dt>Team</dt><dd>' + esc(val('#fTeam')) + '<small>' + sizeEl.value + ' people · ' + (cat ? cat.name : '—') + '</small></dd></div>' +
      '<div class="review__row"><dt>Events</dt><dd>' + (pickNames().length ? pickNames().map(esc).join(', ') : 'No events picked yet') + '<small>' + (pickNames().length ? 'You can add one more at the desk' : 'Pick events in step 02, or add them at the desk') + '</small></dd></div>' +
      '</dl>' +
      '<div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:14px">' +
      '<button class="review__edit" type="button" data-edit="0">Edit college</button>' +
      '<button class="review__edit" type="button" data-edit="1">Edit team</button>' +
      '</div>';
    $$('[data-edit]', reviewArea).forEach(function (b) {
      b.addEventListener('click', function () { show(Number(b.dataset.edit)); });
    });
  }

  /* ---------- pass ---------- */
  const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function refCode() {
    let out = '';
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint32Array(4);
      window.crypto.getRandomValues(arr);
      for (let i = 0; i < 4; i++) out += ALPHA[arr[i] % ALPHA.length];
    } else {
      for (let i = 0; i < 4; i++) out += ALPHA[Math.floor(Math.random() * ALPHA.length)];
    }
    return 'ZNG-26-' + out;
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry(seed) {
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function qrSvg(seedStr) {
    const n = 25, cell = 4, rand = mulberry(hashStr(seedStr));
    const grid = [];
    for (let y = 0; y < n; y++) { grid.push([]); for (let x = 0; x < n; x++) grid[y].push(rand() > .52 ? 1 : 0); }
    function finder(x0, y0) {
      for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
        const edge = x === 0 || x === 6 || y === 0 || y === 6;
        const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        grid[y0 + y][x0 + x] = (edge || core) ? 1 : 0;
      }
    }
    finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
    for (let i = 8; i < n - 8; i++) { grid[6][i] = i % 2 === 0 ? 1 : 0; grid[i][6] = i % 2 === 0 ? 1 : 0; }
    let rects = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (grid[y][x]) rects += '<rect x="' + (x * cell) + '" y="' + (y * cell) + '" width="' + cell + '" height="' + cell + '"/>';
    return '<svg viewBox="0 0 100 100" shape-rendering="crispEdges" role="img" aria-label="Pass QR code"><rect width="100" height="100" fill="#F4F6FA"/><g fill="#151319">' + rects + '</g></svg>';
  }

  function generate() {
    const cRules = $('#cRules'), cTrue = $('#cTrue');
    let bad = false;
    if (!cRules.checked) { cRules.closest('.check').classList.add('is-bad'); bad = true; }
    if (!cTrue.checked) { cTrue.closest('.check').classList.add('is-bad'); bad = true; }
    if (bad) { ZGUI.toast('Tick both boxes to generate the pass.'); return; }
    if (!validateStep(0) || !validateStep(1)) { show(0); return; }

    const ref = refCode();
    const name = $('#fRep').value.trim();
    const team = $('#fTeam').value.trim();
    const college = $('#fCollege').value.trim();
    const cat = ZG.catById[catSel.value];
    const events = pickNames();
    state.pass = ref;

    passArea.innerHTML =
      '<div class="pass-wrap">' +
      '<div class="pass">' +
      '<span class="pass__glow" aria-hidden="true"></span>' +
      '<div class="pass__head"><div class="pass__brand">ZINGARA 26<small>KALEIDOS · FESTIVAL PASS</small></div><span class="pass__status"><i></i>CONFIRMED</span></div>' +
      '<div class="pass__body"><div>' +
      '<p class="pass__name">' + esc(name) + '</p>' +
      '<p class="pass__team">' + esc(team) + ' · ' + esc(college) + '</p>' +
      '<span class="pass__ref"><small>Pass reference</small><b id="passRef">' + ref + '</b></span>' +
      '</div><div class="pass__qr">' + qrSvg(ref + name + team) + '</div></div>' +
      '<div class="pass__foot"><span>18—22 DEC 2026 · NORTH QUAD</span><span>' + (cat ? cat.name.toUpperCase() : 'ALL WORLDS') + ' · ' + sizeEl.value + ' PEOPLE</span></div>' +
      '<span class="pass__notch pass__notch--l"></span><span class="pass__notch pass__notch--r"></span>' +
      '</div>' +
      '<div class="pass-actions"><button class="btn" type="button" id="copyRef">Copy reference</button>' +
      '<button class="btn btn--ghost" type="button" id="printPass">Print pass</button>' +
      '<button class="btn btn--ghost" type="button" id="editPass">Edit details</button></div>' +
      '<p class="pass-note">This is a demo pass generated in your browser. No data leaves this page. Show the reference and a physical student ID at the North Quad desk. ' +
      (events.length ? 'Events: ' + events.map(esc).join(', ') + '.' : 'No events attached yet.') + '</p>' +
      '<div style="margin-top:18px;display:flex;gap:12px;flex-wrap:wrap;align-items:center"><a class="link-arrow" href="schedule.html">See the full schedule <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 8h12M10 4l4 4-4 4"/></svg></a><button class="review__edit" type="button" id="restart">Register another team</button></div>' +
      '</div>';

    show(3);
    setTimeout(function () { var pa = $('#passArea'); if (pa) pa.scrollIntoView({ behavior: ZGUI.reduce ? 'auto' : 'smooth', block: 'start' }); }, 90);
    $('#copyRef').addEventListener('click', function () {
      ZGUI.copyText(ref).then(function () { ZGUI.toast('Reference ' + ref + ' copied'); });
    });
    $('#printPass').addEventListener('click', function () { window.print(); });
    $('#editPass').addEventListener('click', function () { show(2); });
    $('#restart').addEventListener('click', function () {
      form.reset();
      pickInputs.forEach(function (i) { i.checked = false; i.disabled = false; i.closest('.pick').classList.remove('is-on'); i.closest('.pick').style.opacity = ''; });
      state.picks = [];
      pickCount.textContent = '0 / 3';
      $$('.field').forEach(function (f) { f.classList.remove('is-bad', 'is-ok'); });
      $$('.check').forEach(function (c) { c.classList.remove('is-bad'); });
      $$('input[data-touched]').forEach(function (i) { delete i.dataset.touched; });
      sizeEl.value = 4; sizeEl.dispatchEvent(new Event('input'));
      passArea.innerHTML = '';
      show(0);
      form.scrollIntoView({ behavior: ZGUI.reduce ? 'auto' : 'smooth', block: 'start' });
    });
    confetti();
  }

  $('#genPass').addEventListener('click', generate);
  form.addEventListener('submit', function (e) { e.preventDefault(); });

  /* clear consent error as soon as ticked */
  [$('#cRules'), $('#cTrue')].forEach(function (c) {
    c.addEventListener('change', function () { if (c.checked) c.closest('.check').classList.remove('is-bad'); });
  });

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.picks[0]) p.set('event', state.picks[0]);
    history.replaceState(null, '', p.toString() ? '?' + p.toString() : location.pathname);
  }

  /* ---------- confetti ---------- */
  function confetti() {
    if (ZGUI.reduce) return;
    const c = document.createElement('canvas');
    c.className = 'confetti';
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    let w = c.width = window.innerWidth, h = c.height = window.innerHeight;
    const colors = ['#EC4899', '#06B6D4', '#C8FF00', '#FFD849', '#F58BD1', '#FF6035', '#F4F6FA'];
    const parts = [];
    for (let i = 0; i < 150; i++) {
      const a = Math.random() * Math.PI * 2, sp = 4 + Math.random() * 11;
      parts.push({ x: w / 2, y: h * .58, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 6, g: .22 + Math.random() * .16, r: 3 + Math.random() * 5, rot: Math.random() * 6, vr: (Math.random() - .5) * .3, c: colors[i % colors.length], life: 1 });
    }
    let t0 = performance.now();
    function tick(now) {
      const dt = Math.min(32, now - t0) / 16.67; t0 = now;
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      parts.forEach(function (p) {
        p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; p.life -= .006 * dt;
        if (p.y > h + 30 || p.life <= 0) return;
        alive = true;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r * .5, p.r * 2, p.r);
        ctx.restore();
      });
      if (alive && now - t0 < 6000) requestAnimationFrame(tick);
      else c.remove();
    }
    requestAnimationFrame(tick);
    window.addEventListener('resize', function resizeOnce() {
      w = c.width = window.innerWidth; h = c.height = window.innerHeight;
      window.removeEventListener('resize', resizeOnce);
    });
  }

  show(0);
  if (preselect) {
    // a shared event link drops the visitor straight into the team step's picker
    setTimeout(function () { ZGUI.toast('Event added to your picks'); }, 300);
  }
})();

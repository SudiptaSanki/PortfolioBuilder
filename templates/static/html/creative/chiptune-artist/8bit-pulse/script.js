/* 8BIT PULSE — interactions.
   Audio exists ONLY inside the player, and only after a visitor
   presses play: the trade is synthesised sound, so the synth is the
   portfolio — but nothing autoplays and nothing plays on hover.
   (The stub's hover arpeggiator was deleted on exactly that rule.) */
document.documentElement.classList.add('js');

/* View-transition aborts surface as unhandled InvalidStateError
   rejections; swallow only that exact class (proven pattern). */
window.addEventListener('unhandledrejection', function (e) {
  var r = e.reason;
  if (r && r.name === 'InvalidStateError' && /Transition was aborted/.test(r.message || '')) {
    e.preventDefault();
  }
});

/* ---------- mobile nav ---------- */
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('mobile-nav');
  if (!btn || !nav) return;
  var open = false;
  function setNav(state, moveFocus) {
    open = state;
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('nav-locked', open);
    if (moveFocus === false) return;
    if (open) { var f = nav.querySelector('a'); if (f) f.focus(); }
    else { btn.focus(); }
  }
  btn.addEventListener('click', function () { setNav(!open); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false, false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) setNav(false); });
  window.addEventListener('resize', function () { if (open && window.innerWidth > 860) setNav(false, false); });
})();

/* ---------- reveal on scroll (reading order only) ---------- */
(function () {
  var items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
})();

/* =====================================================================
   THE PLAYER — a 4-channel tracker, played by a Web Audio synth.
   Patterns are real note data composed for this page. PU1/PU2 are
   square waves, TRI is the triangle bass, NOISE is filtered noise —
   the same four voices the hardware has, with the same limits.
   ===================================================================== */
(function () {
  var root = document.getElementById('player');
  if (!root) return;

  var TRACKS = [
    {
      title: 'Neon Cartographer', chip: 'Game Boy · DMG', bpm: 132,
      game: 'Starfall Drift — overworld theme', full: '1:48',
      pu1: ['C5','-','E5','-','G5','-','E5','-','A5','-','G5','-','E5','-','C5','-','D5','-','F5','-','A5','-','F5','-','G5','-','E5','-','D5','-','-','-'],
      pu2: ['C4','-','E4','-','G4','-','E4','-','C4','-','E4','-','G4','-','E4','-','F4','-','A4','-','C5','-','A4','-','G4','-','B4','-','D5','-','B4','-'],
      tri: ['C2','-','-','-','G2','-','-','-','A2','-','-','-','G2','-','-','-','F2','-','-','-','C3','-','-','-','G2','-','-','-','B2','-','-','-'],
      noi: ['-','-','H','-','S','-','H','-','-','-','H','-','S','-','H','H','-','-','H','-','S','-','H','-','-','-','H','-','S','-','H','-']
    },
    {
      title: 'Boss Pattern 04', chip: 'NES · 2A03', bpm: 168,
      game: 'Graveyard Kart — boss battle', full: '0:57',
      pu1: ['D5','D5','-','D5','-','-','F5','-','D5','D5','-','D5','-','C5','-','-','D5','D5','-','D5','-','-','F5','-','G5','-','F5','-','E5','-','C5','-'],
      pu2: ['D4','F4','A4','F4','D4','F4','A4','F4','D4','F4','A4','F4','C4','E4','G4','E4','D4','F4','A4','F4','D4','F4','A4','F4','E4','G4','B4','G4','F4','A4','D5','-'],
      tri: ['D2','-','D2','D3','D2','-','D2','-','D2','-','D2','D3','C2','-','C2','-','D2','-','D2','D3','D2','-','D2','-','E2','-','E2','-','F2','-','E2','-'],
      noi: ['H','-','H','H','S','-','H','-','H','-','H','H','S','-','H','H','H','-','H','H','S','-','H','-','H','-','H','H','S','S','H','-']
    },
    {
      title: 'Harbour Lights', chip: 'Game Boy · DMG', bpm: 96,
      game: 'Tidemill — town theme', full: '2:12',
      pu1: ['G4','-','-','B4','-','-','D5','-','-','-','B4','-','A4','-','-','-','E5','-','-','D5','-','-','B4','-','C5','-','A4','-','G4','-','-','-'],
      pu2: ['G3','=','=','=','=','=','=','=','E3','=','=','=','=','=','=','=','C3','=','=','=','=','=','=','=','D3','=','=','=','B2','=','=','='],
      tri: ['G2','-','-','-','-','-','-','-','E2','-','-','-','-','-','-','-','C2','-','-','-','-','-','-','-','D2','-','-','-','G2','-','-','-'],
      noi: ['-','-','-','-','S','-','-','-','-','-','-','-','S','-','-','H','-','-','-','-','S','-','-','-','-','-','H','-','S','-','-','-']
    },
    {
      title: 'Void Runner', chip: 'NES · 2A03', bpm: 176,
      game: 'Void Runner — stage 3 (in production)', full: '1:21',
      pu1: ['A4','-','A4','C5','-','A4','-','E5','-','A4','-','D5','-','C5','B4','-','A4','-','A4','C5','-','A4','-','E5','-','F5','-','E5','-','D5','B4','-'],
      pu2: ['A3','A4','A3','A4','A3','A4','A3','A4','F3','F4','F3','F4','G3','G4','G3','G4','A3','A4','A3','A4','A3','A4','A3','A4','F3','F4','G3','G4','E3','E4','B3','B4'],
      tri: ['A1','-','A1','-','A1','-','A1','-','F1','-','F1','-','G1','-','G1','-','A1','-','A1','-','A1','-','A1','-','F1','-','G1','-','E1','-','E1','-'],
      noi: ['H','H','H','-','S','H','H','-','H','H','H','-','S','-','H','H','H','H','H','-','S','H','H','-','H','H','H','H','S','-','S','-']
    },
    {
      title: 'Save Room', chip: 'Game Boy · DMG', bpm: 72,
      game: 'Catalogue — ambient loop, licence available', full: '3:04',
      pu1: ['C5','=','=','=','=','=','=','-','G4','=','=','=','=','=','=','-','Eb5','=','=','=','=','=','=','-','D5','=','=','=','C5','=','-','-'],
      pu2: ['-','-','G4','-','-','-','Eb4','-','-','-','C4','-','-','-','-','-','-','-','Bb4','-','-','-','G4','-','-','-','Eb4','-','-','-','-','-'],
      tri: ['C2','=','=','=','=','=','=','=','Ab1','=','=','=','=','=','=','=','Eb2','=','=','=','=','=','=','=','G1','=','=','=','=','=','=','='],
      noi: ['-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-','-']
    },
    {
      title: 'Title Screen (Starfall Drift)', chip: 'Game Boy · DMG', bpm: 120,
      game: 'Starfall Drift — title', full: '0:38',
      pu1: ['F5','-','-','-','A5','-','-','-','C6','-','-','A5','-','F5','-','-','Bb5','-','-','-','A5','-','G5','-','F5','-','-','-','-','-','-','-'],
      pu2: ['F4','-','A4','-','C5','-','A4','-','F4','-','A4','-','C5','-','-','-','D5','-','C5','-','Bb4','-','A4','-','F4','-','-','-','-','-','-','-'],
      tri: ['F2','-','-','-','F2','-','-','-','Bb1','-','-','-','C2','-','-','-','Bb1','-','-','-','C2','-','-','-','F1','-','-','-','F2','-','-','-'],
      noi: ['-','-','-','-','S','-','-','-','-','-','-','-','S','-','H','-','-','-','-','-','S','-','-','-','-','-','H','-','-','-','-','-']
    }
  ];
  var CH = [
    { id: 'pu1', label: 'PU1', role: 'lead' },
    { id: 'pu2', label: 'PU2', role: 'harmony' },
    { id: 'tri', label: 'TRI', role: 'bass' },
    { id: 'noi', label: 'NOI', role: 'drums' }
  ];
  var STEPS = 32;

  /* --- note maths --- */
  var SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function freq(token) {
    var m = /^([A-G])([b#])?(\d)$/.exec(token);
    if (!m) return 0;
    var semi = SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    var midi = (parseInt(m[3], 10) + 1) * 12 + semi;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }
  function hex(n) { return ('0' + n.toString(16)).slice(-2).toUpperCase(); }

  /* --- build the grid --- */
  var grid = document.getElementById('tracker');
  var headRow = document.createElement('div');
  headRow.className = 'tk-head';
  var corner = document.createElement('div');
  corner.className = 'tk-chan'; corner.textContent = 'CH\\STP';
  headRow.appendChild(corner);
  var stepEls = [];
  for (var s = 0; s < STEPS; s++) {
    var st = document.createElement('div');
    st.className = 'tk-step' + (s % 4 === 0 ? ' beat' : '');
    st.textContent = hex(s);
    headRow.appendChild(st);
    stepEls.push(st);
  }
  grid.appendChild(headRow);
  var rowEls = {}, cellEls = {};
  CH.forEach(function (ch) {
    var row = document.createElement('div');
    row.className = 'tk-row'; row.dataset.ch = ch.id; row.id = 'row-' + ch.id;
    var lab = document.createElement('div');
    lab.className = 'tk-chan'; lab.textContent = ch.label;
    row.appendChild(lab);
    cellEls[ch.id] = [];
    for (var i = 0; i < STEPS; i++) {
      var c = document.createElement('div');
      c.className = 'cell';
      row.appendChild(c);
      cellEls[ch.id].push(c);
    }
    grid.appendChild(row);
    rowEls[ch.id] = row;
  });

  function renderPattern(t) {
    CH.forEach(function (ch) {
      var pat = t[ch.id];
      for (var i = 0; i < STEPS; i++) {
        var tok = pat[i];
        var cell = cellEls[ch.id][i];
        cell.classList.toggle('on', tok !== '-' && tok !== '=');
        cell.textContent = (tok === '-' || tok === '=') ? '' : tok;
      }
    });
  }

  /* --- transport state --- */
  var npTitle = document.getElementById('np-title');
  var npMeta = document.getElementById('np-meta');
  var roStep = document.getElementById('ro-step');
  var roBar = document.getElementById('ro-bar');
  var roState = document.getElementById('ro-state');
  var playBtn = document.getElementById('btn-play');
  var stopBtn = document.getElementById('btn-stop');
  var rows = Array.prototype.slice.call(document.querySelectorAll('.track-row'));

  var current = 0;
  var playing = false;
  var ctx = null, master = null, chanGain = {}, noiseBuf = null;
  var timer = null, nextTime = 0, step = 0, bar = 1, hlTimers = [];
  var muted = { pu1: false, pu2: false, tri: false, noi: false };

  function loadTrack(i, autoplay) {
    current = i;
    var t = TRACKS[i];
    npTitle.textContent = t.title;
    npMeta.textContent = t.chip + ' · ' + t.bpm + ' BPM · ' + t.game;
    renderPattern(t);
    rows.forEach(function (r, j) {
      r.setAttribute('aria-pressed', j === i ? 'true' : 'false');
      r.querySelector('.t-play').textContent = (j === i && playing) ? 'PLAYING' : '▶ PLAY';
    });
    clearHighlight();
    roStep.textContent = '00';
    roBar.textContent = '1';
    if (autoplay) start();
  }

  function ensureCtx() {
    if (ctx) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.55; /* modest by default */
    master.connect(ctx.destination);
    CH.forEach(function (ch) {
      var g = ctx.createGain();
      g.gain.value = muted[ch.id] ? 0 : 1;
      g.connect(master);
      chanGain[ch.id] = g;
    });
    var len = ctx.sampleRate;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }

  function tone(chId, f, t, dur) {
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = chId === 'tri' ? 'triangle' : 'square';
    osc.frequency.value = f;
    if (chId === 'pu2') osc.detune.value = 4;
    var peak = chId === 'tri' ? 0.30 : chId === 'pu2' ? 0.11 : 0.15;
    g.gain.setValueAtTime(peak, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g); g.connect(chanGain[chId]);
    osc.start(t); osc.stop(t + dur + 0.02);
  }
  function noise(kind, t) {
    var src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.playbackRate.value = kind === 'H' ? 1.6 : 1.0;
    var flt = ctx.createBiquadFilter();
    if (kind === 'H') { flt.type = 'highpass'; flt.frequency.value = 6500; }
    else { flt.type = 'bandpass'; flt.frequency.value = 1800; flt.Q.value = 0.9; }
    var g = ctx.createGain();
    var dur = kind === 'H' ? 0.04 : 0.11;
    g.gain.setValueAtTime(kind === 'H' ? 0.16 : 0.26, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(chanGain.noi);
    src.start(t); src.stop(t + dur + 0.02);
  }

  function scheduleStep(stp, t) {
    var tr = TRACKS[current];
    var stepDur = 60 / tr.bpm / 4;
    CH.forEach(function (ch) {
      var pat = tr[ch.id];
      var tok = pat[stp];
      if (tok === '-' || tok === '=') return;
      if (ch.id === 'noi') { noise(tok, t); return; }
      var hold = 1, k = stp + 1;
      while (k < STEPS && pat[k] === '=') { hold++; k++; }
      tone(ch.id, freq(tok), t, stepDur * hold * 0.95);
    });
    var delay = Math.max(0, (t - ctx.currentTime) * 1000);
    hlTimers.push(setTimeout(function () { highlight(stp); }, delay));
  }
  function scheduler() {
    var tr = TRACKS[current];
    var stepDur = 60 / tr.bpm / 4;
    while (nextTime < ctx.currentTime + 0.12) {
      scheduleStep(step, nextTime);
      nextTime += stepDur;
      step++;
      if (step >= STEPS) { step = 0; bar++; }
    }
  }
  function highlight(stp) {
    stepEls.forEach(function (el, i) { el.classList.toggle('now', i === stp); });
    CH.forEach(function (ch) {
      cellEls[ch.id].forEach(function (el, i) { el.classList.toggle('now', i === stp); });
    });
    roStep.textContent = hex(stp);
    roBar.textContent = String(bar);
    var sc = document.querySelector('.tracker-scroll');
    var cell = cellEls.pu1[stp];
    if (sc && cell) {
      var target = cell.offsetLeft - sc.clientWidth / 2;
      if (Math.abs(sc.scrollLeft - target) > 40) sc.scrollLeft = Math.max(0, target);
    }
  }
  function clearHighlight() {
    stepEls.forEach(function (el) { el.classList.remove('now'); });
    CH.forEach(function (ch) { cellEls[ch.id].forEach(function (el) { el.classList.remove('now'); }); });
  }

  function start() {
    ensureCtx();
    if (ctx.state === 'suspended') ctx.resume();
    stop(true);
    playing = true;
    step = 0; bar = 1;
    nextTime = ctx.currentTime + 0.06;
    timer = setInterval(scheduler, 25);
    roState.textContent = 'PLAYING';
    playBtn.textContent = '▶ PLAYING';
    rows.forEach(function (r, j) {
      r.querySelector('.t-play').textContent = j === current ? 'PLAYING' : '▶ PLAY';
    });
  }
  function stop(silent) {
    if (timer) { clearInterval(timer); timer = null; }
    hlTimers.forEach(clearTimeout); hlTimers = [];
    playing = false;
    clearHighlight();
    roStep.textContent = '00'; roBar.textContent = '1';
    roState.textContent = 'STOPPED';
    playBtn.textContent = '▶ PLAY';
    rows.forEach(function (r) { r.querySelector('.t-play').textContent = '▶ PLAY'; });
  }

  playBtn.addEventListener('click', start);
  stopBtn.addEventListener('click', function () { stop(); });
  rows.forEach(function (r, j) {
    r.addEventListener('click', function () {
      if (j === current && playing) return;
      loadTrack(j, true);
    });
  });
  document.querySelectorAll('.chan-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var id = b.getAttribute('data-ch');
      muted[id] = !muted[id];
      b.setAttribute('aria-pressed', muted[id] ? 'true' : 'false');
      b.querySelector('.chan-state').textContent = muted[id] ? 'MUTED' : 'ON';
      rowEls[id].classList.toggle('muted', muted[id]);
      if (chanGain[id]) chanGain[id].gain.setTargetAtTime(muted[id] ? 0 : 1, ctx.currentTime, 0.01);
    });
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });

  loadTrack(0, false);

  /* probe hook: lets the touch protocol assert real audio state */
  window.__pulse = {
    state: function () {
      return {
        playing: playing,
        track: current,
        step: parseInt(roStep.textContent, 16) || 0,
        ctxState: ctx ? ctx.state : 'none',
        muted: { pu1: muted.pu1, pu2: muted.pu2, tri: muted.tri, noi: muted.noi },
        gains: ctx ? {
          pu1: chanGain.pu1.gain.value, pu2: chanGain.pu2.gain.value,
          tri: chanGain.tri.gain.value, noi: chanGain.noi.gain.value
        } : null
      };
    }
  };
})();

/* ---------- enquiry form ---------- */
(function () {
  var form = document.getElementById('enquiry-form');
  if (!form) return;
  var done = document.getElementById('confirmation');
  function field(name) { return form.querySelector('[name="' + name + '"]'); }
  function setInvalid(input, bad) {
    var wrap = input.closest('.field');
    if (wrap) {
      var err = wrap.querySelector('.err');
      if (err) err.classList.toggle('show', bad);
    }
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    return !bad;
  }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
  function validate() {
    var ok = true, firstBad = null;
    var name = field('name'), email = field('email'),
        type = field('type'), message = field('message');
    [[name, name.value.trim().length >= 2],
     [email, validEmail(email.value.trim())],
     [type, type.value !== ''],
     [message, message.value.trim().length >= 10]
    ].forEach(function (pair) {
      var good = setInvalid(pair[0], !pair[1]);
      if (!good) { ok = false; if (!firstBad) firstBad = pair[0]; }
    });
    if (firstBad) firstBad.focus();
    return ok;
  }
  ['name', 'email', 'type', 'message'].forEach(function (n) {
    var input = field(n);
    if (input) {
      input.addEventListener('input', function () { setInvalid(input, false); });
      input.addEventListener('change', function () { setInvalid(input, false); });
    }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;
    var ref = 'PL-2026-' + Math.floor(100 + Math.random() * 900);
    done.querySelector('.ref').textContent = 'Reference ' + ref;
    done.querySelector('.sum').textContent =
      'Thank you, ' + field('name').value.trim().split(' ')[0] + '. Your ' +
      field('type').value + ' enquiry has been noted on this page. ' +
      'This demonstration form sends and stores nothing — to reach the studio for real, ' +
      'email hello@8bitpulse.example and quote the reference above.';
    form.style.display = 'none';
    done.classList.add('show');
    done.setAttribute('tabindex', '-1');
    done.focus();
  });
  var again = document.getElementById('send-another');
  if (again) again.addEventListener('click', function () {
    form.reset();
    form.style.display = '';
    done.classList.remove('show');
    field('name').focus();
  });
})();

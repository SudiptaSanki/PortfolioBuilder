/* Grand Harmonics — interactions.
   Sound ruling (owner's need-test): a concert pianist IS a sound
   profession, so sound is permitted — but only user-started, never
   autoplay, never hover-triggered. The stub's hover piano is deleted.
   All audio is Web Audio synthesis of public-domain scores, created
   lazily on the first deliberate tap/click. Nothing sounds before that. */
document.documentElement.classList.add('js');

/* View-transition aborts surface as unhandled InvalidStateError
   rejections in some browsers; swallow exactly that class, nothing else. */
window.addEventListener('unhandledrejection', function (e) {
  var r = e.reason;
  if (r && r.name === 'InvalidStateError' && /Transition was aborted/.test(r.message || '')) {
    e.preventDefault();
  }
});

/* ---------- mobile contents panel ---------- */
(function () {
  var btn = document.querySelector('.contents-btn');
  var panel = document.getElementById('contents-panel');
  if (!btn || !panel) return;
  var open = false;
  function setPanel(state, moveFocus) {
    open = state;
    panel.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (moveFocus === false) return;
    if (open) {
      var first = panel.querySelector('a');
      if (first) first.focus();
    } else {
      btn.focus();
    }
  }
  btn.addEventListener('click', function () { setPanel(!open); });
  panel.addEventListener('click', function (e) {
    if (e.target.closest('a')) setPanel(false, false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && open) setPanel(false);
  });
  window.addEventListener('resize', function () {
    if (open && window.innerWidth > 860) setPanel(false, false);
  });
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
  }, { threshold: 0.1 });
  items.forEach(function (el) { io.observe(el); });
})();

/* ================================================================
   The piano — additive synthesis: fundamental + four partials with
   slight inharmonicity, register-dependent decay, gentle stereo
   placement by pitch. One shared context, created on first use.
   ================================================================ */
var actx = null, master = null;
function ensureCtx() {
  if (!actx) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
    master = actx.createGain();
    master.gain.value = 0.9;
    var comp = actx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.ratio.value = 6;
    master.connect(comp); comp.connect(actx.destination);
  }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}
function midiHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
var PARTIALS = [[1, 1], [2, 0.42], [3, 0.16], [4.003, 0.06], [5.01, 0.025]];
function tone(midi, when, lenSec, vel, dest, decayOverride) {
  var f = midiHz(midi);
  var decay = decayOverride || Math.min(3.6, Math.max(1.5, 3.4 - (midi - 38) * 0.022));
  var ring = Math.max(decay, lenSec);
  var out = actx.createGain(); out.gain.value = 1;
  if (window.StereoPannerNode) {
    var pan = actx.createStereoPanner();
    pan.pan.value = Math.max(-0.4, Math.min(0.4, (midi - 60) / 30 * 0.35));
    out.connect(pan); pan.connect(dest);
  } else {
    out.connect(dest);
  }
  PARTIALS.forEach(function (p) {
    var osc = actx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = f * p[0];
    var g = actx.createGain();
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(vel * p[1], when + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, when + ring);
    osc.connect(g); g.connect(out);
    osc.start(when); osc.stop(when + ring + 0.05);
  });
}

/* ================================================================
   Listening-room repertoire — real excerpts from public-domain
   scores, encoded note by note. Events: [midi, startBeat, lenBeats,
   velocity]; each track sets its own seconds-per-beat.
   ================================================================ */
function buildBach() {
  // Prelude in C major, BWV 846 — bars 1–8, broken-chord figures.
  var figs = [
    [60, 64, 67, 72, 76], [60, 62, 69, 74, 77], [59, 62, 67, 74, 77],
    [60, 64, 67, 72, 76], [60, 64, 69, 76, 81], [60, 62, 66, 69, 74],
    [59, 62, 67, 74, 79], [60, 64, 67, 72, 76]
  ];
  var ev = [];
  figs.forEach(function (f, bar) {
    for (var rep = 0; rep < 2; rep++) {
      var slots = [f[0], f[1], f[2], f[3], f[4], f[2], f[3], f[4]];
      slots.forEach(function (n, i) {
        var slot = bar * 16 + rep * 8 + i;
        ev.push([n, slot * 0.25, 0.25, i === 0 ? 0.8 : (i === 4 ? 0.72 : 0.6)]);
      });
    }
  });
  [48, 55, 60, 64, 67].forEach(function (n, i) {
    ev.push([n, 32, 4, i === 0 ? 0.55 : 0.45]);
  });
  return ev;
}
function buildMoonlight() {
  // Sonata Op. 27 No. 2, I — bars 1–4, triplet arpeggios over octaves.
  var pats = [[56, 61, 64], [56, 61, 64], [57, 61, 64], [56, 61, 64]];
  var bass = [[37, 49], [37, 49], [33, 45], [37, 49]];
  var ev = [];
  pats.forEach(function (p, bar) {
    bass[bar].forEach(function (n) { ev.push([n, bar * 4, 4, 0.5]); });
    for (var g = 0; g < 12; g++) {
      ev.push([p[g % 3], bar * 4 + g / 3, 0.34, g % 3 === 0 ? 0.47 : 0.4]);
    }
  });
  [49, 56, 61, 64].forEach(function (n) { ev.push([n, 16, 4, 0.44]); });
  return ev;
}
function buildElise() {
  // Bagatelle WoO 59 ("Für Elise") — opening and the F-major phrase.
  var ev = [];
  var RH = [
    [76, 0, 1, .8], [75, 1, 1, .7],
    [76, 2, 1, .8], [75, 3, 1, .7], [76, 4, 1, .8], [71, 5, 1, .65], [74, 6, 1, .7], [72, 7, 1, .75],
    [69, 8, 2, .8], [71, 12, 2, .7], [72, 16, 2, .75], [71, 20, 2, .7],
    [76, 24, 1, .8], [75, 25, 1, .7],
    [76, 26, 1, .8], [75, 27, 1, .7], [76, 28, 1, .8], [71, 29, 1, .65], [74, 30, 1, .7], [72, 31, 1, .75],
    [69, 32, 2, .8], [71, 36, 2, .7],
    [72, 40, 1, .75], [71, 41, 1, .65], [69, 42, 1, .7],
    [67, 43, 1, .6], [69, 44, 1, .65], [71, 45, 1, .7],
    [72, 46, 1, .75], [74, 47, 1, .7], [76, 48, 1, .8],
    [67, 49, 1, .6], [69, 50, 1, .65], [71, 51, 1, .7],
    [72, 52, 2, .8], [71, 56, 2, .7],
    [76, 60, 1, .8], [75, 61, 1, .7],
    [76, 62, 1, .8], [75, 63, 1, .7], [76, 64, 1, .8], [71, 65, 1, .65], [74, 66, 1, .7], [72, 67, 1, .75],
    [69, 68, 3, .85]
  ];
  RH.forEach(function (n) { ev.push(n); });
  function arp(start, count, pat) {
    for (var i = 0; i < count; i++) ev.push([pat[i % 3], start + i, 1, 0.36]);
  }
  var Am = [45, 52, 57], E = [40, 52, 56], F = [41, 53, 57], C = [48, 55, 64];
  arp(0, 12, Am); arp(12, 4, E); arp(16, 4, Am); arp(20, 4, E);
  arp(24, 12, Am); arp(36, 4, E); arp(40, 3, F); arp(43, 3, E);
  arp(46, 3, C); arp(49, 3, E); arp(52, 4, Am); arp(56, 4, E); arp(60, 8, Am);
  ev.push([45, 68, 4, 0.45]); ev.push([52, 68, 4, 0.35]);
  return ev;
}
function buildGymnopedie() {
  // Gymnopédie No. 1 — opening: alternating maj7 chords, then the melody.
  var ev = [];
  function bar(b, kind) {
    var s = b * 3;
    if (kind === 'G') {
      ev.push([43, s, 3, .5], [55, s, 3, .28], [59, s, 3, .34], [62, s, 3, .3], [66, s, 3, .3]);
    } else {
      ev.push([38, s, 3, .5], [50, s, 3, .28], [54, s, 3, .34], [57, s, 3, .3], [61, s, 3, .3]);
    }
  }
  for (var b = 0; b < 10; b++) bar(b, b % 2 === 0 ? 'G' : 'D');
  var mel = [
    [78, 6, 2, .6], [76, 8, 1, .5],
    [74, 9, 2, .55], [73, 11, 1, .5],
    [74, 12, 3, .5],
    [76, 15, 1, .5], [78, 16, 2, .55],
    [76, 18, 2, .5], [74, 20, 1, .46],
    [73, 21, 3, .48],
    [74, 24, 3, .42]
  ];
  mel.forEach(function (n) { ev.push(n); });
  return ev;
}
function buildMinuet() {
  // Minuet in G major, BWV Anh. 114 — A section, played with its repeat.
  var bars = [
    { m: [[74, 0, 1], [67, 1, .5], [69, 1.5, .5], [71, 2, .5], [72, 2.5, .5]], lh: [43, 59, 62] },
    { m: [[74, 0, 1], [67, 1, 1], [67, 2, 1]], lh: [43, 59, 62] },
    { m: [[76, 0, 1], [72, 1, .5], [74, 1.5, .5], [76, 2, .5], [78, 2.5, .5]], lh: [48, 55, 64] },
    { m: [[74, 0, 1], [67, 1, 1], [67, 2, 1]], lh: [43, 59, 62] },
    { m: [[72, 0, 1], [74, 1, .5], [72, 1.5, .5], [71, 2, .5], [69, 2.5, .5]], lh: [48, 55, 64] },
    { m: [[71, 0, 1], [72, 1, .5], [71, 1.5, .5], [69, 2, .5], [67, 2.5, .5]], lh: [43, 59, 62] },
    { m: [[66, 0, 1], [67, 1, .5], [69, 1.5, .5], [71, 2, .5], [67, 2.5, .5]], lh: [50, 57, 66] },
    { m: [[71, 0, 1], [69, 1, 2]], lh: [43, 59, 62] }
  ];
  var ev = [];
  for (var rep = 0; rep < 2; rep++) {
    bars.forEach(function (bar, bi) {
      var s = (rep * 8 + bi) * 3;
      bar.m.forEach(function (n) {
        ev.push([n[0], s + n[1], n[2], n[2] >= 1 ? 0.72 : 0.62]);
      });
      ev.push([bar.lh[0], s, 1, 0.45], [bar.lh[1], s + 1, 1, 0.3], [bar.lh[2], s + 2, 1, 0.3]);
    });
  }
  return ev;
}
var TRACKS = {
  t1: { sec: 0.46, events: buildBach() },
  t2: { sec: 1.35, events: buildMoonlight() },
  t3: { sec: 0.24, events: buildElise() },
  t4: { sec: 0.85, events: buildGymnopedie() },
  t5: { sec: 0.34, events: buildMinuet() }
};
Object.keys(TRACKS).forEach(function (id) {
  var t = TRACKS[id];
  var end = 0;
  t.events.forEach(function (e) { end = Math.max(end, (e[1] + e[2]) * t.sec); });
  t.duration = end + 1.2;
});

/* ================================================================
   The listening-room player — one track at a time. Play starts a
   track; tapping the same button pauses (context suspends, so the
   clock freezes with the sound); a third state resumes. Switching
   tracks fades the old bus out before the new one starts.
   ================================================================ */
var player = { current: null, playing: false, startCtx: 0, bus: null, raf: 0, duration: 0 };
function fmt(s) {
  s = Math.max(0, Math.floor(s));
  return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
}
function rowFor(id) { return document.querySelector('.track[data-track="' + id + '"]'); }
function setRowState(id, mode) {
  var row = rowFor(id);
  if (!row) return;
  row.classList.toggle('is-playing', mode === 'playing');
  row.classList.toggle('is-paused', mode === 'paused');
  var btn = row.querySelector('.play-btn');
  btn.setAttribute('aria-label',
    mode === 'playing' ? 'Pause' :
    mode === 'paused' ? 'Resume' : 'Play');
  btn.setAttribute('aria-pressed', mode === 'playing' ? 'true' : 'false');
  if (mode === 'idle') {
    var fill = row.querySelector('.track-progress i');
    if (fill) fill.style.width = '0%';
  }
}
function nowLine(html) {
  var el = document.querySelector('.now-line');
  if (el) el.innerHTML = html;
}
function trackTitle(id) {
  var row = rowFor(id);
  var h = row ? row.querySelector('h3') : null;
  return h ? h.textContent.replace(/\s+/g, ' ').trim() : id;
}
function stopPlayback(finished) {
  var id = player.current;
  if (player.bus) {
    var bus = player.bus;
    try {
      bus.gain.setTargetAtTime(0, actx.currentTime, 0.04);
      setTimeout(function () { try { bus.disconnect(); } catch (e) {} }, 200);
    } catch (e) {}
    player.bus = null;
  }
  if (id) setRowState(id, 'idle');
  if (finished && id) nowLine('Finished — <strong>' + trackTitle(id) + '</strong>');
  player.current = null;
  player.playing = false;
  cancelAnimationFrame(player.raf);
}
function tick() {
  if (!player.current || !actx) return;
  var el = actx.currentTime - player.startCtx;
  var row = rowFor(player.current);
  if (row) {
    var fill = row.querySelector('.track-progress i');
    if (fill) fill.style.width = Math.min(100, el / player.duration * 100) + '%';
  }
  if (player.playing) {
    nowLine('Now playing — <strong>' + trackTitle(player.current) + '</strong> · ' +
      fmt(el) + ' / ' + fmt(player.duration));
  }
  if (el >= player.duration) { stopPlayback(true); return; }
  if (player.playing) player.raf = requestAnimationFrame(tick);
}
function startTrack(id) {
  var t = TRACKS[id];
  if (!t || !ensureCtx()) return;
  if (actx.state === 'suspended') actx.resume();
  stopPlayback(false);
  player.current = id;
  player.duration = t.duration;
  player.bus = actx.createGain();
  player.bus.gain.value = 1;
  player.bus.connect(master);
  player.startCtx = actx.currentTime + 0.08;
  t.events.forEach(function (e) {
    tone(e[0], player.startCtx + e[1] * t.sec, e[2] * t.sec, e[3], player.bus);
  });
  player.playing = true;
  setRowState(id, 'playing');
  tick();
}
function toggleTrack(id) {
  if (player.current === id && player.playing) {
    actx.suspend();
    player.playing = false;
    cancelAnimationFrame(player.raf);
    setRowState(id, 'paused');
    nowLine('Paused — <strong>' + trackTitle(id) + '</strong>');
    return;
  }
  if (player.current === id && !player.playing) {
    ensureCtx();
    player.playing = true;
    setRowState(id, 'playing');
    tick();
    return;
  }
  startTrack(id);
}
(function () {
  var room = document.querySelector('.tracks');
  if (!room) return;
  /* Print the true computed duration of each rendering. */
  Object.keys(TRACKS).forEach(function (id) {
    var row = rowFor(id);
    if (!row) return;
    var dur = row.querySelector('.dur');
    if (dur) dur.textContent = fmt(TRACKS[id].duration);
  });
  room.addEventListener('click', function (e) {
    var btn = e.target.closest('.play-btn');
    if (!btn) return;
    var row = btn.closest('.track');
    if (row) toggleTrack(row.getAttribute('data-track'));
  });
})();

/* ================================================================
   The practice-room piano — two octaves, tap/click to play.
   Pointer events only: nothing sounds on hover, ever.
   ================================================================ */
(function () {
  var strip = document.getElementById('strip');
  if (!strip) return;
  var status = document.querySelector('.strip-status');
  var NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  function noteName(m) { return NAMES[m % 12] + (Math.floor(m / 12) - 1); }
  var WHITE = { 0: 1, 2: 1, 4: 1, 5: 1, 7: 1, 9: 1, 11: 1 };
  function playKey(midi, el) {
    if (!ensureCtx()) return;
    tone(midi, actx.currentTime, 0.9, 0.8, master, 2.1);
    if (el) {
      el.classList.add('active');
      setTimeout(function () { el.classList.remove('active'); }, 320);
    }
    if (status) {
      status.textContent = 'Last played — ' + noteName(midi) + ' · ' +
        Math.round(midiHz(midi)) + ' Hz';
    }
  }
  var whites = [];
  for (var m = 60; m <= 83; m++) { if (WHITE[m % 12]) whites.push(m); }
  whites.forEach(function (midi, wi) {
    var w = document.createElement('div');
    w.className = 'wkey';
    w.setAttribute('role', 'button');
    w.setAttribute('aria-label', 'Play ' + noteName(midi));
    w.dataset.midi = midi;
    var lab = document.createElement('span');
    lab.className = 'wl';
    lab.textContent = noteName(midi);
    w.appendChild(lab);
    var next = whites[wi + 1];
    if (next && next - midi === 2) {
      var b = document.createElement('div');
      b.className = 'bkey';
      b.setAttribute('role', 'button');
      b.setAttribute('aria-label', 'Play ' + noteName(midi + 1));
      b.dataset.midi = midi + 1;
      b.style.left = '69%';
      b.style.width = '62%';
      w.appendChild(b);
    }
    strip.appendChild(w);
  });
  function fromEvent(e) {
    var key = e.target.closest('[data-midi]');
    if (!key || !strip.contains(key)) return null;
    return key;
  }
  strip.addEventListener('pointerdown', function (e) {
    var key = fromEvent(e);
    if (!key) return;
    e.preventDefault();
    playKey(parseInt(key.dataset.midi, 10), key);
  });
  strip.addEventListener('pointerenter', function (e) {
    if (!e.buttons) return; /* glissando only while pressed */
    var key = fromEvent(e);
    if (key) playKey(parseInt(key.dataset.midi, 10), key);
  }, true);
  var KEYMAP = { a: 60, w: 61, s: 62, e: 63, d: 64, f: 65, t: 66, g: 67, y: 68, h: 69, u: 70, j: 71, k: 72, o: 73, l: 74, p: 75 };
  document.addEventListener('keydown', function (e) {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.matches('input, textarea, select')) return;
    var midi = KEYMAP[e.key.toLowerCase()];
    if (!midi) return;
    var el = strip.querySelector('[data-midi="' + midi + '"]');
    playKey(midi, el);
  });
  window.__gh = {
    ctxState: function () { return actx ? actx.state : 'none'; },
    current: function () { return player.current; },
    playing: function () { return player.playing; }
  };
})();

/* ---------- booking form: validation + honest in-page confirmation ---------- */
(function () {
  var form = document.getElementById('book-form');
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
     [message, message.value.trim().length >= 20]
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
    var ref = 'GH-2026-' + Math.floor(100 + Math.random() * 900);
    done.querySelector('.ref').textContent = 'Reference ' + ref;
    done.querySelector('.sum').textContent =
      'Thank you, ' + field('name').value.trim().split(' ')[0] + '. Your enquiry about a ' +
      field('type').value + ' has been noted on this page. ' +
      'This demonstration form sends and stores nothing — to reach the office for real, ' +
      'email agent@moreauartists.example or adrian@sorel.example and quote the reference above.';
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

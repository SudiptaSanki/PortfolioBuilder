/* Harmonic Resonance — shared behaviour.
   1. Cross-document view-transition aborts surface as unhandled
      InvalidStateError rejections in some browsers; swallow only those.
   2. Reveal-on-scroll (reading order; reduced-motion users skip it).
   3. Mobile panel: opens from the tube-bar toggle, focus moves in after
      the panel is visible, Esc closes and returns focus.
   4. The Tuner (index only): sound starts ONLY from the Sound button.
   5. Enquiry form (contact only): demonstration, nothing transmitted. */
window.addEventListener('unhandledrejection', function (e) {
  var r = e.reason;
  if (r && r.name === 'InvalidStateError' && /Transition was aborted/.test(r.message || '')) {
    e.preventDefault();
  }
});

(function () {
  'use strict';

  /* ---------- reveal ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length && 'IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- mobile panel ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var panel = document.getElementById('mobile-panel');
  if (toggle && panel) {
    var firstLink = panel.querySelector('nav a');
    function setPanel(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.querySelector('.label').textContent = open ? 'Close' : 'Menu';
      document.body.classList.toggle('nav-locked', open);
      if (open) {
        panel.hidden = false;
        requestAnimationFrame(function () {
          panel.classList.add('open');
          requestAnimationFrame(function () { if (firstLink) firstLink.focus(); });
        });
      } else {
        panel.classList.remove('open');
        panel.hidden = true;
      }
    }
    toggle.addEventListener('click', function () {
      setPanel(toggle.getAttribute('aria-expanded') !== 'true');
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) setPanel(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setPanel(false); toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && toggle.getAttribute('aria-expanded') === 'true') setPanel(false);
    });
  }

  /* ---------- the tuner ---------- */
  var tuner = document.getElementById('tuner');
  if (tuner) {
    var TUBES = [
      { note: 'C4', target: 261.63, meas: 261.3, len: 812 },
      { note: 'D4', target: 293.66, meas: 294.0, len: 766 },
      { note: 'E4', target: 329.63, meas: 329.2, len: 723 },
      { note: 'G4', target: 392.00, meas: 392.5, len: 663 },
      { note: 'A4', target: 440.00, meas: 439.6, len: 626 },
      { note: 'C5', target: 523.25, meas: 523.9, len: 574 }
    ];
    var PARTIALS = [
      { r: 1.00, lvl: 1.00, name: 'Fundamental — the strike tone' },
      { r: 2.00, lvl: 0.55, name: 'Octave' },
      { r: 2.74, lvl: 0.38, name: 'Third partial' },
      { r: 4.07, lvl: 0.20, name: 'Fourth partial' },
      { r: 5.43, lvl: 0.10, name: 'Fifth partial — fades first' }
    ];

    var svgTubes = tuner.querySelectorAll('.tubes-svg .tube');
    var strikeBtns = tuner.querySelectorAll('.strike-row button');
    var soundBtn = document.getElementById('sound-toggle');
    var soundStatus = document.getElementById('sound-status');
    var seriesBtn = document.getElementById('series-btn');
    var breezeRange = document.getElementById('breeze-range');
    var breezeLabel = document.getElementById('breeze-label');
    var breezeBtn = document.getElementById('breeze-btn');
    var breezeStatus = document.getElementById('breeze-status');
    var sel = 4; /* A4 selected by default: the reference pitch */
    var actx = null, master = null, soundOn = false;
    var breezeTimer = null, breezeOn = false;

    function cents(t) { return Math.round(1200 * Math.log2(t.meas / t.target)); }
    function centsText(t) { var c = cents(t); return (c > 0 ? '+' : c < 0 ? '\u2212' : '') + Math.abs(c) + ' cents'; }

    function renderReadout() {
      var t = TUBES[sel];
      document.getElementById('ro-note').textContent = t.note;
      document.getElementById('ro-target').textContent = t.target.toFixed(2) + ' Hz';
      document.getElementById('ro-meas').textContent = t.meas.toFixed(1) + ' Hz';
      document.getElementById('ro-cents').textContent = centsText(t);
      document.getElementById('ro-len').textContent = t.len + ' mm';
      document.getElementById('ro-tube').textContent = 'Tube ' + (sel + 1) + ' of 6';
      var rows = '';
      PARTIALS.forEach(function (p, i) {
        rows += '<tr><td>' + (i + 1) + '</td><td>' + p.name + '</td>' +
          '<td class="num">×' + p.r.toFixed(2) + '</td>' +
          '<td class="num">' + (p.r * t.meas).toFixed(1) + '</td>' +
          '<td class="num">' + Math.round(p.lvl * 100) + '%</td></tr>';
      });
      document.getElementById('partials-body').innerHTML = rows;
      document.getElementById('partials-caption-note').textContent = t.note;
      svgTubes.forEach(function (g, i) { g.classList.toggle('sel', i === sel); });
      strikeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === sel ? 'true' : 'false'); });
    }

    function ensureCtx() {
      if (actx) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      actx = new AC();
      var comp = actx.createDynamicsCompressor();
      master = actx.createGain();
      master.gain.value = 0.16;
      master.connect(comp); comp.connect(actx.destination);
    }

    function tone(freq, peak, dur, when) {
      var t0 = actx.currentTime + (when || 0);
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(master);
      o.start(t0); o.stop(t0 + dur + 0.1);
    }

    function playTube(i) {
      if (!soundOn || !actx) return;
      var t = TUBES[i];
      PARTIALS.forEach(function (p) {
        tone(p.r * t.meas, 0.85 * p.lvl, 1.2 + 3.4 * Math.pow(p.lvl, 1.5), 0);
      });
    }

    function flashTube(i) {
      var g = svgTubes[i];
      if (!g) return;
      g.classList.remove('struck');
      void g.getBoundingClientRect();
      g.classList.add('struck');
    }

    function strike(i, fromBreeze) {
      if (!fromBreeze) sel = i;
      renderReadout();
      flashTube(i);
      playTube(i);
      if (fromBreeze) {
        breezeStatus.textContent = 'Breeze running — last struck: ' +
          TUBES[i].note + ' · ' + TUBES[i].meas.toFixed(1) + ' Hz.';
      }
    }

    svgTubes.forEach(function (g, i) {
      g.addEventListener('click', function () { strike(i, false); });
      g.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); strike(i, false); }
      });
    });
    strikeBtns.forEach(function (b, i) {
      b.addEventListener('click', function () { strike(i, false); });
    });

    soundBtn.addEventListener('click', function () {
      if (!soundOn) {
        ensureCtx();
        if (!actx) {
          soundStatus.textContent = 'This browser has no Web Audio — the tuner still works silently.';
          return;
        }
        actx.resume();
        soundOn = true;
        soundBtn.setAttribute('aria-pressed', 'true');
        soundBtn.querySelector('.state').textContent = 'Sound on';
        soundStatus.textContent = 'Sound is on. Strike a tube — the tone is synthesised from its measured partials, kept quiet. Switch off any time.';
        playTube(sel);
      } else {
        soundOn = false;
        stopBreeze();
        if (actx) actx.suspend();
        soundBtn.setAttribute('aria-pressed', 'false');
        soundBtn.querySelector('.state').textContent = 'Sound off';
        soundStatus.textContent = 'Sound is off. Nothing on this page makes a noise until you switch it on.';
      }
    });

    seriesBtn.addEventListener('click', function () {
      if (!soundOn || !actx) {
        soundStatus.textContent = 'Switch sound on first — then this button plays the tube\u2019s partials one by one.';
        soundBtn.focus();
        return;
      }
      var t = TUBES[sel];
      PARTIALS.forEach(function (p, i) { tone(p.r * t.meas, 0.7, 0.85, i * 0.95); });
      PARTIALS.forEach(function (p) {
        tone(p.r * t.meas, 0.85 * p.lvl, 4.2, PARTIALS.length * 0.95 + 0.25);
      });
      flashTube(sel);
      soundStatus.textContent = 'Playing the partials of ' + t.note +
        ' one by one, then together as the struck tone.';
    });

    var BREEZE = [
      { label: 'Calm — a strike every 3–5 s', min: 3000, max: 5000 },
      { label: 'Light air — a strike every 1.6–3 s', min: 1600, max: 3000 },
      { label: 'Fresh — a strike every 0.7–1.6 s', min: 700, max: 1600 }
    ];
    function breezeStep() {
      if (!breezeOn) return;
      var b = BREEZE[Number(breezeRange.value)];
      var i = Math.floor(Math.random() * TUBES.length);
      strike(i, true);
      breezeTimer = setTimeout(breezeStep, b.min + Math.random() * (b.max - b.min));
    }
    function stopBreeze() {
      breezeOn = false;
      if (breezeTimer) { clearTimeout(breezeTimer); breezeTimer = null; }
      breezeBtn.setAttribute('aria-pressed', 'false');
      breezeBtn.textContent = 'Start the breeze';
      breezeStatus.textContent = 'Breeze off.';
    }
    breezeRange.addEventListener('input', function () {
      breezeLabel.textContent = BREEZE[Number(breezeRange.value)].label;
    });
    breezeBtn.addEventListener('click', function () {
      if (breezeOn) { stopBreeze(); return; }
      if (!soundOn) {
        soundStatus.textContent = 'Switch sound on first — the breeze strikes the tubes, and the page stays silent until you allow it.';
        soundBtn.focus();
        return;
      }
      breezeOn = true;
      breezeBtn.setAttribute('aria-pressed', 'true');
      breezeBtn.textContent = 'Stop the breeze';
      breezeStep();
    });

    renderReadout();
  }

  /* ---------- enquiry form ---------- */
  var form = document.getElementById('enquiry-form');
  if (form) {
    var conf = document.getElementById('confirmation');
    function setErr(input, on) {
      input.setAttribute('aria-invalid', on ? 'true' : 'false');
      var err = input.closest('.field').querySelector('.err');
      if (err) err.classList.toggle('show', on);
      return !on;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('f-name');
      var email = document.getElementById('f-email');
      var site = document.getElementById('f-site');
      var msg = document.getElementById('f-msg');
      var ok = true;
      ok = setErr(name, name.value.trim().length < 2) && ok;
      ok = setErr(email, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) && ok;
      ok = setErr(site, !site.value) && ok;
      ok = setErr(msg, msg.value.trim().length < 10) && ok;
      if (!ok) {
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }
      var ref = 'CW-2026-' + String(Math.floor(100 + Math.random() * 900));
      document.getElementById('conf-ref').textContent = ref;
      document.getElementById('conf-name').textContent = name.value.trim();
      document.getElementById('conf-site').textContent =
        site.options[site.selectedIndex].text;
      form.hidden = true;
      conf.classList.add('show');
      conf.setAttribute('tabindex', '-1');
      conf.focus();
    });
    ['f-name', 'f-email', 'f-site', 'f-msg'].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener('input', function () { setErr(el, false); });
      el.addEventListener('change', function () { setErr(el, false); });
    });
  }
})();

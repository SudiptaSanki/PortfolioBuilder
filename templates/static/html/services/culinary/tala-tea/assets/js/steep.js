/* Tala Tea — steep timer with a toast when the pot is ready. */
(function () {
  'use strict';

  var timer = document.getElementById('timer');
  if (!timer) return;
  var prog = document.getElementById('timerProg');
  var timeEl = document.getElementById('timerTime');
  var stateEl = document.getElementById('timerState');
  var nameEl = document.getElementById('timerName');
  var hintEl = document.getElementById('timerHint');
  var startBtn = document.getElementById('timerStart');
  var resetBtn = document.getElementById('timerReset');
  var presets = Array.prototype.slice.call(timer.querySelectorAll('[data-preset]'));
  var C = 2 * Math.PI * 54;
  var total = 90;
  var left = 90;
  var running = false;
  var done = false;
  var endAt = 0;
  var tick = 0;
  var ui = (window.TALA && window.TALA.ui) || {};

  function fmt(s) {
    s = Math.max(0, Math.ceil(s));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function paint() {
    timeEl.textContent = fmt(left);
    var p = total ? Math.min(1, Math.max(0, 1 - left / total)) : 0;
    prog.style.strokeDashoffset = String(C * p);
    timer.dataset.state = done ? 'done' : running ? 'run' : left < total ? 'paused' : 'idle';
    timer.classList.toggle('is-run', running);
    timer.classList.toggle('is-done', done);
    stateEl.textContent = done ? 'pour' : running ? 'steeping' : left < total ? 'paused' : 'ready';
  }

  function stopClock() {
    running = false;
    clearInterval(tick);
    tick = 0;
    startBtn.textContent = done ? 'Start again' : left < total ? 'Resume' : 'Start';
  }

  function armClock() {
    stopClock();
    running = true;
    endAt = Date.now() + left * 1000;
    startBtn.textContent = 'Pause';
    hintEl.textContent = 'Steeping. Leave it alone until the dial empties.';
    tick = setInterval(function () {
      left = Math.max(0, (endAt - Date.now()) / 1000);
      paint();
      if (left <= 0) finish();
    }, 180);
    paint();
  }

  function finish() {
    if (done) return;
    done = true;
    left = 0;
    stopClock();
    paint();
    hintEl.textContent = 'Ready. Pour it out — the leaf keeps going in the pot.';
    if (ui.toast) {
      ui.toast('Steeped', '<b>' + nameEl.textContent + '</b> is ready. Pour it out; the leaf keeps going in the pot.');
    }
  }

  function reset() {
    stopClock();
    done = false;
    left = total;
    if (hintEl) hintEl.textContent = 'Idle at ' + fmt(total) + '. Press start when the water is in.';
    paint();
  }

  function setPreset(btn) {
    presets.forEach(function (p) { p.setAttribute('aria-pressed', p === btn ? 'true' : 'false'); });
    total = parseInt(btn.getAttribute('data-preset'), 10) || 90;
    nameEl.textContent = btn.getAttribute('data-name') || 'House tea';
    reset();
  }

  presets.forEach(function (btn) {
    btn.addEventListener('click', function () { setPreset(btn); });
  });

  startBtn.addEventListener('click', function () {
    if (running) {
      left = Math.max(0, (endAt - Date.now()) / 1000);
      stopClock();
      done = false;
      hintEl.textContent = 'Paused at ' + fmt(left) + '.';
      paint();
      return;
    }
    if (done || left <= 0) {
      done = false;
      left = total;
    }
    armClock();
  });

  resetBtn.addEventListener('click', function () {
    done = false;
    reset();
  });

  reset();
})();

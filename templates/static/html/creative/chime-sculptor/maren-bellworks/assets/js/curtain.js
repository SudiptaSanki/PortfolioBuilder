/* Curtain wipe: pointer drag, click-to-place, keyboard control */
(function () {
  'use strict';
  var curtain = document.getElementById('curtain');
  if (!curtain) return;
  var handle = document.getElementById('curtain-handle');
  var outModel = document.getElementById('split-model');
  var outCast = document.getElementById('split-cast');
  var MIN = 6, MAX = 94, value = 50;

  function render() {
    curtain.style.setProperty('--split', value + '%');
    if (outModel) outModel.textContent = Math.round(value) + '%';
    if (outCast) outCast.textContent = Math.round(100 - value) + '%';
    if (handle) {
      handle.setAttribute('aria-valuenow', String(Math.round(value)));
      handle.setAttribute('aria-valuetext', Math.round(value) + ' percent acoustic model, ' + Math.round(100 - value) + ' percent cast section');
    }
  }
  function setValue(v) {
    value = Math.max(MIN, Math.min(MAX, v));
    render();
  }
  function fromEvent(e) {
    var rect = curtain.getBoundingClientRect();
    return ((e.clientX - rect.left) / rect.width) * 100;
  }

  render();

  var dragging = false;
  if (handle) {
    handle.addEventListener('pointerdown', function (e) {
      dragging = true;
      handle.setPointerCapture(e.pointerId);
      handle.focus({ preventScroll: true });
      setValue(fromEvent(e));
      e.preventDefault();
    });
    handle.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      setValue(fromEvent(e));
    });
    function end(e) {
      if (!dragging) return;
      dragging = false;
      try { handle.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);

    handle.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 8 : 2;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setValue(value - step); e.preventDefault(); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setValue(value + step); e.preventDefault(); }
      else if (e.key === 'Home') { setValue(MIN); e.preventDefault(); }
      else if (e.key === 'End') { setValue(MAX); e.preventDefault(); }
    });
  }

  /* click or tap on the stage moves the curtain */
  curtain.addEventListener('click', function (e) {
    if (e.target.closest('.curtain__handle')) return;
    if (e.target.closest('a, button')) return;
    setValue(fromEvent(e));
  });
  curtain.addEventListener('dblclick', function (e) {
    setValue(50);
  });
})();

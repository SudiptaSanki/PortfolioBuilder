/* Tala Tea — season swap: tabs drive the cup, the numbers and the notes. */
(function () {
  'use strict';

  var data = (window.TALA && window.TALA.seasons) || [];
  var root = document.getElementById('seasons');
  if (!root || !data.length) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-season-btn]'));
  var panel = document.getElementById('seasonPanel');
  var leafEl = document.getElementById('sLeaf');
  var tempEl = document.getElementById('sTemp');
  var timeEl = document.getElementById('sTime');
  var titleEl = document.getElementById('sTitle');
  var windowEl = document.getElementById('sWindow');
  var lineEl = document.getElementById('sLine');
  var notesEl = document.getElementById('sNotes');
  var liqTop = document.getElementById('liqTop');
  var liqBottom = document.getElementById('liqBottom');
  var stage = panel;
  var current = 'first';

  var liquor = {
    first: ['#C4D687', '#7E9A44'],
    roast: ['#CD8F4C', '#8C4A22'],
    aged: ['#A9652F', '#5E2C1B'],
    smoke: ['#95804A', '#55431E']
  };

  function byKey(k) {
    for (var i = 0; i < data.length; i++) if (data[i].key === k) return data[i];
    return data[0];
  }

  function select(key, moveFocus) {
    var s = byKey(key);
    if (!s) return;
    var changed = key !== current;
    current = key;

    tabs.forEach(function (t) {
      var on = t.getAttribute('data-season-btn') === key;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (on) {
        panel.setAttribute('aria-labelledby', t.id);
        if (moveFocus) t.focus();
      }
    });

    root.setAttribute('data-season', key);
    if (liquor[key]) {
      liqTop.setAttribute('stop-color', liquor[key][0]);
      liqBottom.setAttribute('stop-color', liquor[key][1]);
    }

    if (!changed) return;

    stage.style.opacity = '0.35';
    setTimeout(function () {
      leafEl.innerHTML = s.leaf + '<small>g</small>';
      tempEl.innerHTML = s.temp + '<small>°C</small>';
      timeEl.textContent = s.time;
      titleEl.textContent = s.title;
      windowEl.textContent = s.window;
      lineEl.textContent = s.line;
      notesEl.innerHTML = s.notes.map(function (n, i) {
        return '<li><b>0' + (i + 1) + '</b><em>' + n[0] + '</em><small>' + n[2] + '</small></li>';
      }).join('');
      stage.style.opacity = '';
    }, 160);
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      select(t.getAttribute('data-season-btn'), false);
    });
    t.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(t);
      var next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next < 0) return;
      e.preventDefault();
      select(tabs[next].getAttribute('data-season-btn'), true);
    });
  });

  stage.style.transition = 'opacity .16s linear';
  select('first', false);
  // first paint fills the numbers without waiting for a swap
  (function firstPaint() {
    var s = byKey('first');
    leafEl.innerHTML = s.leaf + '<small>g</small>';
    tempEl.innerHTML = s.temp + '<small>°C</small>';
    timeEl.textContent = s.time;
    titleEl.textContent = s.title;
    windowEl.textContent = s.window;
    lineEl.textContent = s.line;
    notesEl.innerHTML = s.notes.map(function (n, i) {
      return '<li><b>0' + (i + 1) + '</b><em>' + n[0] + '</em><small>' + n[2] + '</small></li>';
    }).join('');
  })();
})();

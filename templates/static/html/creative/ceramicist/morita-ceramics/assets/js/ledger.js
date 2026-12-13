/* Morita Kiln & Ceramics — glaze ledger preview */
(function () {
  'use strict';
  var M = window.Morita;
  var G = window.MORITA_GLAZES;
  var V = window.MoritaVessel;
  if (!M || !G || !V) return;

  var rows = Array.prototype.slice.call(document.querySelectorAll('.glaze-row'));
  var stage = document.querySelector('.preview-stage');
  var cv = document.querySelector('[data-glaze-canvas]');
  if (!rows.length || !cv || !stage) return;

  var nameEl = document.querySelector('[data-glaze-name]');
  var noteEl = document.querySelector('[data-glaze-note]');
  var chemEl = document.querySelector('[data-glaze-chem]');
  var current = rows[0].dataset.glaze;
  var size = null;
  var form = 'hanaire';

  function chem(g) {
    if (!chemEl) return;
    chemEl.innerHTML = g.chem.map(function (c, i) {
      var acc = i === g.chem.length - 1 ? ' class="is-accent"' : '';
      return '<div' + acc + '><span>' + c[0] + '</span><span>' + c[1] + '</span></div>';
    }).join('') +
      '<div><span>Cone</span><span>' + g.cone.replace('Cone ', '') + '</span></div>' +
      '<div><span>Atmosphere</span><span>' + g.atmosphere + '</span></div>';
  }

  function paint() {
    var g = G[current];
    if (!g || !size) return;
    var ctx = size.ctx;
    ctx.clearRect(0, 0, size.w, size.h);
    V.draw(ctx, size.w, size.h, { form: form, glaze: g, seed: g.seed, pad: 0.1 });
  }

  function select(id) {
    if (!G[id] || id === current) { if (!G[id]) return; }
    current = id;
    rows.forEach(function (r) {
      r.dataset.active = r.dataset.glaze === id ? 'true' : 'false';
    });
    var g = G[id];
    if (nameEl) nameEl.textContent = g.name;
    if (noteEl) noteEl.textContent = g.result;
    chem(g);
    paint();
  }

  rows.forEach(function (row) {
    var id = row.dataset.glaze;
    row.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      select(id);
    });
    row.addEventListener('focus', function () { select(id); });
    row.addEventListener('click', function () { select(id); });
  });

  M.watchSize(stage, function (w, h) {
    size = M.fitCanvas(cv, w, h);
    paint();
  });

  select(current);
})();

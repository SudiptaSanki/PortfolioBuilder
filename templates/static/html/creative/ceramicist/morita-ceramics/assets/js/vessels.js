/* Morita Kiln & Ceramics — split comparator + vessel archive */
(function () {
  'use strict';
  var M = window.Morita, V = window.MoritaVessel;
  if (!M || !V) return;

  /* ------------------------------------------------ comparator */
  var box = document.querySelector('[data-cmp]');
  var cv = box && box.querySelector('[data-cmp-canvas]');
  var handle = box && box.querySelector('[data-cmp-handle]');
  var readout = document.querySelector('[data-cmp-readout]');
  var formBtns = Array.prototype.slice.call(document.querySelectorAll('[data-cmp-form]'));

  var state = { form: 'chawan', fired: 0.5 };
  var size = null;

  function drawCmp() {
    if (!size) return;
    var ctx = size.ctx, w = size.w, h = size.h;
    var seam = w * (1 - state.fired);

    ctx.clearRect(0, 0, w, h);

    /* raw side */
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, seam, h);
    ctx.clip();
    var bgL = ctx.createLinearGradient(0, 0, 0, h);
    bgL.addColorStop(0, '#1D2842');
    bgL.addColorStop(1, '#161F35');
    ctx.fillStyle = bgL;
    ctx.fillRect(0, 0, w, h);
    V.draw(ctx, w, h, { form: state.form, glaze: 'ash', raw: true, seed: 4, pad: 0.145, clear: false });
    ctx.restore();

    /* fired side */
    ctx.save();
    ctx.beginPath();
    ctx.rect(seam, 0, w - seam, h);
    ctx.clip();
    var bgR = ctx.createLinearGradient(0, 0, 0, h);
    bgR.addColorStop(0, '#151E33');
    bgR.addColorStop(1, '#101728');
    ctx.fillStyle = bgR;
    ctx.fillRect(0, 0, w, h);
    V.draw(ctx, w, h, { form: state.form, glaze: 'ash', seed: 4, pad: 0.145, clear: false });
    ctx.restore();

    /* seam */
    ctx.fillStyle = 'rgba(198,218,213,0.9)';
    ctx.fillRect(Math.round(seam), 0, 1, h);
  }

  function setFired(v) {
    state.fired = M.clamp(v, 0.04, 0.96);
    var pct = Math.round(state.fired * 100);
    if (handle) {
      handle.style.left = ((1 - state.fired) * 100) + '%';
      handle.setAttribute('aria-valuenow', String(pct));
      handle.setAttribute('aria-valuetext', pct + ' per cent fired');
    }
    if (readout) readout.textContent = pct + ' % fired';
    drawCmp();
  }

  if (box && cv && handle) {
    M.watchSize(box, function (w, h) {
      size = M.fitCanvas(cv, w, h);
      drawCmp();
    });

    var dragging = false;
    function fromEvent(e) {
      var r = box.getBoundingClientRect();
      var p = M.clamp((e.clientX - r.left) / r.width, 0, 1);
      setFired(1 - p);
    }
    box.addEventListener('pointerdown', function (e) {
      dragging = true;
      box.setPointerCapture && box.setPointerCapture(e.pointerId);
      fromEvent(e);
      e.preventDefault();
    });
    box.addEventListener('pointermove', function (e) {
      if (dragging) fromEvent(e);
    });
    function endDrag(e) {
      dragging = false;
      if (box.hasPointerCapture && box.hasPointerCapture(e.pointerId)) box.releasePointerCapture(e.pointerId);
    }
    box.addEventListener('pointerup', endDrag);
    box.addEventListener('pointercancel', endDrag);

    handle.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 0.1 : 0.02;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setFired(state.fired + step); e.preventDefault(); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setFired(state.fired - step); e.preventDefault(); }
      else if (e.key === 'Home') { setFired(1); e.preventDefault(); }
      else if (e.key === 'End') { setFired(0); e.preventDefault(); }
    });

    formBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.form = b.dataset.cmpForm;
        formBtns.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        drawCmp();
      });
    });

    setFired(0.5);
  }

  /* ------------------------------------------------ archive */
  var wrap = document.querySelector('[data-rows]');
  var PIECES = window.MORITA_PIECES;
  var G = window.MORITA_GLAZES;
  if (!wrap || !PIECES || !G) return;

  var countEl = document.querySelector('[data-count]');
  var emptyEl = document.querySelector('[data-empty]');
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var activeFilter = 'all';
  var drawn = {};

  function stateAttr(s) {
    if (s === 'Sold') return ' data-sold="true"';
    if (s === 'Reserved') return ' data-held="true"';
    return '';
  }

  wrap.innerHTML = PIECES.map(function (p) {
    var g = G[p.glaze];
    return '' +
    '<article class="v-row" data-cat="' + p.cat + '" data-avail="' + (p.status === 'Available' ? '1' : '0') + '" data-open="false" data-id="' + p.id + '">' +
      '<button class="v-row-head" type="button" aria-expanded="false" aria-controls="body-' + p.id + '">' +
        '<span class="c-form">' + p.name + '<small>' + p.sub + '</small></span>' +
        '<span class="c-glaze">' + g.name + '</span>' +
        '<span class="c-cone">Cone ' + p.cone + '</span>' +
        '<span class="c-dim">' + p.dim + ' cm</span>' +
        '<span class="c-fire">Firing ' + p.firing + '</span>' +
        '<span class="c-state"' + stateAttr(p.status) + '>' + p.status + '</span>' +
        '<span class="row-toggle" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 11 11"><path d="M5.5 0v11M0 5.5h11" stroke="currentColor" stroke-width="1.3"/></svg></span>' +
      '</button>' +
      '<div class="v-row-body" id="body-' + p.id + '">' +
        '<div class="v-row-inner">' +
          '<canvas class="piece" data-piece="' + p.id + '" width="210" height="210" aria-hidden="true"></canvas>' +
          '<p>' + p.note + '</p>' +
          '<div class="spec">' +
            '<div><span>Glaze</span><span>' + g.name + ', ' + g.cone.replace('Cone ', 'cone ') + '</span></div>' +
            '<div><span>Size</span><span>' + p.dim + ' cm</span></div>' +
            '<div><span>Firing</span><span>' + p.firing + ' &middot; ' + p.year + '</span></div>' +
            '<div><span>Price</span><span>' + p.price + '</span></div>' +
            '<div><span>Status</span><span>' + p.status + '</span></div>' +
            '<div><span>Enquiries</span><span><a href="mailto:studio@moritakiln.jp?subject=' + encodeURIComponent(p.name + ' ' + p.id) + '">Write about this piece</a></span></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }).join('');

  var rows = Array.prototype.slice.call(wrap.querySelectorAll('.v-row'));

  function drawPiece(id) {
    if (drawn[id]) return;
    var art = wrap.querySelector('[data-id="' + id + '"]');
    var canvas = art && art.querySelector('[data-piece]');
    if (!canvas) return;
    var p = PIECES.filter(function (x) { return x.id === id; })[0];
    var r = canvas.getBoundingClientRect();
    if (!r.width) return;
    var s = M.fitCanvas(canvas, r.width, r.height);
    V.draw(s.ctx, s.w, s.h, { form: p.form, glaze: p.glaze, seed: p.seed, pad: 0.12 });
    drawn[id] = true;
  }

  rows.forEach(function (row) {
    var head = row.querySelector('.v-row-head');
    var body = row.querySelector('.v-row-body');
    head.addEventListener('click', function () {
      var open = row.dataset.open === 'true';
      if (open) {
        body.style.height = body.scrollHeight + 'px';
        requestAnimationFrame(function () { body.style.height = '0px'; });
        row.dataset.open = 'false';
        head.setAttribute('aria-expanded', 'false');
      } else {
        row.dataset.open = 'true';
        head.setAttribute('aria-expanded', 'true');
        drawPiece(row.dataset.id);
        body.style.height = body.scrollHeight + 'px';
        body.addEventListener('transitionend', function done(ev) {
          if (ev.propertyName !== 'height') return;
          if (row.dataset.open === 'true') body.style.height = 'auto';
          body.removeEventListener('transitionend', done);
        });
      }
    });
  });

  function applyFilter() {
    var shown = 0;
    rows.forEach(function (row) {
      var ok = activeFilter === 'all' ||
        (activeFilter === 'available' ? row.dataset.avail === '1' : row.dataset.cat === activeFilter);
      row.hidden = !ok;
      if (ok) shown++;
    });
    if (countEl) countEl.textContent = shown + (shown === 1 ? ' piece' : ' pieces');
    if (emptyEl) emptyEl.hidden = shown !== 0;
  }

  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      activeFilter = b.dataset.filter;
      filterBtns.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      applyFilter();
    });
  });

  applyFilter();

  window.addEventListener('resize', function () {
    Object.keys(drawn).forEach(function (id) {
      if (!drawn[id]) return;
      var art = wrap.querySelector('[data-id="' + id + '"]');
      if (!art || art.hidden) return;
      var canvas = art.querySelector('[data-piece]');
      var p = PIECES.filter(function (x) { return x.id === id; })[0];
      var r = canvas.getBoundingClientRect();
      if (!r.width) return;
      var s = M.fitCanvas(canvas, r.width, r.height);
      V.draw(s.ctx, s.w, s.h, { form: p.form, glaze: p.glaze, seed: p.seed, pad: 0.12 });
    });
  });
})();

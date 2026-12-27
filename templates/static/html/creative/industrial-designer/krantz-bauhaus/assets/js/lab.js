/* ==========================================================================
   KRANTZ WERK — lab.js
   form lab: class + primary proportion + module + glaze + material + quantity
   drives a redrawn elevation, three checks and a copyable specification
   ========================================================================== */
(function () {
  'use strict';
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  if (!$('#elev')) return;

  var FAM = {
    leuchte: { key: 'leuchte', name: 'Stehleuchte', dwg: '12', hMod: 7,   base: 48, code: 'L' },
    gefaess: { key: 'gefaess', name: 'Vase',        dwg: '15', hMod: 4,   base: 14, code: 'G' },
    tisch:   { key: 'tisch',   name: 'Beistelltisch', dwg: '09', hMod: 3, base: 64, code: 'F' }
  };
  var PROP = {
    '1:1':     { w: 1,      label: '1 : 1',   name: 'Quadrat' },
    '1:1.414': { w: 0.7071, label: '1 : √2',  name: 'DIN Papier' },
    '1:1.618': { w: 0.6180, label: '1 : φ',   name: 'Goldener Schnitt' },
    '1:0.75':  { w: 0.75,   label: '3 : 4',   name: 'Brett' }
  };
  var GLAZE = {
    kobalt:    { label: 'Kobalt',    hex: '#1D4ED8' },
    zinnober:  { label: 'Zinnober',  hex: '#DC2626' },
    chromgelb: { label: 'Chromgelb', hex: '#EAB308' },
    zinkweiss: { label: 'Zinkweiß',  hex: '#F4F5F7' },
    anthrazit: { label: 'Anthrazit', hex: '#2A2E36' }
  };
  var MAT = {
    stahl:    { label: 'Stahlrohr', f: 1.00, note: 'gezogen, 25 mm' },
    messing:  { label: 'Messing',   f: 1.35, note: 'gebeizt, 18 mm' },
    steingut: { label: 'Steingut',  f: 0.90, note: 'Ton, zweimal gebrannt' },
    opalglas: { label: 'Opalglas',  f: 1.20, note: 'geblasen, 3 mm' }
  };

  var DEF = { fam: 'leuchte', prop: '1:1.414', mod: 24, glz: 'kobalt', mat: 'stahl', qty: 2 };
  var s = Object.assign({}, DEF);

  /* --------------------------------------------------------------- derived */
  function derived() {
    var f = FAM[s.fam];
    var H = s.mod * f.hMod;                 // cm
    var W = H * PROP[s.prop].w;             // cm
    var unit = f.base * MAT[s.mat].f;
    var total = Math.round(unit * s.qty);
    return {
      f: f, H: H, W: W,
      Hmod: f.hMod, Wmod: W / s.mod,
      unit: unit, total: total,
      glazeTakes: s.mat === 'steingut'
    };
  }

  /* -------------------------------------------------------------- elevation */
  function svgEls(d) {
    var NS = 'http://www.w3.org/2000/svg';
    var groundY = 360, topY = 60;
    var pxPerCm = (groundY - topY) / d.H;
    var cx = 244;
    var wPx = d.W * pxPerCm;
    var hPx = groundY - topY;
    var col = GLAZE[s.glz].hex;
    var paper = '#F4F5F7';
    var red = '#DC2626';
    var yellow = '#EAB308';
    var dim = 'rgba(244,245,247,.34)';
    var px = function (cm) { return (cm * pxPerCm).toFixed(2); };
    var out = [];

    out.push('<g stroke="' + dim + '" stroke-width="1">');
    for (var gx = 60; gx <= 420; gx += 30) out.push('<line x1="' + gx + '" y1="30" x2="' + gx + '" y2="390"/>');
    for (var gy = 30; gy <= 390; gy += 30) out.push('<line x1="60" y1="' + gy + '" x2="420" y2="' + gy + '"/>');
    out.push('</g>');

    // construction rectangle
    out.push('<rect x="' + (cx - wPx / 2).toFixed(2) + '" y="' + topY + '" width="' + wPx.toFixed(2) + '" height="' + hPx +
             '" fill="none" stroke="rgba(244,245,247,.30)" stroke-dasharray="5 5"/>');

    // ground
    out.push('<line x1="60" y1="' + groundY + '" x2="420" y2="' + groundY + '" stroke="' + paper + '" stroke-width="1.5" opacity=".7"/>');

    var body = 'fill="' + col + '" stroke="' + paper + '" stroke-width="1.6"';

    if (s.fam === 'leuchte') {
      var baseW = wPx * 0.52, baseH = 7;
      var shadeH = hPx * 0.33, shadeTopW = wPx * 0.46;
      var stemW = Math.max(4, wPx * 0.055);
      out.push('<rect x="' + (cx - baseW / 2).toFixed(2) + '" y="' + (groundY - baseH) + '" width="' + baseW.toFixed(2) +
               '" height="' + baseH + '" ' + body + '/>');
      out.push('<rect x="' + (cx - stemW / 2).toFixed(2) + '" y="' + (topY + shadeH) + '" width="' + stemW.toFixed(2) +
               '" height="' + (groundY - baseH - topY - shadeH).toFixed(2) + '" ' + body + '/>');
      out.push('<polygon points="' +
        (cx - shadeTopW / 2).toFixed(2) + ',' + topY + ' ' +
        (cx + shadeTopW / 2).toFixed(2) + ',' + topY + ' ' +
        (cx + wPx / 2).toFixed(2) + ',' + (topY + shadeH).toFixed(2) + ' ' +
        (cx - wPx / 2).toFixed(2) + ',' + (topY + shadeH).toFixed(2) + '" ' + body + '/>');
      out.push('<circle cx="' + cx + '" cy="' + (topY + shadeH + 8) + '" r="5" fill="' + yellow + '"/>');
      out.push('<line x1="' + (cx - wPx / 2 + 3).toFixed(2) + '" y1="' + (topY + shadeH / 2).toFixed(2) + '" x2="' + (cx + wPx / 2 - 3).toFixed(2) +
               '" y2="' + (topY + shadeH / 2).toFixed(2) + '" stroke="' + paper + '" stroke-width="1" opacity=".35"/>');
    } else if (s.fam === 'gefaess') {
      var rimW = wPx * 0.34, footW = wPx * 0.30;
      var shoulderY = topY + hPx * 0.30, waistY = topY + hPx * 0.62;
      out.push('<path d="M' + (cx - rimW / 2).toFixed(2) + ' ' + topY + ' ' +
               'C' + (cx - wPx / 2).toFixed(2) + ' ' + shoulderY.toFixed(2) + ' ' + (cx - wPx * 0.46).toFixed(2) + ' ' + waistY.toFixed(2) + ' ' + (cx - footW / 2).toFixed(2) + ' ' + groundY + ' ' +
               'L' + (cx + footW / 2).toFixed(2) + ' ' + groundY + ' ' +
               'C' + (cx + wPx * 0.46).toFixed(2) + ' ' + waistY.toFixed(2) + ' ' + (cx + wPx / 2).toFixed(2) + ' ' + shoulderY.toFixed(2) + ' ' + (cx + rimW / 2).toFixed(2) + ' ' + topY +
               ' Z" ' + body + '/>');
      out.push('<rect x="' + (cx - rimW / 2).toFixed(2) + '" y="' + (topY - 6) + '" width="' + rimW.toFixed(2) + '" height="6" ' +
               'fill="none" stroke="' + paper + '" stroke-width="2"/>');
      out.push('<line x1="' + (cx - rimW * 1.1).toFixed(2) + '" y1="' + (topY + hPx * 0.1).toFixed(2) + '" x2="' + (cx + rimW * 1.1).toFixed(2) + '" y2="' + (topY + hPx * 0.1).toFixed(2) +
               '" stroke="' + paper + '" stroke-width="1" opacity=".4"/>');
    } else {
      var topH = Math.max(8, hPx * 0.07);
      var legW = Math.max(6, wPx * 0.07);
      var inset = wPx * 0.12;
      out.push('<rect x="' + (cx - wPx / 2).toFixed(2) + '" y="' + topY + '" width="' + wPx.toFixed(2) + '" height="' + topH.toFixed(2) + '" ' + body + '/>');
      out.push('<rect x="' + (cx - wPx / 2 + inset).toFixed(2) + '" y="' + (topY + topH) + '" width="' + legW.toFixed(2) + '" height="' + (groundY - topY - topH).toFixed(2) + '" ' + body + '/>');
      out.push('<rect x="' + (cx + wPx / 2 - inset - legW).toFixed(2) + '" y="' + (topY + topH) + '" width="' + legW.toFixed(2) + '" height="' + (groundY - topY - topH).toFixed(2) + '" ' + body + '/>');
      out.push('<rect x="' + (cx - wPx / 2 + inset).toFixed(2) + '" y="' + (groundY - hPx * 0.28).toFixed(2) + '" width="' + (wPx - 2 * inset).toFixed(2) + '" height="' + Math.max(4, hPx * 0.035).toFixed(2) + '" ' + body + '/>');
    }

    // dimension: height
    var dx = cx - wPx / 2 - 22;
    out.push('<g stroke="' + red + '" stroke-width="1">' +
      '<line x1="' + dx.toFixed(2) + '" y1="' + topY + '" x2="' + dx.toFixed(2) + '" y2="' + groundY + '"/>' +
      '<line x1="' + (dx - 5) + '" y1="' + topY + '" x2="' + (dx + 5) + '" y2="' + topY + '"/>' +
      '<line x1="' + (dx - 5) + '" y1="' + groundY + '" x2="' + (dx + 5) + '" y2="' + groundY + '"/>' +
      '</g>');
    out.push('<text x="' + (dx - 8).toFixed(2) + '" y="' + ((topY + groundY) / 2).toFixed(2) + '" fill="' + red +
             '" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1" transform="rotate(-90 ' + (dx - 8).toFixed(2) + ' ' + ((topY + groundY) / 2).toFixed(2) + ')" text-anchor="middle">H ' + d.H.toFixed(0) + ' cm</text>');

    // dimension: width
    var dy = groundY + 24;
    out.push('<g stroke="' + red + '" stroke-width="1">' +
      '<line x1="' + (cx - wPx / 2).toFixed(2) + '" y1="' + dy + '" x2="' + (cx + wPx / 2).toFixed(2) + '" y2="' + dy + '"/>' +
      '<line x1="' + (cx - wPx / 2).toFixed(2) + '" y1="' + (dy - 5) + '" x2="' + (cx - wPx / 2).toFixed(2) + '" y2="' + (dy + 5) + '"/>' +
      '<line x1="' + (cx + wPx / 2).toFixed(2) + '" y1="' + (dy - 5) + '" x2="' + (cx + wPx / 2).toFixed(2) + '" y2="' + (dy + 5) + '"/>' +
      '</g>');
    out.push('<text x="' + cx + '" y="' + (dy + 16) + '" fill="' + red + '" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1" text-anchor="middle">B ' + d.W.toFixed(0) + ' cm</text>');

    // module ticks along the ground
    var modPx = s.mod * pxPerCm;
    out.push('<g stroke="rgba(244,245,247,.32)" stroke-width="1">');
    for (var i = 0; i <= d.Hmod; i++) {
      var my = groundY - i * modPx;
      if (my < 20) break;
      out.push('<line x1="' + (cx + wPx / 2 + 8).toFixed(2) + '" y1="' + my.toFixed(2) + '" x2="' + (cx + wPx / 2 + 14).toFixed(2) + '" y2="' + my.toFixed(2) + '"/>');
    }
    out.push('</g>');
    out.push('<text x="' + (cx + wPx / 2 + 18).toFixed(2) + '" y="' + (groundY - 4) + '" fill="rgba(244,245,247,.5)" font-family="IBM Plex Mono, monospace" font-size="9" letter-spacing="1">m × ' + d.Hmod + '</text>');

    // sheet marks
    out.push('<text x="64" y="46" fill="rgba(244,245,247,.42)" font-family="IBM Plex Mono, monospace" font-size="9" letter-spacing="2">KRANTZ WERK / WERKSTATT II</text>');
    out.push('<text x="416" y="46" fill="' + red + '" font-family="IBM Plex Mono, monospace" font-size="9" letter-spacing="2" text-anchor="end">BLATT ' + d.f.dwg + '</text>');
    out.push('<circle cx="404" cy="76" r="9" fill="' + col + '"/><rect x="386" y="88" width="18" height="18" fill="none" stroke="' + paper + '" stroke-width="1.2"/>');
    out.push('<text x="386" y="124" fill="rgba(244,245,247,.42)" font-family="IBM Plex Mono, monospace" font-size="8" letter-spacing="1">' + PROP[s.prop].label.replace(':', ' : ') + '</text>');

    return out.join('');
  }

  /* ---------------------------------------------------------------- blatt */
  function render() {
    var d = derived();
    var g = GLAZE[s.glz], m = MAT[s.mat], p = PROP[s.prop];

    $('#elev').innerHTML = '<title id="elevTitle">Elevation of the ' + d.f.name + ', ' + d.H.toFixed(0) + ' by ' + d.W.toFixed(0) + ' centimetres</title>' + svgEls(d);
    $('.elev').style.setProperty('--accentSwatch', g.hex);

    $('#dwgNo').textContent = d.f.dwg;
    $('#dwgName').textContent = d.f.name;
    $('#blattRef').textContent = 'Zeichnung ' + d.f.dwg;
    $('#famOut').textContent = d.f.name;
    $('#propOut').textContent = p.label;
    $('#modOut').textContent = s.mod + ' mm';
    $('#glzOut').textContent = g.label;
    $('#matOut').textContent = m.label;
    $('#qtyOut').textContent = s.qty + ' von 40';

    $$('#famSeg button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.fam === s.fam ? 'true' : 'false'); });
    $$('#propSeg button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.prop === s.prop ? 'true' : 'false'); });
    $$('#matSeg button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.mat === s.mat ? 'true' : 'false'); });
    $$('#glzSeg .sw').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.glz === s.glz ? 'true' : 'false'); });
    $('#mod').value = s.mod;
    $('#mod').setAttribute('aria-valuetext', s.mod + ' millimetres');
    $('#qtyVal').textContent = s.qty;

    var rows = [
      ['Objekt', d.f.name],
      ['Zeichnung', 'Nr. ' + d.f.dwg + ' / 1926'],
      ['Modul', s.mod + ' mm'],
      ['Verhältnis', p.label + ' — ' + p.name],
      ['Maß', 'H ' + d.H.toFixed(0) + ' · B ' + d.W.toFixed(0) + ' cm'],
      ['Werkstoff', m.label + ', ' + m.note],
      ['Glasur', g.label + (d.glazeTakes ? ', Ton' : ', nicht aufgetragen')],
      ['Stückzahl', s.qty + ' von 40'],
      ['Preis', 'RM ' + d.total]
    ];
    $('#blatt').innerHTML = rows.map(function (r) {
      return '<div><span>' + r[0] + '</span><span class="dots"></span><b>' + r[1] + '</b></div>';
    }).join('');

    var wMod = d.Wmod;
    var checks = [
      ['ok', 'Höhe ' + d.Hmod + ' Modul — im Raster'],
      ['ok', 'Verhältnis ' + p.label + ' — zulässig'],
      [d.glazeTakes ? 'ok' : 'warn', d.glazeTakes
        ? 'Glasur ' + g.label + ' auf Steingut — brennt'
        : 'Glasur ' + g.label + ' auf ' + m.label + ' — nicht brennbar'],
      ['ok', 'Breite ' + wMod.toFixed(2) + ' Modul — Auflage ' + s.qty + '/40']
    ];
    $('#pruef').innerHTML = checks.map(function (c) {
      return '<div class="' + c[0] + '"><i aria-hidden="true">' + (c[0] === 'ok' ? '✓' : '!') + '</i>' + c[1] + '</div>';
    }).join('');

    window.__blatt = 'WERKBLATT — KRANTZ WERK, DESSAU\n' + rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') +
      '\nPrüfung: ' + checks.map(function (c) { return (c[0] === 'ok' ? '[ok] ' : '[!] ') + c[1]; }).join(' · ');
  }

  /* ------------------------------------------------------------- bindings */
  $$('#famSeg button').forEach(function (b) {
    b.addEventListener('click', function () { s.fam = b.dataset.fam; render(); });
  });
  $$('#propSeg button').forEach(function (b) {
    b.addEventListener('click', function () { s.prop = b.dataset.prop; render(); });
  });
  $$('#matSeg button').forEach(function (b) {
    b.addEventListener('click', function () { s.mat = b.dataset.mat; render(); });
  });
  $$('#glzSeg .sw').forEach(function (b) {
    b.addEventListener('click', function () { s.glz = b.dataset.glz; render(); });
  });
  $('#mod').addEventListener('input', function (e) {
    s.mod = parseInt(e.target.value, 10) || 24;
    render();
  });
  $('#qtyMinus').addEventListener('click', function () { s.qty = Math.max(1, s.qty - 1); render(); });
  $('#qtyPlus').addEventListener('click', function () { s.qty = Math.min(12, s.qty + 1); render(); });

  $('#resetBtn').addEventListener('click', function () {
    s = Object.assign({}, DEF);
    render();
    var note = $('#copied');
    note.textContent = 'Zurückgesetzt ↺';
    note.classList.add('is-on');
    setTimeout(function () { note.classList.remove('is-on'); }, 1800);
  });

  var copyTimer = null;
  $('#copyBtn').addEventListener('click', function () {
    var note = $('#copied');
    window.kwCopy(window.__blatt, function () {
      note.textContent = 'Kopiert ✓';
      note.classList.add('is-on');
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () { note.classList.remove('is-on'); }, 2600);
    }, function () {
      note.textContent = 'Kopieren blockiert — markiert';
      note.classList.add('is-on');
    });
  });

  render();
})();

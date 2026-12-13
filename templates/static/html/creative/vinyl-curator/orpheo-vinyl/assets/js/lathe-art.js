/* ORPHEO VINYL — cutout line art for lacquer discs, cartridges and preamps.
   Every drawing is transparent, drawn in paths only, and sized to the card. */
(function () {
  'use strict';

  var MONO = "'Commit Mono', monospace";

  function grooves(cx, cy, rOuter, rInner, count, base) {
    var out = '';
    for (var i = 0; i < count; i++) {
      var t = i / (count - 1);
      var r = rOuter - (rOuter - rInner) * t;
      var op = (base * (0.9 - t * 0.55)).toFixed(3);
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r.toFixed(2) + '" stroke-opacity="' + op + '"/>';
    }
    return out;
  }

  /* ---------------------------------------------------------------- discs */
  function disc(o) {
    var cx = 110, cy = 108, R = o.r || 82;
    var label = o.label || '#E11D48';
    var labelR = R * 0.34;
    var ink = 'currentColor';
    var body = '';
    if (o.clear) {
      body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 2) + '" fill="rgba(232,236,244,0.05)" stroke="none"/>';
      body += '<path d="M' + (cx - R + 8) + ' ' + (cy - 34) + ' a ' + (R - 8) + ' ' + (R - 8) + ' 0 0 1 26 -46" stroke="rgba(232,236,244,0.28)" stroke-width="5" fill="none" stroke-linecap="round"/>';
    } else {
      body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 1) + '" fill="rgba(6,8,13,0.72)" stroke="none"/>';
    }
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" stroke="' + ink + '" stroke-width="1.3" stroke-opacity=".85"/>';
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 2.6) + '" stroke="' + ink + '" stroke-opacity=".35"/>';
    body += grooves(cx, cy, R - 5, labelR + 6, o.density || 16, o.grooveOpacity || 0.26);
    body += '<path d="M' + (cx - R + 4) + ' ' + (cy - R * 0.55) + ' A ' + (R - 4) + ' ' + (R - 4) + ' 0 0 1 ' + (cx + R * 0.2) + ' ' + (cy - R + 6) + '" stroke="rgba(255,255,255,0.16)" stroke-width="3.5" fill="none"/>';
    if (o.test) {
      body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (labelR + 16) + '" stroke="' + label + '" stroke-opacity=".55" stroke-dasharray="2 4"/>';
      body += '<text x="' + cx + '" y="' + (cy - labelR - 22) + '" text-anchor="middle" fill="' + label + '" stroke="none" font-family="' + MONO + '" font-size="6.5" letter-spacing="1.4">TEST PRESSING</text>';
    }
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + labelR + '" fill="' + label + '" stroke="none"/>';
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + labelR + '" stroke="rgba(241,245,249,0.35)"/>';
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (labelR - 5) + '" stroke="rgba(241,245,249,0.18)"/>';
    var lblInk = o.labelInk || '#F1F5F9';
    body += '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" fill="' + lblInk + '" stroke="none" font-family="' + MONO + '" font-size="5.6" letter-spacing="1.1" opacity=".92">' + (o.labelTop || 'ORPHEO') + '</text>';
    body += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" fill="' + lblInk + '" stroke="none" font-family="' + MONO + '" font-size="4.4" letter-spacing="0.8" opacity=".65">' + (o.labelSub || '33.33 · SIDE A') + '</text>';
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="3.1" fill="' + (o.labelInk ? '#F1F5F9' : '#0B0D14') + '" stroke="rgba(241,245,249,0.45)" stroke-width="1"/>';
    if (o.ticks) {
      body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 5) + '" stroke="' + ink + '" stroke-opacity=".3" stroke-dasharray="1 6"/>';
    }
    return '<svg viewBox="6 6 208 208" fill="none" aria-hidden="true"><g stroke="' + ink + '" stroke-width="1">' + body + '</g></svg>';
  }

  /* ----------------------------------------------------------- cartridges */
  function cartridge(o) {
    var ink = 'currentColor';
    var accent = o.accent || '#E11D48';
    var g = '';
    g += '<g transform="rotate(-7 110 110)">';
    /* mounting plate */
    g += '<path d="M60 62 h100 v26 h-100 z" stroke="' + ink + '" stroke-opacity=".55"/>';
    g += '<circle cx="72" cy="75" r="4.2" stroke="' + ink + '" stroke-opacity=".7"/>';
    g += '<circle cx="148" cy="75" r="4.2" stroke="' + ink + '" stroke-opacity=".7"/>';
    if (o.body === 'slab') {
      g += '<path d="M64 88 h92 l7 46 h-106 z" fill="rgba(26,32,46,0.85)" stroke="' + ink + '" stroke-opacity=".85"/>';
      g += '<path d="M70 96 h80" stroke="' + ink + '" stroke-opacity=".3"/>';
      g += '<path d="M110 134 v18" stroke="' + ink + '" stroke-width="1.6"/>';
      g += '<path d="M110 152 l-4 8 4 6 4-6z" fill="' + accent + '" stroke="none"/>';
      g += '<circle cx="92" cy="108" r="9" stroke="' + ink + '" stroke-opacity=".4"/>';
      g += '<circle cx="92" cy="108" r="3" fill="' + accent + '" stroke="none" opacity=".8"/>';
    }
    if (o.body === 'wedge') {
      g += '<path d="M60 90 h100 l-14 40 h-72 z" fill="rgba(26,32,46,0.85)" stroke="' + ink + '" stroke-opacity=".85"/>';
      g += '<path d="M74 96 h72 l-8 22 h-58 z" stroke="' + ink + '" stroke-opacity=".3"/>';
      g += '<path d="M104 130 v22" stroke="' + ink + '" stroke-width="1.6"/>';
      g += '<path d="M104 152 l-3.5 8 3.5 5 3.5-5z" fill="' + accent + '" stroke="none"/>';
      g += '<circle cx="110" cy="112" r="2.4" fill="' + accent + '" stroke="none"/>';
    }
    if (o.body === 'open') {
      g += '<path d="M62 92 h96 v14 h-96 z" fill="rgba(26,32,46,0.85)" stroke="' + ink + '" stroke-opacity=".85"/>';
      g += '<path d="M76 106 v26 l34 12 34-12 v-26" stroke="' + ink + '" stroke-opacity=".8"/>';
      g += '<path d="M84 112 v16 M136 112 v16" stroke="' + ink + '" stroke-opacity=".3"/>';
      g += '<path d="M110 144 v14" stroke="' + ink + '" stroke-width="1.5"/>';
      g += '<path d="M110 158 l-4 7 4 6 4-6z" fill="' + accent + '" stroke="none"/>';
    }
    if (o.body === 'slim') {
      g += '<path d="M70 90 h80 l-16 26 h-48 z" fill="rgba(26,32,46,0.85)" stroke="' + ink + '" stroke-opacity=".85"/>';
      g += '<path d="M86 116 v30" stroke="' + ink + '" stroke-opacity=".7"/>';
      g += '<path d="M86 146 h48" stroke="' + ink + '" stroke-opacity=".45"/>';
      g += '<path d="M110 146 v16" stroke="' + ink + '" stroke-width="1.5"/>';
      g += '<path d="M110 162 l11 6 -11 6 -11 -6z" fill="' + accent + '" fill-opacity=".16" stroke="' + accent + '"/>';
      g += '<circle cx="138" cy="104" r="3" fill="' + accent + '" stroke="none"/>';
    }
    if (o.body === 'twin') {
      g += '<path d="M62 88 h96 v30 h-96 z" fill="rgba(26,32,46,0.85)" stroke="' + ink + '" stroke-opacity=".85"/>';
      g += '<path d="M110 88 v30" stroke="' + ink + '" stroke-opacity=".35"/>';
      g += '<circle cx="86" cy="103" r="8" stroke="' + ink + '" stroke-opacity=".45"/>';
      g += '<circle cx="134" cy="103" r="8" stroke="' + ink + '" stroke-opacity=".45"/>';
      g += '<path d="M110 118 v20" stroke="' + ink + '" stroke-width="1.6"/>';
      g += '<path d="M110 138 l-4 8 4 6 4-6z" fill="' + accent + '" stroke="none"/>';
    }
    /* small brand plate */
    g += '<text x="110" y="84" text-anchor="middle" fill="' + ink + '" stroke="none" font-family="' + MONO + '" font-size="4.6" letter-spacing="1.2" fill-opacity=".55">' + (o.mark || 'ORPHEO') + '</text>';
    g += '</g>';
    return '<svg viewBox="48 46 124 150" fill="none" aria-hidden="true"><g stroke="' + ink + '" stroke-width="1">' + g + '</g></svg>';
  }

  /* -------------------------------------------------------------- preamps */
  function preamp(o) {
    var ink = 'currentColor';
    var accent = o.accent || '#E11D48';
    var g = '';
    var W = 232, H = 118, X = 14, Y = 42;
    g += '<rect x="' + X + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="2" fill="rgba(17,21,32,0.9)" stroke="' + ink + '" stroke-opacity=".8"/>';
    g += '<rect x="' + (X + 6) + '" y="' + (Y + 6) + '" width="' + (W - 12) + '" height="' + (H - 12) + '" rx="1" stroke="' + ink + '" stroke-opacity=".22"/>';
    /* screws */
    [[X + 10, Y + 10], [X + W - 10, Y + 10], [X + 10, Y + H - 10], [X + W - 10, Y + H - 10]].forEach(function (p) {
      g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.2" stroke="' + ink + '" stroke-opacity=".5"/>';
      g += '<path d="M' + (p[0] - 1.4) + ' ' + p[1] + ' h2.8" stroke="' + ink + '" stroke-opacity=".5"/>';
    });
    if (o.panel === 'vu') {
      g += '<rect x="' + (X + 22) + '" y="' + (Y + 26) + '" width="86" height="52" stroke="' + ink + '" stroke-opacity=".5" fill="rgba(241,245,249,0.06)"/>';
      g += '<path d="M' + (X + 32) + ' ' + (Y + 70) + ' a 34 34 0 0 1 66 0" stroke="' + ink + '" stroke-opacity=".45"/>';
      g += '<path d="M' + (X + 48) + ' ' + (Y + 70) + ' a 18 18 0 0 1 34 0" stroke="' + accent + '" stroke-opacity=".65"/>';
      g += '<path d="M' + (X + 65) + ' ' + (Y + 70) + ' l14 -18" stroke="' + accent + '" stroke-width="1.2"/>';
      g += '<circle cx="' + (X + 65) + '" cy="' + (Y + 70) + '" r="2.2" fill="' + ink + '" stroke="none"/>';
      g += '<text x="' + (X + 65) + '" y="' + (Y + 36) + '" text-anchor="middle" fill="' + ink + '" stroke="none" font-family="' + MONO + '" font-size="4.6" letter-spacing="1.4" fill-opacity=".5">VU</text>';
      g += knob(X + 148, Y + 52, 15, ink, accent, 40);
      g += knob(X + 190, Y + 52, 10, ink, accent, 140);
      g += '<text x="' + (X + 148) + '" y="' + (Y + 80) + '" text-anchor="middle" fill="' + ink + '" stroke="none" font-family="' + MONO + '" font-size="4.2" letter-spacing="1" fill-opacity=".5">GAIN</text>';
      g += '<text x="' + (X + 190) + '" y="' + (Y + 80) + '" text-anchor="middle" fill="' + ink + '" stroke="none" font-family="' + MONO + '" font-size="4.2" letter-spacing="1" fill-opacity=".5">TRIM</text>';
    }
    if (o.panel === 'led') {
      g += knob(X + 34, Y + 52, 17, ink, accent, -30);
      g += knob(X + 82, Y + 52, 12, ink, accent, 90);
      for (var i = 0; i < 8; i++) {
        var x = X + 112 + i * 11;
        g += '<rect x="' + x + '" y="' + (Y + 30) + '" width="7" height="7" rx="1" stroke="' + ink + '" stroke-opacity=".45" fill="' + (i > 5 ? accent : 'none') + '" fill-opacity="' + (i > 5 ? '.75' : '0') + '"/>';
        g += '<rect x="' + x + '" y="' + (Y + 41) + '" width="7" height="4" rx="1" stroke="' + ink + '" stroke-opacity=".25"/>';
      }
      g += '<text x="' + (X + 112) + '" y="' + (Y + 62) + '" fill="' + ink + '" stroke="none" font-family="' + MONO + '" font-size="4.2" letter-spacing="1" fill-opacity=".45">−18  −12  −6  0</text>';
      g += '<path d="M' + (X + 24) + ' ' + (Y + 86) + ' h' + (W - 48) + '" stroke="' + ink + '" stroke-opacity=".2"/>';
      g += '<text x="' + (X + 26) + '" y="' + (Y + 98) + '" fill="' + ink + '" stroke="none" font-family="' + MONO + '" font-size="4.6" letter-spacing="1.2" fill-opacity=".5">' + (o.model || '') + '</text>';
    }
    if (o.panel === 'valve') {
      [0, 1].forEach(function (k) {
        var cx = X + 52 + k * 46;
        g += '<ellipse cx="' + cx + '" cy="' + (Y + 54) + '" rx="13" ry="24" stroke="' + ink + '" stroke-opacity=".55" fill="rgba(241,245,249,0.05)"/>';
        g += '<path d="M' + cx + ' ' + (Y + 36) + ' v36" stroke="' + accent + '" stroke-opacity=".75"/>';
        g += '<path d="M' + (cx - 6) + ' ' + (Y + 46) + ' h12 M' + (cx - 6) + ' ' + (Y + 56) + ' h12" stroke="' + accent + '" stroke-opacity=".4"/>';
        g += '<circle cx="' + cx + '" cy="' + (Y + 26) + '" r="2" stroke="' + ink + '" stroke-opacity=".5"/>';
      });
      g += '<circle cx="' + (X + 148) + '" cy="' + (Y + 40) + '" r="9" stroke="' + ink + '" stroke-opacity=".6"/>';
      g += '<circle cx="' + (X + 176) + '" cy="' + (Y + 40) + '" r="9" stroke="' + ink + '" stroke-opacity=".6"/>';
      g += '<path d="M' + (X + 148) + ' ' + (Y + 62) + ' v14 M' + (X + 176) + ' ' + (Y + 62) + ' v14" stroke="' + ink + '" stroke-opacity=".35"/>';
      g += '<rect x="' + (X + 136) + '" y="' + (Y + 82) + '" width="54" height="18" stroke="' + ink + '" stroke-opacity=".4"/>';
      g += '<text x="' + (X + 163) + '" y="' + (Y + 94) + '" text-anchor="middle" fill="' + ink + '" stroke="none" font-family="' + MONO + '" font-size="4.4" letter-spacing="1" fill-opacity=".55">6DJ8</text>';
    }
    if (o.panel === 'ref') {
      g += '<circle cx="' + (X + 52) + '" cy="' + (Y + 54) + '" r="26" stroke="' + ink + '" stroke-opacity=".55"/>';
      g += '<circle cx="' + (X + 52) + '" cy="' + (Y + 54) + '" r="20" stroke="' + ink + '" stroke-opacity=".25" stroke-dasharray="1 3"/>';
      for (var s = 0; s < 12; s++) {
        var a = (s / 12) * Math.PI * 2;
        g += '<path d="M' + (X + 52 + Math.cos(a) * 21).toFixed(1) + ' ' + (Y + 54 + Math.sin(a) * 21).toFixed(1) + ' L' + (X + 52 + Math.cos(a) * 25).toFixed(1) + ' ' + (Y + 54 + Math.sin(a) * 25).toFixed(1) + '" stroke="' + ink + '" stroke-opacity=".45"/>';
      }
      g += '<path d="M' + (X + 52) + ' ' + (Y + 54) + ' l0 -18" stroke="' + accent + '" stroke-width="1.4"/>';
      g += '<circle cx="' + (X + 52) + '" cy="' + (Y + 54) + '" r="3" fill="' + accent + '" stroke="none"/>';
      [0, 1, 2].forEach(function (k) {
        g += '<rect x="' + (X + 96) + '" y="' + (Y + 30 + k * 16) + '" width="60" height="8" stroke="' + ink + '" stroke-opacity=".4"/>';
        g += '<rect x="' + (X + 98) + '" y="' + (Y + 32 + k * 16) + '" width="' + (20 + k * 12) + '" height="4" fill="' + ink + '" fill-opacity=".18" stroke="none"/>';
      });
      g += '<circle cx="' + (X + 184) + '" cy="' + (Y + 44) + '" r="7" stroke="' + ink + '" stroke-opacity=".55"/>';
      g += '<circle cx="' + (X + 184) + '" cy="' + (Y + 44) + '" r="2" fill="' + accent + '" stroke="none"/>';
      g += '<text x="' + (X + 184) + '" y="' + (Y + 64) + '" text-anchor="middle" fill="' + ink + '" stroke="none" font-family="' + MONO + '" font-size="4.2" letter-spacing="1" fill-opacity=".5">REF</text>';
    }
    if (o.panel === 'ms') {
      [0, 1].forEach(function (k) {
        var cx = X + 46 + k * 34;
        g += '<path d="M' + cx + ' ' + (Y + 34) + ' v12" stroke="' + ink + '" stroke-opacity=".7" stroke-width="2"/>';
        g += '<circle cx="' + cx + '" cy="' + (Y + 52) + '" r="5" fill="' + (k ? accent : 'none') + '" fill-opacity="' + (k ? '.7' : '0') + '" stroke="' + ink + '" stroke-opacity=".6"/>';
        g += '<text x="' + cx + '" y="' + (Y + 68) + '" text-anchor="middle" fill="' + ink + '" stroke="none" font-family="' + MONO + '" font-size="4.4" letter-spacing="1" fill-opacity=".55">' + (k ? 'SIDE' : 'MID') + '</text>';
      });
      g += '<circle cx="' + (X + 132) + '" cy="' + (Y + 50) + '" r="15" stroke="' + ink + '" stroke-opacity=".5"/>';
      g += '<path d="M' + (X + 132) + ' ' + (Y + 50) + ' l9 -9" stroke="' + accent + '" stroke-width="1.3"/>';
      g += '<text x="' + (X + 132) + '" y="' + (Y + 78) + '" text-anchor="middle" fill="' + ink + '" stroke="none" font-family="' + MONO + '" font-size="4.2" letter-spacing="1" fill-opacity=".5">PHASE</text>';
      g += '<rect x="' + (X + 164) + '" y="' + (Y + 36) + '" width="46" height="24" stroke="' + ink + '" stroke-opacity=".4"/>';
      g += '<circle cx="' + (X + 176) + '" cy="' + (Y + 48) + '" r="6" stroke="' + ink + '" stroke-opacity=".6"/>';
      g += '<circle cx="' + (X + 198) + '" cy="' + (Y + 48) + '" r="6" stroke="' + ink + '" stroke-opacity=".6"/>';
      g += '<circle cx="' + (X + 176) + '" cy="' + (Y + 48) + '" r="1.6" fill="' + ink + '" stroke="none" opacity=".6"/>';
    }
    /* xlr connectors */
    var xlrCount = o.xlr || 2;
    for (var x2 = 0; x2 < xlrCount; x2++) {
      var cxx = X + 30 + x2 * 26, cyy = Y + H - 18;
      g += '<circle cx="' + cxx + '" cy="' + cyy + '" r="8" stroke="' + ink + '" stroke-opacity=".55"/>';
      [0, 1, 2].forEach(function (k) {
        var a = (-90 + k * 120) * Math.PI / 180;
        g += '<circle cx="' + (cxx + Math.cos(a) * 4).toFixed(1) + '" cy="' + (cyy + Math.sin(a) * 4).toFixed(1) + '" r="1.3" fill="' + ink + '" fill-opacity=".5" stroke="none"/>';
      });
    }
    /* IEC + power */
    g += '<path d="M' + (X + W - 74) + ' ' + (Y + H - 26) + ' h26 l4 6 v10 h-34 v-10 z" stroke="' + ink + '" stroke-opacity=".45"/>';
    g += '<circle cx="' + (X + W - 22) + '" cy="' + (Y + H - 18) + '" r="7" stroke="' + ink + '" stroke-opacity=".55"/>';
    g += '<path d="M' + (X + W - 22) + ' ' + (Y + H - 25) + ' v14" stroke="' + ink + '" stroke-opacity=".6"/>';
    return '<svg viewBox="4 28 252 144" fill="none" aria-hidden="true"><g stroke="' + ink + '" stroke-width="1">' + g + '</g></svg>';
  }

  function knob(cx, cy, r, ink, accent, angle) {
    var a = (angle - 90) * Math.PI / 180;
    var s = '';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="rgba(11,13,20,0.9)" stroke="' + ink + '" stroke-opacity=".65"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 4) + '" stroke="' + ink + '" stroke-opacity=".2"/>';
    s += '<path d="M' + cx + ' ' + cy + ' l' + (Math.cos(a) * (r - 3)).toFixed(1) + ' ' + (Math.sin(a) * (r - 3)).toFixed(1) + '" stroke="' + accent + '" stroke-width="1.5"/>';
    return s;
  }

  var ART = {
    disc: disc,
    cartridge: cartridge,
    preamp: preamp
  };

  window.OrpheoArt = {
    make: function (kind, opt) {
      var fn = ART[kind] || disc;
      return fn(opt || {});
    }
  };
})();

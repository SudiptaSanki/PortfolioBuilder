/* ==========================================================================
   Soren Sailworks — wing-art.js
   Hand-built SVG cutouts: the carbon wing-sail rig (assembled / exploded)
   and the 16 background-less component cutouts.
   No <rect> backdrop anywhere: everything is drawn as an open cutout.
   ========================================================================== */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var uid = 0;

  function defs(idp) {
    return (
      '<defs>' +
      '<linearGradient id="' + idp + '-carbon" x1="0" y1="0" x2="0.9" y2="0.8">' +
      '<stop offset="0" stop-color="#17456f"/>' +
      '<stop offset="0.42" stop-color="#0f3054"/>' +
      '<stop offset="0.78" stop-color="#0a2038"/>' +
      '<stop offset="1" stop-color="#081729"/>' +
      "</linearGradient>" +
      '<linearGradient id="' + idp + '-skin" x1="0.05" y1="0" x2="1" y2="0.9">' +
      '<stop offset="0" stop-color="#164a79"/>' +
      '<stop offset="0.5" stop-color="#0e2d4b"/>' +
      '<stop offset="1" stop-color="#071728"/>' +
      "</linearGradient>" +
      '<linearGradient id="' + idp + '-metal" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f0f6fb"/>' +
      '<stop offset="0.38" stop-color="#ccd8e4"/>' +
      '<stop offset="0.72" stop-color="#9fb0c2"/>' +
      '<stop offset="1" stop-color="#7b8ea3"/>' +
      "</linearGradient>" +
      '<linearGradient id="' + idp + '-sheen" x1="0" y1="0" x2="0.4" y2="1">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity="0.16"/>' +
      '<stop offset="0.6" stop-color="#ffffff" stop-opacity="0"/>' +
      "</linearGradient>" +
      "</defs>"
    );
  }

  /* ---- one rig, built as separate physical parts ------------------------ */
  /* variant: 'sloop' | 'twinskin' | 'solid' | 'twinmast'                  */
  function rigParts(idp, variant) {
    var MX = 556;             // mast centreline
    var HEAD = 128;           // head of rig
    var FOOT = 806;           // foot of sail / boom centreline
    var REACH = variant === "solid" ? 356 : 404; // max chord
    var N = variant === "twinskin" ? 11 : 9;

    function chord(t) {
      // t 0..1 from head to foot
      var base = Math.sin(Math.PI * 0.5 * Math.pow(t, 0.58));
      var roach = 0.055 * Math.sin(Math.PI * t);
      return (base + roach) * REACH;
    }

    var leech = [];
    var steps = 26;
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var y = HEAD + (FOOT - HEAD) * t;
      leech.push([MX + 20 + chord(t), y]);
    }

    var sailPath =
      "M" + (MX + 20) + " " + HEAD +
      " L" + leech.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L") +
      " L" + (MX + 16) + " " + (FOOT - 2) +
      " Z";

    var battens = "";
    for (var b = 1; b <= N; b++) {
      var tb = b / (N + 1);
      var yb = HEAD + (FOOT - HEAD) * tb;
      var xb = MX + 20 + chord(tb);
      var sag = 0.055 * (xb - MX - 20);
      battens +=
        '<path d="M' + (MX + 19) + " " + (yb + 2).toFixed(1) +
        " Q" + (MX + 20 + (xb - MX - 20) * 0.5).toFixed(1) + " " + (yb - sag).toFixed(1) +
        " " + xb.toFixed(1) + " " + yb.toFixed(1) + '" class="a-batten"/>';
    }

    var spar =
      '<g data-part="spar">' +
      '<path d="M' + (MX - 15) + " " + (HEAD - 6) + " L" + (MX + 15) + " " + (HEAD - 6) +
      " L" + (MX + 36) + " " + (FOOT + 58) + " L" + (MX - 36) + " " + (FOOT + 58) + ' Z" class="a-spar"/>' +
      '<path d="M' + (MX + 3) + " " + (HEAD + 8) + " L" + (MX + 16) + " " + (FOOT + 40) + '" class="a-groove"/>' +
      '<path d="M' + (MX - 15) + " " + (HEAD - 6) + " L" + (MX - 36) + " " + (FOOT + 58) + '" class="a-hair"/>' +
      (function () {
        var out = "";
        for (var s = 1; s < 11; s++) {
          var ys = HEAD + ((FOOT + 50 - HEAD) / 11) * s;
          var halfw = 15 + (21 / 11) * s;
          out += '<path d="M' + (MX - halfw) + " " + ys.toFixed(1) + " L" + (MX + halfw) + " " + ys.toFixed(1) + '" class="a-section"/>';
        }
        return out;
      })() +
      '<path d="M' + (MX - 17) + " " + (HEAD - 7) + " h34 v10 h-34 z\" class=\"a-lime-fill\"/>" +
      "</g>";

    var slotPath = (function () {
      var pts = [];
      for (var s2 = 0; s2 <= steps; s2++) {
        var t2 = s2 / steps;
        var y2 = HEAD + (FOOT - HEAD) * t2;
        pts.push([MX + 20 + chord(t2) * 0.63, y2]);
      }
      return "M" + pts.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L");
    })();

    var sail =
      '<g data-part="sail">' +
      '<path d="' + sailPath + '" class="a-skin"/>' +
      (variant === "twinskin"
        ? '<path d="' + sailPath + '" class="a-inner-leech" transform="translate(-15 -2)"/>' +
          '<path d="' + sailPath + '" class="a-inner-leech-faint" transform="translate(-28 -4)"/>'
        : "") +
      (variant === "solid" ? '<path d="' + slotPath + '" class="a-slot"/>' : "") +
      battens +
      '<path d="' + sailPath + '" class="a-leech"/>' +
      '<path d="' + sailPath + '" class="a-sheen"/>' +
      "</g>";

    var flap =
      '<g data-part="flap">' +
      '<path d="M' + (MX + 300) + " " + (HEAD + 146) +
      " C" + (MX + 396) + " " + (HEAD + 300) +
      " " + (MX + 414) + " " + (FOOT - 160) +
      " " + (MX + 392) + " " + (FOOT - 18) +
      " L" + (MX + 356) + " " + (FOOT - 14) +
      " C" + (MX + 378) + " " + (FOOT - 170) +
      " " + (MX + 360) + " " + (HEAD + 320) +
      " " + (MX + 266) + " " + (HEAD + 168) + ' Z" class="a-flap"/>' +
      '<path d="M' + (MX + 300) + " " + (HEAD + 146) +
      " C" + (MX + 340) + " " + (HEAD + 320) +
      " " + (MX + 352) + " " + (FOOT - 180) +
      " " + (MX + 356) + " " + (FOOT - 14) + '" class="a-hair-lime"/>' +
      '<g class="a-gap-dim">' +
      '<path d="M' + (MX + 392) + " " + (FOOT - 62) + " h22" + '" class="a-dim"/>' +
      "</g>" +
      "</g>";

    var boom =
      '<g data-part="boom">' +
      '<path d="M' + (MX + 4) + " " + (FOOT - 4) +
      " L" + (MX + 418) + " " + (FOOT + 18) +
      " L" + (MX + 418) + " " + (FOOT + 34) +
      " L" + (MX + 4) + " " + (FOOT + 14) + ' Z" class="a-metal"/>' +
      '<path d="M' + (MX + 6) + " " + (FOOT + 4) + " L" + (MX + 417) + " " + (FOOT + 25) + '" class="a-metal-hair"/>' +
      '<circle cx="' + (MX + 420) + '" cy="' + (FOOT + 26) + '" r="11" class="a-metal"/>' +
      '<circle cx="' + (MX + 420) + '" cy="' + (FOOT + 26) + '" r="4" class="a-orange-fill"/>' +
      '<ellipse cx="' + (MX + 12) + '" cy="' + (FOOT + 8) + '" rx="13" ry="17" class="a-orange-fill"/>' +
      '<ellipse cx="' + (MX + 12) + '" cy="' + (FOOT + 8) + '" rx="5" ry="8" class="a-carbon-fill"/>' +
      "</g>";

    var drive =
      '<g data-part="drive">' +
      '<path d="M' + (MX - 250) + " " + (FOOT + 62) + " H" + (MX + 262) + '" class="a-track"/>' +
      '<path d="M' + (MX - 250) + " " + (FOOT + 58) + " H" + (MX + 262) + '" class="a-track-hair"/>' +
      (function () {
        var out = "";
        for (var k = 0; k <= 14; k++) {
          var xk = MX - 250 + (512 / 14) * k;
          out += '<path d="M' + xk.toFixed(1) + " " + (FOOT + 56) + " v11" + '" class="a-track-tick"/>';
        }
        return out;
      })() +
      '<g class="a-car">' +
      '<path d="M' + (MX - 56) + " " + (FOOT + 42) + " h112 l10 15 h-132 z\" class=\"a-orange-fill\"/>" +
      '<path d="M' + (MX - 46) + " " + (FOOT + 46) + " h94" + '" class="a-carbon-fill-thin"/>' +
      '<circle cx="' + (MX - 40) + '" cy="' + (FOOT + 57) + '" r="4.5" class="a-carbon-fill"/>' +
      '<circle cx="' + (MX + 40) + '" cy="' + (FOOT + 57) + '" r="4.5" class="a-carbon-fill"/>' +
      "</g>" +
      '<g class="a-ram-l">' +
      '<path d="M' + (MX - 22) + " " + (FOOT + 48) + " L" + (MX - 86) + " " + (FOOT + 58) + '" class="a-ram-body"/>' +
      '<path d="M' + (MX - 86) + " " + (FOOT + 58) + " L" + (MX - 128) + " " + (FOOT + 58) + '" class="a-rod"/>' +
      '<circle cx="' + (MX - 132) + '" cy="' + (FOOT + 58) + '" r="5" class="a-metal"/>' +
      "</g>" +
      '<g class="a-ram-r">' +
      '<path d="M' + (MX + 22) + " " + (FOOT + 48) + " L" + (MX + 86) + " " + (FOOT + 58) + '" class="a-ram-body"/>' +
      '<path d="M' + (MX + 86) + " " + (FOOT + 58) + " L" + (MX + 128) + " " + (FOOT + 58) + '" class="a-rod"/>' +
      '<circle cx="' + (MX + 132) + '" cy="' + (FOOT + 58) + '" r="5" class="a-metal"/>' +
      "</g>" +
      '<path d="M' + (MX + 418) + " " + (FOOT + 34) + " L" + (MX + 296) + " " + (FOOT + 58) + '" class="a-sheet"/>' +
      '<circle cx="' + (MX + 296) + '" cy="' + (FOOT + 58) + '" r="6" class="a-metal"/>' +
      '<path d="M' + (MX - 40) + " " + (FOOT + 62) + " h80 l8 9 h-96 z\" class=\"a-carbon\"/>" +
      "</g>";

    return { spar: spar, sail: sail, flap: flap, boom: boom, drive: drive, MX: MX, HEAD: HEAD, FOOT: FOOT, sailPath: sailPath };
  }

  function referenceLines(MX, FOOT) {
    return (
      '<g class="a-ref">' +
      '<path d="M' + (MX - 330) + " " + (FOOT + 82) + " H" + (MX + 380) + '" class="a-dash"/>' +
      '<path d="M' + (MX - 330) + " " + (FOOT + 108) + " H" + (MX + 380) + '" class="a-dash-faint"/>' +
      '<path d="M' + (MX - 270) + " " + (FOOT + 40) + " V" + (FOOT + 124) + '" class="a-dash-faint"/>' +
      '<path d="M' + (MX + 320) + " " + (FOOT + 40) + " V" + (FOOT + 124) + '" class="a-dash-faint"/>' +
      "</g>"
    );
  }

  /* ---- full rig (preview / hero cutouts) -------------------------------- */
  function rigSVG(variant, opts) {
    opts = opts || {};
    var idp = "rig" + ++uid;
    var vb = "0 0 1200 1180";
    var art = "";

    if (variant === "twinmast") {
      // two independent wing masts, each a full cutout
      var L = rigParts(idp + "L", "sloop");
      var R = rigParts(idp + "R", "sloop");
      art =
        '<g transform="translate(-206 54) scale(0.7)">' + L.spar + L.sail + L.boom + "</g>" +
        '<g transform="translate(206 54) scale(0.7)">' + R.spar + R.sail + R.boom + "</g>" +
        referenceLines(558, 806);
    } else {
      var p = rigParts(idp, variant);
      art = p.spar + (opts.ghost ? '<path d="' + p.sailPath + '" class="a-ghost"/>' : "") +
        p.sail + p.flap + p.boom + p.drive + referenceLines(p.MX, p.FOOT) +
        (opts.labels ? labels() : "");
    }

    var style =
      "--carbon:url(#" + idp + "-carbon);--skin:url(#" + idp + "-skin);" +
      "--metal:url(#" + idp + "-metal);--sheen:url(#" + idp + "-sheen)";

    return (
      '<svg class="rig-svg' + (opts.cls ? " " + opts.cls : "") + '" viewBox="' + vb +
      '" role="img" aria-label="' + (opts.alt || "Carbon wing-sail rig cutout") + '" style="' + style + '">' +
      defs(idp) +
      '<g class="rig-root' + (opts.armed ? " is-armed" : "") + '">' + art + "</g></svg>"
    );
  }

  /* ---- 16 component cutouts -------------------------------------------- */
  var PARTS = {
    "wing-panel": function (idp) {
      return (
        '<path d="M20 118 C 40 64, 132 52, 168 84 C 178 94, 178 108, 168 116 C 132 146, 44 150, 20 126 Z" class="a-skin"/>' +
        '<path d="M20 118 C 40 64, 132 52, 168 84" class="a-leech"/>' +
        '<path d="M26 122 C 48 78, 128 68, 160 92" class="a-batten"/>' +
        '<path d="M32 128 C 58 100, 124 90, 156 104" class="a-batten"/>' +
        '<path d="M52 60 V146" class="a-hair-faint"/>' +
        '<path d="M20 118 L20 126" class="a-lime-stroke"/>'
      );
    },
    "wing-element": function (idp) {
      return (
        '<path d="M18 120 C 34 72, 96 58, 128 74 C 112 96, 112 116, 128 138 C 96 152, 34 156, 18 130 Z" class="a-carbon"/>' +
        '<path d="M140 96 C 156 78, 176 78, 184 92 C 176 106, 156 108, 140 104 Z" class="a-skin-2"/>' +
        '<path d="M126 88 C 136 92, 136 112, 126 118" class="a-gap-line"/>' +
        '<path d="M18 120 C 34 72, 96 58, 128 74" class="a-hair"/>' +
        '<path d="M40 104 H108" class="a-batten"/>'
      );
    },
    "camber-flap": function (idp) {
      return (
        '<path d="M30 74 C 96 60, 150 74, 176 96 C 150 126, 96 144, 30 130 Z" class="a-skin-2"/>' +
        '<path d="M30 74 C 96 60, 150 74, 176 96" class="a-leech"/>' +
        '<circle cx="30" cy="82" r="5" class="a-metal"/>' +
        '<circle cx="30" cy="122" r="5" class="a-metal"/>' +
        '<path d="M30 82 V122" class="a-hair"/>' +
        '<path d="M120 74 L120 46 H150" class="a-dim"/>' +
        '<path d="M120 74 v-4 M150 46 v4" class="a-dim"/>' +
        '<path d="M56 96 H150" class="a-batten"/>' +
        '<path d="M64 108 H146" class="a-batten-faint"/>'
      );
    },
    "batten-car": function (idp) {
      return (
        '<path d="M44 40 H72 V150 H44 Z" class="a-metal"/>' +
        '<path d="M52 56 H64 M52 76 H64 M52 96 H64 M52 116 H64" class="a-metal-hair"/>' +
        '<path d="M72 92 H156" class="a-carbon-stroke"/>' +
        '<path d="M72 100 H156" class="a-carbon-stroke"/>' +
        '<path d="M72 92 L156 84" class="a-batten"/>' +
        '<path d="M40 60 H52 V86 H40 Z" class="a-carbon"/>' +
        '<circle cx="58" cy="132" r="5" class="a-lime-fill"/>'
      );
    },
    "luff-car": function (idp) {
      return (
        '<path d="M52 34 H96 V166 H52 Z" class="a-skin" opacity="0.9"/>' +
        '<path d="M96 42 C 130 54, 130 146, 96 158" class="a-carbon"/>' +
        '<path d="M96 58 C 118 70, 118 130, 96 142" class="a-carbon-fill" opacity="0.55"/>' +
        '<path d="M52 34 V166" class="a-hair"/>' +
        '<circle cx="86" cy="100" r="6" class="a-lime-fill"/>' +
        '<path d="M112 46 v108" class="a-hair-faint"/>'
      );
    },
    "mast-spar": function (idp) {
      return (
        '<path d="M84 14 L104 14 L118 172 L74 172 Z" class="a-spar"/>' +
        '<path d="M94 20 L100 166" class="a-groove"/>' +
        '<path d="M74 172 L84 14" class="a-hair"/>' +
        '<path d="M79 48 H110 M77 84 H114 M76 120 H116" class="a-section"/>' +
        '<path d="M80 10 H108 V22 H80 Z" class="a-lime-fill"/>' +
        '<path d="M120 120 H160" class="a-dim"/>' +
        '<path d="M120 120 v-4 M160 120 v6" class="a-dim"/>'
      );
    },
    boom: function (idp) {
      return (
        '<path d="M28 92 L172 104 L172 118 L28 108 Z" class="a-metal"/>' +
        '<path d="M30 96 L171 108" class="a-metal-hair"/>' +
        '<circle cx="176" cy="111" r="8" class="a-metal"/>' +
        '<circle cx="176" cy="111" r="3" class="a-orange-fill"/>' +
        '<ellipse cx="30" cy="100" rx="10" ry="12" class="a-orange-fill"/>' +
        '<ellipse cx="30" cy="100" rx="4" ry="6" class="a-carbon-fill"/>' +
        '<path d="M120 104 v-14 h26" class="a-dim"/>' +
        '<path d="M70 100 v10" class="a-hair-faint"/>'
      );
    },
    spreaders: function (idp) {
      return (
        '<path d="M92 10 H108 L112 178 H88 Z" class="a-spar"/>' +
        '<path d="M96 34 L34 96" class="a-carbon-stroke-wide"/>' +
        '<path d="M104 34 L166 96" class="a-carbon-stroke-wide"/>' +
        '<path d="M34 96 L14 40" class="a-rod"/>' +
        '<path d="M166 96 L186 40" class="a-rod"/>' +
        '<path d="M20 34 C 20 60, 26 84, 34 96" class="a-hair-faint"/>' +
        '<path d="M180 34 C 180 60, 174 84, 166 96" class="a-hair-faint"/>' +
        '<circle cx="92" cy="46" r="5" class="a-lime-fill"/>' +
        '<path d="M34 96 h0" class="a-dim"/>'
      );
    },
    gooseneck: function (idp) {
      return (
        '<path d="M60 22 H96 V178 H60 Z" class="a-spar"/>' +
        '<path d="M104 74 L172 74 L172 96 L104 96 Z" class="a-metal"/>' +
        '<circle cx="104" cy="85" r="20" class="a-carbon"/>' +
        '<circle cx="104" cy="85" r="8" class="a-lime-fill"/>' +
        '<path d="M120 96 L150 126" class="a-carbon-stroke"/>' +
        '<path d="M112 100 L142 132" class="a-carbon-stroke"/>' +
        '<path d="M150 126 L172 122" class="a-metal-stroke"/>' +
        '<path d="M112 100 L120 96" class="a-carbon-stroke"/>'
      );
    },
    masthead: function (idp) {
      return (
        '<path d="M90 66 H110 L118 178 H82 Z" class="a-spar"/>' +
        '<path d="M78 62 H122 V74 H78 Z" class="a-lime-fill"/>' +
        '<path d="M100 62 V36" class="a-metal-stroke"/>' +
        '<path d="M100 40 L64 58" class="a-rod"/>' +
        '<path d="M100 40 L136 58" class="a-rod"/>' +
        '<path d="M64 58 V76" class="a-rod"/>' +
        '<circle cx="64" cy="84" r="7" class="a-carbon"/>' +
        '<circle cx="64" cy="84" r="3" class="a-lime-fill"/>' +
        '<circle cx="100" cy="30" r="9" class="a-carbon"/>' +
        '<circle cx="100" cy="30" r="4" class="a-orange-fill"/>' +
        '<path d="M136 58 l14 8" class="a-hair"/>'
      );
    },
    traveller: function (idp) {
      return (
        '<path d="M18 112 H182" class="a-track"/>' +
        '<path d="M18 118 H182" class="a-track-tick"/>' +
        '<path d="M26 106 v16 M42 106 v16 M58 106 v16 M154 106 v16 M170 106 v16" class="a-track-tick"/>' +
        '<path d="M74 92 H126 L134 110 H66 Z" class="a-orange-fill"/>' +
        '<path d="M80 96 H120" class="a-carbon-stroke"/>' +
        '<circle cx="80" cy="116" r="5" class="a-carbon"/>' +
        '<circle cx="120" cy="116" r="5" class="a-carbon"/>' +
        '<path d="M100 92 V66" class="a-metal-stroke"/>' +
        '<circle cx="100" cy="62" r="6" class="a-metal"/>'
      );
    },
    ram: function (idp) {
      return (
        '<path d="M44 78 H120 V122 H44 Z" class="a-metal"/>' +
        '<path d="M44 78 H120 V86 H44 Z" class="a-metal-hair"/>' +
        '<path d="M120 92 H164" class="a-lime-stroke-wide"/>' +
        '<circle cx="34" cy="100" r="12" class="a-carbon"/>' +
        '<circle cx="34" cy="100" r="5" class="a-carbon-fill"/>' +
        '<circle cx="172" cy="100" r="10" class="a-carbon"/>' +
        '<circle cx="172" cy="100" r="4" class="a-carbon-fill"/>' +
        '<path d="M44 104 H120" class="a-dim"/>' +
        '<path d="M60 122 v10 H104" class="a-dim"/>'
      );
    },
    cunningham: function (idp) {
      return (
        '<path d="M60 96 H124 V134 H60 Z" class="a-carbon"/>' +
        '<path d="M124 110 H150" class="a-metal-stroke-wide"/>' +
        '<circle cx="156" cy="110" r="7" class="a-metal"/>' +
        '<path d="M60 110 H28" class="a-metal-stroke"/>' +
        '<circle cx="22" cy="110" r="7" class="a-metal"/>' +
        '<path d="M84 96 V54 M100 96 V54" class="a-rod"/>' +
        '<circle cx="84" cy="50" r="5" class="a-lime-fill"/>' +
        '<circle cx="100" cy="50" r="5" class="a-lime-fill"/>' +
        '<path d="M84 50 C 84 36, 100 36, 100 50" class="a-hair-faint"/>'
      );
    },
    winch: function (idp) {
      return (
        '<ellipse cx="100" cy="148" rx="52" ry="16" class="a-carbon"/>' +
        '<path d="M48 148 V96 C 48 68, 152 68, 152 96 V148" class="a-metal"/>' +
        '<ellipse cx="100" cy="96" rx="52" ry="18" class="a-metal"/>' +
        '<ellipse cx="100" cy="96" rx="22" ry="8" class="a-carbon"/>' +
        '<path d="M60 84 V148 M76 78 V150 M92 76 V151 M108 76 V151 M124 78 V150 M140 84 V148" class="a-metal-hair"/>' +
        '<path d="M100 96 L134 122" class="a-carbon-stroke-wide"/>' +
        '<circle cx="134" cy="122" r="6" class="a-orange-fill"/>'
      );
    },
    "deck-track": function (idp) {
      return (
        '<path d="M16 128 H184" class="a-track"/>' +
        '<path d="M16 122 H184" class="a-track-tick"/>' +
        '<circle cx="36" cy="125" r="3" class="a-carbon-fill"/>' +
        '<circle cx="66" cy="125" r="3" class="a-carbon-fill"/>' +
        '<circle cx="96" cy="125" r="3" class="a-carbon-fill"/>' +
        '<circle cx="126" cy="125" r="3" class="a-carbon-fill"/>' +
        '<circle cx="156" cy="125" r="3" class="a-carbon-fill"/>' +
        '<path d="M100 106 H142 L150 126 H92 Z" class="a-carbon"/>' +
        '<path d="M110 106 V84" class="a-metal-stroke-wide"/>' +
        '<circle cx="110" cy="78" r="7" class="a-lime-fill"/>' +
        '<path d="M100 132 v14 H150" class="a-dim"/>'
      );
    },
    "foil-cant": function (idp) {
      return (
        '<path d="M46 92 H96 V132 H46 Z" class="a-carbon"/>' +
        '<path d="M96 108 L156 74" class="a-metal-stroke-wide"/>' +
        '<circle cx="96" cy="112" r="14" class="a-metal"/>' +
        '<circle cx="96" cy="112" r="6" class="a-carbon-fill"/>' +
        '<path d="M156 74 L150 30 L166 26 L172 70 Z" class="a-carbon"/>' +
        '<path d="M46 112 H20" class="a-metal-stroke"/>' +
        '<path d="M120 102 A 26 26 0 0 0 116 62" class="a-dim"/>' +
        '<path d="M100 130 l16 22 h12" class="a-dim"/>'
      );
    }
  };

  function partSVG(kind, opts) {
    opts = opts || {};
    var idp = "pt" + ++uid;
    var body = PARTS[kind] ? PARTS[kind](idp) : PARTS["wing-panel"](idp);
    var style =
      "--carbon:url(#" + idp + "-carbon);--skin:url(#" + idp + "-skin);" +
      "--metal:url(#" + idp + "-metal);--sheen:url(#" + idp + "-sheen)";
    return (
      '<svg class="part-svg' + (opts.cls ? " " + opts.cls : "") + '" viewBox="0 0 200 200" role="img" aria-label="' +
      (opts.alt || kind.replace(/-/g, " ") + " cutout") + '" style="' + style + '">' + defs(idp) + body + "</svg>"
    );
  }

  window.SorenArt = { rigSVG: rigSVG, partSVG: partSVG, PARTS: PARTS };
})();

/* ==========================================================================
   Soren Sailworks — aero.js
   Polar matrix + detail, tooltips, popover, ASCII tuft reveal, follower
   optic, session carousel.
   ========================================================================== */
(function () {
  "use strict";
  var S = window.Soren;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ----------------------------------------------------------- heat data */
  var AWA = [30, 50, 70, 90, 110, 130, 150];
  var CAMBER = [4, 6, 8, 10, 12, 14];
  var LD = [
    [1.4, 2.1, 2.8, 3.1, 2.9, 2.2, 1.6],
    [1.9, 2.9, 3.9, 4.4, 4.1, 3.2, 2.2],
    [2.3, 3.6, 4.9, 5.6, 5.3, 4.1, 2.7],
    [2.4, 3.8, 5.3, 6.2, 5.9, 4.6, 3.0],
    [2.2, 3.5, 4.9, 5.8, 5.6, 4.4, 2.9],
    [1.9, 3.0, 4.2, 5.0, 4.9, 3.9, 2.6]
  ];

  var grid = document.getElementById("hmGrid");
  var selected = { r: 3, c: 3 };

  function ramp(t) {
    var stops = [
      [16, 50, 79],
      [14, 116, 144],
      [132, 204, 22],
      [249, 115, 22]
    ];
    var x = Math.max(0, Math.min(1, t)) * 3;
    var i = Math.min(2, Math.floor(x));
    var f = x - i;
    var a = stops[i], b = stops[i + 1];
    return "rgb(" + Math.round(a[0] + (b[0] - a[0]) * f) + "," +
      Math.round(a[1] + (b[1] - a[1]) * f) + "," +
      Math.round(a[2] + (b[2] - a[2]) * f) + ")";
  }

  function buildGrid() {
    var head = '<div class="hm__row hm__row--head"><span class="hm__corner">Camber</span>';
    AWA.forEach(function (a) {
      head += '<button class="hm__colhead" type="button" tabindex="0" data-tip="Apparent wind angle at the masthead: ' +
        a + "° off the bow. Drag rises fast past 130°." + '">' + a + "°</button>";
    });
    head += "</div>";

    var rows = LD.map(function (row, r) {
      var out = '<div class="hm__row"><button class="hm__rowhead mono" type="button" tabindex="0" data-tip="Camber ' +
        CAMBER[r] + "% — depth of the section at its deepest point, as a share of chord." + '">' + CAMBER[r] + "%</button>";
      row.forEach(function (v, c) {
        var t = (v - 1.2) / (6.9 - 1.2);
        var dark = t > 0.62;
        out += '<button class="hm__cell" type="button" data-r="' + r + '" data-c="' + c + '" ' +
          'style="background:' + ramp(t) + ";color:" + (dark ? "#07131f" : "#e6eff8") + '" ' +
          'data-tip="Camber ' + CAMBER[r] + "% · AWA " + AWA[c] + "° · L/D " + v.toFixed(1) + ". Click for the polar." + '" ' +
          'aria-label="Camber ' + CAMBER[r] + " percent, apparent angle " + AWA[c] + " degrees, lift to drag " + v.toFixed(1) + '">' +
          v.toFixed(1) + "</button>";
      });
      return out + "</div>";
    }).join("");

    grid.innerHTML = head + rows;
  }

  function pick(r, c) {
    selected = { r: r, c: c };
    var ld = LD[r][c];
    var cl = 0.55 + (ld - 1.4) * 0.145;
    var cd = cl / ld;
    var drive = Math.round(ld * 296);
    document.getElementById("hmPick").textContent = "Camber " + CAMBER[r] + "% · AWA " + AWA[c] + "°";
    document.getElementById("hmCl").textContent = cl.toFixed(2);
    document.getElementById("hmCd").textContent = cd.toFixed(3);
    document.getElementById("hmLd").textContent = ld.toFixed(1);
    document.getElementById("hmDr").textContent = String(drive);
    Array.prototype.forEach.call(grid.querySelectorAll(".hm__cell"), function (b) {
      b.classList.toggle("is-on", Number(b.getAttribute("data-r")) === r && Number(b.getAttribute("data-c")) === c);
    });
  }

  buildGrid();
  Array.prototype.forEach.call(grid.querySelectorAll(".hm__cell"), function (b) {
    b.addEventListener("click", function () {
      pick(Number(b.getAttribute("data-r")), Number(b.getAttribute("data-c")));
      S.clank(0.4);
    });
  });
  pick(3, 3);

  /* -------------------------------------------------------------- tooltip */
  var tip = document.getElementById("tip");
  var tipEl = null;

  function showTip(el) {
    var text = el.getAttribute("data-tip");
    if (!text) return;
    tipEl = el;
    tip.textContent = text;
    tip.classList.add("is-on");
    tip.setAttribute("aria-hidden", "false");
    positionTip();
  }
  function positionTip() {
    if (!tipEl) return;
    var r = tipEl.getBoundingClientRect();
    var tw = tip.offsetWidth || 220;
    var th = tip.offsetHeight || 40;
    var x = r.left + r.width / 2 - tw / 2;
    x = Math.max(10, Math.min(window.innerWidth - tw - 10, x));
    var y = r.top - th - 10;
    if (y < 10) y = r.bottom + 10;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
  }
  function hideTip() {
    tipEl = null;
    tip.classList.remove("is-on");
    tip.setAttribute("aria-hidden", "true");
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-tip]"), function (el) {
    el.addEventListener("pointerenter", function () { showTip(el); });
    el.addEventListener("pointerleave", hideTip);
    el.addEventListener("focus", function () { showTip(el); });
    el.addEventListener("blur", hideTip);
    el.addEventListener("click", function () { if (tipEl) positionTip(); });
  });
  window.addEventListener("scroll", function () { if (tipEl) positionTip(); }, { passive: true });

  /* -------------------------------------------------------------- popover */
  var popBtn = document.getElementById("popBtn");
  var pop = document.getElementById("pop");

  function openPop() {
    pop.hidden = false;
    popBtn.setAttribute("aria-expanded", "true");
    var x = pop.querySelector(".pop__x");
    if (x) x.focus({ preventScroll: true });
  }
  function closePop() {
    if (pop.hidden) return;
    pop.hidden = true;
    popBtn.setAttribute("aria-expanded", "false");
    popBtn.focus({ preventScroll: true });
  }
  popBtn.addEventListener("click", function () {
    if (pop.hidden) openPop(); else closePop();
  });
  Array.prototype.forEach.call(pop.querySelectorAll("[data-pop-close]"), function (b) {
    b.addEventListener("click", closePop);
  });
  document.addEventListener("click", function (e) {
    if (!pop.hidden && !pop.contains(e.target) && !popBtn.contains(e.target)) {
      pop.hidden = true;
      popBtn.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!pop.hidden) closePop();
      hideTip();
    }
  });

  /* ----------------------------------------------------------- ascii plot */
  var pre = document.getElementById("asciiPre");
  var replay = document.getElementById("asciiReplay");

  function buildPlot() {
    var sep = {
      30: 34, 40: 45, 50: 58, 60: 70, 70: 82, 80: 92, 90: 96,
      100: 93, 110: 86, 120: 76, 130: 64, 140: 52, 150: 40
    };
    var angles = [150, 140, 130, 120, 110, 100, 90, 80, 70, 60, 50, 40, 30];
    var width = 62;
    var out = [];
    out.push("  CHORDWISE TUFT SURVEY · 14 m/s · GAP 6 mm · PORT SKIN");
    out.push("  ┌" + "─".repeat(width) + "┐");
    var ruler = "  │";
    for (var k = 0; k < width; k++) {
      var pc = Math.round((k / (width - 1)) * 100);
      ruler += pc % 10 === 0 ? "|" : " ";
    }
    out.push(ruler + "│  chord %");
    angles.forEach(function (a) {
      var cut = sep[a];
      var line = "  │";
      for (var i = 0; i < width; i++) {
        var p = Math.round((i / (width - 1)) * 100);
        var ch = "·";
        if (p >= cut) ch = "#";
        else if (p >= cut - 11) ch = "~";
        else if (p >= 27) ch = "-";
        line += ch;
      }
      out.push(line + "│ " + String(a).padStart(3, " ") + "°");
    });
    out.push("  └" + "─".repeat(width) + "┘");
    out.push("     ↑ head                        ↑ mid chord                    ↑ leech");
    return out.join("\n");
  }

  var FULL = buildPlot();
  var typing = null;

  function typePlot() {
    if (typing) clearInterval(typing);
    if (reduce.matches) {
      pre.textContent = FULL;
      return;
    }
    var i = 0;
    var chunk = Math.ceil(FULL.length / 80);
    pre.textContent = "";
    var caret = document.createElement("span");
    caret.className = "ascii__caret";
    pre.appendChild(caret);
    typing = setInterval(function () {
      i += chunk;
      var slice = FULL.slice(0, i);
      pre.textContent = slice;
      var c = document.createElement("span");
      c.className = "ascii__caret";
      pre.appendChild(c);
      if (i >= FULL.length) {
        clearInterval(typing);
        typing = null;
        setTimeout(function () {
          var last = pre.querySelector(".ascii__caret");
          if (last) last.remove();
        }, 1400);
      }
    }, 16);
  }

  if (pre) {
    pre.textContent = "";
    if ("IntersectionObserver" in window) {
      var started = false;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && !started) {
            started = true;
            typePlot();
            io.disconnect();
          }
        });
      }, { threshold: 0.2 });
      io.observe(pre);
    } else {
      typePlot();
    }
    replay.addEventListener("click", function () {
      typePlot();
      S.clank(0.5);
    });
  }

  /* ----------------------------------------------------------------- optic */
  var stage = document.getElementById("opticStage");
  var kase = document.getElementById("opticCase");
  var irises = Array.prototype.slice.call(document.querySelectorAll(".optic__iris"));
  var eyes = Array.prototype.slice.call(document.querySelectorAll(".optic__eye"));

  function moveGaze(cx, cy) {
    if (!stage) return;
    var target = 10;
    eyes.forEach(function (eye) {
      var r = eye.getBoundingClientRect();
      var ex = r.left + r.width / 2;
      var ey = r.top + r.height / 2;
      var dx = cx - ex;
      var dy = cy - ey;
      var d = Math.sqrt(dx * dx + dy * dy) || 1;
      var k = Math.min(1, d / 220);
      var ox = (dx / d) * target * k;
      var oy = (dy / d) * target * k;
      var iris = eye.querySelector(".optic__iris");
      if (iris) iris.style.transform = "translate(" + ox.toFixed(1) + "px," + oy.toFixed(1) + "px)";
    });
  }

  if (stage && !reduce.matches) {
    document.addEventListener("pointermove", function (e) {
      moveGaze(e.clientX, e.clientY);
    }, { passive: true });
    document.addEventListener("pointerleave", function () {
      irises.forEach(function (i) { i.style.transform = "translate(0,0)"; });
    });
    setInterval(function () {
      if (document.hidden || !kase.classList.contains("is-blinking")) {
        kase.classList.add("is-blinking");
        setTimeout(function () { kase.classList.remove("is-blinking"); }, 130);
      }
    }, 4200);
  }

  /* -------------------------------------------------------------- carousel */
  var slides = Array.prototype.slice.call(document.querySelectorAll(".car__slide"));
  var dots = Array.prototype.slice.call(document.querySelectorAll("[data-dot]"));
  var prev = document.getElementById("carPrev");
  var next = document.getElementById("carNext");
  var now = document.getElementById("carNow");
  var viewport = document.getElementById("carViewport");
  var idx = 0;

  function go(n) {
    idx = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) {
      var on = i === idx;
      s.hidden = !on;
      s.classList.toggle("is-on", on);
    });
    dots.forEach(function (d, i) {
      d.classList.toggle("is-on", i === idx);
      if (i === idx) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
    now.textContent = String(idx + 1).padStart(2, "0");
  }

  if (slides.length) {
    prev.addEventListener("click", function () { go(idx - 1); S.clank(0.3); });
    next.addEventListener("click", function () { go(idx + 1); S.clank(0.3); });
    dots.forEach(function (d) {
      d.addEventListener("click", function () { go(Number(d.getAttribute("data-dot"))); });
    });
    viewport.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
    });
    go(0);
  }

  /* ------------------------------------------------------------- readout */
  var optAwa = document.getElementById("optAwa");
  if (optAwa) {
    var awa = 41;
    setInterval(function () {
      if (document.hidden) return;
      awa = 41 + (Math.random() * 0.8 - 0.4);
      optAwa.textContent = awa.toFixed(1) + "°";
    }, 2600);
  }
})();

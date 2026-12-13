/* ==========================================================================
   Soren Sailworks — index.js
   Directory preview, shortlist, cutout scroll-explode, apparent-wind gauge.
   ========================================================================== */
(function () {
  "use strict";

  var A = window.SorenArt;
  var S = window.Soren;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var RIGS = [
    {
      no: "01", name: "Tern 24", status: "In build", variant: "sloop",
      luff: "24.0 m", area: "58 m²", wind: "4–22 kn",
      note: "Trailerable day racer. One skin, nine battens, mast up from the deck in eleven minutes with two people."
    },
    {
      no: "02", name: "Skua 32", status: "In build", variant: "twinskin",
      luff: "32.4 m", area: "96 m²", wind: "6–26 kn",
      note: "Club racer with a twin-skin head and the batten set cut to nine. Built to hold 26 kn upwind without reefing."
    },
    {
      no: "03", name: "Kestrel 42", status: "Delivered", variant: "twinskin",
      luff: "41.8 m", area: "152 m²", wind: "8–30 kn",
      note: "The rig that took the 42 through its Fastnet qualifier. Camber flap on a 3–11 mm gap, eleven battens, 412 kg."
    },
    {
      no: "04", name: "Petrel 56", status: "Delivered", variant: "twinskin",
      luff: "55.6 m", area: "238 m²", wind: "10–34 kn",
      note: "Offshore passagemaker. Two-piece spar so the whole rig ships inside a 40 ft container and splices on the quay."
    },
    {
      no: "05", name: "Albatross 72", status: "Sea trials", variant: "solid",
      luff: "71.4 m", area: "386 m²", wind: "12–38 kn",
      note: "Two-element solid wing on a rotating spar. Trial numbers are coming back at 38 kn apparent with the slot at 9 mm."
    },
    {
      no: "06", name: "Halcyon 96", status: "Concept", variant: "twinmast",
      luff: "96.2 m", area: "612 m²", wind: "14–42 kn",
      note: "Concept study: twin 96 m masts, 612 m² combined, envelope to 42 kn. On the table, not on the water."
    }
  ];

  /* ------------------------------------------------------- floating peek */
  var peek = document.getElementById("peek");
  var peekArt = document.getElementById("peekArt");
  var rows = Array.prototype.slice.call(document.querySelectorAll(".dir__row"));
  var hoverable = window.matchMedia("(hover: hover) and (min-width: 961px)");
  var artCache = {};
  var current = -1;

  function artFor(i) {
    if (!artCache[i]) artCache[i] = A.rigSVG(RIGS[i].variant, { alt: RIGS[i].name + " rig cutout", cls: "on-dark" });
    return artCache[i];
  }

  function fillPeek(i) {
    var r = RIGS[i];
    document.getElementById("peekNo").textContent = r.no + " / 06";
    document.getElementById("peekName").textContent = r.name;
    document.getElementById("peekNote").textContent = r.note;
    document.getElementById("peekLuff").textContent = r.luff;
    document.getElementById("peekArea").textContent = r.area;
    document.getElementById("peekWind").textContent = r.wind;
    var st = document.getElementById("peekStatus");
    st.textContent = r.status;
    st.className = "peek__status tag" + (/Sea|Concept/.test(r.status) ? " tag--orange" : "");
    peekArt.innerHTML = artFor(i);
  }

  function placePeek(row) {
    var rect = row.getBoundingClientRect();
    var w = peek.offsetWidth || 336;
    var h = peek.offsetHeight || 430;
    var x = Math.min(window.innerWidth - w - 24, Math.max(16, window.innerWidth - w - 56));
    var y = rect.top + rect.height / 2 - h / 2;
    y = Math.max(80, Math.min(window.innerHeight - h - 16, y));
    peek.style.left = x + "px";
    peek.style.top = y + "px";
  }

  function showPeek(i, row) {
    if (!hoverable.matches) return;
    if (current !== i) { fillPeek(i); current = i; }
    placePeek(row);
    peek.classList.add("is-on");
    peek.setAttribute("aria-hidden", "false");
  }
  function hidePeek() {
    peek.classList.remove("is-on");
    peek.setAttribute("aria-hidden", "true");
  }

  rows.forEach(function (row, i) {
    row.addEventListener("pointerenter", function () { showPeek(i, row); });
    row.addEventListener("pointerleave", hidePeek);
    row.addEventListener("focusin", function () { showPeek(i, row); });
    row.addEventListener("focusout", function (e) {
      if (!row.contains(e.relatedTarget)) hidePeek();
    });
  });
  window.addEventListener("scroll", function () { if (peek.classList.contains("is-on")) hidePeek(); }, { passive: true });
  window.addEventListener("resize", hidePeek);

  /* ------------------------------------------------------------- shortlist */
  var KEY = "soren-shortlist";
  var list = [];
  try {
    list = JSON.parse(sessionStorage.getItem(KEY) || "[]");
    if (!Array.isArray(list)) list = [];
  } catch (e) { list = []; }

  var countEl = document.querySelector("[data-shortlist-count]");
  var addBtns = Array.prototype.slice.call(document.querySelectorAll("[data-add]"));

  function saveList() {
    try { sessionStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
    if (countEl) countEl.textContent = String(list.length);
    addBtns.forEach(function (b) {
      var on = list.indexOf(Number(b.getAttribute("data-add"))) !== -1;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.textContent = on ? "✓" : "+";
      b.setAttribute("aria-label", (on ? "Remove " : "Add ") + RIGS[Number(b.getAttribute("data-add"))].name + (on ? " from" : " to") + " shortlist");
    });
  }

  addBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var i = Number(btn.getAttribute("data-add"));
      var at = list.indexOf(i);
      if (at === -1) {
        list.push(i);
        S.toast("Added to shortlist", RIGS[i].name + " is in your shortlist (" + (list.length) + " of 6). The count sits above the index.", "ok");
      } else {
        list.splice(at, 1);
        S.toast("Removed", RIGS[i].name + " is out of the shortlist (" + list.length + " left).", "ok");
      }
      saveList();
    });
  });
  saveList();

  /* ----------------------------------------------------------- copy index */
  var copyBtn = document.querySelector("[data-copy-index]");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = RIGS.map(function (r) {
        return r.no + "  " + r.name + " · " + r.luff + " luff · " + r.area + " · " + r.wind + " · " + r.status;
      }).join("\n");
      text = "Soren Sailworks — 2026 rig programme\n" + text;
      var done = function (ok) {
        if (ok) S.toast("Index copied", "Six rig lines are on your clipboard, in programme order.", "ok");
        else S.toast("Copy blocked", "The browser would not give the clipboard. Select the index and copy it by hand.", "warn");
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }).catch(function () { done(false); });
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done(ok);
      }
    });
  }

  /* -------------------------------------------------------- scroll explode */
  var exSection = document.getElementById("explode");
  var exArt = document.getElementById("exArt");
  var exBar = document.getElementById("exBar");
  var exPct = document.getElementById("exPct");
  var railItems = Array.prototype.slice.call(document.querySelectorAll(".ex__item"));

  exArt.innerHTML = A.rigSVG("twinskin", { armed: true, ghost: true, alt: "Kestrel 42 rig cutout, separated into five parts" });

  var partGroups = {};
  exArt.querySelectorAll("[data-part]").forEach(function (g) {
    partGroups[g.getAttribute("data-part")] = g;
  });

  var MOVES = {
    spar: { x: -6, y: -112, r: 0, px: 556, py: 460 },
    sail: { x: 120, y: 16, r: 2.4, px: 620, py: 470 },
    flap: { x: 188, y: 52, r: -3, px: 900, py: 500 },
    boom: { x: -24, y: 104, r: -1.2, px: 760, py: 820 },
    drive: { x: -168, y: 142, r: 0, px: 556, py: 900 }
  };

  var lastP = -1;
  function renderExplode(p) {
    if (Math.abs(p - lastP) < 0.0015) return;
    lastP = p;
    Object.keys(MOVES).forEach(function (k) {
      var g = partGroups[k];
      if (!g) return;
      var m = MOVES[k];
      g.setAttribute(
        "transform",
        "translate(" + (m.x * p).toFixed(2) + " " + (m.y * p).toFixed(2) + ") rotate(" +
        (m.r * p).toFixed(2) + " " + m.px + " " + m.py + ")"
      );
    });
    railItems.forEach(function (li) {
      var at = parseFloat(li.getAttribute("data-at"));
      var k = Math.max(0, Math.min(1, (p - at) / 0.16));
      li.classList.toggle("is-on", p >= at - 0.02);
      var bar = li.querySelector(".ex__bar");
      if (bar) bar.style.width = (k * 100).toFixed(1) + "%";
    });
    if (exBar) exBar.style.width = (p * 100).toFixed(1) + "%";
    if (exPct) exPct.textContent = String(Math.round(p * 100)).padStart(2, "0") + "%";
    Array.prototype.forEach.call(exArt.querySelectorAll(".a-ghost"), function (g) {
      g.style.opacity = Math.min(0.85, p * 1.6).toFixed(2);
    });
  }

  /* --------------------------------------------------------------- gauge */
  var gauSection = document.getElementById("apparent");
  var gauFill = document.getElementById("gauFill");
  var gauNeedle = document.getElementById("gauNeedle");
  var gauKn = document.getElementById("gauKn");
  var gauAwa = document.getElementById("gauAwa");
  var gauTws = document.getElementById("gauTws");
  var gauStw = document.getElementById("gauStw");
  var gauHeel = document.getElementById("gauHeel");
  var ticks = document.getElementById("gauTicks");

  (function buildTicks() {
    var svgNS = "http://www.w3.org/2000/svg";
    for (var v = 0; v <= 40; v += 5) {
      var ang = Math.PI - (v / 40) * Math.PI;
      var cx = 200, cy = 250, r1 = 146, r2 = v % 10 === 0 ? 130 : 137;
      var x1 = cx + Math.cos(ang) * r1, y1 = cy - Math.sin(ang) * r1;
      var x2 = cx + Math.cos(ang) * r2, y2 = cy - Math.sin(ang) * r2;
      var ln = document.createElementNS(svgNS, "line");
      ln.setAttribute("x1", x1.toFixed(1)); ln.setAttribute("y1", y1.toFixed(1));
      ln.setAttribute("x2", x2.toFixed(1)); ln.setAttribute("y2", y2.toFixed(1));
      if (v % 10 === 0) ln.setAttribute("class", "major");
      ticks.appendChild(ln);
      if (v % 10 === 0) {
        var tx = cx + Math.cos(ang) * 113, ty = cy - Math.sin(ang) * 113;
        var t = document.createElementNS(svgNS, "text");
        t.setAttribute("x", tx.toFixed(1));
        t.setAttribute("y", (ty + 3).toFixed(1));
        t.setAttribute("text-anchor", "middle");
        t.textContent = String(v);
        ticks.appendChild(t);
      }
    }
  })();

  var gauLast = -1;
  function renderGauge(p) {
    if (Math.abs(p - gauLast) < 0.002) return;
    gauLast = p;
    var kn = p * 24.6;
    if (gauKn) gauKn.textContent = kn.toFixed(1);
    if (gauAwa) gauAwa.textContent = (27 + p * 14).toFixed(1);
    if (gauTws) gauTws.textContent = (p * 18.4).toFixed(1);
    if (gauStw) gauStw.textContent = (p * 14.8).toFixed(1);
    if (gauHeel) gauHeel.textContent = (p * 22.4).toFixed(1);
    if (gauFill) gauFill.style.strokeDashoffset = String(100 - p * 100);
    if (gauNeedle) gauNeedle.style.transform = "rotate(" + (-90 + (kn / 40) * 180).toFixed(2) + "deg)";
  }

  /* ------------------------------------------------------------- driver */
  var hdrPx = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hdr")) || 0;

  // progress of the sticky stage: 0 when the section top reaches the header,
  // 1 when the section bottom reaches the bottom of the viewport
  function explodeProgress() {
    var r = exSection.getBoundingClientRect();
    var stage = window.innerHeight - hdrPx;
    var total = Math.max(1, r.height - stage);
    return S.clamp((hdrPx - r.top) / total, 0, 1);
  }

  var raf = null;
  function frame() {
    raf = null;
    if (exSection) renderExplode(explodeProgress());
    if (gauSection) {
      var r = gauSection.getBoundingClientRect();
      var start = window.innerHeight * 0.86;
      var span = window.innerHeight * 0.72;
      renderGauge(S.clamp((start - r.top) / span, 0, 1));
    }
  }
  function schedule() {
    if (raf === null) raf = requestAnimationFrame(frame);
  }

  if (reduce.matches) {
    renderExplode(1);
    renderGauge(1);
    if (gauSection) gauFill.style.strokeDashoffset = "0";
  } else {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", function () {
      hdrPx = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hdr")) || 0;
      schedule();
    });
    frame();
  }
})();

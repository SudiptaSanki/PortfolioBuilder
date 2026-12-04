/* ============================================================
   VINTAGE CELLULOID — Silas Marek
   Menu · reel explorer · footage calculator · booking form.
   No audio, no video, no tracking. Figures computed live from
   the same rates printed on the page.
   ============================================================ */

/* --- View-transition abort guard -------------------------------
   Chrome reports an aborted cross-document view transition as an
   unhandled promise rejection, though the navigation completes.
   Swallow only that specific rejection. */
window.addEventListener("unhandledrejection", function (e) {
  var r = e.reason;
  if (r && r.name === "InvalidStateError" && /Transition was aborted/.test(r.message || "")) {
    e.preventDefault();
  }
});

/* --- Mobile menu ---------------------------------------------- */
(function () {
  var btn = document.getElementById("menuBtn");
  var panel = document.getElementById("mobilePanel");
  if (!btn || !panel) return;

  function open() {
    panel.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        var first = panel.querySelector("a");
        if (first) first.focus();
      });
    });
  }
  function close(returnFocus) {
    panel.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    if (returnFocus) btn.focus();
  }
  btn.addEventListener("click", function () {
    if (panel.classList.contains("open")) close(false); else open();
  });
  panel.addEventListener("click", function (e) {
    if (e.target.closest("a")) close(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel.classList.contains("open")) close(true);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 700 && panel.classList.contains("open")) close(false);
  });
})();

/* --- Reel explorer -------------------------------------------- */
(function () {
  var panel = document.getElementById("dataPanel");
  if (!panel) return;

  var PIECES = {
    "kept-time": {
      title: "Kept Time",
      sub: "Commercial · 60 sec + 30 sec cutdown · 2025",
      format: "35mm · 4-perf", stock: "VISION3 500T 5219 / 250D 5207",
      camera: "Arriflex 435", lenses: "Zeiss Super Speeds",
      ratio: "1.85:1", days: "2", shot: 4500, used: 90, cost: "£6,660",
      note: "A 50:1 ratio is high and it was agreed in writing before the shoot: a lighthouse lamp, a tide and a sunset cannot be rehearsed, only covered. Everything rehearsable was rehearsed on the video assist, not on stock."
    },
    "night-bus": {
      title: "Night Bus",
      sub: "Music video · 3 min 40 · 2025",
      format: "Super 16", stock: "VISION3 500T 7219, pushed 1 stop",
      camera: "Arriflex 16SR3", lenses: "Zeiss Super Speeds (S16)",
      ratio: "1.78:1", days: "1 (one night)", shot: 2880, used: 132, cost: "£3,641.60",
      note: "One night, one bus, one route. The timetable set the ratio: the bus passed the lit underpass four times a night, so the centrepiece had four chances — and 2,880 ft had to cover everything else the song needed."
    },
    "projectionist": {
      title: "The Last Projectionist",
      sub: "Short film · 12 min · 2024",
      format: "16mm", stock: "Double-X 7222 (B&W)",
      camera: "Arriflex 16SR3", lenses: "Zeiss Super Speeds",
      ratio: "1.37:1", days: "4", shot: 3600, used: 432, cost: "£4,320",
      note: "Documentary discipline: the camera waits, the machine runs. At 8.3:1 this is the tightest ratio in the register — Arthur's working day set the pace, not the shot list, and nothing was asked of him twice."
    },
    "field-notes": {
      title: "Field Notes",
      sub: "Brand film · 2 min 24 · 2024",
      format: "35mm · 2-perf", stock: "VISION3 50D 5203 / 250D 5207",
      camera: "Arriflex 235 (2-perf)", lenses: "Cooke S4/i",
      ratio: "2.39:1", days: "2", shot: 2700, used: 108, cost: "£3,996",
      note: "2-perf halves the stock bill of 35mm and keeps the wide 2.39:1 frame. 2,700 ft for a two-and-a-half-minute film sounds loose until you price the alternative: one evening of harvest light, and no second day if the weather turned."
    },
    "static": {
      title: "Static",
      sub: "Title sequence / ident · 20 sec · 2023",
      format: "Super 8", stock: "Tri-X Reversal 7266",
      camera: "Canon 814 XL-S", lenses: "Fixed 7–56mm zoom",
      ratio: "1.37:1 (4:3 gate)", days: "1", shot: 150, used: 7, cost: "£240 all-in",
      note: "Super 8 is bought by the 50 ft cartridge, processed and scanned at one all-in price — £80 a cartridge at the lab I use, three cartridges, £240. Reversal shows you nothing until it comes back: the ratio is the sound of committing."
    }
  };

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".piece-tab"));
  var shots = Array.prototype.slice.call(document.querySelectorAll(".shot"));
  var strip = document.getElementById("stripScroll");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fmtFt(n) { return n.toLocaleString("en-GB") + " ft"; }

  function select(key, moveStrip) {
    var d = PIECES[key];
    if (!d) return;
    tabs.forEach(function (t) {
      t.setAttribute("aria-pressed", t.getAttribute("data-piece") === key ? "true" : "false");
    });
    document.getElementById("dpTitle").textContent = d.title;
    document.getElementById("dpSub").textContent = d.sub;
    document.getElementById("dpFormat").textContent = d.format;
    document.getElementById("dpStock").textContent = d.stock;
    document.getElementById("dpCamera").textContent = d.camera;
    document.getElementById("dpLenses").textContent = d.lenses;
    document.getElementById("dpRatio").textContent = d.ratio;
    document.getElementById("dpDays").textContent = d.days;
    document.getElementById("dpShot").textContent = fmtFt(d.shot);
    document.getElementById("dpUsed").textContent = fmtFt(d.used);
    document.getElementById("dpShootingRatio").textContent = (d.shot / d.used).toFixed(1) + " : 1";
    document.getElementById("dpCost").textContent = d.cost;
    document.getElementById("dpNote").textContent = d.note;

    var firstLit = null;
    shots.forEach(function (s) {
      var lit = s.getAttribute("data-piece") === key;
      s.classList.toggle("is-lit", lit);
      if (lit && !firstLit) firstLit = s;
    });
    if (moveStrip && firstLit && strip) {
      strip.scrollTo({
        left: Math.max(0, firstLit.offsetLeft - 18),
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () { select(t.getAttribute("data-piece"), true); });
  });
  shots.forEach(function (s) {
    s.addEventListener("click", function () { select(s.getAttribute("data-piece"), false); });
  });

  select("kept-time", false);
})();

/* --- Footage calculator --------------------------------------- */
(function () {
  var formatEl = document.getElementById("calcFormat");
  if (!formatEl) return;
  var minutesEl = document.getElementById("calcMinutes");
  var ratioEl = document.getElementById("calcRatio");

  /* Exactly the rates printed in the table above the calculator. */
  var FORMATS = {
    "16mm":  { ftPerMin: 36, roll: 400,  stock: 0.58, process: 0.34, scan: 0.28 },
    "35mm4": { ftPerMin: 90, roll: 1000, stock: 0.72, process: 0.38, scan: 0.30 },
    "35mm2": { ftPerMin: 45, roll: 1000, stock: 0.72, process: 0.38, scan: 0.30 }
  };

  function gbp(n) {
    return "£" + n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function num(id) { return document.getElementById(id); }

  function compute() {
    var f = FORMATS[formatEl.value] || FORMATS["16mm"];
    var minutes = parseFloat(minutesEl.value);
    var ratio = parseFloat(ratioEl.value);
    if (!(minutes > 0)) minutes = 0;
    if (!(ratio >= 1)) ratio = 1;

    var shootMin = minutes * ratio;
    var exposed = Math.round(shootMin * f.ftPerMin);
    var rolls = exposed > 0 ? Math.ceil(exposed / f.roll) : 0;
    var bought = rolls * f.roll;
    var stockCost = bought * f.stock;
    var processCost = exposed * f.process;
    var scanCost = exposed * f.scan;

    num("outShootMin").textContent = shootMin.toLocaleString("en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    num("outExposed").textContent = exposed.toLocaleString("en-GB") + " ft";
    num("outRolls").textContent = rolls + " × " + f.roll.toLocaleString("en-GB") + " ft";
    num("outStock").textContent = gbp(stockCost);
    num("outProcess").textContent = gbp(processCost);
    num("outScan").textContent = gbp(scanCost);
    num("outTotal").textContent = gbp(stockCost + processCost + scanCost);
  }

  [formatEl, minutesEl, ratioEl].forEach(function (el) {
    el.addEventListener("input", compute);
    el.addEventListener("change", compute);
  });
  compute();
})();

/* --- Booking form --------------------------------------------- */
(function () {
  var form = document.getElementById("bookingForm");
  if (!form) return;
  var confirmBox = document.getElementById("confirmBox");

  var RULES = [
    { wrap: "f-name",    input: "inName",    ok: function (v) { return v.trim().length > 0; } },
    { wrap: "f-email",   input: "inEmail",   ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
    { wrap: "f-type",    input: "inType",    ok: function (v) { return v !== ""; } },
    { wrap: "f-format",  input: "inFormat",  ok: function (v) { return v !== ""; } },
    { wrap: "f-dates",   input: "inDates",   ok: function (v) { return v.trim().length > 0; } },
    { wrap: "f-message", input: "inMessage", ok: function (v) { return v.trim().length >= 20; } }
  ];

  function check(rule) {
    var input = document.getElementById(rule.input);
    var wrap = document.getElementById(rule.wrap);
    var valid = rule.ok(input.value);
    wrap.classList.toggle("invalid", !valid);
    input.setAttribute("aria-invalid", valid ? "false" : "true");
    return valid;
  }

  RULES.forEach(function (rule) {
    var input = document.getElementById(rule.input);
    input.addEventListener("blur", function () { check(rule); });
    input.addEventListener("input", function () {
      if (document.getElementById(rule.wrap).classList.contains("invalid")) check(rule);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;
    RULES.forEach(function (rule) {
      if (!check(rule) && !firstBad) firstBad = document.getElementById(rule.input);
    });
    if (firstBad) { firstBad.focus(); return; }
    var ref = "VC-2026-" + Math.floor(100 + Math.random() * 900);
    document.getElementById("confirmRef").textContent = ref;
    form.style.display = "none";
    confirmBox.classList.add("show");
    confirmBox.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });

  document.getElementById("againBtn").addEventListener("click", function () {
    form.reset();
    RULES.forEach(function (rule) {
      document.getElementById(rule.wrap).classList.remove("invalid");
    });
    confirmBox.classList.remove("show");
    form.style.display = "";
    document.getElementById("inName").focus();
  });
})();

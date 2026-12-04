/* Voss Cabinet Works — shared script.
   No audio anywhere on this site: the trade is machines, not music,
   and the stub's coin synth failed the sound need-test. */
(function () {
  "use strict";

  /* Cross-document view transitions abort noisily in Chrome when the
     destination races (slow first paint, viewport change). The abort is
     a browser artefact — navigation always completes — so filter only
     that exact rejection. */
  window.addEventListener("unhandledrejection", function (e) {
    var r = e.reason;
    if (r && r.name === "InvalidStateError" && /Transition was aborted/.test(r.message || "")) {
      e.preventDefault();
    }
  });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mobile parts drawer ---------- */
  var btn = document.getElementById("menuBtn");
  var drawer = document.getElementById("drawer");
  if (btn && drawer) {
    var firstLink = drawer.querySelector("a");
    function openDrawer() {
      btn.setAttribute("aria-expanded", "true");
      document.body.classList.add("locked");
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          drawer.classList.add("open");
          if (firstLink) firstLink.focus();
        });
      });
    }
    function closeDrawer(returnFocus) {
      btn.setAttribute("aria-expanded", "false");
      drawer.classList.remove("open");
      document.body.classList.remove("locked");
      if (returnFocus) btn.focus();
    }
    btn.addEventListener("click", function () {
      if (drawer.classList.contains("open")) closeDrawer(false);
      else openDrawer();
    });
    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeDrawer(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer(true);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && drawer.classList.contains("open")) closeDrawer(false);
    });
  }

  /* ---------- reveal on scroll (a job: pace the manual's sections) ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.1 });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ================================================================
     THE GRADER — restoration estimator / condition grader.
     Every figure below is printed on the page in the rate card
     (§4, index) and the workshop task table (about). One source of
     truth: labour £55/hr; parts bands as printed.
     ================================================================ */
  var form = document.getElementById("grader");
  if (form) {
    var RATE = 55;
    var BASE = { label: "Strip, deep clean, safety & PAT check", hours: 2, lo: 0, hi: 10 };
    var DATA = {
      originality: {
        dedicated: { pts: 0, hours: 0, lo: 0, hi: 0, line: null },
        period:    { pts: 1, hours: 0, lo: 0, hi: 0, line: null },
        later:     { pts: 2, hours: 2, lo: 0, hi: 25, line: "Remove later conversion wiring & loom" },
        shell:     { pts: 3, hours: 0, lo: 0, hi: 0, line: null }
      },
      monitor: {
        good:     { pts: 0, hours: 0, lo: 0, hi: 0, line: null },
        recap:    { pts: 1, hours: 3, lo: 28, hi: 45, line: "Monitor recap, setup & convergence" },
        untested: { pts: 2, hours: 5, lo: 45, hi: 160, line: "Monitor fault-finding & repair (bench)" },
        necked:   { pts: 3, hours: 2, lo: 180, hi: 350, line: "Source & fit replacement tube / chassis" },
        missing:  { pts: 3, hours: 2, lo: 180, hi: 350, line: "Source & fit a monitor" }
      },
      board: {
        working: { pts: 0, hours: 0, lo: 0, hi: 0, line: null },
        faulty:  { pts: 2, hours: 4, lo: 20, hi: 80, line: "Board repair (bench)" },
        missing: { pts: 3, hours: 1, lo: 150, hi: 600, line: "Source & fit original board set" },
        bootleg: { pts: 3, hours: 1, lo: 150, hi: 600, line: "Source & fit original board set (bootleg removed)" }
      },
      cabinet: {
        scuffs:     { pts: 0, hours: 1, lo: 10, hi: 25, line: "Touch-in, polish & coin-door clean" },
        worn:       { pts: 1, hours: 4, lo: 30, hi: 90, line: "Artwork conservation clean & touch-in" },
        water:      { pts: 3, hours: 10, lo: 60, hi: 150, line: "Rebuild water-damaged base (birch ply, dated inside)" },
        structural: { pts: 2, hours: 8, lo: 40, hi: 120, line: "Structural panel repair & re-glue" }
      },
      wiring: {
        intact:  { pts: 0, hours: 0, lo: 0, hi: 0, line: null },
        hacked:  { pts: 2, hours: 5, lo: 35, hi: 60, line: "Harness rebuild to schematic" },
        jamma:   { pts: 1, hours: 1, lo: 0, hi: 15, line: "Check, tidy & make safe JAMMA wiring" },
        missing: { pts: 2, hours: 3, lo: 45, hi: 110, line: "Source & fit correct controls" }
      }
    };
    var GRADES = [
      { max: 1, g: "Grade A", name: "Survivor", blurb: "Needs a service and a safety check, not a restoration. Book the diagnosis and play it." },
      { max: 4, g: "Grade B", name: "Honest machine", blurb: "A recommission: known faults, sound bones. The sensible buy-and-play route." },
      { max: 7, g: "Grade C", name: "Full restoration", blurb: "Several systems need work. Worth doing on the right cabinet — the firm quote itemises every line below." },
      { max: 99, g: "Grade D", name: "Major project", blurb: "Parts risk is priced in. Diagnosis first: if the bones are wrong, you will be told to walk away." }
    ];
    var out = {
      box: document.getElementById("gradeBox"),
      g: document.getElementById("gradeLetter"),
      gn: document.getElementById("gradeName"),
      blurb: document.getElementById("gradeBlurb"),
      amt: document.getElementById("bandAmt"),
      per: document.getElementById("bandPer"),
      body: document.getElementById("linesBody")
    };
    function money(n) { return "£" + n.toLocaleString("en-GB"); }
    function compute() {
      var pts = 0, hours = BASE.hours, lo = BASE.lo, hi = BASE.hi;
      var lines = [{ label: BASE.label, hours: BASE.hours, lo: BASE.lo, hi: BASE.hi }];
      Object.keys(DATA).forEach(function (group) {
        var checked = form.querySelector('input[name="' + group + '"]:checked');
        if (!checked) return;
        var d = DATA[group][checked.value];
        if (!d) return;
        pts += d.pts; hours += d.hours; lo += d.lo; hi += d.hi;
        if (d.line) lines.push({ label: d.line, hours: d.hours, lo: d.lo, hi: d.hi });
      });
      var labour = hours * RATE;
      var grade = GRADES.filter(function (x) { return pts <= x.max; })[0];
      out.g.textContent = grade.g;
      out.gn.textContent = grade.name;
      out.blurb.textContent = grade.blurb;
      out.amt.textContent = money(labour + lo) + " – " + money(labour + hi);
      out.per.textContent = hours + " hrs labour (" + money(labour) + " at £55/hr) + parts " +
        money(lo) + "–" + money(hi) + " · points " + pts;
      out.box.setAttribute("data-grade", grade.g);
      out.box.setAttribute("data-hours", String(hours));
      out.box.setAttribute("data-low", String(labour + lo));
      out.box.setAttribute("data-high", String(labour + hi));
      out.body.innerHTML = lines.map(function (l) {
        return "<tr><td>" + l.label + "</td><td class=\"n\">" + l.hours + "</td><td class=\"n\">" +
          (l.hi ? money(l.lo) + "–" + money(l.hi) : "—") + "</td></tr>";
      }).join("");
    }
    form.addEventListener("change", compute);
    compute();
  }

  /* ================================================================
     BOOK-IN FORM — demonstration form: validates and confirms in
     page, transmits nothing (and says so, on the page).
     ================================================================ */
  var bookForm = document.getElementById("bookForm");
  if (bookForm) {
    var confirmBox = document.getElementById("confirmBox");
    var errBox = document.getElementById("errBox");
    var fields = {
      name: document.getElementById("fName"),
      email: document.getElementById("fEmail"),
      machine: document.getElementById("fMachine"),
      message: document.getElementById("fMessage")
    };
    function validate() {
      var errs = [];
      Object.keys(fields).forEach(function (k) {
        var f = fields[k];
        var bad = !f.value.trim();
        if (k === "email" && f.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim())) bad = true;
        f.setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad) errs.push({ key: k, el: f });
      });
      return errs;
    }
    bookForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var errs = validate();
      if (errs.length) {
        errBox.hidden = false;
        errBox.innerHTML = "<b>Not booked in yet — " + errs.length + " thing" +
          (errs.length > 1 ? "s" : "") + " to fix:</b>" + errs.map(function (x) {
            return { name: "your name", email: "a valid email address", machine: "the machine (maker + title, as far as you know it)", message: "a few lines about the machine and what you'd like done" }[x.key];
          }).map(function (t) { return "· " + t; }).join("<br>");
        errs[0].el.focus();
        return;
      }
      errBox.hidden = true;
      var ref = "VCW-2026-" + Math.floor(100 + Math.random() * 900);
      document.getElementById("confirmRef").textContent = ref;
      document.getElementById("confirmMachine").textContent = fields.machine.value.trim();
      bookForm.hidden = true;
      confirmBox.hidden = false;
      confirmBox.setAttribute("tabindex", "-1");
      confirmBox.focus();
    });
    var again = document.getElementById("againBtn");
    if (again) {
      again.addEventListener("click", function () {
        bookForm.reset();
        Object.keys(fields).forEach(function (k) { fields[k].setAttribute("aria-invalid", "false"); });
        confirmBox.hidden = true;
        bookForm.hidden = false;
        fields.name.focus();
      });
    }
  }
})();

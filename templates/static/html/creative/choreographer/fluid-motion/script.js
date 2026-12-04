/* Fluid Motion — Ines Almeida. Vanilla JS: mobile call-sheet panel,
   reveal-on-scroll, the reel-book piece explorer, booking form.
   No audio anywhere on this site, by design. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* Cross-document view transitions abort noisily in some browsers when
     interrupted; the navigation itself always completes. Swallow only
     that exact rejection. */
  window.addEventListener("unhandledrejection", function (e) {
    var r = e.reason;
    if (r && r.name === "InvalidStateError" && /Transition was aborted/.test(r.message || "")) {
      e.preventDefault();
    }
  });

  /* ---------- Mobile call-sheet panel ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var panel = document.getElementById("mobilePanel");
  if (menuBtn && panel) {
    var closePanel = function (refocus) {
      panel.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      if (refocus) menuBtn.focus();
    };
    menuBtn.addEventListener("click", function () {
      var open = panel.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      if (open) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            var first = panel.querySelector("a");
            if (first) first.focus();
          });
        });
      }
    });
    panel.addEventListener("click", function (e) {
      if (e.target.closest("a")) closePanel(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("open")) closePanel(true);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 760 && panel.classList.contains("open")) closePanel(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Time helpers ---------- */
  function fmt(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }

  /* ---------- The reel book: piece explorer ---------- */
  var PIECES = {
    heldlight: {
      name: "Held Light", total: 1440, tempo: 72,
      spec: [["Cast", "8"], ["Space", "10 × 8 m min"], ["Floor", "sprung + marley"], ["Music", "playback + operator"]],
      frames: [
        { src: "assets/ensemble-spotlight.jpg", alt: "Ensemble of dancers under a spotlight on a dark stage", cap: "<b>F1</b> · Opening — first light" },
        { src: "assets/studio-bw.jpg", alt: "Dancers working a phrase in the studio, black and white", cap: "<b>F2</b> · Weight study — in rehearsal" },
        { src: "assets/hero-silhouette.jpg", alt: "Single dancer silhouetted against a blue backdrop", cap: "<b>F3</b> · Final tableau — held light" }
      ],
      sections: [
        { name: "First light", dur: 200, counts: 240, frame: 0,
          note: "Full cast enters in two diagonals and meets centre stage in canon at the half-bar. Nobody is lit until all eight are moving.",
          form: "Two diagonals from the upstage corners, converging downstage centre." },
        { name: "Weight study", dur: 310, counts: 372, frame: 1,
          note: "Partnered weight-sharing built from leaning, counterbalance and slow falls into a partner's arms. No lift goes above waist height — the section is about trust, not height.",
          form: "Four pairs scattered on a loose grid; pairs exchange partners on the 64-count turn." },
        { name: "The long unison", dur: 360, counts: 432, frame: 1,
          note: "All eight dancers in one phrase, repeated with accumulation — a gesture is added every 48 counts until the phrase is six minutes long. This is the section audiences describe afterwards.",
          form: "Single line across the full stage width, breaking into two lines of four for the final build." },
        { name: "Falling practice", dur: 270, counts: 324, frame: 2,
          note: "Falls and recoveries travel the full width of the stage. In rehearsal each dancer's falls are counted and capped per run — the load rule is printed in the rider.",
          form: "Travelling lanes, downstage to upstage, in waves of two." },
        { name: "Held light", dur: 300, counts: 360, frame: 2,
          note: "The final tableau builds one dancer at a time under a single light state and ends in stillness held for a full 32 counts before the blackout.",
          form: "A single cluster downstage left; the rest of the stage stays empty." }
      ]
    },
    tworooms: {
      name: "Two Rooms", total: 660, tempo: 60,
      spec: [["Cast", "2"], ["Space", "8 × 6 m min"], ["Floor", "sprung, or marley over concrete by arrangement"], ["Music", "stereo playback"]],
      frames: [
        { src: "assets/duet-minimal.jpg", alt: "Two dancers performing a contemporary routine against a plain backdrop", cap: "<b>F1</b> · Room one — the doorway line" },
        { src: "assets/duet-stage.jpg", alt: "A dance duo mid-motion on a dimly lit stage", cap: "<b>F2</b> · The wall between — mirrored phrases" },
        { src: "assets/solo-stage.jpg", alt: "A dancer performing an expressive solo on an indoor stage", cap: "<b>F3</b> · Room two — the answer phrase" }
      ],
      sections: [
        { name: "Room one — morning", dur: 160, counts: 160, frame: 0,
          note: "Solo for dancer A: a morning routine made strange — reaching, folding, checking the door. Dancer B is visible throughout, motionless on the doorway line.",
          form: "A alone in a taped rectangle, stage right; B still at the frame's edge." },
        { name: "The wall between", dur: 210, counts: 210, frame: 1,
          note: "Both dancers perform the same phrase either side of an imagined wall, a half-count apart, and never touch. The audience watches the phrase fail to meet.",
          form: "Mirror lines either side of the centre line; the doorway frame stands between them." },
        { name: "Room two — evening", dur: 170, counts: 170, frame: 2,
          note: "Solo for dancer B, answering A's opening phrase with every gesture altered — the same counts, a different day inside them.",
          form: "B alone in the second taped rectangle, stage left; A watches from the doorway." },
        { name: "One room", dur: 120, counts: 120, frame: 2,
          note: "The wall comes down. First contact is a single supported turn, rehearsed with a spotter until it is unremarkable — then the piece ends in stillness, together.",
          form: "Both dancers in one rectangle; the doorway frame is carried off in the blackout." }
      ]
    },
    glasshouse: {
      name: "Glasshouse", total: 222, tempo: 120,
      spec: [["Cast", "3 + artist"], ["Space", "location — 12 m steadicam track"], ["Floor", "as found; mats off-camera for floor work"], ["Music", "playback on set for sync"]],
      frames: [
        { src: "assets/film-slate.jpg", alt: "A film slate being clapped on a working set", cap: "<b>F1</b> · On set — slate, take one" },
        { src: "assets/ensemble-spotlight.jpg", alt: "Ensemble of dancers under a spotlight on a dark stage", cap: "<b>F2</b> · Chorus — full-cast unison" },
        { src: "assets/solo-stage.jpg", alt: "A dancer performing an expressive solo on an indoor stage", cap: "<b>F3</b> · Bridge — the artist's solo" }
      ],
      sections: [
        { name: "Verse — greenhouse aisles", dur: 58, counts: 116, frame: 0,
          note: "Steadicam tracks the centre aisle while the cast weaves between the plant rows on the verse's 16 bars. Marks are taped — the location allowed one rehearsal hour.",
          form: "Three lanes between the rows; crossings on bars 5, 9 and 13." },
        { name: "Chorus — the shatter phrase", dur: 72, counts: 144, frame: 1,
          note: "Full-cast unison on the chorus. The original storyboard threw breakaway glass here; it was replaced with a floor drop on the downbeat — safer, insurable, and it reads harder on camera.",
          form: "Cast in a shallow arc facing camera; the artist centre, a half-step forward." },
        { name: "Bridge — solo among the panes", dur: 47, counts: 94, frame: 2,
          note: "The artist performs alone among the glass panes while the cast holds frozen frames at the edges of shot — stillness as choreography.",
          form: "Artist centre frame; cast frozen in three doorways of glass." },
        { name: "Final chorus — wide", dur: 45, counts: 90, frame: 1,
          note: "The chorus phrase reprised wide for the drone pass, ending on the artist's mark for the edit's final frame.",
          form: "Full width of the house; ends in the printed tableau." }
      ]
    }
  };

  var explorer = document.getElementById("explorer");
  if (explorer) {
    var tabs = Array.prototype.slice.call(explorer.querySelectorAll(".piece-tabs [data-piece]"));
    var secList = document.getElementById("secList");
    var secDetail = document.getElementById("secDetail");
    var frameStrip = document.getElementById("frameStrip");
    var specLine = document.getElementById("specLine");
    var countFill = document.getElementById("countFill");
    var elapsedLbl = document.getElementById("elapsedLbl");
    var totalLbl = document.getElementById("totalLbl");
    var prevBtn = document.getElementById("prevSec");
    var nextBtn = document.getElementById("nextSec");
    var current = { piece: "heldlight", sec: 0 };

    function elapsedThrough(piece, idx) {
      var sum = 0;
      for (var i = 0; i <= idx; i++) sum += piece.sections[i].dur;
      return sum;
    }

    function render() {
      var piece = PIECES[current.piece];
      frameStrip.innerHTML = piece.frames.map(function (f, i) {
        return '<figure class="' + (piece.sections[current.sec].frame === i ? "on" : "") + '">' +
          '<img src="' + f.src + '" alt="' + f.alt + '" width="800" height="906">' +
          "<figcaption>" + f.cap + "</figcaption></figure>";
      }).join("");
      specLine.innerHTML = piece.spec.map(function (s) {
        return "<span>" + s[0] + " <b>" + s[1] + "</b></span>";
      }).join("");
      secList.innerHTML = piece.sections.map(function (s, i) {
        return '<button type="button" class="sec-btn" data-sec="' + i + '" aria-current="' + (i === current.sec) + '">' +
          '<span class="cue">S.' + (i + 1) + '</span><span class="nm">' + s.name + '</span>' +
          '<span class="tm">' + fmt(s.dur) + "</span></button>";
      }).join("");
      var s = piece.sections[current.sec];
      var elapsed = elapsedThrough(piece, current.sec);
      secDetail.innerHTML = "<h3>S." + (current.sec + 1) + " — " + s.name + "</h3>" +
        '<p class="counts">' + s.counts + " counts at " + piece.tempo + " BPM · " + fmt(s.dur) + " · ends at " + fmt(elapsed) + "</p>" +
        "<p>" + s.note + "</p>" +
        '<p class="form-note">Formation: ' + s.form + "</p>";
      countFill.style.width = (elapsed / piece.total * 100).toFixed(1) + "%";
      elapsedLbl.textContent = "Elapsed " + fmt(elapsed);
      totalLbl.textContent = "Running time " + fmt(piece.total);
      prevBtn.disabled = current.sec === 0;
      nextBtn.disabled = current.sec === piece.sections.length - 1;
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.setAttribute("aria-selected", "false"); });
        tab.setAttribute("aria-selected", "true");
        current.piece = tab.getAttribute("data-piece");
        current.sec = 0;
        render();
      });
    });
    secList.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-sec]");
      if (!btn) return;
      current.sec = parseInt(btn.getAttribute("data-sec"), 10);
      render();
    });
    prevBtn.addEventListener("click", function () {
      if (current.sec > 0) { current.sec--; render(); }
    });
    nextBtn.addEventListener("click", function () {
      var piece = PIECES[current.piece];
      if (current.sec < piece.sections.length - 1) { current.sec++; render(); }
    });
    render();
  }

  /* ---------- Booking form (contact page) ---------- */
  var form = document.getElementById("bookForm");
  if (form) {
    var confirmBox = document.getElementById("confirmBox");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var firstBad = null;
      form.querySelectorAll("[data-required]").forEach(function (input) {
        var field = input.closest(".field");
        var bad = !input.value.trim();
        if (!bad && input.type === "email") {
          bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
        }
        field.classList.toggle("invalid", bad);
        if (bad) { ok = false; if (!firstBad) firstBad = input; }
      });
      if (!ok) { if (firstBad) firstBad.focus(); return; }
      var ref = "IA-2026-" + Math.floor(100 + Math.random() * 900);
      document.getElementById("confirmRef").textContent = ref;
      form.style.display = "none";
      confirmBox.classList.add("show");
      confirmBox.setAttribute("tabindex", "-1");
      confirmBox.focus();
    });
    var again = document.getElementById("sendAnother");
    if (again) {
      again.addEventListener("click", function () {
        form.reset();
        form.style.display = "";
        confirmBox.classList.remove("show");
      });
    }
  }
})();

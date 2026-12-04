/* Flora Archive — interactions.
   No audio anywhere: botanical illustration is not a sound profession.
   Three jobs only: the field-notes reveal, the plate viewer, and the
   enquiry form. Everything is guarded so the file is safe on all pages. */

(function () {
  "use strict";

  /* The mobile index drawer replaces the wrapped nav only when this
     script is alive to run it. */
  document.documentElement.classList.add("js");

  /* ---------- footer year ---------- */
  var year = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = year;
  });

  /* ---------- field-notes reveal (touch & keyboard path) ---------- */
  document.querySelectorAll(".specimen").forEach(function (card) {
    var toggle = card.querySelector(".notes-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var open = card.classList.toggle("notes-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* ---------- plate viewer (lightbox) ---------- */
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".specimen"));
    var plates = cards.map(function (card) {
      var img = card.querySelector(".specimen-media img");
      var tomb = card.querySelector(".tombstone");
      var noteP = card.querySelector(".press-notes p");
      var stages = card.querySelector(".press-notes .stages");
      return {
        src: img ? img.getAttribute("src") : "",
        alt: img ? img.getAttribute("alt") : "",
        no: (card.querySelector(".specimen-no") || {}).textContent || "",
        latin: (card.querySelector(".specimen-latin") || {}).textContent || "",
        common: (card.querySelector(".specimen-common") || {}).textContent || "",
        tomb: tomb ? tomb.innerHTML : "",
        note: noteP ? noteP.textContent : "",
        stages: stages ? stages.innerHTML : ""
      };
    });

    var lbImg = document.getElementById("lbImg");
    var lbNo = document.getElementById("lbNo");
    var lbLatin = document.getElementById("lbLatin");
    var lbCommon = document.getElementById("lbCommon");
    var lbTomb = document.getElementById("lbTomb");
    var lbNote = document.getElementById("lbNote");
    var lbStages = document.getElementById("lbStages");
    var lbClose = document.getElementById("lbClose");
    var lbPrev = document.getElementById("lbPrev");
    var lbNext = document.getElementById("lbNext");
    var current = 0;
    var lastFocus = null;

    function render(i) {
      current = (i + plates.length) % plates.length;
      var p = plates[current];
      lbImg.src = p.src;
      lbImg.alt = p.alt;
      lbNo.textContent = "Archive " + p.no + " of " + plates.length;
      lbLatin.textContent = p.latin;
      lbCommon.textContent = p.common;
      lbTomb.innerHTML = p.tomb;
      lbNote.textContent = p.note;
      lbStages.innerHTML = p.stages;
    }

    function openPlate(i, trigger) {
      lastFocus = trigger || document.activeElement;
      render(i);
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
      lbClose.focus();
    }

    function closePlate() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    cards.forEach(function (card, i) {
      var btn = card.querySelector("[data-open-plate]");
      if (btn) {
        btn.addEventListener("click", function () { openPlate(i, btn); });
      }
    });
    lbClose.addEventListener("click", closePlate);
    lbPrev.addEventListener("click", function () { render(current - 1); });
    lbNext.addEventListener("click", function () { render(current + 1); });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closePlate();
    });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closePlate();
      if (e.key === "ArrowLeft") render(current - 1);
      if (e.key === "ArrowRight") render(current + 1);
    });
  }

  /* ---------- enquiry form (contact page) ---------- */
  var form = document.getElementById("enquiryForm");
  if (form) {
    var nameInput = document.getElementById("fName");
    var emailInput = document.getElementById("fEmail");
    var typeSelect = document.getElementById("fType");
    var plantInput = document.getElementById("fPlant");
    var msgInput = document.getElementById("fMessage");
    var success = document.getElementById("formSuccess");
    var summary = document.getElementById("successSummary");
    var writeAgain = document.getElementById("writeAgain");

    function setError(input, errId, bad) {
      var err = document.getElementById(errId);
      if (bad) {
        input.setAttribute("aria-invalid", "true");
        if (err) err.classList.add("show");
      } else {
        input.removeAttribute("aria-invalid");
        if (err) err.classList.remove("show");
      }
      return !bad;
    }

    function validate() {
      var okName = setError(nameInput, "errName", nameInput.value.trim().length < 2);
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim());
      var okEmail = setError(emailInput, "errEmail", !emailOk);
      var okMsg = setError(msgInput, "errMessage", msgInput.value.trim().length < 10);
      return { all: okName && okEmail && okMsg, name: okName, email: okEmail, msg: okMsg };
    }

    [nameInput, emailInput, msgInput].forEach(function (input) {
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") validate();
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = validate();
      if (!v.all) {
        if (!v.name) nameInput.focus();
        else if (!v.email) emailInput.focus();
        else msgInput.focus();
        return;
      }
      var typeText = typeSelect.options[typeSelect.selectedIndex].text;
      var plant = plantInput.value.trim();
      summary.textContent =
        "Thank you, " + nameInput.value.trim() + ". Your letter — " +
        typeText.charAt(0).toLowerCase() + typeText.slice(1) +
        (plant ? ", about " + plant : "") +
        " — has been received and set on the studio desk.";
      form.style.display = "none";
      success.classList.add("show");
      success.setAttribute("tabindex", "-1");
      success.focus();
    });

    writeAgain.addEventListener("click", function () {
      form.reset();
      [nameInput, emailInput, msgInput].forEach(function (input) {
        input.removeAttribute("aria-invalid");
      });
      form.querySelectorAll(".field-error").forEach(function (err) {
        err.classList.remove("show");
      });
      success.classList.remove("show");
      form.style.display = "";
      nameInput.focus();
    });
  }

  /* ---------- index drawer (mobile navigation) ----------
     The herbarium is consulted through its index: on small sheets the
     nav becomes a catalogue card that slides in from the left.
     Esc closes, focus is held inside while open and returned to the
     Index button on close, and the sheet behind does not scroll. */
  var indexToggle = document.querySelector(".index-toggle");
  var indexPanel = document.getElementById("index-panel");
  if (indexToggle && indexPanel) {
    var indexCard = indexPanel.querySelector(".index-card");
    var indexClose = indexPanel.querySelector(".index-close");
    var indexLastFocus = null;

    function openIndex() {
      indexLastFocus = document.activeElement;
      indexPanel.classList.add("open");
      indexPanel.setAttribute("aria-hidden", "false");
      indexToggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-open");
      if (indexClose) indexClose.focus();
    }

    function closeIndex(restoreFocus) {
      indexPanel.classList.remove("open");
      indexPanel.setAttribute("aria-hidden", "true");
      indexToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
      if (restoreFocus !== false && indexLastFocus && indexLastFocus.focus) {
        indexLastFocus.focus();
      }
    }

    indexToggle.addEventListener("click", function () {
      if (indexPanel.classList.contains("open")) closeIndex();
      else openIndex();
    });
    indexPanel.querySelectorAll("[data-close-index]").forEach(function (el) {
      el.addEventListener("click", function () { closeIndex(); });
    });
    indexCard.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { closeIndex(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (!indexPanel.classList.contains("open")) return;
      if (e.key === "Escape") closeIndex();
      if (e.key === "Tab") {
        var f = Array.prototype.slice.call(
          indexCard.querySelectorAll("a[href], button")
        );
        if (!f.length) return;
        var first = f[0];
        var last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }
})();

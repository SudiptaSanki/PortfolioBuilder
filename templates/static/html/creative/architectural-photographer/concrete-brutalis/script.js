/* CONCRETE BRUTALIS — interactions.
   No audio anywhere: photography is not a sound trade, and the
   stub's hover click-synth failed the program's sound need-test.
   What remains: the colour-frame reveal (the template's promised
   signature), a print-mode switch, a lightbox, and the form. */
(function () {
  "use strict";

  /* ---------- colour-frame reveal ---------- */

  function setFrameState(frame, colour) {
    frame.classList.toggle("is-colour", colour);
    var btn = frame.querySelector(".reveal-btn");
    if (btn) btn.setAttribute("aria-pressed", colour ? "true" : "false");
    var state = frame.querySelector("[data-state]");
    if (state) state.textContent = colour ? "COLOUR ORIGINAL" : "MONO PRINT";
  }

  document.querySelectorAll(".frame").forEach(function (frame) {
    var btn = frame.querySelector(".reveal-btn");
    if (!btn) return; /* mono-original frames carry no toggle */

    btn.addEventListener("click", function () {
      setFrameState(frame, !frame.classList.contains("is-colour"));
      syncPrintToggle();
    });

    /* Hover previews the colour original on precise pointers;
       leaving restores whatever state the button last set. */
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      var imgWrap = frame.querySelector(".frame-img");
      imgWrap.addEventListener("mouseenter", function () {
        frame.classList.add("is-colour");
      });
      imgWrap.addEventListener("mouseleave", function () {
        if (btn.getAttribute("aria-pressed") !== "true") {
          frame.classList.remove("is-colour");
        }
      });
    }
  });

  /* ---------- print-mode switch (index) ---------- */

  var ptMono = document.getElementById("pt-mono");
  var ptColour = document.getElementById("pt-colour");

  function syncPrintToggle() {
    if (!ptMono || !ptColour) return;
    var frames = document.querySelectorAll(".frames-grid .frame .reveal-btn");
    var colourCount = 0;
    frames.forEach(function (b) {
      if (b.getAttribute("aria-pressed") === "true") colourCount++;
    });
    ptColour.setAttribute("aria-pressed", colourCount === frames.length ? "true" : "false");
    ptMono.setAttribute("aria-pressed", colourCount === 0 ? "true" : "false");
  }

  function setAllFrames(colour) {
    document.querySelectorAll(".frame").forEach(function (frame) {
      if (frame.querySelector(".reveal-btn")) setFrameState(frame, colour);
    });
    syncPrintToggle();
  }

  if (ptMono && ptColour) {
    ptMono.addEventListener("click", function () { setAllFrames(false); });
    ptColour.addEventListener("click", function () { setAllFrames(true); });
    syncPrintToggle();
  }

  /* ---------- lightbox ---------- */

  var lb = document.getElementById("lightbox");
  if (lb) {
    var lbImg = lb.querySelector(".lb-stage img");
    var lbTitle = lb.querySelector(".lb-title");
    var lbCap = lb.querySelector(".lb-cap");
    var lbCount = lb.querySelector(".lb-count");
    var openBtns = Array.prototype.slice.call(document.querySelectorAll(".open-btn"));
    var current = 0;
    var lastTrigger = null;

    function frameData(btn) {
      var frame = btn.closest(".frame");
      var img = frame.querySelector("img");
      return {
        src: img.getAttribute("src"),
        alt: img.getAttribute("alt"),
        title: frame.getAttribute("data-title") || img.getAttribute("alt"),
        tomb: frame.getAttribute("data-tomb") || "",
        colour: frame.classList.contains("is-colour")
      };
    }

    function show(i) {
      current = (i + openBtns.length) % openBtns.length;
      var d = frameData(openBtns[current]);
      lbImg.setAttribute("src", d.src);
      lbImg.setAttribute("alt", d.alt);
      /* The viewer honours the frame's print state: mono until revealed. */
      lbImg.style.filter = d.colour ? "none" : "grayscale(1) contrast(1.07)";
      lbTitle.textContent = d.title;
      lbCap.textContent = d.tomb;
      lbCount.textContent = "Frame " + (current + 1) + " / " + openBtns.length;
    }

    function open(i, trigger) {
      lastTrigger = trigger;
      show(i);
      lb.hidden = false;
      document.body.style.overflow = "hidden";
      lb.querySelector(".lb-close").focus();
    }

    function close() {
      lb.hidden = true;
      document.body.style.overflow = "";
      if (lastTrigger) lastTrigger.focus();
    }

    openBtns.forEach(function (btn, i) {
      btn.addEventListener("click", function () { open(i, btn); });
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* ---------- contact form ---------- */

  var form = document.getElementById("enquiry");
  if (form) {
    var confirmation = document.getElementById("confirmation");
    var fields = {
      name: {
        el: form.elements.name,
        test: function (v) { return v.trim().length >= 2; },
        msg: "Give a name — the record is credited to a person, not a company alone."
      },
      email: {
        el: form.elements.email,
        test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
        msg: "Give a working email — drawings and the fee estimate go back by email."
      },
      type: {
        el: form.elements.type,
        test: function (v) { return v !== ""; },
        msg: "Choose the kind of commission — the questions I ask back depend on it."
      },
      message: {
        el: form.elements.message,
        test: function (v) { return v.trim().length >= 20; },
        msg: "A few lines on the building: where it is, what state it is in, and any deadline."
      }
    };

    function validateField(key) {
      var f = fields[key];
      var ok = f.test(f.el.value);
      f.el.setAttribute("aria-invalid", ok ? "false" : "true");
      f.el.closest(".field").classList.toggle("show-err", !ok);
      return ok;
    }

    Object.keys(fields).forEach(function (key) {
      fields[key].el.addEventListener("blur", function () { validateField(key); });
      fields[key].el.addEventListener("input", function () {
        if (fields[key].el.getAttribute("aria-invalid") === "true") validateField(key);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(fields).forEach(function (key) {
        if (!validateField(key) && !firstBad) firstBad = fields[key].el;
      });
      if (firstBad) { firstBad.focus(); return; }
      var ref = "CB-2026-" + Math.floor(1000 + Math.random() * 9000);
      document.getElementById("conf-ref").textContent = ref;
      document.getElementById("conf-name").textContent = fields.name.el.value.trim();
      form.hidden = true;
      confirmation.hidden = false;
      confirmation.setAttribute("tabindex", "-1");
      confirmation.focus();
    });

    document.getElementById("send-another").addEventListener("click", function () {
      form.reset();
      Object.keys(fields).forEach(function (key) {
        fields[key].el.setAttribute("aria-invalid", "false");
        fields[key].el.closest(".field").classList.remove("show-err");
      });
      confirmation.hidden = true;
      form.hidden = false;
      fields.name.el.focus();
    });
  }

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

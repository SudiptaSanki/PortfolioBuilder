/* Haute Vogue — interactions.
   1. Mobile contents panel (the "Index") — curtain drop, Esc, focus.
   2. Digitals / Book toggle on the hero stage.
   3. Reveal-on-scroll (reading order only; content visible without JS).
   4. Booking form validation + in-page confirmation (demonstration).
   No audio anywhere: modelling is not a sound trade, and the stub's
   hover shutter blip failed the program's sound need-test. Deleted. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------- 1. contents panel ---------- */
  var btn = document.querySelector(".menu-btn");
  var panel = document.querySelector(".index-panel");
  if (btn && panel) {
    var closeBtn = panel.querySelector(".ip-close");
    var firstLink = panel.querySelector("nav a");
    function openPanel() {
      panel.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      (closeBtn || firstLink || btn).focus();
    }
    function closePanel() {
      panel.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      btn.focus();
    }
    btn.addEventListener("click", openPanel);
    if (closeBtn) closeBtn.addEventListener("click", closePanel);
    panel.querySelectorAll("nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        panel.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("open")) closePanel();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && panel.classList.contains("open")) {
        panel.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  }

  /* ---------- 2. digitals / book toggle ---------- */
  var stage = document.querySelector(".stage");
  if (stage) {
    var tBtns = stage.parentElement.querySelectorAll(".toggle button");
    var status = stage.parentElement.querySelector(".stage-status");
    function setMode(book) {
      stage.classList.toggle("show-book", book);
      tBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.classList.contains("t-book") === book));
      });
      if (status) {
        status.textContent = book
          ? "Showing: the book frame — finished editorial, credited below."
          : "Showing: the digital — unretouched, daylight, no styling.";
      }
    }
    tBtns.forEach(function (b) {
      b.addEventListener("click", function () { setMode(b.classList.contains("t-book")); });
    });
  }

  /* ---------- 3. reveal on scroll ---------- */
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

  /* ---------- 4. booking form ---------- */
  var form = document.querySelector("form.book");
  if (form) {
    var conf = document.querySelector(".confirmation");
    function fieldErr(input, on) {
      input.setAttribute("aria-invalid", on ? "true" : "false");
      var err = input.closest(".field").querySelector(".err");
      if (err) err.classList.toggle("show", on);
      return !on;
    }
    function check(input) {
      var v = input.value.trim();
      if (input.required && !v) return fieldErr(input, true);
      if (input.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return fieldErr(input, true);
      return fieldErr(input, false);
    }
    form.querySelectorAll("input, select, textarea").forEach(function (input) {
      input.addEventListener("blur", function () { check(input); });
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") check(input);
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, firstBad = null;
      form.querySelectorAll("input, select, textarea").forEach(function (input) {
        if (!check(input)) { ok = false; if (!firstBad) firstBad = input; }
      });
      if (!ok) { if (firstBad) firstBad.focus(); return; }
      var ref = "HV-" + Math.floor(1000 + Math.random() * 9000);
      var refEl = conf && conf.querySelector(".ref");
      if (refEl) refEl.textContent = ref;
      form.style.display = "none";
      if (conf) { conf.classList.add("show"); conf.setAttribute("tabindex", "-1"); conf.focus(); }
    });
  }

  /* ---------- comp card print ---------- */
  var printBtn = document.querySelector(".cc-print");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
})();

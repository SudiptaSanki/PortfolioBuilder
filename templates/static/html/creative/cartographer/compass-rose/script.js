/* Compass Rose — plate lightbox, enquiry form, colophon year.
   No audio, no tracking, no motion beyond the compass card. */
(function () {
  "use strict";

  /* The folio drawer replaces the wrapped nav only when this script
     is alive to run it. */
  document.documentElement.classList.add("js");

  /* ---------- colophon year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- plate lightbox ----------
     Maps are drawn to be read closely; the lightbox exists so a
     visitor can inspect a plate at full sheet size. */
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var stage = lightbox.querySelector(".lightbox-stage");
    var capTitle = lightbox.querySelector(".lightbox-cap h3");
    var capMeta = lightbox.querySelector(".lightbox-cap p");
    var closeBtn = lightbox.querySelector(".lightbox-close");
    var lastFocus = null;

    function openLightbox(btn) {
      var figure = btn.closest("figure");
      var svg = figure ? figure.querySelector("svg") : null;
      if (!svg) return;
      lastFocus = btn;
      stage.innerHTML = "";
      stage.appendChild(svg.cloneNode(true));
      capTitle.textContent = btn.getAttribute("data-title") || "";
      capMeta.textContent = btn.getAttribute("data-meta") || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      stage.innerHTML = "";
      if (lastFocus) lastFocus.focus();
    }

    document.querySelectorAll("[data-lightbox]").forEach(function (btn) {
      btn.addEventListener("click", function () { openLightbox(btn); });
    });
    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });
  }

  /* ---------- enquiry form ----------
     Demonstration form: validates in the browser and confirms
     in-page. Nothing is sent or stored. */
  var form = document.getElementById("enquiry-form");
  if (form) {
    var confirmation = document.getElementById("confirmation");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setValidity(field, ok) {
      var wrap = field.closest(".field");
      if (wrap) wrap.classList.toggle("invalid", !ok);
      field.setAttribute("aria-invalid", ok ? "false" : "true");
      return ok;
    }

    function validate(field) {
      var v = field.value.trim();
      if (field.id === "f-email") return setValidity(field, emailRe.test(v));
      if (field.hasAttribute("required")) return setValidity(field, v.length > 0);
      return true;
    }

    ["f-name", "f-email", "f-message"].forEach(function (id) {
      var field = document.getElementById(id);
      if (field) {
        field.addEventListener("blur", function () { validate(field); });
        field.addEventListener("input", function () {
          if (field.closest(".field").classList.contains("invalid")) validate(field);
        });
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("f-name");
      var email = document.getElementById("f-email");
      var message = document.getElementById("f-message");
      var results = [validate(name), validate(email), validate(message)];
      if (results.indexOf(false) !== -1) {
        var firstBad = form.querySelector(".field.invalid input, .field.invalid textarea, .field.invalid select");
        if (firstBad) firstBad.focus();
        return;
      }
      var cName = document.getElementById("c-name");
      if (cName) cName.textContent = name.value.trim().split(" ")[0];
      form.style.display = "none";
      confirmation.classList.add("show");
      confirmation.setAttribute("tabindex", "-1");
      confirmation.focus();
    });
  }

  /* ---------- folio drawer (mobile navigation) ----------
     On a small sheet the nav is kept in a folio drawer drawn in from
     the right, its leading edge a dashed route line. Esc closes,
     focus is held inside while open and returned to the Menu button
     on close, and the sheet behind does not scroll. */
  var folioToggle = document.querySelector(".folio-toggle");
  var folioPanel = document.getElementById("folio-panel");
  if (folioToggle && folioPanel) {
    var folioCard = folioPanel.querySelector(".folio-card");
    var folioClose = folioPanel.querySelector(".folio-close");
    var folioLastFocus = null;

    function openFolio() {
      folioLastFocus = document.activeElement;
      folioPanel.classList.add("open");
      folioPanel.setAttribute("aria-hidden", "false");
      folioToggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-open");
      if (folioClose) folioClose.focus();
    }

    function closeFolio(restoreFocus) {
      folioPanel.classList.remove("open");
      folioPanel.setAttribute("aria-hidden", "true");
      folioToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
      if (restoreFocus !== false && folioLastFocus && folioLastFocus.focus) {
        folioLastFocus.focus();
      }
    }

    folioToggle.addEventListener("click", function () {
      if (folioPanel.classList.contains("open")) closeFolio();
      else openFolio();
    });
    folioPanel.querySelectorAll("[data-close-folio]").forEach(function (el) {
      el.addEventListener("click", function () { closeFolio(); });
    });
    folioCard.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { closeFolio(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (!folioPanel.classList.contains("open")) return;
      if (e.key === "Escape") closeFolio();
      if (e.key === "Tab") {
        var f = Array.prototype.slice.call(
          folioCard.querySelectorAll("a[href], button")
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

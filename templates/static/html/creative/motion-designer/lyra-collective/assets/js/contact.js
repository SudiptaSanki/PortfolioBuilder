/* Lyra Collective: booking form validation and confirmation state. */
(function () {
  "use strict";

  var form = document.getElementById("brief-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var confirmPanel = document.getElementById("brief-confirm");
  var formWrap = document.getElementById("brief-form-wrap");
  var refEl = document.getElementById("confirm-ref");
  var summaryEl = document.getElementById("confirm-summary");
  var againBtn = document.getElementById("send-another");
  var confirmHeading = document.getElementById("confirm-heading");

  function reduceScroll() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  var fields = {
    name: { el: document.getElementById("name"), label: "your name" },
    email: { el: document.getElementById("email"), label: "an email address" },
    project: { el: form.querySelector('input[name="project"]'), label: "a project type" },
    message: { el: document.getElementById("message"), label: "a short brief" }
  };

  function fieldWrap(el) {
    return el.closest(".field, fieldset");
  }

  function setError(key, message) {
    var field = fields[key];
    var wrap = fieldWrap(field.el);
    var slot = wrap ? wrap.querySelector(".field-error") : null;
    if (wrap) wrap.classList.toggle("has-error", Boolean(message));
    if (slot) slot.textContent = message || "";
    if (key !== "project") {
      field.el.setAttribute("aria-invalid", message ? "true" : "false");
    }
  }

  function validate() {
    var errors = [];
    var name = fields.name.el.value.trim();
    var email = fields.email.el.value.trim();
    var message = fields.message.el.value.trim();
    var project = form.querySelector('input[name="project"]:checked');
    var consent = document.getElementById("consent");

    if (name.length < 2) {
      setError("name", "Tell us who is writing.");
      errors.push(fields.name.el);
    } else setError("name", "");

    if (!email) {
      setError("email", "We need an address to reply to.");
      errors.push(fields.email.el);
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("email", "That address looks incomplete. Check the part after the @.");
      errors.push(fields.email.el);
    } else setError("email", "");

    if (!project) {
      setError("project", "Pick the closest type.");
      errors.push(fields.project.el);
    } else setError("project", "");

    if (message.length < 20) {
      setError("message", "A sentence or two about the project helps. At least 20 characters.");
      errors.push(fields.message.el);
    } else setError("message", "");

    var consentWrap = document.getElementById("consent-wrap");
    if (!consent.checked) {
      consentWrap.classList.add("has-error");
      errors.push(consent);
    } else {
      consentWrap.classList.remove("has-error");
    }

    return errors;
  }

  // clear an error as soon as the field is corrected
  Object.keys(fields).forEach(function (key) {
    var field = fields[key];
    var els = key === "project" ? form.querySelectorAll('input[name="project"]') : [field.el];
    els.forEach(function (el) {
      el.addEventListener("input", function () {
        if (key === "project") setError("project", "");
        else if (fieldWrap(el).classList.contains("has-error")) setError(key, "");
      });
      el.addEventListener("change", function () {
        if (key === "project") setError("project", "");
      });
    });
  });

  document.getElementById("consent").addEventListener("change", function (event) {
    document.getElementById("consent-wrap").classList.toggle("has-error", !event.target.checked);
  });

  function makeReference() {
    var now = new Date();
    var yy = String(now.getFullYear()).slice(2);
    var mm = String(now.getMonth() + 1).padStart(2, "0");
    var n = String(Math.floor(1000 + Math.random() * 9000));
    return "LC-" + yy + mm + "-" + n;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var errors = validate();

    if (errors.length) {
      if (status) {
        status.textContent =
          errors.length === 1
            ? "One field needs attention before we can send this."
            : errors.length + " fields need attention before we can send this.";
        status.classList.add("is-on");
      }
      errors[0].focus();
      return;
    }

    if (status) status.classList.remove("is-on");

    var name = fields.name.el.value.trim();
    var project = form.querySelector('input[name="project"]:checked');
    var clean = function (el) { return el.parentElement.textContent.replace(/\s+/g, " ").trim(); };
    var projectLabel = clean(project);
    var budget = form.querySelector('input[name="budget"]:checked');
    var budgetLabel = budget ? clean(budget) : "Budget to be discussed";
    var ref = makeReference();
    var anchorTop = formWrap ? formWrap.getBoundingClientRect().top + window.scrollY - 120 : 0;

    if (refEl) refEl.textContent = ref;
    if (summaryEl) {
      summaryEl.innerHTML =
        name.split(" ")[0] + ", we have it: " +
        projectLabel + " / " + budgetLabel + ". " +
        "A producer replies within two working days, often sooner.";
    }

    if (formWrap) formWrap.hidden = true;
    if (confirmPanel) {
      confirmPanel.classList.add("is-on");
      if (confirmHeading) confirmHeading.focus();
    }
    window.scrollTo({ top: anchorTop, behavior: reduceScroll() ? "auto" : "smooth" });
  });

  if (againBtn) {
    againBtn.addEventListener("click", function () {
      form.reset();
      Object.keys(fields).forEach(function (key) { setError(key, ""); });
      document.getElementById("consent-wrap").classList.remove("has-error");
      if (formWrap) formWrap.hidden = false;
      if (confirmPanel) confirmPanel.classList.remove("is-on");
      fields.name.el.focus();
    });
  }
})();

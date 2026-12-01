/* Solenne Atelier. Inquiry form: inline validation, reference number,
   confirmation state. Nothing is sent anywhere; this is a static template. */
(function () {
  "use strict";

  var form = document.getElementById("inquiry");
  if (!form) return;

  var summary = document.getElementById("form-errors");
  var success = document.getElementById("submitted");
  var message = form.querySelector("#message");
  var counter = form.querySelector("[data-message-count]");
  var againBtn = document.getElementById("send-another");

  var rules = {
    name: function (v) {
      if (!v.trim()) return "Please tell us your name.";
      if (v.trim().length < 2) return "That looks too short. A first name is enough.";
      return "";
    },
    email: function (v) {
      if (!v.trim()) return "We need an address to reply to.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return "This address is missing something. Check for a dot in the domain.";
      return "";
    },
    city: function (v) {
      if (!v.trim()) return "The city or address is helpful for a first reply.";
      return "";
    },
    type: function (v) {
      if (!v) return "Choose the closest kind of project.";
      return "";
    },
    surface: function (v) {
      if (!v.trim()) return "";
      var n = Number(v);
      if (isNaN(n) || n < 10 || n > 20000) return "Give a number in square metres, between 10 and 20,000.";
      return "";
    },
    budget: function (v) {
      if (!v) return "A range is enough. It helps us say yes or no honestly.";
      return "";
    },
    start: function (v) {
      if (!v) return "Tell us roughly when you would like to begin.";
      return "";
    },
    message: function (v) {
      var t = v.trim();
      if (!t) return "A few lines about the room, and what bothers you about it.";
      if (t.length < 20) return "A little more detail, at least 20 characters.";
      return "";
    }
  };

  function fieldOf(input) { return input.closest(".field") || input.closest(".check"); }

  function showError(input, text) {
    var box = fieldOf(input);
    if (!box) return;
    box.classList.toggle("is-invalid", !!text);
    input.setAttribute("aria-invalid", text ? "true" : "false");
    var err = box.querySelector(".field__error");
    if (err) err.textContent = text || "";
  }

  function validateField(input) {
    var rule = rules[input.name];
    if (!rule) return "";
    var text = rule(input.value);
    showError(input, text);
    return text;
  }

  var inputs = Array.prototype.slice.call(form.querySelectorAll("input, select, textarea")).filter(function (el) {
    return rules[el.name];
  });

  inputs.forEach(function (input) {
    input.addEventListener("blur", function () {
      if (input.value || input.required) validateField(input);
    });
    input.addEventListener("input", function () {
      if (fieldOf(input).classList.contains("is-invalid")) validateField(input);
      if (input === message && counter) counter.textContent = input.value.length;
    });
  });

  var consent = form.querySelector("#consent");
  var consentBox = consent ? fieldOf(consent) : null;
  if (consent) {
    consent.addEventListener("change", function () {
      var box = fieldOf(consent);
      if (consent.checked && box) box.classList.remove("is-invalid");
    });
  }

  if (message && counter) counter.textContent = message.value.length;

  function reference() {
    var d = new Date();
    var yy = String(d.getFullYear()).slice(2);
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var n = String(Math.floor(1000 + Math.random() * 9000));
    return "SA-" + yy + mm + "-" + n;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;
    var bad = 0;

    inputs.forEach(function (input) {
      var text = validateField(input);
      if (text) { bad += 1; if (!firstBad) firstBad = input; }
    });

    if (consent && !consent.checked) {
      bad += 1;
      if (consentBox) {
        consentBox.classList.add("is-invalid");
        var cErr = consentBox.querySelector(".field__error");
        if (cErr) cErr.textContent = "Please confirm this before sending.";
      }
      if (!firstBad) firstBad = consent;
    }

    if (bad) {
      if (summary) {
        summary.classList.add("is-on");
        summary.textContent = bad === 1
          ? "One field needs attention. It is marked below."
          : bad + " fields need attention. They are marked below.";
      }
      if (firstBad) firstBad.focus();
      return;
    }

    if (summary) summary.classList.remove("is-on");

    var ref = reference();
    var refEl = success.querySelector("[data-ref]");
    if (refEl) refEl.textContent = ref;

    var data = new FormData(form);
    var rows = [
      ["Name", data.get("name")],
      ["Email", data.get("email")],
      ["Place", data.get("city")],
      ["Project", data.get("type")],
      ["Surface", data.get("surface") ? data.get("surface") + " m²" : "Not given"],
      ["Budget", data.get("budget")],
      ["Start", data.get("start")]
    ];
    var dl = success.querySelector("[data-summary]");
    if (dl) {
      dl.innerHTML = rows.map(function (row) {
        return "<div><dt>" + row[0] + "</dt><dd>" + String(row[1] || "").replace(/[<>&]/g, "") + "</dd></div>";
      }).join("");
    }

    form.hidden = true;
    form.setAttribute("aria-hidden", "true");
    success.classList.add("is-on");
    success.setAttribute("tabindex", "-1");
    success.focus();
    window.scrollTo({ top: success.getBoundingClientRect().top + window.scrollY - 120, behavior: "smooth" });
  });

  if (againBtn) {
    againBtn.addEventListener("click", function () {
      form.reset();
      form.hidden = false;
      form.removeAttribute("aria-hidden");
      success.classList.remove("is-on");
      inputs.forEach(function (input) { showError(input, ""); });
      if (consentBox) consentBox.classList.remove("is-invalid");
      if (counter) counter.textContent = "0";
      var first = form.querySelector("input");
      if (first) first.focus();
      window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 140, behavior: "smooth" });
    });
  }
})();

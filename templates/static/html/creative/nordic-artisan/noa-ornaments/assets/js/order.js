/* ==========================================================================
   NOA ORNAMENTS — order.js
   Three-step custom order: figure and name, paint and box, review and send.
   Validated, keyboard-operable, with a live docket.
   ========================================================================== */

import { figureSVG } from "./art.js";

const PRICE = { lettering: 140, monogram: 240, cedar: 120, post: 90, freePostOver: 900 };

const FIGURES = {
  snowman: { label: "Shelf snowman", base: 640, tone: "snow", limit: 16 },
  nutcracker: { label: "Sergeant nutcracker", base: 880, tone: "ruby", limit: 12 },
  gift: { label: "Gift trio", base: 420, tone: "pine", limit: 8 }
};

const PAINT_TONE = {
  Snow: "snow", Oxblood: "ruby", Pine: "pine", Cobalt: "cobalt", Gold: "gold", Charcoal: "charcoal"
};

const state = {
  step: 1,
  maxStep: 1,
  figure: "snowman",
  paint: "Snow",
  paintHex: "#E8EEF0",
  monogram: false,
  cedar: false,
  needed: "before-12",
  name: ""
};

const form = document.querySelector("[data-order-form]");
if (form) initOrder();

function initOrder() {
  const steps = Array.from(document.querySelectorAll("[data-step]"));
  const panels = Array.from(document.querySelectorAll("[data-panel]"));
  const nameInput = document.getElementById("nameInput");
  const neededInput = document.getElementById("neededInput");
  const charOut = document.querySelector("[data-char]");
  const done = document.querySelector("[data-order-done]");
  const refOut = document.querySelector("[data-order-ref]");
  const docketRef = document.querySelector("[data-docket-ref]");
  const art = document.querySelector("[data-docket-art]");

  /* figure artwork in the three options */
  document.querySelectorAll("[data-figure]").forEach((btn, i) => {
    const key = btn.getAttribute("data-figure");
    const tone = btn.getAttribute("data-tone");
    const holder = btn.querySelector("[data-figure-art]");
    if (holder) holder.innerHTML = figureSVG(key, tone, `opt-${i}`);
  });

  /* deep link from the editions inspector */
  const params = new URLSearchParams(location.search);
  const wanted = params.get("figure");
  if (wanted) {
    if (FIGURES[wanted]) {
      selectFigure(wanted);
    } else if (wanted) {
      const piece = params.get("name") || "That piece";
      setTimeout(() => window.Noa?.toast?.({
        title: "Three figures take a name",
        text: `${piece} is a shelf piece rather than a custom board. Start with one of the three below, or write to us.`,
        tone: "ruby",
        life: 6500
      }), 900);
    }
  }

  /* ---------------------------------------------------------------- steps */
  function setStep(next, { focus = true } = {}) {
    state.step = Math.max(1, Math.min(3, next));
    state.maxStep = Math.max(state.maxStep, state.step);
    steps.forEach((btn) => {
      const n = Number(btn.getAttribute("data-step"));
      const isDone = n < state.step;
      btn.dataset.state = n === state.step ? "active" : isDone ? "done" : "todo";
      btn.disabled = n > state.maxStep;
      if (n === state.step) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
      const num = btn.querySelector(".step__num i");
      if (num) num.innerHTML = isDone
        ? '<svg viewBox="0 0 12 12" fill="none"><path d="M2 6.4L4.8 9 10 3.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        : `0${n}`;
    });
    panels.forEach((panel) => {
      const active = Number(panel.getAttribute("data-panel")) === state.step;
      panel.setAttribute("data-active", String(active));
      panel.setAttribute("aria-hidden", String(!active));
    });
    state.step === 3 && syncReview();
    if (focus) {
      const heading = document.querySelector(`[data-panel="${state.step}"] h2`);
      heading?.setAttribute("tabindex", "-1");
      heading?.focus({ preventScroll: true });
      document.querySelector(".stepper")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.Noa?.sound?.knock(state.step === 1 ? 240 : state.step === 2 ? 210 : 190);
  }

  steps.forEach((btn) => {
    btn.addEventListener("click", () => {
      const n = Number(btn.getAttribute("data-step"));
      if (n > state.maxStep) return;
      if (n < state.step) setStep(n);
    });
  });

  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => setStep(Number(btn.getAttribute("data-goto"))));
  });

  document.querySelectorAll("[data-next]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.step === 1 && !validateName()) {
        nameInput?.focus();
        return;
      }
      setStep(state.step + 1);
    });
  });

  document.querySelectorAll("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => setStep(state.step - 1));
  });

  /* -------------------------------------------------------------- figure */
  document.querySelectorAll("[data-figure]").forEach((btn) => {
    btn.addEventListener("click", () => selectFigure(btn.getAttribute("data-figure")));
  });

  function selectFigure(key) {
    if (!FIGURES[key]) return;
    state.figure = key;
    document.querySelectorAll("[data-figure]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-figure") === key));
    });
    if (nameInput) nameInput.maxLength = FIGURES[key].limit;
    const maxOut = document.querySelector("[data-max]");
    if (maxOut) maxOut.textContent = String(FIGURES[key].limit);
    syncChar();
    renderArt();
    syncDocket();
  }

  /* --------------------------------------------------------------- paint */
  document.querySelectorAll("[data-paint]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.paint = btn.getAttribute("data-paint");
      state.paintHex = btn.getAttribute("data-hex");
      document.querySelectorAll("[data-paint]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderArt();
      syncDocket();
      window.Noa?.sound?.knock(300);
    });
  });

  /* -------------------------------------------------------------- toggles */
  document.querySelectorAll("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-toggle");
      state[key] = !state[key];
      btn.setAttribute("aria-checked", String(state[key]));
      syncDocket();
      window.Noa?.sound?.knock(state[key] ? 280 : 200);
    });
  });

  /* ----------------------------------------------------------------- name */
  function syncChar() {
    if (charOut) charOut.textContent = String(nameInput?.value.length || 0);
  }

  nameInput?.addEventListener("input", () => {
    const limit = FIGURES[state.figure].limit;
    const clean = nameInput.value.replace(/[^\p{L}\s'’-]/gu, "").slice(0, limit);
    if (clean !== nameInput.value) nameInput.value = clean;
    state.name = clean;
    syncChar();
    if (clean.trim()) setInvalid("name", false);
    syncDocket();
  });

  nameInput?.addEventListener("blur", () => {
    if (nameInput.value.trim()) validateName();
  });

  function validateName() {
    const value = (nameInput?.value || "").trim();
    if (value.length < 2) {
      setInvalid("name", true);
      return false;
    }
    setInvalid("name", false);
    state.name = value;
    return true;
  }

  neededInput?.addEventListener("change", () => {
    state.needed = neededInput.value;
    syncDocket();
  });

  /* -------------------------------------------------------------- docket */
  function goodsTotal() {
    return FIGURES[state.figure].base + PRICE.lettering +
      (state.monogram ? PRICE.monogram : 0) + (state.cedar ? PRICE.cedar : 0);
  }

  function postCost() {
    return goodsTotal() >= PRICE.freePostOver ? 0 : PRICE.post;
  }

  function syncDocket() {
    const fig = FIGURES[state.figure];
    const set = (key, value) => {
      document.querySelectorAll(`[data-docket="${key}"]`).forEach((el) => { el.textContent = value; });
    };
    set("figure", fig.label);
    set("name", state.name || "—");
    set("paint", state.paint);
    set("monogram", state.monogram ? `+ kr ${PRICE.monogram}` : "—");
    set("cedar", state.cedar ? `+ kr ${PRICE.cedar}` : "—");
    set("lettering", `kr ${PRICE.lettering}`);
    set("post", postCost() === 0 ? "free" : `kr ${postCost()}`);
    set("total", `kr ${goodsTotal() + postCost()}`);
  }

  function syncReview() {
    const neededLabels = {
      "before-12": "Before 12 December",
      "before-20": "Before 20 December",
      "january": "January is fine",
      "no-rush": "No particular date"
    };
    const set = (key, value) => {
      const el = document.querySelector(`[data-review="${key}"]`);
      if (el) el.textContent = value;
    };
    set("figure", FIGURES[state.figure].label);
    set("name", state.name || "—");
    set("paint", state.paint);
    set("monogram", state.monogram ? `Yes, + kr ${PRICE.monogram}` : "No");
    set("cedar", state.cedar ? `Yes, + kr ${PRICE.cedar}` : "No");
    set("needed", neededLabels[state.needed] || "No particular date");
  }

  function renderArt() {
    if (!art) return;
    art.innerHTML = figureSVG(state.figure, PAINT_TONE[state.paint] || FIGURES[state.figure].tone, "order-dock");
  }

  renderArt();
  syncDocket();

  /* ---------------------------------------------------------- validation */
  function setInvalid(field, invalid) {
    const wrapper = document.querySelector(`[data-field="${field}"]`);
    if (!wrapper) return;
    wrapper.setAttribute("data-invalid", String(invalid));
    const input = wrapper.querySelector("input");
    if (input) input.setAttribute("aria-invalid", String(invalid));
  }

  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const POST = /^[0-9A-Za-z][0-9A-Za-z -]{2,7}$/;

  function validateStep3() {
    const email = document.getElementById("emailInput");
    const postcode = document.getElementById("postcodeInput");
    const address = document.getElementById("addressInput");
    const terms = document.querySelector("[data-terms]");
    const termsError = document.querySelector("[data-terms-error]");
    let ok = true;
    let firstBad = null;

    const check = (field, bad, el) => {
      setInvalid(field, bad);
      if (bad) { ok = false; firstBad = firstBad || el; }
    };
    check("email", !EMAIL.test((email?.value || "").trim()), email);
    check("postcode", !POST.test((postcode?.value || "").trim()), postcode);
    check("address", (address?.value || "").trim().length < 4, address);

    const termsBad = !terms?.checked;
    if (termsError) termsError.style.display = termsBad ? "flex" : "none";
    if (termsBad) { ok = false; firstBad = firstBad || terms; }

    if (firstBad) firstBad.focus();
    return ok;
  }

  ["emailInput", "postcodeInput", "addressInput"].forEach((id) => {
    const el = document.getElementById(id);
    el?.addEventListener("blur", () => {
      if (!el.value.trim()) return;
      const field = el.closest(".field")?.getAttribute("data-field");
      if (field === "email") setInvalid("email", !EMAIL.test(el.value.trim()));
      if (field === "postcode") setInvalid("postcode", !POST.test(el.value.trim()));
      if (field === "address") setInvalid("address", el.value.trim().length < 4);
    });
    el?.addEventListener("input", () => {
      const field = el.closest(".field")?.getAttribute("data-field");
      if (field) setInvalid(field, false);
    });
  });

  /* --------------------------------------------------------------- submit */
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.step !== 3) { setStep(3); return; }
    if (!validateStep3()) {
      window.Noa?.toast?.({ title: "One or two blanks", text: "Check the address fields marked in red.", tone: "ruby" });
      return;
    }
    const ref = makeRef();
    if (refOut) refOut.textContent = ref;
    if (docketRef) docketRef.textContent = ref;
    form.hidden = true;
    document.querySelector(".stepper").hidden = true;
    document.querySelectorAll(".toast").forEach((t) => t.remove());
    done.dataset.open = "true";
    done.setAttribute("tabindex", "-1");
    done.focus({ preventScroll: true });
    done.scrollIntoView({ behavior: "smooth", block: "center" });
    window.Noa?.sound?.chime?.();
    window.Noa?.toast?.({ title: "Order received", text: `${ref} · ${FIGURES[state.figure].label}, painted by Ida.`, life: 7000 });
  });

  function makeRef() {
    const n = Math.floor(1000 + Math.random() * 9000);
    return `NOA-2026-${n}`;
  }

  /* ------------------------------------------------------------- accordion */
  const accItems = Array.from(document.querySelectorAll(".acc-item"));
  accItems.forEach((item) => {
    const trigger = item.querySelector(".acc-trigger");
    const panel = item.querySelector(".acc-panel");
    if (!trigger || !panel) return;
    const isOpen = trigger.getAttribute("aria-expanded") === "true";
    panel.style.height = isOpen ? "auto" : "0px";

    trigger.addEventListener("click", () => {
      const open = trigger.getAttribute("aria-expanded") === "true";
      accItems.forEach((other) => {
        const t = other.querySelector(".acc-trigger");
        const p = other.querySelector(".acc-panel");
        if (!t || !p) return;
        t.setAttribute("aria-expanded", "false");
        p.style.height = "0px";
      });
      if (!open) {
        trigger.setAttribute("aria-expanded", "true");
        panel.style.height = `${panel.scrollHeight}px`;
        window.setTimeout(() => { if (trigger.getAttribute("aria-expanded") === "true") panel.style.height = "auto"; }, 340);
      }
      window.Noa?.sound?.knock(open ? 180 : 260);
    });
  });

  /* initial */
  setStep(1, { focus: false });
  document.querySelectorAll("[data-panel]").forEach((p) => {
    p.setAttribute("aria-hidden", String(p.getAttribute("data-active") !== "true"));
  });
}

/* Alpin Nord — passes
   Four-step booking wizard, fee popover, tooltips, accordion,
   summary cart drawer. */

import {
  qs, qsa, state, fmt, toast, initCommon, initSeg
} from "./site.js";
import { routes, tiers, addons, fees } from "./data.js";

initCommon();

const booking = {
  step: 1,
  route: routes[0].id,
  date: "",
  nights: 2,
  party: 2,
  tier: "season",
  addons: new Set(["avy"]),
  email: ""
};

const today = new Date();
const iso = (d) => d.toISOString().slice(0, 10);

/* ---------------- render options ---------------- */

qs("#routes").innerHTML = routes
  .map(
    (r) => `
  <label class="route">
    <input type="radio" name="route" value="${r.id}" ${r.id === booking.route ? "checked" : ""}>
    <strong>${r.name}</strong>
    <span>${r.meta}</span>
    <span>${r.grade}</span>
  </label>`
  )
  .join("");

qsa('input[name="route"]', qs("#routes")).forEach((input) =>
  input.addEventListener("change", () => {
    booking.route = input.value;
    updateAll();
  })
);

qs("#tiers").innerHTML = tiers
  .map(
    (t) => `
  <label class="opt">
    <input type="radio" name="tier" value="${t.id}" ${t.id === booking.tier ? "checked" : ""}>
    <span class="opt__mark" aria-hidden="true"></span>
    <span class="opt__body">
      <strong>${t.name}</strong>
      <span>${t.note}</span>
    </span>
    <span class="opt__price">${t.price.toLocaleString("en-US")} kr<br><span class="tiny">${t.unit}</span></span>
  </label>`
  )
  .join("");

qsa('input[name="tier"]', qs("#tiers")).forEach((input) =>
  input.addEventListener("change", () => {
    booking.tier = input.value;
    updateAll();
  })
);

qs("#addons").innerHTML = addons
  .map(
    (a) => `
  <label class="check">
    <input type="checkbox" name="addon" value="${a.id}" ${booking.addons.has(a.id) ? "checked" : ""}>
    <span class="check__box" aria-hidden="true">
      <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1.6 5.2l2.2 2.2L8.4 2.6"/></svg>
    </span>
    <span class="check__body"><strong>${a.name}</strong><span>${a.note}</span></span>
    <span class="opt__price">${a.price.toLocaleString("en-US")} kr</span>
  </label>`
  )
  .join("");

qsa('input[name="addon"]', qs("#addons")).forEach((input) =>
  input.addEventListener("change", () => {
    if (input.checked) booking.addons.add(input.value);
    else booking.addons.delete(input.value);
    updateAll();
  })
);

/* ---------------- party segmented ---------------- */

const partySeg = qs("#party");
initSeg(partySeg, (value) => {
  booking.party = Number(value);
  updateAll();
});

/* ---------------- nights counter ---------------- */

const nightsEl = qs("#nights");
function setNights(n) {
  booking.nights = Math.max(1, Math.min(6, n));
  nightsEl.textContent = String(booking.nights);
  qs("#nights-minus").disabled = booking.nights <= 1;
  qs("#nights-plus").disabled = booking.nights >= 6;
  updateAll();
}
qs("#nights-minus").addEventListener("click", () => setNights(booking.nights - 1));
qs("#nights-plus").addEventListener("click", () => setNights(booking.nights + 1));

/* ---------------- date ---------------- */

const dateInput = qs("#start-date");
dateInput.min = iso(today);
dateInput.value = booking.date;
dateInput.addEventListener("change", () => {
  booking.date = dateInput.value;
  dateInput.removeAttribute("aria-invalid");
  qs("#date-field").classList.remove("has-err");
  updateAll();
});
dateInput.addEventListener("blur", () => {
  if (booking.date && booking.date < iso(today)) {
    qs("#date-field").classList.add("has-err");
    dateInput.setAttribute("aria-invalid", "true");
    qs("#date-err").textContent = "Choose a date from today onward.";
  }
});

/* ---------------- money ---------------- */

function money(n) {
  return `${Math.round(n).toLocaleString("en-US")} kr`;
}

function compute() {
  const tier = tiers.find((t) => t.id === booking.tier);
  const base = tier ? tier.price * booking.party : 0;
  const addonTotal = addons
    .filter((a) => booking.addons.has(a.id))
    .reduce((sum, a) => sum + a.price, 0);
  const hut = fees[0].value * booking.party * booking.nights;
  const rescue = fees[1].value * booking.party;
  const bookingFee = Math.round((base + addonTotal) * (fees[2].value / 100));
  return { base, tier, addonTotal, hut, rescue, bookingFee, total: base + addonTotal + hut + rescue + bookingFee };
}

function updateAll() {
  const t = compute();
  qs("#rail-route").textContent = routes.find((r) => r.id === booking.route).name;
  qs("#rail-when").textContent = booking.date
    ? `${new Date(booking.date + "T12:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short" })} · ${booking.nights} night${booking.nights > 1 ? "s" : ""}`
    : `${booking.nights} night${booking.nights > 1 ? "s" : ""} · date open`;
  qs("#rail-party").textContent = `${booking.party} person${booking.party > 1 ? "s" : ""}`;
  qs("#rail-tier").textContent = t.tier ? t.tier.name : "Not chosen";
  qs("#rail-total").textContent = money(t.total);
  qs("#cart-count").textContent = String((t.tier ? 1 : 0) + booking.addons.size);

  qs("#fee-rows").innerHTML = `
    <div class="pop__row"><span>${fees[0].label}</span><b>${money(t.hut)}</b></div>
    <div class="pop__row"><span>${fees[1].label}</span><b>${money(t.rescue)}</b></div>
    <div class="pop__row"><span>${fees[2].label}</span><b>${money(t.bookingFee)}</b></div>
    <div class="pop__row"><span>Pass + gear</span><b>${money(t.base + t.addonTotal)}</b></div>`;

  renderSummary(t);
  renderCart(t);
}

function renderSummary(t) {
  const route = routes.find((r) => r.id === booking.route);
  const addonNames = addons.filter((a) => booking.addons.has(a.id)).map((a) => a.name);
  qs("#confirm-summary").innerHTML = `
    <div class="summary__row"><dt>Route</dt><dd>${route.name}</dd></div>
    <div class="summary__row"><dt>Start</dt><dd>${booking.date ? new Date(booking.date + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric" }) : "Not set"}</dd></div>
    <div class="summary__row"><dt>Nights</dt><dd>${booking.nights}</dd></div>
    <div class="summary__row"><dt>Party</dt><dd>${booking.party}</dd></div>
    <div class="summary__row"><dt>Pass</dt><dd>${t.tier ? t.tier.name : "Not chosen"}</dd></div>
    <div class="summary__row"><dt>Add-ons</dt><dd>${addonNames.length ? addonNames.join(", ") : "None"}</dd></div>
    <div class="summary__row"><dt>Fees</dt><dd>${money(t.hut + t.rescue + t.bookingFee)}</dd></div>
    <div class="summary__row summary__row--total"><dt>Total</dt><dd>${money(t.total)}</dd></div>`;
}

function renderCart(t) {
  const route = routes.find((r) => r.id === booking.route);
  const items = [];
  if (t.tier) {
    items.push(`
      <div class="cart-item">
        <strong>${t.tier.name} × ${booking.party}</strong>
        <span>${route.name} · ${booking.nights} night${booking.nights > 1 ? "s" : ""}</span>
        <b>${money(t.base)}</b>
        <button class="cart-remove" type="button" data-clear-tier>Remove pass</button>
      </div>`);
  }
  addons
    .filter((a) => booking.addons.has(a.id))
    .forEach((a) => {
      items.push(`
        <div class="cart-item">
          <strong>${a.name}</strong>
          <span>Gear add-on</span>
          <b>${money(a.price)}</b>
          <button class="cart-remove" type="button" data-remove-addon="${a.id}">Remove</button>
        </div>`);
    });
  items.push(`
    <div class="cart-item">
      <strong>Hut & rescue</strong>
      <span>${booking.party} × ${booking.nights} nights · levy</span>
      <b>${money(t.hut + t.rescue)}</b>
    </div>`);

  qs("#cart-items").innerHTML = items.join("");
  qs("#cart-totals").innerHTML = `
    <div class="summary__row"><dt>Booking fee</dt><dd>${money(t.bookingFee)}</dd></div>
    <div class="summary__row summary__row--total"><dt>Total</dt><dd>${money(t.total)}</dd></div>`;

  qsa("[data-remove-addon]").forEach((btn) =>
    btn.addEventListener("click", () => {
      booking.addons.delete(btn.dataset.removeAddon);
      qsa('input[name="addon"]').forEach((input) => {
        if (input.value === btn.dataset.removeAddon) input.checked = false;
      });
      updateAll();
      toast("Add-on removed", "The total has been recalculated.");
    })
  );
  qsa("[data-clear-tier]").forEach((btn) =>
    btn.addEventListener("click", () => {
      booking.tier = "";
      qsa('input[name="tier"]').forEach((input) => (input.checked = false));
      updateAll();
      toast("Pass removed", "Choose a tier again in step 2.", "warn");
    })
  );
}

/* ---------------- wizard ---------------- */

const panels = qsa(".step-panel");
const stepBtns = qsa(".steps__item");

function go(step, focus = true) {
  booking.step = Math.max(1, Math.min(4, step));
  panels.forEach((p) => (p.hidden = Number(p.dataset.step) !== booking.step));
  stepBtns.forEach((b) => {
    const n = Number(b.dataset.stepBtn);
    b.classList.toggle("is-active", n === booking.step);
    b.classList.toggle("is-done", n < booking.step);
    if (n === booking.step) b.setAttribute("aria-current", "step");
    else b.removeAttribute("aria-current");
    b.disabled = n > booking.step;
  });
  qs("#wizard-hint").textContent = `Step ${booking.step} of 4`;
  const back = qs("#wiz-back");
  const next = qs("#wiz-next");
  back.disabled = booking.step === 1;
  next.textContent = booking.step === 4 ? "Hold these passes" : booking.step === 3 ? "Review" : "Continue";
  if (focus) {
    const panel = panels.find((p) => Number(p.dataset.step) === booking.step);
    const head = qs("h3", panel);
    if (head) {
      head.setAttribute("tabindex", "-1");
      head.focus({ preventScroll: true });
    }
  }
}

function validate(step) {
  if (step === 1) {
    if (!booking.date) {
      qs("#date-field").classList.add("has-err");
      dateInput.setAttribute("aria-invalid", "true");
      qs("#date-err").textContent = "Pick a start date before continuing.";
      dateInput.focus();
      return false;
    }
    if (booking.date < iso(today)) {
      qs("#date-field").classList.add("has-err");
      dateInput.setAttribute("aria-invalid", "true");
      qs("#date-err").textContent = "That date has passed. Choose today or later.";
      dateInput.focus();
      return false;
    }
  }
  if (step === 2 && !booking.tier) {
    toast("Choose a pass tier", "Pick day, season or guided to continue.", "warn");
    return false;
  }
  if (step === 4) {
    const email = qs("#book-email");
    const value = email.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    qs("#email-field").classList.toggle("has-err", !ok);
    email.setAttribute("aria-invalid", String(!ok));
    if (!ok) {
      qs("#email-err").textContent = value ? "That address is missing something." : "We need an address to hold the passes.";
      email.focus();
      return false;
    }
    booking.email = value;
  }
  return true;
}

qs("#wiz-next").addEventListener("click", () => {
  if (booking.step === 4) {
    if (!validate(4)) return;
    submit();
    return;
  }
  if (!validate(booking.step)) return;
  go(booking.step + 1);
});
qs("#wiz-back").addEventListener("click", () => go(booking.step - 1));
stepBtns.forEach((btn) =>
  btn.addEventListener("click", () => {
    const n = Number(btn.dataset.stepBtn);
    if (n < booking.step) go(n, true);
  })
);

qs("#book-email").addEventListener("input", () => {
  if (qs("#email-field").classList.contains("has-err")) {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(qs("#book-email").value.trim());
    if (ok) {
      qs("#email-field").classList.remove("has-err");
      qs("#book-email").removeAttribute("aria-invalid");
    }
  }
});

function submit() {
  const btn = qs("#wiz-next");
  btn.disabled = true;
  btn.textContent = "Holding…";
  setTimeout(() => {
    const ref = "AN-" + String(1000 + Math.floor(Math.random() * 8999));
    qs("#wizard-main").hidden = true;
    qs("#booking-done").hidden = false;
    qs("#booking-ref").textContent = ref;
    qs("#done-total").textContent = money(compute().total);
    qs("#done-email").textContent = booking.email;
    btn.disabled = false;
    toast("Passes held for 48 hours", `Reference ${ref}. A confirmation is on its way to ${booking.email}.`, "good", 6000);
    qs("#booking-done").scrollIntoView({ behavior: "smooth", block: "center" });
  }, 900);
}

qs("#new-booking").addEventListener("click", () => {
  booking.step = 1;
  booking.date = "";
  booking.email = "";
  dateInput.value = "";
  qs("#book-email").value = "";
  qs("#wizard-main").hidden = false;
  qs("#booking-done").hidden = true;
  go(1, false);
  toast("New booking", "The form is clear. Dates are the first step.");
});

/* ---------------- summary drawer ---------------- */

const cart = qs("#cart");
let cartTrigger = null;

function openCart(trigger) {
  cartTrigger = trigger || document.activeElement;
  cart.classList.add("is-open");
  cart.removeAttribute("inert");
  cart.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  const closeBtn = qs("[data-cart-close]", cart);
  setTimeout(() => closeBtn && closeBtn.focus({ preventScroll: true }), 100);
}
function closeCart() {
  cart.classList.remove("is-open");
  cart.setAttribute("inert", "");
  cart.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  if (cartTrigger && document.contains(cartTrigger)) cartTrigger.focus({ preventScroll: true });
}
qsa("[data-cart-open]").forEach((btn) =>
  btn.addEventListener("click", () => openCart(btn))
);
qsa("[data-cart-close]", cart).forEach((el) => el.addEventListener("click", closeCart));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && cart.classList.contains("is-open")) closeCart();
});
cart.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const list = qsa('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])', cart).filter((el) => el.offsetParent !== null);
  if (!list.length) return;
  if (e.shiftKey && document.activeElement === list[0]) { e.preventDefault(); list[list.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === list[list.length - 1]) { e.preventDefault(); list[0].focus(); }
});

qs("#cart-go").addEventListener("click", () => {
  closeCart();
  if (booking.step !== 1) go(1);
  dateInput.focus();
});

/* ---------------- start ---------------- */

setNights(booking.nights);
go(1, false);
updateAll();

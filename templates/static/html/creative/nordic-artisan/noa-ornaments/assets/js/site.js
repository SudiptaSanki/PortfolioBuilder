/* ==========================================================================
   NOA ORNAMENTS — site.js
   Shared chrome: header state, index drawer, toasts, sound, wishlist, reveals.
   No dependencies.
   ========================================================================== */

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* --------------------------------------------------------------------------
   Small storage helper (private mode safe)
   -------------------------------------------------------------------------- */
const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  }
};

/* --------------------------------------------------------------------------
   Toasts
   -------------------------------------------------------------------------- */
const toastHost = $("[data-toasts]");
const toastTimers = new WeakMap();

function toast({ title = "Noted", text = "", tone = "gold", life = 4600 } = {}) {
  if (!toastHost) return;
  const el = document.createElement("div");
  el.className = "toast" + (tone === "ruby" ? " toast--ruby" : "");
  el.setAttribute("role", "status");
  el.innerHTML =
    '<span class="toast__bar" aria-hidden="true"></span>' +
    '<div class="toast__body"><p class="toast__title"></p><p class="toast__text"></p></div>' +
    '<button class="toast__x" type="button" aria-label="Dismiss">' +
    '<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.5"/></svg>' +
    "</button>";
  $(".toast__title", el).textContent = title;
  $(".toast__text", el).textContent = text;

  const dismiss = () => {
    if (el.dataset.out === "true") return;
    el.dataset.out = "true";
    el.dataset.in = "false";
    clearTimeout(toastTimers.get(el));
    setTimeout(() => el.remove(), 340);
  };
  el.querySelector(".toast__x").addEventListener("click", dismiss);
  el.addEventListener("mouseenter", () => clearTimeout(toastTimers.get(el)));
  el.addEventListener("mouseleave", () => {
    if (el.dataset.out !== "true") toastTimers.set(el, setTimeout(dismiss, 1800));
  });

  toastHost.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => { el.dataset.in = "true"; }));

  while (toastHost.children.length > 3) toastHost.firstElementChild.remove();
  toastTimers.set(el, setTimeout(dismiss, life));
  return el;
}

/* --------------------------------------------------------------------------
   Sound — opt-in only, off by default
   -------------------------------------------------------------------------- */
const Sound = {
  on: store.get("noa.sound", false) === true,
  ctx: null,

  context() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      this.ctx = new Ctx();
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },

  chime() {
    if (!this.on) return;
    const ctx = this.context();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((hz, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0.0001, now + i * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.055, now + i * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 1.1);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 1.2);
    });
  },

  knock(pitch = 196) {
    if (!this.on) return;
    const ctx = this.context();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.72, now + 0.09);
    filter.type = "bandpass";
    filter.frequency.value = 640;
    filter.Q.value = 0.9;
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(filter).connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  },

  set(next) {
    this.on = next;
    store.set("noa.sound", next);
    syncSound();
    if (next) { this.context(); this.chime(); }
  }
};

function syncSound() {
  $$("[data-sound]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(Sound.on));
    const label = $("[data-sound-label]", btn);
    if (label) label.textContent = Sound.on ? "Sound on" : "Sound off";
    btn.setAttribute("aria-label", Sound.on ? "Turn the workshop sound off" : "Turn the workshop sound on");
  });
}
$$("[data-sound]").forEach((btn) => {
  btn.addEventListener("click", () => Sound.set(!Sound.on));
});
syncSound();

/* --------------------------------------------------------------------------
   Wishlist
   -------------------------------------------------------------------------- */
const WISH_KEY = "noa.wishlist";
const WISH_NAMES_KEY = "noa.wishlist.names";
let wishNames = {
  snowman: "Shelf snowman",
  nutcracker: "Sergeant nutcracker",
  gifts: "The gift trio",
  ...store.get(WISH_NAMES_KEY, {})
};
let wishlist = store.get(WISH_KEY, []);
if (!Array.isArray(wishlist)) wishlist = [];

function registerWishNames(map) {
  wishNames = { ...wishNames, ...map };
  store.set(WISH_NAMES_KEY, wishNames);
}

function syncWishes() {
  $$("[data-wish]").forEach((btn) => {
    const id = btn.getAttribute("data-wish");
    btn.setAttribute("aria-pressed", String(wishlist.includes(id)));
  });
  $$("[data-wish-count]").forEach((el) => {
    el.textContent = String(wishlist.length);
    el.dataset.empty = String(wishlist.length === 0);
  });
  $$("[data-wishlist-open]").forEach((btn) => {
    btn.setAttribute("aria-label", wishlist.length
      ? `Wishlist, ${wishlist.length} ${wishlist.length === 1 ? "piece" : "pieces"} saved`
      : "Wishlist, no pieces saved yet");
  });
  $$("[data-shelf-row]").forEach((row) => {
    const id = row.getAttribute("data-shelf-row");
    row.toggleAttribute("data-saved", wishlist.includes(id));
  });
}

function toggleWish(id, label) {
  const name = label || wishNames[id] || "Piece";
  wishNames[id] = name;
  store.set(WISH_NAMES_KEY, wishNames);
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((x) => x !== id);
    store.set(WISH_KEY, wishlist);
    syncWishes();
    Sound.knock(150);
    toast({ title: "Put back on the shelf", text: `${name} removed from your list.`, tone: "ruby" });
  } else {
    wishlist.push(id);
    store.set(WISH_KEY, wishlist);
    syncWishes();
    Sound.knock(232);
    toast({ title: "Saved to the wishlist", text: `${name}. We hold pieces for seven days.` });
  }
}

$$("[data-wish]").forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleWish(btn.getAttribute("data-wish"), btn.getAttribute("data-wish-label"));
  });
});

$$("[data-wishlist-open]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!wishlist.length) {
      toast({ title: "The list is empty", text: "Press a heart on any figure to keep it here.", tone: "ruby" });
      return;
    }
    const names = wishlist.map((id) => wishNames[id] || id);
    toast({
      title: `${wishlist.length} ${wishlist.length === 1 ? "piece" : "pieces"} saved`,
      text: names.join(" · ") + ". We hold saved pieces for seven days."
    });
  });
});
syncWishes();

/* --------------------------------------------------------------------------
   Header stuck state
   -------------------------------------------------------------------------- */
const head = $("[data-head]");
if (head) {
  const setStuck = () => head.setAttribute("data-stuck", String(window.scrollY > 12));
  setStuck();
  window.addEventListener("scroll", setStuck, { passive: true });
}

/* --------------------------------------------------------------------------
   Index drawer
   -------------------------------------------------------------------------- */
const indexDrawer = $(".index-drawer");
const indexScrim = $("[data-index-scrim]");
const indexOpenBtn = $("[data-index-open]");
const indexCloseBtn = $("[data-index-close]");
let indexReturnFocus = null;

const focusablesIn = (root) => $$(
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
  root
).filter((el) => el.offsetParent !== null || el === document.activeElement);

function openIndex() {
  if (!indexDrawer) return;
  indexReturnFocus = document.activeElement;
  indexDrawer.dataset.open = "true";
  indexDrawer.setAttribute("aria-hidden", "false");
  indexDrawer.removeAttribute("inert");
  indexScrim.dataset.open = "true";
  indexScrim.hidden = false;
  indexOpenBtn.setAttribute("aria-expanded", "true");
  document.body.classList.add("is-locked");
  setTimeout(() => {
    const first = focusablesIn(indexDrawer)[0];
    if (first) first.focus();
  }, 80);
}

function closeIndex() {
  if (!indexDrawer) return;
  indexDrawer.dataset.open = "false";
  indexDrawer.setAttribute("aria-hidden", "true");
  indexDrawer.setAttribute("inert", "");
  indexScrim.dataset.open = "false";
  indexOpenBtn.setAttribute("aria-expanded", "false");
  document.body.classList.remove("is-locked");
  if (indexReturnFocus && typeof indexReturnFocus.focus === "function") indexReturnFocus.focus();
}

if (indexDrawer) {
  indexDrawer.setAttribute("inert", "");
  indexOpenBtn?.addEventListener("click", openIndex);
  indexCloseBtn?.addEventListener("click", closeIndex);
  indexScrim?.addEventListener("click", closeIndex);

  indexDrawer.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (link) closeIndex();
  });

  document.addEventListener("keydown", (event) => {
    if (indexDrawer.dataset.open !== "true") return;
    if (event.key === "Escape") { event.preventDefault(); closeIndex(); return; }
    if (event.key !== "Tab") return;
    const list = focusablesIn(indexDrawer);
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
}

/* --------------------------------------------------------------------------
   Reveal on scroll
   -------------------------------------------------------------------------- */
const revealItems = $$("[data-reveal]");
if (revealItems.length) {
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => { el.dataset.seen = "true"; });
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.dataset.seen = "true";
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    revealItems.forEach((el) => io.observe(el));
  }
}

/* --------------------------------------------------------------------------
   Expose a small API for the page modules
   -------------------------------------------------------------------------- */
window.Noa = {
  toast,
  sound: Sound,
  registerWishNames,
  toggleWish,
  requestWish: (id, label) => toggleWish(id, label),
  prefersReducedMotion: () => reduceMotion.matches
};

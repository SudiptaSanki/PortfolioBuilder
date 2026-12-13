/* ==========================================================================
   NOA ORNAMENTS — editions.js
   The 2026 catalogue: chips, price and height sliders, halftone plates,
   inspector dialog / bottom sheet, pagination, skeleton and empty states.
   ========================================================================== */

import { figureSVG } from "./art.js";

const ITEMS = [
  { id: "shelf-snowman", name: "Shelf snowman", cat: "Figures", price: 640, height: 24, wood: "Birch", edition: "240", kind: "snowman", tone: "snow", note: "A single turning from body to hat: one profile, three gold grooves, a wool scarf cut from an old blanket." },
  { id: "sergeant-nutcracker", name: "Sergeant nutcracker", cat: "Figures", price: 880, height: 31, wood: "Beech", edition: "120", kind: "nutcracker", tone: "ruby", note: "Hinged jaw on a brass pin, coat painted in three coats of milk paint. The tallest thing we make." },
  { id: "choir-angel", name: "Choir angel", cat: "Figures", price: 520, height: 18, wood: "Lime", edition: "180", kind: "angel", tone: "ivory", note: "Lime carves cleanly, so the wings stay under 3 mm and still hold their shape on a warm shelf." },
  { id: "the-skier", name: "The skier", cat: "Figures", price: 560, height: 22, wood: "Birch", edition: "160", kind: "skier", tone: "cobalt", note: "Skis are cut from a single ash strip and steam-bent over a coffee tin. The poles are brass wire." },
  { id: "drummer-boy", name: "Drummer boy", cat: "Figures", price: 480, height: 16, wood: "Beech", edition: "200", kind: "drum", tone: "ruby", note: "The drum skin is parchment, not plastic, so it tightens and slackens with the weather." },
  { id: "standing-reindeer", name: "Standing reindeer", cat: "Figures", price: 540, height: 19, wood: "Birch", edition: "180", kind: "reindeer", tone: "copper", note: "Antlers are thinner than a matchstick. We turn six, and two survive the bench." },
  { id: "lantern-bearer", name: "Lantern bearer", cat: "Figures", price: 760, height: 27, wood: "Beech", edition: "140", kind: "lantern", tone: "pine", note: "A real glass pane, a beeswax candle stub, and a brass handle that takes the weight when it hangs." },

  { id: "chapel-bell", name: "Chapel bell", cat: "Bells", price: 320, height: 12, wood: "Birch", edition: "300", kind: "bell", tone: "gold", note: "Turned thin at the rim so it rings a fifth above middle C when you tap it with a knuckle." },
  { id: "holly-bell", name: "Holly bell", cat: "Bells", price: 240, height: 9, wood: "Birch", edition: "300", kind: "bell", tone: "pine", note: "The holly is painted after the bell is strung, because the berries sit over the wire hole." },
  { id: "bell-no-2", name: "Brass bell no. 2", cat: "Bells", price: 380, height: 14, wood: "Beech", edition: "180", kind: "bell", tone: "copper", note: "Hung with a leather loop instead of thread; it lasts longer on a door and sounds lower." },
  { id: "oxblood-bell", name: "Oxblood bell", cat: "Bells", price: 290, height: 11, wood: "Birch", edition: "240", kind: "bell", tone: "ruby", note: "Oxblood is the one colour we mix in the tin rather than from powder. It takes four coats." },
  { id: "ribbon-bell", name: "Ribbon bell", cat: "Bells", price: 210, height: 8, wood: "Birch", edition: "320", kind: "bell", tone: "ivory", note: "Small enough for a tree with tight branches. The ribbon is silk, tied and knotted by hand." },

  { id: "wren", name: "Wren", cat: "Birds", price: 280, height: 10, wood: "Lime", edition: "260", kind: "bird", tone: "copper", note: "The tail is a separate turning, glued and pinned. It is the only joint on the bird." },
  { id: "waxwing", name: "Waxwing", cat: "Birds", price: 300, height: 11, wood: "Lime", edition: "240", kind: "bird", tone: "ruby", note: "Painted from a bird that sat in the rowan tree outside the window for one whole afternoon in October." },
  { id: "dove", name: "Dove", cat: "Birds", price: 340, height: 12, wood: "Birch", edition: "200", kind: "bird", tone: "ivory", note: "Sanded to 400 grit so the white reads as feathers rather than paint." },
  { id: "bullfinch", name: "Bullfinch", cat: "Birds", price: 260, height: 9, wood: "Lime", edition: "260", kind: "bird", tone: "charcoal", note: "Charcoal body, one ruby breast. It disappears against a dark tree, which is the point." },

  { id: "fir-small", name: "Fir, small", cat: "Trees", price: 320, height: 14, wood: "Birch", edition: "300", kind: "tree", tone: "pine", note: "Turned in three passes so the branches step out instead of tapering in a straight cone." },
  { id: "fir-tall", name: "Fir, tall", cat: "Trees", price: 620, height: 26, wood: "Birch", edition: "160", kind: "tree", tone: "charcoal", note: "The tallest tree we turn on the small lathe. The top 40 mm is done by hand with a knife." },
  { id: "tree-candles", name: "Tree with candles", cat: "Trees", price: 420, height: 18, wood: "Birch", edition: "200", kind: "tree", tone: "ruby", note: "Six brass candle clips, each soldered to a wire that runs inside the trunk." },
  { id: "pine-sprig", name: "Pine sprig", cat: "Trees", price: 150, height: 7, wood: "Birch", edition: "400", kind: "pinecone", tone: "gold", note: "The smallest thing on the shelf. We make them from the offcuts of the offcuts." },

  { id: "eight-point", name: "Eight-point star", cat: "Stars", price: 360, height: 13, wood: "Birch", edition: "240", kind: "star", tone: "gold", note: "Gold leaf on size, left to tack for twenty minutes before the leaf goes down." },
  { id: "ivory-star", name: "Ivory star", cat: "Stars", price: 280, height: 10, wood: "Lime", edition: "280", kind: "star", tone: "ivory", note: "Cut on the scroll saw, then chamfered by hand. No two points are quite the same angle." },
  { id: "comet-star", name: "Comet star", cat: "Stars", price: 400, height: 15, wood: "Birch", edition: "200", kind: "star", tone: "cobalt", note: "The tail is a brass rod with a bead at the end. It swings when the tree moves." },
  { id: "star-pair", name: "Star pair", cat: "Stars", price: 220, height: 8, wood: "Birch", edition: "320", kind: "star", tone: "ruby", note: "Two stars, one box. One hangs higher than the other, and that is how they are meant to be hung." }
];

const CATS = ["All", "Figures", "Bells", "Birds", "Trees", "Stars"];
const PAGE_SIZE = 9;
const state = { cat: "All", price: 980, height: 34, page: 1, loading: false };
let lastFocus = null;

const grid = document.querySelector("[data-plate-grid]");
const pager = document.querySelector("[data-pager]");
const summary = document.querySelector("[data-filter-summary]");
const live = document.querySelector("[data-catalogue-live]");
const chips = Array.from(document.querySelectorAll("[data-chip]"));
const priceInput = document.querySelector("[data-price]");
const priceOut = document.querySelector("[data-price-out]");
const heightInput = document.querySelector("[data-height]");
const heightOut = document.querySelector("[data-height-out]");
const resetBtns = Array.from(document.querySelectorAll("[data-reset-filters]"));
const crumbCurrent = document.querySelector("[data-crumb-current]");
const dialog = document.querySelector("[data-inspector]");
const scrim = document.querySelector("[data-inspector-scrim]");
let currentItem = null;

if (grid) initCatalogue();

function initCatalogue() {
  // register wishlist names for the shared toast copy
  window.Noa?.registerWishNames?.(Object.fromEntries(ITEMS.map((i) => [i.id, i.name])));

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.cat = chip.getAttribute("data-chip");
      state.page = 1;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      render({ skeleton: true });
    });
  });

  const bindSlider = (input, out, key, suffix) => {
    if (!input) return;
    const update = () => {
      const v = Number(input.value);
      state[key] = v;
      const min = Number(input.min);
      const max = Number(input.max);
      const pct = ((v - min) / (max - min)) * 100;
      input.style.setProperty("--fill", `${pct}%`);
      if (out) out.textContent = suffix === "kr" ? `up to kr ${v}` : `up to ${v} cm`;
      state.page = 1;
      render({ skeleton: true });
    };
    input.addEventListener("input", () => {
      // keep the readout live while dragging, page render waits for change
      const v = Number(input.value);
      if (out) out.textContent = suffix === "kr" ? `up to kr ${v}` : `up to ${v} cm`;
      const min = Number(input.min);
      const max = Number(input.max);
      input.style.setProperty("--fill", `${((v - min) / (max - min)) * 100}%`);
    });
    input.addEventListener("change", update);
    input.dispatchEvent(new Event("change"));
  };

  bindSlider(priceInput, priceOut, "price", "kr");
  bindSlider(heightInput, heightOut, "height", "cm");

  resetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cat = "All";
      state.price = 980;
      state.height = 34;
      state.page = 1;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c.getAttribute("data-chip") === "All")));
      if (priceInput) { priceInput.value = "980"; priceInput.dispatchEvent(new Event("change")); }
      if (heightInput) { heightInput.value = "34"; heightInput.dispatchEvent(new Event("change")); }
      render({ skeleton: true });
    });
  });

  // initial counts on chips
  chips.forEach((chip) => {
    const key = chip.getAttribute("data-chip");
    const n = key === "All" ? ITEMS.length : ITEMS.filter((i) => i.cat === key).length;
    const counter = chip.querySelector(".chip__n");
    if (counter) counter.textContent = String(n).padStart(2, "0");
  });

  setupDialog();
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dialog.dataset.open === "true") closeDialog();
  });
  window.addEventListener("resize", () => {
    if (dialog.dataset.open === "true") positionSheet();
  });

  render();
}

/* ------------------------------------------------------------------------- */

function filtered() {
  return ITEMS.filter((item) =>
    (state.cat === "All" || item.cat === state.cat) &&
    item.price <= state.price &&
    item.height <= state.height
  );
}

function render({ skeleton = false } = {}) {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  state.page = Math.min(state.page, pages);
  const start = (state.page - 1) * PAGE_SIZE;
  const pageItems = list.slice(start, start + PAGE_SIZE);

  if (crumbCurrent) {
    crumbCurrent.textContent = state.cat === "All" ? "2026" : state.cat;
  }
  if (summary) {
    const bits = [];
    if (state.cat !== "All") bits.push(state.cat.toLowerCase());
    if (state.price < 980) bits.push(`under kr ${state.price}`);
    if (state.height < 34) bits.push(`under ${state.height} cm`);
    summary.innerHTML = `<span><b>${list.length}</b> ${list.length === 1 ? "piece" : "pieces"}${bits.length ? " · " + bits.join(" · ") : ""}</span>`;
  }

  const draw = () => {
    grid.innerHTML = "";
    if (!list.length) {
      grid.style.display = "block";
      grid.innerHTML = `
        <div class="empty">
          <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
            <path d="M40 8v10" stroke="currentColor" stroke-width="2"/>
            <circle cx="40" cy="24" r="4" stroke="currentColor" stroke-width="1.6"/>
            <path d="M40 30c-9 6-14 14-14 24 0 10 6 18 14 24 8-6 14-14 14-24 0-10-5-18-14-24z" stroke="currentColor" stroke-width="1.6"/>
            <path d="M28 56h24" stroke="currentColor" stroke-width="2" opacity=".6"/>
          </svg>
          <h3>Nothing on the shelf at that size.</h3>
          <p>We turn between 6 and 34 cm. Lower the height or lift the price ceiling and the shelf fills again.</p>
          <button class="btn btn--gold" type="button" data-reset-filters>Clear the filters</button>
        </div>`;
      const reset = grid.querySelector("[data-reset-filters]");
      reset?.addEventListener("click", () => {
        state.cat = "All"; state.price = 980; state.height = 34; state.page = 1;
        chips.forEach((c) => c.setAttribute("aria-pressed", String(c.getAttribute("data-chip") === "All")));
        if (priceInput) { priceInput.value = "980"; priceInput.dispatchEvent(new Event("change")); }
        render({ skeleton: true });
      });
      if (pager) pager.hidden = true;
      return;
    }

    grid.style.display = "";
    pageItems.forEach((item, i) => {
      const plate = document.createElement("button");
      plate.type = "button";
      plate.className = "plate";
      plate.setAttribute("data-item", item.id);
      plate.setAttribute("aria-haspopup", "dialog");
      plate.setAttribute("aria-label", `${item.name}, kr ${item.price}, ${item.height} cm. Open the inspector.`);
      plate.innerHTML = `
        <span class="plate__art">
          <span class="plate__no">${String(start + i + 1).padStart(2, "0")}</span>
          <span class="plate__cat">${item.cat}</span>
          ${figureSVG(item.kind, item.tone, `${item.id}-g`)}
          <span class="plate__glow" aria-hidden="true"></span>
          <span class="plate__halftone" aria-hidden="true"></span>
        </span>
        <span class="plate__body">
          <span class="plate__row">
            <span class="plate__name">${item.name}</span>
            <span class="plate__price">kr ${item.price}</span>
          </span>
          <span class="plate__sub">${item.wood} · ${item.height} cm · ed. ${item.edition}</span>
          <span class="plate__inspect">Inspect
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M12 6l6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </span>`;
      plate.addEventListener("pointermove", (event) => {
        const rect = plate.getBoundingClientRect();
        plate.style.setProperty("--px", `${event.clientX - rect.left}px`);
        plate.style.setProperty("--py", `${event.clientY - rect.top}px`);
      });
      plate.addEventListener("click", () => openDialog(item, plate));
      grid.appendChild(plate);
    });
  };

  if (skeleton) {
    state.loading = true;
    grid.style.display = "";
    grid.innerHTML = Array.from({ length: Math.min(PAGE_SIZE, Math.max(3, pageItems.length || 3)) })
      .map(() => `<div class="plate plate--skeleton" aria-hidden="true"><div class="sk-art"></div><div class="sk-line"></div><div class="sk-line sk-line--short"></div></div>`)
      .join("");
    if (pager) pager.hidden = true;
    window.clearTimeout(render._t);
    render._t = window.setTimeout(() => {
      state.loading = false;
      draw();
      renderPager(list.length, pages);
      announce(list.length);
    }, 420);
    return;
  }

  draw();
  renderPager(list.length, pages);
  announce(list.length);
}

function announce(count) {
  if (live) {
    live.textContent = `${count} ${count === 1 ? "piece" : "pieces"} on the shelf. Page ${state.page}.`;
  }
}

function renderPager(total, pages) {
  if (!pager) return;
  if (total <= PAGE_SIZE) { pager.hidden = true; return; }
  pager.hidden = false;
  const start = (state.page - 1) * PAGE_SIZE + 1;
  const end = Math.min(total, state.page * PAGE_SIZE);
  pager.innerHTML = `
    <p class="pager__status">Showing <b>${start}–${end}</b> of <b>${total}</b></p>
    <div class="pager__pages">
      <button class="pager__btn" type="button" data-page="prev" ${state.page === 1 ? "disabled" : ""} aria-label="Previous page">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      ${Array.from({ length: pages }, (_, i) => `
        <button class="pager__btn" type="button" data-page="${i + 1}" ${state.page === i + 1 ? 'aria-current="page"' : ""} aria-label="Page ${i + 1}">${String(i + 1).padStart(2, "0")}</button>
      `).join("")}
      <button class="pager__btn" type="button" data-page="next" ${state.page === pages ? "disabled" : ""} aria-label="Next page">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </div>`;

  pager.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-page");
      if (value === "prev") state.page = Math.max(1, state.page - 1);
      else if (value === "next") state.page = Math.min(pages, state.page + 1);
      else state.page = Number(value);
      render({ skeleton: true });
      document.querySelector("[data-plate-grid]")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

/* --------------------------------------------------------------------------
   Inspector dialog / bottom sheet
   -------------------------------------------------------------------------- */

function itemsById(id) { return ITEMS.find((i) => i.id === id); }

function setupDialog() {
  if (!dialog) return;
  dialog.setAttribute("inert", "");
  scrim?.addEventListener("click", closeDialog);
  dialog.querySelectorAll("[data-close-inspector]").forEach((b) => b.addEventListener("click", closeDialog));
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeDialog();
  });

  const wish = dialog.querySelector("[data-inspector-wish]");
  wish?.addEventListener("click", () => {
    if (!currentItem) return;
    window.Noa?.toggleWish?.(currentItem.id, currentItem.name);
    syncInspectorWish();
  });
}

function syncInspectorWish() {
  const wish = dialog?.querySelector("[data-inspector-wish]");
  if (!wish || !currentItem) return;
  const saved = wishlistHas(currentItem.id);
  wish.setAttribute("aria-pressed", String(saved));
  const label = wish.querySelector("span");
  if (label) label.textContent = saved ? "Saved" : "Save";
}

function wishlistHas(id) {
  try {
    const raw = localStorage.getItem("noa.wishlist");
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) && list.includes(id);
  } catch { return false; }
}

function openDialog(item, opener) {
  currentItem = item;
  lastFocus = opener || document.activeElement;

  const art = dialog.querySelector("[data-inspector-art]");
  if (art) {
    const rank = String(ITEMS.indexOf(item) + 1).padStart(2, "0");
    art.innerHTML = `<span class="plate__no">${rank}</span>` + figureSVG(item.kind, item.tone, `dlg-${item.id}`);
  }
  dialog.querySelector("[data-inspector-cat]").textContent = `${item.cat} · Edition ${item.edition}`;
  dialog.querySelector("[data-inspector-name]").textContent = item.name;
  dialog.querySelector("[data-inspector-note]").textContent = item.note;
  dialog.querySelector("[data-inspector-price]").textContent = `kr ${item.price}`;
  dialog.querySelector("[data-inspector-wood]").textContent = item.wood;
  dialog.querySelector("[data-inspector-height]").textContent = `${item.height} cm`;
  dialog.querySelector("[data-inspector-edition]").textContent = `of ${item.edition}`;
  dialog.querySelector("[data-inspector-finish]").textContent = item.price > 500 ? "Milk paint, gold leaf" : "Milk paint";
  const order = dialog.querySelector("[data-inspector-order]");
  if (order) {
    order.href = `order.html?figure=${encodeURIComponent(item.kind)}&tone=${encodeURIComponent(item.tone)}&name=${encodeURIComponent(item.name)}`;
  }
  syncInspectorWish();

  dialog.dataset.open = "true";
  dialog.removeAttribute("inert");
  dialog.setAttribute("aria-hidden", "false");
  if (scrim) scrim.dataset.open = "true";
  document.body.classList.add("is-locked");
  positionSheet();
  setTimeout(() => dialog.querySelector("[data-close-inspector]")?.focus(), 60);
}

function closeDialog() {
  if (!dialog || dialog.dataset.open !== "true") return;
  dialog.dataset.open = "false";
  dialog.setAttribute("aria-hidden", "true");
  dialog.setAttribute("inert", "");
  if (scrim) scrim.dataset.open = "false";
  document.body.classList.remove("is-locked");
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

function positionSheet() {
  if (!dialog) return;
  const mobile = window.innerWidth <= 860 || window.innerHeight < 560;
  dialog.dataset.sheet = String(mobile);
}

/* keep Tab inside the dialog */
if (dialog) {
  document.addEventListener("keydown", (e) => {
    if (dialog.dataset.open !== "true" || e.key !== "Tab") return;
    const nodes = Array.from(dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter((el) => el.offsetParent !== null);
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

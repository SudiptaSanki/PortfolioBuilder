/* Alpin Nord — equipment catalogue
   Category chips, dual range filters, halftone plates, skeletons,
   pagination, badges, empty state, bottom sheet and spec dialog. */

import {
  qs, qsa, state, fmt, toast, initCommon, openSheet, openDialog
} from "./site.js";
import { gear, categories, art } from "./data.js";

initCommon();

const PAGE_SIZE = 6;
const PRICE = [900, 4000];
const WEIGHT = [100, 4000];

const ui = {
  grid: qs("#gear-grid"),
  empty: qs("#gear-empty"),
  pager: qs("#pager"),
  count: qs("#result-count"),
  chips: qs("#cat-chips"),
  slow: qs("#slow-load"),
  sheet: qs("#inspect-sheet"),
  sheetBody: qs("#inspect-body"),
  dialog: qs("#specs-dialog"),
  dialogBody: qs("#specs-body")
};

const filters = {
  cat: "All",
  price: [...PRICE],
  weight: [...WEIGHT],
  page: 1,
  slow: false
};

/* ---------------- ranges ---------------- */

function initRange(root, onChange) {
  const lo = qs("[data-lo]", root);
  const hi = qs("[data-hi]", root);
  const fill = qs(".range__fill", root);
  const read = qs("[data-read]", root);
  const min = Number(lo.min);
  const max = Number(lo.max);
  const isWeight = root.dataset.range === "weight";

  const label = (v) => (isWeight ? fmt.weight(v) : fmt.price(v));
  const pct = (v) => ((v - min) / (max - min)) * 100;

  function paint() {
    const a = Number(lo.value);
    const b = Number(hi.value);
    fill.style.setProperty("--a", pct(a) + "%");
    fill.style.setProperty("--b", pct(b) + "%");
    fill.style.left = pct(a) + "%";
    fill.style.right = 100 - pct(b) + "%";
    read.textContent = `${label(a)} – ${label(b)}`;
    lo.setAttribute("aria-valuetext", label(a));
    hi.setAttribute("aria-valuetext", label(b));
    root.classList.toggle("is-narrow", b - a < (max - min) * 0.5);
  }

  function clamp(which) {
    const gap = isWeight ? 100 : 100;
    let a = Number(lo.value);
    let b = Number(hi.value);
    if (b - a < gap) {
      if (which === "lo") a = b - gap;
      else b = a + gap;
      a = Math.max(min, Math.min(max, a));
      b = Math.max(min, Math.min(max, b));
      lo.value = a;
      hi.value = b;
    }
    if (a <= min) { lo.value = min; }
    if (b >= max) { hi.value = max; }
    paint();
  }

  lo.addEventListener("input", () => { clamp("lo"); onChange(Number(lo.value), Number(hi.value), false); });
  hi.addEventListener("input", () => { clamp("hi"); onChange(Number(lo.value), Number(hi.value), false); });
  lo.addEventListener("change", () => onChange(Number(lo.value), Number(hi.value), true));
  hi.addEventListener("change", () => onChange(Number(lo.value), Number(hi.value), true));
  paint();

  return {
    set(a, b) {
      lo.value = a;
      hi.value = b;
      paint();
    },
    labels: label,
    paint
  };
}

const priceRange = initRange(qs('[data-range="price"]'), (a, b, settled) => {
  filters.price = [a, b];
  if (settled) apply(true); else queueApply();
});

const weightRange = initRange(qs('[data-range="weight"]'), (a, b, settled) => {
  filters.weight = [a, b];
  if (settled) apply(true); else queueApply();
});

let queueTimer = 0;
function queueApply() {
  clearTimeout(queueTimer);
  queueTimer = setTimeout(() => apply(true), 120);
}

/* ---------------- chips ---------------- */

function buildChips() {
  ui.chips.innerHTML = categories
    .map((c) => {
      const n = c === "All" ? gear.length : gear.filter((g) => g.cat === c).length;
      return `<button class="chip" type="button" data-cat="${c}" aria-pressed="${c === filters.cat}">${c}<span class="n">${String(n).padStart(2, "0")}</span></button>`;
    })
    .join("");
  qsa("[data-cat]", ui.chips).forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.cat = btn.dataset.cat;
      filters.page = 1;
      qsa("[data-cat]", ui.chips).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === filters.cat)));
      apply(true);
    });
  });
}
buildChips();

/* ---------------- rendering ---------------- */

const badge = (b) => `<span class="badge badge--${b.k}">${b.k === "new" ? '<i aria-hidden="true"></i>' : ""}${b.t}</span>`;

function cardFor(p, i) {
  const num = String(i + 1).padStart(2, "0");
  const second = p.specs[0][1];
  return `
  <article class="plate" data-id="${p.id}">
    <div class="plate__art">
      ${art[p.kind](p.accent)}
      <div class="plate__dots" aria-hidden="true"></div>
      <span class="plate__idx">${num}</span>
      <span class="fx-tag">Halftone · hover</span>
    </div>
    <div class="plate__body">
      <div class="plate__meta">${p.badges.map(badge).join("")}</div>
      <h3 class="plate__name">${p.name}</h3>
      <div class="plate__spec">
        <span>${fmt.weight(p.weight)}</span>
        <span>${second}</span>
      </div>
      <div class="plate__foot">
        <span class="plate__price">${p.price.toLocaleString("en-US")} <small>kr</small></span>
        <div class="plate__actions">
          <button class="btn btn--sm btn--ghost" type="button" data-inspect="${p.id}">Inspect</button>
          <button class="btn btn--sm btn--dark" type="button" data-specs="${p.id}">Specs</button>
        </div>
      </div>
    </div>
  </article>`;
}

function skeletonGrid(n = PAGE_SIZE) {
  return Array.from({ length: n })
    .map(
      () => `
    <div class="sk-card" aria-hidden="true">
      <div class="sk sk--art"></div>
      <div class="sk sk--line" style="width:38%"></div>
      <div class="sk sk--line" style="width:66%"></div>
      <div class="sk sk--line" style="width:48%"></div>
    </div>`
    )
    .join("");
}

function matches(p) {
  if (filters.cat !== "All" && p.cat !== filters.cat) return false;
  if (p.price < filters.price[0] || p.price > filters.price[1]) return false;
  if (p.weight < filters.weight[0] || p.weight > filters.weight[1]) return false;
  return true;
}

function render(delay = 0) {
  const list = gear.filter(matches);
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  filters.page = Math.min(filters.page, pages);
  const start = (filters.page - 1) * PAGE_SIZE;
  const slice = list.slice(start, start + PAGE_SIZE);

  ui.count.innerHTML = list.length
    ? `<b>${start + 1}–${Math.min(list.length, start + PAGE_SIZE)}</b> of <b>${list.length}</b> pieces`
    : `<b>0</b> pieces`;

  const paint = () => {
    ui.grid.classList.remove("is-loading");
    ui.grid.setAttribute("aria-busy", "false");
    if (!list.length) {
      ui.grid.innerHTML = "";
      ui.grid.hidden = true;
      ui.empty.hidden = false;
      ui.pager.innerHTML = "";
      return;
    }
    ui.grid.hidden = false;
    ui.empty.hidden = true;
    ui.grid.innerHTML = slice.map((p, i) => cardFor(p, start + i)).join("");
    renderPager(list.length, pages);
    bindCards();
  };

  if (filters.slow && delay) {
    ui.grid.hidden = false;
    ui.empty.hidden = true;
    ui.grid.classList.add("is-loading");
    ui.grid.setAttribute("aria-busy", "true");
    ui.grid.innerHTML = skeletonGrid(slice.length || PAGE_SIZE);
    ui.pager.innerHTML = "";
    setTimeout(paint, delay);
  } else {
    paint();
  }
}

function renderPager(total, pages) {
  if (pages <= 1) {
    ui.pager.innerHTML = `<span class="pager__meta">Page 1 of 1</span>`;
    return;
  }
  let html = `<span class="pager__meta">Page ${filters.page} of ${pages} · ${total} pieces</span><div class="pager">`;
  html += `<button class="pager__btn" type="button" data-page="${filters.page - 1}" ${filters.page === 1 ? "disabled" : ""} aria-label="Previous page">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg></button>`;
  for (let i = 1; i <= pages; i++) {
    html += `<button class="pager__btn" type="button" data-page="${i}" ${i === filters.page ? 'aria-current="page"' : ""}>${i}</button>`;
  }
  html += `<button class="pager__btn" type="button" data-page="${filters.page + 1}" ${filters.page === pages ? "disabled" : ""} aria-label="Next page">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg></button></div>`;
  ui.pager.innerHTML = html;
  qsa("[data-page]", ui.pager).forEach((btn) =>
    btn.addEventListener("click", () => {
      const page = Number(btn.dataset.page);
      if (!page || page === filters.page) return;
      filters.page = page;
      render(640);
      ui.grid.scrollIntoView({ behavior: "smooth", block: "start" });
    })
  );
}

function bindCards() {
  qsa("[data-inspect]", ui.grid).forEach((btn) =>
    btn.addEventListener("click", () => openProduct(btn.dataset.inspect, "sheet", btn))
  );
  qsa("[data-specs]", ui.grid).forEach((btn) =>
    btn.addEventListener("click", () => openProduct(btn.dataset.specs, "dialog", btn))
  );
}

function openProduct(id, mode, trigger) {
  const p = gear.find((g) => g.id === id);
  if (!p) return;
  const specs = p.specs
    .map(([k, v]) => `<div class="summary__row"><dt>${k}</dt><dd>${v}</dd></div>`)
    .join("");
  const body = `
    <div class="grid12" style="gap:20px">
      <div style="grid-column:span 5;min-width:0">
        <div class="plate__art" style="border:1px solid var(--line);border-radius:2px">
          ${art[p.kind](p.accent)}
          <div class="plate__dots" aria-hidden="true"></div>
        </div>
      </div>
      <div style="grid-column:span 7;min-width:0;display:grid;gap:10px;align-content:start">
        <div class="plate__meta">${p.badges.map(badge).join("")}</div>
        <h3 class="h3">${p.name}</h3>
        <div class="mono">${p.cat} · ${fmt.price(p.price)} · ${fmt.weight(p.weight)}</div>
        <p class="body-sm">${p.blurb}</p>
        <div class="summary">${specs}</div>
        <div class="row" style="margin-top:6px">
          <button class="btn" type="button" data-add-kit="${p.id}">Add to kit list</button>
          ${mode === "sheet" ? `<button class="btn btn--ghost" type="button" data-open-specs="${p.id}">Full specs</button>` : ""}
        </div>
      </div>
    </div>
    <p class="tiny mt-24">Ships from Voss in 2 working days. Repairs and spare parts handled in the workshop for five years.</p>`;

  if (mode === "sheet") {
    ui.sheetBody.innerHTML = body;
    openSheet(ui.sheet, trigger);
    bindDynamic(trigger);
  } else {
    const full = `
      <div class="between" style="align-items:flex-start;gap:16px;flex-wrap:wrap">
        <div>
          <div class="plate__meta">${p.badges.map(badge).join("")}</div>
          <h3 class="h3 mt-8">${p.name}</h3>
          <p class="body-sm mt-8" style="max-width:52ch">${p.blurb}</p>
        </div>
        <div style="text-align:right">
          <div class="plate__price">${p.price.toLocaleString("en-US")} <small>kr</small></div>
          <div class="mono" style="margin-top:4px">${fmt.weight(p.weight)}</div>
        </div>
      </div>
      <div class="summary mt-24">${specs}</div>
      <div class="mt-24" style="display:grid;gap:8px">
        <span class="mono">Field verdict</span>
        <p class="body-sm" style="max-width:64ch">${p.verdict}</p>
      </div>
      <div class="row mt-24">
        <button class="btn" type="button" data-add-kit="${p.id}">Add to kit list</button>
        <button class="btn btn--ghost" type="button" data-save-note="${p.id}">Save to field notes</button>
      </div>
      <p class="tiny mt-16">Colour may vary with the dye lot. We photograph one item per run, not a render.</p>`;
    ui.dialogBody.innerHTML = full;
    openDialog(ui.dialog, trigger);
    bindDynamic(trigger);
  }
}

function bindDynamic(trigger) {
  qsa("[data-add-kit]", document).forEach((btn) => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      const p = gear.find((g) => g.id === btn.dataset.addKit);
      toast("Added to kit list", `${p.name} · ${fmt.price(p.price)}. It will hold for 48 hours.`, "good");
      btn.textContent = "Added";
      btn.setAttribute("aria-disabled", "true");
    });
  });
  qsa("[data-open-specs]", document).forEach((btn) => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      const p = gear.find((g) => g.id === btn.dataset.openSpecs);
      const sheet = btn.closest(".sheet");
      if (sheet && sheet._close) sheet._close();
      openProduct(p.id, "dialog", trigger || btn);
    });
  });
  qsa("[data-save-note]", document).forEach((btn) => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      toast("Saved to field notes", "The note is in your member folder. Printed copies at the hut desk.");
    });
  });
}

/* ---------------- filters wiring ---------------- */

function apply(delay = 380) {
  render(filters.slow ? delay : 0);
}

ui.slow.addEventListener("switchchange", (e) => {
  filters.slow = e.detail.on;
  if (filters.slow) {
    apply(900);
    toast("Slow connection on", "Every filter now shows a skeleton for 0.9 s, the way it looks on hut Wi-Fi.", "", 3600);
  } else {
    render(0);
    toast("Slow connection off", "The catalogue responds immediately again.", "good", 2400);
  }
});

qs("#reset-filters").addEventListener("click", () => {
  filters.cat = "All";
  filters.price = [...PRICE];
  filters.weight = [...WEIGHT];
  filters.page = 1;
  priceRange.set(PRICE[0], PRICE[1]);
  weightRange.set(WEIGHT[0], WEIGHT[1]);
  qsa("[data-cat]", ui.chips).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === "All")));
  apply(420);
  toast("Filters cleared", "All fourteen pieces are back in view.");
});

qs("#empty-reset").addEventListener("click", () => {
  qs("#reset-filters").click();
});

/* query param from the mega menu */
const cat = new URLSearchParams(location.search).get("cat");
if (cat && categories.includes(cat)) {
  filters.cat = cat;
  qsa("[data-cat]", ui.chips).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
}

function paintWeightScale() {
  qsa("[data-weight-scale]").forEach((el) => {
    el.textContent = fmt.weight(Number(el.dataset.weightScale));
  });
  const unit = qs("#weight-unit");
  if (unit) unit.textContent = state.units === "imperial" ? "ounces" : "grams";
}
paintWeightScale();

document.addEventListener("an:units", () => {
  weightRange.paint();
  paintWeightScale();
  render(0);
});

render(0);

/* keyboard focus ring on the grid after filtering stays useful */
ui.grid.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const sheet = qs(".sheet.is-open");
    if (sheet && sheet._close) sheet._close();
  }
});

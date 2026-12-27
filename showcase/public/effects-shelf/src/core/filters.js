import { ALL, TOTAL, cats, content, palFor } from "./engine.js";
import { resolveVars, setPaletteVars } from "./live-tokens.js";
import { toast, copyText, copyCardCss } from "./ui.js";
import { wireCurated } from "../playground/wire-demo.js";
import { toggleKit } from "../kit/store.js";
import { paintKitButtons } from "../kit/kit.js";
import { fitInto, refitAll } from "./fit.js";

/* ============================================================
   FILTERS & GRID — the shelf: category nav, the phone category
   sheet, type pills, search, paging and the card grid.
   ============================================================ */

/* Wired by initFilters(): opening a piece, and knowing whether the
   playground is covering the shelf. */
var openPlayground = function () {};
var isPgOpen = function () { return false; };

/* ---------------- state ---------------- */
var state = { cat: "All", type: "all", term: "", page: 1, per: 24 };
var list = [];
var shelfRendered = false;

var grid = document.getElementById("grid");
var catNav = document.getElementById("catNav");
var catChips = document.getElementById("catChips");
var searchInput = document.getElementById("searchInput");
var resultCount = document.getElementById("resultCount");
var filterReset = document.getElementById("filterReset");
var emptyState = document.getElementById("emptyState");
var emptyTitle = document.getElementById("emptyTitle");
var emptyBody = document.getElementById("emptyBody");
var pager = document.getElementById("pager");

/* the phone category sheet */
var sheet = document.getElementById("catSheet");
var sheetList = document.getElementById("catSheetList");
var sheetSearch = document.getElementById("catSheetSearch");
var sheetSub = document.getElementById("catSheetSub");
var sheetTitle = document.getElementById("catSheetTitle");
var catOpenBtn = document.getElementById("catOpen");
var catOpenName = document.getElementById("catOpenName");
var catOpenCount = document.getElementById("catOpenCount");

var TYPE_LABEL = {
  all: "all types", css: "pure CSS", js: "interactive JS", cursor: "cursor & trails",
  glow: "glow & shades", phone: "mobile frame", portfolio: "portfolio pack"
};

/* ---------------- type matching ---------------- */
function typeOkFor(m, type) {
  switch (type) {
    case "css": return !m.js;
    case "js": return m.js;
    case "cursor": return m.isCursor;
    case "glow": return m.isGlow;
    case "phone": return m.frame;
    case "portfolio": return m.isPortfolio;
    default: return true;
  }
}
function typeOk(m) { return typeOkFor(m, state.type); }

/* How many pieces a pill would show inside the current category and
   search. Shown on the pill; a zero never blocks the click. */
function typeCount(cat, term, type) {
  var n = 0;
  for (var i = 0; i < ALL.length; i++) {
    var m = ALL[i];
    if (cat !== "All" && m.cat !== cat) continue;
    if (term && m.hay.indexOf(term) === -1) continue;
    if (typeOkFor(m, type)) n++;
  }
  return n;
}

function refreshPills() {
  document.querySelectorAll("#typePills .fpill").forEach(function (p) {
    var t = p.dataset.type;
    var n = typeCount(state.cat, state.term, t);
    var el = p.querySelector(".fpill-n");
    if (!el) {
      el = document.createElement("span");
      el.className = "fpill-n";
      p.appendChild(el);
    }
    el.textContent = t === "all" ? "" : String(n);
    var zero = t !== "all" && n === 0;
    p.classList.toggle("is-zero", zero);
    p.title = zero
      ? "Nothing of this type in " + (state.cat === "All" ? "the shelf" : state.cat) + " — click to see the empty view and its shortcuts"
      : "";
  });
}

function catCount(cat) {
  var n = 0;
  for (var i = 0; i < ALL.length; i++) {
    var m = ALL[i];
    if (cat !== "All" && m.cat !== cat) continue;
    if (!typeOk(m)) continue;
    if (state.term && m.hay.indexOf(state.term) === -1) continue;
    n++;
  }
  return n;
}

function refreshCounts() {
  document.querySelectorAll("[data-count]").forEach(function (el) {
    el.textContent = catCount(el.dataset.count).toLocaleString("en-US");
  });
  document.querySelectorAll(".cat-btn").forEach(function (b) {
    b.classList.toggle("is-zero", catCount(b.dataset.cat) === 0);
  });
  document.querySelectorAll(".cat-row").forEach(function (b) {
    var n = catCount(b.dataset.cat);
    b.classList.toggle("is-zero", n === 0);
    var nn = b.querySelector(".cat-row-n");
    if (nn) nn.textContent = n.toLocaleString("en-US");
    b.setAttribute("aria-selected", b.dataset.cat === state.cat ? "true" : "false");
    b.classList.toggle("on", b.dataset.cat === state.cat);
  });
  if (catOpenName) catOpenName.textContent = state.cat;
  if (catOpenCount) catOpenCount.textContent = catCount(state.cat).toLocaleString("en-US");
  if (catOpenBtn) catOpenBtn.title = state.cat + " — open every category";
  if (sheetSub) {
    sheetSub.textContent = catCount(state.cat).toLocaleString("en-US") + " components · " +
      (cats.length - 1) + " categories";
  }
}

function gridTop() {
  var top = grid.getBoundingClientRect().top + window.scrollY - 120;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

function setCat(cat, opts) {
  opts = opts || {};
  if (state.cat === cat && !opts.force) { closeSheet(); return; }
  state.cat = cat;
  state.page = 1;
  document.querySelectorAll(".cat-btn").forEach(function (b) { b.classList.toggle("active", b.dataset.cat === cat); });
  document.querySelectorAll(".chip[data-cat]").forEach(function (b) { b.classList.toggle("active", b.dataset.cat === cat); });
  apply();
  closeSheet();
  if (!opts.noScroll) gridTop();
}

/* ---------------- search ---------------- */
var searchTimer = null;
searchInput.addEventListener("input", function () {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(function () {
    state.term = searchInput.value.trim().toLowerCase();
    state.page = 1;
    apply();
  }, 90);
});

function resetFilters() {
  state.cat = "All"; state.type = "all"; state.term = ""; state.page = 1;
  searchInput.value = "";
  document.querySelectorAll(".cat-btn").forEach(function (b) { b.classList.toggle("active", b.dataset.cat === "All"); });
  document.querySelectorAll(".chip[data-cat]").forEach(function (b) { b.classList.toggle("active", b.dataset.cat === "All"); });
  document.querySelectorAll("#typePills .fpill").forEach(function (p) { p.classList.toggle("active", p.dataset.type === "all"); });
  apply();
}

function setType(type) {
  state.type = type;
  state.page = 1;
  document.querySelectorAll("#typePills .fpill").forEach(function (p) {
    p.classList.toggle("active", p.dataset.type === type);
  });
  apply();
  gridTop();
}

/* ---------------- filtering + paging ---------------- */
function apply() {
  list = ALL.filter(function (m) {
    if (state.cat !== "All" && m.cat !== state.cat) return false;
    if (!typeOk(m)) return false;
    if (state.term && m.hay.indexOf(state.term) === -1) return false;
    return true;
  });
  var pages = Math.max(1, Math.ceil(list.length / state.per));
  if (state.page > pages) state.page = pages;
  refreshCounts();
  refreshPills();
  render();
  var hasFilter = state.cat !== "All" || state.type !== "all" || state.term !== "";
  filterReset.hidden = !hasFilter;
  renderEmpty();
  shelfRendered = true;
}
function pageSlice() {
  var start = (state.page - 1) * state.per;
  return list.slice(start, start + state.per);
}

/* The empty view explains exactly what is hiding the pieces and offers
   the one click that fixes it — never a dead end. */
function renderEmpty() {
  var empty = list.length === 0;
  emptyState.hidden = !empty;
  if (!empty) return;
  var where = state.cat === "All" ? "the shelf" : state.cat;
  emptyTitle.textContent = "Nothing matches those filters";
  var bits = [];
  if (state.type !== "all") bits.push(TYPE_LABEL[state.type]);
  if (state.term) bits.push('“' + state.term + '”');
  emptyBody.textContent = bits.length
    ? "No " + bits.join(" ") + " in " + where + "."
    : "No components in " + where + ".";

  var box = emptyState.querySelector(".empty-actions");
  box.textContent = "";
  function addBtn(label, fn) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter-reset";
    b.textContent = label;
    b.addEventListener("click", fn);
    box.appendChild(b);
    return b;
  }
  if (state.type !== "all" && state.cat !== "All") {
    var n = typeCount("All", state.term, state.type);
    if (n > 0) addBtn("Show " + TYPE_LABEL[state.type] + " in all categories", function () { setCat("All", { force: true }); });
  }
  if (state.type !== "all") {
    addBtn("Show all types", function () { setType("all"); });
  }
  if (state.term) {
    addBtn("Clear search", function () { searchInput.value = ""; state.term = ""; state.page = 1; apply(); });
  }
  addBtn("Reset everything", resetFilters);
}

/* ---------------- card rendering ---------------- */
var pending = [];

function wirePending() {
  pending.forEach(function (p) {
    if (p.m.kind === "curated") {
      try { wireCurated(p.m.id, p.stage); } catch (err) { console.warn("wire failed:", p.m.id, err); }
    } else if (p.m.kind === "gen" && p.c.js) {
      /* Built-in procedural Effects Shelf modules only; user-pasted code never runs here */
      try { new Function("root", p.c.js)(p.stage); }
      catch (err) { console.warn("wire failed:", p.m.id, err); }
    }
  });
  pending = [];
}

function badge(text, cls) {
  var b = document.createElement("span");
  b.className = "badge" + (cls ? " " + cls : "");
  b.textContent = text;
  return b;
}

function buildCard(m) {
  var c = content(m);
  var pal = palFor(m);
  var art = document.createElement("article");
  art.className = "card";
  art.id = m.id;

  var view = document.createElement("div");
  view.className = "card-view";
  view.setAttribute("role", "button");
  view.setAttribute("tabindex", "0");
  view.setAttribute("aria-label", "Open the playground for " + m.name);

  var stage = document.createElement("div");
  stage.className = "stage" + (m.frame ? " phone" : "") + (m.tall ? " tall" : "");
  setPaletteVars(stage, pal);

  var holder = document.createElement("div");
  holder.className = m.frame ? "phone-frame" : "holder";
  if (m.frame) holder.style.transformOrigin = "50% 50%";
  holder.innerHTML = c.html;
  stage.appendChild(holder);

  var open = document.createElement("span");
  open.className = "card-open";
  open.textContent = "Customize →";
  view.appendChild(stage);
  view.appendChild(open);
  view.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    openPlayground(m.id);
  });
  view.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPlayground(m.id); }
  });

  var style = document.createElement("style");
  style.textContent = resolveVars(c.rawCss, pal);

  var foot = document.createElement("div");
  foot.className = "card-foot";
  var titles = document.createElement("div");
  titles.className = "card-titles";
  var h = document.createElement("h2");
  h.className = "card-title";
  h.textContent = m.name;
  titles.appendChild(h);
  var meta = document.createElement("div");
  meta.className = "card-meta";
  meta.appendChild(badge(m.cat));
  meta.appendChild(badge(m.frame ? "Frame" : (m.js ? "JS" : "CSS"), "b-eng" + (m.js ? " b-js" : "")));
  if (m.spec && m.spec[0]) meta.appendChild(badge(m.spec[0]));
  if (m.motion) meta.appendChild(badge("◈ " + m.motion, "b-motion"));
  titles.appendChild(meta);
  foot.appendChild(titles);

  var copy = document.createElement("button");
  copy.type = "button";
  copy.className = "card-copy";
  copy.textContent = "Copy CSS";
  copy.title = "Copy this piece's CSS in its own colour";
  copy.addEventListener("click", function (e) { e.stopPropagation(); copyCardCss(m); });

  var kit = document.createElement("button");
  kit.type = "button";
  kit.className = "card-kit";
  kit.dataset.kitId = m.id;
  kit.dataset.kitStyle = "card";
  kit.setAttribute("aria-pressed", "false");
  kit.addEventListener("click", function (e) {
    e.stopPropagation();
    var on = toggleKit(m.id);
    toast(on ? m.name + " added to the kit" : m.name + " removed from the kit");
  });

  var studioBtn = document.createElement("button");
  studioBtn.type = "button";
  studioBtn.className = "card-copy";
  studioBtn.textContent = "+ Studio";
  studioBtn.title = "Insert this component into Visual Page Studio";
  studioBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var p = palFor(m);
    var cssVars = ":root{--bg:" + (p.bg || "#09090b") + ";--surface:" + (p.surface || "#121217") + ";--ink:" + (p.ink || "#f4f4f5") + ";--muted:" + (p.muted || "#a1a1aa") + ";--accent:" + (p.accent || "#e7b86b") + ";}\n";
    var payload = {
      id: m.id,
      name: m.name,
      category: m.cat,
      html: resolveVars(c.html || "", p),
      css: cssVars + resolveVars(c.rawCss || "", p),
      js: c.js || "",
      jsMode: "scoped-root"
    };
    try { localStorage.setItem("pb:pending-studio-component", JSON.stringify(payload)); } catch (err) {}
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({ type: "pb-add-to-studio", component: payload }, window.location.origin);
        toast("Added " + m.name + " to Visual Page Studio");
        return;
      } catch (err) {}
    }
    window.open("/labs/?mode=studio", "_blank", "noopener");
  });

  foot.appendChild(kit);
  foot.appendChild(studioBtn);
  foot.appendChild(copy);

  art.appendChild(view);
  art.appendChild(style);
  art.appendChild(foot);

  pending.push({ m: m, c: c, stage: stage });
  return art;
}

/* Every preview is scaled to fit its stage, so nothing is cropped. */
function fitCards() {
  grid.querySelectorAll(".stage").forEach(function (stage) {
    var holder = stage.firstElementChild;
    if (holder) fitInto(stage, holder);
  });
}

function render() {
  pending = [];
  grid.textContent = "";
  var slice = pageSlice();
  var frag = document.createDocumentFragment();
  slice.forEach(function (m) { frag.appendChild(buildCard(m)); });
  grid.appendChild(frag);
  wirePending();
  paintKitButtons();
  requestAnimationFrame(fitCards);

  var start = list.length ? (state.page - 1) * state.per + 1 : 0;
  var end = (state.page - 1) * state.per + slice.length;
  resultCount.innerHTML = list.length
    ? "Showing <b>" + start + "–" + end + "</b> of <b>" + list.length.toLocaleString("en-US") + "</b> components"
    : "No components";
  renderPager();
  refreshCounts();
  var brandTag = document.getElementById("brandTag");
  if (brandTag) brandTag.textContent = TOTAL.toLocaleString("en-US") + " components";
}

function pageList(cur, pages) {
  var out = [];
  if (pages <= 9) {
    for (var i = 1; i <= pages; i++) out.push(i);
    return out;
  }
  out.push(1);
  var from = Math.max(2, cur - 2), to = Math.min(pages - 1, cur + 2);
  if (from > 2) out.push("…");
  for (var j = from; j <= to; j++) out.push(j);
  if (to < pages - 1) out.push("…");
  out.push(pages);
  return out;
}

function isNarrow() {
  try { return window.matchMedia("(max-width:640px)").matches; } catch (e) { return false; }
}

function renderPager() {
  pager.textContent = "";
  var pages = Math.max(1, Math.ceil(list.length / state.per));
  if (!list.length) return;

  function pbtn(label, page, disabled, on, pos) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "pager-btn" + (on ? " on" : "");
    b.textContent = label;
    if (pos) b.dataset.pos = pos;
    if (disabled) b.disabled = true;
    else b.addEventListener("click", function () {
      state.page = page;
      render();
      gridTop();
    });
    pager.appendChild(b);
  }

  var narrow = isNarrow();
  pbtn("‹ Prev", state.page - 1, state.page === 1, false, "prev");
  if (narrow) {
    var info0 = document.createElement("span");
    info0.className = "pager-gap";
    info0.textContent = state.page + " / " + pages;
    pager.appendChild(info0);
  } else {
    pageList(state.page, pages).forEach(function (p) {
      if (p === "…") {
        var g = document.createElement("span");
        g.className = "pager-gap";
        g.textContent = "…";
        pager.appendChild(g);
      } else {
        pbtn(String(p), p, false, p === state.page);
      }
    });
  }
  pbtn("Next ›", state.page + 1, state.page === pages, false, "next");

  var info = document.createElement("span");
  info.className = "pager-info";
  var onPage = Math.min(state.per, list.length - (state.page - 1) * state.per);
  info.textContent = "Page " + state.page + " of " + pages + " · " +
    (onPage < state.per ? onPage + " on this page" : state.per + " per page");
  pager.appendChild(info);
}

/* ---------------- categories: sidebar, chips, sheet ---------------- */
function buildCatNav() {
  cats.forEach(function (cat) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "cat-btn" + (cat === "All" ? " active" : "");
    b.dataset.cat = cat;
    var name = document.createElement("span");
    name.textContent = cat;
    var count = document.createElement("span");
    count.className = "cat-count";
    count.dataset.count = cat;
    b.appendChild(name); b.appendChild(count);
    b.addEventListener("click", function () { setCat(cat); });
    catNav.appendChild(b);

    var chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (cat === "All" ? " active" : "");
    chip.dataset.cat = cat;
    chip.textContent = cat;
    chip.addEventListener("click", function () { setCat(cat); });
    catChips.appendChild(chip);
  });

  /* a pinned chip opens every category, then the quick row scrolls */
  var wrap = document.querySelector(".chips-wrap");
  if (wrap) {
    var all = document.createElement("button");
    all.type = "button";
    all.className = "chip chip-all";
    all.innerHTML = '<span class="ck" aria-hidden="true">☰</span> All ' + (cats.length - 1) + ' <span aria-hidden="true">→</span>';
    all.setAttribute("aria-label", "Open all " + (cats.length - 1) + " categories");
    all.addEventListener("click", openSheet);
    wrap.insertBefore(all, catChips);
  }
}

/* A scrollable row shows a fade at its right edge until it is scrolled
   to the end, so the cut-off never looks like a mistake. */
function wireFade(el) {
  if (!el) return;
  function upd() {
    el.classList.toggle("at-end", el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }
  el.addEventListener("scroll", upd, { passive: true });
  window.addEventListener("resize", upd);
  requestAnimationFrame(upd);
}

function rebuildSheet() {
  if (!sheetList) return;
  sheetList.textContent = "";
  cats.forEach(function (cat) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "cat-row" + (cat === state.cat ? " on" : "");
    b.dataset.cat = cat;
    b.setAttribute("role", "option");
    b.setAttribute("aria-selected", cat === state.cat ? "true" : "false");
    var name = document.createElement("span");
    name.className = "cat-row-name";
    name.textContent = cat;
    var n = document.createElement("span");
    n.className = "cat-row-n";
    n.textContent = catCount(cat).toLocaleString("en-US");
    b.appendChild(name); b.appendChild(n);
    b.addEventListener("click", function () { setCat(cat); });
    sheetList.appendChild(b);
  });
  if (sheetTitle) sheetTitle.textContent = "All " + (cats.length - 1) + " categories";
}

function filterSheet(q) {
  q = (q || "").trim().toLowerCase();
  var any = false;
  sheetList.querySelectorAll(".cat-row").forEach(function (r) {
    var hit = !q || r.dataset.cat.toLowerCase().indexOf(q) !== -1;
    r.hidden = !hit;
    if (hit) any = true;
  });
  var msg = sheetList.querySelector(".cat-sheet-none");
  if (!any && !msg) {
    msg = document.createElement("p");
    msg.className = "lab-empty cat-sheet-none";
    msg.textContent = "No category matches that word.";
    sheetList.appendChild(msg);
  } else if (any && msg) {
    msg.remove();
  }
}

function openSheet() {
  if (!sheet) return;
  if (sheetSearch) sheetSearch.value = "";
  filterSheet("");
  refreshCounts();
  sheet.hidden = false;
  document.body.classList.add("sheet-open");
  if (catOpenBtn) catOpenBtn.setAttribute("aria-expanded", "true");
  var cur = sheetList.querySelector(".cat-row.on");
  if (cur) setTimeout(function () { try { cur.scrollIntoView({ block: "center" }); } catch (e) {} }, 60);
  setTimeout(function () { try { (sheetSearch || sheetList).focus({ preventScroll: true }); } catch (e) {} }, 60);
}
function closeSheet() {
  if (!sheet || sheet.hidden) return;
  sheet.hidden = true;
  document.body.classList.remove("sheet-open");
  if (catOpenBtn) {
    catOpenBtn.setAttribute("aria-expanded", "false");
    try { catOpenBtn.focus({ preventScroll: true }); } catch (e) {}
  }
}

function wireSheet() {
  if (!sheet) return;
  if (catOpenBtn) catOpenBtn.addEventListener("click", openSheet);
  document.getElementById("catSheetClose").addEventListener("click", closeSheet);
  document.getElementById("catSheetVeil").addEventListener("click", closeSheet);
  document.getElementById("catSheetAll").addEventListener("click", function () { setCat("All"); });
  document.getElementById("catSheetTop").addEventListener("click", function () {
    closeSheet();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  if (sheetSearch) {
    sheetSearch.addEventListener("input", function () { filterSheet(sheetSearch.value); });
    sheetSearch.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = sheetList.querySelector(".cat-row:not([hidden])");
        if (first) first.click();
      }
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sheet && !sheet.hidden) { e.preventDefault(); closeSheet(); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 1080 && sheet && !sheet.hidden) closeSheet();
  });
}

/* Boot the shelf: build the category nav, attach the controls, render. */
export function initFilters(opts) {
  opts = opts || {};
  openPlayground = opts.openPlayground || openPlayground;
  isPgOpen = opts.isPlaygroundOpen || isPgOpen;
  buildCatNav();
  rebuildSheet();
  wireSheet();
  wireFade(catChips);
  wireFade(document.getElementById("typePills"));

  document.querySelectorAll("#typePills .fpill").forEach(function (pill) {
    pill.addEventListener("click", function () { setType(pill.dataset.type); });
  });

  filterReset.addEventListener("click", resetFilters);

  /* Arrow keys page through results, unless a field or the playground has focus. */
  document.addEventListener("keydown", function (e) {
    if (isPgOpen()) return;
    if (sheet && !sheet.hidden) return;
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var pages = Math.max(1, Math.ceil(list.length / state.per));
    if (e.key === "ArrowRight" && state.page < pages) {
      e.preventDefault(); state.page++; render(); gridTop();
    } else if (e.key === "ArrowLeft" && state.page > 1) {
      e.preventDefault(); state.page--; render(); gridTop();
    }
  });

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      refitAll();
      renderPager();
    }, 180);
  });

  apply();
}

export function hasRendered() { return shelfRendered; }

/* Programmatic search, used by the Motion Index cards: one click filters the
   shelf to the exact term and leaves the category and type filters clean, so
   the result is the effect and nothing else. When `first` names a canonical
   motion term, the pieces that carry that exact motion tag are lifted to the
   front of the result, so Browse lands on the dedicated family rather than on
   older pieces that only mention it. Returns the match count. */
export function searchFor(term, first) {
  state.term = String(term || "").trim().toLowerCase();
  state.cat = "All";
  state.type = "all";
  state.page = 1;
  searchInput.value = term || "";
  document.querySelectorAll(".cat-btn").forEach(function (b) { b.classList.toggle("active", b.dataset.cat === "All"); });
  document.querySelectorAll(".chip[data-cat]").forEach(function (b) { b.classList.toggle("active", b.dataset.cat === "All"); });
  document.querySelectorAll("#typePills .fpill").forEach(function (p) { p.classList.toggle("active", p.dataset.type === "all"); });
  apply();
  if (first) {
    var mine = [], tagged = [], rest = [];
    list.forEach(function (m) {
      if (m.name === first) mine.push(m);
      else if (m.motion === first) tagged.push(m);
      else rest.push(m);
    });
    if (mine.length) {
      list = mine.concat(tagged, rest);
      render();
    }
  }
  return list.length;
}

export { apply, render, resetFilters, setCat, gridTop, state, pageSlice, closeSheet };

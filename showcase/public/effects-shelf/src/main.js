import { COMPONENTS } from "./families/index.js";
import { ALL, BY_ID, TOTAL, FAM, CURATED, buildCatalog, cats } from "./core/engine.js";
import { initFilters, apply, render, resetFilters, setCat, state } from "./core/filters.js";
import {
  initPlayground, openPlayground, closePlayground, pgIdFromHash,
  currentId, currentFlavour, currentTab, currentTune, currentColor, codeCache
} from "./playground/playground.js";
import { setMountedHook } from "./playground/replay.js";
import { setRepaintHook } from "./playground/controls.js";
import { applyTuning } from "./playground/playground.js";
import { LAB } from "./lab/lab.js";
import { initSymbols, open as openSymbols, close as closeSymbols, isOpen as symbolsOpen, symbolCount } from "./symbols/symbols.js";
import { initMotion, open as openMotion, close as closeMotion, isOpen as motionOpen } from "./motion/motion.js";
import { initShowcase } from "./home/showcase.js";
import { initKit, openKit, closeKit, isKitOpen, currentTab as kitTab } from "./kit/kit.js";
import { kitIds, kitCount, inKit, addKit, removeKit, clearKit } from "./kit/store.js";
import { setReduceMotion, isReduceMotion } from "./playground/a11y.js";
import { toast } from "./core/ui.js";
import { initTheme, currentTheme } from "./core/theme.js";

/* ============================================================
   MAIN — boot, the hash router and the two public handles the app
   exposes for debugging and for the deep links (#playground/{id},
   #lab, or #<component-id>).
   ============================================================ */

function isPlaygroundOpen() {
  var pg = document.getElementById("pg");
  return !!pg && !pg.hidden;
}

/* ---------------- boot ---------------- */
buildCatalog(COMPONENTS);
initTheme();

document.querySelectorAll("[data-total]").forEach(function (el) { el.textContent = TOTAL.toLocaleString("en-US"); });
document.getElementById("statTotal").textContent = TOTAL.toLocaleString("en-US");
document.getElementById("statCats").textContent = (cats.length - 1);
var statPal = document.getElementById("statPal");
if (statPal) statPal.textContent = LAB.paletteCount();
document.querySelectorAll(".cat-open-count").forEach(function (el) { el.textContent = (cats.length - 1); });
document.querySelectorAll("[data-cats]").forEach(function (el) { el.textContent = (cats.length - 1); });
document.getElementById("brandTag").textContent = TOTAL.toLocaleString("en-US") + " components";
document.getElementById("searchInput").placeholder = "Search " + TOTAL.toLocaleString("en-US") + " components…";
document.title = "Effects Shelf — " + TOTAL.toLocaleString("en-US") + " CSS & JS components, live and copyable";

setMountedHook(applyTuning);
setRepaintHook(applyTuning);

initFilters({ openPlayground: openPlayground, isPlaygroundOpen: isPlaygroundOpen });
initShowcase();
initPlayground();
initKit();
initSymbols();
initMotion();
document.querySelectorAll("[data-sym-count]").forEach(function (el) { el.textContent = symbolCount().toLocaleString("en-US"); });

/* ---------------- deep links ---------------- */
function jumpToHash() {
  if (location.hash.length < 2) return;
  if (pgIdFromHash()) return;
  if (/^#lab\b/.test(location.hash || "")) return;
  var id = decodeURIComponent(location.hash.slice(1));
  var idx = -1;
  for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) { idx = i; break; }
  if (idx < 0) return;
  resetFilters();
  state.page = Math.floor(idx / state.per) + 1;
  render();
  var el = document.getElementById(id);
  if (!el) return;
  setTimeout(function () {
    el.scrollIntoView({ block: "center" });
    el.classList.add("flash");
    setTimeout(function () { el.classList.remove("flash"); }, 2200);
  }, 380);
}

window.addEventListener("hashchange", function () {
  if (/^#symbols\b/.test(location.hash || "")) {
    if (isPlaygroundOpen()) closePlayground({ keepScroll: true });
    if (LAB.isOpen()) LAB.close();
    if (motionOpen()) closeMotion();
    openSymbols();
    return;
  }
  if (symbolsOpen()) closeSymbols();
  if (/^#motion\b/.test(location.hash || "")) {
    if (isPlaygroundOpen()) closePlayground({ keepScroll: true });
    if (LAB.isOpen()) LAB.close();
    openMotion();
    return;
  }
  if (motionOpen()) closeMotion();
  if (/^#lab\b/.test(location.hash || "")) {
    if (isPlaygroundOpen()) closePlayground({ keepScroll: true });
    LAB.open();
    return;
  }
  if (LAB.isOpen()) LAB.close();
  var id = pgIdFromHash();
  if (id) {
    if (motionOpen()) closeMotion();
    if (currentId() !== id) openPlayground(id, { fromHash: true });
  } else if (isPlaygroundOpen()) {
    closePlayground();
  } else {
    jumpToHash();
  }
});

/* ---------------- start ---------------- */
var urlParams = new URLSearchParams(location.search || "");
var requestedCat = urlParams.get("cat");
var embedMode = urlParams.get("embed");
var isEmbedded = embedMode === "1" || embedMode === "labs";
if (isEmbedded) {
  document.documentElement.classList.add("pb-embedded");
  if (embedMode === "labs") {
    document.documentElement.classList.add("pb-embedded-labs");
  }
  var scEl = document.getElementById("showcase");
  if (scEl) scEl.style.display = "none";
}
var hasRequestedCat = !!(requestedCat && cats.indexOf(requestedCat) !== -1);
var bootId = pgIdFromHash();
if (bootId && BY_ID[bootId]) {
  if (hasRequestedCat) setCat(requestedCat, { force: true, noScroll: true });
  document.body.classList.add("pg-standalone");
  openPlayground(bootId, { fromHash: true, standalone: true });
} else {
  if (hasRequestedCat) setCat(requestedCat, { force: true, noScroll: true });
  else apply();
  jumpToHash();
  if (/^#lab\b/.test(location.hash || "")) LAB.open();
  if (/^#symbols\b/.test(location.hash || "")) openSymbols();
  if (/^#motion\b/.test(location.hash || "")) openMotion();
  if (hasRequestedCat && !/^#(lab|symbols|motion)\b/.test(location.hash || "")) {
    var shelfEl = document.getElementById("shelf");
    if (shelfEl && !isEmbedded) shelfEl.scrollIntoView({ behavior: "auto" });
  }
}

/* ---------------- zero-reload parent bridge ---------------- */
window.addEventListener("message", function (ev) {
  if (window.location.origin !== "null" && ev.origin !== window.location.origin) return;
  var msg = ev.data;
  if (!msg || msg.type !== "pb-shelf-nav") return;

  if (isPlaygroundOpen()) closePlayground({ keepScroll: true });
  if (LAB.isOpen()) LAB.close();
  if (symbolsOpen()) closeSymbols();
  if (motionOpen()) closeMotion();

  if (msg.view === "motion") {
    openMotion();
    return;
  }
  if (msg.view === "lab") {
    LAB.open();
    return;
  }
  if (msg.view === "symbols") {
    openSymbols();
    return;
  }
  if (msg.view === "shelf") {
    if (typeof msg.query === "string") {
      var si = document.getElementById("searchInput");
      if (si) si.value = msg.query;
      state.term = msg.query.trim().toLowerCase();
      state.page = 1;
    }
    if (msg.cat && (msg.cat === "All" || cats.indexOf(msg.cat) !== -1)) {
      setCat(msg.cat, { force: true, noScroll: true });
    } else {
      apply();
    }
    try { window.scrollTo({ top: 0, behavior: "instant" }); } catch (e) { window.scrollTo(0, 0); }
  }
});

if (window.parent && window.parent !== window) {
  try {
    var targetOrigin = window.location.origin !== "null" ? window.location.origin : "*";
    window.parent.postMessage(
      { type: "pb-shelf-ready", total: TOTAL, categories: cats.slice(1) },
      targetOrigin
    );
  } catch (e) {}
}

/* ---------------- header: Page Lab ---------------- */
var labCta = document.getElementById("labCta");
if (labCta) {
  labCta.addEventListener("click", function (e) {
    e.preventDefault();
    if (location.hash === "#lab") LAB.open();
    else location.hash = "lab";
  });
}
var labCtaNew = document.getElementById("labCtaNew");
if (labCtaNew) {
  labCtaNew.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    var url = location.href.split("#")[0] + "#lab";
    var w = null;
    try { w = window.open(url, "_blank", "noopener"); } catch (err) { w = null; }
    if (!w) toast("Pop-up blocked — the address is " + url);
  });
}

/* ---------------- console handles ---------------- */
var showcaseApi = window.SHELF && window.SHELF.showcase;
window.SHELF = {
  showcase: showcaseApi,
  total: TOTAL,
  curated: CURATED.length,
  families: FAM.length,
  theme: currentTheme,
  categories: cats.slice(1),
  counts: function () {
    var o = {};
    cats.slice(1).forEach(function (c) { o[c] = ALL.filter(function (m) { return m.cat === c; }).length; });
    return o;
  },
  go: function (p) { state.page = Math.max(1, Math.min(p, Math.ceil(ALL.length / state.per))); render(); window.scrollTo({ top: 0 }); },
  filtered: function () { return ALL.length; },
  /* console helpers for the motion index work: how many pieces a term
     matches, and the ids one family owns */
  matches: function (term) {
    var t = String(term || "").toLowerCase();
    return ALL.filter(function (m) { return m.hay.indexOf(t) !== -1; }).length;
  },
  family: function (slug) {
    return ALL.filter(function (m) { return m.f && m.f.slug === slug; }).map(function (m) { return m.id; });
  },
  motion: function (term) {
    return ALL.filter(function (m) { return m.motion && m.motion.toLowerCase() === String(term || "").toLowerCase(); }).length;
  },
  state: function () { return state; },
  playground: {
    id: currentId,
    flavour: currentFlavour,
    tab: currentTab,
    tune: currentTune,
    color: currentColor,
    code: codeCache,
    open: function (id) { return openPlayground(id); },
    close: function () { closePlayground(); }
  },
  lab: LAB,
  kit: {
    count: kitCount,
    ids: kitIds,
    has: inKit,
    add: addKit,
    remove: removeKit,
    clear: clearKit,
    open: openKit,
    close: closeKit,
    isOpen: isKitOpen,
    tab: kitTab
  },
  a11y: {
    reduceMotion: isReduceMotion,
    setReduceMotion: setReduceMotion
  },
  symbols: {
    count: symbolCount,
    open: openSymbols,
    close: closeSymbols
  }
};
window.LAB = LAB;

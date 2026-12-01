import { BY_ID } from "../core/engine.js";
import { toast, copyText } from "../core/ui.js";
import { BUNDLE_TABS, bundleFor } from "./bundle.js";
import {
  kitIds, kitCount, inKit, toggleKit, removeKit, clearKit, subscribeKit
} from "./store.js";

/* ============================================================
   SAVED KIT — the + Kit toggles, the header counter and the
   drawer that turns a selection into one downloadable bundle.
   ============================================================ */

var tab = "html";
var opened = false;
var returnFocus = null;
var clearArmedAt = 0;
var clearTimer = 0;
var built = null;

function el(id) { return document.getElementById(id); }

function items() {
  return kitIds().map(function (id) { return BY_ID[id]; }).filter(Boolean);
}

function emptyText() {
  return "/* The kit is empty.\n" +
    "   Press + Kit on any card, or Kit in the playground header, to save a piece.\n" +
    "   The list lives in this browser (localStorage key: effects-shelf-kit). */\n";
}

/* ---------------- buttons ---------------- */
/* Every card toggle, the playground toggle and the header counter read the
   same store, so one paint keeps them all honest. */
export function paintKitButtons() {
  var n = kitCount();
  var cta = el("kitOpen");
  var count = el("kitCount");
  if (count) count.textContent = String(n);
  if (cta) {
    cta.classList.toggle("is-empty", n === 0);
    cta.title = n ? "Open the saved kit — " + n + (n === 1 ? " component" : " components") : "The saved kit is empty";
    cta.setAttribute("aria-label", "Saved kit: " + n + (n === 1 ? " component" : " components"));
  }
  document.querySelectorAll("[data-kit-id]").forEach(function (b) {
    var id = b.dataset.kitId;
    var on = !!id && inKit(id);
    b.classList.toggle("is-in", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
    if (b.dataset.kitStyle === "card") {
      b.textContent = on ? "In kit ✓" : "+ Kit";
    } else {
      var mark = b.querySelector(".kmark");
      var label = b.querySelector(".klabel");
      if (mark) mark.textContent = on ? "✓" : "+";
      if (label) label.textContent = on ? "In kit" : "Kit";
    }
    b.title = on ? "Remove from the saved kit" : "Add to the saved kit";
  });
}

export function setKitButtonId(id) {
  var b = el("pgKit");
  if (!b) return;
  if (id) b.dataset.kitId = id;
  else delete b.dataset.kitId;
  paintKitButtons();
}

/* ---------------- drawer content ---------------- */
function renderList() {
  var list = el("kitList");
  if (!list) return;
  var saved = items();
  list.textContent = "";
  el("kitEmpty").hidden = saved.length > 0;
  el("kitClear").disabled = !saved.length;
  var sub = el("kitSub");
  if (sub) {
    sub.textContent = saved.length
      ? saved.length + (saved.length === 1 ? " component" : " components") + " saved in this browser"
      : "Nothing saved yet";
  }
  saved.forEach(function (m, i) {
    var li = document.createElement("li");
    li.className = "kit-row";

    var num = document.createElement("span");
    num.className = "kit-row-i";
    num.textContent = (i < 9 ? "0" : "") + (i + 1);

    var body = document.createElement("span");
    body.className = "kit-row-t";
    var name = document.createElement("b");
    name.textContent = m.name;
    var cat = document.createElement("em");
    cat.textContent = m.cat;
    body.appendChild(name);
    body.appendChild(cat);

    var rm = document.createElement("button");
    rm.type = "button";
    rm.className = "kit-row-x";
    rm.setAttribute("aria-label", "Remove " + m.name + " from the kit");
    rm.title = "Remove from the kit";
    rm.textContent = "✕";
    rm.addEventListener("click", function () {
      removeKit(m.id);
      toast(m.name + " removed from the kit");
    });

    li.appendChild(num);
    li.appendChild(body);
    li.appendChild(rm);
    list.appendChild(li);
  });
}

function renderBundle() {
  var code = el("kitCode");
  if (!code) return;
  var saved = items();
  var out = bundleFor(tab, saved);
  built = out;
  code.textContent = saved.length ? out.text : emptyText();
  el("kitCopy").disabled = !saved.length;
  el("kitDownload").disabled = !saved.length;
  el("kitDownload").textContent = "Download " + out.file;
  el("kitCopy").textContent = "Copy " + out.label.replace("HTML + CSS", "HTML");
}

function renderTabs() {
  var box = el("kitTabs");
  if (!box || box.children.length) return;
  BUNDLE_TABS.forEach(function (t) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "kit-tab" + (t.key === tab ? " active" : "");
    b.dataset.kitTab = t.key;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", t.key === tab ? "true" : "false");
    b.textContent = t.label;
    b.addEventListener("click", function () {
      tab = t.key;
      box.querySelectorAll(".kit-tab").forEach(function (x) {
        var on = x === b;
        x.classList.toggle("active", on);
        x.setAttribute("aria-selected", on ? "true" : "false");
      });
      renderBundle();
    });
    box.appendChild(b);
  });
}

function render() {
  renderTabs();
  renderList();
  renderBundle();
}

/* ---------------- open / close ---------------- */
export function openKit() {
  var drawer = el("kitDrawer");
  if (!drawer || opened) return;
  opened = true;
  returnFocus = document.activeElement;
  render();
  drawer.hidden = false;
  document.body.classList.add("kit-open");
  var panel = el("kitPanel");
  setTimeout(function () { try { panel.focus({ preventScroll: true }); } catch (e) {} }, 40);
}

export function closeKit() {
  var drawer = el("kitDrawer");
  if (!drawer || !opened) return;
  opened = false;
  drawer.hidden = true;
  document.body.classList.remove("kit-open");
  resetClear();
  if (returnFocus && returnFocus.focus) { try { returnFocus.focus({ preventScroll: true }); } catch (e) {} }
  returnFocus = null;
}

export function isKitOpen() { return opened; }
export function currentTab() { return tab; }

/* ---------------- clear all, twice ---------------- */
function resetClear() {
  clearArmedAt = 0;
  clearTimeout(clearTimer);
  var b = el("kitClear");
  if (!b) return;
  b.textContent = "Clear all";
  b.classList.remove("is-armed");
}

function armClear() {
  clearArmedAt = Date.now();
  var b = el("kitClear");
  b.textContent = "Press again to clear";
  b.classList.add("is-armed");
  clearTimeout(clearTimer);
  clearTimer = setTimeout(function () {
    if (Date.now() - clearArmedAt >= 3400) resetClear();
  }, 3600);
}

/* ---------------- download ---------------- */
function download() {
  var saved = items();
  if (!saved.length) return;
  var out = built && built.key === tab ? built : bundleFor(tab, saved);
  var blob = new Blob([out.text], { type: out.mime });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = out.file;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
  toast(out.file + " downloaded");
}

/* ---------------- boot ---------------- */
export function initKit() {
  var open = el("kitOpen");
  if (open) open.addEventListener("click", openKit);

  var drawer = el("kitDrawer");
  if (!drawer) return;

  el("kitClose").addEventListener("click", closeKit);
  el("kitVeil").addEventListener("click", closeKit);
  el("kitBrowse").addEventListener("click", function () {
    closeKit();
    location.hash = "shelf";
  });

  el("kitClear").addEventListener("click", function () {
    if (!kitIds().length) return;
    if (clearArmedAt && Date.now() - clearArmedAt < 3400) {
      clearKit();
      resetClear();
      toast("Kit cleared");
      return;
    }
    armClear();
  });

  el("kitCopy").addEventListener("click", function () {
    var out = built && built.key === tab ? built : bundleFor(tab, items());
    copyText(out.text, "Kit " + out.label);
  });
  el("kitDownload").addEventListener("click", download);

  document.addEventListener("keydown", function (e) {
    if (!opened) return;
    if (e.key === "Escape") { e.preventDefault(); closeKit(); return; }
    if (e.key !== "Tab") return;
    var panel = el("kitPanel");
    var f = Array.prototype.filter.call(
      panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])'),
      function (node) { return node.offsetParent !== null; }
    );
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  });

  subscribeKit(function () {
    paintKitButtons();
    if (opened) { renderList(); renderBundle(); }
  });

  paintKitButtons();
}

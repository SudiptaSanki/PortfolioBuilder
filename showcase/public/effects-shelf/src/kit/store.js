import { BY_ID } from "../core/engine.js";

/* ============================================================
   KIT STORE — the components a developer saved, kept in this
   browser. One list, one localStorage key, and a subscription so
   every card, the playground header and the drawer stay in step.
   ============================================================ */

var KEY = "effects-shelf-kit";
var ids = [];
var subs = [];
var loaded = false;

function valid(id) {
  return typeof id === "string" && !!BY_ID[id];
}

function load() {
  if (loaded) return;
  loaded = true;
  try {
    var raw = localStorage.getItem(KEY);
    var arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) return;
    var seen = {};
    ids = arr.filter(function (id) {
      if (!valid(id) || seen[id]) return false;
      seen[id] = 1;
      return true;
    });
  } catch (e) { ids = []; }
}

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) {}
}

function emit() {
  var copy = ids.slice();
  subs.forEach(function (fn) { try { fn(copy); } catch (e) {} });
}

export function kitIds() { load(); return ids.slice(); }
export function kitCount() { load(); return ids.length; }
export function inKit(id) { load(); return ids.indexOf(id) !== -1; }

export function addKit(id) {
  load();
  if (!valid(id) || inKit(id)) return false;
  ids.push(id);
  persist();
  emit();
  return true;
}

export function removeKit(id) {
  load();
  var i = ids.indexOf(id);
  if (i < 0) return false;
  ids.splice(i, 1);
  persist();
  emit();
  return true;
}

/* Returns the new state: true when the piece is now in the kit. */
export function toggleKit(id) {
  if (inKit(id)) { removeKit(id); return false; }
  addKit(id);
  return inKit(id);
}

export function clearKit() {
  load();
  if (!ids.length) return false;
  ids = [];
  persist();
  emit();
  return true;
}

export function subscribeKit(fn) {
  if (typeof fn !== "function") return function () {};
  subs.push(fn);
  return function () { subs = subs.filter(function (f) { return f !== fn; }); };
}

/* Dropping the stored list happens outside the app's own controls (a cleared
   site setting, another tab). Keep the shelf honest when it does. */
window.addEventListener("storage", function (e) {
  if (e.key !== KEY) return;
  loaded = false;
  load();
  emit();
});

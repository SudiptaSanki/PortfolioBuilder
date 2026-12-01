import { palFor, content } from "./engine.js";
import { resolveVars, varsBlock } from "./live-tokens.js";

/* Shared chrome feedback: the toast and the clipboard, used by the shelf,
   the playground and the Page Lab alike. */

var toastEl = document.getElementById("toast");
var toastTimer = null;

/* The toast timer pauses while the pointer is over it and while the tab is
   hidden, then picks up the time it had left instead of restarting. */
var TOAST_MS = 2200;
var left = 0, started = 0, paused = false;

function hideToast() {
  toastTimer = null;
  toastEl.classList.remove("show");
}
function runToast() {
  started = Date.now();
  toastTimer = setTimeout(hideToast, left);
}
function pauseToast() {
  if (!toastTimer) return;
  clearTimeout(toastTimer);
  toastTimer = null;
  left = Math.max(0, left - (Date.now() - started));
  paused = true;
}
function resumeToast() {
  if (!paused || document.hidden || !toastEl.classList.contains("show")) return;
  paused = false;
  runToast();
}

export function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  left = TOAST_MS;
  paused = false;
  runToast();
}

toastEl.addEventListener("mouseenter", pauseToast);
toastEl.addEventListener("mouseleave", function () { if (!document.hidden) resumeToast(); });
toastEl.addEventListener("focusin", pauseToast);
toastEl.addEventListener("focusout", function () { if (!document.hidden) resumeToast(); });
document.addEventListener("visibilitychange", function () {
  if (document.hidden) pauseToast();
  else resumeToast();
});

export function copyText(text, label, colour) {
  function done() { toast(label + " copied" + (colour ? " — " + colour.toUpperCase() + " included" : "")); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, fallback);
  } else fallback();
  function fallback() {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); }
    catch (e) { toast("Copy blocked — open the Code tab and select it"); }
    document.body.removeChild(ta);
  }
}

/* The card's quick "Copy CSS" action. */
export function copyCardCss(m) {
  var pal = palFor(m);
  copyText(resolveVars(content(m).rawCss, pal) + "\n\n" + varsBlock(pal), "CSS", pal.a);
}

/* Small label used in the playground header and on cards. */
export function badge(text, cls) {
  var b = document.createElement("span");
  b.className = "badge" + (cls ? " " + cls : "");
  b.textContent = text;
  return b;
}

/* ============================================================
   THEME — one theme, and it is dark.
   The shelf is a developer tool, so the chrome is a single black
   skin: no toggle, no remembered choice, no system-dependent
   light mode. The attribute on <html> stays because a handful of
   deck and Page Lab rules hang off it; it is written in <head>
   before the first paint, and set again here for a direct
   #playground/{id} or #lab load that skipped that path.
   ============================================================ */

var META = "#09090b";

export function currentTheme() {
  return "dark";
}

function paintMeta() {
  var meta = document.getElementById("metaTheme");
  if (meta) meta.setAttribute("content", META);
}

export function setTheme() {
  var root = document.documentElement;
  root.setAttribute("data-theme", "dark");
  try { root.style.colorScheme = "dark"; } catch (e) {}
  paintMeta();
  return "dark";
}

export function initTheme() {
  setTheme();
  /* a stored choice from an older build would only fight the lock */
  try { localStorage.removeItem("effects-shelf-theme"); } catch (e) {}
  return "dark";
}

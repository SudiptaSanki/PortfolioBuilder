/* Plain-JS export: the piece's wiring scoped to one instance. */

export function wireSource(ex, m) {
  var cls = ".es-" + m.id;
  var body = ex.js.split("\n").map(function (l) { return "  " + l; }).join("\n");
  return "document.querySelectorAll(\"" + cls + "\").forEach(function (root) {\n" + body + "\n});";
}

export function toJs(m, ex) {
  if (!ex.js) return "/* This piece is pure CSS — there is no JavaScript to copy. */";
  if (m.kind === "curated") return ex.js;
  return wireSource(ex, m);
}

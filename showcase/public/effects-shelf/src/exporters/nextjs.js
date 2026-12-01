import { camel, toJsxTs } from "./html.js";

/* Next.js App Router export: a .tsx client component. 'use client' goes
   first, refs are typed, and nothing touches document or window until
   the effect runs, so the file renders on the server without errors. */

export function toNext(m, ex) {
  var name = camel(m.id).replace(/^[0-9]/, "P$&");
  var css = ex.css.replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  var jsx = toJsxTs(ex.html);
  var usesCss = jsx.indexOf("as CSSProperties") !== -1;
  var out = [];
  out.push("\"use client\";", "");
  if (ex.js) out.push("import { useEffect, useRef } from \"react\";");
  if (usesCss) out.push("import type { CSSProperties } from \"react\";");
  out.push("");
  out.push("/* " + m.name + " — " + m.cat + ".");
  out.push("   Save as app/components/" + name + ".tsx and render <" + name + " />.");
  if (!ex.js) out.push("   Pure CSS: no hooks, no window access, safe to render on the server.");
  out.push("   Keyframes, masks and scoped classes travel in the <style> block. */");
  out.push("");
  out.push("export default function " + name + "() {");
  if (ex.js) {
    out.push("  const ref = useRef<HTMLDivElement | null>(null);");
    out.push("");
    out.push("  useEffect(() => {");
    out.push("    const root = ref.current as any; // the piece's wiring is plain DOM code");
    out.push("    if (!root) return;");
    out.push(ex.js.split("\n").map(function (l) { return "    " + l; }).join("\n"));
    out.push("  }, []);");
    out.push("");
  }
  out.push("  return (");
  out.push("    <div" + (ex.js ? " ref={ref}" : "") + ">");
  out.push("      <style>{`" + css + "`}</style>");
  out.push("      " + jsx.split("\n").join("\n      "));
  out.push("    </div>");
  out.push("  );");
  out.push("}");
  return out.join("\n");
}

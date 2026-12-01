import { camel, toJsx } from "./html.js";

/* React component export: a function component with a ref and the
   piece's wiring replayed inside useEffect, CSS in a <style> tag. */

export function toReact(m, ex) {
  var name = camel(m.id).replace(/^[0-9]/, "P$&");
  var css = ex.css.replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  var body = ex.js ? "\n    " + ex.js.split("\n").join("\n    ") + "\n" : "";
  var jsx = toJsx(ex.html).split("\n").join("\n      ");
  return (ex.js ? 'import { useEffect, useRef } from "react";\n\n' : "") +
    "export default function " + name + "() {\n" +
    (ex.js ? "  const ref = useRef(null);\n\n  useEffect(() => {\n    const root = ref.current;\n    if (!root) return;" + body + "  }, []);\n\n" : "") +
    "  return (\n    <div" + (ex.js ? " ref={ref}" : "") + ">\n" +
    "      <style>{`" + css + "`}</style>\n" +
    "      " + jsx + "\n" +
    "    </div>\n  );\n}";
}

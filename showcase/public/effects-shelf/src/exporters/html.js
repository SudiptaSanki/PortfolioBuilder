/* HTML → JSX and HTML → TSX attribute conversion.
   One pass each: event handlers stripped, style strings turned into
   style objects, SVG presentation attributes camelCased, and (in the
   TSX pass) custom-property style objects cast to CSSProperties. */

export function camel(id) {
  var s = id.replace(/[^a-z0-9]+(.)/gi, function (_, ch) { return ch.toUpperCase(); })
    .replace(/[^A-Za-z0-9]/g, "");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function toJsx(html) {
  return html
    .replace(/\sonsubmit="[^"]*"/g, "")
    .replace(/\s(onclick|onchange|oninput)="[^"]*"/g, "")
    /* SVG presentation attributes are camelCase in React */
    .replace(/\s(stroke-width|stroke-dasharray|stroke-dashoffset|stroke-linecap|stroke-linejoin|stroke-opacity|stroke-miterlimit|fill-opacity|fill-rule|clip-rule|stop-color|stop-opacity|text-anchor|dominant-baseline|shape-rendering|vector-effect|paint-order|marker-end|marker-start|pathLength)=/g,
      function (_, a) {
        return " " + a.replace(/-([a-z])/g, function (_m, ch) { return ch.toUpperCase(); }) + "=";
      })
    .replace(/\sstyle="([^"]*)"/g, function (_, raw) {
      var props = raw.split(";").map(function (pair) {
        var cut = pair.indexOf(":");
        if (cut < 0) return "";
        var key = pair.slice(0, cut).trim(), val = pair.slice(cut + 1).trim();
        if (!key) return "";
        if (key.indexOf("--") !== 0) key = key.replace(/-([a-z])/g, function (_, ch) { return ch.toUpperCase(); });
        return (key.indexOf("--") === 0 ? '"' + key + '"' : key) + ': "' + val.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
      }).filter(Boolean);
      return " style={{" + props.join(", ") + "}}";
    })
    .replace(/class="/g, 'className="')
    .replace(/for="/g, 'htmlFor="')
    .replace(/tabindex="/g, 'tabIndex="')
    .replace(/autocomplete="/g, 'autoComplete="')
    .replace(/spellcheck="/g, 'spellCheck="')
    .replace(/<(input|img|br|hr|source)([^>]*?)\/?>/g, function (_, tag, rest) {
      return "<" + tag + rest.replace(/\s+$/, "") + " />";
    });
}

export function toJsxTs(html) {
  return toJsx(html).replace(/style=\{\{([\s\S]*?)\}\}/g, function (_, inner) {
    return "style={{" + inner + "} as CSSProperties}";
  });
}

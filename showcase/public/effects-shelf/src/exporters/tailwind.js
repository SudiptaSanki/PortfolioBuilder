/* Tailwind flavour: the piece's own utility markup, plus the CSS that
   utilities cannot express (keyframes, masks, gradients). */

export function toTailwind(ex, pal) {
  var mark = ex.tw ? ex.tw : ex.html;
  var out = "<!-- Tailwind CSS — accent " + pal.a.toUpperCase() + " -->\n" + mark;
  out += "\n\n<!-- Effect styles Tailwind utilities can't express (keyframes, masks, gradients).\n" +
    "     If you already have these classes in your stylesheet, drop this block. -->\n<style>\n" + ex.css + "\n</style>";
  return out;
}

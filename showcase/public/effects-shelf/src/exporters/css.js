import { varsBlock } from "../core/live-tokens.js";

/* CSS flavour: the piece's scoped rules with the tuned palette baked in,
   followed by the :root token block so the copy stands on its own. */
export function toCss(ex, pal) {
  return ex.css + "\n\n" + varsBlock(pal);
}

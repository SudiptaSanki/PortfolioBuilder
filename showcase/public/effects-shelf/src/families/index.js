/* Family registry. Import order is the order families register in, which
   in turn sets the round-robin order of generated variants. */

export { COMPONENTS } from "./curated.js";

import "./nav.js";
import "./mobile.js";
import "./buttons.js";
import "./cards.js";
import "./hover.js";
import "./glow-forms.js";
import "./tabs-sliders.js";
import "./page-3d.js";
import "./canvas.js";
import "./shaders.js";
import "./editorial-loaders.js";
import "./tools.js";
import "./text-reveals.js";
import "./timelines.js";
import "./customer-designs.js";
import "./backgrounds.js";
import "./bento-pricing.js";
import "./overlays-cmd.js";
import "./scroll-motion.js";
import "./more.js";
import "./designs.js";
/* families added with the studio restyle (registered after the core set) */
import "./kinetic.js";
/* the second design set: page, pricing, proof, people, editorial, nav and controls */
import "./designs-more.js";
/* design engineering: thirteen families built from Charles Liu's UI and motion rules */
import "./charles-liu-craft.js";
/* developer craft packs: gesture, keyboard/command and data micro-UI */
import "./dev-craft-packs.js";
/* interaction craft: spring lag, spatial stacks, zero-lag command UI, midpoint commit, feedback morph */
import "./interaction-craft.js";
/* view craft: exclusion clip-path tabs and the View Transition shared card */
import "./view-craft.js";
/* editorial collage: torn paper, tape, a postage stamp, a depth stage and a reel seal */
import "./editorial-collage.js";

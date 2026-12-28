/* The pack's single source of truth in the browser: 24 modules, four groups of six. */

import * as fanStackWaveSwitcher from './modules/fan-stack-wave-switcher.js';
import * as spineShelfHoverPull from './modules/spine-shelf-hover-pull.js';
import * as diffractionDiscTilt from './modules/diffraction-disc-tilt.js';
import * as opticalArcScrubber from './modules/optical-arc-scrubber.js';
import * as jewelLidHingeFlip from './modules/jewel-lid-hinge-flip.js';
import * as tracklistCueRow from './modules/tracklist-cue-row.js';

import * as zipPullUnpackBar from './modules/zip-pull-unpack-bar.js';
import * as frostedFolderLidHinge from './modules/frosted-folder-lid-hinge.js';
import * as unpackingCardFan from './modules/unpacking-card-fan.js';
import * as retroFileIconBadge from './modules/retro-file-icon-badge.js';
import * as dotGridParallaxMesh from './modules/dot-grid-parallax-mesh.js';
import * as autoTourUnzipScrubber from './modules/auto-tour-unzip-scrubber.js';

import * as morphingAsciiDiamond from './modules/morphing-ascii-diamond.js';
import * as monoPartingRipple from './modules/mono-parting-ripple.js';
import * as velocityStretchMasthead from './modules/velocity-stretch-masthead.js';
import * as scrambleDecodeCaption from './modules/scramble-decode-caption.js';
import * as contourLineSvgDivider from './modules/contour-line-svg-divider.js';
import * as tabularIndexRow from './modules/tabular-index-row.js';

import * as perforatedTearTicket from './modules/perforated-tear-ticket.js';
import * as stampSealConfirm from './modules/stamp-seal-confirm.js';
import * as dualThemeRippleToggle from './modules/dual-theme-ripple-toggle.js';
import * as slideUpColophonSheet from './modules/slide-up-colophon-sheet.js';
import * as cornerPinMagneticButton from './modules/corner-pin-magnetic-button.js';
import * as inlineCopyEmailPill from './modules/inline-copy-email-pill.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Spatial Archives & Media Cases',
    short: 'Spatial & Cases',
    note: 'Six spatial pieces built around the archive shelf — a fanned jewel-case wave that flips to a spine shelf, spines that pull out on hover, a diffraction disc you turn by hand, a curved optical timeline, a 3D hinged jewel-case lid and a tracklist cue row with live progress.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Unzip & Desktop Metaphors',
    short: 'Unzip & Desktop',
    note: 'Six unzip-and-desktop interactions — a zipper pull you really drag, a frosted folder lid that lifts on its hinge, a card fan that unpacks from a pocket, retro file icons with double-click windows, a canvas dot-grid mesh that bends around the pointer and an auto-tour scrubber.'
  },
  {
    id: 'c',
    index: '03',
    name: 'ASCII & Generative Type',
    short: 'ASCII & Type',
    note: 'Six typographic live pieces — a morphing ASCII diamond field, monospace glyphs that part around the pointer, letters that stretch with pointer velocity, a caption that scrambles and decodes, live SVG contour lines and a tabular index with sortable rows.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Print Tickets & Tactile Controls',
    short: 'Print & Tactile',
    note: 'Six print-tactile controls — a perforated ticket you tear along the line, a rubber stamp that seals a receipt, a Dusk/Dawn switch that ripples the whole card, a bottom colophon sheet with Escape and focus return, a magnetic corner-pin button and a copy-email pill.'
  }
];

export const components = [
  fanStackWaveSwitcher.component,
  spineShelfHoverPull.component,
  diffractionDiscTilt.component,
  opticalArcScrubber.component,
  jewelLidHingeFlip.component,
  tracklistCueRow.component,

  zipPullUnpackBar.component,
  frostedFolderLidHinge.component,
  unpackingCardFan.component,
  retroFileIconBadge.component,
  dotGridParallaxMesh.component,
  autoTourUnzipScrubber.component,

  morphingAsciiDiamond.component,
  monoPartingRipple.component,
  velocityStretchMasthead.component,
  scrambleDecodeCaption.component,
  contourLineSvgDivider.component,
  tabularIndexRow.component,

  perforatedTearTicket.component,
  stampSealConfirm.component,
  dualThemeRippleToggle.component,
  slideUpColophonSheet.component,
  cornerPinMagneticButton.component,
  inlineCopyEmailPill.component
];

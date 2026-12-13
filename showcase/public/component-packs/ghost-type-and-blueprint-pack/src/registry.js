/* The pack's single source of truth in the browser: 24 modules, four groups. */

import * as ghostTrailHero from './components/ghost-trail-hero.js';
import * as sliceRippleGlyph from './components/slice-ripple-glyph.js';
import * as echoHoverHeadline from './components/echo-hover-headline.js';
import * as negativeStaggerMenu from './components/negative-stagger-menu.js';
import * as splitLineClipReveal from './components/split-line-clip-reveal.js';
import * as kineticOutlineTicker from './components/kinetic-outline-ticker.js';

import * as wireframeActiveGallery from './components/wireframe-active-gallery.js';
import * as bottomStackAccordion from './components/bottom-stack-accordion.js';
import * as thumbnailFlowStrip from './components/thumbnail-flow-strip.js';
import * as gridListCanvasSwitcher from './components/grid-list-canvas-switcher.js';
import * as blueprintOutlineCard from './components/blueprint-outline-card.js';
import * as scatteredFragmentCluster from './components/scattered-fragment-cluster.js';

import * as cursorCreasePlane from './components/cursor-crease-plane.js';
import * as tornEdgeDivider from './components/torn-edge-divider.js';
import * as lensBulgeFrame from './components/lens-bulge-frame.js';
import * as magneticPullTile from './components/magnetic-pull-tile.js';
import * as elasticScrollSkew from './components/elastic-scroll-skew.js';
import * as chromaticOutlineFrame from './components/chromatic-outline-frame.js';

import * as cornerFrameExpander from './components/corner-frame-expander.js';
import * as arcWaypointBadge from './components/arc-waypoint-badge.js';
import * as wireframeDimToggle from './components/wireframe-dim-toggle.js';
import * as stackCounterPill from './components/stack-counter-pill.js';
import * as hoverStateTimelineBtn from './components/hover-state-timeline-btn.js';
import * as scrollTraceProgress from './components/scroll-trace-progress.js';

export const groups = [
  { id: 'ghost-type', index: '01', name: 'Ghost Type & Kinetic Text', note: 'Letterforms that leave a mark: trails, slices, echoes and counter-flowing type.' },
  { id: 'layout', index: '02', name: 'Architectural Index & Layout', note: 'Index cards, stacks, strips and clusters set out like a drawing set.' },
  { id: 'surface', index: '03', name: 'Surface Warp & Paper Physics', note: 'Planes that fold, tear, bulge and lean under the pointer.' },
  { id: 'controls', index: '04', name: 'Interactive Controls & Micro-UI', note: 'Small controls that publish their own state and timing.' }
];

export const components = [
  ghostTrailHero,
  sliceRippleGlyph,
  echoHoverHeadline,
  negativeStaggerMenu,
  splitLineClipReveal,
  kineticOutlineTicker,
  wireframeActiveGallery,
  bottomStackAccordion,
  thumbnailFlowStrip,
  gridListCanvasSwitcher,
  blueprintOutlineCard,
  scatteredFragmentCluster,
  cursorCreasePlane,
  tornEdgeDivider,
  lensBulgeFrame,
  magneticPullTile,
  elasticScrollSkew,
  chromaticOutlineFrame,
  cornerFrameExpander,
  arcWaypointBadge,
  wireframeDimToggle,
  stackCounterPill,
  hoverStateTimelineBtn,
  scrollTraceProgress
];

/* The pack's single source of truth in the browser: 30 modules, five groups. */

import * as splitLineClipReveal from './components/split-line-clip-reveal.js';
import * as kineticVariableWeight from './components/kinetic-variable-weight.js';
import * as inkBleedUnderline from './components/ink-bleed-underline.js';
import * as staggerWordSwap from './components/stagger-word-swap.js';
import * as circularTextStamp from './components/circular-text-stamp.js';
import * as cursorSpotlightHeadline from './components/cursor-spotlight-headline.js';

import * as bentoExpandTile from './components/bento-expand-tile.js';
import * as stickyPlateStack from './components/sticky-plate-stack.js';
import * as horizontalRailTrack from './components/horizontal-rail-track.js';
import * as masonryFilterShuffle from './components/masonry-filter-shuffle.js';
import * as splitPaneResizer from './components/split-pane-resizer.js';
import * as drawerSheetPeek from './components/drawer-sheet-peek.js';

import * as voronoiRippleBackdrop from './components/voronoi-ripple-backdrop.js';
import * as asciiDitherPortrait from './components/ascii-dither-portrait.js';
import * as crtScanlineVignette from './components/crt-scanline-vignette.js';
import * as auroraMeshRibbon from './components/aurora-mesh-ribbon.js';
import * as particleConstellationNet from './components/particle-constellation-net.js';
import * as sineContourTopo from './components/sine-contour-topo.js';

import * as otpSegmentInput from './components/otp-segment-input.js';
import * as floatingNotchField from './components/floating-notch-field.js';
import * as currencyFormatStepper from './components/currency-format-stepper.js';
import * as passwordStrengthMeter from './components/password-strength-meter.js';
import * as inlineEditCell from './components/inline-edit-cell.js';
import * as fileDropzoneProgress from './components/file-dropzone-progress.js';

import * as waveformScrubPlayer from './components/waveform-scrub-player.js';
import * as vinylTurntableDial from './components/vinyl-turntable-dial.js';
import * as lightboxZoomPan from './components/lightbox-zoom-pan.js';
import * as frameByFrameStepper from './components/frame-by-frame-stepper.js';
import * as equalizerBarVisualizer from './components/equalizer-bar-visualizer.js';
import * as pipFloatingPreview from './components/pip-floating-preview.js';

export const groups = [
  { id: 'type', index: '01', name: 'Editorial Typography & Masks', note: 'Headlines that arrive, change state and leave a mark: clip reveals, weight scrubs, ink and seals.' },
  { id: 'layout', index: '02', name: 'Layout, Grids & Accordions', note: 'Bento plates, sticky stacks, snap rails, masonry filters, splitters and sheets.' },
  { id: 'canvas', index: '03', name: 'Shaders, Canvas & Ambient FX', note: 'Computed backdrops and atmospheres: Voronoi fields, glyph portraits, CRT glass, aurora and contours.' },
  { id: 'forms', index: '04', name: 'Forms, Inputs & Micro-Feedback', note: 'Inputs that report their own state: codes, notched fields, money, passwords, inline cells and queues.' },
  { id: 'media', index: '05', name: 'Media, Audio & Playback UI', note: 'Playback surfaces: waveforms, vinyl, lightboxes, frame steps, spectrums and a floating monitor.' }
];

export const components = [
  splitLineClipReveal,
  kineticVariableWeight,
  inkBleedUnderline,
  staggerWordSwap,
  circularTextStamp,
  cursorSpotlightHeadline,

  bentoExpandTile,
  stickyPlateStack,
  horizontalRailTrack,
  masonryFilterShuffle,
  splitPaneResizer,
  drawerSheetPeek,

  voronoiRippleBackdrop,
  asciiDitherPortrait,
  crtScanlineVignette,
  auroraMeshRibbon,
  particleConstellationNet,
  sineContourTopo,

  otpSegmentInput,
  floatingNotchField,
  currencyFormatStepper,
  passwordStrengthMeter,
  inlineEditCell,
  fileDropzoneProgress,

  waveformScrubPlayer,
  vinylTurntableDial,
  lightboxZoomPan,
  frameByFrameStepper,
  equalizerBarVisualizer,
  pipFloatingPreview
];

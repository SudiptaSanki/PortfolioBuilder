/* The pack's single source of truth in the browser: 24 modules, four groups. */

import * as extrudedHeadlinePlate from './modules/extruded-headline-plate.js';
import * as mouseTiltDisplayType from './modules/mouse-tilt-display-type.js';
import * as zDepthShadowStack from './modules/z-depth-shadow-stack.js';
import * as cylinderTextMarquee from './modules/cylinder-text-marquee.js';
import * as splitDepthWordmark from './modules/split-depth-wordmark.js';
import * as bevelMetalGlassType from './modules/bevel-metal-glass-type.js';

import * as scrollExtrudedHeadline from './modules/scroll-extruded-headline.js';
import * as variableWeightWave from './modules/variable-weight-wave.js';
import * as isometricBlockLettering from './modules/isometric-block-lettering.js';
import * as duotoneOffsetType from './modules/duotone-offset-type.js';
import * as flipCardTypeTicker from './modules/flip-card-type-ticker.js';
import * as reducedMotionDepthHeading from './modules/reduced-motion-depth-heading.js';

import * as parallaxPhotoStack from './modules/parallax-photo-stack.js';
import * as cursorTiltDiorama from './modules/cursor-tilt-diorama.js';
import * as subjectOverHeadline from './modules/subject-over-headline.js';
import * as fogGrainSandwich from './modules/fog-grain-sandwich.js';
import * as scrollZoomPortal from './modules/scroll-zoom-portal.js';
import * as depthParadeGallery from './modules/depth-parade-gallery.js';

import * as perspectivePhotoDeck from './modules/perspective-photo-deck.js';
import * as isometricPhotoStack from './modules/isometric-photo-stack.js';
import * as depthOfFieldScroll from './modules/depth-of-field-scroll.js';
import * as layeredEditorialCover from './modules/layered-editorial-cover.js';
import * as productCutoutStage from './modules/product-cutout-stage.js';
import * as splitFlapCaption from './modules/split-flap-caption.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Extruded Type',
    short: 'Extruded',
    note: 'Letters with a body: preserve-3d plates, pointer tilts, shadow stacks, a type cylinder and two material studies.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Kinetic Type',
    short: 'Kinetic',
    note: 'Type that reacts to time and input — scroll extrusion, a weight wave, isometric blocks, duotone runs and a split-flap board.'
  },
  {
    id: 'c',
    index: '03',
    name: 'Photo Depth',
    short: 'Depth',
    note: 'Pictures in planes: parallax stacks, a diorama card, subject-over-type, fog and grain, a zoom portal and a depth parade.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Cutout Heroes',
    short: 'Cutout',
    note: 'Hero pieces built from thresholds — card decks, isometric plates, a focus plane, an editorial cover and a product on a plinth.'
  }
];

export const components = [
  extrudedHeadlinePlate.component,
  mouseTiltDisplayType.component,
  zDepthShadowStack.component,
  cylinderTextMarquee.component,
  splitDepthWordmark.component,
  bevelMetalGlassType.component,

  scrollExtrudedHeadline.component,
  variableWeightWave.component,
  isometricBlockLettering.component,
  duotoneOffsetType.component,
  flipCardTypeTicker.component,
  reducedMotionDepthHeading.component,

  parallaxPhotoStack.component,
  cursorTiltDiorama.component,
  subjectOverHeadline.component,
  fogGrainSandwich.component,
  scrollZoomPortal.component,
  depthParadeGallery.component,

  perspectivePhotoDeck.component,
  isometricPhotoStack.component,
  depthOfFieldScroll.component,
  layeredEditorialCover.component,
  productCutoutStage.component,
  splitFlapCaption.component
];

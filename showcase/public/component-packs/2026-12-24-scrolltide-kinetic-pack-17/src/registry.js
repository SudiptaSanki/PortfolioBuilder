/* The pack's single source of truth in the browser: 24 modules, four groups of six. */

import * as nebulaBandFlow from './modules/nebula-band-flow.js';
import * as lavaLampMetaballs from './modules/lava-lamp-metaballs.js';
import * as voxelValleyIso from './modules/voxel-valley-iso.js';
import * as goldenHourBlinds from './modules/golden-hour-blinds.js';
import * as asciiTorusField from './modules/ascii-torus-field.js';
import * as constellationMeshDrift from './modules/constellation-mesh-drift.js';

import * as paperRosetteFold from './modules/paper-rosette-fold.js';
import * as pixelMosaicWave from './modules/pixel-mosaic-wave.js';
import * as quadSplitGrid from './modules/quad-split-grid.js';
import * as starRushTunnel from './modules/star-rush-tunnel.js';
import * as beadHelixStrand from './modules/bead-helix-strand.js';
import * as porcelainBlockSwell from './modules/porcelain-block-swell.js';

import * as ebbWaterTankCard from './modules/ebb-water-tank-card.js';
import * as swellWavePlayer from './modules/swell-wave-player.js';
import * as brewDrumCarousel from './modules/brew-drum-carousel.js';
import * as horizonFoldCard from './modules/horizon-fold-card.js';
import * as clutchSpecimenDeck from './modules/clutch-specimen-deck.js';
import * as palimpsestRewriteNote from './modules/palimpsest-rewrite-note.js';

import * as ephemerisMoonCalendar from './modules/ephemeris-moon-calendar.js';
import * as sampleBoardPicker from './modules/sample-board-picker.js';
import * as pouchZipperCollapse from './modules/pouch-zipper-collapse.js';
import * as mordantDyeTabs from './modules/mordant-dye-tabs.js';
import * as dusterChalkClear from './modules/duster-chalk-clear.js';
import * as leewaySafeSubmenu from './modules/leeway-safe-submenu.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Liquid, Optics & Kinetic Shaders',
    short: 'Liquid & Optics',
    note: 'Six GPU-friendly Canvas 2D shader loops — aurora nebula ribbons, a real inverse-square metaball field, an isometric voxel valley, Venetian-blind sunlight on stucco, a z-buffered 3D ASCII torus and a gravity mesh of stars. Every one caps DPR, pauses off-screen and draws a static frame for reduced motion.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Paper, Pixel & Depth Surfaces',
    short: 'Paper & Pixel',
    note: 'Six surface and depth pieces — an origami rosette of ridge-split paper petals, a quantised mosaic tile wave, a recursive quadtree grid, a warp-speed star tunnel, a depth-sorted double-helix bead strand and a spring matrix of porcelain blocks that swells toward the pointer.'
  },
  {
    id: 'c',
    index: '03',
    name: 'Tactile Cards & Media Controls',
    short: 'Cards & Media',
    note: 'Six tactile cards and media surfaces — a sloshing water-tank reservoir, a wave scrubber player with simulated transport, a 3D brew-method drum with snap detents, a perspective horizon-fold spec card, a flipping specimen deck and an editorial note that cross-fades draft ink to final.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Inputs, Toggles & Micro-Flows',
    short: 'Inputs & Flows',
    note: 'Six input and flow primitives — a procedural moon-phase calendar, a five-swatch radiogroup material picker, a zipper-teeth accordion, linen dye tabs with a bleeding bloom, a chalkboard clear field with a dust sweep and a safe-triangle mega-menu submenu.'
  }
];

export const components = [
  nebulaBandFlow.component,
  lavaLampMetaballs.component,
  voxelValleyIso.component,
  goldenHourBlinds.component,
  asciiTorusField.component,
  constellationMeshDrift.component,

  paperRosetteFold.component,
  pixelMosaicWave.component,
  quadSplitGrid.component,
  starRushTunnel.component,
  beadHelixStrand.component,
  porcelainBlockSwell.component,

  ebbWaterTankCard.component,
  swellWavePlayer.component,
  brewDrumCarousel.component,
  horizonFoldCard.component,
  clutchSpecimenDeck.component,
  palimpsestRewriteNote.component,

  ephemerisMoonCalendar.component,
  sampleBoardPicker.component,
  pouchZipperCollapse.component,
  mordantDyeTabs.component,
  dusterChalkClear.component,
  leewaySafeSubmenu.component
];

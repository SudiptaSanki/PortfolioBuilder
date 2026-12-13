/* The pack's single source of truth in the browser: 30 modules, three groups. */

import * as bottomSheet from './components/bottom-sheet.js';
import * as drawer from './components/drawer.js';
import * as modalDialog from './components/modal-dialog.js';
import * as toastNotification from './components/toast-notification.js';
import * as megaMenu from './components/mega-menu.js';
import * as popover from './components/popover.js';
import * as tooltip from './components/tooltip.js';
import * as hamburgerMenu from './components/hamburger-menu.js';
import * as accordion from './components/accordion.js';
import * as stepper from './components/stepper.js';

import * as segmentedControl from './components/segmented-control.js';
import * as toggleSwitch from './components/toggle-switch.js';
import * as carousel from './components/carousel.js';
import * as rangeSlider from './components/range-slider.js';
import * as chips from './components/chips.js';
import * as breadcrumbs from './components/breadcrumbs.js';
import * as skeletonScreen from './components/skeleton-screen.js';
import * as pagination from './components/pagination.js';
import * as badges from './components/badges.js';
import * as emptyState from './components/empty-state.js';

import * as galaxyHoverReveal from './components/galaxy-hover-reveal.js';
import * as skyTear from './components/sky-tear.js';
import * as heatMap from './components/heat-map.js';
import * as asciiReveal from './components/ascii-reveal.js';
import * as eyesThatFollowYou from './components/eyes-that-follow-you.js';
import * as videoRibbon from './components/video-ribbon.js';
import * as halftoneHover from './components/halftone-hover.js';
import * as swimmingPixelAnimals from './components/swimming-pixel-animals.js';
import * as seasonSwap from './components/season-swap.js';
import * as zoomIntoScreen from './components/zoom-into-the-screen.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Overlays & Navigation',
    short: 'Overlays & Nav',
    note: 'Sheets, drawers, dialogs and menus that enter, take focus, and leave the page exactly as they found it.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Controls & Feedback',
    short: 'Controls & Feedback',
    note: 'Switches, sliders, chips and page bars, plus the states that tell you something is loading, empty or gone.'
  },
  {
    id: 'c',
    index: '03',
    name: '10 Website Effects',
    short: '10 Effects',
    note: 'Canvas, SVG and CSS pieces that answer a pointer: galaxies, tears, heat, glyphs, animals and weather.'
  }
];

export const components = [
  bottomSheet,
  drawer,
  modalDialog,
  toastNotification,
  megaMenu,
  popover,
  tooltip,
  hamburgerMenu,
  accordion,
  stepper,

  segmentedControl,
  toggleSwitch,
  carousel,
  rangeSlider,
  chips,
  breadcrumbs,
  skeletonScreen,
  pagination,
  badges,
  emptyState,

  galaxyHoverReveal,
  skyTear,
  heatMap,
  asciiReveal,
  eyesThatFollowYou,
  videoRibbon,
  halftoneHover,
  swimmingPixelAnimals,
  seasonSwap,
  zoomIntoScreen
];

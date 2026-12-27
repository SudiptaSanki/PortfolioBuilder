/* The pack's single source of truth in the browser: 24 modules, four groups. */

import * as gelPill from './modules/gel-pill-button.js';
import * as chromeToggle from './modules/chrome-toggle.js';
import * as winampEq from './modules/winamp-eq-meter.js';
import * as mercurySlider from './modules/mercury-slider.js';
import * as bevelTabs from './modules/bevel-tab-bar.js';
import * as aeroProgress from './modules/aero-progress-bar.js';

import * as minidisc from './modules/minidisc-player.js';
import * as aeroWindow from './modules/aero-glass-window.js';
import * as crtTerminal from './modules/crt-phosphor-terminal.js';
import * as holoSticker from './modules/holo-sticker-badge.js';
import * as lcdClock from './modules/lcd-readout-clock.js';
import * as jogWheel from './modules/walkman-jog-wheel.js';

import * as parallax from './modules/aero-parallax-stage.js';
import * as tiltFrame from './modules/chrome-tilt-frame.js';
import * as wetGlass from './modules/wet-glass-droplets.js';
import * as fisheye from './modules/fisheye-lens-card.js';
import * as stickerCollage from './modules/floating-sticker-collage.js';
import * as wipeCompare from './modules/scanline-wipe-compare.js';

import * as dockRail from './modules/floating-dock-rail.js';
import * as alertDialog from './modules/system-alert-dialog.js';
import * as marquee from './modules/pixel-marquee-ticker.js';
import * as filterRail from './modules/iridescent-filter-rail.js';
import * as flipCard from './modules/flip-spec-card.js';
import * as guestbook from './modules/guestbook-ping-form.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Aqua & Chrome Controls',
    short: 'Controls',
    note: 'Six controls of the era: a gel cap that squishes, brushed chrome that throws, a twelve-band deck with its own curve, a mercury bead that stretches, folder tabs cut on the bevel, and a bubblegum tube that fills.'
  },
  {
    id: 'b',
    index: '02',
    name: 'CD-ROM, Audio & Glass Frames',
    short: 'Disc & Glass',
    note: 'Six artefacts: a minidisc that spins with its own tracks, a translucent window you can drag, a CRT phosphor terminal, a holographic seal, an LCD readout and a jog wheel with detents.'
  },
  {
    id: 'c',
    index: '03',
    name: '3D Photo & Cutout Stages',
    short: 'Photo Stages',
    note: 'Six photographic stages on real Pexels imagery: four-plane parallax, a chrome frame that tilts, wet glass you can wipe, a fisheye lens, a draggable sticker collage and a scanline compare.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Navigation, Modals & Micro-UI',
    short: 'Nav & Micro-UI',
    note: 'Six pieces of shell: a dock that magnifies, a system alert with a real focus trap, a pixel marquee, an iridescent filter rail, a card that flips to its spec side and a guestbook that accepts a ping.'
  }
];

export const components = [
  gelPill.component,
  chromeToggle.component,
  winampEq.component,
  mercurySlider.component,
  bevelTabs.component,
  aeroProgress.component,

  minidisc.component,
  aeroWindow.component,
  crtTerminal.component,
  holoSticker.component,
  lcdClock.component,
  jogWheel.component,

  parallax.component,
  tiltFrame.component,
  wetGlass.component,
  fisheye.component,
  stickerCollage.component,
  wipeCompare.component,

  dockRail.component,
  alertDialog.component,
  marquee.component,
  filterRail.component,
  flipCard.component,
  guestbook.component
];

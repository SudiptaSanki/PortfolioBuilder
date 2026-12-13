/* The pack's single source of truth in the browser: 24 modules, four groups. */

import * as stainedGlassFrame from './modules/stained-glass-frame.js';
import * as crossingCurvedRibbons from './modules/crossing-curved-ribbons.js';
import * as orbitingStickerBadges from './modules/orbiting-sticker-badges.js';
import * as floatingPillNavbar from './modules/floating-pill-navbar.js';
import * as hardShadowPillCta from './modules/hard-shadow-pill-cta.js';
import * as splashGateCurtain from './modules/splash-gate-curtain.js';

import * as scrollSpinCardDeck from './modules/scroll-spin-card-deck.js';
import * as scrollWordHighlight from './modules/scroll-word-highlight.js';
import * as horizontalStoryStrip from './modules/horizontal-story-strip.js';
import * as proceduralMarqueeGallery from './modules/procedural-marquee-gallery.js';
import * as parallaxStickerScatter from './modules/parallax-sticker-scatter.js';
import * as kineticTickerBand from './modules/kinetic-ticker-band.js';

import * as daySelectorGrid from './modules/day-selector-grid.js';
import * as rulesIndexCards from './modules/rules-index-cards.js';
import * as stageTimetableTabs from './modules/stage-timetable-tabs.js';
import * as countdownTicketPill from './modules/countdown-ticket-pill.js';
import * as lineupHoverLedger from './modules/lineup-hover-ledger.js';
import * as venueZoneChips from './modules/venue-zone-chips.js';

import * as audioStageEqualizer from './modules/audio-stage-equalizer.js';
import * as confettiBurstTrigger from './modules/confetti-burst-trigger.js';
import * as passModalSheet from './modules/pass-modal-sheet.js';
import * as teamRegistrationStepper from './modules/team-registration-stepper.js';
import * as sponsorOrbitStrip from './modules/sponsor-orbit-strip.js';
import * as backToTopOrb from './modules/back-to-top-orb.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Hero & Framing',
    short: 'Hero & Framing',
    note: 'Frames, curtain and the first three seconds: glass, ribbons, stickers, a floating nav and a pill that presses.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Scroll & Motion',
    short: 'Scroll & Motion',
    note: 'Scroll and pointer mechanics — a 3D deck, lit words, a pinned strip, marquees, scatter and a ticker.'
  },
  {
    id: 'c',
    index: '03',
    name: 'Schedule & Rules',
    short: 'Schedule & Rules',
    note: 'Festival utility: day tiles, rule cards, stage tabs, a countdown ticket, a lineup ledger and zone chips.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Interactive & Showtime',
    short: 'Interactive & Showtime',
    note: 'Showtime pieces — a live equalizer, confetti, the pass sheet, registration, sponsor orbits and a way back up.'
  }
];

export const components = [
  stainedGlassFrame.component,
  crossingCurvedRibbons.component,
  orbitingStickerBadges.component,
  floatingPillNavbar.component,
  hardShadowPillCta.component,
  splashGateCurtain.component,

  scrollSpinCardDeck.component,
  scrollWordHighlight.component,
  horizontalStoryStrip.component,
  proceduralMarqueeGallery.component,
  parallaxStickerScatter.component,
  kineticTickerBand.component,

  daySelectorGrid.component,
  rulesIndexCards.component,
  stageTimetableTabs.component,
  countdownTicketPill.component,
  lineupHoverLedger.component,
  venueZoneChips.component,

  audioStageEqualizer.component,
  confettiBurstTrigger.component,
  passModalSheet.component,
  teamRegistrationStepper.component,
  sponsorOrbitStrip.component,
  backToTopOrb.component
];

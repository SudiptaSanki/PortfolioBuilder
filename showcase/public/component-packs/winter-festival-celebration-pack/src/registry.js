/* The pack's single source of truth in the browser: 30 modules, five groups. */

import * as snowfallDepthParallax from './components/snowfall-depth-parallax.js';
import * as frostPaneWipeReveal from './components/frost-pane-wipe-reveal.js';
import * as icicleShimmerHeader from './components/icicle-shimmer-header.js';
import * as auroraBorealisRibbon from './components/aurora-borealis-ribbon.js';
import * as breathCondensationBlur from './components/breath-condensation-blur.js';
import * as windDriftFlakeCursor from './components/wind-drift-flake-cursor.js';

import * as adventDoorCalendarTile from './components/advent-door-calendar-tile.js';
import * as giftRibbonPullUnwrap from './components/gift-ribbon-pull-unwrap.js';
import * as baublePendulumSway from './components/bauble-pendulum-sway.js';
import * as pineGarlandMarquee from './components/pine-garland-marquee.js';
import * as fireplaceEmberHearth from './components/fireplace-ember-hearth.js';
import * as waxSealGreetingCard from './components/wax-seal-greeting-card.js';

import * as midnightFlipCountdown from './components/midnight-flip-countdown.js';
import * as fireworkBurstLauncher from './components/firework-burst-launcher.js';
import * as champagneFizzButton from './components/champagne-fizz-button.js';
import * as confettiCannonTrigger from './components/confetti-cannon-trigger.js';
import * as ballDropProgressRail from './components/ball-drop-progress-rail.js';
import * as yearRolloverOdometer from './components/year-rollover-odometer.js';

import * as floatingPaperLanterns from './components/floating-paper-lanterns.js';
import * as festiveStringLightsBar from './components/festive-string-lights-bar.js';
import * as sparklerTrailPointer from './components/sparkler-trail-pointer.js';
import * as starlightConstellationCard from './components/starlight-constellation-card.js';
import * as goldenGlitterFoilBadge from './components/golden-glitter-foil-badge.js';
import * as festivalTicketStubTear from './components/festival-ticket-stub-tear.js';

import * as wishlistGiftProgress from './components/wishlist-gift-progress.js';
import * as holidayShippingCutoffBar from './components/holiday-shipping-cutoff-bar.js';
import * as partyRsvpSeatPicker from './components/party-rsvp-seat-picker.js';
import * as secretSantaShuffleCard from './components/secret-santa-shuffle-card.js';
import * as winterPlaylistVinylPill from './components/winter-playlist-vinyl-pill.js';
import * as greetingStampComposer from './components/greeting-stamp-composer.js';

export const groups = [
  { id: 'atmosphere', index: '01', name: 'Snow, Frost & Winter Atmosphere', note: 'Weather as a material: falling depth, frosted glass, icicles, aurora, breath and wind.' },
  { id: 'advent', index: '02', name: 'Christmas & Advent Interactions', note: 'Doors, ribbons, baubles, garlands, hearth and wax — the small rituals of the season.' },
  { id: 'countdown', index: '03', name: 'New Year Countdown & Celebration', note: 'Time running out and then over: flip clocks, rockets, corks, confetti, the ball.' },
  { id: 'lights', index: '04', name: 'Festival Lanterns & Cultural Lights', note: 'Light that is carried, strung, sparked, mapped, pressed and torn.' },
  { id: 'commerce', index: '05', name: 'Seasonal Commerce & RSVP Micro-UI', note: 'The unglamorous parts of the holidays: pledges, cutoffs, seats, draws, playlists, stamps.' }
];

export const components = [
  snowfallDepthParallax,
  frostPaneWipeReveal,
  icicleShimmerHeader,
  auroraBorealisRibbon,
  breathCondensationBlur,
  windDriftFlakeCursor,
  adventDoorCalendarTile,
  giftRibbonPullUnwrap,
  baublePendulumSway,
  pineGarlandMarquee,
  fireplaceEmberHearth,
  waxSealGreetingCard,
  midnightFlipCountdown,
  fireworkBurstLauncher,
  champagneFizzButton,
  confettiCannonTrigger,
  ballDropProgressRail,
  yearRolloverOdometer,
  floatingPaperLanterns,
  festiveStringLightsBar,
  sparklerTrailPointer,
  starlightConstellationCard,
  goldenGlitterFoilBadge,
  festivalTicketStubTear,
  wishlistGiftProgress,
  holidayShippingCutoffBar,
  partyRsvpSeatPicker,
  secretSantaShuffleCard,
  winterPlaylistVinylPill,
  greetingStampComposer
];

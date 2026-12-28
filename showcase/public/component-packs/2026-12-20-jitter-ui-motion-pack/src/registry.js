/* The pack's single source of truth in the browser: 24 modules, four groups of six. */

import * as animatedSearchBarReveal from './modules/animated-search-bar-reveal.js';
import * as liquidGlassToggle from './modules/liquid-glass-toggle.js';
import * as liquidGlassMenuHorizontal from './modules/liquid-glass-menu-horizontal.js';
import * as floatingActionMenu from './modules/floating-action-menu.js';
import * as sideRailMenu from './modules/side-rail-menu.js';
import * as backNextPillButtons from './modules/back-next-pill-buttons.js';

import * as promptGenerateButton from './modules/prompt-generate-button.js';
import * as interactiveButtonGlow from './modules/interactive-button-glow.js';
import * as interactiveButtonTrace from './modules/interactive-button-trace.js';
import * as viewCartButtonSplit from './modules/view-cart-button-split.js';
import * as animatedEmojiButton from './modules/animated-emoji-button.js';
import * as continueButtonInteraction from './modules/continue-button-interaction.js';

import * as iosSimpleNotification from './modules/ios-simple-notification.js';
import * as blurNewsStackIos from './modules/blur-news-stack-ios.js';
import * as blurTextScroller from './modules/blur-text-scroller.js';
import * as pushNotificationsList from './modules/push-notifications-list.js';
import * as blurArticleGallery from './modules/blur-article-gallery.js';
import * as animatedAppList from './modules/animated-app-list.js';

import * as counterProgressRing from './modules/counter-progress-ring.js';
import * as frostedGlassCounter from './modules/frosted-glass-counter.js';
import * as vaultContactlessPayment from './modules/vault-contactless-payment.js';
import * as bankingAppCards from './modules/banking-app-cards.js';
import * as morphAnimatedIcon from './modules/morph-animated-icon.js';
import * as loadingSpinnerSuccess from './modules/loading-spinner-success.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Liquid Glass & Navigation',
    short: 'Glass & Nav',
    note: 'Six glassy navigation pieces — an expanding search pill, a refractive spring toggle, a sliding glass tab bar, a spring-staggered FAB, a collapsible icon rail and magnetic Back / Next pills.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Prompt, Glow & Trace Buttons',
    short: 'Motion Buttons',
    note: 'Six buttons with a pulse — an AI generate cycle, a pointer-tracked glow border, an SVG perimeter trace, a cart pill that splits, an emoji burst and a progress-fill Continue.'
  },
  {
    id: 'c',
    index: '03',
    name: 'iOS Blur, Stacks & Notifications',
    short: 'iOS & Blur',
    note: 'Six frosted iOS pieces — a swipe-dismiss notification, a blur-to-sharp news deck, a kinetic blur text scroller, an expandable notification centre, a focal-blur gallery and a staggered app list.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Counters, Vault & Loaders',
    short: 'Vault & Loaders',
    note: 'Six number and status pieces — a gradient progress ring, a rolling frosted odometer, a contactless pay card, fanned banking cards, a morphing icon disc and a spinner that becomes a checkmark.'
  }
];

export const components = [
  animatedSearchBarReveal.component,
  liquidGlassToggle.component,
  liquidGlassMenuHorizontal.component,
  floatingActionMenu.component,
  sideRailMenu.component,
  backNextPillButtons.component,

  promptGenerateButton.component,
  interactiveButtonGlow.component,
  interactiveButtonTrace.component,
  viewCartButtonSplit.component,
  animatedEmojiButton.component,
  continueButtonInteraction.component,

  iosSimpleNotification.component,
  blurNewsStackIos.component,
  blurTextScroller.component,
  pushNotificationsList.component,
  blurArticleGallery.component,
  animatedAppList.component,

  counterProgressRing.component,
  frostedGlassCounter.component,
  vaultContactlessPayment.component,
  bankingAppCards.component,
  morphAnimatedIcon.component,
  loadingSpinnerSuccess.component
];

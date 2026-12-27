/**
 * Craft checks for static UI and library-driven motion.
 *
 * The 3D and audio checks in `craft-3d-audio.js` catch scenes that leak or
 * autoplay. These four catch the quieter failures of a page that is technically
 * finished: an animation library with no reduced-motion path, a hero that
 * promises product media but ships an empty box, a fake browser window used as
 * a product shot, and a fixed-width layout with nothing to stop the horizontal
 * scrollbar on a phone.
 *
 * They are separate from the generic `reduced-motion` rule on purpose. That one
 * reads CSS keyframes and animation loops in the source. A Motion or GSAP page
 * has neither: the animation lives inside the library, so the guard has to be
 * looked for where the library is imported.
 */

import { createFinding } from '../lib/findings.js';
import { buildLineIndex, lineAt, excerpt } from '../lib/text.js';

function findAll(text, pattern) {
  const flags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  const regex = new RegExp(pattern.source, flags);
  const results = [];
  let match;
  while ((match = regex.exec(text))) {
    results.push({ index: match.index, text: match[0], groups: match.slice(1) });
    if (match.index === regex.lastIndex) regex.lastIndex += 1;
    if (results.length > 200) break;
  }
  return results;
}

function evidenceFor(file, index, note, radius = 70) {
  return {
    file: file.label,
    line: lineAt(file.lineStarts || buildLineIndex(file.content), index) + (file.lineOffset || 0),
    snippet: excerpt(file.content, index, radius),
    value: note,
  };
}

/** A slot class painted with a CSS background image is not empty. */
function styledWithImage(ctx, className) {
  if (!className) return false;
  const safe = className.replace(/[^a-zA-Z0-9_-]/g, '');
  if (!safe) return false;
  const pattern = new RegExp('\\.' + safe + '[^{]*\\{[^}]*background(?:-image)?\\s*:[^;}]*url\\(', 'i');
  return ctx.allFiles.some((file) => file.kind === 'style' && pattern.test(file.content));
}

/* ---------------------------------------------------------------- patterns */

const MOTION_IMPORT =
  /(?:from\s*|require\(\s*|import\(\s*)['"](?:motion(?:\/react)?|framer-motion|gsap|animejs|lenis|@studio-freight\/lenis|three|@react-three\/fiber|@react-three\/drei|lottie-web|lottie-react|scrollreveal|@egjs\/flicking|embla-carousel-autoplay)['"]/;

const MOTION_GUARD =
  /prefers-reduced-motion|useReducedMotion|usePrefersReducedMotion|reducedMotion|ReducedMotionConfig|matchMedia\(\s*['"`]\(prefers-reduced-motion/i;

const HERO_OPEN = /<(?:header|section|div)[^>]*(?:class|id)\s*=\s*["'][^"']*\b(?:hero|masthead)\b[^"']*["'][^>]*>/i;

const MEDIA_SLOT =
  /<(div|span|figure|section|aside)[^>]*(?:class|id)\s*=\s*["'][^"']*\b(?:hero[-_ ]*(?:media|visual|image|art|shot|mockup|preview|stage|canvas)|product[-_ ]*(?:shot|mockup)|(?:screenshot|mockup|device|browser)[-_ ]*(?:slot|box|frame|wrap|preview)|device[-_ ]*frame|browser[-_ ]*frame|mockup|screenshot)\b[^"']*["'][^>]*>/i;

const REAL_MEDIA = /<(?:img|picture|video|canvas|svg|iframe|model-viewer)\b/i;

const PLACEHOLDER_SERVICE =
  /(?:placehold\.co|via\.placeholder\.com|placeholder\.com|dummyimage\.com|loremflickr\.com|lorempixel\.com|placekitten\.com|pravatar\.cc|placeimg\.com)/i;

const FAKE_CHROME =
  /<(div|span|header)[^>]*(?:class|id)\s*=\s*["'][^"']*\b(?:browser[-_ ]?(?:bar|chrome|top|header|toolbar|dots)|window[-_ ]?(?:bar|chrome|dots)|traffic[-_ ]?lights|device[-_ ]?(?:notch|bar|chrome))\b[^"']*["'][^>]*>/i;

const IMG_TAG = /<img\b[^>]*>/i;

const FIXED_WIDTH = /(?<!max-)\b(?:min-)?width\s*:\s*1[2-9]\d{2}px/gi;

const OVERFLOW_GUARD = /overflow-x\s*:\s*(?:hidden|clip|auto|scroll)|max-width\s*:\s*100%|width\s*:\s*min\(/i;

/* ------------------------------------------------------------------- rules */

export const STATIC_UI_RULES = [
  {
    id: 'motion-library-reduced-motion',
    title: 'Animation library with no reduced-motion path',
    area: 'Motion',
    severity: 'medium',
    weight: 5,
    description:
      'An imported animation library (Motion, GSAP, Anime, Lottie, Three, Lenis) runs every entrance, every scroll effect and every gesture regardless of the visitor’s motion setting. The CSS check cannot see it, because the animation lives inside the library.',
    fix:
      'Use the library’s own escape hatch: `useReducedMotion()` or `<MotionConfig reducedMotion="user">` in Motion, `gsap.matchMedia()` with a `(prefers-reduced-motion: reduce)` branch and `gsap.set()` to the final state, `lottie.setSpeed(0)` or a static poster frame, and never start a canvas loop when `matchMedia("(prefers-reduced-motion: reduce)").matches`.',
    detect(ctx) {
      const handled = ctx.allFiles.some((file) => MOTION_GUARD.test(file.content));
      if (handled) return [];
      const hits = [];
      for (const file of ctx.allFiles) {
        if (!['script', 'component'].includes(file.kind)) continue;
        const match = findAll(file.content, MOTION_IMPORT)[0];
        if (!match) continue;
        hits.push(evidenceFor(file, match.index, `imports ${match.text.trim()} with no reduced-motion guard`));
        if (hits.length >= 4) break;
      }
      return hits;
    },
  },
  {
    id: 'static-hero-no-depth',
    title: 'Hero media slot left as an empty box',
    area: 'Static UI',
    severity: 'medium',
    weight: 4,
    description:
      'The hero reserves a slot called media, visual or mockup and fills it with a div, a gradient or nothing. The layout then reads as a wireframe with a headline: it has the composition of a product shot without the product.',
    fix:
      'Put a real capture in that slot — a photograph, a screen recording poster, or a layered scene with two or three depth planes and one cut-out foreground element. Frame it once and reuse the same radius and shadow everywhere.',
    detect(ctx) {
      const hits = [];
      for (const document of ctx.documents || []) {
        const text = document.file.content;
        const hero = HERO_OPEN.exec(text);
        if (!hero) continue;
        const block = text.slice(hero.index, hero.index + 4000);
        const slot = MEDIA_SLOT.exec(block);
        if (!slot) continue;
        const after = block.slice(slot.index, slot.index + 600);
        if (REAL_MEDIA.test(after)) continue;
        const className = ((slot[0] || '').match(/(?:class|id)\s*=\s*["']([^"']*)/)?.[1] || '').trim().split(/\s+/)[0];
        if (styledWithImage(ctx, className)) continue;
        hits.push(evidenceFor(document.file, hero.index + slot.index, `${className || 'media slot'} has no image, video or canvas inside`));
        if (hits.length >= 4) break;
      }
      return hits;
    },
  },
  {
    id: 'generic-placeholder-mockup',
    title: 'Placeholder image or drawn browser chrome used as a product shot',
    area: 'Static UI',
    severity: 'medium',
    weight: 4,
    description:
      'A grey placeholder service, or a hand-drawn browser bar with three dots above an empty panel, tells the reader the product does not exist yet. It is the single most common giveaway on a generated landing page.',
    fix:
      'Replace it with a real screenshot inside a device or browser frame, or drop the frame and let the capture carry the section. If the product is not built, show the one real artefact you do have: a document, a message, a receipt.',
    detect(ctx) {
      const hits = [];
      for (const file of ctx.allFiles) {
        if (!['markup', 'component'].includes(file.kind)) continue;
        const text = file.content;
        const placeholder = findAll(text, PLACEHOLDER_SERVICE)[0];
        if (placeholder) {
          hits.push(evidenceFor(file, placeholder.index, 'placeholder image service in shipped markup'));
        }

        const chrome = FAKE_CHROME.exec(text);
        if (chrome) {
          const windowText = text.slice(chrome.index, chrome.index + 800);
          const hasImage = IMG_TAG.test(windowText);
          const emptyNest = /<(?:div|span|header)\b[^>]*>(?:\s*<\/?(?:div|span|header)\b[^>]*>){3,}/i.test(windowText);
          if (!hasImage && emptyNest) {
            hits.push(evidenceFor(file, chrome.index, 'browser or device chrome drawn from divs with no screenshot inside'));
          }
        }

        if (hits.length >= 4) break;
      }
      return hits;
    },
  },
  {
    id: 'missing-viewport-overflow-guard',
    title: 'Fixed-width layout with no overflow guard',
    area: 'Layout',
    severity: 'low',
    weight: 3,
    description:
      'A container pinned to 1200px or wider, with no `overflow-x` guard and no `max-width: 100%` anywhere, produces a horizontal scrollbar on a 390px phone and clipped content in landscape. The screenshot looks fine at desktop width, which is why it ships.',
    fix:
      'Use `width: min(100% - 2rem, 1200px)`, keep `overflow-x: hidden` on the body only as a last resort, and test `documentElement.scrollWidth === innerWidth` at 1440, 390 and 844 wide.',
    detect(ctx) {
      const guarded = ctx.allFiles.some((file) => file.kind === 'style' && OVERFLOW_GUARD.test(file.content));
      if (guarded) return [];
      const hits = [];
      for (const file of ctx.allFiles) {
        if (file.kind !== 'style') continue;
        for (const match of findAll(file.content, FIXED_WIDTH)) {
          hits.push(evidenceFor(file, match.index, `${match.text.trim()} with no overflow-x guard in the stylesheet`));
          if (hits.length >= 4) break;
        }
        if (hits.length >= 4) break;
      }
      return hits;
    },
  },
];

export function staticUiRuleIds() {
  return STATIC_UI_RULES.map((rule) => rule.id);
}

/**
 * Run only the static-UI checks. `runCraftChecks` in `craft-3d-audio.js`
 * already includes them; this export exists for callers that want the four on
 * their own.
 */
export function runStaticUiChecks(ctx, options = {}) {
  const only = Array.isArray(options.only) && options.only.length ? new Set(options.only) : null;
  const findings = [];
  for (const rule of STATIC_UI_RULES) {
    if (only && !only.has(rule.id)) continue;
    let hits = [];
    try {
      hits = rule.detect(ctx) || [];
    } catch {
      hits = [];
    }
    if (!hits.length) continue;
    findings.push(
      createFinding({
        id: rule.id,
        title: rule.title,
        category: 'craft',
        severity: rule.severity,
        weight: rule.weight,
        message: rule.description,
        fix: rule.fix,
        evidence: hits,
        count: hits.length,
        source: 'craft',
        tags: ['craft', rule.area],
      }),
    );
  }
  return findings;
}
